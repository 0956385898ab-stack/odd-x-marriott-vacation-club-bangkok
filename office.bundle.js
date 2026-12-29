(()=>{var Yd=0,xu=1,jd=2;var Tf=1,Zd=2,Ui=3,fs=0,An=1,Vn=2,hs=0,Er=1,_u=2,yu=3,vu=4,Jd=5,Ws=100,$d=101,Kd=102,Qd=103,tp=104,ep=200,np=201,ip=202,sp=203,ic=204,sc=205,rp=206,op=207,ap=208,lp=209,cp=210,hp=211,up=212,fp=213,dp=214,rc=0,oc=1,ac=2,Ir=3,lc=4,cc=5,hc=6,uc=7,Ef=0,pp=1,mp=2,us=0,gp=1,xp=2,_p=3,yp=4,vp=5,Mp=6,bp=7;var Af=300,Pr=301,Lr=302,fc=303,dc=304,Qa=306,pc=1e3,Ys=1001,mc=1002,ai=1003,Sp=1004;var ra=1005;var _i=1006,Sl=1007;var js=1008;var zi=1009,Cf=1010,Rf=1011,yo=1012,Ah=1013,Zs=1014,Fi=1015,Lo=1016,Ch=1017,Rh=1018,Dr=1020,If=35902,Pf=1021,Lf=1022,oi=1023,Df=1024,Uf=1025,Ar=1026,Ur=1027,Nf=1028,Ih=1029,Ff=1030,Ph=1031;var Lh=1033,Ia=33776,Pa=33777,La=33778,Da=33779,gc=35840,xc=35841,_c=35842,yc=35843,vc=36196,Mc=37492,bc=37496,Sc=37808,wc=37809,Tc=37810,Ec=37811,Ac=37812,Cc=37813,Rc=37814,Ic=37815,Pc=37816,Lc=37817,Dc=37818,Uc=37819,Nc=37820,Fc=37821,Ua=36492,Oc=36494,kc=36495,Of=36283,zc=36284,Bc=36285,Vc=36286;var Na=2300,Hc=2301,wl=2302,Mu=2400,bu=2401,Su=2402;var wp=3200,Tp=3201;var kf=0,Ep=1,ls="",vn="srgb",Hr="srgb-linear",tl="linear",Te="srgb";var ur=7680;var wu=519,Ap=512,Cp=513,Rp=514,zf=515,Ip=516,Pp=517,Lp=518,Dp=519,Tu=35044;var Eu="300 es",Oi=2e3,Fa=2001,ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tl=Math.PI/180,Gc=180/Math.PI;function Do(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function dn(n,t,e){return Math.max(t,Math.min(e,n))}function Up(n,t){return(n%t+t)%t}function El(n,t,e){return(1-e)*n+e*t}function lo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function En(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],m=i[8],_=s[0],g=s[3],d=s[6],x=s[1],y=s[4],v=s[7],N=s[2],R=s[5],L=s[8];return r[0]=a*_+o*x+l*N,r[3]=a*g+o*y+l*R,r[6]=a*d+o*v+l*L,r[1]=c*_+h*x+u*N,r[4]=c*g+h*y+u*R,r[7]=c*d+h*v+u*L,r[2]=f*_+p*x+m*N,r[5]=f*g+p*y+m*R,r[8]=f*d+p*v+m*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,m=e*u+i*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Al.makeScale(t,e)),this}rotate(t){return this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Al=new Zt;function Bf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Np(){let n=Oa("canvas");return n.style.display="block",n}var Au={};function po(n){n in Au||(Au[n]=!0,console.warn(n))}function Fp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Op(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function kp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var fe={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Te&&(n.r=ki(n.r),n.g=ki(n.g),n.b=ki(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Te&&(n.r=Cr(n.r),n.g=Cr(n.g),n.b=Cr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ls?tl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cu=[.64,.33,.3,.6,.15,.06],Ru=[.2126,.7152,.0722],Iu=[.3127,.329],Pu=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lu=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);fe.define({[Hr]:{primaries:Cu,whitePoint:Iu,transfer:tl,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:Ru,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:Cu,whitePoint:Iu,transfer:Te,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:Ru,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}});var fr,Wc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fr===void 0&&(fr=Oa("canvas")),fr.width=t.width,fr.height=t.height;let i=fr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=fr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ki(e[i]/255)*255):e[i]=ki(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zp=0,ka=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Do(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cl(s[a].image)):r.push(Cl(s[a]))}else r=Cl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Cl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bp=0,Hn=class n extends ds{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ys,s=Ys,r=_i,a=js,o=oi,l=zi,c=n.DEFAULT_ANISOTROPY,h=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Do(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pc:t.x=t.x-Math.floor(t.x);break;case Ys:t.x=t.x<0?0:1;break;case mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pc:t.y=t.y-Math.floor(t.y);break;case Ys:t.y=t.y<0?0:1;break;case mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Af;Hn.DEFAULT_ANISOTROPY=1;var ke=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],m=l[9],_=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(p+1)/2,N=(d+1)/2,R=(h+f)/4,L=(u+_)/4,B=(m+g)/4;return y>v&&y>N?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=R/i,r=L/i):v>N?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=R/s,r=B/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=L/r,s=B/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends ds{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Hn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ka(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends Xc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},za=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qc=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],p=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==f||c!==p||h!==m){let g=1-o,d=l*f+c*p+h*m+u*_,x=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let N=Math.sqrt(y),R=Math.atan2(N,d*x);g=Math.sin(g*R)/N,o=Math.sin(o*R)/N}let v=o*x;if(l=l*g+f*v,c=c*g+p*v,h=h*g+m*v,u=u*g+_*v,g===1-o){let N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*f,t[e+1]=l*m+h*f+c*u-o*p,t[e+2]=c*m+h*p+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"YZX":this._x=f*h*u+c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u-f*p*m;break;case"XZY":this._x=f*h*u-c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(dn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rl.copy(this).projectOnVector(t),this.sub(Rl)}reflect(t){return this.sub(Rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new H,Du=new ps,Js=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(co),aa.subVectors(this.max,co),dr.subVectors(t.a,co),pr.subVectors(t.b,co),mr.subVectors(t.c,co),ns.subVectors(pr,dr),is.subVectors(mr,pr),Os.subVectors(dr,mr);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Os.z,Os.y,ns.z,0,-ns.x,is.z,0,-is.x,Os.z,0,-Os.x,-ns.y,ns.x,0,-is.y,is.x,0,-Os.y,Os.x,0];return!Il(e,dr,pr,mr,aa)||(e=[1,0,0,0,1,0,0,0,1],!Il(e,dr,pr,mr,aa))?!1:(la.crossVectors(ns,is),e=[la.x,la.y,la.z],Il(e,dr,pr,mr,aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ri=[new H,new H,new H,new H,new H,new H,new H,new H],ii=new H,oa=new Js,dr=new H,pr=new H,mr=new H,ns=new H,is=new H,Os=new H,co=new H,aa=new H,la=new H,ks=new H;function Il(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ks.fromArray(n,r);let o=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),h=i.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Vp=new Js,ho=new H,Pl=new H,Nr=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Vp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);let e=ho.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ho,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(Pl)),this.expandByPoint(ho.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ii=new H,Ll=new H,ca=new H,ss=new H,Dl=new H,ha=new H,Ul=new H,vo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ll.copy(t).add(e).multiplyScalar(.5),ca.copy(e).sub(t).normalize(),ss.copy(this.origin).sub(Ll);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ca),o=ss.dot(this.direction),l=-ss.dot(ca),c=ss.lengthSq(),h=Math.abs(1-a*a),u,f,p,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ll).addScaledVector(ca,f),p}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);let i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,i,s,r){Dl.subVectors(e,t),ha.subVectors(i,t),Ul.crossVectors(Dl,ha);let a=this.direction.dot(Ul),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ss.subVectors(this.origin,t);let l=o*this.direction.dot(ha.crossVectors(ss,ha));if(l<0)return null;let c=o*this.direction.dot(Dl.cross(ss));if(c<0||l+c>a)return null;let h=-o*ss.dot(Ul);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,f,p,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,p,m,_,g)}set(t,e,i,s,r,a,o,l,c,h,u,f,p,m,_,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=m,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),a=1/gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,m=c*h,_=c*u;e[0]=f+_*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,m=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,p=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hp,t,Gp)}lookAt(t,e,i){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),rs.crossVectors(i,kn),rs.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),rs.crossVectors(i,kn)),rs.normalize(),ua.crossVectors(kn,rs),s[0]=rs.x,s[4]=ua.x,s[8]=kn.x,s[1]=rs.y,s[5]=ua.y,s[9]=kn.y,s[2]=rs.z,s[6]=ua.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],m=i[2],_=i[6],g=i[10],d=i[14],x=i[3],y=i[7],v=i[11],N=i[15],R=s[0],L=s[4],B=s[8],S=s[12],b=s[1],I=s[5],q=s[9],M=s[13],E=s[2],O=s[6],k=s[10],j=s[14],$=s[3],ft=s[7],xt=s[11],Tt=s[15];return r[0]=a*R+o*b+l*E+c*$,r[4]=a*L+o*I+l*O+c*ft,r[8]=a*B+o*q+l*k+c*xt,r[12]=a*S+o*M+l*j+c*Tt,r[1]=h*R+u*b+f*E+p*$,r[5]=h*L+u*I+f*O+p*ft,r[9]=h*B+u*q+f*k+p*xt,r[13]=h*S+u*M+f*j+p*Tt,r[2]=m*R+_*b+g*E+d*$,r[6]=m*L+_*I+g*O+d*ft,r[10]=m*B+_*q+g*k+d*xt,r[14]=m*S+_*M+g*j+d*Tt,r[3]=x*R+y*b+v*E+N*$,r[7]=x*L+y*I+v*O+N*ft,r[11]=x*B+y*q+v*k+N*xt,r[15]=x*S+y*M+v*j+N*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],m=t[3],_=t[7],g=t[11],d=t[15];return m*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*p-i*l*p)+_*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+g*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],m=t[12],_=t[13],g=t[14],d=t[15],x=u*g*c-_*f*c+_*l*p-o*g*p-u*l*d+o*f*d,y=m*f*c-h*g*c-m*l*p+a*g*p+h*l*d-a*f*d,v=h*_*c-m*u*c+m*o*p-a*_*p-h*o*d+a*u*d,N=m*u*l-h*_*l-m*o*f+a*_*f+h*o*g-a*u*g,R=e*x+i*y+s*v+r*N;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return t[0]=x*L,t[1]=(_*f*r-u*g*r-_*s*p+i*g*p+u*s*d-i*f*d)*L,t[2]=(o*g*r-_*l*r+_*s*c-i*g*c-o*s*d+i*l*d)*L,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*p-i*l*p)*L,t[4]=y*L,t[5]=(h*g*r-m*f*r+m*s*p-e*g*p-h*s*d+e*f*d)*L,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*d-e*l*d)*L,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*L,t[8]=v*L,t[9]=(m*u*r-h*_*r-m*i*p+e*_*p+h*i*d-e*u*d)*L,t[10]=(a*_*r-m*o*r+m*i*c-e*_*c-a*i*d+e*o*d)*L,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*L,t[12]=N*L,t[13]=(h*_*s-m*u*s+m*i*f-e*_*f-h*i*g+e*u*g)*L,t[14]=(m*o*s-a*_*s-m*i*l+e*_*l+a*i*g-e*o*g)*L,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,m=r*u,_=a*h,g=a*u,d=o*u,x=l*c,y=l*h,v=l*u,N=i.x,R=i.y,L=i.z;return s[0]=(1-(_+d))*N,s[1]=(p+v)*N,s[2]=(m-y)*N,s[3]=0,s[4]=(p-v)*R,s[5]=(1-(f+d))*R,s[6]=(g+x)*R,s[7]=0,s[8]=(m+y)*L,s[9]=(g-x)*L,s[10]=(1-(f+_))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=gr.set(s[0],s[1],s[2]).length(),a=gr.set(s[4],s[5],s[6]).length(),o=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],si.copy(this);let c=1/r,h=1/a,u=1/o;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,e.setFromRotationMatrix(si),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Oi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,m;if(o===Oi)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Fa)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Oi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*c,p=(i+s)*h,m,_;if(o===Oi)m=(a+r)*u,_=-2*u;else if(o===Fa)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gr=new H,si=new Ee,Hp=new H(0,0,0),Gp=new H(1,1,1),rs=new H,ua=new H,kn=new H,Uu=new Ee,Nu=new ps,yi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wp=0,Fu=new H,xr=new ps,Pi=new Ee,fa=new H,uo=new H,Xp=new H,qp=new ps,Ou=new H(1,0,0),ku=new H(0,1,0),zu=new H(0,0,1),Bu={type:"added"},Yp={type:"removed"},_r={type:"childadded",child:null},Nl={type:"childremoved",child:null},pn=class n extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Do(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new yi,i=new ps,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Zt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(Ou,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(zu,t)}translateOnAxis(t,e){return Fu.copy(t).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ou,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fa.copy(t):fa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(uo,fa,this.up):Pi.lookAt(fa,uo,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Pi),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bu),_r.child=t,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yp),Nl.child=t,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bu),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,Xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};pn.DEFAULT_UP=new H(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new H,Li=new H,Fl=new H,Di=new H,yr=new H,vr=new H,Vu=new H,Ol=new H,kl=new H,zl=new H,Bl=new ke,Vl=new ke,Hl=new ke,Xs=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ri.subVectors(s,e),Li.subVectors(i,e),Fl.subVectors(t,e);let a=ri.dot(ri),o=ri.dot(Li),l=ri.dot(Fl),c=Li.dot(Li),h=Li.dot(Fl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Bl.setScalar(0),Vl.setScalar(0),Hl.setScalar(0),Bl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,i),Hl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(Hl,r.z),a}static isFrontFacing(t,e,i,s){return ri.subVectors(i,e),Li.subVectors(t,e),ri.cross(Li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ri.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;yr.subVectors(s,i),vr.subVectors(r,i),Ol.subVectors(t,i);let l=yr.dot(Ol),c=vr.dot(Ol);if(l<=0&&c<=0)return e.copy(i);kl.subVectors(t,s);let h=yr.dot(kl),u=vr.dot(kl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(yr,a);zl.subVectors(t,r);let p=yr.dot(zl),m=vr.dot(zl);if(m>=0&&p<=m)return e.copy(r);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(vr,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Vu.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Vu,o);let d=1/(g+_+f);return a=_*d,o=f*d,e.copy(i).addScaledVector(yr,a).addScaledVector(vr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},da={h:0,s:0,l:0};function Gl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ce=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=Up(t,1),e=dn(e,0,1),i=dn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Gl(a,r,t+1/3),this.g=Gl(a,r,t),this.b=Gl(a,r,t-1/3)}return fe.toWorkingColorSpace(this,s),this}setStyle(t,e=vn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let i=Vf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return fe.fromWorkingColorSpace(fn.copy(this),t),Math.round(dn(fn.r*255,0,255))*65536+Math.round(dn(fn.g*255,0,255))*256+Math.round(dn(fn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(fn.copy(this),e);let i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=vn){fe.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,i=fn.g,s=fn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(da);let i=El(os.h,da.h,e),s=El(os.s,da.s,e),r=El(os.l,da.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ce;ce.NAMES=Vf;var jp=0,ms=class extends ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Do(),this.name="",this.blending=Er,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(i.blending=this.blending),this.side!==fs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ic&&(i.blendSrc=this.blendSrc),this.blendDst!==sc&&(i.blendDst=this.blendDst),this.blendEquation!==Ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},jn=class extends ms{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new H,pa=new kt,Cn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Tu,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=lo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=En(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=lo(e,this.array)),e}setX(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=lo(e,this.array)),e}setY(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=lo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=lo(e,this.array)),e}setW(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),i=En(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),i=En(i,this.array),s=En(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),i=En(i,this.array),s=En(s,this.array),r=En(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Tu&&(t.usage=this.usage),t}};var Ba=class extends Cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Va=class extends Cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ye=class extends Cn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zp=0,Yn=new Ee,Wl=new pn,Mr=new H,zn=new Js,fo=new Js,nn=new H,sn=class n extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Do(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bf(t)?Va:Ba)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,i){return Yn.makeTranslation(t,e,i),this.applyMatrix4(Yn),this}scale(t,e,i){return Yn.makeScale(t,e,i),this.applyMatrix4(Yn),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Js);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fo.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(zn.min,fo.min),zn.expandByPoint(nn),nn.addVectors(zn.max,fo.max),zn.expandByPoint(nn)):(zn.expandByPoint(fo.min),zn.expandByPoint(fo.max))}zn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nn.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(t,c),nn.add(Mr)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Cn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let B=0;B<i.count;B++)o[B]=new H,l[B]=new H;let c=new H,h=new H,u=new H,f=new kt,p=new kt,m=new kt,_=new H,g=new H;function d(B,S,b){c.fromBufferAttribute(i,B),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,B),p.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),h.sub(c),u.sub(c),p.sub(f),m.sub(f);let I=1/(p.x*m.y-m.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(I),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(I),o[B].add(_),o[S].add(_),o[b].add(_),l[B].add(g),l[S].add(g),l[b].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let B=0,S=x.length;B<S;++B){let b=x[B],I=b.start,q=b.count;for(let M=I,E=I+q;M<E;M+=3)d(t.getX(M+0),t.getX(M+1),t.getX(M+2))}let y=new H,v=new H,N=new H,R=new H;function L(B){N.fromBufferAttribute(s,B),R.copy(N);let S=o[B];y.copy(S),y.sub(N.multiplyScalar(N.dot(S))).normalize(),v.crossVectors(R,S);let I=v.dot(l[B])<0?-1:1;a.setXYZW(B,y.x,y.y,y.z,I)}for(let B=0,S=x.length;B<S;++B){let b=x[B],I=b.start,q=b.count;for(let M=I,E=I+q;M<E;M+=3)L(t.getX(M+0)),L(t.getX(M+1)),L(t.getX(M+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let d=0;d<h;d++)f[m++]=c[p++]}return new Cn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hu=new Ee,zs=new vo,ma=new Nr,Gu=new H,ga=new H,xa=new H,_a=new H,Xl=new H,ya=new H,Wu=new H,va=new H,Ie=class extends pn{constructor(t=new sn,e=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Xl.fromBufferAttribute(u,t),a?ya.addScaledVector(Xl,h):ya.addScaledVector(Xl.sub(e),h))}e.add(ya)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(ma.containsPoint(zs.origin)===!1&&(zs.intersectSphere(ma,Gu)===null||zs.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Hu.copy(r).invert(),zs.copy(t.ray).applyMatrix4(Hu),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let g=f[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,N=y;v<N;v+=3){let R=o.getX(v),L=o.getX(v+1),B=o.getX(v+2);s=Ma(this,d,t,i,c,h,u,R,L,B),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){let x=o.getX(g),y=o.getX(g+1),v=o.getX(g+2);s=Ma(this,a,t,i,c,h,u,x,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let g=f[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,N=y;v<N;v+=3){let R=v,L=v+1,B=v+2;s=Ma(this,d,t,i,c,h,u,R,L,B),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){let x=g,y=g+1,v=g+2;s=Ma(this,a,t,i,c,h,u,x,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Jp(n,t,e,i,s,r,a,o){let l;if(t.side===An?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===fs,o),l===null)return null;va.copy(o),va.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:n}}function Ma(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ga),n.getVertexPosition(l,xa),n.getVertexPosition(c,_a);let h=Jp(n,t,e,i,ga,xa,_a,Wu);if(h){let u=new H;Xs.getBarycoord(Wu,ga,xa,_a,u),s&&(h.uv=Xs.getInterpolatedAttribute(s,o,l,c,u,new kt)),r&&(h.uv1=Xs.getInterpolatedAttribute(r,o,l,c,u,new kt)),a&&(h.normal=Xs.getInterpolatedAttribute(a,o,l,c,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new H,materialIndex:0};Xs.getNormal(ga,xa,_a,f.normal),h.face=f,h.barycoord=u}return h}var Zn=class n extends sn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function m(_,g,d,x,y,v,N,R,L,B,S){let b=v/L,I=N/B,q=v/2,M=N/2,E=R/2,O=L+1,k=B+1,j=0,$=0,ft=new H;for(let xt=0;xt<k;xt++){let Tt=xt*I-M;for(let qt=0;qt<O;qt++){let ue=qt*b-q;ft[_]=ue*x,ft[g]=Tt*y,ft[d]=E,c.push(ft.x,ft.y,ft.z),ft[_]=0,ft[g]=0,ft[d]=R>0?1:-1,h.push(ft.x,ft.y,ft.z),u.push(qt/L),u.push(1-xt/B),j+=1}}for(let xt=0;xt<B;xt++)for(let Tt=0;Tt<L;Tt++){let qt=f+Tt+O*xt,ue=f+Tt+O*(xt+1),ot=f+(Tt+1)+O*(xt+1),mt=f+(Tt+1)+O*xt;l.push(qt,ue,mt),l.push(ue,ot,mt),$+=6}o.addGroup(p,$,S),p+=$,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function yn(n){let t={};for(let e=0;e<n.length;e++){let i=Fr(n[e]);for(let s in i)t[s]=i[s]}return t}function $p(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Kp={clone:Fr,merge:yn},Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends ms{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fr(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ha=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Oi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new H,Xu=new kt,qu=new kt,Bn=class extends Ha{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gc*2*Math.atan(Math.tan(Tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,qu),e.subVectors(qu,Xu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},br=-90,Sr=1,Yc=class extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(br,Sr,t,e);s.layers=this.layers,this.add(s);let r=new Bn(br,Sr,t,e);r.layers=this.layers,this.add(r);let a=new Bn(br,Sr,t,e);a.layers=this.layers,this.add(a);let o=new Bn(br,Sr,t,e);o.layers=this.layers,this.add(o);let l=new Bn(br,Sr,t,e);l.layers=this.layers,this.add(l);let c=new Bn(br,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ga=class extends Hn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Pr,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jc=class extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ga(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_i}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:hs});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===js&&(e.minFilter=_i),new Yc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ql=new H,em=new H,nm=new Zt,Ni=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ql.subVectors(i,e).cross(em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ql),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||nm.getNormalMatrix(t),s=this.coplanarPoint(ql).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bs=new Nr,ba=new H,bo=class{constructor(t=new Ni,e=new Ni,i=new Ni,s=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],m=s[9],_=s[10],g=s[11],d=s[12],x=s[13],y=s[14],v=s[15];if(i[0].setComponents(l-r,f-c,g-p,v-d).normalize(),i[1].setComponents(l+r,f+c,g+p,v+d).normalize(),i[2].setComponents(l+a,f+h,g+m,v+x).normalize(),i[3].setComponents(l-a,f-h,g-m,v-x).normalize(),i[4].setComponents(l-o,f-u,g-_,v-y).normalize(),e===Oi)i[5].setComponents(l+o,f+u,g+_,v+y).normalize();else if(e===Fa)i[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){return Bs.center.set(0,0,0),Bs.radius=.7071067811865476,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gf(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function im(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<u.length;p++){let m=u[f],_=u[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,m=u.length;p<m;p++){let _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var $s=class n extends sn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],m=[],_=[],g=[];for(let d=0;d<h;d++){let x=d*f-a;for(let y=0;y<c;y++){let v=y*u-r;m.push(v,-x,0),_.push(0,0,1),g.push(y/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){let y=x+c*d,v=x+c*(d+1),N=x+1+c*(d+1),R=x+1+c*d;p.push(y,v,R),p.push(v,N,R)}this.setIndex(p),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hm=`#ifdef USE_AOMAP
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
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fm=`#ifdef USE_BATCHING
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
#endif`,dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xm=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Am=`#define PI 3.141592653589793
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
} // validated`,Cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xm=`#ifdef USE_GRADIENTMAP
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
}`,qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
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
#endif`,n0=`struct PhysicalMaterial {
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
}`,i0=`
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s1=`uniform sampler2D t2D;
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`#include <common>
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
}`,h1=`#if DEPTH_PACKING == 3200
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
}`,u1=`#define DISTANCE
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
}`,f1=`#define DISTANCE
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`uniform float scale;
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,_1=`uniform vec3 diffuse;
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
}`,y1=`#define LAMBERT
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
}`,v1=`#define LAMBERT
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
}`,M1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,S1=`#define NORMAL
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
}`,w1=`#define NORMAL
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
}`,T1=`#define PHONG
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
}`,E1=`#define PHONG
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
}`,A1=`#define STANDARD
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
}`,C1=`#define STANDARD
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
}`,R1=`#define TOON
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
}`,I1=`#define TOON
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
}`,P1=`uniform float size;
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
}`,L1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,U1=`uniform vec3 color;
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
}`,N1=`uniform float rotation;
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
}`,F1=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:sm,alphahash_pars_fragment:rm,alphamap_fragment:om,alphamap_pars_fragment:am,alphatest_fragment:lm,alphatest_pars_fragment:cm,aomap_fragment:hm,aomap_pars_fragment:um,batching_pars_vertex:fm,batching_vertex:dm,begin_vertex:pm,beginnormal_vertex:mm,bsdfs:gm,iridescence_fragment:xm,bumpmap_pars_fragment:_m,clipping_planes_fragment:ym,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:Mm,clipping_planes_vertex:bm,color_fragment:Sm,color_pars_fragment:wm,color_pars_vertex:Tm,color_vertex:Em,common:Am,cube_uv_reflection_fragment:Cm,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Im,displacementmap_vertex:Pm,emissivemap_fragment:Lm,emissivemap_pars_fragment:Dm,colorspace_fragment:Um,colorspace_pars_fragment:Nm,envmap_fragment:Fm,envmap_common_pars_fragment:Om,envmap_pars_fragment:km,envmap_pars_vertex:zm,envmap_physical_pars_fragment:Jm,envmap_vertex:Bm,fog_vertex:Vm,fog_pars_vertex:Hm,fog_fragment:Gm,fog_pars_fragment:Wm,gradientmap_pars_fragment:Xm,lightmap_pars_fragment:qm,lights_lambert_fragment:Ym,lights_lambert_pars_fragment:jm,lights_pars_begin:Zm,lights_toon_fragment:$m,lights_toon_pars_fragment:Km,lights_phong_fragment:Qm,lights_phong_pars_fragment:t0,lights_physical_fragment:e0,lights_physical_pars_fragment:n0,lights_fragment_begin:i0,lights_fragment_maps:s0,lights_fragment_end:r0,logdepthbuf_fragment:o0,logdepthbuf_pars_fragment:a0,logdepthbuf_pars_vertex:l0,logdepthbuf_vertex:c0,map_fragment:h0,map_pars_fragment:u0,map_particle_fragment:f0,map_particle_pars_fragment:d0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:m0,morphinstance_vertex:g0,morphcolor_vertex:x0,morphnormal_vertex:_0,morphtarget_pars_vertex:y0,morphtarget_vertex:v0,normal_fragment_begin:M0,normal_fragment_maps:b0,normal_pars_fragment:S0,normal_pars_vertex:w0,normal_vertex:T0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:C0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:I0,opaque_fragment:P0,packing:L0,premultiplied_alpha_fragment:D0,project_vertex:U0,dithering_fragment:N0,dithering_pars_fragment:F0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:B0,shadowmap_vertex:V0,shadowmask_pars_fragment:H0,skinbase_vertex:G0,skinning_pars_vertex:W0,skinning_vertex:X0,skinnormal_vertex:q0,specularmap_fragment:Y0,specularmap_pars_fragment:j0,tonemapping_fragment:Z0,tonemapping_pars_fragment:J0,transmission_fragment:$0,transmission_pars_fragment:K0,uv_pars_fragment:Q0,uv_pars_vertex:t1,uv_vertex:e1,worldpos_vertex:n1,background_vert:i1,background_frag:s1,backgroundCube_vert:r1,backgroundCube_frag:o1,cube_vert:a1,cube_frag:l1,depth_vert:c1,depth_frag:h1,distanceRGBA_vert:u1,distanceRGBA_frag:f1,equirect_vert:d1,equirect_frag:p1,linedashed_vert:m1,linedashed_frag:g1,meshbasic_vert:x1,meshbasic_frag:_1,meshlambert_vert:y1,meshlambert_frag:v1,meshmatcap_vert:M1,meshmatcap_frag:b1,meshnormal_vert:S1,meshnormal_frag:w1,meshphong_vert:T1,meshphong_frag:E1,meshphysical_vert:A1,meshphysical_frag:C1,meshtoon_vert:R1,meshtoon_frag:I1,points_vert:P1,points_frag:L1,shadow_vert:D1,shadow_frag:U1,sprite_vert:N1,sprite_frag:F1},yt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},xi={basic:{uniforms:yn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:yn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ce(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:yn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:yn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:yn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new ce(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:yn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:yn([yt.points,yt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:yn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:yn([yt.common,yt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:yn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:yn([yt.sprite,yt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:yn([yt.common,yt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:yn([yt.lights,yt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};xi.physical={uniforms:yn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Sa={r:0,b:0,g:0},Vs=new yi,O1=new Ee;function k1(n,t,e,i,s,r,a){let o=new ce(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function m(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function _(x){let y=!1,v=m(x);v===null?d(o,l):v&&v.isColor&&(d(v,1),y=!0);let N=n.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,y){let v=m(y);v&&(v.isCubeTexture||v.mapping===Qa)?(h===void 0&&(h=new Ie(new Zn(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Fr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vs.copy(y.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(O1.makeRotationFromEuler(Vs)),h.material.toneMapped=fe.getTransfer(v.colorSpace)!==Te,(u!==v||f!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ie(new $s(2,2),new Jn({name:"BackgroundMaterial",uniforms:Fr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=fe.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,y){x.getRGB(Sa,Hf(n)),i.buffers.color.setClear(Sa.r,Sa.g,Sa.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(o,l)},render:_,addToRenderList:g}}function z1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(b,I,q,M,E){let O=!1,k=u(M,q,I);r!==k&&(r=k,c(r.object)),O=p(b,M,q,E),O&&m(b,M,q,E),E!==null&&t.update(E,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(b,I,q,M),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,I,q){let M=q.wireframe===!0,E=i[b.id];E===void 0&&(E={},i[b.id]=E);let O=E[I.id];O===void 0&&(O={},E[I.id]=O);let k=O[M];return k===void 0&&(k=f(l()),O[M]=k),k}function f(b){let I=[],q=[],M=[];for(let E=0;E<e;E++)I[E]=0,q[E]=0,M[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:q,attributeDivisors:M,object:b,attributes:{},index:null}}function p(b,I,q,M){let E=r.attributes,O=I.attributes,k=0,j=q.getAttributes();for(let $ in j)if(j[$].location>=0){let xt=E[$],Tt=O[$];if(Tt===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(Tt=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(Tt=b.instanceColor)),xt===void 0||xt.attribute!==Tt||Tt&&xt.data!==Tt.data)return!0;k++}return r.attributesNum!==k||r.index!==M}function m(b,I,q,M){let E={},O=I.attributes,k=0,j=q.getAttributes();for(let $ in j)if(j[$].location>=0){let xt=O[$];xt===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor));let Tt={};Tt.attribute=xt,xt&&xt.data&&(Tt.data=xt.data),E[$]=Tt,k++}r.attributes=E,r.attributesNum=k,r.index=M}function _(){let b=r.newAttributes;for(let I=0,q=b.length;I<q;I++)b[I]=0}function g(b){d(b,0)}function d(b,I){let q=r.newAttributes,M=r.enabledAttributes,E=r.attributeDivisors;q[b]=1,M[b]===0&&(n.enableVertexAttribArray(b),M[b]=1),E[b]!==I&&(n.vertexAttribDivisor(b,I),E[b]=I)}function x(){let b=r.newAttributes,I=r.enabledAttributes;for(let q=0,M=I.length;q<M;q++)I[q]!==b[q]&&(n.disableVertexAttribArray(q),I[q]=0)}function y(b,I,q,M,E,O,k){k===!0?n.vertexAttribIPointer(b,I,q,E,O):n.vertexAttribPointer(b,I,q,M,E,O)}function v(b,I,q,M){_();let E=M.attributes,O=q.getAttributes(),k=I.defaultAttributeValues;for(let j in O){let $=O[j];if($.location>=0){let ft=E[j];if(ft===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),ft!==void 0){let xt=ft.normalized,Tt=ft.itemSize,qt=t.get(ft);if(qt===void 0)continue;let ue=qt.buffer,ot=qt.type,mt=qt.bytesPerElement,Et=ot===n.INT||ot===n.UNSIGNED_INT||ft.gpuType===Ah;if(ft.isInterleavedBufferAttribute){let _t=ft.data,zt=_t.stride,Wt=ft.offset;if(_t.isInstancedInterleavedBuffer){for(let Kt=0;Kt<$.locationSize;Kt++)d($.location+Kt,_t.meshPerAttribute);b.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Kt=0;Kt<$.locationSize;Kt++)g($.location+Kt);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let Kt=0;Kt<$.locationSize;Kt++)y($.location+Kt,Tt/$.locationSize,ot,xt,zt*mt,(Wt+Tt/$.locationSize*Kt)*mt,Et)}else{if(ft.isInstancedBufferAttribute){for(let _t=0;_t<$.locationSize;_t++)d($.location+_t,ft.meshPerAttribute);b.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let _t=0;_t<$.locationSize;_t++)g($.location+_t);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let _t=0;_t<$.locationSize;_t++)y($.location+_t,Tt/$.locationSize,ot,xt,Tt*mt,Tt/$.locationSize*_t*mt,Et)}}else if(k!==void 0){let xt=k[j];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv($.location,xt);break;case 3:n.vertexAttrib3fv($.location,xt);break;case 4:n.vertexAttrib4fv($.location,xt);break;default:n.vertexAttrib1fv($.location,xt)}}}}x()}function N(){B();for(let b in i){let I=i[b];for(let q in I){let M=I[q];for(let E in M)h(M[E].object),delete M[E];delete I[q]}delete i[b]}}function R(b){if(i[b.id]===void 0)return;let I=i[b.id];for(let q in I){let M=I[q];for(let E in M)h(M[E].object),delete M[E];delete I[q]}delete i[b.id]}function L(b){for(let I in i){let q=i[I];if(q[b.id]===void 0)continue;let M=q[b.id];for(let E in M)h(M[E].object),delete M[E];delete q[b.id]}}function B(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:S,dispose:N,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function B1(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*f[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function V1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==oi&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let B=L===Lo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==zi&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Fi&&!B)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=m>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:N,maxSamples:R}}function H1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ni,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,d=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,y=x*4,v=d.clippingState||null;l.value=v,v=h(m,f,y,p);for(let N=0;N!==y;++N)v[N]=e[N];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let d=p+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,v=p;y!==_;++y,v+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function G1(n){let t=new WeakMap;function e(a,o){return o===fc?a.mapping=Pr:o===dc&&(a.mapping=Lr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===fc||o===dc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new jc(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var gs=class extends Ha{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tr=4,Yu=[.125,.215,.35,.446,.526,.582],qs=20,Yl=new gs,ju=new ce,jl=null,Zl=0,Jl=0,$l=!1,Gs=(1+Math.sqrt(5))/2,wr=1/Gs,Zu=[new H(-Gs,wr,0),new H(Gs,wr,0),new H(-wr,0,Gs),new H(wr,0,Gs),new H(0,Gs,-wr),new H(0,Gs,wr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Wa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){jl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jl,Zl,Jl),this._renderer.xr.enabled=$l,t.scissorTest=!1,wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pr||t.mapping===Lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:Lo,format:oi,colorSpace:Hr,depthBuffer:!1},s=Ju(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ju(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W1(r)),this._blurMaterial=X1(r,t,e)}return s}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,Yl)}_sceneToCubeUV(t,e,i,s){let o=new Bn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ju),h.toneMapping=us,h.autoClear=!1;let p=new jn({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),m=new Ie(new Zn,p),_=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,_=!0):(p.color.copy(ju),_=!0);for(let d=0;d<6;d++){let x=d%3;x===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):x===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let y=this._cubeSize;wa(s,x*y,d>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Pr||t.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;wa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Yl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zu[(s-r-1)%Zu.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ie(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*qs-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):qs;g>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qs}`);let d=[],x=0;for(let L=0;L<qs;++L){let B=L/_,S=Math.exp(-B*B/2);d.push(S),L===0?x+=S:L<g&&(x+=2*S)}for(let L=0;L<d.length;L++)d[L]=d[L]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-i;let v=this._sizeLods[s],N=3*v*(s>y-Tr?s-y+Tr:0),R=4*(this._cubeSize-v);wa(e,N,R,3*v,2*v),l.setRenderTarget(e),l.render(u,Yl)}};function W1(n){let t=[],e=[],i=[],s=n,r=n-Tr+1+Yu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Tr?l=Yu[a-n+Tr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,_=3,g=2,d=1,x=new Float32Array(_*m*p),y=new Float32Array(g*m*p),v=new Float32Array(d*m*p);for(let R=0;R<p;R++){let L=R%3*2/3-1,B=R>2?0:-1,S=[L,B,0,L+2/3,B,0,L+2/3,B+1,0,L,B,0,L+2/3,B+1,0,L,B+1,0];x.set(S,_*m*R),y.set(f,g*m*R);let b=[R,R,R,R,R,R];v.set(b,d*m*R)}let N=new sn;N.setAttribute("position",new Cn(x,_)),N.setAttribute("uv",new Cn(y,g)),N.setAttribute("faceIndex",new Cn(v,d)),t.push(N),s>Tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ju(n,t,e){let i=new Bi(n,t,e);return i.texture.mapping=Qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function X1(n,t,e){let i=new Float32Array(qs),s=new H(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function $u(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Ku(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Dh(){return`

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
	`}function q1(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===fc||l===dc,h=l===Pr||l===Lr;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Wa(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Wa(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Y1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&po("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function j1(n,t,e,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let _=f.morphAttributes[m];for(let g=0,d=_.length;g<d;g++)t.remove(_[g])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let m in p){let _=p[m];for(let g=0,d=_.length;g<d;g++)t.update(_[g],n.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,m=u.attributes.position,_=0;if(p!==null){let x=p.array;_=p.version;for(let y=0,v=x.length;y<v;y+=3){let N=x[y+0],R=x[y+1],L=x[y+2];f.push(N,R,R,L,L,N)}}else if(m!==void 0){let x=m.array;_=m.version;for(let y=0,v=x.length/3-1;y<v;y+=3){let N=y+0,R=y+1,L=y+2;f.push(N,R,R,L,L,N)}}else return;let g=new(Bf(f)?Va:Ba)(f,1);g.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,g)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Z1(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),e.update(p,i,1)}function c(f,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,f*a,m),e.update(p,i,m))}function h(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];e.update(g,i,1)}function u(f,p,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,_,0,m);let d=0;for(let x=0;x<m;x++)d+=p[x]*_[x];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function J1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function $1(n,t,e){let i=new WeakMap,s=new ke;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let S=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let v=o.attributes.position.count*y,N=1;v>t.maxTextureSize&&(N=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*N*4*u),L=new za(R,v,N,u);L.type=Fi,L.needsUpdate=!0;let B=y*4;for(let b=0;b<u;b++){let I=g[b],q=d[b],M=x[b],E=v*N*4*b;for(let O=0;O<I.count;O++){let k=O*B;p===!0&&(s.fromBufferAttribute(I,O),R[E+k+0]=s.x,R[E+k+1]=s.y,R[E+k+2]=s.z,R[E+k+3]=0),m===!0&&(s.fromBufferAttribute(q,O),R[E+k+4]=s.x,R[E+k+5]=s.y,R[E+k+6]=s.z,R[E+k+7]=0),_===!0&&(s.fromBufferAttribute(M,O),R[E+k+8]=s.x,R[E+k+9]=s.y,R[E+k+10]=s.z,R[E+k+11]=M.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new kt(v,N)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function K1(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Xa=class extends Hn{constructor(t,e,i,s,r,a,o,l,c,h=Ar){if(h!==Ar&&h!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ar&&(i=Zs),i===void 0&&h===Ur&&(i=Dr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ai,this.minFilter=l!==void 0?l:ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wf=new Hn,Qu=new Xa(1,1),Xf=new za,qf=new qc,Yf=new Ga,tf=[],ef=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function Gr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=tf[s];if(r===void 0&&(r=new Float32Array(s),tf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function el(n,t){let e=ef[t];e===void 0&&(e=new Int32Array(t),ef[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Q1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function ig(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;rf.set(i),n.uniformMatrix2fv(this.addr,!1,rf),Je(e,i)}}function sg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;sf.set(i),n.uniformMatrix3fv(this.addr,!1,sf),Je(e,i)}}function rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;nf.set(i),n.uniformMatrix4fv(this.addr,!1,nf),Je(e,i)}}function og(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function hg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function pg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Qu.compareFunction=zf,r=Qu):r=Wf,e.setTexture2D(t||r,s)}function mg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||qf,s)}function gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Yf,s)}function xg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Xf,s)}function _g(n){switch(n){case 5126:return Q1;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return ug;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}function yg(n,t){n.uniform1fv(this.addr,t)}function vg(n,t){let e=Gr(t,this.size,2);n.uniform2fv(this.addr,e)}function Mg(n,t){let e=Gr(t,this.size,3);n.uniform3fv(this.addr,e)}function bg(n,t){let e=Gr(t,this.size,4);n.uniform4fv(this.addr,e)}function Sg(n,t){let e=Gr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function wg(n,t){let e=Gr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Tg(n,t){let e=Gr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Eg(n,t){n.uniform1iv(this.addr,t)}function Ag(n,t){n.uniform2iv(this.addr,t)}function Cg(n,t){n.uniform3iv(this.addr,t)}function Rg(n,t){n.uniform4iv(this.addr,t)}function Ig(n,t){n.uniform1uiv(this.addr,t)}function Pg(n,t){n.uniform2uiv(this.addr,t)}function Lg(n,t){n.uniform3uiv(this.addr,t)}function Dg(n,t){n.uniform4uiv(this.addr,t)}function Ug(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Wf,r[a])}function Ng(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qf,r[a])}function Fg(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Yf,r[a])}function Og(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xf,r[a])}function kg(n){switch(n){case 5126:return yg;case 35664:return vg;case 35665:return Mg;case 35666:return bg;case 35674:return Sg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Eg;case 35667:case 35671:return Ag;case 35668:case 35672:return Cg;case 35669:case 35673:return Rg;case 5125:return Ig;case 36294:return Pg;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}var Zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_g(e.type)}},Jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kg(e.type)}},$c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function of(n,t){n.seq.push(t),n.map[t.id]=t}function zg(n,t,e){let i=n.name,s=i.length;for(Kl.lastIndex=0;;){let r=Kl.exec(i),a=Kl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){of(e,c===void 0?new Zc(o,n,t):new Jc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new $c(o),of(e,u)),e=u}}}var Rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);zg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function af(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Bg=37297,Vg=0;function Hg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var lf=new Zt;function Gg(n){fe._getMatrix(lf,fe.workingColorSpace,n);let t=`mat3( ${lf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case tl:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function cf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Hg(n.getShaderSource(t),a)}else return s}function Wg(n,t){let e=Gg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xg(n,t){let e;switch(t){case gp:e="Linear";break;case xp:e="Reinhard";break;case _p:e="Cineon";break;case yp:e="ACESFilmic";break;case Mp:e="AgX";break;case bp:e="Neutral";break;case vp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ta=new H;function qg(){fe.getLuminanceCoefficients(Ta);let n=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function jg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function mo(n){return n!==""}function hf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(n){return n.replace(Jg,Kg)}var $g=new Map;function Kg(n,t){let e=Qt[t];if(e===void 0){let i=$g.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Kc(e)}var Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(n){return n.replace(Qg,tx)}function tx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function ex(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Tf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function nx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Pr:case Lr:t="ENVMAP_TYPE_CUBE";break;case Qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ix(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Lr&&(t="ENVMAP_MODE_REFRACTION"),t}function sx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ef:t="ENVMAP_BLENDING_MULTIPLY";break;case pp:t="ENVMAP_BLENDING_MIX";break;case mp:t="ENVMAP_BLENDING_ADD";break}return t}function rx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ox(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ex(e),c=nx(e),h=ix(e),u=sx(e),f=rx(e),p=Yg(e),m=jg(r),_=s.createProgram(),g,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mo).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mo).join(`
`),d.length>0&&(d+=`
`)):(g=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),d=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==us?"#define TONE_MAPPING":"",e.toneMapping!==us?Qt.tonemapping_pars_fragment:"",e.toneMapping!==us?Xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Wg("linearToOutputTexel",e.outputColorSpace),qg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),a=Kc(a),a=hf(a,e),a=uf(a,e),o=Kc(o),o=hf(o,e),o=uf(o,e),a=ff(a),o=ff(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=x+g+a,v=x+d+o,N=af(s,s.VERTEX_SHADER,y),R=af(s,s.FRAGMENT_SHADER,v);s.attachShader(_,N),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(I){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(_).trim(),M=s.getShaderInfoLog(N).trim(),E=s.getShaderInfoLog(R).trim(),O=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,N,R);else{let j=cf(s,N,"vertex"),$=cf(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+j+`
`+$)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(M===""||E==="")&&(k=!1);k&&(I.diagnostics={runnable:O,programLog:q,vertexShader:{log:M,prefix:g},fragmentShader:{log:E,prefix:d}})}s.deleteShader(N),s.deleteShader(R),B=new Rr(s,_),S=Zg(s,_)}let B;this.getUniforms=function(){return B===void 0&&L(this),B};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Bg)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=R,this}var ax=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new th(t),e.set(t,i)),i}},th=class{constructor(t){this.id=ax++,this.code=t,this.usedTimes=0}};function lx(n,t,e,i,s,r,a){let o=new Mo,l=new Qc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,b,I,q,M){let E=q.fog,O=M.geometry,k=S.isMeshStandardMaterial?q.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),$=j&&j.mapping===Qa?j.image.height:null,ft=m[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let xt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Tt=xt!==void 0?xt.length:0,qt=0;O.morphAttributes.position!==void 0&&(qt=1),O.morphAttributes.normal!==void 0&&(qt=2),O.morphAttributes.color!==void 0&&(qt=3);let ue,ot,mt,Et;if(ft){let le=xi[ft];ue=le.vertexShader,ot=le.fragmentShader}else ue=S.vertexShader,ot=S.fragmentShader,l.update(S),mt=l.getVertexShaderID(S),Et=l.getFragmentShaderID(S);let _t=n.getRenderTarget(),zt=n.state.buffers.depth.getReversed(),Wt=M.isInstancedMesh===!0,Kt=M.isBatchedMesh===!0,Ce=!!S.map,oe=!!S.matcap,Le=!!j,W=!!S.aoMap,en=!!S.lightMap,ne=!!S.bumpMap,se=!!S.normalMap,Ot=!!S.displacementMap,Re=!!S.emissiveMap,Ct=!!S.metalnessMap,P=!!S.roughnessMap,w=S.anisotropy>0,Q=S.clearcoat>0,lt=S.dispersion>0,ht=S.iridescence>0,rt=S.sheen>0,At=S.transmission>0,vt=w&&!!S.anisotropyMap,wt=Q&&!!S.clearcoatMap,ae=Q&&!!S.clearcoatNormalMap,F=Q&&!!S.clearcoatRoughnessMap,D=ht&&!!S.iridescenceMap,it=ht&&!!S.iridescenceThicknessMap,at=rt&&!!S.sheenColorMap,K=rt&&!!S.sheenRoughnessMap,dt=!!S.specularMap,ut=!!S.specularColorMap,Ut=!!S.specularIntensityMap,U=At&&!!S.transmissionMap,A=At&&!!S.thicknessMap,C=!!S.gradientMap,z=!!S.alphaMap,Y=S.alphaTest>0,nt=!!S.alphaHash,tt=!!S.extensions,Rt=us;S.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Rt=n.toneMapping);let Se={shaderID:ft,shaderType:S.type,shaderName:S.name,vertexShader:ue,fragmentShader:ot,defines:S.defines,customVertexShaderID:mt,customFragmentShaderID:Et,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Kt,batchingColor:Kt&&M._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&M.instanceColor!==null,instancingMorph:Wt&&M.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:_t===null?n.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Hr,alphaToCoverage:!!S.alphaToCoverage,map:Ce,matcap:oe,envMap:Le,envMapMode:Le&&j.mapping,envMapCubeUVHeight:$,aoMap:W,lightMap:en,bumpMap:ne,normalMap:se,displacementMap:f&&Ot,emissiveMap:Re,normalMapObjectSpace:se&&S.normalMapType===Ep,normalMapTangentSpace:se&&S.normalMapType===kf,metalnessMap:Ct,roughnessMap:P,anisotropy:w,anisotropyMap:vt,clearcoat:Q,clearcoatMap:wt,clearcoatNormalMap:ae,clearcoatRoughnessMap:F,dispersion:lt,iridescence:ht,iridescenceMap:D,iridescenceThicknessMap:it,sheen:rt,sheenColorMap:at,sheenRoughnessMap:K,specularMap:dt,specularColorMap:ut,specularIntensityMap:Ut,transmission:At,transmissionMap:U,thicknessMap:A,gradientMap:C,opaque:S.transparent===!1&&S.blending===Er&&S.alphaToCoverage===!1,alphaMap:z,alphaTest:Y,alphaHash:nt,combine:S.combine,mapUv:Ce&&_(S.map.channel),aoMapUv:W&&_(S.aoMap.channel),lightMapUv:en&&_(S.lightMap.channel),bumpMapUv:ne&&_(S.bumpMap.channel),normalMapUv:se&&_(S.normalMap.channel),displacementMapUv:Ot&&_(S.displacementMap.channel),emissiveMapUv:Re&&_(S.emissiveMap.channel),metalnessMapUv:Ct&&_(S.metalnessMap.channel),roughnessMapUv:P&&_(S.roughnessMap.channel),anisotropyMapUv:vt&&_(S.anisotropyMap.channel),clearcoatMapUv:wt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ae&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:D&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:it&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:at&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:K&&_(S.sheenRoughnessMap.channel),specularMapUv:dt&&_(S.specularMap.channel),specularColorMapUv:ut&&_(S.specularColorMap.channel),specularIntensityMapUv:Ut&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:A&&_(S.thicknessMap.channel),alphaMapUv:z&&_(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(se||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!O.attributes.uv&&(Ce||z),fog:!!E,useFog:S.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:zt,skinning:M.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:qt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Ce&&S.map.isVideoTexture===!0&&fe.getTransfer(S.map.colorSpace)===Te,decodeVideoTextureEmissive:Re&&S.emissiveMap.isVideoTexture===!0&&fe.getTransfer(S.emissiveMap.colorSpace)===Te,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Vn,flipSided:S.side===An,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:tt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&S.extensions.multiDraw===!0||Kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function d(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)b.push(I),b.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(x(b,S),y(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function x(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let b=m[S.type],I;if(b){let q=xi[b];I=Kp.clone(q.uniforms)}else I=S.uniforms;return I}function N(S,b){let I;for(let q=0,M=h.length;q<M;q++){let E=h[q];if(E.cacheKey===b){I=E,++I.usedTimes;break}}return I===void 0&&(I=new ox(n,b,S,r),h.push(I)),I}function R(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function L(S){l.remove(S)}function B(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:v,acquireProgram:N,releaseProgram:R,releaseShaderCache:L,programs:h,dispose:B}}function cx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function hx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function pf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function mf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,p,m,_,g){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=_,d.group=g),t++,d}function o(u,f,p,m,_,g){let d=a(u,f,p,m,_,g);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,m,_,g){let d=a(u,f,p,m,_,g);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||hx),i.length>1&&i.sort(f||pf),s.length>1&&s.sort(f||pf)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function ux(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new mf,n.set(i,[a])):s>=r.length?(a=new mf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function fx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new ce};break;case"SpotLight":e={position:new H,direction:new H,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function dx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var px=0;function mx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function gx(n){let t=new fx,e=dx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new Ee,a=new Ee;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,m=0,_=0,g=0,d=0,x=0,y=0,v=0,N=0,R=0,L=0;c.sort(mx);for(let S=0,b=c.length;S<b;S++){let I=c[S],q=I.color,M=I.intensity,E=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=q.r*M,u+=q.g*M,f+=q.b*M;else if(I.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(I.sh.coefficients[k],M);L++}else if(I.isDirectionalLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,$=e.get(I);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=I.shadow.matrix,x++}i.directional[p]=k,p++}else if(I.isSpotLight){let k=t.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(q).multiplyScalar(M),k.distance=E,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,i.spot[_]=k;let j=I.shadow;if(I.map&&(i.spotLightMap[N]=I.map,N++,j.updateMatrices(I),I.castShadow&&R++),i.spotLightMatrix[_]=j.matrix,I.castShadow){let $=e.get(I);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,i.spotShadow[_]=$,i.spotShadowMap[_]=O,v++}_++}else if(I.isRectAreaLight){let k=t.get(I);k.color.copy(q).multiplyScalar(M),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=k,g++}else if(I.isPointLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let j=I.shadow,$=e.get(I);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,$.shadowCameraNear=j.camera.near,$.shadowCameraFar=j.camera.far,i.pointShadow[m]=$,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=I.shadow.matrix,y++}i.point[m]=k,m++}else if(I.isHemisphereLight){let k=t.get(I);k.skyColor.copy(I.color).multiplyScalar(M),k.groundColor.copy(I.groundColor).multiplyScalar(M),i.hemi[d]=k,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let B=i.hash;(B.directionalLength!==p||B.pointLength!==m||B.spotLength!==_||B.rectAreaLength!==g||B.hemiLength!==d||B.numDirectionalShadows!==x||B.numPointShadows!==y||B.numSpotShadows!==v||B.numSpotMaps!==N||B.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+N-R,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,B.directionalLength=p,B.pointLength=m,B.spotLength=_,B.rectAreaLength=g,B.hemiLength=d,B.numDirectionalShadows=x,B.numPointShadows=y,B.numSpotShadows=v,B.numSpotMaps=N,B.numLightProbes=L,i.version=px++)}function l(c,h){let u=0,f=0,p=0,m=0,_=0,g=h.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){let y=c[d];if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:i}}function gf(n){let t=new gx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function xx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new gf(n),t.set(s,[o])):r>=a.length?(o=new gf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var eh=class extends ms{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nh=class extends ms{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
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
}`;function vx(n,t,e){let i=new bo,s=new kt,r=new kt,a=new ke,o=new eh({depthPacking:Tp}),l=new nh,c={},h=e.maxTextureSize,u={[fs]:An,[An]:fs,[Vn]:Vn},f=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:_x,fragmentShader:yx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new sn;m.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ie(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tf;let d=this.type;this.render=function(R,L,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),q=n.state;q.setBlending(hs),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let M=d!==Ui&&this.type===Ui,E=d===Ui&&this.type!==Ui;for(let O=0,k=R.length;O<k;O++){let j=R[O],$=j.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ft=$.getFrameExtents();if(s.multiply(ft),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,$.mapSize.y=r.y)),$.map===null||M===!0||E===!0){let Tt=this.type!==Ui?{minFilter:ai,magFilter:ai}:{};$.map!==null&&$.map.dispose(),$.map=new Bi(s.x,s.y,Tt),$.map.texture.name=j.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();let xt=$.getViewportCount();for(let Tt=0;Tt<xt;Tt++){let qt=$.getViewport(Tt);a.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),q.viewport(a),$.updateMatrices(j,Tt),i=$.getFrustum(),v(L,B,$.camera,j,this.type)}$.isPointLightShadow!==!0&&this.type===Ui&&x($,B),$.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(S,b,I)};function x(R,L){let B=t.update(_);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Bi(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(L,null,B,f,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(L,null,B,p,_,null)}function y(R,L,B,S){let b=null,I=B.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)b=I;else if(b=B.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let q=b.uuid,M=L.uuid,E=c[q];E===void 0&&(E={},c[q]=E);let O=E[M];O===void 0&&(O=b.clone(),E[M]=O,L.addEventListener("dispose",N)),b=O}if(b.visible=L.visible,b.wireframe=L.wireframe,S===Ui?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:u[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,B.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let q=n.properties.get(b);q.light=B}return b}function v(R,L,B,S,b){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===Ui)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,R.matrixWorld);let M=t.update(R),E=R.material;if(Array.isArray(E)){let O=M.groups;for(let k=0,j=O.length;k<j;k++){let $=O[k],ft=E[$.materialIndex];if(ft&&ft.visible){let xt=y(R,ft,S,b);R.onBeforeShadow(n,R,L,B,M,xt,$),n.renderBufferDirect(B,null,M,xt,R,$),R.onAfterShadow(n,R,L,B,M,xt,$)}}}else if(E.visible){let O=y(R,E,S,b);R.onBeforeShadow(n,R,L,B,M,O,null),n.renderBufferDirect(B,null,M,O,R,null),R.onAfterShadow(n,R,L,B,M,O,null)}}let q=R.children;for(let M=0,E=q.length;M<E;M++)v(q[M],L,B,S,b)}function N(R){R.target.removeEventListener("dispose",N);for(let B in c){let S=c[B],b=R.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Mx={[rc]:oc,[ac]:hc,[lc]:uc,[Ir]:cc,[oc]:rc,[hc]:ac,[uc]:lc,[cc]:Ir};function bx(n,t){function e(){let U=!1,A=new ke,C=null,z=new ke(0,0,0,0);return{setMask:function(Y){C!==Y&&!U&&(n.colorMask(Y,Y,Y,Y),C=Y)},setLocked:function(Y){U=Y},setClear:function(Y,nt,tt,Rt,Se){Se===!0&&(Y*=Rt,nt*=Rt,tt*=Rt),A.set(Y,nt,tt,Rt),z.equals(A)===!1&&(n.clearColor(Y,nt,tt,Rt),z.copy(A))},reset:function(){U=!1,C=null,z.set(-1,0,0,0)}}}function i(){let U=!1,A=!1,C=null,z=null,Y=null;return{setReversed:function(nt){if(A!==nt){let tt=t.get("EXT_clip_control");A?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);let Rt=Y;Y=null,this.setClear(Rt)}A=nt},getReversed:function(){return A},setTest:function(nt){nt?_t(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(nt){C!==nt&&!U&&(n.depthMask(nt),C=nt)},setFunc:function(nt){if(A&&(nt=Mx[nt]),z!==nt){switch(nt){case rc:n.depthFunc(n.NEVER);break;case oc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case Ir:n.depthFunc(n.LEQUAL);break;case lc:n.depthFunc(n.EQUAL);break;case cc:n.depthFunc(n.GEQUAL);break;case hc:n.depthFunc(n.GREATER);break;case uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}z=nt}},setLocked:function(nt){U=nt},setClear:function(nt){Y!==nt&&(A&&(nt=1-nt),n.clearDepth(nt),Y=nt)},reset:function(){U=!1,C=null,z=null,Y=null,A=!1}}}function s(){let U=!1,A=null,C=null,z=null,Y=null,nt=null,tt=null,Rt=null,Se=null;return{setTest:function(le){U||(le?_t(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(le){A!==le&&!U&&(n.stencilMask(le),A=le)},setFunc:function(le,ge,hn){(C!==le||z!==ge||Y!==hn)&&(n.stencilFunc(le,ge,hn),C=le,z=ge,Y=hn)},setOp:function(le,ge,hn){(nt!==le||tt!==ge||Rt!==hn)&&(n.stencilOp(le,ge,hn),nt=le,tt=ge,Rt=hn)},setLocked:function(le){U=le},setClear:function(le){Se!==le&&(n.clearStencil(le),Se=le)},reset:function(){U=!1,A=null,C=null,z=null,Y=null,nt=null,tt=null,Rt=null,Se=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],m=null,_=!1,g=null,d=null,x=null,y=null,v=null,N=null,R=null,L=new ce(0,0,0),B=0,S=!1,b=null,I=null,q=null,M=null,E=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec($)[1]),k=j>=1):$.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=j>=2);let ft=null,xt={},Tt=n.getParameter(n.SCISSOR_BOX),qt=n.getParameter(n.VIEWPORT),ue=new ke().fromArray(Tt),ot=new ke().fromArray(qt);function mt(U,A,C,z){let Y=new Uint8Array(4),nt=n.createTexture();n.bindTexture(U,nt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<C;tt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(A,0,n.RGBA,1,1,z,0,n.RGBA,n.UNSIGNED_BYTE,Y):n.texImage2D(A+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Y);return nt}let Et={};Et[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(n.DEPTH_TEST),a.setFunc(Ir),ne(!1),se(xu),_t(n.CULL_FACE),W(hs);function _t(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function zt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Wt(U,A){return u[U]!==A?(n.bindFramebuffer(U,A),u[U]=A,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=A),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=A),!0):!1}function Kt(U,A){let C=p,z=!1;if(U){C=f.get(A),C===void 0&&(C=[],f.set(A,C));let Y=U.textures;if(C.length!==Y.length||C[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,tt=Y.length;nt<tt;nt++)C[nt]=n.COLOR_ATTACHMENT0+nt;C.length=Y.length,z=!0}}else C[0]!==n.BACK&&(C[0]=n.BACK,z=!0);z&&n.drawBuffers(C)}function Ce(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let oe={[Ws]:n.FUNC_ADD,[$d]:n.FUNC_SUBTRACT,[Kd]:n.FUNC_REVERSE_SUBTRACT};oe[Qd]=n.MIN,oe[tp]=n.MAX;let Le={[ep]:n.ZERO,[np]:n.ONE,[ip]:n.SRC_COLOR,[ic]:n.SRC_ALPHA,[cp]:n.SRC_ALPHA_SATURATE,[ap]:n.DST_COLOR,[rp]:n.DST_ALPHA,[sp]:n.ONE_MINUS_SRC_COLOR,[sc]:n.ONE_MINUS_SRC_ALPHA,[lp]:n.ONE_MINUS_DST_COLOR,[op]:n.ONE_MINUS_DST_ALPHA,[hp]:n.CONSTANT_COLOR,[up]:n.ONE_MINUS_CONSTANT_COLOR,[fp]:n.CONSTANT_ALPHA,[dp]:n.ONE_MINUS_CONSTANT_ALPHA};function W(U,A,C,z,Y,nt,tt,Rt,Se,le){if(U===hs){_===!0&&(zt(n.BLEND),_=!1);return}if(_===!1&&(_t(n.BLEND),_=!0),U!==Jd){if(U!==g||le!==S){if((d!==Ws||v!==Ws)&&(n.blendEquation(n.FUNC_ADD),d=Ws,v=Ws),le)switch(U){case Er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _u:n.blendFunc(n.ONE,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _u:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,y=null,N=null,R=null,L.set(0,0,0),B=0,g=U,S=le}return}Y=Y||A,nt=nt||C,tt=tt||z,(A!==d||Y!==v)&&(n.blendEquationSeparate(oe[A],oe[Y]),d=A,v=Y),(C!==x||z!==y||nt!==N||tt!==R)&&(n.blendFuncSeparate(Le[C],Le[z],Le[nt],Le[tt]),x=C,y=z,N=nt,R=tt),(Rt.equals(L)===!1||Se!==B)&&(n.blendColor(Rt.r,Rt.g,Rt.b,Se),L.copy(Rt),B=Se),g=U,S=!1}function en(U,A){U.side===Vn?zt(n.CULL_FACE):_t(n.CULL_FACE);let C=U.side===An;A&&(C=!C),ne(C),U.blending===Er&&U.transparent===!1?W(hs):W(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let z=U.stencilWrite;o.setTest(z),z&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Re(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function se(U){U!==Yd?(_t(n.CULL_FACE),U!==I&&(U===xu?n.cullFace(n.BACK):U===jd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),I=U}function Ot(U){U!==q&&(k&&n.lineWidth(U),q=U)}function Re(U,A,C){U?(_t(n.POLYGON_OFFSET_FILL),(M!==A||E!==C)&&(n.polygonOffset(A,C),M=A,E=C)):zt(n.POLYGON_OFFSET_FILL)}function Ct(U){U?_t(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function P(U){U===void 0&&(U=n.TEXTURE0+O-1),ft!==U&&(n.activeTexture(U),ft=U)}function w(U,A,C){C===void 0&&(ft===null?C=n.TEXTURE0+O-1:C=ft);let z=xt[C];z===void 0&&(z={type:void 0,texture:void 0},xt[C]=z),(z.type!==U||z.texture!==A)&&(ft!==C&&(n.activeTexture(C),ft=C),n.bindTexture(U,A||Et[U]),z.type=U,z.texture=A)}function Q(){let U=xt[ft];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function lt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function F(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function D(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(U){ue.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ue.copy(U))}function K(U){ot.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ot.copy(U))}function dt(U,A){let C=c.get(A);C===void 0&&(C=new WeakMap,c.set(A,C));let z=C.get(U);z===void 0&&(z=n.getUniformBlockIndex(A,U.name),C.set(U,z))}function ut(U,A){let z=c.get(A).get(U);l.get(A)!==z&&(n.uniformBlockBinding(A,z,U.__bindingPointIndex),l.set(A,z))}function Ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ft=null,xt={},u={},f=new WeakMap,p=[],m=null,_=!1,g=null,d=null,x=null,y=null,v=null,N=null,R=null,L=new ce(0,0,0),B=0,S=!1,b=null,I=null,q=null,M=null,E=null,ue.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:zt,bindFramebuffer:Wt,drawBuffers:Kt,useProgram:Ce,setBlending:W,setMaterial:en,setFlipSided:ne,setCullFace:se,setLineWidth:Ot,setPolygonOffset:Re,setScissorTest:Ct,activeTexture:P,bindTexture:w,unbindTexture:Q,compressedTexImage2D:lt,compressedTexImage3D:ht,texImage2D:D,texImage3D:it,updateUBOMapping:dt,uniformBlockBinding:ut,texStorage2D:ae,texStorage3D:F,texSubImage2D:rt,texSubImage3D:At,compressedTexSubImage2D:vt,compressedTexSubImage3D:wt,scissor:at,viewport:K,reset:Ut}}function xf(n,t,e,i){let s=Sx(i);switch(e){case Pf:return n*t;case Df:return n*t;case Uf:return n*t*2;case Nf:return n*t/s.components*s.byteLength;case Ih:return n*t/s.components*s.byteLength;case Ff:return n*t*2/s.components*s.byteLength;case Ph:return n*t*2/s.components*s.byteLength;case Lf:return n*t*3/s.components*s.byteLength;case oi:return n*t*4/s.components*s.byteLength;case Lh:return n*t*4/s.components*s.byteLength;case Ia:case Pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case La:case Da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:case yc:return Math.max(n,16)*Math.max(t,8)/4;case gc:case _c:return Math.max(n,8)*Math.max(t,8)/2;case vc:case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ua:case Oc:case kc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Of:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Bc:case Vc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sx(n){switch(n){case zi:case Cf:return{byteLength:1,components:1};case yo:case Rf:case Lo:return{byteLength:2,components:1};case Ch:case Rh:return{byteLength:2,components:4};case Zs:case Ah:case Fi:return{byteLength:4,components:1};case If:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function wx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return p?new OffscreenCanvas(P,w):Oa("canvas")}function _(P,w,Q){let lt=1,ht=Ct(P);if((ht.width>Q||ht.height>Q)&&(lt=Q/Math.max(ht.width,ht.height)),lt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let rt=Math.floor(lt*ht.width),At=Math.floor(lt*ht.height);u===void 0&&(u=m(rt,At));let vt=w?m(rt,At):u;return vt.width=rt,vt.height=At,vt.getContext("2d").drawImage(P,0,0,rt,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+rt+"x"+At+")."),vt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),P;return P}function g(P){return P.generateMipmaps}function d(P){n.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,w,Q,lt,ht=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let rt=w;if(w===n.RED&&(Q===n.FLOAT&&(rt=n.R32F),Q===n.HALF_FLOAT&&(rt=n.R16F),Q===n.UNSIGNED_BYTE&&(rt=n.R8)),w===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(rt=n.R8UI),Q===n.UNSIGNED_SHORT&&(rt=n.R16UI),Q===n.UNSIGNED_INT&&(rt=n.R32UI),Q===n.BYTE&&(rt=n.R8I),Q===n.SHORT&&(rt=n.R16I),Q===n.INT&&(rt=n.R32I)),w===n.RG&&(Q===n.FLOAT&&(rt=n.RG32F),Q===n.HALF_FLOAT&&(rt=n.RG16F),Q===n.UNSIGNED_BYTE&&(rt=n.RG8)),w===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(rt=n.RG8UI),Q===n.UNSIGNED_SHORT&&(rt=n.RG16UI),Q===n.UNSIGNED_INT&&(rt=n.RG32UI),Q===n.BYTE&&(rt=n.RG8I),Q===n.SHORT&&(rt=n.RG16I),Q===n.INT&&(rt=n.RG32I)),w===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),Q===n.UNSIGNED_INT&&(rt=n.RGB32UI),Q===n.BYTE&&(rt=n.RGB8I),Q===n.SHORT&&(rt=n.RGB16I),Q===n.INT&&(rt=n.RGB32I)),w===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),Q===n.UNSIGNED_INT&&(rt=n.RGBA32UI),Q===n.BYTE&&(rt=n.RGBA8I),Q===n.SHORT&&(rt=n.RGBA16I),Q===n.INT&&(rt=n.RGBA32I)),w===n.RGB&&Q===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),w===n.RGBA){let At=ht?tl:fe.getTransfer(lt);Q===n.FLOAT&&(rt=n.RGBA32F),Q===n.HALF_FLOAT&&(rt=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(rt=At===Te?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function v(P,w){let Q;return P?w===null||w===Zs||w===Dr?Q=n.DEPTH24_STENCIL8:w===Fi?Q=n.DEPTH32F_STENCIL8:w===yo&&(Q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Zs||w===Dr?Q=n.DEPTH_COMPONENT24:w===Fi?Q=n.DEPTH_COMPONENT32F:w===yo&&(Q=n.DEPTH_COMPONENT16),Q}function N(P,w){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==ai&&P.minFilter!==_i?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function R(P){let w=P.target;w.removeEventListener("dispose",R),B(w),w.isVideoTexture&&h.delete(w)}function L(P){let w=P.target;w.removeEventListener("dispose",L),b(w)}function B(P){let w=i.get(P);if(w.__webglInit===void 0)return;let Q=P.source,lt=f.get(Q);if(lt){let ht=lt[w.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&S(P),Object.keys(lt).length===0&&f.delete(Q)}i.remove(P)}function S(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let Q=P.source,lt=f.get(Q);delete lt[w.__cacheKey],a.memory.textures--}function b(P){let w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(w.__webglFramebuffer[lt]))for(let ht=0;ht<w.__webglFramebuffer[lt].length;ht++)n.deleteFramebuffer(w.__webglFramebuffer[lt][ht]);else n.deleteFramebuffer(w.__webglFramebuffer[lt]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[lt])}else{if(Array.isArray(w.__webglFramebuffer))for(let lt=0;lt<w.__webglFramebuffer.length;lt++)n.deleteFramebuffer(w.__webglFramebuffer[lt]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let lt=0;lt<w.__webglColorRenderbuffer.length;lt++)w.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[lt]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Q=P.textures;for(let lt=0,ht=Q.length;lt<ht;lt++){let rt=i.get(Q[lt]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),a.memory.textures--),i.remove(Q[lt])}i.remove(P)}let I=0;function q(){I=0}function M(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function E(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function O(P,w){let Q=i.get(P);if(P.isVideoTexture&&Ot(P),P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){let lt=P.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(Q,P,w);return}}e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+w)}function k(P,w){let Q=i.get(P);if(P.version>0&&Q.__version!==P.version){ot(Q,P,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+w)}function j(P,w){let Q=i.get(P);if(P.version>0&&Q.__version!==P.version){ot(Q,P,w);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+w)}function $(P,w){let Q=i.get(P);if(P.version>0&&Q.__version!==P.version){mt(Q,P,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+w)}let ft={[pc]:n.REPEAT,[Ys]:n.CLAMP_TO_EDGE,[mc]:n.MIRRORED_REPEAT},xt={[ai]:n.NEAREST,[Sp]:n.NEAREST_MIPMAP_NEAREST,[ra]:n.NEAREST_MIPMAP_LINEAR,[_i]:n.LINEAR,[Sl]:n.LINEAR_MIPMAP_NEAREST,[js]:n.LINEAR_MIPMAP_LINEAR},Tt={[Ap]:n.NEVER,[Dp]:n.ALWAYS,[Cp]:n.LESS,[zf]:n.LEQUAL,[Rp]:n.EQUAL,[Lp]:n.GEQUAL,[Ip]:n.GREATER,[Pp]:n.NOTEQUAL};function qt(P,w){if(w.type===Fi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===_i||w.magFilter===Sl||w.magFilter===ra||w.magFilter===js||w.minFilter===_i||w.minFilter===Sl||w.minFilter===ra||w.minFilter===js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ft[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ft[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ft[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,xt[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,xt[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Tt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ai||w.minFilter!==ra&&w.minFilter!==js||w.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ue(P,w){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",R));let lt=w.source,ht=f.get(lt);ht===void 0&&(ht={},f.set(lt,ht));let rt=E(w);if(rt!==P.__cacheKey){ht[rt]===void 0&&(ht[rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),ht[rt].usedTimes++;let At=ht[P.__cacheKey];At!==void 0&&(ht[P.__cacheKey].usedTimes--,At.usedTimes===0&&S(w)),P.__cacheKey=rt,P.__webglTexture=ht[rt].texture}return Q}function ot(P,w,Q){let lt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(lt=n.TEXTURE_3D);let ht=ue(P,w),rt=w.source;e.bindTexture(lt,P.__webglTexture,n.TEXTURE0+Q);let At=i.get(rt);if(rt.version!==At.__version||ht===!0){e.activeTexture(n.TEXTURE0+Q);let vt=fe.getPrimaries(fe.workingColorSpace),wt=w.colorSpace===ls?null:fe.getPrimaries(w.colorSpace),ae=w.colorSpace===ls||vt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let F=_(w.image,!1,s.maxTextureSize);F=Re(w,F);let D=r.convert(w.format,w.colorSpace),it=r.convert(w.type),at=y(w.internalFormat,D,it,w.colorSpace,w.isVideoTexture);qt(lt,w);let K,dt=w.mipmaps,ut=w.isVideoTexture!==!0,Ut=At.__version===void 0||ht===!0,U=rt.dataReady,A=N(w,F);if(w.isDepthTexture)at=v(w.format===Ur,w.type),Ut&&(ut?e.texStorage2D(n.TEXTURE_2D,1,at,F.width,F.height):e.texImage2D(n.TEXTURE_2D,0,at,F.width,F.height,0,D,it,null));else if(w.isDataTexture)if(dt.length>0){ut&&Ut&&e.texStorage2D(n.TEXTURE_2D,A,at,dt[0].width,dt[0].height);for(let C=0,z=dt.length;C<z;C++)K=dt[C],ut?U&&e.texSubImage2D(n.TEXTURE_2D,C,0,0,K.width,K.height,D,it,K.data):e.texImage2D(n.TEXTURE_2D,C,at,K.width,K.height,0,D,it,K.data);w.generateMipmaps=!1}else ut?(Ut&&e.texStorage2D(n.TEXTURE_2D,A,at,F.width,F.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,F.width,F.height,D,it,F.data)):e.texImage2D(n.TEXTURE_2D,0,at,F.width,F.height,0,D,it,F.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ut&&Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,A,at,dt[0].width,dt[0].height,F.depth);for(let C=0,z=dt.length;C<z;C++)if(K=dt[C],w.format!==oi)if(D!==null)if(ut){if(U)if(w.layerUpdates.size>0){let Y=xf(K.width,K.height,w.format,w.type);for(let nt of w.layerUpdates){let tt=K.data.subarray(nt*Y/K.data.BYTES_PER_ELEMENT,(nt+1)*Y/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,C,0,0,nt,K.width,K.height,1,D,tt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,C,0,0,0,K.width,K.height,F.depth,D,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,C,at,K.width,K.height,F.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,C,0,0,0,K.width,K.height,F.depth,D,it,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,C,at,K.width,K.height,F.depth,0,D,it,K.data)}else{ut&&Ut&&e.texStorage2D(n.TEXTURE_2D,A,at,dt[0].width,dt[0].height);for(let C=0,z=dt.length;C<z;C++)K=dt[C],w.format!==oi?D!==null?ut?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,C,0,0,K.width,K.height,D,K.data):e.compressedTexImage2D(n.TEXTURE_2D,C,at,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?U&&e.texSubImage2D(n.TEXTURE_2D,C,0,0,K.width,K.height,D,it,K.data):e.texImage2D(n.TEXTURE_2D,C,at,K.width,K.height,0,D,it,K.data)}else if(w.isDataArrayTexture)if(ut){if(Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,A,at,F.width,F.height,F.depth),U)if(w.layerUpdates.size>0){let C=xf(F.width,F.height,w.format,w.type);for(let z of w.layerUpdates){let Y=F.data.subarray(z*C/F.data.BYTES_PER_ELEMENT,(z+1)*C/F.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,z,F.width,F.height,1,D,it,Y)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,D,it,F.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,at,F.width,F.height,F.depth,0,D,it,F.data);else if(w.isData3DTexture)ut?(Ut&&e.texStorage3D(n.TEXTURE_3D,A,at,F.width,F.height,F.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,D,it,F.data)):e.texImage3D(n.TEXTURE_3D,0,at,F.width,F.height,F.depth,0,D,it,F.data);else if(w.isFramebufferTexture){if(Ut)if(ut)e.texStorage2D(n.TEXTURE_2D,A,at,F.width,F.height);else{let C=F.width,z=F.height;for(let Y=0;Y<A;Y++)e.texImage2D(n.TEXTURE_2D,Y,at,C,z,0,D,it,null),C>>=1,z>>=1}}else if(dt.length>0){if(ut&&Ut){let C=Ct(dt[0]);e.texStorage2D(n.TEXTURE_2D,A,at,C.width,C.height)}for(let C=0,z=dt.length;C<z;C++)K=dt[C],ut?U&&e.texSubImage2D(n.TEXTURE_2D,C,0,0,D,it,K):e.texImage2D(n.TEXTURE_2D,C,at,D,it,K);w.generateMipmaps=!1}else if(ut){if(Ut){let C=Ct(F);e.texStorage2D(n.TEXTURE_2D,A,at,C.width,C.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,D,it,F)}else e.texImage2D(n.TEXTURE_2D,0,at,D,it,F);g(w)&&d(lt),At.__version=rt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function mt(P,w,Q){if(w.image.length!==6)return;let lt=ue(P,w),ht=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Q);let rt=i.get(ht);if(ht.version!==rt.__version||lt===!0){e.activeTexture(n.TEXTURE0+Q);let At=fe.getPrimaries(fe.workingColorSpace),vt=w.colorSpace===ls?null:fe.getPrimaries(w.colorSpace),wt=w.colorSpace===ls||At===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let ae=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,D=[];for(let z=0;z<6;z++)!ae&&!F?D[z]=_(w.image[z],!0,s.maxCubemapSize):D[z]=F?w.image[z].image:w.image[z],D[z]=Re(w,D[z]);let it=D[0],at=r.convert(w.format,w.colorSpace),K=r.convert(w.type),dt=y(w.internalFormat,at,K,w.colorSpace),ut=w.isVideoTexture!==!0,Ut=rt.__version===void 0||lt===!0,U=ht.dataReady,A=N(w,it);qt(n.TEXTURE_CUBE_MAP,w);let C;if(ae){ut&&Ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,A,dt,it.width,it.height);for(let z=0;z<6;z++){C=D[z].mipmaps;for(let Y=0;Y<C.length;Y++){let nt=C[Y];w.format!==oi?at!==null?ut?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Y,0,0,nt.width,nt.height,at,nt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Y,dt,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Y,0,0,nt.width,nt.height,at,K,nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Y,dt,nt.width,nt.height,0,at,K,nt.data)}}}else{if(C=w.mipmaps,ut&&Ut){C.length>0&&A++;let z=Ct(D[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,A,dt,z.width,z.height)}for(let z=0;z<6;z++)if(F){ut?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,D[z].width,D[z].height,at,K,D[z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,dt,D[z].width,D[z].height,0,at,K,D[z].data);for(let Y=0;Y<C.length;Y++){let tt=C[Y].image[z].image;ut?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Y+1,0,0,tt.width,tt.height,at,K,tt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Y+1,dt,tt.width,tt.height,0,at,K,tt.data)}}else{ut?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,at,K,D[z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,dt,at,K,D[z]);for(let Y=0;Y<C.length;Y++){let nt=C[Y];ut?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Y+1,0,0,at,K,nt.image[z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Y+1,dt,at,K,nt.image[z])}}}g(w)&&d(n.TEXTURE_CUBE_MAP),rt.__version=ht.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Et(P,w,Q,lt,ht,rt){let At=r.convert(Q.format,Q.colorSpace),vt=r.convert(Q.type),wt=y(Q.internalFormat,At,vt,Q.colorSpace),ae=i.get(w),F=i.get(Q);if(F.__renderTarget=w,!ae.__hasExternalTextures){let D=Math.max(1,w.width>>rt),it=Math.max(1,w.height>>rt);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,rt,wt,D,it,w.depth,0,At,vt,null):e.texImage2D(ht,rt,wt,D,it,0,At,vt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),se(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,ht,F.__webglTexture,0,ne(w)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,ht,F.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(P,w,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let lt=w.depthTexture,ht=lt&&lt.isDepthTexture?lt.type:null,rt=v(w.stencilBuffer,ht),At=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=ne(w);se(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,rt,w.width,w.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,rt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,rt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,P)}else{let lt=w.textures;for(let ht=0;ht<lt.length;ht++){let rt=lt[ht],At=r.convert(rt.format,rt.colorSpace),vt=r.convert(rt.type),wt=y(rt.internalFormat,At,vt,rt.colorSpace),ae=ne(w);Q&&se(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,wt,w.width,w.height):se(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,wt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,wt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let lt=i.get(w.depthTexture);lt.__renderTarget=w,(!lt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let ht=lt.__webglTexture,rt=ne(w);if(w.depthTexture.format===Ar)se(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0);else if(w.depthTexture.format===Ur)se(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Wt(P){let w=i.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let lt=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),lt){let ht=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,lt.removeEventListener("dispose",ht)};lt.addEventListener("dispose",ht),w.__depthDisposeCallback=ht}w.__boundDepthTexture=lt}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");zt(w.__webglFramebuffer,P)}else if(Q){w.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[lt]),w.__webglDepthbuffer[lt]===void 0)w.__webglDepthbuffer[lt]=n.createRenderbuffer(),_t(w.__webglDepthbuffer[lt],P,!1);else{let ht=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),_t(w.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(P,w,Q){let lt=i.get(P);w!==void 0&&Et(lt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Wt(P)}function Ce(P){let w=P.texture,Q=i.get(P),lt=i.get(w);P.addEventListener("dispose",L);let ht=P.textures,rt=P.isWebGLCubeRenderTarget===!0,At=ht.length>1;if(At||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=w.version,a.memory.textures++),rt){Q.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer[vt]=[];for(let wt=0;wt<w.mipmaps.length;wt++)Q.__webglFramebuffer[vt][wt]=n.createFramebuffer()}else Q.__webglFramebuffer[vt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let vt=0;vt<w.mipmaps.length;vt++)Q.__webglFramebuffer[vt]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(At)for(let vt=0,wt=ht.length;vt<wt;vt++){let ae=i.get(ht[vt]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&se(P)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let vt=0;vt<ht.length;vt++){let wt=ht[vt];Q.__webglColorRenderbuffer[vt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[vt]);let ae=r.convert(wt.format,wt.colorSpace),F=r.convert(wt.type),D=y(wt.internalFormat,ae,F,wt.colorSpace,P.isXRRenderTarget===!0),it=ne(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,D,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,Q.__webglColorRenderbuffer[vt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),_t(Q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),qt(n.TEXTURE_CUBE_MAP,w);for(let vt=0;vt<6;vt++)if(w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)Et(Q.__webglFramebuffer[vt][wt],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,wt);else Et(Q.__webglFramebuffer[vt],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(w)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let vt=0,wt=ht.length;vt<wt;vt++){let ae=ht[vt],F=i.get(ae);e.bindTexture(n.TEXTURE_2D,F.__webglTexture),qt(n.TEXTURE_2D,ae),Et(Q.__webglFramebuffer,P,ae,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,0),g(ae)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let vt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(vt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,lt.__webglTexture),qt(vt,w),w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)Et(Q.__webglFramebuffer[wt],P,w,n.COLOR_ATTACHMENT0,vt,wt);else Et(Q.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,vt,0);g(w)&&d(vt),e.unbindTexture()}P.depthBuffer&&Wt(P)}function oe(P){let w=P.textures;for(let Q=0,lt=w.length;Q<lt;Q++){let ht=w[Q];if(g(ht)){let rt=x(P),At=i.get(ht).__webglTexture;e.bindTexture(rt,At),d(rt),e.unbindTexture()}}}let Le=[],W=[];function en(P){if(P.samples>0){if(se(P)===!1){let w=P.textures,Q=P.width,lt=P.height,ht=n.COLOR_BUFFER_BIT,rt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(P),vt=w.length>1;if(vt)for(let wt=0;wt<w.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let wt=0;wt<w.length;wt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),vt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let ae=i.get(w[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,Q,lt,0,0,Q,lt,ht,n.NEAREST),l===!0&&(Le.length=0,W.length=0,Le.push(n.COLOR_ATTACHMENT0+wt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Le.push(rt),W.push(rt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),vt)for(let wt=0;wt<w.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let ae=i.get(w[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,ae,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ne(P){return Math.min(s.maxSamples,P.samples)}function se(P){let w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ot(P){let w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Re(P,w){let Q=P.colorSpace,lt=P.format,ht=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==Hr&&Q!==ls&&(fe.getTransfer(Q)===Te?(lt!==oi||ht!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),w}function Ct(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=M,this.resetTextureUnits=q,this.setTexture2D=O,this.setTexture2DArray=k,this.setTexture3D=j,this.setTextureCube=$,this.rebindTextures=Kt,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=se}function Tx(n,t){function e(i,s=ls){let r,a=fe.getTransfer(s);if(i===zi)return n.UNSIGNED_BYTE;if(i===Ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===If)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cf)return n.BYTE;if(i===Rf)return n.SHORT;if(i===yo)return n.UNSIGNED_SHORT;if(i===Ah)return n.INT;if(i===Zs)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===Lo)return n.HALF_FLOAT;if(i===Pf)return n.ALPHA;if(i===Lf)return n.RGB;if(i===oi)return n.RGBA;if(i===Df)return n.LUMINANCE;if(i===Uf)return n.LUMINANCE_ALPHA;if(i===Ar)return n.DEPTH_COMPONENT;if(i===Ur)return n.DEPTH_STENCIL;if(i===Nf)return n.RED;if(i===Ih)return n.RED_INTEGER;if(i===Ff)return n.RG;if(i===Ph)return n.RG_INTEGER;if(i===Lh)return n.RGBA_INTEGER;if(i===Ia||i===Pa||i===La||i===Da)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gc||i===xc||i===_c||i===yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vc||i===Mc||i===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vc||i===Mc)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sc||i===wc||i===Tc||i===Ec||i===Ac||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ec)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ua||i===Oc||i===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ua)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Of||i===zc||i===Bc||i===Vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ua)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ih=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},cs=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ex={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),d=this._getHandJoint(c,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ex)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new cs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cx=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Hn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Jn({vertexShader:Ax,fragmentShader:Cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new $s(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rh=class extends ds{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,m=null,_=new sh,g=e.getContextAttributes(),d=null,x=null,y=[],v=[],N=new kt,R=null,L=new Bn;L.viewport=new ke;let B=new Bn;B.viewport=new ke;let S=[L,B],b=new ih,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let mt=y[ot];return mt===void 0&&(mt=new go,y[ot]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(ot){let mt=y[ot];return mt===void 0&&(mt=new go,y[ot]=mt),mt.getGripSpace()},this.getHand=function(ot){let mt=y[ot];return mt===void 0&&(mt=new go,y[ot]=mt),mt.getHandSpace()};function M(ot){let mt=v.indexOf(ot.inputSource);if(mt===-1)return;let Et=y[mt];Et!==void 0&&(Et.update(ot.inputSource,ot.frame,c||a),Et.dispatchEvent({type:ot.type,data:ot.inputSource}))}function E(){s.removeEventListener("select",M),s.removeEventListener("selectstart",M),s.removeEventListener("selectend",M),s.removeEventListener("squeeze",M),s.removeEventListener("squeezestart",M),s.removeEventListener("squeezeend",M),s.removeEventListener("end",E),s.removeEventListener("inputsourceschange",O);for(let ot=0;ot<y.length;ot++){let mt=v[ot];mt!==null&&(v[ot]=null,y[ot].disconnect(mt))}I=null,q=null,_.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,x=null,ue.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",M),s.addEventListener("selectstart",M),s.addEventListener("selectend",M),s.addEventListener("squeeze",M),s.addEventListener("squeezestart",M),s.addEventListener("squeezeend",M),s.addEventListener("end",E),s.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let mt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Bi(p.framebufferWidth,p.framebufferHeight,{format:oi,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let mt=null,Et=null,_t=null;g.depth&&(_t=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=g.stencil?Ur:Ar,Et=g.stencil?Dr:Zs);let zt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Bi(f.textureWidth,f.textureHeight,{format:oi,type:zi,depthTexture:new Xa(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(ot){for(let mt=0;mt<ot.removed.length;mt++){let Et=ot.removed[mt],_t=v.indexOf(Et);_t>=0&&(v[_t]=null,y[_t].disconnect(Et))}for(let mt=0;mt<ot.added.length;mt++){let Et=ot.added[mt],_t=v.indexOf(Et);if(_t===-1){for(let Wt=0;Wt<y.length;Wt++)if(Wt>=v.length){v.push(Et),_t=Wt;break}else if(v[Wt]===null){v[Wt]=Et,_t=Wt;break}if(_t===-1)break}let zt=y[_t];zt&&zt.connect(Et)}}let k=new H,j=new H;function $(ot,mt,Et){k.setFromMatrixPosition(mt.matrixWorld),j.setFromMatrixPosition(Et.matrixWorld);let _t=k.distanceTo(j),zt=mt.projectionMatrix.elements,Wt=Et.projectionMatrix.elements,Kt=zt[14]/(zt[10]-1),Ce=zt[14]/(zt[10]+1),oe=(zt[9]+1)/zt[5],Le=(zt[9]-1)/zt[5],W=(zt[8]-1)/zt[0],en=(Wt[8]+1)/Wt[0],ne=Kt*W,se=Kt*en,Ot=_t/(-W+en),Re=Ot*-W;if(mt.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(Re),ot.translateZ(Ot),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),zt[10]===-1)ot.projectionMatrix.copy(mt.projectionMatrix),ot.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{let Ct=Kt+Ot,P=Ce+Ot,w=ne-Re,Q=se+(_t-Re),lt=oe*Ce/P*Ct,ht=Le*Ce/P*Ct;ot.projectionMatrix.makePerspective(w,Q,lt,ht,Ct,P),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function ft(ot,mt){mt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(mt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let mt=ot.near,Et=ot.far;_.texture!==null&&(_.depthNear>0&&(mt=_.depthNear),_.depthFar>0&&(Et=_.depthFar)),b.near=B.near=L.near=mt,b.far=B.far=L.far=Et,(I!==b.near||q!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,q=b.far),L.layers.mask=ot.layers.mask|2,B.layers.mask=ot.layers.mask|4,b.layers.mask=L.layers.mask|B.layers.mask;let _t=ot.parent,zt=b.cameras;ft(b,_t);for(let Wt=0;Wt<zt.length;Wt++)ft(zt[Wt],_t);zt.length===2?$(b,L,B):b.projectionMatrix.copy(L.projectionMatrix),xt(ot,b,_t)};function xt(ot,mt,Et){Et===null?ot.matrix.copy(mt.matrixWorld):(ot.matrix.copy(Et.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(mt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(mt.projectionMatrix),ot.projectionMatrixInverse.copy(mt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Gc*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(ot){l=ot,f!==null&&(f.fixedFoveation=ot),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ot)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Tt=null;function qt(ot,mt){if(h=mt.getViewerPose(c||a),m=mt,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let _t=!1;Et.length!==b.cameras.length&&(b.cameras.length=0,_t=!0);for(let Wt=0;Wt<Et.length;Wt++){let Kt=Et[Wt],Ce=null;if(p!==null)Ce=p.getViewport(Kt);else{let Le=u.getViewSubImage(f,Kt);Ce=Le.viewport,Wt===0&&(t.setRenderTargetTextures(x,Le.colorTexture,f.ignoreDepthValues?void 0:Le.depthStencilTexture),t.setRenderTarget(x))}let oe=S[Wt];oe===void 0&&(oe=new Bn,oe.layers.enable(Wt),oe.viewport=new ke,S[Wt]=oe),oe.matrix.fromArray(Kt.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Kt.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Wt===0&&(b.matrix.copy(oe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),_t===!0&&b.cameras.push(oe)}let zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){let Wt=u.getDepthInformation(Et[0]);Wt&&Wt.isValid&&Wt.texture&&_.init(t,Wt,s.renderState)}}for(let Et=0;Et<y.length;Et++){let _t=v[Et],zt=y[Et];_t!==null&&zt!==void 0&&zt.update(_t,mt,c||a)}Tt&&Tt(ot,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),m=null}let ue=new Gf;ue.setAnimationLoop(qt),this.setAnimationLoop=function(ot){Tt=ot},this.dispose=function(){}}},Hs=new yi,Rx=new Ee;function Ix(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Hf(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,v)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,x,y):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===An&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===An&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=t.get(d),y=x.envMap,v=x.envMapRotation;y&&(g.envMap.value=y,Hs.copy(v),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),g.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(Hs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,x,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=y*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,x){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===An&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){let x=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Px(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){let v=y.program;i.uniformBlockBinding(x,v)}function c(x,y){let v=s[x.id];v===void 0&&(m(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",g));let N=y.program;i.updateUBOMapping(x,N);let R=t.render.frame;r[x.id]!==R&&(f(x),r[x.id]=R)}function h(x){let y=u();x.__bindingPointIndex=y;let v=n.createBuffer(),N=x.__size,R=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,N,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let y=s[x.id],v=x.uniforms,N=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let R=0,L=v.length;R<L;R++){let B=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,b=B.length;S<b;S++){let I=B[S];if(p(I,R,S,N)===!0){let q=I.__offset,M=Array.isArray(I.value)?I.value:[I.value],E=0;for(let O=0;O<M.length;O++){let k=M[O],j=_(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,q+E,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,E),E+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,y,v,N){let R=x.value,L=y+"_"+v;if(N[L]===void 0)return typeof R=="number"||typeof R=="boolean"?N[L]=R:N[L]=R.clone(),!0;{let B=N[L];if(typeof R=="number"||typeof R=="boolean"){if(B!==R)return N[L]=R,!0}else if(B.equals(R)===!1)return B.copy(R),!0}return!1}function m(x){let y=x.uniforms,v=0,N=16;for(let L=0,B=y.length;L<B;L++){let S=Array.isArray(y[L])?y[L]:[y[L]];for(let b=0,I=S.length;b<I;b++){let q=S[b],M=Array.isArray(q.value)?q.value:[q.value];for(let E=0,O=M.length;E<O;E++){let k=M[E],j=_(k),$=v%N,ft=$%j.boundary,xt=$+ft;v+=ft,xt!==0&&N-xt<j.storage&&(v+=N-xt),q.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=v,v+=j.storage}}}let R=v%N;return R>0&&(v+=N-R),x.__size=v,x.__cache={},this}function _(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){let y=x.target;y.removeEventListener("dispose",g);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var So=class{constructor(t={}){let{canvas:e=Np(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),_=new Int32Array(4),g=null,d=null,x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=us,this.toneMappingExposure=1;let v=this,N=!1,R=0,L=0,B=null,S=-1,b=null,I=new ke,q=new ke,M=null,E=new ce(0),O=0,k=e.width,j=e.height,$=1,ft=null,xt=null,Tt=new ke(0,0,k,j),qt=new ke(0,0,k,j),ue=!1,ot=new bo,mt=!1,Et=!1,_t=new Ee,zt=new Ee,Wt=new H,Kt=new ke,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function Le(){return B===null?$:1}let W=i;function en(T,G){return e.getContext(T,G)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",z,!1),e.addEventListener("webglcontextrestored",Y,!1),e.addEventListener("webglcontextcreationerror",nt,!1),W===null){let G="webgl2";if(W=en(G,T),W===null)throw en(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ne,se,Ot,Re,Ct,P,w,Q,lt,ht,rt,At,vt,wt,ae,F,D,it,at,K,dt,ut,Ut,U;function A(){ne=new Y1(W),ne.init(),ut=new Tx(W,ne),se=new V1(W,ne,t,ut),Ot=new bx(W,ne),se.reverseDepthBuffer&&f&&Ot.buffers.depth.setReversed(!0),Re=new J1(W),Ct=new cx,P=new wx(W,ne,Ot,Ct,se,ut,Re),w=new G1(v),Q=new q1(v),lt=new im(W),Ut=new z1(W,lt),ht=new j1(W,lt,Re,Ut),rt=new K1(W,ht,lt,Re),at=new $1(W,se,P),F=new H1(Ct),At=new lx(v,w,Q,ne,se,Ut,F),vt=new Ix(v,Ct),wt=new ux,ae=new xx(ne),it=new k1(v,w,Q,Ot,rt,p,l),D=new vx(v,rt,se),U=new Px(W,Re,se,Ot),K=new B1(W,ne,Re),dt=new Z1(W,ne,Re),Re.programs=At.programs,v.capabilities=se,v.extensions=ne,v.properties=Ct,v.renderLists=wt,v.shadowMap=D,v.state=Ot,v.info=Re}A();let C=new rh(v,W);this.xr=C,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let T=ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(T){T!==void 0&&($=T,this.setSize(k,j,!1))},this.getSize=function(T){return T.set(k,j)},this.setSize=function(T,G,Z=!0){if(C.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=T,j=G,e.width=Math.floor(T*$),e.height=Math.floor(G*$),Z===!0&&(e.style.width=T+"px",e.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(k*$,j*$).floor()},this.setDrawingBufferSize=function(T,G,Z){k=T,j=G,$=Z,e.width=Math.floor(T*Z),e.height=Math.floor(G*Z),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(Tt)},this.setViewport=function(T,G,Z,et){T.isVector4?Tt.set(T.x,T.y,T.z,T.w):Tt.set(T,G,Z,et),Ot.viewport(I.copy(Tt).multiplyScalar($).round())},this.getScissor=function(T){return T.copy(qt)},this.setScissor=function(T,G,Z,et){T.isVector4?qt.set(T.x,T.y,T.z,T.w):qt.set(T,G,Z,et),Ot.scissor(q.copy(qt).multiplyScalar($).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){Ot.setScissorTest(ue=T)},this.setOpaqueSort=function(T){ft=T},this.setTransparentSort=function(T){xt=T},this.getClearColor=function(T){return T.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(T=!0,G=!0,Z=!0){let et=0;if(T){let X=!1;if(B!==null){let pt=B.texture.format;X=pt===Lh||pt===Ph||pt===Ih}if(X){let pt=B.texture.type,St=pt===zi||pt===Zs||pt===yo||pt===Dr||pt===Ch||pt===Rh,It=it.getClearColor(),Pt=it.getClearAlpha(),Xt=It.r,jt=It.g,Lt=It.b;St?(m[0]=Xt,m[1]=jt,m[2]=Lt,m[3]=Pt,W.clearBufferuiv(W.COLOR,0,m)):(_[0]=Xt,_[1]=jt,_[2]=Lt,_[3]=Pt,W.clearBufferiv(W.COLOR,0,_))}else et|=W.COLOR_BUFFER_BIT}G&&(et|=W.DEPTH_BUFFER_BIT),Z&&(et|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",z,!1),e.removeEventListener("webglcontextrestored",Y,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),wt.dispose(),ae.dispose(),Ct.dispose(),w.dispose(),Q.dispose(),rt.dispose(),Ut.dispose(),U.dispose(),At.dispose(),C.dispose(),C.removeEventListener("sessionstart",pi),C.removeEventListener("sessionend",Ai),Fn.stop()};function z(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Y(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let T=Re.autoReset,G=D.enabled,Z=D.autoUpdate,et=D.needsUpdate,X=D.type;A(),Re.autoReset=T,D.enabled=G,D.autoUpdate=Z,D.needsUpdate=et,D.type=X}function nt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function tt(T){let G=T.target;G.removeEventListener("dispose",tt),Rt(G)}function Rt(T){Se(T),Ct.remove(T)}function Se(T){let G=Ct.get(T).programs;G!==void 0&&(G.forEach(function(Z){At.releaseProgram(Z)}),T.isShaderMaterial&&At.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,Z,et,X,pt){G===null&&(G=Ce);let St=X.isMesh&&X.matrixWorld.determinant()<0,It=_n(T,G,Z,et,X);Ot.setMaterial(et,St);let Pt=Z.index,Xt=1;if(et.wireframe===!0){if(Pt=ht.getWireframeAttribute(Z),Pt===void 0)return;Xt=2}let jt=Z.drawRange,Lt=Z.attributes.position,me=jt.start*Xt,Pe=(jt.start+jt.count)*Xt;pt!==null&&(me=Math.max(me,pt.start*Xt),Pe=Math.min(Pe,(pt.start+pt.count)*Xt)),Pt!==null?(me=Math.max(me,0),Pe=Math.min(Pe,Pt.count)):Lt!=null&&(me=Math.max(me,0),Pe=Math.min(Pe,Lt.count));let De=Pe-me;if(De<0||De===1/0)return;Ut.setup(X,et,It,Z,Pt);let Tn,xe=K;if(Pt!==null&&(Tn=lt.get(Pt),xe=dt,xe.setIndex(Tn)),X.isMesh)et.wireframe===!0?(Ot.setLineWidth(et.wireframeLinewidth*Le()),xe.setMode(W.LINES)):xe.setMode(W.TRIANGLES);else if(X.isLine){let Dt=et.linewidth;Dt===void 0&&(Dt=1),Ot.setLineWidth(Dt*Le()),X.isLineSegments?xe.setMode(W.LINES):X.isLineLoop?xe.setMode(W.LINE_LOOP):xe.setMode(W.LINE_STRIP)}else X.isPoints?xe.setMode(W.POINTS):X.isSprite&&xe.setMode(W.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)xe.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))xe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Dt=X._multiDrawStarts,Ci=X._multiDrawCounts,_e=X._multiDrawCount,ni=Pt?lt.get(Pt).bytesPerElement:1,hr=Ct.get(et).currentProgram.getUniforms();for(let On=0;On<_e;On++)hr.setValue(W,"_gl_DrawID",On),xe.render(Dt[On]/ni,Ci[On])}else if(X.isInstancedMesh)xe.renderInstances(me,De,X.count);else if(Z.isInstancedBufferGeometry){let Dt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ci=Math.min(Z.instanceCount,Dt);xe.renderInstances(me,De,Ci)}else xe.render(me,De)};function le(T,G,Z){T.transparent===!0&&T.side===Vn&&T.forceSinglePass===!1?(T.side=An,T.needsUpdate=!0,Qi(T,G,Z),T.side=fs,T.needsUpdate=!0,Qi(T,G,Z),T.side=Vn):Qi(T,G,Z)}this.compile=function(T,G,Z=null){Z===null&&(Z=T),d=ae.get(Z),d.init(G),y.push(d),Z.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),T!==Z&&T.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),d.setupLights();let et=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let pt=X.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){let It=pt[St];le(It,Z,X),et.add(It)}else le(pt,Z,X),et.add(pt)}),y.pop(),d=null,et},this.compileAsync=function(T,G,Z=null){let et=this.compile(T,G,Z);return new Promise(X=>{function pt(){if(et.forEach(function(St){Ct.get(St).currentProgram.isReady()&&et.delete(St)}),et.size===0){X(T);return}setTimeout(pt,10)}ne.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ge=null;function hn(T){ge&&ge(T)}function pi(){Fn.stop()}function Ai(){Fn.start()}let Fn=new Gf;Fn.setAnimationLoop(hn),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(T){ge=T,C.setAnimationLoop(T),T===null?Fn.stop():Fn.start()},C.addEventListener("sessionstart",pi),C.addEventListener("sessionend",Ai),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(C.cameraAutoUpdate===!0&&C.updateCamera(G),G=C.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,G,B),d=ae.get(T,y.length),d.init(G),y.push(d),zt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ot.setFromProjectionMatrix(zt),Et=this.localClippingEnabled,mt=F.init(this.clippingPlanes,Et),g=wt.get(T,x.length),g.init(),x.push(g),C.enabled===!0&&C.isPresenting===!0){let pt=v.xr.getDepthSensingMesh();pt!==null&&Ns(pt,G,-1/0,v.sortObjects)}Ns(T,G,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ft,xt),oe=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,oe&&it.addToRenderList(g,T),this.info.render.frame++,mt===!0&&F.beginShadows();let Z=d.state.shadowsArray;D.render(Z,T,G),mt===!0&&F.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=g.opaque,X=g.transmissive;if(d.setupLights(),G.isArrayCamera){let pt=G.cameras;if(X.length>0)for(let St=0,It=pt.length;St<It;St++){let Pt=pt[St];Xn(et,X,T,Pt)}oe&&it.render(T);for(let St=0,It=pt.length;St<It;St++){let Pt=pt[St];$i(g,T,Pt,Pt.viewport)}}else X.length>0&&Xn(et,X,T,G),oe&&it.render(T),$i(g,T,G);B!==null&&(P.updateMultisampleRenderTarget(B),P.updateRenderTargetMipmap(B)),T.isScene===!0&&T.onAfterRender(v,T,G),Ut.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(d=y[y.length-1],mt===!0&&F.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Ns(T,G,Z,et){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ot.intersectsSprite(T)){et&&Kt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(zt);let St=rt.update(T),It=T.material;It.visible&&g.push(T,St,It,Z,Kt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ot.intersectsObject(T))){let St=rt.update(T),It=T.material;if(et&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Kt.copy(T.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Kt.copy(St.boundingSphere.center)),Kt.applyMatrix4(T.matrixWorld).applyMatrix4(zt)),Array.isArray(It)){let Pt=St.groups;for(let Xt=0,jt=Pt.length;Xt<jt;Xt++){let Lt=Pt[Xt],me=It[Lt.materialIndex];me&&me.visible&&g.push(T,St,me,Z,Kt.z,Lt)}}else It.visible&&g.push(T,St,It,Z,Kt.z,null)}}let pt=T.children;for(let St=0,It=pt.length;St<It;St++)Ns(pt[St],G,Z,et)}function $i(T,G,Z,et){let X=T.opaque,pt=T.transmissive,St=T.transparent;d.setupLightsView(Z),mt===!0&&F.setGlobalState(v.clippingPlanes,Z),et&&Ot.viewport(I.copy(et)),X.length>0&&Ki(X,G,Z),pt.length>0&&Ki(pt,G,Z),St.length>0&&Ki(St,G,Z),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Xn(T,G,Z,et){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[et.id]===void 0&&(d.state.transmissionRenderTarget[et.id]=new Bi(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Lo:zi,minFilter:js,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let pt=d.state.transmissionRenderTarget[et.id],St=et.viewport||I;pt.setSize(St.z,St.w);let It=v.getRenderTarget();v.setRenderTarget(pt),v.getClearColor(E),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),oe&&it.render(Z);let Pt=v.toneMapping;v.toneMapping=us;let Xt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),d.setupLightsView(et),mt===!0&&F.setGlobalState(v.clippingPlanes,et),Ki(T,Z,et),P.updateMultisampleRenderTarget(pt),P.updateRenderTargetMipmap(pt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Lt=0,me=G.length;Lt<me;Lt++){let Pe=G[Lt],De=Pe.object,Tn=Pe.geometry,xe=Pe.material,Dt=Pe.group;if(xe.side===Vn&&De.layers.test(et.layers)){let Ci=xe.side;xe.side=An,xe.needsUpdate=!0,Fs(De,Z,et,Tn,xe,Dt),xe.side=Ci,xe.needsUpdate=!0,jt=!0}}jt===!0&&(P.updateMultisampleRenderTarget(pt),P.updateRenderTargetMipmap(pt))}v.setRenderTarget(It),v.setClearColor(E,O),Xt!==void 0&&(et.viewport=Xt),v.toneMapping=Pt}function Ki(T,G,Z){let et=G.isScene===!0?G.overrideMaterial:null;for(let X=0,pt=T.length;X<pt;X++){let St=T[X],It=St.object,Pt=St.geometry,Xt=et===null?St.material:et,jt=St.group;It.layers.test(Z.layers)&&Fs(It,G,Z,Pt,Xt,jt)}}function Fs(T,G,Z,et,X,pt){T.onBeforeRender(v,G,Z,et,X,pt),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(v,G,Z,et,T,pt),X.transparent===!0&&X.side===Vn&&X.forceSinglePass===!1?(X.side=An,X.needsUpdate=!0,v.renderBufferDirect(Z,G,et,X,T,pt),X.side=fs,X.needsUpdate=!0,v.renderBufferDirect(Z,G,et,X,T,pt),X.side=Vn):v.renderBufferDirect(Z,G,et,X,T,pt),T.onAfterRender(v,G,Z,et,X,pt)}function Qi(T,G,Z){G.isScene!==!0&&(G=Ce);let et=Ct.get(T),X=d.state.lights,pt=d.state.shadowsArray,St=X.state.version,It=At.getParameters(T,X.state,pt,G,Z),Pt=At.getProgramCacheKey(It),Xt=et.programs;et.environment=T.isMeshStandardMaterial?G.environment:null,et.fog=G.fog,et.envMap=(T.isMeshStandardMaterial?Q:w).get(T.envMap||et.environment),et.envMapRotation=et.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",tt),Xt=new Map,et.programs=Xt);let jt=Xt.get(Pt);if(jt!==void 0){if(et.currentProgram===jt&&et.lightsStateVersion===St)return ro(T,It),jt}else It.uniforms=At.getUniforms(T),T.onBeforeCompile(It,v),jt=At.acquireProgram(It,Pt),Xt.set(Pt,jt),et.uniforms=It.uniforms;let Lt=et.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=F.uniform),ro(T,It),et.needsLights=ei(T),et.lightsStateVersion=St,et.needsLights&&(Lt.ambientLightColor.value=X.state.ambient,Lt.lightProbe.value=X.state.probe,Lt.directionalLights.value=X.state.directional,Lt.directionalLightShadows.value=X.state.directionalShadow,Lt.spotLights.value=X.state.spot,Lt.spotLightShadows.value=X.state.spotShadow,Lt.rectAreaLights.value=X.state.rectArea,Lt.ltc_1.value=X.state.rectAreaLTC1,Lt.ltc_2.value=X.state.rectAreaLTC2,Lt.pointLights.value=X.state.point,Lt.pointLightShadows.value=X.state.pointShadow,Lt.hemisphereLights.value=X.state.hemi,Lt.directionalShadowMap.value=X.state.directionalShadowMap,Lt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Lt.spotShadowMap.value=X.state.spotShadowMap,Lt.spotLightMatrix.value=X.state.spotLightMatrix,Lt.spotLightMap.value=X.state.spotLightMap,Lt.pointShadowMap.value=X.state.pointShadowMap,Lt.pointShadowMatrix.value=X.state.pointShadowMatrix),et.currentProgram=jt,et.uniformsList=null,jt}function mi(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=Rr.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function ro(T,G){let Z=Ct.get(T);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function _n(T,G,Z,et,X){G.isScene!==!0&&(G=Ce),P.resetTextureUnits();let pt=G.fog,St=et.isMeshStandardMaterial?G.environment:null,It=B===null?v.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Hr,Pt=(et.isMeshStandardMaterial?Q:w).get(et.envMap||St),Xt=et.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,jt=!!Z.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Lt=!!Z.morphAttributes.position,me=!!Z.morphAttributes.normal,Pe=!!Z.morphAttributes.color,De=us;et.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(De=v.toneMapping);let Tn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xe=Tn!==void 0?Tn.length:0,Dt=Ct.get(et),Ci=d.state.lights;if(mt===!0&&(Et===!0||T!==b)){let qn=T===b&&et.id===S;F.setState(et,T,qn)}let _e=!1;et.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Ci.state.version||Dt.outputColorSpace!==It||X.isBatchedMesh&&Dt.batching===!1||!X.isBatchedMesh&&Dt.batching===!0||X.isBatchedMesh&&Dt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Dt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Dt.instancing===!1||!X.isInstancedMesh&&Dt.instancing===!0||X.isSkinnedMesh&&Dt.skinning===!1||!X.isSkinnedMesh&&Dt.skinning===!0||X.isInstancedMesh&&Dt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Dt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Dt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Dt.instancingMorph===!1&&X.morphTexture!==null||Dt.envMap!==Pt||et.fog===!0&&Dt.fog!==pt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==F.numPlanes||Dt.numIntersection!==F.numIntersection)||Dt.vertexAlphas!==Xt||Dt.vertexTangents!==jt||Dt.morphTargets!==Lt||Dt.morphNormals!==me||Dt.morphColors!==Pe||Dt.toneMapping!==De||Dt.morphTargetsCount!==xe)&&(_e=!0):(_e=!0,Dt.__version=et.version);let ni=Dt.currentProgram;_e===!0&&(ni=Qi(et,G,X));let hr=!1,On=!1,oo=!1,Ue=ni.getUniforms(),gi=Dt.uniforms;if(Ot.useProgram(ni.program)&&(hr=!0,On=!0,oo=!0),et.id!==S&&(S=et.id,On=!0),hr||b!==T){Ot.buffers.depth.getReversed()?(_t.copy(T.projectionMatrix),Op(_t),kp(_t),Ue.setValue(W,"projectionMatrix",_t)):Ue.setValue(W,"projectionMatrix",T.projectionMatrix),Ue.setValue(W,"viewMatrix",T.matrixWorldInverse);let ts=Ue.map.cameraPosition;ts!==void 0&&ts.setValue(W,Wt.setFromMatrixPosition(T.matrixWorld)),se.logarithmicDepthBuffer&&Ue.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ue.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,On=!0,oo=!0)}if(X.isSkinnedMesh){Ue.setOptional(W,X,"bindMatrix"),Ue.setOptional(W,X,"bindMatrixInverse");let qn=X.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),Ue.setValue(W,"boneTexture",qn.boneTexture,P))}X.isBatchedMesh&&(Ue.setOptional(W,X,"batchingTexture"),Ue.setValue(W,"batchingTexture",X._matricesTexture,P),Ue.setOptional(W,X,"batchingIdTexture"),Ue.setValue(W,"batchingIdTexture",X._indirectTexture,P),Ue.setOptional(W,X,"batchingColorTexture"),X._colorsTexture!==null&&Ue.setValue(W,"batchingColorTexture",X._colorsTexture,P));let ao=Z.morphAttributes;if((ao.position!==void 0||ao.normal!==void 0||ao.color!==void 0)&&at.update(X,Z,ni),(On||Dt.receiveShadow!==X.receiveShadow)&&(Dt.receiveShadow=X.receiveShadow,Ue.setValue(W,"receiveShadow",X.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(gi.envMap.value=Pt,gi.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&G.environment!==null&&(gi.envMapIntensity.value=G.environmentIntensity),On&&(Ue.setValue(W,"toneMappingExposure",v.toneMappingExposure),Dt.needsLights&&sa(gi,oo),pt&&et.fog===!0&&vt.refreshFogUniforms(gi,pt),vt.refreshMaterialUniforms(gi,et,$,j,d.state.transmissionRenderTarget[T.id]),Rr.upload(W,mi(Dt),gi,P)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Rr.upload(W,mi(Dt),gi,P),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ue.setValue(W,"center",X.center),Ue.setValue(W,"modelViewMatrix",X.modelViewMatrix),Ue.setValue(W,"normalMatrix",X.normalMatrix),Ue.setValue(W,"modelMatrix",X.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let qn=et.uniformsGroups;for(let ts=0,es=qn.length;ts<es;ts++){let gu=qn[ts];U.update(gu,ni),U.bind(gu,ni)}}return ni}function sa(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function ei(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(T,G,Z){Ct.get(T.texture).__webglTexture=G,Ct.get(T.depthTexture).__webglTexture=Z;let et=Ct.get(T);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=Z===void 0,et.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,G){let Z=Ct.get(T);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,Z=0){B=T,R=G,L=Z;let et=!0,X=null,pt=!1,St=!1;if(T){let Pt=Ct.get(T);if(Pt.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(W.FRAMEBUFFER,null),et=!1;else if(Pt.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Pt.__hasExternalTextures)P.rebindTextures(T,Ct.get(T.texture).__webglTexture,Ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Lt=T.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&Ct.has(Lt)&&(T.width!==Lt.image.width||T.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}let Xt=T.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(St=!0);let jt=Ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(jt[G])?X=jt[G][Z]:X=jt[G],pt=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?X=Ct.get(T).__webglMultisampledFramebuffer:Array.isArray(jt)?X=jt[Z]:X=jt,I.copy(T.viewport),q.copy(T.scissor),M=T.scissorTest}else I.copy(Tt).multiplyScalar($).floor(),q.copy(qt).multiplyScalar($).floor(),M=ue;if(Ot.bindFramebuffer(W.FRAMEBUFFER,X)&&et&&Ot.drawBuffers(T,X),Ot.viewport(I),Ot.scissor(q),Ot.setScissorTest(M),pt){let Pt=Ct.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pt.__webglTexture,Z)}else if(St){let Pt=Ct.get(T.texture),Xt=G||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Pt.__webglTexture,Z||0,Xt)}S=-1},this.readRenderTargetPixels=function(T,G,Z,et,X,pt,St){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(It=It[St]),It){Ot.bindFramebuffer(W.FRAMEBUFFER,It);try{let Pt=T.texture,Xt=Pt.format,jt=Pt.type;if(!se.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-et&&Z>=0&&Z<=T.height-X&&W.readPixels(G,Z,et,X,ut.convert(Xt),ut.convert(jt),pt)}finally{let Pt=B!==null?Ct.get(B).__webglFramebuffer:null;Ot.bindFramebuffer(W.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(T,G,Z,et,X,pt,St){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(It=It[St]),It){let Pt=T.texture,Xt=Pt.format,jt=Pt.type;if(!se.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=T.width-et&&Z>=0&&Z<=T.height-X){Ot.bindFramebuffer(W.FRAMEBUFFER,It);let Lt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Lt),W.bufferData(W.PIXEL_PACK_BUFFER,pt.byteLength,W.STREAM_READ),W.readPixels(G,Z,et,X,ut.convert(Xt),ut.convert(jt),0);let me=B!==null?Ct.get(B).__webglFramebuffer:null;Ot.bindFramebuffer(W.FRAMEBUFFER,me);let Pe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Fp(W,Pe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Lt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,pt),W.deleteBuffer(Lt),W.deleteSync(Pe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,G=null,Z=0){T.isTexture!==!0&&(po("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1]);let et=Math.pow(2,-Z),X=Math.floor(T.image.width*et),pt=Math.floor(T.image.height*et),St=G!==null?G.x:0,It=G!==null?G.y:0;P.setTexture2D(T,0),W.copyTexSubImage2D(W.TEXTURE_2D,Z,0,0,St,It,X,pt),Ot.unbindTexture()},this.copyTextureToTexture=function(T,G,Z=null,et=null,X=0){T.isTexture!==!0&&(po("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,T=arguments[1],G=arguments[2],X=arguments[3]||0,Z=null);let pt,St,It,Pt,Xt,jt,Lt,me,Pe,De=T.isCompressedTexture?T.mipmaps[X]:T.image;Z!==null?(pt=Z.max.x-Z.min.x,St=Z.max.y-Z.min.y,It=Z.isBox3?Z.max.z-Z.min.z:1,Pt=Z.min.x,Xt=Z.min.y,jt=Z.isBox3?Z.min.z:0):(pt=De.width,St=De.height,It=De.depth||1,Pt=0,Xt=0,jt=0),et!==null?(Lt=et.x,me=et.y,Pe=et.z):(Lt=0,me=0,Pe=0);let Tn=ut.convert(G.format),xe=ut.convert(G.type),Dt;G.isData3DTexture?(P.setTexture3D(G,0),Dt=W.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(P.setTexture2DArray(G,0),Dt=W.TEXTURE_2D_ARRAY):(P.setTexture2D(G,0),Dt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);let Ci=W.getParameter(W.UNPACK_ROW_LENGTH),_e=W.getParameter(W.UNPACK_IMAGE_HEIGHT),ni=W.getParameter(W.UNPACK_SKIP_PIXELS),hr=W.getParameter(W.UNPACK_SKIP_ROWS),On=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,De.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,De.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Pt),W.pixelStorei(W.UNPACK_SKIP_ROWS,Xt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,jt);let oo=T.isDataArrayTexture||T.isData3DTexture,Ue=G.isDataArrayTexture||G.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let gi=Ct.get(T),ao=Ct.get(G),qn=Ct.get(gi.__renderTarget),ts=Ct.get(ao.__renderTarget);Ot.bindFramebuffer(W.READ_FRAMEBUFFER,qn.__webglFramebuffer),Ot.bindFramebuffer(W.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let es=0;es<It;es++)oo&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ct.get(T).__webglTexture,X,jt+es),T.isDepthTexture?(Ue&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ct.get(G).__webglTexture,X,Pe+es),W.blitFramebuffer(Pt,Xt,pt,St,Lt,me,pt,St,W.DEPTH_BUFFER_BIT,W.NEAREST)):Ue?W.copyTexSubImage3D(Dt,X,Lt,me,Pe+es,Pt,Xt,pt,St):W.copyTexSubImage2D(Dt,X,Lt,me,Pe+es,Pt,Xt,pt,St);Ot.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ue?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(Dt,X,Lt,me,Pe,pt,St,It,Tn,xe,De.data):G.isCompressedArrayTexture?W.compressedTexSubImage3D(Dt,X,Lt,me,Pe,pt,St,It,Tn,De.data):W.texSubImage3D(Dt,X,Lt,me,Pe,pt,St,It,Tn,xe,De):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,X,Lt,me,pt,St,Tn,xe,De.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,X,Lt,me,De.width,De.height,Tn,De.data):W.texSubImage2D(W.TEXTURE_2D,X,Lt,me,pt,St,Tn,xe,De);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ci),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,_e),W.pixelStorei(W.UNPACK_SKIP_PIXELS,ni),W.pixelStorei(W.UNPACK_SKIP_ROWS,hr),W.pixelStorei(W.UNPACK_SKIP_IMAGES,On),X===0&&G.generateMipmaps&&W.generateMipmap(Dt),Ot.unbindTexture()},this.copyTextureToTexture3D=function(T,G,Z=null,et=null,X=0){return T.isTexture!==!0&&(po("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,et=arguments[1]||null,T=arguments[2],G=arguments[3],X=arguments[4]||0),po('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,G,Z,et,X)},this.initRenderTarget=function(T){Ct.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Ot.unbindTexture()},this.resetState=function(){R=0,L=0,B=null,Ot.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var wo=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var To=class extends ms{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_f=new Ee,oh=new vo,Ea=new Nr,Aa=new H,qa=class extends pn{constructor(t=new sn,e=new To){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;_f.copy(s).invert(),oh.copy(t.ray).applyMatrix4(_f);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=f,_=p;m<_;m++){let g=c.getX(m);Aa.fromBufferAttribute(u,g),yf(Aa,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=f,_=p;m<_;m++)Aa.fromBufferAttribute(u,m),yf(Aa,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yf(n,t,e,i,s,r,a){let o=oh.distanceSqToPoint(n);if(o<e){let l=new H;oh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Eo=class extends Hn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new kt:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new H,s=[],r=[],a=[],o=new H,l=new Ee;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(dn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(dn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ya=class extends $n{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new kt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ah=class extends Ya{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ca=new H,Ql=new Uh,tc=new Uh,ec=new Uh,Vi=class extends $n{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new H){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ca.subVectors(s[0],s[1]).add(s[0]),c=Ca);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Ql.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,_,g),tc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,_,g),ec.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Ql.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),tc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ec.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Ql.calc(l),tc.calc(l),ec.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Lx(n,t){let e=1-n;return e*e*t}function Dx(n,t){return 2*(1-n)*n*t}function Ux(n,t){return n*n*t}function xo(n,t,e,i){return Lx(n,t)+Dx(n,e)+Ux(n,i)}function Nx(n,t){let e=1-n;return e*e*e*t}function Fx(n,t){let e=1-n;return 3*e*e*n*t}function Ox(n,t){return 3*(1-n)*n*n*t}function kx(n,t){return n*n*n*t}function _o(n,t,e,i,s){return Nx(n,t)+Fx(n,e)+Ox(n,i)+kx(n,s)}var lh=class extends $n{constructor(t=new kt,e=new kt,i=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new kt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(_o(t,s.x,r.x,a.x,o.x),_o(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ch=class extends $n{constructor(t=new H,e=new H,i=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new H){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(_o(t,s.x,r.x,a.x,o.x),_o(t,s.y,r.y,a.y,o.y),_o(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hh=class extends $n{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Or=class extends $n{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uh=class extends $n{constructor(t=new kt,e=new kt,i=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new kt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(xo(t,s.x,r.x,a.x),xo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends $n{constructor(t=new H,e=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new H){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(xo(t,s.x,r.x,a.x),xo(t,s.y,r.y,a.y),xo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fh=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(vf(o,l.x,c.x,h.x,u.x),vf(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},dh=Object.freeze({__proto__:null,ArcCurve:ah,CatmullRomCurve3:Vi,CubicBezierCurve:lh,CubicBezierCurve3:ch,EllipseCurve:Ya,LineCurve:hh,LineCurve3:Or,QuadraticBezierCurve:uh,QuadraticBezierCurve3:kr,SplineCurve:fh}),ja=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new dh[s.type]().fromJSON(s))}return this}};var Za=class n extends sn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new H,h=new kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xs=class n extends sn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],m=0,_=[],g=i/2,d=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(f,3)),this.setAttribute("uv",new ye(p,2));function x(){let v=new H,N=new H,R=0,L=(e-t)/i;for(let B=0;B<=r;B++){let S=[],b=B/r,I=b*(e-t)+t;for(let q=0;q<=s;q++){let M=q/s,E=M*l+o,O=Math.sin(E),k=Math.cos(E);N.x=I*O,N.y=-b*i+g,N.z=I*k,u.push(N.x,N.y,N.z),v.set(O,L,k).normalize(),f.push(v.x,v.y,v.z),p.push(M,1-b),S.push(m++)}_.push(S)}for(let B=0;B<s;B++)for(let S=0;S<r;S++){let b=_[S][B],I=_[S+1][B],q=_[S+1][B+1],M=_[S][B+1];(t>0||S!==0)&&(h.push(b,I,M),R+=3),(e>0||S!==r-1)&&(h.push(I,q,M),R+=3)}c.addGroup(d,R,0),d+=R}function y(v){let N=m,R=new kt,L=new H,B=0,S=v===!0?t:e,b=v===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,g*b,0),f.push(0,b,0),p.push(.5,.5),m++;let I=m;for(let q=0;q<=s;q++){let E=q/s*l+o,O=Math.cos(E),k=Math.sin(E);L.x=S*k,L.y=g*b,L.z=S*O,u.push(L.x,L.y,L.z),f.push(0,b,0),R.x=O*.5+.5,R.y=k*.5*b+.5,p.push(R.x,R.y),m++}for(let q=0;q<s;q++){let M=N+q,E=I+q;v===!0?h.push(E,E+1,M):h.push(E+1,E,M),B+=3}c.addGroup(d,B,v===!0?1:2),d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ao=class n extends xs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ja=class n extends sn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,p=new H,m=new kt;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let d=r+g/i*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<s;_++){let g=_*(i+1);for(let d=0;d<i;d++){let x=d+g,y=x,v=x+i+1,N=x+i+2,R=x+1;o.push(y,v,R),o.push(v,N,R)}}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var zr=class n extends sn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new H,f=new H,p=[],m=[],_=[],g=[];for(let d=0;d<=i;d++){let x=[],y=d/i,v=0;d===0&&a===0?v=.5/e:d===i&&l===Math.PI&&(v=-.5/e);for(let N=0;N<=e;N++){let R=N/e;u.x=-t*Math.cos(s+R*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+R*r)*Math.sin(a+y*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(R+v,1-y),x.push(c++)}h.push(x)}for(let d=0;d<i;d++)for(let x=0;x<e;x++){let y=h[d][x+1],v=h[d][x],N=h[d+1][x],R=h[d+1][x+1];(d!==0||a>0)&&p.push(y,v,R),(d!==i-1||l<Math.PI)&&p.push(v,N,R)}this.setIndex(p),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Br=class n extends sn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new H,u=new H,f=new H;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){let _=m/s*r,g=p/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let _=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,d=(s+1)*(p-1)+m,x=(s+1)*p+m;a.push(_,g,x),a.push(g,d,x)}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Co=class n extends sn{constructor(t=new kr(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,l=new H,c=new kt,h=new H,u=[],f=[],p=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(f,3)),this.setAttribute("uv",new ye(p,2));function _(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),x(),d()}function g(y){h=t.getPointAt(y/e,h);let v=a.normals[y],N=a.binormals[y];for(let R=0;R<=s;R++){let L=R/s*Math.PI*2,B=Math.sin(L),S=-Math.cos(L);l.x=S*v.x+B*N.x,l.y=S*v.y+B*N.y,l.z=S*v.z+B*N.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function d(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let N=(s+1)*(y-1)+(v-1),R=(s+1)*y+(v-1),L=(s+1)*y+v,B=(s+1)*(y-1)+v;m.push(N,R,B),m.push(R,L,B)}}function x(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new dh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var li=class extends ms{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kf,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ra(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Vr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ph=class extends Vr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mu,endingEnd:Mu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bu:r=t,o=2*e-i;break;case Su:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bu:a=t,l=2*i-e;break;case Su:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),_=m*m,g=_*m,d=-f*g+2*f*_-f*m,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,y=(-1-p)*g+(1.5+p)*_+.5*m,v=p*g-p*_;for(let N=0;N!==o;++N)r[N]=d*a[h+N]+x*a[c+N]+y*a[l+N]+v*a[u+N];return r}},mh=class extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},gh=class extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ci=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ra(e,this.TimeBufferType),this.values=Ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ra(t.times,Array),values:Ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ph(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case Hc:e=this.InterpolantFactoryMethodLinear;break;case wl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&zx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,p=u+i;for(let m=0;m!==i;++m){let _=e[u+m];if(_!==e[f+m]||_!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Hc;var Ks=class extends ci{constructor(t,e,i){super(t,e,i)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=Na;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends ci{};xh.prototype.ValueTypeName="color";var _h=class extends ci{};_h.prototype.ValueTypeName="number";var yh=class extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ps.slerpFlat(r,0,a,c-o,a,c,l);return r}},$a=class extends ci{InterpolantFactoryMethodLinear(t){return new yh(this.times,this.values,this.getValueSize(),t)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends ci{constructor(t,e,i){super(t,e,i)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Na;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var vh=class extends ci{};vh.prototype.ValueTypeName="vector";var Mh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},Bx=new Mh,bh=class{constructor(t){this.manager=t!==void 0?t:Bx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};bh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ka=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ro=class extends Ka{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},nc=new Ee,Mf=new H,bf=new H,Sh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bo,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Mf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mf),bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bf),e.updateMatrixWorld(),nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var wh=class extends Sh{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Io=class extends Ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new wh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Nh="\\[\\]\\.:\\/",Vx=new RegExp("["+Nh+"]","g"),Fh="[^"+Nh+"]",Hx="[^"+Nh.replace("\\.","")+"]",Gx=/((?:WC+[\/:])*)/.source.replace("WC",Fh),Wx=/(WCOD+)?/.source.replace("WCOD",Hx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Yx=new RegExp("^"+Gx+Wx+Xx+qx+"$"),jx=["material","materials","bones","map"],Th=class{constructor(t,e,i){let s=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vx,"")}static parseTrackName(t){let e=Yx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Th;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l_=new Float32Array(1);var Sf=new Ee,Po=class{constructor(t,e,i=0,s=1/0){this.ray=new vo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sf),this}intersectObject(t,e=!0,i=[]){return Eh(t,this,i,e),i.sort(wf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Eh(t[s],this,i,e);return i.sort(wf),i}};function wf(n,t){return n.distance-t.distance}function Eh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Eh(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Uo=new H;function Kn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Uo.copy(t),Uo[i]=0,Uo.normalize();let c=.5*a/(a+o),h=1-Uo.angleTo(n)/l;return Math.sign(Uo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var nl=class extends Zn{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new H,l=new H,c=new H(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,m=new H,_=.5/s;for(let g=0,d=0;g<h.length;g+=3,d+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/p)){case 0:m.set(1,0,0),f[d+0]=Kn(m,l,"z","y",r,i),f[d+1]=1-Kn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),f[d+0]=1-Kn(m,l,"z","y",r,i),f[d+1]=1-Kn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),f[d+0]=1-Kn(m,l,"x","z",r,t),f[d+1]=Kn(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),f[d+0]=1-Kn(m,l,"x","z",r,t),f[d+1]=1-Kn(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),f[d+0]=1-Kn(m,l,"x","y",r,t),f[d+1]=1-Kn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),f[d+0]=Kn(m,l,"x","y",r,t),f[d+1]=1-Kn(m,l,"y","x",r,e);break}}};function Zf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new sn,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=jf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][f]);let m=jf(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function jf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Cn(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let m=0;m<e;m++){let _=h.getComponent(f,m);o.setComponent(f+u,m,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Vt=n=>document.getElementById(n),Yt=Vt("world"),Bt=Vt("view"),he=new wo,re=new gs(-18.7,18.7,12.1,-12.1,.1,130),Jo=new So({preserveDrawingBuffer:!1,alpha:!0,antialias:!0});Jo.setPixelRatio(1);Yt.prepend(Jo.domElement);re.position.set(4,23,65);re.lookAt(0,9.8,0);he.add(new Ro(16774884,11904409,2.1));var ll=new Io(16773079,2.05);ll.position.set(-12,24,14);he.add(ll);var Sn={},Vo={},ct=3155509,ee=12880476,st=16773074,ln=2647639;function gt(n,t,e,i){let s=new cs;return n.add(s),s.position.set(t,e,i),s}function J(n,t,e,i,s,r,a,o,l=.04){let c=[s,r,a,l].join(),h=Vo[c]??=l?new nl(s,r,a,1,l):new Zn(s,r,a),u=Sn[o]??=new li({color:o,roughness:.58}),f=new Ie(h,u);return n.add(f),f.position.set(t,e,i),f}function $o(n,t,e){J(n,t,.32,e,.65,.64,.65,14120529,.1);for(let i=-2;i<=2;i++)J(n,t+i*.14,1.15-Math.abs(i)*.1,e,.23,1.22,.29,i%2?4356945:7577429,.1).rotation.z=-i*.34}var Ne=[],Jx=[4624781,15962950,12934755,6522046,13539515,15054148,5535587],$x=[3744546,2104868,8275244,5518379];function Kx(n,t){let e=Es[t].special,i=3-Math.floor(t/7),s=t%7,r=-11.7+s*3.86,a=i*4.32,o=gt(he,r,a,1.48),l=gt(o,0,0,0),c=Es[t].look??t,h=e?6496412:Jx[c%7],u=16775149,f=e?4661333:$x[c%4],p=Es[Ne.length],m=[],_=[];for(let y of[-1,1]){let v=gt(l,y*.17,.6,0);m.push(v),J(v,0,-.23,0,.3,.48,.36,e?14101828:3360605),J(v,0,-.49,.04,.32,.2,.46,e?14101828:ct);let N=gt(l,y*.41,1.12,0);_.push(N),J(N,0,-.18,0,.22,.46,.32,h,.09),J(N,0,-.46,.04,.23,.24,.27,u,.1)}if(J(l,0,.88,0,.69,.68,.46,h,.1),J(l,0,1.04,.245,.15,.18,.05,e?16766036:st),J(l,0,1.57,0,.91,.78,.77,u,.18),J(l,0,1.93,-.03,1,.35,.87,f,.16),!e&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&Ne.length%2===0:c%4===2)&&J(l,0,2.18,-.14,.45,.39,.45,f,.18),!e&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&Ne.length%2===1:c%4===3))for(let y of[-1,1])J(l,y*.43,1.53,0,.2,.84,.66,f,.1);J(l,-.27,1.81,.34,.44,.2,.18,f,.09).rotation.z=.24,((p?p.hair?p.hair!=="short":p.gender==="F":c%3===1)||e)&&J(l,0,1.51,-.33,1,.88,.32,f,.15);let g=gt(l,0,0,0);if(g.name="expression",e)for(let y of[-1,1])J(l,y*.51,1.81,-.13,.33,.72,.41,16764197,.16).rotation.z=y*.34;if(e&&(J(l,0,.61,0,.9,.23,.65,7808153),J(l,.5,1.93,-.23,.35,.7,.36,f),J(l,0,1.8,.42,.14,.14,.05,16759861).rotation.z=.785),n==="Ikawa, Hanako"&&Qx(l),n==="Lee, Jina"){l.userData.rabbit=!0;for(let y of[-1,1]){let v=gt(l,y*.23,1.98,-.06);v.rotation.z=-y*(y<0?.29:.16);let N=y<0?1.39:1.56;J(v,0,N/2,0,.44,N,.27,16775407,.13),J(v,0,N/2+.04,.135,.24,N-.29,.052,16748709,.025),J(v,0,N-.02,0,.32,.21,.235,16775407,.095)}}let d=document.createElement("button");d.className=p.manager?"tag manager":"tag",d.title=n,d.textContent=n,Yt.append(d);let x={root:o,body:l,legs:m,arms:_,tag:d,name:n,x:r,y:a,i:t,hero:e};x.styleIndex=c,od(x,""),Ne.push(x),d.onclick=()=>pl(x)}function od(n,t){if(n.mood===t)return;n.mood=t;let e=n.body.getObjectByName("expression");if(e.clear(),n.name==="Ikawa, Hanako"&&(e.position.z=.031,!t)){for(let r of[-1,1]){let a=(o,l,c,h,u,f)=>{let p=new Ie(Vo.moonSphere,Sn[f]??=new li({color:f}));p.position.set(o,l,c),p.scale.set(h,u,.021),e.add(p)};a(r*.172,1.59,.399,.079,.113,ct),a(r*.172,1.57,.407,.059,.082,1472393),a(r*.172-.016,1.626,.427,.025,.031,st),a(r*.172,1.695,.392,.086,.016,ct)}for(let r of[-1,1])J(e,r*.033,1.44,.387,.078,.021,.023,9845598).rotation.z=r*.3;delete n.tag.dataset.mood;return}let i=(r,a,o,l,c=ct,h=0,u=.402)=>{let f=J(e,r,a,u,o,l,.022,c,.009);f.rotation.z=h};for(let r of[-1,1]){let a=.176*r;if(t==="laugh"||t==="cry"){for(let o of[-1,1])i(a+o*.039,1.57,.104,.039,ct,-o*.73);t==="cry"?(i(a,1.445,.067,.161,4430554,0,.41),i(a-.012,1.47,.019,.098,10152703,0,.425)):i(r*.273,1.467,.105,.039,16095885)}else if(t==="sleep")for(let o of[-1,1])i(a+o*.041,1.549,.094,.034,ct,o*.29);else{let o=t==="wow";i(a,1.567,o?.111:.074,o?.134:.104),(o||t==="smirk")&&i(a-.012,1.59,.026,.028,st,0,.422),t==="smirk"&&i(a,1.66,.179,.046,ct,r*.41,.427),o&&i(a,1.68,.12,.027,ct,r*.14)}!n.hero&&n.styleIndex%5===1&&i(a,1.58,.25,.026,ct,0,.43)}if(t==="laugh")i(0,1.418,.277,.093),i(0,1.368,.195,.058),i(0,1.447,.23,.031,st,0,.423),i(0,1.37,.134,.037,15692412,0,.423);else if(t==="cry")i(0,1.407,.14,.104),i(0,1.365,.2,.052),i(0,1.37,.12,.043,15235193,0,.425);else if(t==="smirk")i(.012,1.4,.205,.041,ct,.12),i(.136,1.438,.12,.04,ct,.54);else if(t==="sleep"){i(0,1.403,.084,.062);for(let r=0;r<2;r++){let a=.31+r*.092,o=1.4+r*.127;for(let l of[-1,1])i(a,o+l*.036,.086,.021,5399460,0,.45);i(a,o,.097,.023,5399460,.78,.45)}}else t==="wow"?(i(0,1.405,.134,.14),i(0,1.405,.072,.078,9977424,0,.423)):i(0,1.4,.15,.038);let s={laugh:"\u{1F604}",cry:"\u{1F62D}",smirk:"\u{1F60F}",sleep:"\u{1F634}",wow:"\u{1F632}"}[t];s?n.tag.dataset.mood=s:delete n.tag.dataset.mood}function Qx(n){let o=(u,f,p,m,_,g,d,x)=>{let y=new Ie(Vo.moonSphere??=new zr(1,24,16),Sn[x]??=new li({color:x}));return y.position.set(f,p,m),y.scale.set(_,g,d),u.add(y),y};for(let u of n.children.slice(4))u.name!=="expression"&&(u.visible=!1);for(let u of[-1,1]){let f=n.children[u<0?0:2],p=n.children[u<0?1:3];f.children[0].visible=!1,f.children[1].visible=!1,o(f,0,-.17,0,.104,.25,.104,16771033);let m=gt(f,0,0,0);m.name="moonBoot",o(f,0,-.356,0,.115,.219,.118,12851784).name="moonShaft",o(f,0,-.174,0,.12,.03,.12,st).name="moonTrim",o(m,0,-.518,.046,.119,.086,.18,12851784),p.children.forEach(_=>_.visible=!1),o(p,0,-.16,0,.084,.23,.09,16771033),o(p,0,-.38,0,.09,.185,.089,16775925),o(p,0,-.288,0,.099,.035,.1,12851784).name="moonCuff",o(p,0,-.516,0,.085,.093,.089,st),o(p,0,-.036,0,.136,.117,.155,16775925)}o(n,0,.946,0,.303,.38,.219,16775925),o(n,0,1.27,0,.12,.18,.12,16771033),o(n,0,.788,0,.314,.069,.235,16775925);let l=gt(n,0,.76,0);l.name="moonSkirt";for(let u=0;u<16;u++){let f=gt(l,0,0,0);f.rotation.y=u*Math.PI/8,o(f,0,-.15,.315,.11,.235,.067,u%2?3299504:2111881).rotation.x=-.58,o(f,0,-.31,.421,.096,.026,.056,3299504)}let c=gt(n,0,0,0);c.name="moonBow";for(let u of[-1,1])o(c,u*.18,1.173,.147,.234,.065,.09,2111881).rotation.z=u*.46,o(c,u*.166,1.06,.224,.18,.126,.063,12851784).rotation.z=u*.31,o(c,u*.108,.939,.226,.058,.15,.037,12851784).rotation.z=u*.48,o(c,u*.232,.788,-.244,.248,.134,.093,12851784).rotation.z=u*.4;o(c,0,1.06,.286,.095,.095,.046,16763442),o(c,0,1.06,.328,.06,.06,.024,16463970);let h=gt(n,0,0,0);h.name="moonPony",o(h,0,1.762,-.063,.535,.546,.479,16763442),o(n,0,1.636,.04,.461,.457,.407,16771033);for(let u of[-1,1]){o(h,u*.426,2.167,-.067,.205,.205,.21,16763442),o(h,u*.45,2.183,.087,.147,.147,.073,16775925),o(h,u*.45,2.183,.122,.12,.12,.065,12851784),o(h,u*.425,2.23,.183,.036,.036,.016,st);let f=[[.46,2.15,-.18],[.59,1.89,-.29],[.65,1.26,-.32],[.831,.61,-.31],[.82,.32,-.21],[.684,.263,-.157],[.625,.368,-.143]];for(let p of[0,1]){let m=new Vi(f.map(([_,g,d])=>new H(_*u,g,d+p*.074)));h.add(new Ie(new Co(m,32,p?.022:.083,10,!1),Sn[p?st:16763442]))}o(h,u*.418,1.774,.16,.1,.32,.132,16763442).rotation.z=u*.17,o(n,u*.45,1.366,.173,.043,.084,.044,16763442),o(h,u*.222,1.996,.28,.26,.142,.136,16763442).rotation.z=-u*.56,o(h,u*.11,2.021,.316,.084,.175,.109,16763442).rotation.z=u*.54,o(h,u*.15,1.817,.391,.167,.025,.022,16763442).rotation.z=u*.32,o(n,u*.284,1.483,.354,.063,.03,.022,16621985)}o(h,0,1.784,.425,.046,.059,.025,12851784)}var Kh=[["Reception",0,17],["Member Services",-14,0],["Coffee corner",-22,-16],["Meeting room",21,-15],["Lounge",-20,14],["Garden",21,14],["Event space",12,1],["Games",-3,-15],["Studio",24,0]],Qh=[["bar",-23,-18],["table",-23,-11],["table",21,-14],["table",24,0],["sofa",-21,11],["sofa",-21,17],["low",-21,14],["bar",0,17],["sofa",21,13],["game",-4,-15],["low",11,2],...[-17,-10,-3].flatMap(n=>[-4,4].map(t=>["desk",n,t])),...[[-27,-18],[-17,-18],[5,-18],[14,-18],[27,-18],[-27,4],[-26,11],[-16,17],[16,16],[26,17],[25,10],[18,11],[27,-5],[8,18],[-7,18]].map(([n,t])=>["plant",n,t])],bt=(...n)=>J(he,...n),ad=[],sr=7830629,Me=8465213;re.far=300;re.position.set(0,136,180);re.lookAt(0,1,0);Object.assign(re,{left:-34,right:34,top:16,bottom:-18});re.updateProjectionMatrix();re.updateMatrixWorld();function ui(n,t,e){let i=new H(n,t,e).project(re);return[(i.x+1)*50,(1-i.y)*50]}function Un(n,t,e,i){let[s,r]=ui(t,e,i);n.style.left=s+"%",n.style.top=r+"%"}function ie(n,t,e,i){ad.push([n,t,e/2,i/2])}bt(0,-.5,4,68,1,56,ee);for(let n=0;n<48;n++)bt(0,0,n-23.5,60,.05,.995,[15058337,15322025,14860183][n%3],0);var cl=+new Intl.DateTimeFormat("en-GB",{hour:"2-digit",timeZone:"Asia/Bangkok"}).format(new Date),rl=cl>=19||cl<6;bt(0,2,-22,68,5,.5,5652531);for(let n=-32.5;n<34;n+=5){bt(n,2.45,-21.65,4.8,4.3,.15,rl?3422538:cl>16?15907988:12048860);for(let t=-3;t<4;t++){let e=.8+Math.abs(Math.sin(n*t+3))*1.7;bt(n+t*.67,.35+e/2,-21.52,.62,e,.1,rl?1646647:8625052),rl&&bt(n+t*.67,.96,-21.44,.23,.14,.03,16768645)}bt(n,2.4,-21.3,.09,4.35,.12,st)}for(let[n,t,e,i,s]of[[-21,14,13,10,11959653],[21,14,14,11,10396808],[21,-14,14,11,12036759],[11,2,10,9,13547677],[-4,-15,11,9,10989210],[0,17,12,6,12021090]])bt(n,.04,t,e,.06,i,s);for(let[n,t,e,i]of[[14,-15,.3,11],[23,-8,10,.3],[19,0,.3,7],[-16,-17,.3,7],[21,5,4,.3]]){ie(n,t,e,i),bt(n,.4,t,e,.8,i,8675661),bt(n,.85,t,e+.15,.12,i+.15,st);for(let s=-4;s<=4;s+=2)bt(n+(e>i?s:0),1.15,t+(e<i?s:0),.65,.58,.6,sr,.19)}for(let[n,t,e]of Qh){if(n==="plant"){$o(he,t,e),ie(t,e,1.6,1);continue}if(n==="sofa"){ie(t,e,7,1.5),bt(t,.45,e,7,.85,1.5,sr,.18),bt(t,1,e-.65,7,1,.4,5398343,.18);for(let a of[-2.25,0,2.25])bt(t+a,.89,e,2.18,.2,1.1,11317913,.09);continue}let i={desk:4,bar:8,game:5,low:4,table:6}[n],s=n==="low"?.55:1.1,r=n==="desk"?1.5:2.4;if(ie(t,e,i,r),bt(t,s/2,e,i-.4,s,r-.4,9856843),bt(t,s,e,i,.19,r,n==="game"?4354916:st,.1),n==="bar"){bt(t,.6,e+1.04,i-.6,.78,.09,Me);for(let a of[-2.5,2.5])bt(t+a,1.6,e,.85,1,.7,ct)}if(n==="desk")for(let a of[-1,1])bt(t+a,1.6,e-.3,1.1,.83,.15,ct),bt(t+a,1.6,e-.2,.94,.66,.05,7377561),bt(t+a,1.23,e+.35,.84,.06,.35,7624518);if(n==="game"&&bt(t,1.36,e,.08,.5,r,st),n==="table")for(let a of[-2,0,2])for(let o of[-1,1])bt(t+a,.44,e+o*1.9,1,.85,1,sr,.13),ie(t+a,e+o*1.9,1,1)}for(let[n,t,e]of Kh){let i=add(Yt,"span",n,"zone");Un(i,t,.15,e+2.2)}for(let[n,t,e]of Qh){if(n==="bar"){for(let i of[-1.1,-.55,0,.55,1.1])bt(t+i,1.36,e+.42,.33,.36,.33,i===0?Me:14996933,.08);for(let i of[-2.5,2.5])bt(t+i,1.78,e+.38,.65,.1,.08,13545340),bt(t+i,1.47,e+.38,.42,.23,.07,11451066)}if(n==="table"||n==="low"){let i=n==="low"?.55:1.1;bt(t,i+.32,e,.58,.54,.58,12547666,.12);for(let s of[-1,0,1])bt(t+s*.27,i+.71,e,.34,.53,.35,6846289,.13)}if(n==="sofa")for(let i of[-3,3])bt(t+i,1.15,e,.49,.54,1.42,5594951,.13),bt(t+i*.76,1.29,e-.2,.8,.75,.39,i>0?Me:st,.13).rotation.z=i*.08;if(n==="game"){for(let i of[-1,1])bt(t+i*1.7,1.24,e+.4,.58,.09,.47,i>0?Me:st,.04);bt(t+.87,1.29,e-.41,.21,.21,.21,st,.1)}}for(let n of[-27,-11,8,27])bt(n,3.22,-21,.13,2.9,.13,ct),bt(n,1.88,-21,.98,.58,.98,12422231,.14),bt(n,1.53,-21,.58,.19,.58,16768660);for(let n of[17,21,25])for(let t of[16,18])bt(n,.072,t,2.65,.01,1.15,14010285,0);function Ko(n){n.updateWorldMatrix(!0,!0);let t=new Map,e=[];n.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrixWorld),t.has(i.material)||t.set(i.material,[]),t.get(i.material).push(s),e.push(i)}),e.forEach(i=>i.removeFromParent()),t.forEach((i,s)=>{n.add(new Ie(Zf(i),s)),i.forEach(r=>r.dispose())})}Ko(he);function t2(){let n=document.createElement("canvas");n.width=2048,n.height=1536;let t=n.getContext("2d");t.fillStyle="#957153",t.fillRect(0,0,n.width,n.height);let e=99,i=()=>(e=e*16807%2147483647)/2147483647;t.translate(1024,768),t.rotate(Math.PI/4);function s(o,l,c){t.save(),t.translate(o,l),c&&t.rotate(Math.PI/2),t.fillStyle=["#cb9f76","#c89c73","#d1aa82","#cfa47c","#c19770","#d2a67d"][Math.floor(i()*6)],t.fillRect(0,0,95.4,23.4);for(let h=0;h<6;h++)t.fillStyle="rgba(98,61,31,.07)",t.fillRect(i()*35,i()*23,35+i()*26,.8);t.restore()}for(let o=-72;o<72;o++)for(let l=-20;l<=20;l++){let c=o*24+l*96,h=o*24-l*96;s(c,h,!1),s(c+120,h-72,!0)}let r=new Eo(n);r.colorSpace=vn;let a=new Ie(new $s(68,56),new li({map:r,roughness:.92}));a.rotation.x=-Math.PI/2,a.position.z=4,a.position.y=.03,he.add(a)}t2();function Ho(n,t,e,i,s,r,a,o){let l=new Ie(new Zn(i,s,r),new jn({color:a,transparent:!0,opacity:o,depthWrite:!1}));return l.position.set(n,t,e),he.add(l),l}for(let n of[14,19]){let t=n===14?-15:0,e=n===14?11:7;Ho(n,2,t,.11,2.52,e,13035496,.32),bt(n,3.24,t,.13,.13,e,ct);for(let i of[-.5,0,.5])bt(n,2,t+e*i,.12,2.52,.1,ct)}for(let n of[18,23,28])bt(n,1.9,-8,.11,2.25,.12,ct);bt(23,3,-8,10,.12,.1,ct);Ho(23,2,-8,10,2,.12,13166055,.24);for(let n of[-27.6,-18,-12.8,14.8,27.5])for(let t of[10,17])if(!(Math.abs(n)<16&&t===10)){bt(n,.61,t,1.25,1.2,1.25,9132352,.23),ie(n,t,1.45,1.45);for(let e=-3;e<=3;e++)bt(n+.25*e,1.9+.66*Math.cos(e*.6),t+.32*Math.sin(e),.48,1.8,.46,[4678980,6849624,3692088][(e+3)%3],.2).rotation.z=-e*.34}for(let n of[-11,9]){bt(n,1.45,-20,5.7,2.9,.7,5780774),ie(n,-20,5.7,.7);for(let t=0;t<3;t++){bt(n,t*.87+.24,-19.55,5.7,.13,.68,ee);for(let e=0;e<16;e++)e%6!==0&&bt(n-2.4+e*.32,.62+t*.87,-19.5,.27,.56+.16*Math.sin(e+t),.4,[st,Me,sr,9661772][(e+t)%4])}}for(let n of[8,14])bt(n,.52,5,1.8,.96,1.7,Me,.19),bt(n,1,4.38,1.8,1.45,.46,Me,.19),ie(n,5,1.8,1.8);bt(0,1.35,14,7.7,2.65,.4,6702385);ie(0,14,7.7,.4);for(let n=-18;n<=18;n++)bt(n*.2,1.35,14.23,.11,2.64,.09,9857868);bt(0,.69,17,8.2,1.3,2.42,14997695,.11);var e2=add(Yt,"span","ODD.","mark");Un(e2,0,1.9,14.4);for(let n of[-1,1])bt(n*.38,1.33,17,.02,.05,2.32,12034188);for(let n=0;n<5;n++)bt(-25+n*.43,1.34,-18.5,.37,.25,.35,12416576,.12);bt(-23,1.35,11,1.16,.66,.81,13533501,.24);bt(-22.38,1.51,11,.69,.59,.59,15115105,.16);for(let n of[-1,1])bt(-22.38+n*.22,1.85,11,.17,.22,.2,14190916),bt(-22.38+n*.14,1.54,11.31,.12,.03,.02,ct);var n2=()=>{let n=new Date(Date.now()+252e5);return n.getUTCHours()*60+n.getUTCMinutes()},ld=[];for(let n=-27.5;n<30;n+=5){let t=Ho(n,.087,-15.5,4.6,.008,11,16768938,.19);t.geometry.applyMatrix4(new Ee().makeShear(0,0,0,0,.29,0)),ld.push(t);for(let e of[-2,0,2])Ho(n+e,.094,-15.5,.075,.008,11,5652012,.16).geometry.applyMatrix4(new Ee().makeShear(0,0,0,0,.29,0))}function cd(){let n=n2(),t=n<360||n>=1320?4:n<660?0:n<960?1:n<1110?2:3;ll.color.set([16770238,16774367,16759425,16762249,12176127][t]),ll.intensity=[1.87,1.95,2.1,1.33,1.03][t],Sn[rl?3422538:cl>16?15907988:12048860].color.set([14735817,11655135,15904633,4341842,1647678][t]),ld.forEach(e=>e.material.opacity=[.22,.15,.29,.025,0][t])}cd();setInterval(cd,6e4);var Yr=gt(he,-36,1.65,-21.05);for(let n=0;n<3;n++){let t=n*4.7;J(Yr,t,0,0,4.55,1,.4,st,.12),J(Yr,t,-.28,.22,4.48,.14,.06,Me);for(let e=-2;e<=2;e++)J(Yr,t+e*.81,.15,.23,.64,.41,.08,2504e3)}var bi=0,i2=Array.from({length:4},()=>Ho(-23,2,-18,.14,.18,.14,16777215,.55));function s2(n){bi+=n,Yr.position.x=-39+bi%42*3.8,Yr.visible=Yr.position.x<35,i2.forEach((t,e)=>{let i=(bi*.55+e/4)%1;t.position.set(-23+.17*Math.sin(i*7),1.57+i*1.38,-17.6),t.material.opacity=.64*(1-i)})}var hd=[-25.5,-19.5,-13.5].map(n=>({x:n,z:24.5,kind:"sleep"}));bt(-19.5,.05,24.5,19,.07,7.7,10201491);for(let{x:n,z:t}of hd)bt(n,.48,t,3.4,.8,5,7820096,.16),bt(n,.98,t,3.28,.43,4.9,16642520,.18),bt(n,1.15,t-2.4,3.5,1.9,.35,6965561,.1),bt(n,1.27,t-1.5,2.55,.32,1.05,st,.15),bt(n,1.24,t+.8,3.42,.25,3,6522493,.12),bt(n,1.39,t+1.8,3.43,.09,.25,st),ie(n,t,3.4,5);bt(19,.05,24.5,19,.07,8.4,Me);for(let n=-3;n<=3;n++)for(let t=0;t<3;t++)bt(19+n*1.85,.1,22+t*2,1.8,.04,1.95,[11826536,9656160,14001011][(n+t+3)%3]);for(let n of[11,27]){bt(n,1.29,22,1.7,2.48,1.2,ct,.14),ie(n,22,1.7,1.2);for(let t of[.78,1.85])bt(n,t,22.63,1,.9,.14,12953461,.4),bt(n,t,22.73,.56,.54,.13,ct,.22)}for(let n of[-30,30])for(let t of[-16,-6,16,25])$o(he,n,t),ie(n,t,1.6,1.5);for(let n of[-5,5])bt(n,.56,25,7,1.08,1.85,ee),bt(n,1.14,25,7.2,.16,2,st),ie(n,25,7.2,2);var ud=[["Nap room",-19.5,24.5],["Music lounge",19,24.5]];for(let[n,t,e]of ud)Un(add(Yt,"span",n,"zone"),t,.15,28.2);Kh.push(...ud);var je=null,In=null,hl=n=>Math.round(n/68),Ln=gt(he,0,0,0),V=(...n)=>J(Ln,...n),Mt=14918461,pe=12142661,di=3573386,tu=9940601,r2=5023929,eo=[...Yt.querySelectorAll(".zone,.mark")].map(n=>({node:n,x:parseFloat(n.style.left)*.68-34,y:1+(16-parseFloat(n.style.top)*.34)/.8,z:0})),Qo=[],Ei=[],be=Math.PI*2;function Jt(n,t,e,i=.3,s){let r=add(Yt,s?"button":"span",n,s?"gate":"zone");s&&(r.onclick=s),eo.push({node:r,x:t,z:e,y:i,zone:hl(t)})}function rn(n,t,e,i,s){let r=e.clone().sub(t);J(n,...t.clone().lerp(e,.5).toArray(),i,r.length(),i,s,0).quaternion.setFromUnitVectors(new H(0,1,0),r.normalize())}function Ge(n,t,e=3){V(n,e*.45,t,.57,e,.57,8409142),V(n,e,t,2.55,2.2,2.48,5339221,.4),V(n-.28,e+1,t,1.87,1.7,1.8,7575127,.3),ie(n,t,1.8,1.8)}function o2(n,t,e,i){V(n,.075,t,e+.8,.18,i+.8,st),V(n,.18,t,e,.13,i,r2),ie(n,t,e,i)}function lr(n,t,e,i,s=.55){Qo.push({kind:n,g:t,x:e,z:i,h:s})}for(let n of[-1,1]){let t=n*68;V(t,-.5,3,68,1,56,n<0?11452039:tu),V(t,.03,0,68,.09,5.4,15521453),V(t,.03,3,5.6,.1,54,15521453);for(let e=-31;e<33;e+=3)V(t+e,.09,0,2.85,.04,4.25,16113594);for(let e of n>0?[-20,-13,-7]:[-20,-13,-7,7,14,22])Ge(t+n*29,e,2.8+Math.cos(e));for(let e of n>0?[-16,-10]:[-16,-10,10,18,24])Ge(t-n*29,e);for(let e of[-24,-10,10,24])V(t+e,1.6,-2.8,.16,3.2,.16,ct),V(t+e,3.35,-2.8,.67,.86,.67,16768907,.17),V(t+e,3.86,-2.8,.89,.17,.89,ct)}Jt("\u2190 Fun Park",-30,1,4.8,()=>an(-1));Jt("Zoo \u2192",30,1,4.8,()=>an(1));Jt("Office \u2192",-38,1,4.8,()=>an(0));Jt("\u2190 Office",38,1,4.8,()=>an(0));var Gt=(...n)=>new H(...n),Xi=gt(he,-84,12,-5);for(let n of[-1,1])rn(Ln,Gt(-84+n*6,0,-7),Gt(-84,12,-6),.56,di),rn(Xi,Gt(0,0,-.6),Gt(n*5,-9,-.6),.24,Mt),J(Xi,n*5.85,-8.85,0,2.4,1.67,2.8,Me).rotation.z=n*.56,J(Xi,n*6.7,-7.25,0,.18,2.2,.19,ee),J(Xi,n*6.7+.67,-6.5,0,1.38,.83,.11,pe);J(Xi,0,-9.64,0,11,1.42,3,8864563);J(Xi,0,-9.24,1.51,11,.22,.12,Mt);for(let n=-2;n<=2;n++)J(Xi,n*2,-9.77,1.55,.64,.64,.12,ct,.22),lr("ship",gt(Xi,n*2,-8.91,.7),-84+n*2,1.5,.1);Ei.push(n=>Xi.rotation.z=.89*Math.sin(n*.89));ie(-84,-6,23,7);Jt("Pirate Ship",-84,2);for(let n of[-95,-90,-85,-80,-75,-70])Ge(n,-17,2.2);var ul=n=>Gt(-52+11*Math.cos(n),1.55+(1-Math.sin(n))*(2.1+1.4*Math.cos(n*3)),-8+6*Math.sin(n));for(let n=0;n<100;n++){let t=ul(n*be/100),e=ul((n+1)*be/100);rn(Ln,t,e,.45,pe),n%5===0&&(rn(Ln,Gt(t.x,0,t.z),t,.32,di),ie(t.x,t.z,.65,.65))}ie(-52,-8,22,11);V(-52,.04,-8,22,.08,11,8231527);for(let n=0;n<4;n++){let t=gt(he,0,0,0);J(t,0,.65,0,1.82,.96,1.88,n%2?Mt:pe),J(t,0,1.12,-.63,1.82,.67,.34,st),Ei.push(e=>{let i=1.6+e*.48-n*.265,s=ul(i);t.position.copy(s),t.lookAt(ul(i+.03))}),(n%2===0||n===3)&&lr("coaster",t,-51+n*2,1.5,1.27)}Jt("Roller coaster",-51,2);for(let n of[-58,-52,-46])Ge(n,-9,2),Ge(n+1.5,-6,1.6);for(let n=0;n<12;n++){let t=-28+n*5;for(let e of[-68,68]){V(t+e,.42,-21,4.97,.84,1,6916181);for(let i=-1;i<2;i++)V(t+e+i,.97,-21,.42,.42,.45,[st,pe,Mt][(n+i+3)%3])}}V(-83,.01,16,23,.16,19,14267273);o2(-83,16,18,13);for(let n of[-88,-83,-78])V(n,.27,16,.11,.04,12,15918778);for(let n=0;n<3;n++){let t=gt(he,0,0,0);for(let e of[-1,1])J(t,e*.91,0,0,.53,.05,.12,13102830);Ei.push(e=>t.position.set(-89+n*6,.32,16+4.8*Math.sin(e*.54+n))),lr("pool",t,-90+n*6,7.5,.08)}for(let n of[-92,-85,-78])V(n,1.62,25,.19,3.2,.19,st),V(n,3.19,25,4,.45,3.6,pe),V(n,3.56,25,2.6,.37,2.2,st),V(n,3.9,25,1.35,.34,1.2,pe),V(n+2,.36,25,1.7,.45,3.6,st),V(n+2,.9,23.61,1.7,.32,1.75,di).rotation.x=.74,V(n+2,.63,25.5,1.55,.12,2.3,di),ie(n+1,25,3,3);Jt("Swimming Pool",-84,23);V(-53,.17,15,20,.34,14,7572625);ie(-53,15,20,14);for(let n=0;n<10;n++)for(let t of[-1,1])V(-62+n*2,.51,15+t*7,1.98,.68,.65,n%2?pe:st);for(let n=0;n<5;n++){let t=gt(he,0,0,0),e=[pe,di,Mt,Me,ln][n];J(t,0,.24,0,3.48,.53,2.64,ct,.24),J(t,0,.66,0,3.12,.69,2.38,e,.28),J(t,0,1,-.8,1.73,.87,.38,st),J(t,0,1.16,.75,1,.18,.39,ct),Ei.push(i=>{let s=i*.48+n*be/5;t.position.set(-53+7*Math.cos(s),.37,15+4*Math.sin(s)+.45*Math.cos(s*4)),t.rotation.y=.48*Math.sin(s)}),lr("cars",t,-60+n*3,6,1)}Jt("Bumper Cars",-53,23);for(let n of[-65,-40,-62,-45])Ge(n,24);for(let n of[46,56,68,78,90]){Ge(n,-19,3.4),Ge(n+1.5,-16,2.4);for(let t of[-3,6])if(!(n===68&&t===6)){V(n,.71,t,5,1.2,1.14,9526072),V(n,1.45,t-.61,5,.92,.25,8474935),ie(n,t,5,1.2);for(let e of[-1.4,1.4])Qo.push({kind:"bench",x:n+e,z:t+2,bench:[n+e,t+.35]})}}for(let[n,t,e,i,s]of[[52,-11,18,11,12241032],[78,-11,17,10,13155718],[54,17,19,12,8693095],[84,17,21,12,7384496]]){ie(n,t,e,i);for(let r=-i/2;r<=i/2;r++){let a=e*Math.sqrt(1-(r/(i*.58))**2);V(n,.09,t+r,a,.17,1.1,s,0);for(let o of[-1,1])V(n+o*a/2,.27,t+r,1,.5+.24*Math.cos(r),1.2,r%3?7636823:11314315,.18)}for(let r of[-1,1])Ge(n+r*e*.42,t-4,3),$o(Ln,n+r*4,t+5)}for(let n=0;n<28;n++){let t=40+n*2;V(t,.065,8.8+.73*Math.sin(n*.5),2.3,.09,2.5,15125660),V(t,.065,25+.8*Math.sin(n*.5),2.3,.09,2.6,15125660)}for(let n of[43,63,74,96])for(let t of[11,23])Ge(n,t,2.35);for(let n=0;n<9;n++)V(84,.28,13+n,3,.32,.94,ee);for(let n of[82.5,85.5])V(n,1,17,.16,.15,9,st);function eu(n,t,e,i){ie(n,t,5,3),V(n,.62,t,5,1.25,2.8,ee);for(let s of[-2,2])V(n+s,2,t,.18,3,.18,st);for(let s=-3;s<=3;s++)V(n+s*.82,3.42,t,.83,.4,3.55,s%2?i:st).rotation.x=.18;for(let s=-2;s<=2;s++)V(n+s*.66,1.6,t,.52,.69,.48,s%2?Mt:st);Jt(e,n,t+1.6)}eu(54,14,"Pet caf\xE9",di);eu(-62,26,"Popcorn",pe);eu(-42,20,"Gelato",di);V(-51,.32,-.7,10,.62,1.65,ee);for(let n of[-1,1])V(-92+n*.74,.68,10,.11,1.3,.14,st);for(let n=0;n<16;n++)V(-91+n%5*3.8,.27,11+n*7%11,1.13,.04,.13,10410976);function ti(n,t,e,i,s){let r=gt(he,n,0,t),a=e==="giraffe",o=e==="cat",l=e==="dog",c=e==="elephant",h=a?3.5:c?2.6:1.35;r.scale.setScalar(s);let u=(...x)=>J(r,...x),f=[],p=e==="zebra",m=e==="rabbit";if(p)for(let x=-2;x<=2;x++)for(let y of[-1,1])u(x*.54,h,y*.78,.2,1.5,.06,ct).rotation.z=x*.1;u(0,h,0,2.9,1.62,1.54,i,.22);for(let x of[-1,1])for(let y of[-1,1]){let v=gt(r,x*.97,h,y*.48);f.push([v,x*y]),J(v,0,-h/2,0,c?.78:.42,h,c?.72:.42,i)}let _=a?h+4:h+1;if(a){u(1.04,h+2,0,.91,4,.93,i);for(let x=0;x<5;x++)u(1.04,h+.75*x,.48,.48,.39,.07,9520423);for(let x of[-1,0,1])u(x*.78,h,.8,.52,.68,.08,9851682)}u(1.32,_,0,1.73,1.54,1.68,i,.16),u(2.1,_-.32,.14,.8,.68,1.19,c?i:st);for(let x of[-1,1])u(1.69,_+.16,x*.851,.21,.24,.07,ct),u(1.02,_+(m?1.4:o?.99:l?.06:c?0:.89),x*.72,c?1.2:.55,c?1.65:m?1.9:l?1.36:.65,.46,l?5453867:i),a&&u(1.4,_+1,x*.4,.16,.65,.17,8799526);let g;c?g=u(2.4,_-1.12,0,.49,2.33,.65,i,.14):u(2.54,_-.18,0,.16,.23,.34,ct);let d=u(-1.69,h+.45,0,.32,1.72,.33,i);d.rotation.z=.65,Ei.push(x=>{let y=x*.21+n,v=Math.cos(y),N=Math.abs(v);if(r.position.x=n+Math.sin(y)*1.68,r.position.z=t+.7*Math.cos(y),r.position.y=.18+N*Math.abs(Math.sin(x*3))*(m?.22:.035),r.rotation.y=-Math.atan2(-.7*Math.sin(y),1.68*v),l){let R=x*.027,L=Math.cos(R);r.position.set(96*Math.sin(R),.14,1.07*Math.sin(6*R)),r.position.y=ws(r.position.x,r.position.z)+.06,r.rotation.y=L>0?0:Math.PI,N=Math.abs(L)}d.rotation.x=.62*Math.sin(x*3+n),g&&(g.rotation.z=.22*Math.sin(x*1.7));for(let[R,L]of f)R.rotation.z=L*N*.29*Math.sin(x*3+n)})}ti(49,-10,"giraffe",14984774,.65);ti(55,-10,"giraffe",16039012,.48);ti(76,-11,"elephant",8885395,.74);ti(82,-9,"zebra",st,.57);ti(0,0,"dog",12287046,.155);ti(55,19,"cat",15575632,.15);ti(59,17,"rabbit",st,.108);for(let n=0;n<7;n++){let t=gt(he,0,.18,0),e=n<3,i=e?15044227:st,s=e?1.4:.41;if(J(t,0,s*.46,0,.78,.4,.47,i),J(t,.28,s*.71,0,.14,s*.6,.16,i),J(t,.29,s,0,.34,.31,.34,i),J(t,.54,s,0,.25,.12,.21,e?ct:Mt),e)for(let r of[-1,1])J(t,r*.14,.29,0,.05,.58,.05,pe);Ei.push(r=>{t.position.x=(e?79:89)+1.6*Math.sin(r*.35+n),t.position.z=14+n%4*2+Math.cos(r*.35+n),t.rotation.y=r*.35+n})}ti(57,-13,"zebra",st,.41);ti(78,-8,"elephant",10398381,.39);ti(51,20,"rabbit",13152412,.14);ti(58,20,"cat",6840664,.16);ti(51,-8,"giraffe",16039522,.36);Jt("Giraffes",52,-5);Jt("Savanna",78,-5);Jt("Flamingo pond",84,23);function a2(n){return 2.12*Math.sin((n-41)*.116)+.64*Math.sin((n-51)*.218)}function Ss(n){return 45+a2(n)}function Ji(n){return Ss(n)-6.2}for(let n=0;n<544;n++){let t=-101.75+n*.5,e=Ss(t);V(t,.095,e,.51,.16,12.5,4751237),V(t,.187,e-.45,.52,.025,8.5,4224638),V(t,.21,e-6.34,.52,.44,.46,12424808),V(t,.095,e-7.65,.52,.17,2.28,14928545),V(t,.14,e+6.23,.52,.32,.4,14992792);for(let i of[-4.8,4.85])V(t,.206,e+i,.51,.02,.14,6789018);if(n%3===0){let i=n*7.21%10-5;V(t,.221,e+i,1.15,.025,.1,9615795).rotation.y=-.16*Math.cos(t*.116)}}for(let n=-101;n<130;n+=1.5)Math.abs(n-13.5)>3.2&&ie(n,Ji(n)+9,1.55,18);for(let n of[-76,-34,0,35,73,116]){let t=Ji(n);V(n,.18,(t+29)/2,2.4,.12,t-29,14599067),V(n,.37,t+1,4.3,.49,3.36,ee);for(let e of[-1.75,1.75])V(n+e,.93,t+2.35,.33,1.47,.33,ct),V(n+e,1.69,t+2.35,.38,.19,.38,st)}for(let n of[-94,-63,-43,-18,-6,6,22,44,63,86,97]){let t=Ji(n)-.48;V(n,1.55,t,.16,3,.16,ct),V(n,3.07,t,.64,.79,.64,16766871,.16),V(n,3.53,t,.9,.19,.9,ct),ie(n,t,.2,.2)}for(let n=0;n<5;n++){let t=gt(he,0,0,0);J(t,0,.51,0,7.4,.72,1.92,9519404),J(t,0,.9,0,7.55,.14,1.97,Mt);for(let e of[-1,1])J(t,e*4,.89,0,1.44,.45,1.6,ee).rotation.z=.41*e,J(t,e*2.4,1.84,-.66,.12,2,.12,st);J(t,0,2.99,-.68,5.75,.2,1.45,n?pe:di);for(let e of[-1,1])J(t,-5.3,.11,e*1.24,3,.06,.13,12900812).rotation.y=e*.24;Ei.push(e=>{let i=e*.076+1.15+n*Math.PI,s=n===4?116+11*Math.sin(i):(n-1.5)*48+20*Math.sin(i),r=Ss(s)+2.38*Math.cos(i);t.position.set(s,.17+.08*Math.cos(e*2),r),t.rotation.y=-Math.atan2((Ss(s+.1)-Ss(s-.1))*5*20*Math.cos(i)-2.38*Math.sin(i),20*Math.cos(i))});for(let e of[-1,1])lr("boat",gt(t,e*1.26,1,.52),[-76,-34,0,73,116][n]+e*1.5,Ji([-76,-34,0,73,116][n])-1.7,.21)}Jt("Chao Phraya",0,39);Jt("\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32",-10,46,.6);function l2(n,t,e){let i=e?19:19.35;if(V(n,.56,t,6.5,1.12,4.4,14010805),ie(n,t,6.5,4.4),e){V(n,9.6,t,3.28,18.4,3.2,4217961);for(let s=0;s<26;s++){let r=1+s*.68;for(let a=0;a<4;a++)for(let o=0;o<8;o++){let l=(o+8*a-s*1.56+64)%32,c=l<5+s%3||l>30,h=a*Math.PI/2,u=(o-3.5)*.56,f=c?1.64:2.18,p=c?s%3===0?11716813:4810617:[8232102,7573656,9547187,10598332][(o+Math.floor(s/6))%4],m=V(n+u*Math.cos(h)+f*Math.sin(h),r,t+f*Math.cos(h)-u*Math.sin(h),.548,.65,.38,p,0);m.rotation.y=h,c&&s%2===0&&V(m.position.x,r-.29,m.position.z,.69,.08,.68,st,0)}}V(n,18.68,t,4.52,.46,4.49,13226956),V(n-.78,19.35,t-.44,2.79,.93,2.92,7441302)}}l2(19,71,!0);Jt("King Power Mahanakhon",19,74,1.5);V(0,-.6,51,204,1.18,48,9611126);V(0,.02,32,204,.06,4,14863007);for(let n=-99;n<100;n+=5)Math.abs(n%17)>4&&Math.abs(n-13.5)>4&&Ge(n,57+Math.sin(n)*2,2+Math.cos(n)),Math.abs(n%12)>4&&Math.abs(Math.abs(n)-34)>5&&Ge(n,29,2);for(let n of[-90,-74,-55,-36,36,56,75,91])for(let t=-2;t<=2;t++){let e=3+Math.abs(Math.sin(n+t))*6,i=n+t*3.2;V(i,e/2,68,3,e,5,t%2?10713697:13416084);for(let s=1;s<e;s++)V(i,s,70.55,2.44,.44,.12,s%3?5335664:14728580)}for(let n=0;n<6;n++)V(-14+n*.28,1+n*1.22,65,20-n*1.4,1.22,8,5536130),V(-14+n*.28,1.57+n*1.22,65,21-n*1.4,.24,8.6,st);Jt("ICONSIAM",-14,71);for(let n of[-35,-33]){rn(Ln,Gt(n,.2,34),Gt(n,.2,56),.75,ee),rn(Ln,Gt(n,0,54),Gt(-34,15,54),.47,st);for(let t=0;t<8;t++)rn(Ln,Gt(-34,15-t*.5,54),Gt(n,.55,35+2*t),.092,Mt)}Jt("Rama VIII Bridge",-34,56);function Gh(n,t,e){let i=0;for(let s=0;s<17;s++){let r=(s<4?6.2-s*.48:4.6*Math.pow((17-s)/13,.8))*e,a=(s<4?.67:.84)*e,o=V(n,i+a/2,t,r,a,r,s%4===1?14722390:16773327);if(o.rotation.y=Math.PI/4,V(n,i+a,t,r*.84,.16*e,r*.84,s%3?16044954:9855554),s<12)for(let l of[-1,1])V(n+l*r*.28,i+a*.5,t+r*.42,.26*e,.44*e,.29*e,s%2?4691854:10765362);i+=a}V(n,i+1.25*e,t,.21*e,3*e,.21*e,Mt)}V(0,.28,68,22,.66,9,st);Gh(0,67,1.12);for(let n of[-1,1])Gh(n*5.7,68,.6),Gh(n*9,68,.38);Jt("Wat Arun \xB7 \u0E27\u0E31\u0E14\u0E2D\u0E23\u0E38\u0E13",0,73,1.8);V(136,-.55,25,68,1.1,100,11241584);V(136,.025,0,68,.06,7.6,4408909);for(let n=-3;n<=3;n++)V(136,.085,n,3.8,.05,.52,st);for(let n=103;n<170;n+=2){for(let t of[-1,1])V(n,.11,t*3.84,2,.21,.35,n%4===1?pe:st),V(n,.074,t*4.48,1.92,.09,.8,14404014);n%4===1&&V(n,.07,0,2,.04,.12,16761684)}function _l(n,t,e){V(n,t,e,.78,1,.77,15021856,.24);for(let i of[-1,1])V(n,t+i*.5,e,.43,.13,.4,Mt);V(n,t-.76,e,.11,.45,.11,Mt)}function wn(n,t,e,i,s,r,a,o,l){let c=document.createElement("canvas");c.width=Math.ceil(s*70),c.height=Math.ceil(r*70);let h=c.getContext("2d"),u=c.width,f=c.height;h.fillStyle=o,h.fillRect(0,0,u,f),h.strokeStyle=l,h.lineWidth=4,h.strokeRect(6,6,u-12,f-12),h.textAlign="center",h.textBaseline="middle",h.fillStyle=h.shadowColor=l,h.shadowBlur=5,a.forEach((_,g)=>{h.font="bold "+Math.min(f/a.length*.77,u*.75)+'px "Leelawadee UI","Microsoft JhengHei",sans-serif',h.fillText(_,u/2,f*(g+.54)/a.length,u*.92)});let p=new Eo(c);p.colorSpace=vn;let m=new Ie(new $s(s,r),new jn({map:p,side:Vn}));return m.position.set(t,e,i),m.rotation.x=-.38,n.add(m),m}var c2=[["\u0E19\u0E49\u0E33\u0E0A\u0E32","\u8336\u838A","\u8336\u8449\u884C","#096353","#faffbb"],["\u0E2B\u0E49\u0E32\u0E07\u0E17\u0E2D\u0E07","\u91D1\u884C","\u91D1\u9280\u6A13","#a41217","#ffe269"],["\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32","\u85E5\u623F","\u4E2D\u85E5\u884C","#15504f","#83ffe4"],["Wacoal","\u83EF\u6B4C\u723E\u5167\u8863\u5C08\u8CE3\u5E97","\u83EF\u6B4C\u723E","#9b254e","#fff1ee"],["\u0E15\u0E34\u0E48\u0E21\u0E0B\u0E33","\u9EDE\u5FC3","\u5927\u9152\u6A13","#b62316","#ffebb0"],["\u0E01\u0E4B\u0E27\u0E22\u0E08\u0E31\u0E4A\u0E1A","\u7CBF\u6C41","\u8001\u5B57\u865F","#163661","#ffe698"],["\u0E01\u0E32\u0E41\u0E1F","\u5496\u5561","\u5496\u5561\u5E97","#7b1717","#ffe994"]];for(let[n,[t,e,i,s,r]]of c2.entries()){let a=109+n*9,o=[10,14,11,12,14,10,13][n],l=[10373181,2517344,12024903,10768488][n%4];V(a,o/2,-17,8.94,o,8,[14600101,13142889,9809827,15191480][n%4]),ie(a,-16,9,10);for(let u=6.4;u<o-.6;u+=3.25){for(let f of[-2.7,0,2.7])if(V(a+f,u,-12.91,2.18,2.4,.22,4470838),V(a+f,u,-12.75,1.9,2,.1,n+f>3?16763508:4677736),V(a+f,u,-12.61,.11,2.2,.15,st),f&&n%2===0)for(let p of[-1,1])V(a+f+p*.95,u,-12.57,.43,2.22,.22,l);V(a,u-1.19,-12.48,9,.22,1.5,st);for(let f=-4;f<=4;f++)V(a+f,u-.7,-11.8,.08,.96,.1,ct);V(a,u-.24,-11.8,8.6,.09,.1,ct)}V(a,o,-17,9.05,.38,8.6,st);for(let u of[-3,-1,1,3]){V(a+u,2,-12.85,1.91,3.9,.43,u===1?ct:16757585),V(a+u,3.76,-11.4,2.04,.25,2.7,u===1||u===-3?l:st).rotation.x=.26;for(let f=0;f<3;f++)V(a+u,.65+f*.62,-12.52,1.89,.12,.3,ee)}for(let u of[-4,4])V(a+u,2,-10.32,.36,4,.41,st);wn(he,a,4.88,-10.2,8.45,1.93,[t+"  "+e],s,r);let c=a-3.16,h=8.8+n%3*.66;V(c,h,-10.56,1.65,6,.42,l),wn(he,c,h,-9.26,1.7,6,[...i],s,r);for(let u of[-3,3])_l(a+u,3,-9.7)}for(let n of[106,125,147,167])if(V(n,3.4,-6,.23,6.8,.25,ct),V(n,6.75,-5,.22,.17,2.3,ct),V(n,6.65,-4,.78,.2,.69,16767628),n<167)for(let t of[0,.3,.51])for(let e=0;e<8;e++){let i=s=>Gt(n+s*(n===125?22:20),6+t-.75*Math.sin(s*Math.PI),-6);rn(Ln,i(e/8),i((e+1)/8),.055,ct)}for(let[n,t]of[113,129,145,161].entries()){let e=-6.5;ie(t,e,3.8,1.6),V(t,.84,e,3.8,1.23,1.52,11054250);for(let i of[-1,1])V(t+i*1.37,.42,e+.73,.83,.83,.24,ct,.32),V(t+i*1.37,.42,e+.88,.46,.46,.08,st,.17),V(t+i*1.74,2,e,.09,2.8,.09,ct);V(t,3.26,e,4.23,.2,2,n%2?1476480:11612707),V(t,3.1,e+.85,3.25,.13,.12,16772521);for(let i=-2;i<=2;i++)V(t+i*.61,1.61,e,.53,.36,.74,st,.12),V(t+i*.61,1.84,e,.42,.18,.5,i%2?Mt:pe,.08);wn(he,t,1.02,e+.82,3.52,.9,[["\u0E02\u0E49\u0E32\u0E27\u0E21\u0E31\u0E19\u0E44\u0E01\u0E48","\u0E2B\u0E21\u0E39\u0E1B\u0E34\u0E49\u0E07","\u0E1C\u0E31\u0E14\u0E44\u0E17\u0E22","\u0E1A\u0E31\u0E27\u0E25\u0E2D\u0E22"][n]],"#8d1e20","#fff5b5")}for(let n of[115,157])for(let t of[12,19]){V(n,1,t,3,.25,2,12698555),V(n,.5,t,.22,1,.22,ct);for(let e of[-1,1])V(n+e*2,.44,t,.88,.84,.85,12922920),V(n+e*.7,1.23,t,.65,.24,.62,st,.1);ie(n,t,4.8,2)}for(let n of[108,122,150,164]){Ge(n,21,3),Ge(n,8,2);for(let t of[-1,1])V(n+t*3.4,2,14,.25,4,.25,ee);for(let t=-3;t<=3;t++)V(n+t,4,14,1,.4,4,t%2?st:pe);V(n,.7,15,7,1.4,2,ee),ie(n,14,7,4);for(let t=-3;t<=3;t++)V(n+t*.8,1.64,15,.67,.56,.71,[pe,Mt,tu][t+3>>1]||st,.2)}for(let n of[129,143])V(n,4,18,.94,8,1,pe),V(n,.6,18,1.8,1.2,1.8,st),ie(n,18,1.5,1.5);for(let n=0;n<3;n++){V(136,6+n*1.2,18,19-n*3,.51,4-n*.7,2253916),V(136,5.7+n*1.2,18,19-n*3,.18,4-n*.7,Mt);for(let t of[-1,1])V(136+t*(9-n*1.5),6.42+n*1.2,18,2,.55,4-n*.7,2253916).rotation.z=.44*t}wn(he,136,5.15,20,10,2,["\u0E40\u0E22\u0E32\u0E27\u0E23\u0E32\u0E0A  \u2022  \u8000\u83EF\u529B\u8DEF"],"#942320","#ffdb83");for(let n=108;n<=164;n+=4)rn(Ln,Gt(n,5.7+Math.cos(n*.21),24),Gt(n+4,5.7+Math.cos((n+4)*.21),24),.065,ct);for(let n=108;n<=164;n+=4)_l(n,5+Math.cos(n*.21),24);var Wr=new Map;function h2(n,t){let e=n+":"+t;if(Wr.has(e))return Wr.get(e);let i=(Math.imul(n,2654435761)^Math.imul(t+1,2246822519))>>>0;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i>.5*4294967296}let r=s(),a=s(),o=s()?-335:-283,l=[[150,1.65],[136,1.65],...r?[[68,0],[68,31.5]]:[[136,31.5]],[0,31.5],[-68,31.5],...a?[[-68,0],[-135.75,0],[-135.75,31.5]]:[],[-138,31.5],[-149,25.5],[-170,25.5],[-184,26.9],[o,26.9],[o-2.2,25.4],[o,23.75],[-184,23.75],[-170,25.5],[-149,25.5],[-138,31.5],...a?[]:[[-135.75,31.5],[-135.75,0],[-68,0],[-68,31.5]],[0,31.5],...r?[[136,31.5]]:[[68,31.5],[68,0],[127,0]],[136,-1.65],[162,-1.65],[164,0],[162,1.65],[150,1.65]],c=new ja,h=f=>Gt(f[0],0,f[1]),u=h(l[0]);for(let f=1;f<l.length-1;f++){let p=h(l[f-1]),m=h(l[f]),_=h(l[f+1]),g=Math.min(3.1,m.distanceTo(p)*.42,m.distanceTo(_)*.42),d=m.clone().lerp(p,g/m.distanceTo(p)),x=m.clone().lerp(_,g/m.distanceTo(_));c.add(new Or(u,d)),c.add(new kr(d,m,x)),u=x}return c.add(new Or(u,h(l.at(-1)))),c.getLength(),Wr.size>8&&Wr.delete(Wr.keys().next().value),Wr.set(e,c),c}function fd(n,t,e){let i=t/174+e/3,s=Math.floor(i),r=i-s,a=h2(s,e),o=a.getPoint(r),l=a.getPoint(Math.min(.99999999,r+42e-5)),c=Math.atan2(o.z-l.z,l.x-o.x),h=Math.cos(c)*2,u=-Math.sin(c)*2;o.x>-135&&o.x<99&&o.z>30&&(o.z+=1.24*Math.cos(c)*Math.min(1,(o.x+135)/6,(99-o.x)/6,(o.z-30)/1.5));let f=ws(o.x+h,o.z+u),p=ws(o.x-h,o.z-u);n.position.set(o.x,Math.max(ws(o.x,o.z),(f+p)*.5)+.055,o.z),n.rotation.set(0,c,Math.atan2(f-p,4),"YXZ")}var il=14477284,u2=1333165;for(let n=0;n<3;n++){let a=function(o,l,c,h,u,f){let p=new Ie(new xs(h,h,u,16),Sn[f]??=new li({color:f}));return p.rotation.x=Math.PI/2,p.position.set(o,l,c),t.add(p),p},t=gt(he,0,0,0),e=gt(t,0,0,0),i=[u2,1472088,12398904][n],s=(...o)=>J(t,...o),r=(o,l,c=.09,h=il)=>rn(t,Gt(...o),Gt(...l),c,h);for(let[o,l]of[[-1.65,-1.07],[-1.65,1.07],[2.47,0]]){a(o,.58,l,.59,.45,1645607),a(o,.58,l+.24,.35,.04,il),a(o,.58,l+.27,.19,.06,i);for(let c=0;c<7;c++){let h=.1+c*.48;s(o+.68*Math.cos(h),.58+.68*Math.sin(h),l,.36,.1,.62,i).rotation.z=h-Math.PI/2}}s(-.53,.67,0,4.19,.2,2.36,il),s(-1.56,1.11,0,2.24,.76,2.55,i,.15);for(let o of[-1,1]){for(let l=0;l<3;l++)s(-1.57,1.16+.13*l,o*1.29,2.1,.104,.07,[pe,st,Mt][l]);r([-2.6,.75,o*1.22],[-2.6,3.55,o*1.18]),r([1.96,1.65,o*.85],[1.38,3.5,o*1.12],.13),r([-2.58,1.67,o*1.22],[-.52,1.67,o*1.22]),r([-.52,1.67,o*1.22],[-.52,.7,o*1.22]),s(-2.62,1.19,o*1.06,.2,.38,.25,16728869)}s(-2.39,1.89,0,.42,1.17,2.28,12464429,.16),s(-1.64,1.48,0,1.6,.24,2.22,16039223),s(.48,1.12,0,1.01,.91,1.1,ct),s(.48,1.64,0,1.18,.21,1.23,11417904),s(1.77,1.58,0,.97,1.24,1.86,i,.22).rotation.z=.26,s(2.24,1.78,0,.26,.31,1.78,Mt);for(let o of[-1,1])s(2.34,1.75,o*.67,.23,.34,.38,16774591,.11);a(2.02,1.77,.97,.25,.08,16772500),r([2.47,.55,.25],[1.58,2.28,.25],.13),r([1.62,2.22,-.74],[1.62,2.22,.74],.12,ct);for(let o of[-1,1])r([1.68,2,o*.78],[1.94,2.55,o*1.18]);a(1.94,2.58,1.18,.17,.1,il);for(let o=-3;o<=3;o++){let l=3.95-.05*o*o;J(e,-.58,l,o*.37-.37,4.49,.18,.44,1587056,.08),s(1.68,l,o*.37-.37,.09,.2,.43,Mt)}for(let o=0;o<3;o++)J(e,-.58,3.42+o*.097,.93,4.56,.097,.1,[pe,st,Mt][o]);s(.84,4.21,-.12,1.12,.47,.55,16760878),wn(t,.84,4.22,.18,1.13,.47,["TAXI"],"#ffca32","#27190d"),Ei.push(o=>{fd(t,o,n),e.scale.z=on.some(l=>l.ride?.g?.parent===t&&l.owner?.action==="tuk")?.48:1,e.position.z=(t.rotation.y>1.57||t.rotation.y<-1.57?1:-1)*(1-e.scale.z)*1.65}),lr("tuk",gt(t,-1.48,1.59,.42),115+n*20,5,.04)}Jt("Tuk-tuk",136,4);var Oo=gt(he,0,0,0);{let n=gt(Oo,0,4,0),t=1476727,e=5356689,i=16769957,s=16741952,r=(f,p,m,_,g,d,x,y,v=.12)=>J(f,p,m,_,g,d,x,y,v);r(n,0,0,0,5,3.65,3.1,t,.48),r(n,.55,-1.15,0,3.94,1.65,2.92,i,.4),r(n,1.84,1.53,0,2.38,3.9,2.42,e,.38).rotation.z=.25,r(n,2.75,1.42,0,.77,3,2.12,i,.29).rotation.z=.25;let a=gt(n,2.35,3.43,0);r(a,0,.17,0,3.29,2.88,3.45,t,.43),r(a,1.81,-.05,0,2.55,1.57,3.17,e,.3),r(a,1.39,-1.05,0,3.2,.59,2.95,ct),r(a,1.28,-1.49,0,3.36,.62,3.04,i,.23);let o=[],l=[];for(let f of[-1,1]){r(a,.56,.58,1.71*f,1.17,1.22,.23,st,.11),r(a,.74,.57,1.85*f,.63,.83,.12,ct),r(a,.89,.79,1.93*f,.21,.23,.06,16777215),r(a,.4,1.29,1.69*f,1.41,.26,.39,e).rotation.z=-.14,r(a,2.7,.66,f,.44,.27,.4,ln),r(a,-.62,-.3,f*1.73,.61,.29,.12,16749925);for(let _=0;_<4;_++)r(a,.67+_*.67,-.91,f*1.47,.33,.43,.25,st,.05);let p=gt(n,-.7,-.47,f*1.39);o.push(p),r(p,0,-.49,0,1.87,2.5,1.08,t,.29),r(p,-.32,-2,0,1.1,1.97,.92,e),r(p,.23,-3.02,0,2.37,.86,1.21,t);for(let _=-1;_<=1;_++)r(p,1.48,-3.12,_*.4,.52,.44,.31,i);let m=gt(n,1.94,.14,f*1.45);l.push(m),r(m,.21,-.44,0,.62,1.34,.58,t),r(m,.82,-.84,0,1.21,.51,.6,e);for(let _=0;_<2;_++)r(m,1.46,-.8,.31*_-.15,.34,.33,.22,i);for(let _=0;_<3;_++)r(n,-1.72+_*.84,.81,f*1.56,.49,.59,.1,e)}for(let f=0;f<3;f++)r(a,-1.25+f*.77,1.57,0,.76,.79,.6,f===1?Mt:s).rotation.z=.78;let c=gt(n,-2,.16,0);for(let f=0;f<6;f++){let p=2.4-f*.37,m=-.46*f+.088*f*f;r(c,-f*.88,m,0,1.2,p,p,t),r(c,-f*.88,m+p*.5,0,.71,.71,.54,f%2?s:Mt).rotation.z=.78}r(n,-.71,1.85,0,3.24,.4,3.4,Mt),r(n,-.71,2.1,0,3.13,.36,3.21,9973319);for(let f of[-1,1])r(n,-.74,1.46,f*1.66,2.58,.97,.18,9973319),r(n,-.74,1.4,f*1.78,.56,.56,.15,Mt).rotation.z=.785,lr("dino",gt(n,-.69+f*.91,1.57,f*.42),136+f*2,0,0);Jt("Dino Express",136,0);let h=eo.at(-1),u=[];for(let f=0;f<3;f++){let p=gt(he,0,0,0),m=new jn({color:[16762419,16729723,5764863][f]});for(let _=0;_<24;_++){let g=r(p,0,0,0,.145,.44,.15,st,0);g.material=m,g.rotation.z=_*be/24}u.push(p)}Ei.push(f=>{fd(Oo,f*.54+23,4);let p=f*4.25,m=Math.sin(p);n.position.y=4+.13*Math.abs(m),a.rotation.z=.065*Math.sin(p*.5),c.rotation.y=.26*m,o.forEach((y,v)=>{let N=v?1:-1;y.rotation.z=N*.38*m,y.position.y=-.47+.46*Math.max(0,N*Math.cos(p)),l[v].rotation.z=-N*.27*m});let{x:_,y:g,z:d}=Oo.position;h.x=_,h.y=g-.73,h.z=d+1.1,window.positionRide?.(h);let x=on.filter(y=>y.kind==="dino"&&y.owner?.action==="dino");u.forEach((y,v)=>{if(y.visible=x.length>0,!y.visible)return;let N=(f/1.95+v/3)%1;x[v%x.length].ride.g.getWorldPosition(y.position),y.position.y+=3.4+Math.min(1,N*4)*2.85,y.position.x+=(v-1)*2.38*Math.min(1,N*4);let L=Math.max(0,(N-.25)/.75);y.scale.setScalar(1-L*L),y.children.forEach((B,S)=>{B.visible=L>0||S===0;let b=(S%2?2.55:1.65)*Math.sqrt(L);B.position.set(-Math.sin(B.rotation.z)*b,Math.cos(B.rotation.z)*b-1.55*L*L,0)})})})}function dd(n){let t=Yt.getBoundingClientRect(),e=new Po;return e.setFromCamera({x:2*(n.clientX-t.left)/t.width-1,y:1-2*(n.clientY-t.top)/t.height},re),e.intersectObject(Oo,!0).length>0}var ta=[-34,34,102],tr=(n,t)=>Math.max(0,1-(n/t)**2);function ws(n,t){if(n>=51&&n<=70&&Math.abs(t-106.5)<2.5&&window.twSite?.("ali"))return .59+4.3*tr(n-58,7);if(Math.abs(n-13.5)<3&&Math.abs(t-46.5)<13.5)return .14+1.95*tr(t-46.5,13.5);if(Math.abs(n-135)<3.2&&Math.abs(t-45)<12)return .14+1.95*tr(t-45,12);if(Math.abs(n+169.5)<5.5&&Math.abs(t-25.5)<2.7)return .17+.97*tr(n+169.5,5.5);for(let e of[-102,...ta])if(Math.abs(n-e)<5.5&&(Math.abs(t)<2.7||Math.abs(t-31.5)<2.7||Math.abs(t+25.5)<2.7))return .17+.97*tr(n-e,5.5);return .09}function Ts(n,t,e,i,s){let r=(o,l,c)=>e?Gt(n+c,l,t+o):Gt(n+o,l,t+c),a=o=>e?.14+1.95*tr(o,i):.17+.97*tr(o,i);for(let o=-i;o<i;o+=.5){let l=a(o+.25);V(...r(o+.25,l-.13,0).toArray(),e?5.6:.485,.24,e?.485:5.6,Math.round(o*2)%2?12683356:14131822,0);for(let c of[-1,1]){let h=c*2.62;for(let u of[.18,1])rn(Ln,r(o,a(o)+u,h),r(o+.5,a(o+.5)+u,h),u===1?.15:.23,s);Math.round((o+i)*2)%3===0&&(V(...r(o,a(o)+.57,h).toArray(),.18,1.22,.18,s),V(...r(o,a(o)+1.21,h).toArray(),.26,.16,.26,Mt))}}for(let o of[-1,1])for(let l of[-1,1]){let c=r(o*(i-1),a(i-1),l*2.65);V(c.x,c.y+1.1,c.z,.28,2.3,.28,s),V(c.x,c.y+2.34,c.z,.66,.86,.66,e?16737080:16767625,.14),V(c.x,c.y+2.83,c.z,.81,.16,.81,s),V(c.x,c.y+3,c.z,.24,.21,.24,Mt)}}for(let n of ta){V(n,.095,5,5.65,.16,59,4224638,0);for(let t of[-1,1])V(n+t*2.92,.16,5,.28,.35,59,14728847,0);for(let t=0;t<50;t++){let e=t*1.16-23,i=n+1.76*Math.sin(t*4.8);V(i,.189,e,.84,.016,.09,8632497,0),t%4===0&&Math.abs(e)>5&&e<27&&(V(i,.205,e,.74,.045,.63,7574618,.17),V(i,.29,e,.32,.13,.32,t%8?st:16755637,.06))}Ts(n,0,!1,5.5,n===102?Me:n>0?2712146:8930865),Ts(n,31.5,!1,5.5,7491898)}Ts(135,45,!0,12,10628134);V(136,.013,31.5,67,.065,5,15451793);V(136,.02,64,67,.08,22,10253145);for(let n=0;n<34;n++)V(103+n*2,.06,64,1.95,.05,22,n%2?12291429:12555372,0);for(let n of[109,118,126,144,152,161]){let t=[12071466,1665113,13732647][n%3];for(let e of[29,60]){ie(n,e,5.5,3),V(n,.72,e,5.4,1.44,2.6,ee);for(let i of[-1,1])V(n+i*2.42,2,e,.18,4,.18,ct);for(let i=-3;i<=3;i++){V(n+i*.82,3.56,e,.84,.25,3.38,i%2?t:st).rotation.x=.17,V(n+i*.82,3.1,e+1.62,.82,.49,.14,i%2?t:st);for(let s of[-1,1])V(n+i*.64,1.66,e+s*.46,.55,.51,.68,[16366147,14439734,8629334,st][(n+i+s)%4],.14)}_l(n-2,2.52,e+1.45),e===60&&wn(he,n,1,e+1.48,4.56,.98,[["\u0E42\u0E23\u0E15\u0E35","\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E2B\u0E21\u0E39\u0E2A\u0E30\u0E40\u0E15\u0E4A\u0E30","\u0E1B\u0E32\u0E17\u0E48\u0E2D\u0E07\u0E42\u0E01\u0E4B","\u0E02\u0E19\u0E21\u0E44\u0E17\u0E22","\u0E19\u0E49\u0E33\u0E25\u0E33\u0E44\u0E22"][[109,118,126,144,152,161].indexOf(n)]],"#752023","#ffe792")}}for(let n of[109,121,149,161]){Ge(n+4,72,2.5),Ge(n+3,55,2.4),V(n,1,68,4,.22,2,st),V(n,.52,68,.3,1,.3,ct),ie(n,68,4,2);for(let t of[-1,1])V(n+t*1.1,.43,69.6,1,.8,1,pe),Qo.push({kind:"bench",x:n+t*1.1,z:71,bench:[n+t*1.1,69.6]})}for(let n=0;n<12;n++){let t=105+n*5,e=i=>Gt(i,5.8+Math.cos(i*.31),66);rn(Ln,e(t),e(t+5),.063,ct),_l(t,e(t).y-.64,66)}for(let n=0;n<16;n++){let t=143+n*1.55,e=Ss(t)+Math.sin(n*2.7)*3.6;V(t,.28,e,1,.1,.84,4351827,.12);for(let i=0;i<5;i++)V(t+.29*Math.cos(i*be/5),.41,e+.28*Math.sin(i*be/5),.34,.26,.32,n%2?15762294:15974228,.1);V(t,.67,e,.15,.38,.15,16773289),V(t,.24,e+.91,.17,.025,.56,14986849)}for(let n of[111,121,149,159])for(let t of[-1,1]){let e=n+t*3;V(e,.7,35,4,.48,1.3,ee),V(e,1.26,34.46,4,.84,.17,9195831),ie(e,35,4,1.4)}for(let n of[127,143]){Ge(n,70,3);for(let t=0;t<5;t++)$o(Ln,n+1.2*t-2.4,72)}wn(he,135,3.6,62,9,2,["\u0E15\u0E25\u0E32\u0E14\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19","\u591C \u5E02"],"#77202a","#ffda8b");for(let n of[-1,1])V(135+n*4.5,2.4,62,.19,4.8,.19,pe);Jt("Night Market \u2193",135,27,.45,()=>an(4));Jt("\u2191 Chinatown",135,53,.5,()=>an(3));V(-136,-.52,25,68,1,100,13284249);V(-136,.025,0,68,.06,6,15654082);for(let n=0;n<9;n++){let t=n<5,e=t?-162+n*13:-158+(n-5)*15+(n<7?-1.5:1.5),i=t?-13:17,s=[Me,3302497,8673603,5061475,11826754,3626601,11890283,6637137,2565681][n],r=t?11.6:13,a=n===8?8:5.5+n%3*.55;ie(e,i,r,8),V(e,a/2,i,r,a,8,s);for(let o of[-1,1])V(e+o*r*.31,2.2,i+4,r*.31,3.9,.3,n===8?6705460:16767386),V(e+o*r*.31,.53,i+4.5,r*.29,.73,1,st),V(e+o*r*.31,1.72,i+4.56,1.05,1.44,.62,o===1?s:Mt),V(e+o*r*.31,2.93,i+4.57,.87,.91,.72,st,.2),V(e+o*r*.46,2.4,i+4.23,.26,4.8,.55,Mt);V(e,2,i+4.1,2.35,4,.28,ct),V(e,2,i+4.3,.12,4,.1,Mt);for(let o=-4;o<=4;o++)V(e+o*r/9,4.46,i+4.8,r/9,.22,1.83,o%2?s:st).rotation.x=.2;V(e,a,i,r+.38,.29,8.35,n===8?Mt:st);for(let o=-3;o<=3;o++)V(e+o*r/8,a+.2,i,r/8-.09,.19,6.9,n===8?5190437:s,0);for(let o of[-1,1]){for(let l=-1;l<=1;l++)V(e+o*(r*.5-.55),a+.38,i+l*1.85,.82,.54,1.82,sr,.14);V(e+o*1.36,2.17,i+4.33,.15,4.34,.15,st)}if(n===8)for(let o=-2;o<=2;o++)V(e+o*.85,a+.84,i,1,.66,1,Mt).rotation.y=.785;else{let o=["01  /  ATELIER","02  /  DENIM","03  /  SOLES","04  /  MASKS","05  /  OBJECTS","06  /  TECH","07  /  HAIR","08  /  COSTUME"][n],l=wn(he,e,a+.39,i,7.8,2.4,[o],"#29221d","#f4dcac");l.rotation.x=-Math.PI/2}Jt(window.shopNames[n],e,i+4.46,5.65,()=>window.club.storeView(n)),eo.at(-1).node.classList.add("boutique")}for(let n of[-159,-145,-127,-112])Ge(n,6),V(n,.54,9,5,.95,1.19,ee),ie(n,9,5,1.2),Qo.push({kind:"bench",x:n,z:10.5,bench:[n,9]});for(let n=-164;n<-106;n+=4)V(n,.082,0,2.7,.035,2.7,13676168).rotation.y=.785;V(-102,.04,2,5,.13,49,4685699);Ts(-102,0,!1,5.5,Me);Jt("Shopping \u2190",-98,0,4,()=>an(5));Jt("Fun Park \u2192",-106,0,4,()=>an(-1));V(-136,.02,45,68,.08,30,tu);for(let n=-165;n<-106;n+=6)Math.abs(n+135)>3&&Ge(n,35,2.6);ie(-136,39,20,1);V(-136,2.8,39,20,5.6,1,ee);V(-136,2.9,39.6,19,5,.3,st);for(let n=-6;n<=6;n++)V(-136+n*1.34,2.4+Math.sin(n),39.85,1.1,1.4,.13,[Me,Mt,di][(n+6)%3]).rotation.z=Math.sin(n)*.23;Jt("Appreciation Wall",-136,40,5.3,()=>window.club.wall());Jt("Wall \u2193",-136,26,.3,()=>$e(-136,-23,58));Jt("Event Room \u2197",-136,4,.32,()=>document.getElementById("room").click());var Jf=-169.5;function f2(){function i(a,o,l,c){V(a,.073,o,l,.08,c,15255965,0);for(let h of[-1,1])V(a,.121,o+h*(c/2-.19),l,.035,.21,12026196,0)}function s(a,o){V(a,1.26,o,.18,2.52,.18,ct),V(a,2.64,o,.64,.87,.64,16768390,.09),V(a,3.14,o,.89,.17,.89,Me),V(a,3.3,o,.28,.22,.28,Mt)}function r(a,o,l,c){V(a,.154,o,c,.064,l,4224638,0);for(let h of[-1,1])V(a+h*c/2,.18,o,.38,.27,l,14003579);for(let h=1;h<l;h+=2.4)V(a+Math.sin(h)*c*.24,.195,o-l/2+h,1.12,.018,.13,8830656,0)}for(let a of[-136,-68,0,68,136]){V(a,-.62,-33,68,1.18,22,8623723,0),i(a,-25.5,68,4.5);for(let o of[-1,1]){let l=a+o*15;V(l,.015,-35.6,26,.15,10,6651736);let c=a===0||a===136||a===-136&&o===1;if(c){V(l,.12,-35.6,23,.1,7,a===136?10967101:11517816);for(let h of[-1,1]){V(l+h*6,.36,-35,8,.5,2.9,4417613,.24);for(let u=-3;u<=3;u++)V(l+h*6+u,.69,-35+.5*Math.sin(u),.76,.38,.78,[16767382,16752261,st][(u+3)%3],.11)}for(let h=-2;h<=2;h++)V(l,.24,-35+h*1.65,2.45,.13,1.4,15390894)}else V(l,.12,-35.6,23,.1,7,4224638);for(let h=-3;h<=3;h++){let u=l+h*3.3;c||V(u,.19,-35+Math.sin(h+l)*1.8,1.8,.026,.16,9615795),h%2===0&&(Ge(u,-41,2.6+.64*Math.sin(u)),Ge(u,-30,2.35+.5*Math.cos(u))),!c&&h%3===0&&(V(u,.22,-34,1.2,.12,1,8431210,.12),V(u,.38,-34,.46,.26,.46,16759964))}for(let h of[-1,1])s(l+h*8,-28.2)}for(let o=-1;o<=1;o++)V(a+o*1.9,.14,-25.5,1.23,.07,1.23,12026196).rotation.y=.785}for(let a of[...ta,-102])r(a,-33,22,5.65),Ts(a,-25.5,!1,5.5,4743762);r(-102,49,58,5.6),Ts(-102,31.5,!1,5.5,Me),r(Jf,17,122,5.4),Ts(Jf,25.5,!1,5.5,3495003),V(136,.042,17.8,5.6,.08,26.4,6707022);for(let a of[133.3,138.7])V(a,.092,17.8,.15,.06,26.4,15780756);for(let a=7;a<30;a+=3)V(136,.096,a,.13,.04,1.46,15980446);for(let a of[-68,0,68,136])i(a,31.5,59,5.2);i(-130,31.5,47,5.2),i(-155.5,25.5,19,5.2);for(let a=0;a<=11;a++){let o=-149+a,l=25.5+6*a/11;V(o,.088,l,1.1,.09,5.7,15255965,0);for(let c of[-1,1])V(o,.15,l+c*2.65,1.18,.046,.19,12026196).rotation.y=-.499}for(let a of[-135.75])V(a,.073,13,3.6,.08,26,15255965),V(a,.08,28.5,3.6,.08,7,15255965);V(-135.75,.088,34,3.6,.1,6,15255965);for(let a of[-161,-153,-135,-124,-113,-91,-72,-49,-23,21,49,77,94,115,155])s(a,a<-145?28.5:34.25);for(let a of[-158,-120,-85,-58,52,86,119,151]){let o=a<-145?25.5:31.5;for(let l of[-1,1]){let c=V(a,.157,o+l*.54,1.67,.06,.25,9259312,0);c.rotation.y=-l*.68}}for(let a of[-161,-110])V(a,.12,36,3.4,.14,12,15255965);for(let a of[-329,-306,-285,-242,-202,-190,-177]){V(a,.083,21.5,3.3,.11,6,15255965);for(let o of[-1,1])V(a+o*1.7,.16,21.5,.17,.23,6,Mt)}for(let a of[-308,-222])V(a,.09,30,4,.12,7,15255965);Jt("\u2190 Playground",-162,25.5,2.6,()=>$e(-186,-12,57)),Jt("Riverwalk \u2192",-114,31.5,2.6,()=>$e(-80,-18,74)),Jt("\u2190 Shops",-92,31.5,2.6,()=>$e(-128,-14,72)),Jt("Shopping \u2192",-181,25.5,2.6,()=>an(5))}f2();var wi={ramen:["Magical Ramen Shop","ORDER RAMEN!",-35,91,5],fortune:["Lucky Shrine","DRAW YOUR FORTUNE",0,91,3],onsen:["Japanese Onsen","SOAK & RELAX",35,91,6],sushi:["Sushi Express","LET\u2019S EAT SUSHI!",-35,111,5],picnic:["Sakura Garden","RELAX UNDER THE SAKURA",0,111,6],taiko:["Taiko Festival","LET\u2019S PLAY TAIKO!",35,111,4],capsule:["Gachapon Station","TURN & SURPRISE!",-35,131,3],bullet:["Shinkansen Express","BOARD SHINKANSEN!",0,131,8],dohyo:["Sumo Championship","JOIN SUMO!",35,131,2]};{Ts(13.5,46.5,!0,13.5,11938336),Jt("Little Japan \u2193",13.5,34,1,()=>an(12)),Jt("Office \u2191",13.5,60,.6,()=>an(0)),V(13.5,.036,69,5.6,.12,18,14005900);for(let[n,[,,t,e]]of Object.entries(wi))n!=="bullet"&&ie(t,e-3,22,10)}var Rn=gt(he,0,0,0),Hi=[],Wh=[],ko=[],pd=[],Xh=!1,qh=!1,$f=0,md,fl=0;function d2(){if(Xh)return;Xh=!0;let n=gt(Rn,0,0,0),t=(...M)=>J(n,...M),e=12006696,i=2373200,s=8865582,r=16773070,a=7905892,o=12937280,l=new jn({color:16760423}),c=(M,E,O)=>{t(M,E,O,.76,1.12,.76,e,.22).material=l;for(let k of[-1,1])t(M,E+k*.55,O,.66,.12,.66,ct)},h=(M,E,O,k,j,$,ft="#882922")=>wn(n,M,E,O,k,j,[$],ft,"#fff2c4"),u=(M,E,O,k)=>rn(n,Gt(...M),Gt(...E),O,k);function f(M,E,O,k,j,$,ft,xt=24,Tt=j){let qt="jp"+[j,$,xt,Tt],ue=new Ie(Vo[qt]??=new xs(Tt,j,$,xt),Sn[ft]??=new li({color:ft}));return M.add(ue),ue.position.set(E,O,k),ue}let p=(...M)=>f(n,...M);t(0,-.6,109.5,116,1.18,69,9479800);for(let M of[-1,1]){t(M*60,-.25,109.5,4,.33,69,4226700),t(M*64,-.44,109.5,4,.85,69,5535574),t(M*17.5,.04,109,7,.12,68,14861973);for(let E=0;E<28;E++)t(60*M+Math.sin(E),.03,76+E*2.41,1.36,.06,.16,9948609)}for(let M of[78,98,118,138]){t(0,.07,M,110,.11,5.2,14139043);for(let E=-54;E<=54;E+=2)t(E,.135,M,1.93,.035,4.6,15191978,0);for(let E of[-50,-14,14,50])t(E,1.64,M-2,.15,3.2,.15,ct),c(E,3.47,M-2),t(E,4.09,M-2,1.02,.17,1.02,i)}function m(M,E,O=5){t(M,O*.46,E,.6,O,.6,s);for(let k=0;k<9;k++){let j=M+2.15*Math.cos(k*2.4),$=E+1.85*Math.sin(k*2.4),ft=O+Math.sin(k*4);u([M,O*.52,E],[j,ft,$],.24,s),t(j,ft,$,2.86,1.98,2.71,[16756671,15499931,16766933][k%3],.5),t(j,.21,$,.35,.046,.24,16760528)}t(M,O+1.74,E,3.83,2.1,3.6,16759242,.46)}for(let M of[-1,1]){for(let E of[86,106,126])m(48*M,E);for(let E of[85,106,129])m(13*M,E,4)}function _(M,E,O,k){for(let j=0;j<5;j++)t(M,E+j*.43,O,k-j*1.2,.5,7-j*1.28,j===0?s:i);for(let j of[-1,1])for(let $=0;$<3;$++)t(M+j*(k/2+$*.44-.7),E+.39+$*.19,O,1.2,.4,6.8,i)}function g(M,E,O,k){t(M,.28,E,21,.47,8,s),t(M,2.9,E-2.85,20,5.7,1,ee);for(let j=-4;j<=4;j++){t(M+j*2.15,3,E-2.2,1.9,4.4,.19,r).material=l;for(let $ of[2,3,4])t(M+j*2.15,$,E-2,2.1,.1,.18,s);t(M+j*2.15,5,E+3,2.08,1.7,.24,k)}for(let j of[-1,1])t(M+9.67*j,3,E+2,.55,6,.55,s),c(M+8.6*j,4,E+3.4);_(M,6,E,21),M!==0&&h(M,6.6,E+3.73,10,2,O,k===i?"#253450":"#9d2926")}for(let M=0;M<11;M++)p(-25,M*1.13+.51,68,10.8-M*.84,1.3,M>6?r:5601697,12,10-M*.84);for(let M=0;M<10;M++)t(-36+M*2.5,1.3,80,3,2+Math.sin(M),3,4549972,.6);function d(M,E,O,k){for(let j of[-1,1])t(M+j*O*.38,k/2,E,.68,k,.68,e),t(M+j*O*.38,.69,E,.92,1.35,.92,ct),c(M+j*O*.3,k-1.83,E);t(M,k-1,E,O,.45,.54,e),t(M,k,E,O+1,.59,.81,e),t(M,k+.4,E,O+1.7,.36,1,ct)}d(15,80,15,5.7),h(16,5.35,81.6,11.4,1.69,"Welcome to Japan"),t(23,5.65,80,.13,11.3,.13,ct);let x=gt(Rn,23,9.4,80);for(let M=0;M<21;M++){let E=M/21,O=gt(x,M*.25,0,0);J(O,0,0,0,.265,3.5,.05,16777215,0),Math.abs(M-10)<=4&&J(O,0,0,.04,.26,2.09*Math.sqrt(1-((M-10)/4.25)**2),.05,12320813,0),Hi.push(k=>{O.position.z=.43*E*Math.sin(7*E-k*3),O.position.y=.23*E*Math.cos(7*E-k*3)})}g(-35,86,"\u9B54\u6CD5\u3089\u30FC\u3081\u3093",e),g(-35,106,"\u56DE\u8EE2\u5BFF\u53F8",i),g(-35,126,"\u30AC\u30C1\u30E3\u30DD\u30F3",i);function y(M,E,O,k,j){f(M,E,O,k,j*.61,j*.77,r,18,j),f(M,E,O+j*.28,k,j,.14,e),f(M,E,O+j*.41,k,j*.91,.085,14653500);for(let $ of[-1,1])f(M,E+$*j*.36,O+j*.5,k,j*.24,.115,st),f(M,E+$*j*.36,O+j*.57,k,j*.12,.112,Mt);J(M,E,O+j*.72,k-j*.52,j*.6,j*.81,.14,ln).rotation.z=.35}y(n,-35,9.68,86,3.65);for(let M of[-1,1])u([-34+M*.6,11,86],[-31+M*.65,15,86],.2,ee);function v(M,E,O,k){for(let j=0;j<k;j++){let $=J(Rn,0,0,0,.53,.58,.51,r,.21);Hi.push(ft=>{let xt=(j/k+ft*.41)%1;$.position.set(M+Math.sin(j*4)*k*.28+Math.sin(ft+j)*.52,E+xt*3,O+Math.cos(j)),$.scale.setScalar(.12+Math.sin(xt*Math.PI)*.92)})}}v(-35,11.2,86,6),t(-35,1,92,20,1.9,1.6,ee);for(let M=-2;M<=2;M++)p(-35+M*3.6,.78,90,.76,1.56,e),y(n,-35+M*3.6,2.18,92,.51);t(-35,1,112,21,1.6,3,s),t(-35,1.85,112,21.4,.19,2.96,ct);let N=[16749394,14430794,16763968,16750198,ln,10014266,8365158];for(let M=0;M<14;M++){let E=gt(Rn,0,2.12,0);f(E,0,0,0,.79,.19,N[(M+3)%7]),J(E,0,.25,0,1,.38,.61,r,.16),J(E,0,.51,0,1.22,.23,.71,N[M%7]),Wh.push(E),Hi.push(O=>{let k=(O*.06+M/14)%1;E.position.x=-35+9.6*(1-4*Math.abs(k-.5)),E.position.z=112+(k>.5?-.81:.81)})}for(let M=0;M<4;M++)t(0,.19+M*.29,87,18-M,.45,10-M,10789015);g(0,85,"\u958B\u904B\u795E\u793E",e),d(0,90,16,4.6),_(0,8,84,11),h(0,7.6,89,8,2,"\u958B\u904B\u795E\u793E");for(let M of[-1,1])t(M*9,1.24,91,1.2,2.5,1.2,R()),c(M*9,2.83,91),t(M*9,3.6,91,2,.42,2,i);function R(){return 9012864}p(35,.06,89,8,.21,5749183,30);for(let M=0;M<23;M++){let E=M*be/23;t(35+9*Math.sin(E),.47,89+6*Math.cos(E),2.7,1.52+.6*Math.sin(5*E),2.2,9015442,.47)}t(35,.36,89,17,.36,11,7852747,.17),v(35,1.6,89,20);for(let M=0;M<5;M++)t(33+M,2,82,1.4,4.6,3,6842205),t(33+M,2.2,83.7,.96,4.2,.63,10152156);_(43,4,84,6),t(43,2,84,6,4,5,s),h(43,3,86.8,4,2,"\u3086 \u2668"),m(-7,105,7),m(6,105,6),p(0,.13,105,5.5,.31,4431290);for(let M=-6;M<=6;M++){let E=1.5-M*M*.033;t(M,E,105,.98,.3,3,ee);for(let O of[-1,1])t(M,E+.67,105+1.4*O,1.08,.23,.21,e)}for(let M=-2;M<=2;M++)t(M*3,.23,111,2.96,.13,5,M%2?r:15237746);for(let M of[-1,1])t(M*9,.6,111,3,.4,1,ee),t(M*9,1,110.5,3,1,.22,s);t(35,.47,109,22,.93,10,s),_(35,6,104,22);for(let M of[-1,1])t(35+M*10,3,104,.6,6,.6,e);for(let M=-5;M<=5;M++)c(35+M*1.82,4.93,106);h(35,7,108,11,2,"\u592A\u9F13\u796D\u308A");for(let M=0;M<4;M++){let E=gt(Rn,35+(M-1.5)*4,2.2,111);pd.push(E),f(E,0,0,0,1.44,1.97,e),f(E,0,1,0,1.49,.18,r);for(let O=0;O<12;O++)J(E,1.39*Math.cos(O*be/12),1.1,1.39*Math.sin(O*be/12),.14,.13,.14,ct)}p(35,.27,129,9,.58,s,40),p(35,.61,129,8,.17,st,40),p(35,.74,129,7.53,.15,14791793,40);for(let M of[-1,1]){for(let E=0;E<3;E++)t(35+M*(9+E),1+E*.55,129,1,1+E,11,i);h(35+M*9,4,126,2,5,"\u52DD","#9b2924")}for(let M=0;M<5;M++){let E=-43+M*4;t(E,2,129,3.6,4,2,N[M]),t(E,2.8,130,3.2,2,.16,i);for(let O=-1;O<=1;O++)p(E+O,2.6+.52*Math.cos(O+M),130.1,.47,.83,N[(O+M+4)%7],8);t(E,1.18,130.21,1.45,.38,.47,r),t(E,.46,130,1.88,.51,.25,ct)}h(0,5,129,16,2.5,"\u65B0\u5E79\u7DDA \u2022 EXPRESS","#20355b");for(let M of[-1,1])t(M*7,2.5,129,.35,5,.36,i);t(0,.35,133,25,.61,7,10331306);let L=new Vi([[0,136],[39,136],[50,134],[54,126],[54,89],[51,81],[42,79],[0,79],[-42,79],[-51,81],[-54,89],[-54,126],[-50,134],[-39,136]].map(([M,E])=>Gt(M,0,E)),!0);for(let M=0;M<240;M++){let E=L.getPointAt(M/240),O=L.getPointAt((M+1)/240),k=O.clone().sub(E).normalize(),j=E.z<83?4.8:Math.max(.47,4.8-Math.max(0,E.z-83)*.14);t(E.x,j,E.z,1.61,.31,3.52,ct,0).rotation.y=Math.atan2(-k.z,k.x),M%5===0&&j>1&&Math.abs(E.x-13.5)>3&&t(E.x,j/2,E.z,.58,j,.76,i);for(let $ of[-1,1])t(E.x+$*k.z,j+.2,E.z-$*k.x,1.61,.14,.14,11712955,0).rotation.y=Math.atan2(-k.z,k.x)}for(let M=0;M<4;M++){let E=gt(Rn,0,0,0);ko.push(E),J(E,0,.73,0,6.48,1.19,3.24,16055292,.34),J(E,0,.61,1.62,6.42,.3,.07,1857431),J(E,0,1.82,-1.36,6.4,1.84,.4,13888500);for(let O of[-1,1])J(E,O*1.55,1.9,-1.16,2.5,1.25,.08,i).material=l;if(!M)for(let O=0;O<6;O++)J(E,3.5+O*.57,1.21-O*.122,0,.87,2.1-O*.28,3.2-.32*O,O===1?i:16252927,.24)}md=M=>ko.forEach((E,O)=>{let k=(1+M+(1.5-O)*6.68/L.getLength())%1,j=L.getPointAt(k),$=L.getTangentAt(k);E.position.set(j.x,Math.max(.47,4.8-Math.max(0,j.z-83)*.14)+.28,j.z),E.rotation.y=Math.atan2(-$.z,$.x)});let B=ko.slice(0,3).map(M=>{let E=M.clone();Rn.add(E),J(E,0,1.43,0,6.42,.21,3.21,2521750);for(let O=-2;O<=2;O++)J(E,O*1.17,1.55,0,.84,.12,1.95,2705250);return E}),S=new Vi([[0,140],[41,140],[53,138],[58,127],[58,88],[54,77],[42,75],[0,75],[-42,75],[-54,77],[-58,88],[-58,127],[-53,138],[-41,140]].map(([M,E])=>Gt(M,0,E)),!0),b=M=>Math.max(.47,4.8-Math.max(0,M-83)*.14),I=S.getLength();for(let M=0;M<216;M++){let E=S.getPointAt(M/216),O=S.getTangentAt(M/216),k=b(E.z);t(E.x,k,E.z,I/216+.12,.29,3.15,3687510,0).rotation.y=Math.atan2(-O.z,O.x);for(let j of[-1,1])t(E.x+j*O.z,k+.18,E.z-j*O.x,I/216+.12,.11,.11,12110024,0).rotation.y=Math.atan2(-O.z,O.x);M%6===0&&k>1&&Math.abs(E.x-13.5)>3&&t(E.x,k/2,E.z,.52,k,.7,i)}Hi.push(()=>B.forEach((M,E)=>{let O=(1-Qe()%46e3/46e3+E*6.68/I)%1,k=S.getPointAt(O),j=S.getTangentAt(O);M.position.set(k.x,b(k.z)+.28,k.z),M.rotation.y=Math.atan2(j.z,-j.x)}));for(let M of[-1,1]){let E=M*7.8;p(E,.17,107.5,3.25,.34,3771029,24);for(let O=0;O<9;O++)t(E+3.17*Math.sin(O*be/9),.37,107.5+3.1*Math.cos(O*be/9),1.24,.51,1.25,8886151,.22);for(let O=0;O<3;O++){let k=gt(Rn,0,0,0);J(k,0,0,0,1.06,.24,.48,r,.1),J(k,.18,.12,0,.43,.13,.41,O===2?Mt:e),J(k,-.61,0,0,.36,.14,.63,e,.06);let j=J(Rn,0,0,0,.18,.14,.18,Mt);Hi.push($=>{let ft=(Qe()-Math.max(0,...(He.picnic.room?.seats||[]).map(qt=>qt.feed||0)))/1e3,xt=$*.8+O*2.1,Tt=ft<5?1.9-1.3*Math.sin(ft*Math.PI/5):1.9;k.position.set(E+Math.sin(xt)*Tt,.48,107.5+Math.cos(xt)*Tt),k.rotation.y=xt,j.visible=ft<4,j.position.set(E+O*.42-.45,.64+Math.max(0,2-ft*3),107.4)})}t(M*5,.47,111,2.3,.62,1.57,ee);for(let O=-1;O<=1;O++)p(M*5+O*.62,.92,111,.3,.37,[8558436,r,15238040][O+1])}let q=[];for(let M=0;M<100;M++)q.push(J(Rn,0,0,0,.32,.14,.22,M%2?16746421:16769007));Hi.push(M=>{let E=Qe()<fl;q.forEach((O,k)=>{if(O.visible=k<(E?Kr==="Low"?40:100:14),!O.visible)return;let j=(k*.341+M*.24)%1;O.position.set(-12+(k*7.24+j*(E?16:5))%24,9*(1-j),104+k%10),O.rotation.z=7*j+k}),l.color.setHex(qh?16757051:16768926)});for(let[M,E]of[[-35,86],[-35,106],[-35,126],[0,85],[35,104]]){for(let O=-4;O<=4;O++)if(Math.abs(O)>2){let k=M+O*2.09;t(k,4.42,E+3.9,.84,1.59,.85,e,.28),t(k,4.42,E+4.36,.19,1.1,.07,r);for(let j of[-1,1])t(k,4.42+j*.77,E+3.9,.72,.15,.74,ct)}for(let O=-9;O<=9;O++)t(M+O,6.26,E+3.25,.16,.23,.6,5398907)}t(-35,8.72,106,7.2,1.85,3.4,r,.65),t(-35,9.93,106,8.7,.92,3.9,15558216,.38);for(let M=-3;M<=3;M++)t(-35+M,10.43,106,.25,.08,3.89,16759946).rotation.y=.21;t(-35,9.45,106,1.51,2.3,4.03,1980722);for(let M=-1;M<=1;M++)p(-35+3*M,8.94,126,1.52,1.7,N[M+2],12,1.65),p(-35+3*M,10.13,126,1.64,1,r,12,.92),p(-35+3*M,9.69,126,1.72,.2,i);for(let M of[-1,1]){t(35+M*6,3.5,123,.16,7,.16,s),t(35+M*6,6,123,3.32,2.2,.12,r),p(35+M*6,6,123.12,.77,.18,e).rotation.x=Math.PI/2;for(let E=0;E<5;E++)t(35+M*10,2.15,125+E*2,1.1,.3,1.35,E%2?e:r);for(let E=0;E<3;E++){let O=35+M*(4+E*1.1);t(O,1.26,83,.81,2.5+Math.sin(E*5),.88,ln)}for(let E of[93,113,133])for(let O of[13,22,48]){t(O*M,.44,E,2,.8,1.61,5604949,.3);for(let k=-1;k<=1;k++)t(O*M+k*.61,1,E+.3*Math.sin(k),.58,.52,.61,k?16759980:r,.18)}}for(let M=0;M<4;M++){let E=new Ie(Vo.jpRipple??=new Br(1,.046,4,24),Sn[r]);Rn.add(E),E.rotation.x=Math.PI/2,E.position.set(30+M*3,.61,87+M%2*4),Hi.push(O=>E.scale.setScalar(.45+1.28*((O*.46+M*.34)%1)))}for(let M of[30,40]){let E=gt(Rn,M,8,110);for(let O=0;O<18;O++){let k=O*be/18;J(E,Math.sin(k)*3,Math.cos(k)*3,0,.2,.62,.22,[Mt,r,16736377][O%3]).rotation.z=-k}Hi.push(O=>{let k=He.taiko.room?.seats.find(j=>j.beats>=8)?.until;E.visible=!!k&&Qe()<k,E.visible&&(E.scale.setScalar(Ye?1:.14+(O+M*.015)%1),E.rotation.z=O*.3)})}Ko(n)}Ko(Ln);function cr(){for(let n of eo)window.positionRide?.(n)||Un(n.node,n.x,n.y,n.z)}function an(n){if(window.changeZone?.(n),n===12)return ze<.95?$e(0,-64,33,!0):$e(0,-62,Math.max(104,ze*51),!0);if(n>=6)return $e(...{6:[-136,-32,68],7:[-307,7,78],8:[-222,-29,98],9:[-242,7,78],10:[-308,-28,68],11:[-190,5,65]}[n]);if(n===5)return $e(-136,-3.8,Math.max(83,ze*33),!document.body.classList.contains("mobileWorld"));if(n===4)return $e(135,-30,68);$e(n===3?136:n===2?0:n*68,n===2?-30:-1,n===2?86:68)}function gd(){for(let n of Ei)n(window.parkTime?.()??bi);for(let n of on)if(n.ride?.g){let t=n.ride.g.getWorldPosition(new H);n.x=t.x,n.z=t.z,n.height=t.y+n.ride.h}window.drawLanding?.()}cr();var xn=[],Rs=(n,t)=>n+","+t,Is=new Map,vs=n=>n[Math.floor(Math.random()*n.length)],mn=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);for(let n=-168;n<=168;n+=1.5)for(let t=-25.5;t<=(Math.abs(n)<=55.5?141:72);t+=1.5){let i=Math.abs(n-13.5)<=1.5&&t>=33&&t<=60||t>=58.5&&t<76.5&&Math.abs(n-13.5)<=1.5||t>=76.5&&Math.abs(n)<=55.5;if(n<-101&&t>42||Math.abs(n+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let s=Math.abs(n-135)<=1.5&&t>=33&&t<=57;if(n>101&&Math.abs(t)<3.5&&Math.abs(n-136)>2&&n>107||n>=-101&&t>Ji(n)-1&&!i&&!s&&!(n>=106&&t>=Math.max(55.5,Ss(n)+7.5))||t<76.5&&[...ta,-102].some(a=>Math.abs(n-a)<3.7)&&Math.abs(t)>1.5&&Math.abs(t-31.5)>1.5&&Math.abs(t+25.5)>1.5||ad.some(([a,o,l,c])=>Math.abs(n-a)<l+.87&&Math.abs(t-o)<c+.87))continue;let r={x:n,z:t};xn.push(r),Is.set(Rs(n,t),r)}for(let n=-340.5;n<-168;n+=1.5)for(let t of[22.5,24,25.5,27]){if(Math.abs(n+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let e={x:n,z:t};xn.push(e),Is.set(Rs(n,t),e)}for(let[n,t]of[[-328.5,19.5],[-306,19.5],[-285,19.5],[-241.5,19.5],[-202.5,19.5],[-190.5,19.5],[-177,19.5],[-307.5,31.5],[-222,31.5]])for(let e=-1;e<=1;e++)for(let i=t;i<22.5||i>27;i+=i<22.5?1.5:-1.5){let s={x:n+e*1.5,z:i};xn.push(s),Is.set(Rs(s.x,i),s)}for(let n=-25.5;n<22.5;n+=1.5){let t={x:-210,z:n};xn.push(t),Is.set(Rs(t.x,t.z),t)}for(let n=-208.5;n<=-174;n+=1.5){let t={x:n,z:-3};xn.push(t),Is.set(Rs(t.x,t.z),t)}for(let n of xn)n.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([t,e])=>Is.get(Rs(n.x+t,n.z+e))).filter(Boolean);function p2(n){return n.x===13.5&&n.z>=33&&n.z<105||(n.z===126||n.z===94.5||Math.abs(Math.abs(n.x)-35)<1&&n.z>94)&&Math.abs(n.x)<56}function nu(n,t){if(!t||n===t)return[];let e=new Map([[n,null]]),i=new Map([[n,0]]),s=[{c:n,f:0}],r=new Set,a=t.x>n.x;for(;s.length;){let l=0;for(let h=1;h<s.length;h++)s[h].f<s[l].f&&(l=h);let c=s[l].c;if(s[l]=s.at(-1),s.pop(),c===t)break;if(!r.has(c)){r.add(c);for(let h of c.links){if(r.has(h)||h.owner||h.station?.owner&&h!==t)continue;let u=Math.abs(h.x)>32,f=Math.abs(h.z)<=1.5,p=h.z>28&&(Math.abs(h.z-Ji(h.x)+1.6)<1.4||[51,62,84,93].some(g=>Math.abs(h.x-g)<1.1&&h.z>=0)),m=p2(h)||Math.abs(h.x+135.75)<1&&h.z>0||Math.abs(h.z-31.5)<=1.5||Math.abs(h.z+25.5)<=1.5||h.x<-145&&Math.abs(h.z-25.5)<=1.5||f||p||u&&Math.abs(Math.abs(h.x)-68)<2,_=i.get(c)+(m?1:u?1.7:1.24);f&&h.x!==c.x&&h.z!==(a?1.5:-1.5)&&(_+=.22),e.get(c)&&e.get(c).x!==h.x&&e.get(c).z!==h.z&&(_+=.41),h.station&&h!==t&&(_+=2),!(_>=(i.get(h)??1/0))&&(i.set(h,_),e.set(h,c),s.push({c:h,f:_+(Math.abs(h.x-t.x)+Math.abs(h.z-t.z))/1.5}))}}}let o=[];if(e.has(t))for(let l=t;l!==n;l=e.get(l))o.unshift(l);return o}var m2=Kh.map(([n,t,e])=>({title:n,cells:xn.filter(i=>mn(i,{x:t,z:e})<6)})),on=[];function jr(n,t,e,i,s,r=.65,a=0){let o=xn.filter(c=>!c.station).sort((c,h)=>mn(c,{x:i,z:s})-mn(h,{x:i,z:s}))[0];if(!o||mn(o,{x:i,z:s})>2)return;let l={x:n,z:t,kind:e,gate:o,height:r,angle:a};o.station=l,on.push(l)}for(let n of hd)jr(n.x,n.z+1,"sleep",n.x+3,n.z,1.54);for(let[n,t]of[[15,22.5],[21,22.5],[18,25.5],[24,25.5]])jr(n,t,n===21||n===24?"sing":"dance",n,t,.13);for(let[n,t,e]of Qh){if(n==="sofa")for(let i of[-2,0,2])jr(t+i,e+.54,"sit",t+i,e+1.8,.74);if(n==="table")for(let i of[-2,0,2])for(let s of[-1,1])jr(t+i,e+s*1.9,"sit",t+i,e+s*3.65,.61,s>0?Math.PI:0);if(n==="desk")for(let i of[-1,1]){let s=t+i;bt(s,.36,e+1.55,.96,.7,.92,sr,.12),jr(s,e+1.55,"sit",s,e+2.7,.53,Math.PI)}}for(let n of[-7.5,-4.5,-1.5,1.5,4.5,7.5])bt(n,.4,26.8,1,.8,.9,sr),jr(n,26.8,"sit",n,27,.57,Math.PI);for(let n of Qo){let t=xn.filter(i=>!i.station&&hl(i.x)===hl(n.x)).sort((i,s)=>mn(i,n)-mn(s,n))[0],e={kind:n.kind,ride:n,gate:t,x:n.bench?.[0]??n.x,z:n.bench?.[1]??n.z,height:1,angle:0};on.push(e),t.station=e}gd();function iu(n,t){n.seat=t,t.owner=n}function Yi(n){n.boarded=!1,n.seat&&(n.seat.owner=null,n.seat=null)}function yl(n){n.manual&&!je&&ji(n.name+" \xB7 Arrived"),n.action=n.seat?.kind||(n.cell.x>11&&n.cell.x<27&&n.cell.z>=21&&n.cell.z<28?vs(["dance","sing"]):"idle"),n.wait=n.manual?300:(n.action==="sit"?90:30)+Math.random()*65,n.manual=null,n.angle=n.seat?.angle??Math.random()-.5,n.goal=null}var g2=()=>Ne.filter(n=>n.next||n.path.length).length;function x2(n){if(g2()>=7){n.wait=2+Math.random()*6;return}let t=on.filter(o=>!o.ride?.g&&!o.owner&&!o.gate.owner),e=t.filter(o=>o.kind!=="sit"),i=vs(Math.random()<.6&&e.length?e:t),s=Math.random()<.53,r=vs([0,1,2,3,5,4,6]),a=s?vs(xn.filter(o=>xd(o,r))):i?i.gate:vs(vs(m2).cells);if(a){if(n.path=nu(n.cell,a),!n.path.length){n.wait=2+Math.random()*7;return}i&&!s&&iu(n,i),n.goal=a}}function Go(n,t){let e=n.root.position,i=n.phase+bi*(n.i%3*.34+2.9),s=n.seat,r=n.action,a=r==="pool",o=r==="sleep",l=r==="dance",c=r==="sing",h=r==="sit"||r!=="idle"&&!!s?.ride;(r==="tuk"||r==="dino")&&s?.ride?.g&&(n.angle=Math.PI/2+(r==="dino"?Oo:s.ride.g.parent).rotation.y);let u=n.body,f=s?.ride?1:Math.min(1,t*4),p=n.next?(u.userData.shoe===19?.19:.49)*Math.sin(n.phase):0;r==="idle"&&!n.leaving&&(e.y=ws(e.x,e.z)),s&&r!=="idle"&&!n.next&&!n.path.length&&e.lerp(new H(s.x,s.height,s.z),f),u.rotation.x+=((a?1.24*Math.cos(bi*.54+n.i):o?-Math.PI/2:0)-u.rotation.x)*f,u.rotation.y+=Math.atan2(Math.sin(n.angle-u.rotation.y),Math.cos(n.angle-u.rotation.y))*f,u.rotation.z=l?.24*Math.sin(i):c?.08*Math.sin(i):0,n.poseY=u.position.y=l?.32*Math.abs(Math.sin(i)):o?.025*Math.sin(i):Math.abs(p)*.12;for(let _=0;_<2;_++){let g=_?1:-1;n.legs[_].rotation.x=a?.28*g*Math.sin(i*3):h?-1.46:l?.48*Math.sin(i)*g:p*g,n.arms[_].rotation.x=a?i*2+_*Math.PI:c&&_?-1.96:h?-.54+.14*Math.sin(i):l?-.72:-p*g,n.arms[_].rotation.z=l?g*(1.44+.97*Math.sin(i+g)):0}n.wave>performance.now()&&(n.arms[1].rotation.z=2.3+.42*Math.sin(performance.now()/90));let m=o?"Z\u1DBB \u1DBB":c?"\u266B":l?"\u266A":"";n.icon.textContent!==m&&(n.icon.textContent=m),m&&Un(n.icon,e.x+1.15,e.y+(o?1:1.96)+.22*Math.sin(i),e.z)}function _2(n,t){let e=n.root.position;if(je===n){n.seat?.ride&&Go(n,t);return}if(n.wait-=t,n.leaving)n.seat?.ride&&e.set(n.cell.x,.09,n.cell.z),e.lerp(new H(n.cell.x,.09,n.cell.z),Math.min(1,t*4)),mn(e,n.cell)<.05&&(n.leaving=!1,Yi(n),n.wait=n.manual?0:4+Math.random()*14);else if(n.wait<=0)if(n.action!=="idle")n.action="idle",n.leaving=!0;else{if(!n.next&&!n.path.length&&(n.manual?Ed(n):x2(n)),!n.next&&n.path.length){let i=n.path.shift();i.owner||i.station?.owner&&i.station.owner!==n?(n.path=nu(n.cell,n.goal),n.path.length||(Yi(n),n.wait=n.manual?1:4+Math.random()*10)):(n.next=i,i.owner=n)}if(n.next){let i=n.next,s=mn(i,e),r=Math.min(1,t*(n.manual?6.5:n.speed)/Math.max(s,.001));n.angle=Math.atan2(i.x-e.x,i.z-e.z),e.x+=(i.x-e.x)*r,e.z+=(i.z-e.z)*r,n.phase+=t*n.speed*4,r===1&&(n.cell.owner=null,n.cell=i,n.next=null,n.path.length||(n.manual&&!n.goal?n.wait=0:yl(n)))}}Go(n,t)}var Es=window.hubData.profiles.length?window.hubData.profiles:Array.from({length:54},(n,t)=>({name:"",look:t})),er=on.filter((n,t)=>n.ride?n.kind==="bench"?t%3===0:!1:n.kind==="sit"?t%3===0:t%2===0);function xd(n,t){return n.station||n.owner||ta.some(e=>Math.abs(n.x-e)<5)||Math.abs(n.x-135)<3&&n.z>32&&n.z<58?!1:[Math.abs(n.x)<29&&n.z<26,n.x<-39&&n.x>-99&&n.z<27,n.x>39&&n.x<99&&n.z<27,n.x>105&&Math.abs(n.z)>4&&n.z<30,n.z>=31&&Math.abs(n.x)<91,n.x>106&&n.z>57,n.x<-107&&n.x>=-168&&n.z<26][t]}for(let n=er.length-1;n>0;n--){let t=Math.floor(Math.random()*(n+1));[er[n],er[t]]=[er[t],er[n]]}for(let[n,t]of Es.entries())_d(n,t);function _d(n,t){let e=xn.filter(o=>xd(o,[0,3,2,4,1,5,2,6][n%8])),i=vs(e);if(!i)return;for(let o=0;o<26;o++){let l=vs(e);if(Ne.every(c=>Math.hypot(c.cell.x-l.x,(c.cell.z-l.z)*.7)>3)){i=l;break}}let s=n>=8&&n<8+er.length?er[n-8]:null;s&&(i=s.gate),Kx(t.name||"",n);let r=Ne.at(-1);r.body.scale.setScalar(t.manager?1.78:1.5),r.root.position.set(i.x,.09,i.z),i.owner=r,Object.assign(r,{cell:i,home:i,wait:n<6?n*2:12+Math.random()*95,path:[],speed:.88+Math.random()*.88,angle:Math.random()-.5,phase:Math.random()*6,profile:t}),r.action="idle",r.icon=add(Yt,"span","","activity"),s&&(iu(r,s),yl(r),r.wait=s.kind==="sit"?40+Math.random()*135:22+Math.random()*70,Go(r,1)),r.tag.tabIndex=-1;let a=r.hit=add(Yt,"button","","hit"+(t.scale>1?" big":""));a.setAttribute("aria-label",t.name||"Office character"),a.onclick=r.tag.onclick=()=>b2(r),a.onfocus=a.onpointerenter=()=>{t.name&&r.tag.classList.add("active")},a.onblur=a.onpointerleave=()=>r.tag.classList.remove("active")}var gn=matchMedia("(prefers-reduced-motion: reduce)").matches,no=!0,Oh=0;function Oe(n){s2(n),window.rideLens?.(n),window.animateZone?.(n),n&&Ls(n),window.japanTick?.(n),window.twTick?.(n),gd();for(let t of Ne){t.liveGate?t.root.position.set(t.liveGate.x,.15,t.liveGate.z):t.sharedSeat?Go(t,n):n&&!t.play&&!t.parked&&_2(t,n),window.animatePlayer?.(t,n),window.dressTick&&window.dressTick(t),window.jpPose?.(t),window.twPose?.(t);let{x:e,y:i,z:s}=t.root.position,[r,a]=ui(e,i,s),o=!t.root.visible||r<0||r>100||a<0||a>105;t.hit.hidden=t.tag.hidden=t.icon.hidden=o,!o&&(Un(t.hit,e,i,s),Un(t.tag,e,i+(t.action==="sleep"&&!t.play?1.85:(t.body.userData.rabbit?3.97:2.58)*t.body.scale.x+t.body.position.y),s))}je?(bs.visible=!0,bs.position.copy(je.root.position),bs.position.y+=.12):bs.visible=!1,Yt.route&&Yt.route(),vd(),Jo.render(he,re),window.newYearFrame?.(n)}function yd(n){requestAnimationFrame(yd),!(!no||gn||document.hidden||n-Oh<(window.frameMS||50))&&(Oe(Math.min(.12,(n-Oh)/1e3)),Oh=n)}new IntersectionObserver(([n])=>no=n.isIntersecting).observe(Bt);Jo.setSize(innerWidth<700?1536:2048,innerWidth<700?768:1024,!1);var y2=new Za(.63,18),v2=new jn({color:4666142,transparent:!0,opacity:.19,depthWrite:!1});for(let n of Ne){let t=new Ie(y2,v2);t.rotation.x=-Math.PI/2,t.position.y=.018,t.scale.setScalar(n.body.scale.x*.92),n.root.add(t)}var bs=new Ie(new Ja(.89,1.19,36),new jn({color:16764967,side:Vn,depthTest:!1,transparent:!0,opacity:.95}));bs.rotation.x=-Math.PI/2;bs.renderOrder=100;he.add(bs);Yt.classList.add("labels");var dl=0;function vd(){if(!Yt.classList.contains("labels")||performance.now()-dl<110)return;dl=performance.now();let n=Yt.clientWidth,t=Yt.clientHeight,e=[],i=Ne.filter(s=>!s.tag.hidden).map(s=>({a:s,x:parseFloat(s.tag.style.left)*n/100,y:parseFloat(s.tag.style.top)*t/100,w:s.tag.offsetWidth,h:s.tag.offsetHeight}));for(let{a:s,x:r,y:a,w:o,h:l}of i.sort((c,h)=>c.y-h.y)){let c=Math.max(1,Math.min(n-o-1,r-o/2)),h=Math.max(1,a-l),u=1/0;for(let f of[0,-1,1,-2,2,-3,3,-4,4])for(let p of[0,-.52,.52,-1,1]){let m=Math.max(1,Math.min(n-o-1,r-o/2+p*o)),_=Math.max(1,Math.min(t-l-1,a-l+f*(l+2))),g=Math.abs(m+o/2-r)+Math.abs(_+l-a)*1.4;g>=u||(e.some(d=>m<d.r+1&&m+o>d.l-1&&_<d.b+1&&_+l>d.t-1)&&(g+=3e3),i.some(d=>d.x>m-n*.008&&d.x<m+o+n*.008&&d.y+n*.008>_&&d.y+n*.008<_+l)&&(g+=80),g<u&&(c=m,h=_,u=g))}e.push({l:c,t:h,r:c+o,b:h+l}),s.tag.style.transform="translate("+(c-r)+"px,"+(h-a)+"px)"}}Oe(0);requestAnimationFrame(yd);var Gn=Vt("stage"),Ps=Vt("dept");if(!Es.some(n=>n.name))for(let n of["find","names","dept"])Vt(n).hidden=!0;var de=0,Ae=-1,$t=1,ze=2,cn=null,Wi=!0,Wo=0,kh=(n,t)=>Math.max(-Math.max(0,t),Math.min(Math.max(0,t),n)),Md={left:-342,right:170,top:26,bottom:-86.8};function su(){let{left:n,right:t,top:e,bottom:i}=Md;return 68/Math.min(t-n,(e-i)*ze)}function Nn(n=!0){$t=Math.max(su(),$t);let t=68/$t,e=t/ze,{left:i,right:s,top:r,bottom:a}=Md;de=Math.max(i+t/2,Math.min(s-t/2,de));let o=a-27*Math.min(1,Math.max(0,(de-52)/17));Ae=Math.max(o+e/2,Math.min(r-e/2,Ae)),window.loadZones?.(de,t),Object.assign(re,{left:de-t/2,right:de+t/2,top:Ae+e/2,bottom:Ae-e/2}),re.updateProjectionMatrix(),cr(),dl=-200,Yt.style.setProperty("--unit",Bt.clientWidth/t+"px"),Yt.classList.toggle("far",t>108);let l=Math.abs(de)<59&&Ae<-44?12:de<-170?Ae<-15?de<-274?10:8:de<-274?7:de<-209?9:11:de<-102&&Ae<-21?6:Ae<-19?de>102?4:2:de>102?3:de<-102?5:hl(de);for(let c of document.querySelectorAll("[data-zone]"))c.setAttribute("aria-pressed",t<150&&+c.dataset.zone===l);n&&Oe(0)}function tn(){window.unhookRide?.(),Wo++,cn=null}function $e(n,t,e,i=!1){tn();let s=Wo,r=performance.now(),a=de,o=Ae,l=$t,c=68/(i?e:document.body.classList.contains("mobileWorld")?Math.min(e,24):Math.min(e,Math.max(24,ze*39)));function h(u){if(s!==Wo)return;let f=Math.min(1,(u-r)/Math.min(1900,500+Math.hypot(n-a,t-o)*10)),p=gn?1:f*f*(3-2*f);de=a+(n-a)*p,Ae=o+(t-o)*p,$t=l+(c-l)*p,Nn(),p<1&&requestAnimationFrame(h)}h(r)}function bd(){tn(),$t=su(),Nn()}function Us(){let n=innerHeight-(document.body.classList.contains("mobileWorld")?55:0)-Vt("arcade").offsetHeight-[".districts",".tools",".caption"].reduce((r,a)=>r+Gn.querySelector(a).offsetHeight,4),t=Bt.clientWidth,e=document.fullscreenElement||Gn.classList.contains("expanded")?n:t<760?Math.min(n,innerHeight*.58):t/2;Bt.style.height=Math.max(170,e)+"px",e=Bt.clientHeight;let i=de>=69&&!cn&&Ae-34/($t*ze)<=-113.7;ze=t/e,i&&(Ae=-113.8+34/($t*ze));let s=Math.min(window.detailRatio||1.55,1900/t,1100/e);Jo.setSize(Math.round(t*s),Math.round(e*s),!1),Yt.style.width||(Yt.style.width=Yt.style.height="100%",$t=Math.max(1,68/(35*ze))),typeof window.reframeJapan=="function"&&window.reframeJapan(),Nn()}new ResizeObserver(Us).observe(Bt);new ResizeObserver(Us).observe(Vt("arcade"));window.addEventListener("resize",Us);Us();function vl(n,t=Bt.clientWidth/2,e=Bt.clientHeight/2){tn();let i=$t;$t=Math.min(5,Math.max(su(),n));let s=68/i-68/$t;de+=s*(t/Bt.clientWidth-.5),Ae-=s*(e/Bt.clientHeight-.5)/ze,Nn()}Bt.addEventListener("wheel",n=>{n.preventDefault();let t=Bt.getBoundingClientRect();vl($t*Math.exp(-n.deltaY*.0016),n.clientX-t.left,n.clientY-t.top)},{passive:!1});Vt("fit").onclick=bd;Vt("plus").onclick=()=>vl($t*1.35);Vt("minus").onclick=()=>vl($t/1.35);Vt("names").onclick=()=>Vt("names").setAttribute("aria-pressed",Yt.classList.toggle("labels"));Vt("names").addEventListener("click",()=>{dl=-200;for(let n of Ne)n.tag.style.transform="";vd()});function Sd(){Vt("pause").textContent=gn?"Play":"Pause"}Sd();Vt("pause").onclick=()=>{gn=!gn,Sd()};Vt("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():Gn.requestFullscreen?await Gn.requestFullscreen():(Gn.classList.toggle("expanded"),Vt("full").textContent=Gn.classList.contains("expanded")?"Exit":"Fullscreen"),Us()};document.onfullscreenchange=()=>{Us(),Vt("full").textContent=document.fullscreenElement?"Exit":"Fullscreen"};var qi=new Map,vi=!1;Bt.onpointerdown=n=>{if(n.target.closest(".twExplore,.jpRow,.jpTitle,.boutique,.rideStrip")){vi=!1;return}if(n.target.closest("#findMeNow,#quitRide")){vi=!1;return}vi=qi.size>0,vi&&(In=null),qi.set(n.pointerId,n),n.target.setPointerCapture(n.pointerId)};Bt.onpointermove=n=>{let t=qi.get(n.pointerId);if(!t)return;let e=n.clientX-t.clientX,i=n.clientY-t.clientY;if(!vi&&Math.hypot(e,i)<4)return;if(vi=!0,In&&qi.size===1){tn();let r=Yt.getBoundingClientRect();nr.hidden=!1,nr.style.left=n.clientX-r.left+"px",nr.style.top=n.clientY-r.top+"px",nr.textContent=In.name;return}let s=[...qi.values()].find(r=>r!==t);if(s){let r=o=>Math.hypot(o.clientX-s.clientX,o.clientY-s.clientY),a=Bt.getBoundingClientRect();vl($t*r(n)/Math.max(1,r(t)),(n.clientX+s.clientX)/2-a.left,(n.clientY+s.clientY)/2-a.top)}else tn(),de-=e*68/$t/Bt.clientWidth,Ae+=i*68/$t/Bt.clientWidth,Nn();qi.set(n.pointerId,n)};Bt.onpointerup=Bt.onpointercancel=n=>qi.delete(n.pointerId);Bt.addEventListener("click",n=>{vi&&n.detail&&n.stopPropagation()},!0);function wd(n){let t=n.root.position;Ad(n),$e(t.x,-.6*t.z,43),n.hit.focus({preventScroll:!0}),n===te()&&(n.wave=performance.now()+3200)}function pl(n){window.club.profile(n)}function Td(){openPanel(),add(content,"h2","Find a colleague");let n=add(content,"input");n.placeholder="Search by name";let t=add(content,"div");t.id="results",n.oninput=()=>{t.replaceChildren();for(let e of Ne.filter(i=>i.name&&(!Ps.value||i.profile.department===Ps.value)&&i.name.toLowerCase().includes(n.value.toLowerCase()))){let i=add(t,"button",e.name);i.onclick=()=>{dialog.close(),wd(e)}}t.children.length||add(t,"p","No matching published profiles.")},n.oninput(),n.focus()}Ps.append(new Option("All departments",""));for(let n of hubData.departments)Ps.append(new Option(n,n));Ps.onchange=()=>Ps.value?Td():bd();Vt("find").onclick=Td;var rr=Gn.querySelector(".caption span"),ea="Double-tap to walk \xB7 Drag to teleport \xB7 Drop on a ride to play",Yh;function ji(n){clearTimeout(Yh),rr.textContent=n,Yh=setTimeout(()=>rr.textContent=je?je.name+" \xB7 Select a destination":ea,7500)}rr.textContent=ea;function Ed(n){let t=n.manual,e=t.ride,i=on.filter(s=>!s.owner&&(!s.gate.owner||s.gate===n.cell)&&(e?s.kind===e:s.ride?!1:mn(t,s)<(s.kind==="sleep"&&t.z>21&&t.z<28?14:3.4))).sort((s,r)=>mn(t,s)-mn(t,r));for(let s of[...i.map(r=>r.gate),...xn.filter(r=>!r.owner&&!r.station?.owner).sort((r,a)=>mn(t,r)-mn(t,a)).slice(0,24)]){let r=gn?[s]:nu(n.cell,s);if(!(!r.length&&s!==n.cell)){t.z>21&&t.z<28&&t.x<-10&&t.x>-30&&!i.includes(s.station)&&ji("Beds are busy. Resting nearby."),e&&!i.includes(s.station)&&ji("No free seat \xB7 heading to the nearest path"),i.includes(s.station)&&iu(n,s.station),n.path=r,n.goal=s,r.length||yl(n);return}}n.manual=null,n.wait=5,ji("No clear route. Choose another spot.")}function na(n,t){if(!n||n!==te())return;let e=Yt.getBoundingClientRect(),i=(t.clientX-e.left)/e.width,s=(t.clientY-e.top)/e.height;if(!t.ride&&!t.dest&&(i<0||i>1||s<0||s>1))return;let r=ui(0,0,0)[1],a=ui(0,0,1)[1];if(t.dest){fi(),Be("jump","",t.dest);return}let o={x:re.left+i*(re.right-re.left),z:(s*100-r)/(a-r)};if(t.walk){gn&&Vt("pause").click(),fi(),Be("move","",o);return}n.manual=o;let{x:l,z:c}=n.manual;if(!t.ride&&window.dropPlay?.(n,l,c,t)){n.manual=null;return}Math.abs(l+84)<12&&Math.abs(c+6)<5?n.manual.ride="ship":Math.abs(l+52)<12&&Math.abs(c+8)<7?n.manual.ride="coaster":Math.abs(l+83)<9.5&&Math.abs(c-16)<7?n.manual.ride="pool":Math.abs(l+53)<10.5&&Math.abs(c-15)<7.5&&(n.manual.ride="cars"),l>107&&Math.abs(c)<3&&(n.manual.ride="tuk"),Math.abs(l-13.5)>3&&Math.abs(l-135)>3&&c>Ji(l)&&c<Ss(l)+6&&(n.manual.ride="boat");let h=on.filter(m=>m.ride?.g).map(m=>{let[_,g]=ui(m.x,m.height+.6,m.z);return{s:m,d:Math.hypot(_/100-i,(g/100-s)/ze)*68/$t}}).sort((m,_)=>m.d-_.d)[0];h&&h.d<(["boat","tuk"].includes(h.s.kind)?3.5:2.2)&&(n.manual.ride=h.s.kind,n.manual.preferred=h.s),t.ride&&(n.manual.ride=t.ride),n.manual.ride==="boat"&&!n.manual.preferred&&(n.manual.preferred=on.filter(m=>m.kind==="boat").sort((m,_)=>Math.abs(m.x-l)-Math.abs(_.x-l))[0]);let u=n.manual.ride,f=n.manual.preferred;if(n.manual=null,fi(),u)return Qn(u,f?on.filter(m=>m.kind===u&&m.ride?.g).indexOf(f):void 0);tn();let p=n.pendingDrop={x:l,z:c};Be("jump","",p).finally(()=>{n.pendingDrop===p&&(n.pendingDrop=null)})}function M2(n,t){n.parked=!1,n.manual=t;let e=n.manual.ride;n.wait=0,n.path=[],n.goal=null,n.action==="idle"&&!n.leaving&&Yi(n),n===te()&&(je=null,tn(),io=n,Wi&&(cn=n)),gn&&(n.next&&(n.next.owner=null,n.next=null),Yi(n),n.action="idle",n.leaving=!1,Ed(n),n.goal&&(n.cell.owner=null,n.cell=n.goal,n.cell.owner=n,n.path=[],n.root.position.set(n.cell.x,.09,n.cell.z),yl(n)),Go(n,1),cn&&Ls(1),Oe(0)),rr.textContent===ea&&ji(n.name+" \xB7 "+(e?Zi[e]:"Destination selected")+(gn?"":" \xB7 On the way")),Oe(0)}document.addEventListener("keydown",n=>{n.key==="Escape"&&(je=null,Bt.classList.remove("choosing"),rr.textContent=ea)});var nr=add(Yt,"span","","destination"),Kf=0,ol=null;function fi(){je=null,bs.visible=!1,Bt.classList.remove("choosing"),rr.textContent=ea,Oe(0)}function b2(n){if(dialog.open)return;if(n!==te()){fi(),pl(n);return}let t=performance.now();if(ol===n&&t-Kf<570){ol=null,fi(),pl(n);return}ol=n,Kf=t,Ad(n),window.focusPlayerGame?.(n)}function Ad(n){n===te()&&(tn(),clearTimeout(Yh),je=n,Bt.classList.add("choosing"),rr.textContent=n.name+" \xB7 Select a destination or press Esc",Oe(0))}Bt.addEventListener("pointerdown",n=>{In=qi.size===1?Ne.find(t=>t===te()&&(t.hit===n.target||t.tag===n.target)):null,qi.size>1&&(nr.hidden=!0)});Bt.addEventListener("pointerup",n=>{if(nr.hidden=!0,In&&vi){if(dd(n)){In=null,Qn("dino");return}let t=S2(n);if(t!=null){In=null,Qn("boat",t);return}let e=document.elementFromPoint(n.clientX,n.clientY)?.closest("[data-play]");if(e){window.joinPlay(In,e.dataset.play),In=null;return}let i=document.elementFromPoint(n.clientX,n.clientY)?.closest(".ride"),s=i&&Object.keys(Zi).find(r=>i.textContent.startsWith(Zi[r]));s?Cd(In,s):na(In,n)}In=null});Bt.addEventListener("click",n=>{if(!n.target.closest("button")&&!vi){if(window.pickSushi?.(n))return;dd(n)?Qn("dino"):$2(n)}});Bt.addEventListener("pointercancel",()=>{In=null,nr.hidden=!0,ru()});var jh=on.filter(n=>n.kind==="boat"),Xo=jh.filter((n,t)=>t%2===0).map((n,t)=>{let e=add(Yt,"span","Board \u2193","boardHere");return e.hidden=!0,e});function ru(){for(let n of Xo)n.hidden=!0}function S2(n){let t=1/0,e;for(let i=0;i<Xo.length;i++){let s=Xo[i];if(s.hidden)continue;let r=s.getBoundingClientRect(),a=Math.hypot(n.clientX-r.x-r.width/2,n.clientY-r.y-r.height/2);a<t&&a<Math.max(43,Bt.clientWidth*3.8*$t/68)&&(t=a,e=i*2)}return e}window.drawLanding=()=>{if(!In||!vi){ru();return}for(let n=0;n<Xo.length;n++){let t=jh[2*n],e=jh[2*n+1],i=Xo[n];i.hidden=!1,Un(i,(t.x+e.x)/2,t.height+.5,(t.z+e.z)/2)}};Bt.addEventListener("pointermove",()=>window.drawLanding());Bt.addEventListener("pointerup",ru);document.querySelectorAll("[data-zone]").forEach(n=>n.onclick=()=>an(+n.dataset.zone));document.addEventListener("keydown",n=>{n.key==="Escape"&&fi()});Bt.addEventListener("dblclick",n=>{let t=Ne.find(e=>e.hit===n.target||e.tag===n.target);t&&!dialog.open&&(fi(),pl(t))});var Zi={dino:"Dino Express",tuk:"Tuk-tuk",ship:"Pirate Ship",coaster:"Roller coaster",pool:"Swimming Pool",cars:"Bumper Cars",boat:"River boat"};function Cd(n,t){n===te()&&Ml(t)}function Ml(n){Qn(n)}for(let n of eo){let t=n.node.textContent==="Chao Phraya"?"boat":Object.keys(Zi).find(i=>Zi[i]===n.node.textContent);if(!t)continue;let e=n.node;n.node=add(Yt,"button",Zi[t]+" \u2197","gate ride"),e.remove(),n.node.dataset.ride=t,n.node.onclick=()=>Ml(t),t==="boat"&&(n.x=0,n.z=Ji(0))}cr();var io=null,ou=[["Little Japan",0,118.5],["Little Taiwan",91.5,103.5]];function Rd([n,t,e]){let i=te();if(!i)return $e(t,1-e*.6,46);i.liveRoom&&!confirm("Leave your current activity and go to "+n+"?")||na(i,{dest:{x:t,z:e}})}var au=[...ou,["Office",0,0],["Shopping District",-136,0],["Coffee Corner",-22,-15],["Swimming Pool","pool"],["Pirate Ship","ship"],["Roller Coaster","coaster"],["Bumper Cars","cars"],["Zoo",59,0],["Chinatown",136,8],["Night Market",135,66],["Tuk-tuk","tuk"],["Riverside",0,35],["River Boat","boat"],["Music Room",18,25.5],["Nap Room",-19.5,24],["Garden Walk",-190.5,-3],["Riverwalk Bridge",-102,31.5],["Shopping Arcade",-135,25.5],["Playground Bridge",-169.5,25.5],["Games Boulevard",-241.5,25.5],["Dino Express","dino"],["Japan Bridge",13.5,45],["Food Street",-35,97],["Festival",35,118.5]];for(let[n,[t]]of au.entries())Vt("go").add(new Option(t,n));Vt("go").onchange=n=>{let t=au[+n.target.value];if(!t)return;let[,e,i]=t;if(n.target.selectedIndex=0,ou.includes(t))return Rd(t);if(je=te(),!je)return ji("Use your personal link to move");typeof e=="string"?Cd(je,e):na(je,{dest:{x:e,z:i}})};Vt("follow").onclick=n=>{Wi=!Wi,cn=Wi?je||io:null,n.target.textContent=Wi?"Follow \u2713":"Follow",n.target.setAttribute("aria-pressed",Wi),cn&&(Wo++,Ls(1),Oe(0))};function Ls(n){if(!cn)return;let t=cn.root.position,e=Math.min(1,n*6);de+=(t.x-de)*e,Ae+=(-.6*t.z+.8*t.y-Ae)*e,$t+=(Math.max($t,1)-$t)*e,Nn(!1)}var qr=document.createElementNS("http://www.w3.org/2000/svg","svg");qr.innerHTML='<polyline stroke="#ffc635" stroke-width="4" stroke-dasharray="6 6" fill="none"/><circle r="8" stroke="#ffda55" stroke-width="4" fill="#812b3d"/>';Yt.append(qr);Yt.route=()=>{let n=io;if(qr.style.display=n?.manual?"block":"none",!n?.manual)return;let t=[n.root.position,n.next,...n.path,n.goal||n.manual].filter(Boolean).map(e=>{let[i,s]=ui(e.x,e.y||ws(e.x,e.z)+.1,e.z);return[i*Yt.clientWidth/100,s*Yt.clientHeight/100]});qr.firstChild.setAttribute("points",t.join(" ")),qr.lastChild.setAttribute("cx",t.at(-1)[0]),qr.lastChild.setAttribute("cy",t.at(-1)[1])};function w2(n,t,e,i,s){let r=e<7?[20,8,13,12,15,7,11][e]:e,a={7:.46,8:.32,9:.36,10:.37,11:.42,12:.22,13:.17,14:.3,19:.23,20:.085}[r]??.14;n.userData.lift=a,n.userData.shoe=r;let o=[16135268,16749603,16770650,5561233,3455742,10447094];for(let l of[-1,1]){let m=function(g,d,x,y,v,N,R,L=.03){return J(h,g,d,x,y,v,N,R,L)},_=function(g,d){let x=g.material.clone();return x.emissive.setHex(d),x.emissiveIntensity=.9,g.material=x,s.push(y=>x.emissiveIntensity=.8+.4*Math.cos(4*y)),g},c=n.children[l===1?2:0];c.children[1].visible=!1;let h=t(c);h.position.x=l*.055;let u=-.6-a,f=r===8?.382:r===11?.5:r===15?.53:.44,p=r===15?.95:r===20?.73:.84;if(r<=10){let g=r===7?.235:.068,d=r===7?.24:.075;if(m(0,-.46,-.11,f,.26,.32,i,.09),m(0,u+(-.48-u)/2,-.17,g,-.48-u,.103,r===9?Mt:ct),m(0,u+.03,-.17,g+.038,.06,.14,Mt),m(0,u+d/2,.34,f+.032,d,.43,r===7?ct:i),m(0,u+d+.075,.32,f,.17,.44,i,.08),m(0,(u+d-.48)/2,.075,f,.125,.51,i).rotation.x=.56,m(0,-.29,-.015,.375,.075,.43,i),r>=9)for(let x=-1;x<=1;x++)_(m(x*.12,u+.28,.41,.107,.129,.13,r===9?Mt:12450815,0),r===9?16762186:10349823).rotation.z=.78}else{let g=r===11?.35:r===14?.23:r===19?.09:.105,d=u+g;if(m(0,u+g/2,.13,f,g,p,r===17?o[4]:r===18?st:ct,.05),m(0,d+(-.34-d)/2,.11,f,-.34-d,p-.03,i,.09),[11,12,14,19].includes(r)){let x=r===12?.94:r===19?.43:.71;m(0,-.46+x/2,0,.382,x,.446,i),m(0,-.46+x,0,.402,.1,.48,r===12?ct:Mt)}if(r===14||r===13)for(let x=0;x<2;x++)_(m(0,d+x*.15,.13,f+.024,.055,p+.02,x?16730621:4653055),x?16720623:64255);if(r===17)for(let x=0;x<6;x++)m(0,d+.045+x*.053,.13,f+.02,.055,p+.02,o[x]);if(r===15||r===16||r>20){m(0,-.32,.405,f,.355,.39,i,.13);for(let x of[-1,1])m(.103*x,-.31,.607,.065,.086,.05,ct),r!==15&&m(x*.17,-.146,.39,.145,r===21?.42:.16,.14,r===21?i:ct,.065);if(m(0,-.425,.65,r===15?.38:.13,.096,.16,r===15?16740892:ct),r===22)for(let x=-1;x<=1;x++)m(.12*x,-.134,.39,.045,.042,.19,ct)}if(r===18)for(let x=0;x<5;x++)m(Math.sin(x*2)*.148,-.39,.11+x*.18-.31,.37,.36,.36,16121855,.17);if(r===19){h.children.forEach(x=>x.position.y+=.14);for(let x of[-1,1])for(let y of[-1,1])m(x*.18,u+.108,.12+y*.245,.13,.216,.216,Mt,.06)}if([13,19,20].includes(r))for(let x=0;x<3;x++)m(0,-.332,.035+x*.096,.29,.035,.032,r===20?11503702:st);r===20&&m(0,-.495,.45,.405,.19,.09,2955028,.05)}}}window.cast=Ne;var Ft=window.club;function T2(n){n.userData.lift=0,n.userData.shoe=-1;for(let e of[0,2])n.children[e].children[1].visible=!n.children[e].getObjectByName("moonBoot");let t=[];n.traverse(e=>{e.name==="garment"&&t.push(e)});for(let e of t)e.removeFromParent()}function Id(n,t,e){if(T2(n),n.getObjectByName("moonSkirt")){let f=Object.values(t).filter(Boolean).map(p=>Number((p.base||p.id).slice(1).split("-")[0]));n.getObjectByName("moonBow").visible=!f.includes(0)&&!f.includes(7),n.getObjectByName("moonSkirt").visible=!f.includes(1)&&!f.includes(7),n.getObjectByName("moonPony").visible=!f.includes(6);for(let p of[0,2]){let m=n.children[p];m.getObjectByName("moonBoot").visible=!f.includes(2);for(let _ of["moonShaft","moonTrim"])m.getObjectByName(_).visible=!f.includes(2)&&!f.includes(1)&&!f.includes(7);n.children[p+1].getObjectByName("moonCuff").visible=n.getObjectByName("moonBow").visible}}let i=f=>{let p=gt(f,0,0,0);return p.name="garment",p},s=i(n),r=(...f)=>J(s,...f),a=[],o=n.children.slice(0,4),l=f=>{for(let p of[-1,1]){let m=gt(s,p*.32,1.1,-.39);for(let _=0;_<6;_++)J(m,p*(.27+_*.14),.04+_*.115,0,.2,1.14-_*.075,.14,_%2?f:16771766).rotation.z=-p*.48;a.push(_=>m.rotation.y=p*(.24+Math.sin(_*4)*.45))}};function c(f){r(0,2.16,0,1.13,.24,.93,f);for(let p=-2;p<=2;p++)r(p*.22,2.34,.38,.14,p%2?.25:.46,.13,f);r(0,2.26,.5,.18,.18,.12,8645119).rotation.z=.78}function h(f,p){for(let m=0;m<4;m++)r(0,.68-p*m/4,0,.82+m*.12,p/4+.04,.64+.09*m,m===3?Mt:f)}function u(f){r(0,.69,-.53,1.2,1.5,.12,f).rotation.x=.19,r(0,1.26,-.35,1.21,.24,.44,Mt)}for(let f of Object.values(t)){if(!f)continue;let[p,m]=(f.base||f.id).slice(1).split("-").map(Number),_=parseInt(f.color.slice(1),16),g=2367530;if(p===0||p===7){r(0,.91,0,.75,.7,.53,_);for(let d of[-1,1])J(i(o[d<0?1:3]),0,-.14,0,.25,m===5?.25:.5,.36,_);if([0,1,4,7].includes(m)||p===7){for(let d of[-1,1])r(d*.12,1.08,.3,.13,.36,.05,m===1?ct:st).rotation.z=.47*d;r(0,.94,.345,.075,.33,.06,Me),r(0,1.13,.36,.12,.11,.06,Mt).rotation.z=.785;for(let d=0;d<3;d++)r(.12,.68+d*.11,.29,.043,.043,.04,Mt)}if(p===0){if(m===1&&r(0,.47,-.32,.8,.71,.12,_),[3,9,10,11].includes(m)&&h(_,m===11?.36:.65),m===4&&r(-.21,1.05,.31,.19,.07,.05,Mt),(m===2||m===5)&&r(.17,.94,.3,.2,.18,.05,st),m===6||m===8)for(let d=-2;d<=2;d++)r(.13*d,.9,.3,.064,.62,.05,st).rotation.z=m===8?.35:0;m>=9&&r(0,.8,.33,.83,.15,.09,15974253)}else{if([0,1,7,10].includes(m)&&u(m===7?Me:_),m<2&&c(Mt),[1,3,9,10].includes(m)&&h(_,.62),m===2&&(r(0,2.11,0,1.47,.23,1,ct),r(0,2.29,0,.84,.33,.72,ct),r(.19,1.58,.45,.28,.25,.1,ct)),m===3)for(let d=0;d<6;d++)r(0,2.14+.13*d,0,1.27-d*.2,.15,1.18-d*.19,_);if(m===4){r(0,2,0,1.15,.5,1.1,ln);for(let d=0;d<5;d++)r(0,.7+d*.32,-.49,.26,.32,.46,Mt).rotation.x=.6;r(0,1.78,.55,1,.23,.33,ln)}if([5,8].includes(m)&&(r(0,1.7,0,1.17,1.08,1,st),r(0,1.68,.52,1.04,.63,.15,m===5?3438746:ct),r(0,1.77,.61,.79,.08,.02,9169151)),m===6&&(l(st),r(0,2.48,0,.86,.08,.65,Mt)),m===9&&r(0,1.59,.47,1,.2,.1,Mt),m===11){for(let d=0;d<6;d++)r(.026*d*d,2+d*.14,0,1-d*.15,.2,.85-d*.1,Mt);r(0,.53,0,1,.84,.78,Mt)}}}else if(p===2)w2(n,i,m,_,a);else if(p===1)if(p===1&&(m===4||m===6))h(_,m===4?.56:.29);else for(let d of[0,2]){let x=i(o[d]),y=p===1&&m>=3?.41:.337;p===1?(J(x,0,m===2?-.1:-.22,0,y,m===2?.29:.51,.41,_),m===5&&J(x,0,-.39,.03,.46,.19,.48,_),m===1&&J(x,0,-.25,.225,.26,.04,.02,st)):(J(x,0,-.49,.06,.36,.23,.51,_),J(x,0,-.58,.06,.37,m===5?.19:.063,.52,m===2?st:ct),m===1&&J(x,0,-.65,-.1,.16,.21,.13,_),m===3&&J(x,0,-.31,0,.37,.46,.42,_),m>=2&&J(x,0,-.43,.23,.33,.085,.21,m===6?Mt:st))}else if(p===3){for(let d of[-1,1])r(d*.23,1.58,.457,.49,.31,.1,_).rotation.z=d*(m%3)*.22,r(.18*d,1.58,.53,.135,.105,.04,ct),[1,2,6].includes(m)&&(r(d*.48,2.09,.1,.32,m===1?.32:.65,.25,_,.12).rotation.z=-d*.34),(m===6||m===0)&&(r(d*.56,1.74,.45,.2,.55,.1,Mt).rotation.z=-d*.62);m===3&&r(0,1.96,0,1.17,.61,1,_),m===4&&r(.13,1.39,.47,.34,.22,.09,_)}else if(p===4||p===5){if(f.slot==="head"&&(m===6?c(Mt):(r(0,2.07,0,m===8?1.65:1.33,.12,1.17,_),r(0,2.27,0,1,.38,.86,_),r(0,2.2,0,1.03,.11,.91,Me))),f.slot==="mask"&&r(0,1.59,.47,1,m===5?.4:.22,.16,g),f.slot==="ears")for(let d of[-1,1])r(d*.56,1.49,0,.18,p===5?.46:.18,.3,_);if(f.slot==="neck"&&r(0,1.14,.33,.26,.21,.07,Mt),f.slot==="hand"){let d=i(o[3]);if(J(d,.22,-.52,.25,.54,.57,.18,_),p===4&&m===5&&(J(d,.45,.18,0,.06,1.86,.06,ee),J(d,.45,1.2,0,1.79,.22,1.38,_)),p===5&&(J(d,.22,-.52,.355,.38,.34,.05,ct),m===0&&J(d,.22,-.79,.55,.8,.08,.61,_),m===3&&J(d,.22,-.52,.43,.28,.28,.2,E2),m===4))for(let x of[-1,1])J(d,.22+x*.31,-.52,.34,.15,.42,.13,pe)}f.slot==="back"&&(p===4?l(_):r(0,.87,-.47,.83,1,.5,_))}else if(p===6){if(r(0,1.99,0,1.07,.46,.93,_,.16),[0,1,2,6].includes(m))for(let d of[-1,1])r(d*.49,1.55,0,.24,m===2?1.44:.82,.73,_,.11);m===4&&r(0,1.26,.36,.66,.35,.24,_),m===5&&r(0,2.36,0,.22,.74,.9,_)}else if(p===8){if(m===0&&l(Mt),m===1&&c(10939130),m===4&&u(Me),m===2||m===5){let d=gt(s,1,.48,0);for(let x=0;x<5;x++)J(d,x*.18,.12*Math.sin(x),0,.32,.36,.4,m===2?Mt:st,.11);J(d,0,.1,.21,.07,.07,.04,ct),a.push(x=>d.position.y=.52+.17*Math.sin(x*3))}if(m===3||m===6){m===6&&u(5787053);for(let d=0;d<9;d++){let x=r(0,0,0,.093,.1,.1,Mt);a.push(y=>x.position.set(Math.sin(y+d)*.89,(y+d*.32)%2.7,.65*Math.cos(y+d)))}}}}return e&&(r(0,2.32,0,.65,.54,.61,pe),r(0,2.71,0,.27,.28,.26,Mt),r(.81,1.6,0,.036,2.3,.036,st),r(.81,2.78,0,.62,.77,.6,Me,.25)),a}var E2=12240334,Zr=new So({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});function Pd(){let n=new wo,t=new Io(16772564,2.2);return t.position.set(-3,6,7),n.add(t,new Ro(16774115,12362390,2.15)),n}function Ld(n,t){let e=n.body.clone();e.position.set(0,0,0),e.scale.setScalar(1),e.rotation.set(0,0,0);for(let i=0;i<4;i++)e.children[i].rotation.set(0,0,0);return Id(e,t,Ft.born(Ft.uid(n))),e.position.y=e.userData.lift,e}window.paintAvatar=(n,t,e,i)=>{let s=Pd(),r=Ld(t,e);s.add(r),r.rotation.y=-.43;let a=new gs(-1.82,1.82,1.72,-1.72,.1,50);a.position.set(0,2.4,8),a.lookAt(0,1.32,0),r.userData.rabbit&&(a.zoom=.73,a.position.y=3,a.lookAt(0,1.94,0),a.updateProjectionMatrix()),Zr.setSize(i*2,i*2,!1),Zr.render(s,a);let o=add(n,"canvas","","portrait");o.width=o.height=i*2,o.style.width=i+"px",o.setAttribute("aria-label",t.name),o.getContext("2d").drawImage(Zr.domElement,0,0)};window.partyRoom=(n,t,e)=>{for(let i=0;i<t.length;i+=6){let f=function(p){!a.isConnected||!dialog.open||(l.forEach((m,_)=>{let g=gn||Math.sin(p*46e-5+_*4)<.72;m.position.y=g?.46:.03+m.userData.lift,m.children[0].rotation.x=m.children[2].rotation.x=g?-1.47:0,m.children[3].rotation.z=gn?0:.3+.31*Math.sin(p*.002+_)}),Zr.setSize(960,486,!1),Zr.render(s,c),a.getContext("2d").drawImage(Zr.domElement,0,0),!gn&&dialog.open&&setTimeout(()=>f(performance.now()),230))},s=Pd(),r=add(n,"div","","restaurant"),a=add(r,"canvas"),o=t.slice(i,i+6),l=[];a.width=960,a.height=486;let c=new gs(-7,7,3.7,-3.7,.1,60);c.position.set(0,8,14),c.lookAt(0,1.5,0);let h={Beach:di,Birthday:10832744,Garden:ln}[e.theme]||Me;J(s,0,-.18,0,24,.36,18,12817768),J(s,0,3,-3.6,22,7,.2,h),wn(s,0,3.23,-3.3,5.7,1.1,e.id==="china-2027"?["321 \u70E7\u70E4"]:[e.title],"#52121a","#ffde89");for(let p of[-6,-4,4,6]){J(s,p,3.5,-2.9,.85,1.09,.85,pe,.3);for(let m of[-1,1])J(s,p,3.5+m*.54,-2.9,.45,.16,.45,Mt)}J(s,0,.86,0,6.6,.25,2.14,8860458,.12);for(let p=-3;p<=3;p++){J(s,p,1,0,.89,.09,1.14,st,.04);for(let m=-1;m<=1;m++)J(s,p+m*.22,1.13,0,.2,.2,.57,[ln,pe,Mt,ee][(p+3)%4]),p<0&&J(s,p+m*.22,1.15,.3,.032,.04,.8,ee)}o.forEach((p,m)=>{let _=Ld(p,Ft.wardrobe(Ft.uid(p))),g=[-2,0,2,-4.25,4.25,0][m],d=m<3?-1.46:m===5?2:0;_.position.set(g,_.userData.lift,d),_.rotation.y=-g*.18,s.add(_),l.push(_),J(s,g,.3,d,.96,.6,.87,ct)});let u=add(r,"div","","names");for(let p of o)btn(u,p.name,()=>Ft.profile(p));f(0)}};window.greet=(n,t)=>{wd(n),n.tag.textContent=n.name+" \xB7 "+t,setTimeout(()=>n.tag.textContent=n.name,2600)};Vt("reset").onclick=()=>{fi(),an(0)};window.dressTick=n=>{if(n.hero){let s=n.body.getObjectByName("moonPony");s&&(s.rotation.z=.014*Math.sin(bi*3))}let t=n.profile.giantBadge&&!n.play&&!n.seat&&!n.jpSuit&&!n.twHide;n.profile.giantBadge&&n.hit.classList.toggle("giantHit",!!t);let e=n.action!=="idle"&&!!n.seat,i=t?4.15:e?n.action==="tuk"?1.02:1.22:n.profile.manager?1.78:1.5;window.magicTick?.(n),n.play&&(n.body.position.y=(n.body.userData.lift||0)*i*(n.play.size??1)*(n.magicScale||1)),n.body.scale.setScalar(i*(n.play?.size??1)*(n.magicScale||1)),n.play||(n.body.position.y=(n.poseY||0)+(e||n.action==="sleep"?0:(n.body.userData.lift||0)*n.body.scale.x)),n.fx?.forEach(s=>s(bi)),n.envelope&&(n.envelope.hidden=n.hit.hidden,Un(n.envelope,n.root.position.x+1.4,n.root.position.y+i*2.74,n.root.position.z)),n.bubble&&(n.bubble.hidden=n.hit.hidden||!(n.tag.classList.contains("active")||n===je),Un(n.bubble,n.root.position.x,n.root.position.y+i*2.75+.94,n.root.position.z))};window.updateCast=()=>{for(let n of Ft.all("person").reverse()){let t=Ne.find(e=>Ft.uid(e)===n.id);if(!t){let e={...n.data,id:n.id,look:Es.length,scale:1};Es.push(e),_d(Es.length-1,e),t=Ne.at(-1)}Object.assign(t.profile,n.data),t.name=t.tag.title=t.tag.textContent=n.data.name,t.tag.classList.toggle("manager",n.data.manager),t.tag.classList.toggle("giantBadge",!!n.data.giantBadge),t.hit.setAttribute("aria-label",t.name),[...Ps.options].some(e=>e.value===n.data.department)||Ps.add(new Option(n.data.department,n.data.department))}for(let n of Ne){let t=Ft.uid(n),e=Ft.wardrobe(t),i=Ft.born(t),s=JSON.stringify([e,i]);od(n,Ft.one("expression",t)?.mood||""),n.lookKey!==s&&(n.fx=Id(n.body,e,i),n.lookKey=s),t===Ft.current()&&Ft.unread()?(n.envelope??=add(Yt,"button","","letter"),n.envelope.textContent="\u2709 "+Ft.unread(),n.envelope.onclick=()=>document.getElementById("mail").click()):(n.envelope?.remove(),n.envelope=null);let r=Ft.one("profile",t)?.status;r?(n.bubble??=add(Yt,"span","","bubble"),n.bubble.textContent=r):n.bubble&&(n.bubble.remove(),n.bubble=null)}Oe(0)};window.updateCast();window.startClub();function A2(n){let c=(d,x,y,v,N,R,L)=>J(n,d,x,y,v,N,R,L,0),h=(d,x,y,v,N,R=.022)=>c(d,R-.04,x,y,.08,v,N);function u(d,x,y=4,v=5603152){h(d+.38,x+.4,2.75,2.35,6849873,.076),c(d,y*.43,x,.52,y*.86,.56,ee),c(d,y*.77,x,2.85,1.75,2.65,v),c(d-.42,y*.77+1.19,x-.16,1.95,.85,1.86,v===3563083?5603152:9154130),c(d+.98,y*.77+.76,x+.55,1.2,.69,1.33,v)}function f(d,x,y,v=!1,N=12801097){c(d,.24,x,v?1.24:y,.42,v?y:1.24,12155220),c(d,.58,x,v?1.12:y-.15,.42,v?y-.15:1.12,3563083);for(let R=.5;R<y;R+=.85){let L=R-y/2;c(d+(v?0:L),.88+.12*Math.cos(R*5),x+(v?L:0),.52,.38,.5,Math.floor(R)%3?N:we)}}function p(d,x){for(let y of[-1,1])c(d+y*1.4,.38,x,.32,.72,1.36,ct);for(let y of[-1,0,1])c(d,.81,x+y*.43,4.25,.18,.37,ee);c(d,1.29,x-.58,4.25,.75,.24,10051903)}function m(d,x,y=we){c(d,1.67,x,.21,3.28,.21,ct),c(d,.27,x,.6,.52,.6,ct),c(d,3.28,x,.76,1.04,.76,y),c(d,3.91,x,1,.22,1,ct),c(d,4.14,x,.4,.26,.4,Mt)}function _(d,x,y){c(d,1,x,6,2,3.45,y),c(d,2.04,x,6.42,.2,3.88,16769452);for(let v of[-1,1])c(d+v*2.67,3.1,x,.24,2.7,.25,ee);for(let v=-3;v<=3;v++)c(d+v*.94,4.69,x,.94,.26,4.43,v%2?y:st).rotation.x=.16,c(d+v*.94,4.06,x+2.12,.94,.59,.28,v%2?y:st),c(d+v*.65,2.37,x+.83,.42,.53,.43,[12801097,ln,we][(v+3)%3]);for(let v of[-1,1])$o(n,d+v*3.6,x+1)}function g(d,x,y){for(let v of[-1,1])c(d+v*y/2,3.25,x,.2,6.5,.2,ee);for(let v=0;v<y;v++){let N=6.52-1.53*Math.sin(Math.PI*v/y);c(d+v-y/2,N,x,1.1,.1,.1,ct).rotation.z=-.22*Math.cos(Math.PI*v/y),v%2&&c(d+v-y/2,N-.38,x,.48,.69,.48,[12801097,we,st,2714224][(v>>1)%4])}}h(-256,-33,171,21.95,9612657);for(let d=0;d<43;d++){let x=-340+d*3.92;u(x,-40+1.2*Math.sin(d*3.4),4.6+1.3*Math.sin(d),d%3?3563083:5603152),d%3!==1&&u(x+1.45,-35+.83*Math.cos(d),3.75,d%2?5603152:3563083)}h(-256,-26,168,4.6,14925458,.064);for(let d=-338;d<-172;d+=12)m(d,-28.8);h(-190,-2,39,43,9612657),h(-190,-2.6,42,5.2,14925458,.07),h(-210,-2,2.6,45,14925458,.08);for(let d of[-202,-190,-177]){for(let x of[-14,9]){h(d,x,11.8,14,16769452,.048),h(d,x,11.22,13.42,x<0?14067582:14858630,.066),h(d,x+8,4,4.3,14925458,.075);for(let y of[-1,1])f(d+4.17*y,x+7.53,2.9,!1,d===-190?15567513:12801097)}for(let x=0;x<6;x++)h(d-5+x*2,-2.55,1.88,3.8,15980716,.088);f(d,-22.3,10,!1,16033376)}for(let d of[-208.4,-196,-183.5,-171.8]){for(let x of[-22,-8,1,15]){if(x===15||x===-8){f(d,x-1,2.8,!0,16102565);continue}u(d,x,x===1?3.45:4.3,d<-190?3563083:5603152)}m(d,-4.7)}for(let d of[-202,-190,-177])p(d,-.36);for(let d of[-202,-177])_(d,-31,d===-202?12801097:2714224);g(-190,-21,34),h(-242,-2,63,43,9612657),h(-242,15,62,8,14925458,.059);for(let d=0;d<14;d++){let x=-272+d*4.65;u(x,-22+Math.sin(d*2),3.5+Math.sin(d),d%2?3563083:5603152),d%3===1&&u(x,-17,3.1)}for(let d of[-273,-212.2])for(let x=-16;x<=13;x+=4.5)u(d,x,4+Math.sin(x),3563083);for(let d=0;d<7;d++)u(-264+d*3,7+1.3*Math.sin(d),3.2,5603152);for(let d of[-1,1]){let x=-242+d*28;_(x,14,d===1?2714224:12801097),f(x,18,9),m(x-d*4,18);for(let y=0;y<4;y++)c(-242+d*(5+y*3.85),2.5,9.35,.31,5,.31,ee);for(let y=0;y<14;y++)c(-242+d*(4.2+y),5.2,9.35,.99,.28,2.4,y%2?2714224:st).rotation.x=.17}h(-308,-2,67,43,8693610);for(let[d,x]of[[-329,12],[-306,10],[-285,10]]){for(let y of[-1,1]){let v=d+y*(x-1.15);for(let R of[-17,-11,-5,1])R===1||R===-11?f(v,R,3.5,!0,16028009):u(v,R,3.4+Math.sin(R),R<0?3563083:5603152);for(let R=0;R<3;R++)c(d+y*(4.9+R*1.35),.48,18,1.13,.38,2.32,R%2?st:2714224);let N=d+y*6.32;c(N,1.65,17,.14,3.1,.14,ee);for(let R=-2;R<=2;R++)c(N+R*.79,3.15-.16*Math.abs(R),17,.79,.34,3.14,R%2?st:d===-306?2714224:12801097);m(d+y*3.1,18.9)}for(let y=-8;y<=8;y++)c(d+y*.93,11.56,-16.4,.9,.47,.53,y%2?st:2714224),c(d+y*.93,.61,5,.8,.22,.35,st);for(let y=0;y<12;y++)h(d+(y%2?-1:1)*(3+y%5),7+y*.76,1.17,.13,11071471,.49);g(d,-22,18)}for(let d of[-339,-318,-295,-274,-227,-216,-196,-183])f(d,20.75,5),m(d,20.57);for(let d of[-337,-331,-325,-291,-285,-279]){let x=2.5+1.2*Math.sin(d);c(d,.52,35,4.3,1.04,3,3754099);for(let y=-1;y<=1;y++)c(d+y*.99,1+x*.5,35,.74,x+.66*Math.cos(d+y),.74,y?7827900:7527133).rotation.z=-y*.26}for(let d of[-1,1])for(let x=d<0?3:0;x<7;x++){let y=-308+d*(26+2*Math.sin(x)),v=47+x*4;c(y,.48,v,2.35,.87,2.42,3622258),c(y,1.03,v,1.66,.25,1.72,x%2?8772318:12753919),c(y,1.71,v,1,1.3,1,5852815)}}var Ve={},Xe=5369838,As=7819746,Pn=14238835,we=16763986,Mn=2236472,Wn=[Pn,we,Xe,As,8439894,16744773],C2=[["run","Fashion Runway",-152,56,8,16,8],["fans","Front Row",-163,56,3,14,7],["mystery","The Mystery Claw",-134,49,9,9,6],["king","Royal Throne",-114,49,8,9,1],["disco","Disco Plaza",-125,67,18,8,15],["racer","Rainbow Racer",-329,-3,12,22,4],["spiral","Extreme Spiral",-306,-3,10,22,4],["raft","Family Raft",-285,-3,10,22,6],["mega","Mega Roller Coaster",-242,-3,32,22,16],["claw","Human Claw",-202,-14,7,10,4],["cake","Birthday Cake",-190,-14,7,10,5],["keys","Giant Keyboard",-177,9,7,10,6],["cannon","Human Cannon",-202,9,7,10,6],["bounce","Trampoline",-190,9,6,10,4],["sumo","Sumo Arena",-177,-14,5,10,2],["ufo","UFO Invasion",-308,54,33,23,16],["space","Zero Gravity",-222,54,51,23,30]];for(let[n,t,e,i,s,r,a]of C2)Ve[n]={id:n,title:t,x:e,z:i,w:s,d:r,cap:a,players:[],t:0,running:!1,mode:0,anim:[],theme:0};var zh=new Map;function Si(n,t,e,i,s,r,a=1){let o=e+"-"+a;zh.has(o)||zh.set(o,new li({color:e,transparent:a<1,opacity:a,depthWrite:a===1,roughness:.39,side:Vn}));let l=new Ie(t,zh.get(o));return n.add(l),l.position.set(i,s,r),l}function or(n,t,e,i,s,r,a,o=24){return Si(n,new xs(s,s,r,o),a,t,e,i)}function Ke(n,t,e,i,s,r,a=1){return Si(n,new zr(s,16,12),r,t,e,i,a)}function hi(n,t,e,i,s,r,a){return Si(n,new Br(s,r,7,44),a,t,e,i)}function Zh(n,t,e,i,s){let r=[];for(let l=0;l<t;l++)r.push(...e.map(c=>(Math.random()-.5)*c));let a=new sn;a.setAttribute("position",new ye(r,3));let o=new qa(a,new To({size:s,color:i,transparent:!0,opacity:.87}));return n.add(o),o}function R2(n,t){let{id:e,x:i,z:s,w:r,d:a}=n,o=n.root=gt(he,i,0,s),l=gt(t,i,0,s),c=(...x)=>J(l,...x),h=(...x)=>or(l,...x),u=(...x)=>Ke(l,...x),f=(...x)=>hi(l,...x);function p(x){n.anim.push(x)}function m(x,y,v,N,R,L){return Si(o,new Zn(N,R,L),9760511,x,y,v,.135)}function _(x,y,v,N){for(let R=-v;R<=v;R++)c(R*.85,x,y,.29,.29,.27,R%2?N:st)}if(e==="run"){o.scale.x=l.scale.x=1.28,o.scale.z=l.scale.z=1.18,c(0,.37,0,10,.74,26,ct),c(0,.76,0,6,.08,26,Me),c(0,4,-11,12,8,.6,Mn),wn(o,0,6,-10.4,9.3,2.1,["FASHION WEEK"],"#281623","#ffdeb1");for(let x of[-1,1]){c(x*3,.81,0,.13,.07,26,Mt),c(x*5,4,-10,1.2,8,.32,Me);for(let v=-8;v<=10;v+=3)u(x*4.4,.92,v,.19,we);let y=Si(o,new Ao(2.17,9,16),16769952,x*2,5,-2,.13);p(v=>{y.position.z=-7+14*(Nt(v%8/3)-Nt((v%8-5)/3)),y.rotation.z=x*.35+.24*Math.sin(v)}),c(x*4.4,8,-2,.75,.78,1,ct),c(x*4.4,7.6,-2,.68,.16,.85,we)}c(0,8,-10,9,.18,.23,ct);for(let x of[-1,1]){let y=x*3.9;c(y,1.45,11,.88,1.45,.79,ct),c(y,2.54,11,1,1,.9,st),c(y,3,11,1.13,.42,1,ct),c(y,2.48,10.46,1,.67,.36,ct);let v=Ke(o,y,2.91,10.25,.45,16776429);p(N=>v.visible=n.running&&!Ye&&N%8>4&&N%8<4.18)}}else if(e==="fans")for(let x=-3;x<=3;x++)c(0,.58,x*3,2.8,1.1,2.2,Me),c(-1.24,1.57,x*3,.4,1.66,2.22,Mn);else if(e==="mystery")U2(n,o,l);else if(e==="king"){c(0,.15,1,10,.3,10,Me);for(let x=0;x<3;x++)c(0,.3+x*.31,0,9-x*1.2,.32,7-x,Mt);c(0,3.7,-1.7,5,6,1,Mt),c(0,3.75,-1.2,4.36,5,.8,Me),c(0,1.32,0,5,1,3.5,Me);for(let x of[-1,1])c(x*2.35,1.87,0,.74,1.77,4,Mt),u(x*2.35,2.88,1.63,.51,we),c(x*4,4,-3,2,8,.4,Me);for(let x=-2;x<=2;x++){let y=7+Math.abs(x%2)*.44;c(x,y,-1.72,.82,1,.5,we).rotation.z=.78,u(x,y+.72,-1.72,.21,pe)}Si(o,new Ao(3,10,12),we,0,5,0,.095)}else if(e==="disco"){c(0,.23,0,33,.46,12,ct);for(let y=-7;y<=7;y++)for(let v=-2;v<=2;v++){let N=J(o,y*2,.49,v*2,1.92,.1,1.92,Pn);p(R=>N.material=Sn[Wn[(Math.floor(R*2)+y+10+v+n.theme*2)%6]]||N.material)}for(let y of Wn)c(0,.16,0,.1,.1,.1,y);let x=gt(o,0,6.4,-2);Ke(x,0,0,0,1.45,11586797);for(let y=0;y<48;y++){let v=y*be/12,N=Math.floor(y/12)*.58-.9;J(x,1.46*Math.cos(v)*Math.cos(N),1.45*Math.sin(N),1.46*Math.sin(v)*Math.cos(N),.39,.39,.39,Wn[y%6])}p(y=>x.rotation.y=y);for(let y of[-1,1]){c(y*15,2,-4,2.2,4,2,ct);for(let v of[1.1,2.8])f(y*15,v,-2.98,.61,.14,st)}}else if(e==="claw"){c(0,.7,0,11,1.4,7,Pn),c(0,4,-3.46,10,7,.3,4861281);for(let x of[-1,1])c(x*5,4,0,.38,7.4,7,we);c(0,8,-3,11,.8,1,Pn),_(8,3.52,5,Mt),m(0,4,3.31,10,6,.1),n.hook=gt(o,0,6.5,0),n.wire=J(o,0,7,0,.13,1,.13,st);for(let x of[-1,1])J(n.hook,x*.53,-.52,0,.19,1.27,.28,st).rotation.z=x*.55;c(4,.5,4,2.2,1,2,ct)}else if(e==="cake"){for(let x=0;x<3;x++){let y=5.66-x*1.62;h(0,1+x*1.63,0,y,1.87,16029596),h(0,1.89+x*1.63,0,y+.1,.34,st);for(let v=0;v<12;v++)u(y*.94*Math.cos(v*be/12),2.15+x*1.63,y*.94*Math.sin(v*be/12),.26,pe)}n.flames=[];for(let x=-1;x<=1;x++)c(x,6,0,.34,1.56,.34,Wn[x+2]),n.flames.push(Ke(o,x,6.98,0,.31,we))}else if(e==="keys"){n.keys=[],c(0,.25,0,11.8,.5,10,Mn);for(let x=0;x<12;x++){let y=(x%4-1.5)*2.78,v=(Math.floor(x/4)-1)*3,N=J(o,y,.81,v,2.61,.86,2.79,st);n.keys.push(N);let R=wn(N,0,.46,0,1.27,1.2,["QWERASDFZXCV"[x]],"#fff0cf","#31284a");R.rotation.x=-1.57}}else if(e==="cannon"){for(let y of[-1,1]){let v=h(-2,1.45,2+y*1.25,1.4,.4,Mt);v.rotation.x=1.57}let x=h(-2,2.63,2,1.51,5,Mn);x.rotation.z=-.58,h(-.62,4.75,2,1.78,.6,pe).rotation.z=-.58;for(let y=0;y<3;y++)h(3,.23+y*.09,-2,2.5-y*.68,.14,y%2?st:pe)}else if(e==="bounce"||e==="sumo"){if(h(0,.8,0,5.55,1.4,e==="sumo"?pe:di),h(0,1.56,0,5.1,.24,e==="sumo"?15381863:Mn),f(0,1.64,0,5.22,.43,e==="sumo"?Mt:Xe).rotation.x=1.57,f(0,1.7,0,3.55,.08,st).rotation.x=1.57,e==="bounce")for(let x of[-1,1])h(x*4.8,1.63,-3,1.4,2.54,Pn)}else e==="space"?(I2(n,o,l),o.scale.x=l.scale.x=1.48):P2(n,o,l);let g=e==="cake"?s-4:e==="ufo"?s+10:e==="mega"?s+22:e==="space"||e==="run"?s+15:e==="fans"?s+10:e==="disco"?s+6:s+a*.73;Jt(n.title,i,g,.45,()=>Qn(e));let d=eo.at(-1).node;d.dataset.play=e,d.classList.add("playSign"),n.label=d}function I2(n,t,e){let i=J(t,0,-.28,0,69,.55,48,1052204);i.material=new Jn({uniforms:{phase:{value:0}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec2 v;uniform float phase;
 float noise(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.545);}
 void main(){vec2 p=v-.5;float wave=p.y+.54*p.x+.044*sin(p.x*13.+phase);
 float f=exp(-7.*abs(wave))*(.5+.5*noise(floor(v*260.)));
 vec3 c=mix(vec3(.043,.047,.155),vec3(.295,.12,.54),f);
 c+=vec3(.025,.19,.36)*exp(-13.*abs(wave+.12));
 if(noise(floor(v*vec2(310.,190.)))>.993)c+=vec3(.6);
 gl_FragColor=vec4(c,1.);}`}),n.sky=i,Ke(t,0,0,0,1,8549605,.066).scale.set(26,10,18);for(let o=0;o<3;o++){let l=hi(t,0,.25,0,25+o*.77,.12,o===0?Xe:As);l.rotation.x=1.57,l.scale.y=.73}for(let o of[-1,1]){let l=Si(t,new Br(25,.115,8,72,Math.PI),8420044,0,.3,0);l.scale.y=.39,l.rotation.x=o*.56;for(let c=-2;c<=2;c++){let h=c*.41;J(e,o*26*Math.cos(h),.51,18.4*Math.sin(h),1.72,.94,2.7,5132931).rotation.y=-o*h,J(e,o*26*Math.cos(h),1,18.4*Math.sin(h),1.06,.12,2,Xe).rotation.y=-o*h}}n.planets=[[-14,3,-5,3.33,7882205],[0,3,3,2.28,1477059],[14,4,-4,3.03,15565649]];for(let[o,l,c,h,u]of n.planets){let f=gt(t,o,l,c);Ke(f,0,0,0,h,u);for(let p=0;p<3;p++)hi(f,0,0,0,h*(1.26+p*.11),.084,p===1?st:Xe).rotation.set(1.22,.32,.17);for(let p=0;p<10;p++)Ke(f,Math.cos(p*2.4)*h*.91,Math.sin(p*1.3)*h*.65,.51*h,.12+p%3*.1,st,.54);n.anim.push(p=>{f.position.y=l+.35*Math.sin(p*.53+o),f.rotation.z=.25*Math.sin(p*.3+o)})}n.hole=gt(t,-19,2.5,8),Ke(n.hole,0,0,0,2.03,393241);for(let o=0;o<6;o++){let l=hi(n.hole,.18*Math.sin(o),0,0,2.19+o*.26,.09,o%2?11170815:5557503);l.rotation.x=.5+o*.16}let r=Zh(n.hole,260,[8,7,2],12503807,.12),a=Zh(t,innerWidth<700?290:870,[66,13,39],16770046,.081);n.props=[];for(let o=0;o<7;o++){let l=gt(t,-24+o*8,2,11*(o%2?1:-1)),c=(...u)=>J(l,...u);if(o===0&&(c(0,0,0,1.55,.16,1.5,ct),c(0,.8,-.67,1.52,1.57,.18,As),c(0,-.45,0,.2,1,.2,st),c(0,-1,0,1.58,.16,.35,st)),o===1&&(c(0,0,0,1.82,.12,1.32,st),c(0,.72,-.6,1.79,1.36,.13,Mn),c(0,.71,-.51,1.59,1.14,.04,Xe)),o===2&&(or(l,0,0,0,.56,1.08,st),hi(l,.58,0,0,.37,.083,st),or(l,0,.55,0,.45,.04,ee)),o===3)for(let u=0;u<3;u++)c(u*.5,0,0,1,.05,1.48,st).rotation.z=u*.47;o===4&&(Ke(l,0,0,0,.98,st),c(0,0,.56,1.68,1.05,.88,Mn,.32)),o===5&&(c(0,0,0,1.28,1.38,.56,Pn),c(0,.42,0,2.26,.56,.62,Pn)),o===6&&Ke(l,0,0,0,1.23,7656391),n.props.push(l);let h=l.position.clone();n.anim.push(u=>{let{fly:f,until:p}=l.userData;if(f?.play?.id==="space"&&u<p&&n.running){let m=f.root.position;l.position.lerp(Gt((m.x-n.x+2)/1.48,m.y+1.2,m.z-n.z),.15),l.rotation.y=u;return}l.userData.fly=null,l.position.lerp(h,.14),l.position.y=2.72+1.04*Math.sin(u*.63+o),l.rotation.set(.22*u,.42*Math.sin(u),u*.37+o)})}n.anim.push(o=>{n.hole.rotation.z=o,r.rotation.z=o,a.rotation.y=.085*Math.sin(o*.2),i.material.uniforms.phase.value=o*.17})}var ml=!1;function so(){if(ml)return;ml=!0;let n=gt(he,0,0,0);J(n,-256,-.7,26,172,1,104,1974848),J(n,-256,-.13,-12,172,.24,64,15325642),J(n,-256,-.06,25,172,.14,10,4671065);for(let t=0;t<43;t++)J(n,-340+t*4,.05,25,2,.04,.17,st);for(let t of[20,30])J(n,-256,.06,t,172,.12,.51,we);A2(n),J(n,-136,-.11,58,68,.29,34,5324871),J(n,-136,.06,55,68,.11,29,4601150);for(let t=-168;t<-102;t+=4)J(n,t,.135,42,3.76,.05,.33,Mt);for(let t of Object.values(Ve))R2(t,n);Ko(n),Jt("ADVENTURE WORLD",-307,22,.4),Jt("COSMIC WORLD",-265,29,.4),Jt("Fashion Plaza \u2193",-158,28,.6,()=>an(6)),Jt("Shopping \u2191",-164,38,.6,()=>an(5)),Jt("Zero Gravity \u2193",-230,28,.6,()=>an(8)),Jt("Adventure \u2191",-245,32,.6,()=>an(7)),cr()}var Dd=["racer","spiral","raft"];function sl(n,t,e,i,s=1){return Si(n,new Co(t,144,e,10,t.closed),i,0,0,0,s)}function P2(n,t,e){let i=(...a)=>J(e,...a),s=(...a)=>or(e,...a),r=(a,o=!1)=>new Vi(a.map(l=>Gt(...l)),o);if(n.id==="mega"){n.track=r([[-15,2,16],[14,2,16],[26,4,12],[28,7,2],[22,13,-13],[11,17,-16],[6,16,-15],[1,3,-13],[-4,2,-12],[-9,7,-11],[-4,12,-10],[1,7,-9],[-4,2,-8],[-21,3,-8],[-27,7,-3],[-24,9,6],[-15,8,8],[-11,6,3],[-16,4,-2],[-23,3,1],[-26,2,11]],!0),sl(e,n.track,.48,Mn),sl(e,n.track,.26,pe);for(let a=0;a<112;a++){let o=n.track.getPointAt(a/112),l=n.track.getTangentAt(a/112),c=Gt(-l.z,0,l.x).normalize();if(rn(e,o.clone().addScaledVector(c,-1.45),o.clone().addScaledVector(c,1.45),.24,we),a%4===0&&rn(e,o,Gt(o.x,.01,o.z),.32,3765880),a>=96&&a<=102){let h=hi(e,...o.clone().add(Gt(0,1.87,0)).toArray(),3.35,.28,a%2?Pn:Xe);h.lookAt(h.position.clone().add(l))}}for(let a=0;a<18;a++){let o=a*be/18,l=10+9*Math.cos(o),c=3+5*Math.sin(o);i(l,1.65,c,.42,3.3,.42,ee),Ke(e,l,3.7,c,1.44,a%2?ln:6657105)}s(10,.1,3,8,.24,6081235),s(10,.3,3,3.2,.3,ln);for(let a of[-1,1])i(a*17,2.32,18,.67,4.32,.67,Mn),i(a*17,4.44,18,2,.44,2,we);i(0,.48,17,37,1,6,ee),wn(t,0,1.3,19.94,14,1.8,["SKYLINE   EXPRESS"],"#32253e","#ffdc9a"),n.cars=Array.from({length:8},(a,o)=>{let l=gt(t,0,0,0);J(l,0,.62,0,4,.65,3.21,o%2?Pn:pe,.22),J(l,0,1.19,-1.34,4,1.25,.39,Mn,.12);for(let c of[-1.85,1.85])J(l,c,1.18,0,.32,1.14,3.15,we);return l.bar=J(l,0,2.4,1,3.74,.19,.2,ct),l})}else if(n.id==="ufo"){s(0,.15,0,22,.4,4274535,48);for(let o of[10,12,19,21])hi(e,0,.43,0,o,.14,o>13?As:Xe).rotation.x=1.57;for(let o=0;o<12;o++){let l=o*be/12;i(20*Math.cos(l),1.3,20*Math.sin(l),2.2,2.6,2.2,Mn),i(20*Math.cos(l),2.7,20*Math.sin(l),1.88,.3,1.88,Xe)}n.ship=gt(t,0,10,0),or(n.ship,0,0,0,16,.8,7896508,64),Ke(n.ship,0,.3,0,1,8317695,.32).scale.set(12,6,12);for(let o of[11,15,16])hi(n.ship,0,.6,0,o,.23,Xe).rotation.x=1.57;for(let o=0;o<24;o++)Ke(n.ship,14*Math.cos(o*be/24),.6,14*Math.sin(o*be/24),.5,o%2?we:As);for(let o=0;o<8;o++){let l=o*be/8,c=J(n.ship,7*Math.cos(l),1,7*Math.sin(l),2,1,1,Mn);c.rotation.y=-l,J(n.ship,c.position.x,1.6,c.position.z,1.4,.2,.88,Xe).rotation.y=-l}n.ray=Si(t,new xs(5,10,1,32),Xe,0,5,0,.2);for(let o=0;o<3;o++)hi(e,-25,5,-6+o,5,.35,o%2?As:Xe);Zh(t,260,[46,19,36],Xe,.18)}else{let a=n.id==="racer",o=n.id==="spiral";i(0,.06,0,n.w*2,.1,43,16241049),i(0,.26,12,n.w*2-.4,.42,15,4836309,.18),i(0,11,-14,16,.8,5,16748619);for(let l of[-7,7])for(let c of[-15,-12])i(l,5.5,c,.55,11,.55,Mn);for(let l of[-8,8]){i(l,3,16,.44,5.6,.48,ee);for(let c=0;c<6;c++){let h=c*be/6;rn(e,Gt(l,6,16),Gt(l+2.5*Math.sin(h),5,16+2.5*Math.cos(h)),.63,ln)}}i(-8,3.1,4,2,6,1,8184815);for(let l=0;l<6;l++){let c=J(t,-8,3,4.6,1.95,.18,.16,st);n.anim.push(h=>c.position.y=6-(h*4+l)%6)}n.paths=Array.from({length:a?4:1},(l,c)=>{let h=(c-1.5)*4.2,u=a?[[h,11,-12],[h,10,-7],[h,5,-2],[h,4,3],[h,1,8],[h,.5,13]]:o?[[0,11,-12],...Array.from({length:30},(p,m)=>[6*Math.sin(m*.43),10-m*.26,-3-6*Math.cos(m*.43)]),[6,2,4],[0,.5,13]]:[[0,11,-12],[-4,9,-7],[4,6,-1],[-4,3,6],[0,.5,13]],f=r(u);sl(o?t:e,f,o?1.95:a?1.43:3.3,o?Xe:Wn[c],o?.26:1),sl(e,f,.63,6016741);for(let p=0;p<9;p++){let m=Ke(t,0,0,0,.19,st);n.anim.push(_=>{m.position.copy(f.getPointAt((p/9+_*.29)%1)),m.position.y+=o?.68:a?1.45:3.3})}return f}),n.float=hi(t,4,.75,15,a?1.3:3.36,.64,we),n.float.rotation.x=1.57}}function L2(n){let t=n.t;if(n.cars){let e=t<11?.24*Nt(t/11):.24+.76*Nt((t-12)/21);n.cars.forEach((i,s)=>{let r=(1+e+(13-s*3.65)/n.track.getLength())%1,a=n.track.getTangentAt(r);i.position.copy(n.track.getPointAt(r));let o=Gt(0,1,0),l=Gt().crossVectors(o,a).normalize();i.position.z<-7&&i.position.x<2&&i.position.x>-10&&(l=Gt(0,0,1).cross(a).cross(a).normalize().negate()),i.quaternion.setFromRotationMatrix(new Ee().makeBasis(l,Gt().crossVectors(a,l),a)),i.bar.position.y=2.94-1.18*(Nt(t)-Nt(t-33))})}if(n.ship){let e=Nt((t-5)/3)-Nt((t-12)/3),i=Nt(t/4)-Nt((t-15)/4);n.ship.position.set(10*e*Math.sin(t*.65),10+e*5,6*e*Math.cos(t*.65)),n.ship.rotation.y=t*.45,n.ray.visible=n.running&&e<.1,n.ray.scale.y=10,n.ray.rotation.y=t,n.ship.children[0].visible=!n.inside&&(!n.players.length||i>.94),n.ship.children[1].visible=!n.inside,n.lift=i}if(n.id==="raft"){let e=Nt(t/6),i=n.paths[0].getPointAt(e);n.float.position.copy(i),n.float.position.y+=3.56-2.5*Nt((e-.86)/.14)}}function D2(n,t,e){let i=n.t,s=t.play,r=s.slot,a=(r%4-1.5)*3,o=14+Math.floor(r/4)*2,l=.6,c=0,h=0,u=0,f=.25,p=0;if(n.cars){let m=n.cars[r>>1],_=Gt(r%2?1:-1,1.13,0).applyQuaternion(m.quaternion).add(m.position),g=Nt(i)-Nt(i-34);a=_.x,l=.99+(_.y-.99)*g,o=_.z+3*(1-g),p=1.42*g,f=i>12&&i<30?2.65:.6,t.root.quaternion.copy(m.quaternion),s.size=.8}else if(n.ship){let m=r*2.4,_=2+Math.sqrt(r)*1.85,g=n.lift||0;if(a=_*Math.sin(m+i*.35*g)+n.ship.position.x,o=_*Math.cos(m+i*.35*g)+n.ship.position.z,l=.55+g*(n.ship.position.y+1.6+Math.sin(m+i)),u=g*.45*Math.sin(i+m),h=i*g,f=g*1.91,!s.alien){s.alien=gt(s.props,0,3.65,0);for(let d of[-1,1])J(s.alien,.34*d,.33,0,.1,.72,.1,ln),Ke(s.alien,.34*d,.75,0,.22,9633584)}s.alien.visible=!!s.alienMode}else{let m=n.id==="racer",_=n.id==="raft",g=r*be/6,d=Nt(i/(6+(m?r*.12:_?0:r*.6))),x=n.paths[m?r:0].getPointAt(d),y=_?3.64:m?1.44:.72,v=Nt((i-(m||_?6.5:8))/1);a=x.x+(_?2.08*Math.cos(g):0),o=x.z+(_?2.08*Math.sin(g):0),l=x.y+y,!m&&!_&&(a+=(r-1.5)*2.4*(1-Nt(d*6))),!m&&!_&&(a+=(r-1.5)*2.4*Nt((d-.8)*5)),_&&d>.86&&(l-=2.5*Nt((d-.86)/.14)),l=.55+(l-.55)*(1-v)*1,o-=v*25,p=1.3*(1-v),f=d>0&&d<1?2.4:.5,d===1&&!s.splashed&&(Ds(n,a,1,o,32,12778239),s.splashed=!0)}return[a,l,o,c,h,u,f,p]}var Jh=["Giant Potion","Mini Potion","Dinosaur","Alien","Robot","Ghost","Giant Head","Rainbow","Angel Wings","Mystery Crown","Floating Cloud","Mini UFO","Rainbow Halo","Galaxy Halo","Flower Hat","Dinosaur Pet","Mystery Pet","Giant Balloon","Magic Cape"];function U2(n,t,e){J(e,0,.1,0,17,.28,15,Mn),J(e,0,2,0,15,3.6,9,Pn),J(e,0,6,-4.5,15,10,.55,3744589);for(let i of[-1,1])for(let s of[-4,4])J(e,i*7.2,6,s,.5,11,.54,we);Si(t,new Zn(14,7,.12),Xe,0,7,4,.1),wn(t,0,11,-3.95,14,2,["THE MYSTERY CLAW"],"#3d1438","#ffe8ad"),J(e,5,1.8,4.5,3,2.3,.35,ct),n.boxes=[];for(let i=0;i<15;i++){let s=(i%5-2)*2.5,r=(Math.floor(i/5)-1)*2.5,a=Wn[i%6],o=gt(t,s,4.25,r);n.boxes.push(o),i%2?Ke(o,0,0,0,.77,a):(J(o,0,0,0,1.44,1.24,1.4,a),J(o,0,0,0,.23,1.36,1.44,we),J(o,0,.52,0,1.57,.28,1.56,st))}n.grip=gt(t,0,9,0),or(n.grip,0,0,0,.6,.55,we);for(let i of[-1,1])J(n.grip,i*.68,-.64,0,.22,1.46,.28,st).rotation.z=i*.44;for(let i=-6;i<=6;i++){let s=Ke(t,i,3.28,4.54,.18,Xe);n.anim.push(r=>s.visible=Math.sin(i+r*6)>-.45)}n.col=n.row=0}function N2(n){let t=n.t,e=n.boxes[n.col+2+5*(n.row+1)],i=n.col*2.5,s=n.row*2.5,r=Nt((t-2.6)/1.5),a=Nt((t-4.8)/1.1),o=Nt(t/1.35)-Nt((t-1.35)/1.25);if(n.grip.position.set(i+(5-i)*(r-a),9-3.45*o,s+(4-s)*(r-a)),t>1.35&&t<5.95?e.position.set(i+(5-i)*r,7.7-3.45*o-6*Nt((t-4.1)/.7),s+(5-s)*r):e.position.set(i,4.25,s),t>=4.8&&n.winner){let l=n.winner;n.winner=null,Ds(n,5,2,5,44)}}window.mysteryShelf=(n,t)=>{if(!n||n!==te())return;let e=Ft.uid(n),i=Ft.member()&&e===Ft.current();openPanel(),add(content,"small",i?"MY MYSTERY COLLECTION":"TEMPORARY \xB7 THIS VISIT"),add(content,"h2",t!=null?"\u2605 "+Jh[t]:"Mystery Collection");let s=async r=>{if(i)try{await Ft.save("magic",{id:r})}catch(a){Ft.toast(a.message);return}else n.previewMagic=r;dialog.close(),Oe(0)};for(let r of i?Ft.all("mystery").filter(a=>a.author===e).map(a=>a.data.pick):n.demoPrizes||[])Ht(content,(r<8?"Transform \xB7 ":"Equip \xB7 ")+Jh[r],()=>s(r)).className="chip";Ht(content,"Unequip \xB7 Restore Original",()=>{i||delete n.previewMagic,i?s(-1):(dialog.close(),Oe(0))}).className="chip"};window.magicTick=n=>{let t=n.previewMagic??Ft.one("magic",Ft.uid(n))?.pick??-1;if(n.magicScale=t===0?n.seat||["mega","claw","mystery","racer","raft","king","fans"].includes(n.play?.id)?1.14:2:t===1?.5:1,t===n.magicId&&n.magicLook===n.lookKey){n.charm&&(n.charm.position.y=.06*Math.sin(bi*3));return}n.magicId=t,n.magicLook=n.lookKey,n.charm?.removeFromParent(),n.charm=null;for(let[r,a]of n.oldMaterials||[])r.material.dispose(),r.material=a;if(n.oldMaterials=[],t<0)return;[5,7].includes(t)&&n.body.traverse(r=>{r.isMesh&&(n.oldMaterials.push([r,r.material]),r.material=r.material.clone(),t===5?(r.material.transparent=!0,r.material.opacity=.42):r.material.color.setHex(Wn[n.oldMaterials.length%6]))});let e=n.charm=gt(n.body,0,0,0),i=(...r)=>J(e,...r),s=(...r)=>Ke(e,...r);if(e.name="garment",[2,3,4,6].includes(t)){let r=t===2?ln:t===3?9760625:t===4?8491446:16775149,a=t===6?1.58:1.15;i(0,1.8,0,a,a,a,r,.16);for(let o of[-1,1])i(o*a*.22,1.88,a*.51,.145,t===3?.31:.17,.07,ct),t===3&&(i(o*.38,2.57,0,.08,.59,.08,r),s(o*.38,2.9,0,.13,Pn));if(t===2){i(0,1.52,.68,.95,.38,.63,r);for(let o=0;o<5;o++)i(0,2.41-o*.39,-.46-o*.14,.27,.29,.32,we).rotation.x=.7;i(0,.62,-.8,.44,.42,1.16,r)}t===4&&(i(0,1,0,.84,.7,.71,r),i(0,1,.39,.38,.22,.09,Xe))}if(t===8)for(let r of[-1,1])for(let a=0;a<6;a++)i(r*(.52+a*.2),1.1+a*.16,-.39,.28,1.5-a*.14,.23,a%2?st:we).rotation.z=-r*.56;if(t===9)for(let r=-2;r<=2;r++)i(r*.23,2.42,0,.23,r%2?.42:.67,.82,we);if(t===10)for(let r=-2;r<=2;r++)s(r*.31,0,0,.43,st);if(t===11&&(or(e,0,2.77,0,.77,.18,As),s(0,2.85,0,.39,Xe)),t===12||t===13||t===14)for(let r=0;r<14;r++)s(.69*Math.sin(r*be/14),2.64,.69*Math.cos(r*be/14),t===14?.28:.105,t===13?10984703:Wn[r%6]);if(t===15||t===16){i(1,.46,0,.74,.8,.67,t===15?ln:Pn);for(let r of[-1,1])i(1+.15*r,.58,.35,.09,.12,.08,ct);for(let r=0;r<3;r++)i(1,.91-r*.2,-.25*r,.2,.22,.23,we)}if(t===17&&(i(.69,2.3,0,.035,3,.035,st),s(.69,3.85,0,.84,Pn)),t===18)for(let r=0;r<7;r++)i(0,1.28-r*.19,-.42-r*.05,.82+r*.12,.24,.13,r===6?we:As)};var ve=null,Ye=matchMedia("(prefers-reduced-motion: reduce)").matches,Ms,Jr=!1,Kr=innerWidth<750?"Medium":"High",Fo=0,qe=Vt("arcade"),$h=n=>Math.max(0,Math.min(1,n)),Nt=n=>$h(n)**2*(3-2*$h(n)),qo=n=>n.x+n.w>re.left&&n.x-n.w<re.right&&-.6*(n.z+n.d)-1<re.top&&-.6*(n.z-n.d)+8>re.bottom;window.loadZones=(n,t)=>{n-t/2<-103&&so()};function ar(n=440,t=.12){if(!Qr||!Jr||!Ms||document.hidden||!no)return;let e=Ms.createOscillator(),i=Ms.createGain(),s=Ms.currentTime;e.type="sine",e.frequency.value=n,i.gain.setValueAtTime(.047*Qr,s),i.gain.exponentialRampToValueAtTime(1e-4,s+t),e.connect(i),i.connect(Ms.destination),e.start(),e.stop(s+t)}function Ud(){Jr=!Jr,Jr?(Ms??=new AudioContext,Ms.resume(),ar()):Ms?.suspend()}function Ht(n,t,e){let i=add(n,"button",t);return i.onclick=e,i}function F2(n){Kr=n,window.detailRatio={High:1.65,Medium:1.1,Low:.78}[n],window.frameMS={High:33,Medium:50,Low:67}[n],Us()}Vt("settings").onclick=()=>{openPanel(),add(content,"h2","Play settings"),G2(content);for(let n of["High","Medium","Low"])Ht(content,n,()=>{F2(n),dialog.close()},"chip").className="chip";Ht(content,"Sound \xB7 "+(Jr?"On":"Off"),()=>{Ud(),dialog.close()}).className="chip",Ht(content,"Reduce motion \xB7 "+(Ye?"On":"Off"),()=>{Ye=!Ye,dialog.close()}).className="chip"};function Yo(n){n.body.rotation.set(0,0,0),n.body.scale.setScalar(n.profile.manager?1.78:1.5);for(let t of[...n.legs,...n.arms])t.rotation.set(0,0,0);n.poseY=0,n.body.position.set(0,0,0)}function lu(n){if(!n.play)return;let t=n.play,e=Ve[t.id];if(e.players=e.players.filter(i=>i!==n),t.id!=="space"&&e.x<-170){let i=xn.filter(s=>s.x<-168&&!s.owner).sort((s,r)=>Math.abs(s.x-e.x)-Math.abs(r.x-e.x))[0];i&&(n.cell.owner=null,n.cell=i,i.owner=n)}t.heart?.remove(),t.props.removeFromParent(),n.root.quaternion.identity(),n.play=null,Yo(n),n.action="idle",n.wait=22,n.root.position.set(n.cell.x,ws(n.cell.x,n.cell.z),n.cell.z),e.players.length||(e.running=!1,e.t=0,e.selected=null,e.grabTime=null,e.holding=null,bn===e&&(bn=null)),e.winner===n&&(e.winner=null),e.holding===n&&(e.holding=null,e.grabTime=null),ve===e&&Ti()}function O2(n,t,e=!1){so();let i=Ve[t];if(n.play?.id===t){i.selected=n,to(t);return}if(!e){ji("Wait for the next round or free a place");return}lu(n),Yi(n),n.next&&(n.next.owner=null,n.next=null),Object.assign(n,{manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:30}),n.icon.textContent="",Yo(n);let s=n.play={id:t,phase:"Entering",transition:0,props:gt(n.root,0,0,0),from:n.root.position.clone(),velocity:new H,delay:i.t,rot:0};if((Math.abs(s.from.x-i.x)>i.w+6||Math.abs(s.from.z-i.z)>i.d+6)&&s.from.set(i.x,.2,i.z+Math.min(8,i.d)),t==="sumo"){let r=Ke(s.props,0,1.18,0,1.36,15644801);r.scale.y=.89,hi(s.props,0,.85,0,1.27,.19,i.players.length?pe:Mn).rotation.x=1.57}if(t==="cannon"){s.chute=gt(s.props,0,5,0);for(let r=-3;r<=3;r++){let a=r*.38;J(s.chute,Math.sin(a)*2,Math.cos(a)*2,0,.92,.49,2.2,Wn[r+3]||pe).rotation.z=-a}for(let r of[-1,1])rn(s.chute,Gt(r*2,.85,0),Gt(r*.48,-3,0),.057,st)}t==="fans"&&(s.heart=add(Yt,"span","\u2665","heart")),i.players.length||(i.t=0,i.changed=0,i.blown=void 0,i.turn=0,i.mode=0,i.grabTime=null,i.hookX=0,i.caught=null),i.players.push(n),i.selected=n,s.slot=Array.from({length:i.cap},(r,a)=>a).find(r=>!i.players.some(a=>a.play.slot===r)),!e&&(je=null,ol=null,Bt.classList.remove("choosing"),tn(),to(t,!qo(i)),i.running&&ia(i),ar(530),ji(n.name+" \xB7 "+i.title),Oe(0))}window.joinPlay=(n,t)=>{n===te()&&Qn(t)};function Nd(n,t){if(!(n>-102||!ml))return Object.values(Ve).filter(e=>Math.abs(n-e.x)<=e.w+.5&&t>=e.z-e.d-3&&t<=e.z+e.d).sort((e,i)=>Math.hypot(n-e.x,t-e.z)-Math.hypot(n-i.x,t-i.z))[0]}window.dropPlay=(n,t,e,i)=>{if(i.dest)return!1;let s=Nd(t,e);return s?(window.joinPlay(n,s.id),!0):!1};window.inspectPlay=n=>{let t=Yt.getBoundingClientRect(),e=re.left+(n.clientX-t.left)/t.width*(re.right-re.left),i=(-.8-re.top+(n.clientY-t.top)/t.height*(re.top-re.bottom))/.6,s=Nd(e,i);s&&Qn(s.id)};var k2=Vt("go").onchange;for(let n of Object.values(Ve))Vt("go").add(new Option(n.title,"play-"+n.id));Vt("go").onchange=n=>{if(!n.target.value.startsWith("play-"))return k2(n);let t=n.target.value.slice(5);n.target.selectedIndex=0,Qn(t)};var z2=()=>Ne.filter(n=>Ft.born(Ft.uid(n))).map(n=>n.name).join(" & "),zo=[];function Ds(n,t,e,i,s,r){if(!Ye)for(let a=0;a<s/(Kr==="High"?1:Kr==="Medium"?2:4)&&zo.length<90;a++){let o=J(n.root,t,e,i,.18,.27,.1,r??Wn[a%6],0);zo.push({m:o,s:n,v:Gt(Math.random()*8-4,3+Math.random()*5,Math.random()*6-3),life:.9})}}function B2(n){let t=n.grabTime==null?-1:n.t-n.grabTime;t>=1&&!n.holding&&t<1.6&&(n.holding=n.players.find((a,o)=>Math.abs(o*2-3-n.hookStart)<.85));let e=Nt((t-2)/1.2),i=t<0?n.hookX||0:n.hookStart*(1-e)+4*e,s=4*e,r=6.5-2.08*(Nt(t)-Nt(t-1))+Nt(t-1)-3.25*Nt(t-3.2);if(n.hook.position.set(i,r,s),n.wire.position.set(i,(8+r)/2,s),n.wire.scale.y=8-r,t>=4.22){let a=n.holding;n.holding=null,n.grabTime=null,a?Ds(n,4,2,4,18):ji("Try lining up the claw above a colleague")}}window.animateZone=n=>{if(Fo+=n,V2(n),!!ml){for(let t of Object.values(Ve)){if(!qo(t)&&!t.running&&!t.room?.start)continue;let e=t.t;zd(t);for(let i of t.anim)i(t.players.length?t.t:Ye?0:Fo);if(t.keys)for(let i of t.keys)i.position.y=.81,i.material=Sn[st];if(t.flames&&(t.lastCheck==null||Fo-t.lastCheck>10)&&(t.lastBirthday=z2(),t.lastCheck=Fo,t.label.textContent=t.lastBirthday?"Happy birthday \xB7 "+t.lastBirthday:t.title),t.flames)for(let i of t.flames)i.visible=!(t.t-t.blown<4);t.id==="claw"&&B2(t),ve===t&&t.running&&["run","disco","space"].includes(t.id)&&Math.floor(e*2)!==Math.floor(t.t*2)&&ar([220,330,440,277,370,330,494,415][Math.floor(t.t*2)%8],.23),H2(t,e)}for(let t=zo.length-1;t>=0;t--){let e=zo[t];if((e.life-=n)<=0||!qo(e.s)){e.m.removeFromParent(),zo.splice(t,1);continue}e.v.y-=14*n,e.m.position.addScaledVector(e.v,n),e.m.rotation.z+=n*7}}};window.animatePlayer=(n,t)=>{let e=n.play;if(!e)return;let i=Ve[e.id],s=i.players.indexOf(n),r=n.body,a=n.root.position;if(e.phase==="Exiting"){let S=Nt((e.transition+=t)*2.8);a.copy(e.from),a.z+=S*2,a.y+=Math.sin(S*Math.PI),e.size=1-S,S>=1&&lu(n);return}if(e.heart&&!qo(i)&&(e.heart.hidden=!0),!qo(i)&&!i.running&&e.phase!=="Entering")return;let o=i.t,l=o+s*1.47,c=s%2?1:-1,h=i.players.length,u=0,f=0,p=0,m=0,_=0,g=0,d=0,x=.15,y=0,{sin:v,cos:N,abs:R,PI:L}=Math;switch(e.size=1,i.id){case"racer":case"raft":case"spiral":case"mega":case"ufo":[u,f,p,m,_,g,x,d]=D2(i,n,e.slot);break;case"mystery":u=(e.slot-2.5)*2.38,p=6.1,f=.22,x=i.running?1.1:.32;break;case"run":{let S=o-8*(i.running?e.order:s);if(f=.82,p=-7,u=c*3.12,p+=Math.floor(s/2)*3.2,S>=0&&S<8){let I=Nt(S/.48)-Nt((S-7.52)/.48);u=u*(1-I)+.24*v(S*5),p=p*(1-I)+I*(-7+14*(Nt(S/3)-Nt((S-5)/3)));let q=S>3&&S<5;_=L*2*Nt((S-3)/1.6)+L*Nt((S-4.7)/.45)-L*Nt((S-7.5)/.5),g=q?.21*v(S*4):.09*v(S*6),d=q?.18:.57*v(S*9),x=q?1.28:.22,f+=.1*R(v(S*9))}let b=Nt((o-(i.room?.count||h)*8)/1.3)-Nt((o-(i.room?.count||h)*8-3)/1.4);u=u*1.28*(1-b)+(s%4-1.5)*2*b,p=p*1.18*(1-b)+(7-Math.floor(s/4)*3)*b,m=b*.6*v((o-h*8)*2),x+=b;break}case"fans":p=s*3-9,f=1.14,_=1.2,d=1.35,x=1.3,y=.42*v(8*l),e.heart.hidden=v(l*2)<.1,Un(e.heart,i.x,5+v(l*2),i.z+p);break;case"king":f=1.8,d=1.32,p=.45,x=.6,y=.52*v(o*4);break;case"disco":u=(s%5-(Math.min(h,5)-1)/2)*5,f=.55+.52*R(v(l*4)),p=Math.floor(s/5)*3.6-3.6,g=.27*v(l*4),_=e.mode===0?v(l*3):.35,x=1.7+v(l*3),d=.6*v(l*5),e.mode===1&&(u+=v(l*3)),e.mode===2&&(y=v(l*4));break;case"claw":u=s*2-3,f=1.4,n===i.holding&&(u=i.hook.position.x,f=i.hook.position.y-3,p=i.hook.position.z,g=.13*v(o*6));break;case"cake":{let S=(o*.48+s)%4,b=1-N(S*L/2);f=2+1.63*b+R(v(S*L))*.56,u=(4.8-b*1.63)*v(l),p=(4.8-b*1.63)*N(l),d=.3*v(o*6),x=1;break}case"keys":{let S=o*1.75+s*2,b=Math.floor(S)%12,I=S%1,q=i.keys[b],M=i.keys[(b+1)%12];u=q.position.x+(M.position.x-q.position.x)*Nt(I),p=q.position.z+(M.position.z-q.position.z)*Nt(I),f=1.04+2.24*v(I*L),I<.24&&(q.position.y=.62,q.material=Sn[Wn[b%6]]||Sn[Pn],e.key!==b&&(ve===i&&i.running&&ar(260*2**(b/12)),e.key=b)),x=1;break}case"cannon":{let S=$h((o-5*(i.running?e.order:s))/5);u=-2+5*Nt(S),f=2.7+9*v(S*L)-2.2*S,p=2-4*S,g=S<.5?-2*L*Nt(S*2):.12*v(o*5),e.chute.visible=S>.5&&S<.99,x=2.3,i.running&&S>0&&S<.58&&t&&Ds(i,u,f,p,2,Wn[Math.floor(o*12)%6]),S===0&&s&&(u=-4+2*(s%4),p=5+Math.floor(s/4)*2,f=.3,x=.25),S===1&&(u=3-s*.94,p=-3,x=.2);break}case"bounce":{let S=i.running?l*.65%1:0,b=v(S*L);u=c*(2+2.8*(1-N(l*.65*L))/2),p=s>1?1.8:-2.6,f=1.72+(R(u)-2)*.46+6*b,m=L*2*Nt((S-.17)/.64),x=2*b;break}case"sumo":{let S=o%3;u=c*(h===1?2:1.21+2*R(N(o*L/3))),f=1.72,_=-c*1.47,g=h<2?0:-c*1.39*(Nt((S-1.5)*3)-Nt((S-2.1)*2)),x=1.35,h>1&&S>1.46&&S<1.55&&i.running&&t&&Ds(i,0,3,0,4,we);break}case"space":{s=e.slot,l=o*(.81+.016*s)+s*2.399;let S=l*.39+s*2.31;if(u=((s+3)%6-2.5)*7+3*v(S),p=((Math.floor(s/6)+2)%5-2)*5+2*N(S),f=5+2.6*v(S),g=.54*v(l)+l*.38,m=.33*N(l),x=1.24,_=.48*v(S),(e.mode===1||e.mode===2)&&(u=(s%6-(Math.min(h,6)-1)/2)*4,p=Math.floor(s/6)*5-10,g=m=0,f=.45+(e.mode===1?5*R(v(l*.89)):0),d=.28*v(l*4)),e.mode===3&&(x=1.5+v(l*4),d=.8*N(l*4),g=l*1.64,m=.44*v(l*2)),e.mode===4&&i.running){let b=(o-(i.changed||0)+s)%7,I=18*(1-Nt(b/4));u=-19+I*N(b*3),p=8+I*.35*v(b*3),f=3+I*.46*v(b*3)+I*.36,g=b*4,e.size=1-Nt(b-3),b>4&&(e.size=Nt(b-4),u=19-20*Nt((b-4)/3),p=8,f=3+6*v((b-4)*L/3))}if(e.mode===5){let[b,I,q,M]=i.planets[s%3];u=b+(M+3)*N(l),p=q+(M+3)*v(l),f=I+1+2*v(l),g=l}if((e.mode===2||!i.running)&&(u=(s%6-(Math.min(h,6)-1)/2)*4.2,p=Math.floor(s/6)*4-2,f=.6,g=m=_=0),u*=1.48,e.origin){let b=Nt((o-i.changed)/1.1);u=u*b+(e.origin.x-i.x)*(1-b),f=f*b+e.origin.y*(1-b),p=p*b+(e.origin.z-i.z)*(1-b),b===1&&(e.origin=null)}if(i.running||(e.drift=null),!Ye&&i.running&&t){let b=Gt(u,f,p);e.drift??=b.clone();let I=Math.min(t,.05);e.velocity.addScaledVector(b.sub(e.drift),I*92).multiplyScalar(Math.exp(-14*I)),e.drift.addScaledVector(e.velocity,I),e.mode!==4?(u=e.drift.x,f=e.drift.y,p=e.drift.z):e.drift.set(u,f,p)}else e.drift&&!Ye&&e.mode!==4&&(u=e.drift.x,f=e.drift.y,p=e.drift.z);break}}let B=gn||Ye?1:Nt((e.transition+=t)*2);e.phase=B<1?"Entering":i.running?"Playing":"Ready",a.set(i.x+u,f,i.z+p),B<1&&(a.lerp(e.from,1-B),a.y+=v(L*B)*1.3),r.position.y=(r.userData.lift||0)*(n.profile.manager?1.78:1.5),r.rotation.set(Ye?0:m,_,Ye?0:g);for(let S=0;S<2;S++){let b=S?-1:1;n.legs[S].rotation.x=d*(i.id==="fans"||i.id==="king"||i.id==="mega"||Dd.includes(i.id)?-1:b),n.arms[S].rotation.x=-x+b*d*.36,n.arms[S].rotation.z=b*(.16+y)}};var No=[];function V2(n){if(n){for(let t=No.length-1;t>=0;t--){let e=No[t];e.scale.multiplyScalar(Math.exp(-3.5*n)),e.scale.x<.09&&(e.removeFromParent(),No.splice(t,1))}if(!(Ye||Kr==="Low"||No.length>45))for(let t of Ne){let e=t.body.userData.shoe;if(![9,10,14,17,19].includes(e)||t.hit.hidden||!t.next&&!(t.play?.id==="run"&&Ve.run.running))continue;let i=t.root.position;if(!(t.lastPrint&&t.lastPrint.distanceTo(i)<.39)){t.lastPrint=i.clone();for(let s of[-1,1]){let r=e===17?Wn[Math.floor(Fo*7)%6]:e===9?we:Xe,a=J(he,i.x+s*.28,i.y+.04,i.z,.21,.042,.34,r,0);a.rotation.y=t.body.rotation.y,No.push(a)}}}}}var Qr=.65,bn=null;function to(n,t=!1){so();let e=Ve[n];ve!==e&&(bn=null),ve=e,qe.hidden=!1,e.running&&t?ia(e):t&&(document.body.classList.contains("mobileWorld")?$e(e.x,2-e.z*.6,23):cu(e)),Ti()}function cu(n){$e(n.x,(n.id==="mega"?6:3)-n.z*.6,Math.max(n.w*2.18,ze*(n.d*1.32+10)),!0)}window.focusPlayerGame=n=>{if(n.play){let t=Ve[n.play.id];t.selected=n,to(t.id)}};window.changeZone=n=>{bn=null,ve=null,qe.hidden=!0,n>=5&&n!==12&&so()};window.unhookRide=()=>bn=null;function ia(n){tn(),n.view==="Overview"?cu(n):bn=n}window.rideLens=n=>{if(!bn?.selected?.play||!n)return;let t=bn.selected.root.position,e=Ye?1:1-Math.exp(-n*5);de+=(t.x-de)*e,Ae+=(-.6*t.z+.8*t.y+1-Ae)*e,$t+=(68/Math.max(bn.view==="Rider View"?11:19,ze*(bn.view==="Rider View"?8:13))-$t)*e,Nn(!1)};function H2(n,t){let e=n.t;if(n.id==="mystery"&&N2(n),(n.ship||n.cars||n.paths)&&L2(n),!!n.running){if(n.id==="cannon"&&Math.floor(e/5)!==Math.floor(t/5)&&n.players[Math.floor(e/5)]&&(n.selected=n.players[Math.floor(e/5)],ve===n&&Ti()),n.id==="run"){let i=Math.floor(e/8);if(i<n.players.length&&e%8>=3&&t%8<3)for(let s of[-1,1])Ds(n,s*3,2,8,25,we);i<n.players.length&&Math.floor(t/8)!==i&&(n.selected=n.players[i],ve===n&&Ti())}ve===n&&n.running&&t<.4&&e>=.4&&ar(330,.18),ve===n&&Dd.includes(n.id)&&Math.floor(t)!==Math.floor(e)&&e<=4&&ar(360+e*115)}}var Fd=matchMedia("(max-width: 780px), (max-width: 990px) and (max-height: 550px)"),gl=localStorage.getItem("odd.layout")||"Auto Detect";function G2(n){let t=add(n,"input");t.type="range",t.min=0,t.max=100,t.value=Qr*100,t.setAttribute("aria-label","Volume"),t.oninput=()=>Qr=t.value/100,add(n,"h3","Display");for(let e of["Auto Detect","Desktop Mode","Mobile Mode"])Ht(n,(e===gl?"\u2713 ":"")+e,()=>{gl=e,localStorage.setItem("odd.layout",e),dialog.close(),hu()}).className="chip"}function hu(){let n=gl==="Mobile Mode"||gl==="Auto Detect"&&Fd.matches;document.body.classList.toggle("mobileWorld",n),n&&!ve&&($t=68/23),Us()}function W2(n){let t=Ne.find(i=>Ft.uid(i)===Ft.current());if(!t)return Vt("mine").click();let e=t.root.position;tn(),io=t,$e(e.x,-.6*e.z+.8*e.y+1.4,18),n&&(Wo++,cn=t,$t=68/18,Ls(1),Oe(0))}function X2(){openPanel(),add(content,"h2","Explore");for(let n of ou)Ht(content,n[0],()=>{dialog.close(),Vt("office").scrollIntoView(),Rd(n)}).className="chip";add(content,"h3","Map views"),Ht(content,"Reset to Office",()=>{dialog.close(),Vt("reset").click(),Vt("office").scrollIntoView()}).className="chip";for(let n of Gn.querySelectorAll(".districts button"))Ht(content,n.textContent,()=>{dialog.close(),n.click(),n.dataset.zone!=null&&Vt("office").scrollIntoView()}).className="chip";add(content,"h3","Little Japan");for(let[n,[t,,e,i]]of Object.entries(wi))Ht(content,t,()=>{dialog.close(),Vt("office").scrollIntoView(),$e(e,1-i*.6,27,!0)}).className="chip";for(let[n,t,e]of au.filter(([,i])=>typeof i=="number").slice(-9))Ht(content,n,()=>{dialog.close();let i=te();i?na(i,{dest:{x:t,z:e}}):$e(t,-e*.6,52)}).className="chip";Ht(content,"Shops",fu).className="chip",add(content,"h3","Play together");for(let n of Object.keys(Zi))Ht(content,Zi[n],()=>{dialog.close(),Ml(n)}).className="chip";for(let n of Object.values(Ve))Ht(content,n.title,()=>{dialog.close(),Vt("office").scrollIntoView(),Qn(n.id)}).className="chip"}var Od=add(Gn,"div","","worldDock"),uu=add(Gn,"div","","worldQuick");Gn.prepend(uu);for(let[n,t]of[["World",X2],["Profile",()=>Vt("mine").click()],["Backpack",()=>Ft.backpack()],["Chat",()=>Vt("mail").click()],["Feed",()=>Vt("feedBtn").click()]])Ht(Od,n,t);function q2(){tn(),fi(),$t=68/23,Nn()}for(let[n,t]of[["Reset",q2],["Shops",fu],["Follow Me",()=>W2(!0)],["Find",()=>Vt("find").click()],["Options",()=>Vt("settings").click()]])Ht(uu,n,t);Fd.onchange=hu;hu();for(let n of[qe,Od,uu]){let t;n.addEventListener("touchstart",e=>{let i=e.touches[0];t=e.touches.length===1&&e.target.closest("button")?{x:i.clientX,y:i.clientY,b:e.target.closest("button")}:null},{passive:!0}),n.addEventListener("touchend",e=>{let i=e.changedTouches[0],s=t;t=null,!(!s||e.touches.length||Math.hypot(s.x-i.clientX,s.y-i.clientY)>9||!s.b.isConnected)&&(e.preventDefault(),s.b.click())},{passive:!1})}var He=Object.fromEntries(Object.entries(Zi).map(([n,t])=>[n,{id:n,title:t,players:[],classic:!0,cap:on.filter(e=>e.kind===n&&e.ride?.g).length}])),Dn=()=>Ft.current(),jo=n=>Ne.find(t=>Ft.uid(t)===n),te=()=>Ft.member()?jo(Dn()):null,xl=document.createElement("div");xl.id="invites";Gn.before(xl);var kd=0,Qf=-1,td,ed="",nd=!1,Qe=()=>Date.now()+kd;function zd(n){let t=n.room,e=n.running;n.running=!!t?.start&&Qe()>=t.start&&(!t.end||Qe()<t.end),n.t=n.running?(Qe()-t.start)/1e3:0,!e&&n.running&&(n.id==="claw"&&(n.grabTime=0,n.hookStart=t.hook),n.id==="mystery"&&(n.winner=jo(t.owner)),n.id==="cake"&&(n.blown=0,Ds(n,0,6,0,40)),n.id==="fans"&&Ds(n,0,4,1,21),ve===n&&!n.classic&&(n.saved=[de,Ae,68/$t],ia(n),ar(550))),e&&!n.running&&(n.holding=null,n.grabTime=null,bn===n&&(bn=null))}function Y2(n){if(n.now<Qf)return;Qf=n.now,kd=n.now-Date.now(),window.twSync?.(n),window.jpSync?.(n);let t=new Map(n.rooms.map(i=>[i.id,i]));for(let i of Ne){let s=Ft.uid(i),r=n.rooms.find(o=>o.seats.some(l=>l.uid===s)),a=n.moves[s];i.liveGate&&!r&&i.root.position.set(i.cell.x,.1,i.cell.z),i.liveGate=null,i.liveRoom=r?.id,i.play&&i.play.id!==r?.id&&lu(i),i.sharedSeat&&(i.sharedSeat.kind!==r?.id||!r.start||r.start>n.now)&&(["tuk","dino"].includes(i.sharedSeat.kind)&&(i.lastCab={x:i.sharedSeat.x,z:i.sharedSeat.z}),Yi(i),i.sharedSeat=null,Yo(i),i.action="idle",i.wait=12,i.root.position.set(i.cell.x,.1,i.cell.z)),(r||i.manual)&&(i.parked=!1),!r&&a&&a.stamp!==i.walkStamp&&(i.walkStamp=a.stamp,a.exit||a.jump?id(i,a):(a.from&&id(i,{ride:a.from}),M2(i,{...a}))),i.liveState=r?r.start&&r.start<=n.now?"Playing":"Waiting":a?.exit&&n.now-a.stamp<600?"Exiting":n.online.includes(s)?i.manual?"Walking":"Idle":"Offline"}for(let i of[...Object.values(Ve),...Object.values(He)]){let s=t.get(i.id);if(!s&&!i.room)continue;let r=s?.seats||[],a=[];for(let o of r){let l=jo(o.uid);if(l)if(a.push(l),i.classic){let c=on.filter(h=>h.kind===i.id&&h.ride?.g)[o.slot];!s.start||s.start>n.now?c&&(l.next&&(l.next.owner=null),Yi(l),Object.assign(l,{wait:10,next:null,path:[],manual:null,goal:null,action:"idle",leaving:!1,liveGate:c.gate}),Yo(l)):c&&l.sharedSeat!==c&&(Yi(l),l.next&&(l.next.owner=null),Object.assign(l,{manual:null,next:null,path:[],goal:null,leaving:!1,action:i.id,sharedSeat:c,seat:c,boarded:!0}),c.owner=l)}else l.play||(je===l&&(je=null,Bt.classList.remove("choosing")),O2(l,i.id,!0)),Object.assign(l.play,{slot:o.slot,order:o.order,mode:o.mode,alienMode:o.alien}),i.room?.round!==s.round&&(l.play.drift=null,l.play.splashed=!1,l.play.origin=null)}i.room=s,i.players=a,i.selected=a.includes(te())?te():a[0],s?.start&&Object.assign(i,{col:s.col,row:s.row,hookX:s.hook}),zd(i)}K2(),n.win&&td!==n.win.round&&(td=n.win.round,nd&&n.now-n.win.stamp<15e3&&Ft.sync().then(()=>{te()&&Ft.toast("Mystery Collection \xB7 "+Jh[n.win.pick])})),nd=!0,xl.replaceChildren();for(let i of n.invites){let s=add(xl,"div",(jo(i.from)?.name||"A colleague")+" invited you to join "+(Ve[i.game]||He[i.game]).title+"! ");Ht(s,"JOIN",async()=>{await Be("accept",i.id)&&Bd(i.game)}),Ht(s,"DECLINE",()=>Be("decline",i.id))}let e=JSON.stringify([Dn(),n.rooms]);(e!==ed||n.moves[Dn()]?.stamp===n.now)&&(ed=e,Ti(),Oe(0))}function Bd(n){Ve[n]?to(n,!0):Ml(n)}async function Be(n,t="",e={},i=""){let s=Dn();try{let r=await Ft.rpc("arena",{id:t,to:i,data:{action:n,...e}});return s!==Dn()?void 0:(Y2(r),n==="invite"&&Ft.toast("Invitation sent"),(n==="join"||n==="accept"||n==="play")&&fi(),["start","accept","join","play","move"].includes(n)&&gn&&Vt("pause").click(),!0)}catch(r){["pulse","snapshot"].includes(n)?ve&&(qe.dataset.connection="offline"):Ft.toast(r.message)}}window.pullWorld=n=>Be(n&&Ft.member()?"pulse":"snapshot");setInterval(()=>{document.hidden||window.pullWorld(!0)},24e3);document.addEventListener("visibilitychange",()=>{document.hidden||window.pullWorld(!0)});setInterval(()=>{document.hidden||(!Ft.member()||!window.socketReady?.())&&window.pullWorld()},5e3);function j2(n){openPanel(),add(content,"small",n.title),add(content,"h2","Invite to play");let t=add(content,"input");t.placeholder="Search colleagues";let e=add(content,"div");e.id="results",t.oninput=()=>{e.replaceChildren();for(let i of Ne)if(i!==te()&&i.name.toLowerCase().includes(t.value.toLowerCase())){let s=Ht(e,i.name+(i.liveRoom?" \xB7 Busy":" \xB7 Invite"),()=>{dialog.close(),Be("invite",n.id,{},Ft.uid(i))});s.disabled=!!i.liveRoom}},t.oninput()}function Ti(){let n=ve;if(!n||qe.hidden)return;let t=n.room,e=t?.seats.find(o=>o.uid===Dn()),i=!!e&&t.seats[0]===e,s=(o,l)=>Ht(qe,o,l);function r(o,l,c,h){let u=add(qe,"select");u.setAttribute("aria-label",o),l.forEach((f,p)=>u.add(new Option(f,p))),u.value=c,u.onchange=()=>h(+u.value)}qe.replaceChildren(),n.status=add(qe,"strong"),Vd(n);let a=te()?.liveRoom;if(!Ft.member())add(qe,"span","Spectating \xB7 Use your personal link to join");else if(!e)a?s("Back to my ride",()=>Bd(a)):s("Play",()=>Qn(n.id));else{if(i&&!t.start){if(["claw","mystery"].includes(n.id))for(let[o,l,c]of[["\u2190",-1,0],["\u2192",1,0],["\u2191",0,-1],["\u2193",0,1]])c&&n.id==="claw"||s(o,()=>{n.col=kh((n.col||0)+l,2),n.row=kh((n.row||0)+c,1),n.hookX=kh((n.hookX||0)+l,4),Oe(0)});s(["claw","mystery"].includes(n.id)?"GRAB!":"Play",()=>Be("start",n.id,{round:t.round,col:n.col,row:n.row,hook:n.hookX})).className="startPlay"}else(!t.start||n.id==="mystery")&&add(qe,"span","Queue \xB7 "+(t.seats.indexOf(e)+1));n.players.length<n.cap&&s("Invite",()=>j2(n)),(n.id==="space"||n.id==="disco")&&r("Movement",n.id==="space"?["Zero Gravity","Moon Gravity","Normal Gravity","Space Dance","Black Hole","Planet Orbit"]:["Twist","Shuffle","Wave"],e.mode,o=>Be("mode",n.id,{mode:o})),n.id==="ufo"&&(s(n.inside?"Exterior":"Interior",()=>{n.inside=!n.inside,Ti(),Oe(0)}),s("Alien "+(e.alien?"\u2713":""),()=>Be("mode",n.id,{mode:0,alien:!e.alien,transfer:e.transfer})),s(e.transfer?"Return to ground":"To Zero Gravity",()=>Be("mode",n.id,{mode:0,alien:e.alien,transfer:!e.transfer}))),n.id==="space"&&s("Catch a prop",()=>{let o=te(),l=n.props[o.play.slot%n.props.length];l.userData.fly=o,l.userData.until=n.t+3}),n.id==="disco"&&s("Lights",()=>{n.theme=(n.theme+1)%3,Oe(0)}),n.id==="mystery"&&s("Collection",()=>window.mysteryShelf(te()))}if(!n.classic){let o=["Follow","Overview","Rider View"];r("Camera",o,Math.max(0,o.indexOf(n.view)),l=>{n.view=o[l],ia(n)})}s(Jr?"Mute":"Sound",()=>{Ud(),Ti()}),s("\xD7",()=>{ve=null,bn=null,qe.hidden=!0})}function Vd(n){let t=n.room,e=Math.ceil((t?.start-Qe())/1e3),i=n.title+" \xB7 "+(e>0?"Starting in "+e:t?.start?"Playing":"Ready")+" \xB7 "+n.players.length+"/"+n.cap;n.status&&n.status.textContent!==i&&(n.status.textContent=i)}setInterval(()=>{ve&&Vd(ve);for(let n of Object.values(He))n.room?.start&&!n.running&&Qe()>=n.room.start&&(n.running=!0,window.pullWorld())},300);window.parkTime=()=>Qe()/1e3;function fu(){openPanel(),add(content,"h2","Shopping District"),window.shopNames.forEach((n,t)=>Ht(content,n,()=>Ft.storeView(t)).className="chip")}Vt("shops").onclick=fu;document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&Gn.contains(dialog)&&document.body.append(dialog)});function Z2(){let n=te();if(!n)return Vt("mine").click();tn(),io=n,cn=n,Wi=!0;let t=n.root.position;de=t.x,Ae=-.6*t.z+.8*t.y+1.35,$t=68/(document.body.classList.contains("mobileWorld")?16:26),Vt("follow").textContent="Follow \u2713",Vt("follow").setAttribute("aria-pressed","true"),Nn(),n.tag.animate?.([{outline:"3px solid #ffce62"},{outline:"3px solid transparent"}],{duration:1100})}var J2=Ht(Bt,"Find me",Z2);J2.id="findMeNow";var Zo=Ht(Bt,"Leave \xB7 \u96E2\u958B",()=>{let n=te()?.liveRoom;n&&Be("leave",n)});Zo.id="quitRide";Zo.hidden=!0;var Xr,Bh=!1;function $2(n){let t={x:n.clientX,y:n.clientY,t:performance.now()};if(Xr&&t.t-Xr.t<440&&Math.hypot(t.x-Xr.x,t.y-Xr.y)<19){Xr=null;let e=te();e&&na(e,{walk:!0,clientX:n.clientX,clientY:n.clientY})}else Xr=t}function K2(){let n=te()?.liveRoom;Zo.hidden=!n||!!wi[n]||!!window.twSite?.(n),cr(),n?wi[n]||window.twSite?.(n)?(qe.hidden=!0,ve=null,bn=null):ve&&ve.id!==n&&(Ve[n]?to(n):(ve=He[n],qe.hidden=!1,Ti())):ve?.mine&&(ve.mine=!1,ve=null,qe.hidden=!0,bn=null),n&&ve&&(ve.mine=!0)}async function Qn(n,t){let e=te(),i=Ve[n]||He[n];if(!e)return Ve[n]?to(n,!0):(ve=i,qe.hidden=!1,Ti()),Ft.toast("Open your personal link to play");if(!Bh&&!(e.liveRoom&&e.liveRoom!==n&&!confirm("Leave your current activity?"))){Bh=!0;try{if(fi(),tn(),Ve[n]&&so(),n==="tuk"&&t==null&&(t=on.filter(s=>s.kind==="tuk"&&s.ride?.g).map((s,r)=>({i:r,d:Math.hypot(s.x-de,s.z+Ae/.6)})).sort((s,r)=>s.d-r.d)[0]?.i),!await Be("play",n,{slot:t}))return;ve=i,i.mine=!0,qe.hidden=!0,cr(),i.classic?(cn=e,$t=68/(document.body.classList.contains("mobileWorld")?21:44),Ls(1),Nn()):(cu(i),i.running&&ia(i)),Oe(0)}finally{Bh=!1}}}var du={dino:[136,4],ship:[-84,4],cars:[-53,25],pool:[-84,25],coaster:[-51,4],boat:[0,Ji(0)-2],tuk:[136,6]};function id(n,t){let e=Ve[t.ride],i=t.landing?[92,103]:du[t.ride]||(e?[e.x,Math.min(e.z+e.d+1,e.x<-170?75:73)]:[t.x,t.z]),s=["tuk","dino"].includes(t.ride)&&n.lastCab?{...n.lastCab,z:n.lastCab.z+2.8}:{x:i[0],z:i[1]};e&&so(),n.next&&(n.next.owner=null),Yi(n),n.cell.owner=null;let r=xn.filter(o=>!o.owner&&!o.station).sort((o,l)=>mn(o,s)-mn(l,s))[0];r.owner=n,Object.assign(n,{cell:r,manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:300,parked:!0,angle:0}),Yo(n),n.root.quaternion.identity();let a=e?s:r;if(n.root.position.set(a.x,ws(a.x,a.z),a.z),n===te()){if(tn(),je=null,io=n,t.jump&&n.pendingDrop&&mn(n.pendingDrop,t)<.01){Oe(0);return}de=a.x,Ae=1.4-a.z*.6,$t=68/(document.body.classList.contains("mobileWorld")?22:46),Nn(!1),Oe(0)}}var Q2={dino:"Ride",pool:"Swim",boat:"Board",tuk:"Ride",mystery:"Grab!",claw:"Grab!",disco:"Dance",run:"Walk",fans:"Cheer",king:"Sit",cannon:"Fire!",bounce:"Jump",space:"Float",cake:"Celebrate",keys:"Play",sumo:"Battle",racer:"Slide",spiral:"Slide",raft:"Slide",ufo:"Fly"};window.positionRide=n=>{let t=n.node.dataset.ride||n.node.dataset.play;if(!t)return!1;if(!n.strip){let r=n.strip=add(Yt,"div","","rideStrip");r.dataset.facility=t,r.append(n.node),n.startBtn=Ht(r,Q2[t]||"Start Ride",()=>Qn(t)),n.startBtn.className="rideStart",n.more=Ht(r,"\xB7\xB7\xB7",()=>{ve=Ve[t]||He[t],qe.hidden=!qe.hidden,Ti()}),n.more.setAttribute("aria-label","Ride options"),n.more.className="rideOptions"}let e=n.strip,i=te()?.liveRoom===t;n.on!==i&&(n.on=i,e.classList.toggle("inRide",i),n.more.hidden=!i,n.startBtn.hidden=i,i&&(e.insertBefore(Zo,n.more),Zo.hidden=!1));let s=He[t]||Ve[t];if(s){let r=s.players.length+"/"+s.cap;n.count!==r&&(n.count=r,n.node.title=s.title+" \xB7 "+r,n.node.dataset.seats=r)}if(Un(e,n.x,n.y,n.z),i){let[r,a]=ui(n.x,n.y,n.z);e.style.left="clamp(min(48%, 144px), "+r+"%, max(52%, 100% - 144px))",e.style.top="clamp(34px, "+a+"%, 100% - 82px)"}return!0};cr();{let c=function(h){if(!s||!r||o&&Ye)return;o=Ye,a+=h,i.clearRect(0,0,s,r),i.lineCap="round";let u=Math.min(76,r*.32,s*.125);for(let f=0;f<2;f++){let p=o?.68:a+(f?1.94:.38),m=Math.floor(p/3.1),_=p%3.1;if(_>2.48)continue;let g=.14+.065*(1+Math.sin(m*4.1+f)),d=s*(f?1-g:g),x=r*(.39+.065*Math.cos(m*3+f)),y=l[(m*3+f)%l.length];if(i.shadowColor="#572323",i.shadowBlur=2,_<.42){let L=_/.42;i.strokeStyle="#fff0a3",i.lineWidth=2,i.beginPath(),i.moveTo(d,x+(1-L)*r*.54),i.lineTo(d,x+(1-L)*r*.54+12),i.stroke();continue}let v=(_-.42)/2.06,N=u*(1-(1-v)**3),R=Kr==="Low"?18:32;for(let L=0;L<R;L++){let B=L*Math.PI*2/R+m*.56,S=L%2?1:.68,b=Math.cos(B)*S,I=Math.sin(B)*S,q=d+N*b,M=x+N*I+v*v*u*.62;i.globalAlpha=Math.min(1,(1-v)*1.65),i.strokeStyle=L%3?y:"#fff3bc",i.lineWidth=L%2?2.5:1.7,i.beginPath(),i.moveTo(q,M),i.lineTo(q-b*N*.22,M-I*N*.22-v*4),i.stroke(),i.fillStyle="#fff9d9",i.fillRect(q-1,M-1,2.6,2.6),L%4===0&&v>.18&&(i.globalAlpha*=.6+.4*Math.sin(L+v*19),i.fillRect(q-4,M,9,1.5),i.fillRect(q,M-4,1.5,9))}i.globalAlpha=1}},n=add(Bt,"div","","festiveSky"),t=add(n,"canvas");t.setAttribute("aria-hidden","true");let e=add(n,"div","","yearRibbon");e.innerHTML='<i aria-hidden="true">\u2726</i> Happy New Year <b>2027</b> <i aria-hidden="true">\u2726</i>';let i=t.getContext("2d"),s=0,r=0,a=0,o=!1;new ResizeObserver(()=>{s=t.clientWidth,r=t.clientHeight;let h=Math.min(1.6,devicePixelRatio);t.width=Math.round(s*h),t.height=Math.round(r*h),i.setTransform(h,0,0,h,0,0),o=!1,c(0)}).observe(t);let l=["#ffc242","#ff547c","#4dfaea","#ffa041","#b995ff"];window.newYearFrame=c}var Hd={},Gd=["Maneki-neko","Sakura crown","Kitsune mask","Indigo yukata","Samurai crest","Matsuri coat","Fuji cap","Daruma","Paper lantern","Petal wings","Firefly halo","Sushi buddy","Ramen hat"],t_=[["\u5927\u5409","Great Blessing","Your kindness will come back to you twice over."],["\u4E2D\u5409","Middle Blessing","A small detour brings a welcome surprise."],["\u5C0F\u5409","Small Blessing","A shared snack will brighten your afternoon."],["\u5409","Blessing","Someone will remember your thoughtful words."],["\u672B\u5409","Future Blessing","Give a good idea one more day to bloom."]],Cs={},sd="",$r=!0,Bo="Auto",Vh=!1,bl=add(Bt,"div","","jpTitle");add(bl,"strong","LITTLE JAPAN");add(bl,"span","The Land of Surprises");var e_=Ht(bl,"Auto",()=>{Bo={Auto:"Day",Day:"Night",Night:"Auto"}[Bo],e_.textContent=Bo,Oe(0)}),Hh=add(Bt,"div","","jpTimer");function pu(){openPanel(),add(content,"small","LITTLE JAPAN \u2022 GACHAPON"),add(content,"h2","Japan Collection");let n=Ft.all("japan").filter(e=>e.author===Dn());add(content,"p",n.length+" / 13 \xB7 Collect all thirteen keepsakes.");let t=add(content,"div","","jpList");Gd.forEach((e,i)=>add(t,"div",(n.some(s=>s.data.pick===i)?"\u{1F381}  ":"\u25CB  ")+e))}window.japanShelf=pu;function Wd(n,t){if(openPanel(),add(content,"small",n==="fortune"?"\u4ECA\u65E5\u306E\u904B\u52E2  /  BANGKOK TIME":"LITTLE JAPAN \u2022 GACHAPON"),n==="fortune"){let[e,i,s]=t_[t];add(content,"div",e,"jpPaper"),add(content,"h2",i),add(content,"p",s)}else add(content,"div",["\u{1F408}","\u{1F338}","\u{1F98A}","\u{1F458}","\u2694\uFE0F","\u{1F3EE}","\u{1F5FB}","\u{1F38E}","\u{1F3EE}","\u{1FABD}","\u2728","\u{1F363}","\u{1F35C}"][t],"jpPaper"),add(content,"h2",Gd[t]),Ht(content,"Japan Collection",pu).className="chip";Ht(content,"Back to Japan",()=>dialog.close()).className="chip"}window.jpSync=n=>{Cs=n,fl=(n.storm||0)+12e3;for(let t of["fortune","japanWin"]){let e=n[t];e&&e.at>n.now-7e3&&sd!==e.at&&!dialog.open&&(sd=e.at,Wd(t,e.pick),t==="japanWin"&&Ft.sync())}};function n_(){openPanel(),add(content,"small","\u9B54\u6CD5\u3089\u30FC\u3081\u3093 \u2022 30 SECOND TRANSFORMATIONS"),add(content,"h2","Magical Ramen Shop"),["Tonkotsu","Spicy Miso","Shoyu"].forEach((t,e)=>{let i=Ht(content,"",()=>{dialog.close(),Xd("ramen",e)});i.className="jpDish";let s=add(i,"canvas");s.width=160,s.height=128;let r=s.getContext("2d");function a(l,c,h,u,f){r.fillStyle=f,r.beginPath(),r.ellipse(l,c,h,u,0,0,Math.PI*2),r.fill()}a(80,78,62,43,["#294564","#8b3132","#463327"][e]),a(80,59,69,46,"#f9ebd7"),a(80,58,63,40,["#eaba7b","#cb4c21","#9e542c"][e]);for(let l=0;l<8;l++)r.strokeStyle="#ffdc86",r.lineWidth=3,r.beginPath(),r.moveTo(32,44+l*4),r.bezierCurveTo(52,12+l*6,81,90+l*2,127,38+l*5),r.stroke();for(let l=0;l<=e;l++)a(46+24*l,44,17,14,"#f6b3a0"),a(46+24*l,44,11,9,"#ab5847");a(106,68,21,16,"#fff6d9"),a(107,68,11,10,"#ffa229");for(let l=0;l<9;l++)a(42+l*4,70+Math.sin(l)*6,4,3,e===1?"#a71914":"#54813d");let o=add(i,"span");add(o,"strong",t+" Ramen"),add(o,"small",["Creamy broth \xB7 Bouncy mochi","Chilli and miso \xB7 Fiery cheeks","Soy broth \xB7 Sumo swagger"][e])})}async function Xd(n,t){let e=te();if(!e)return Ft.toast("Use your personal link to play.");if(!Vh){if(n==="taiko"&&mu(),n==="fortune"&&Cs.fortune?.day===new Date(Qe()+252e5).toISOString().slice(0,10))return Wd(n,Cs.fortune.pick);if(n==="ramen"&&t==null)return n_();if(e.liveRoom!==n){Vh=!0;try{if(e.liveRoom&&(!confirm("Leave your current activity?")||!await Be("leave",e.liveRoom)))return;if(await Be("play",n,{item:t,turn:n==="capsule"?crypto.randomUUID():void 0})){let[,,i,s]=wi[n];ve=null,qe.hidden=!0,n==="bullet"?(tn(),cn=e,Wi=!0,$t=68/Math.max(30,ze*20),Ls(1),Nn()):$e(i,1.6-s*.6,Math.max(30,ze*20),!0)}}finally{Vh=!1}}}}var i_=["Salmon","Tuna","Tamago","Shrimp","Cucumber","Wasabi","Matcha"],Mi,_s=0,rd=0,ir;function mu(){!$r||!window.AudioContext||(Mi??=new AudioContext,ir||(ir=Mi.createGain(),ir.connect(Mi.destination)),Mi.resume().catch(()=>{}))}function al(n,t,e,i=!1,s=Mi.currentTime){let r=Mi.createOscillator(),a=Mi.createGain();r.type=i?"sine":"triangle",r.frequency.setValueAtTime(n,s),i&&r.frequency.exponentialRampToValueAtTime(52,s+.16),a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(e,s+.008),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(a),a.connect(ir),r.start(s),r.stop(s+t+.01)}function qd(){if(!Mi)return;let n=$r&&!gn&&!document.hidden&&no&&te()?.liveRoom==="taiko"&&re.left<46&&re.right>24&&re.bottom<-53&&re.top>-74,t=Mi.currentTime;if(ir.gain.setTargetAtTime(n?Qr:0,t,.018),!n){_s=0,rd=0;return}_s<t-.1&&(_s=t+.02);let e=[392,440,523,659,587,523,440,0,392,523,587,784,659,587,523,440];for(;_s<t+.12;){let i=rd++%16,s=e[i];s&&al(s,.29,.12,!1,_s),i%2===0&&(al(i%4?138:196,.24,.17,!0,_s),al(i<8?196:261.63,.4,.07,!1,_s)),_s+=.21}}document.addEventListener("visibilitychange",()=>{document.hidden&&ir&&(ir.gain.value=0)});function ys(n,t){te()?.liveRoom===n&&(n==="taiko"&&$r&&(mu(),Mi&&al(217,.38,.62,!0)),Be("interact",n,{item:t}))}window.addEventListener("keydown",n=>{n.code==="Space"&&!n.repeat&&!dialog.open&&!n.target.closest("input,textarea,button,select,[contenteditable]")&&["taiko","dohyo"].includes(te()?.liveRoom)&&(n.preventDefault(),ys(te().liveRoom))});for(let[n,[t,e,i,s,r]]of Object.entries(wi)){He[n]={id:n,title:t,classic:!0,players:[],cap:r},du[n]=[i,s+5];for(let f=0;f<r;f++)on.push({kind:n,ride:{g:gt(Rn,i,0,s),h:0},gate:{x:i,z:s},x:i,z:s,height:.1});let a=add(Yt,"div","","jpRow");a.dataset.jp=n;let o=add(a,"span"),l=Ht(a,e,()=>Xd(n)),c=add(a,"div","","jpTools");l.className="jpStart";let h=Ht(a,"EXIT",()=>Be("leave",n));h.className="jpExit";let u=(f,p)=>Ht(c,f,p);if(n==="picnic"&&(u("Feed koi",()=>ys(n,1)),u("Tea break",()=>ys(n,2)),u("SAKURA STORM!",()=>ys(n))),n==="taiko"){u("BEAT \u2022 Space",()=>ys(n));let f=u("\u266B Music on",()=>{$r=!$r,mu(),qd(),f.textContent=$r?"\u266B Music on":"Music off"})}n==="dohyo"&&u("PUSH!",()=>ys(n)),n==="sushi"&&i_.forEach((f,p)=>u(f,()=>ys(n,p))),n==="capsule"&&(Ht(a,"Collection",pu).className="jpShelf"),Hd[n]={row:a,caption:o,start:l,tools:c,exit:h,x:i,z:s}}function s_(n){qd();let t=re.bottom<-35&&re.left<60&&re.right>-60;(t||Object.keys(wi).includes(te()?.liveRoom))&&d2(),Rn.visible=t,bl.hidden=de>58||!t||Ae>-42||!!wi[te()?.liveRoom],qh=Bo==="Night"||Bo==="Auto"&&((new Date(Qe()).getUTCHours()+7)%24>=18||(new Date(Qe()).getUTCHours()+7)%24<6),Bt.classList.toggle("jpNight",qh&&de<58&&t&&Ae<-42);let e=Qe(),i=te(),s=Cs.forms?.[Dn()];if(Hh.hidden=!(s?.end>e),Hh.hidden||(Hh.textContent=["Mochi","Spicy","Sumo"][s.flavour]+" \xB7 "+Math.ceil((s.end-e)/1e3)+"s"),!Xh)return;if(t){Ye||($f+=n);for(let a of Hi)a($f)}let r=He.bullet.room;(t||r)&&md(r?Math.max(0,Math.min(1,(e-r.depart)/38e3)):0);for(let[a,o]of Object.entries(Hd)){let{row:l,start:c,tools:h,caption:u,exit:f,x:p,z:m}=o,_=He[a],g=_.room,d=g?.seats.find(B=>B.uid===Dn()),x=!!d,y=p,v=m+1;if(a==="bullet"&&x&&e>g.depart){let B=ko[Math.floor(d.slot/2)];y=B.position.x,v=B.position.z+5}let[N,R]=ui(y,0,v),L=!t||N<0||N>100||R<0||R>105;if(l.hidden=!x&&(L||68/$t>158),x&&L&&(N=100,R=18),!l.hidden){let B=Bt.clientHeight<430&&!x;B&&Ae<-58&&Ae>-66&&68/$t>=98&&(R=30+(m-91)*1.21),l.style.left="clamp(103px,"+N+"%,calc(100% - 103px))",l.style.top="clamp(4px,"+R+"%,calc(100% - "+(x&&a==="sushi"?225:x&&a==="picnic"?202:x?160:B?66:Bt.clientWidth<700?156:105)+"px))",c.hidden=x,f.hidden=!x,h.hidden=!x||L,l.classList.toggle("jpActive",x);let S=_.players.length+"/"+_.cap;x&&(e<d.at?S="Arriving":a==="dohyo"?S=g.bell?g.winner?g.winner===d.uid?"Winner!":"Good match":e<g.bell?Math.ceil((g.bell-e)/1e3):"Push! "+g.score:"Waiting for a rival":a==="taiko"?S=(d.beats||0)+"/8 "+(Math.floor(e/420)%2?"\u25CF":"\u25CB"):a==="picnic"?S=fl-12e3>Math.max(d.feed||0,d.tea||0)&&e<fl?"Petal shower":e-d.tea<5e3&&d.tea>(d.feed||0)?"Matcha time":e-d.feed<5e3?"Koi feeding":"Picnic by the pond":a==="bullet"&&(S=e<g.depart?"Leaving in "+Math.ceil((g.depart-e)/1e3)+"s":["Festival","Hot springs","Shrine","Mt Fuji","Food Street","Station"][Math.min(5,Math.floor((e-g.depart)/6500))]+" \xB7 "+Math.max(0,Math.ceil((g.end-e)/1e3))+"s"));let b=_.title+" \xB7 "+S;u.textContent!==b&&(u.textContent=b)}if(g)for(let B of g.seats){let S=on.find(O=>O.kind===a&&O.owner&&Ft.uid(O.owner)===B.uid)?.ride.g;if(!S)continue;let b=B.slot,I=(b-(_.cap-1)*.5)*3.6,q=0,M=.18;if(a==="ramen"&&(q=-1,M=.91),a==="sushi"&&(q=-1,M=.74),(a==="onsen"||a==="picnic")&&(I=(b%3-1)*4,q=Math.floor(b/3)*3-2,M=a==="onsen"?-.24:.35),a==="taiko"&&(I=(b-1.5)*4,q=-2,M=1,pd[b].rotation.z=e-B.beat<200?.13:0),a==="dohyo"&&(I=(b?1:-1)*2+(g.score||0)*1.58,q=-2,M=.88),a==="bullet"){let k=ko[Math.floor(b/2)].localToWorld(Gt(b%2?1.5:-1.5,.84,0));I=k.x-p,q=k.z-m,M=k.y,Dn()===B.uid&&e>=g.depart&&i.jpDepart!==g.depart&&(i.jpDepart=g.depart,cn=i)}let E=Math.max(0,Math.min(1,1+(e-B.at)/1800));S.position.set(p+I*E,.1+(M-.1)*E,m+5+(q-5)*E)}}}window.japanTick=s_;var r_=new zr(1,16,12);function Gi(n,t,e,i,s,r,a,o){let l=new Ie(r_,Sn[o]??=new li({color:o}));return l.position.set(t,e,i),l.scale.set(s,r,a),n.add(l),l}function o_(n,t){let e=gt(n.root,0,0,0),i=(...o)=>Gi(e,...o),s=[16774630,15680821,15972235,3439764][t],r=i(0,.82,0,t===3?.55:.85,.75,.66,s);t===3&&(r.scale.z=.44);for(let o of[-1,1])i(o*.27,.18,.05,.225,.19,.27,t===3?2248821:s),i(o*(t===3?.51:.78),.95,.04,.2,.32,.22,s).rotation.z=o*.55,t===3&&(J(e,o*.15,1.16,.36,.1,.62,.09,st).rotation.z=-o*.54);let a=gt(e,0,.02,.07);for(let o of n.body.children.slice(4))o.visible&&o.name!=="garment"&&o.name!=="expression"&&o.position.y>1.33&&a.add(o.clone());for(let o of[-1,1])i(o*.17,1.61,.49,.055,t===3?.018:.065,.026,ct),i(o*.294,1.5,.47,.096,.046,.023,16746627);if(i(0,1.465,.501,.096,t===1?.088:.039,.022,9647176),t===0&&(i(0,2.13,0,.25,.17,.24,16750373),i(.12,2.3,0,.13,.052,.082,ln)),t===1)for(let o of[-1,1])J(e,o*.18,1.74,.49,.2,.043,.06,ct).rotation.z=o*.36;return t===2&&(i(0,2.18,0,.27,.21,.26,ct),i(0,.52,0,.85,.18,.681,2963803),J(e,0,.43,.652,.41,.53,.081,2963803)),t===3&&(J(e,0,2.18,0,.68,.18,.53,st,.08),i(0,.79,0,.592,.14,.49,1519180)),e}function a_(n,t){let e=gt(n.root,0,0,0);if(t==="ramen"){Gi(e,0,0,0,.66,.36,.63,st),Gi(e,0,.18,0,.63,.14,.6,13930821);for(let i of[-1,1])J(e,.3+i*.092,.64,0,.05,1.26,.05,ee).rotation.z=-.39}if(t==="picnic"&&(Gi(e,0,0,0,.32,.28,.32,st),Gi(e,0,.21,0,.28,.05,.28,6394951)),t==="taiko")for(let i of[-1,1])J(e,i*.54,1.27,.64,.12,.12,1.34,ee);if(t==="fortune"&&(J(e,0,1.1,.74,.52,.74,.52,ee),J(e,0,1.64,.74,.12,.76,.13,st)),t==="capsule")for(let i of[-1,1])Gi(e,0,0,0,.63,.36,.63,i<0?st:15880039);if(t==="sushi"){J(e,0,0,0,.94,.36,.52,st),J(e,0,.26,0,1.14,.23,.65,16740183);for(let i of[-1,1])Gi(e,i*.31,0,0,.112,.084,.04,16007730),Gi(e,i*.19,-.11,.05,.047,.13,.05,6413050)}return e}window.jpPose=n=>{let t=Qe(),e=Ft.uid(n),i=wi[n.liveRoom]?n.liveRoom:"",s=He[i]?.room,r=s?.seats.find(u=>u.uid===e),a=Cs.forms?.[e],o=r?(t-r.at)/1e3:0,l=i==="onsen"?3:i==="dohyo"?2:i==="ramen"&&o>4?r.flavour:!i&&a?.end>t&&!n.play&&!n.seat?a.flavour:-1;l!==n.jpKind&&(n.jpSuit&&(n.jpSuit.removeFromParent(),n.jpSuit=null,n.body.visible=!0),n.jpKind=l,l>=0&&(n.jpSuit=o_(n,l),n.body.visible=!1)),n.jpID!==i&&(n.jpProp?.removeFromParent(),n.jpID=i,n.jpProp=i?a_(n,i):null,!i&&n.jpMarked&&(n.icon.textContent="",n.jpMarked=!1));let c="",h=Ye?0:bi;if(n.jpSuit){let u=n.jpSuit,f=n.next?1:.24,p=[5,11,6,2][l],m=Math.sin(h*p);u.scale.setScalar((n.profile.manager?1.64:1.43)*(i==="ramen"?Math.min(1,.65+(o-4)*.25):1)),u.rotation.y=i==="dohyo"?(r.slot?-1:1)*1.2:i?0:n.body.rotation.y,u.rotation.z=m*.14*f,u.position.y=Math.abs(m)*.19*f,l===1&&(c=Math.sin(h*4)>.47?"\u{1F525}":"\u{1F4A8}"),l===2&&n.next&&(c="\u{1F4A5}",u.position.x=.052*Math.sin(h*18)),l===3&&(u.position.y+=.19*Math.sin(h*2),c="\u2668")}if(r){let u=n.jpProp;if(u.visible=o>=0,o<0)n.legs[0].rotation.x=Math.sin(o*11)*.61,n.legs[1].rotation.x=-n.legs[0].rotation.x;else if(i==="ramen")u.position.set(0,1.43+.36*Math.sin(o*6),.83),u.rotation.x=.42*Math.sin(o*6),o<4&&(n.body.scale.x*=1+Math.max(0,o-1)*.14),n.arms[0].rotation.x=n.arms[1].rotation.x=-1.3-.38*Math.sin(o*6),c=o>4?"\u2728":"\u2668";else if(i==="fortune")n.body.rotation.x=.55*Math.abs(Math.sin(o*2)),u.rotation.z=.36*Math.sin(o*14),c="\u{1F38B}";else if(i==="capsule")u.position.set(0,1.14+Math.max(0,2-o*2),.9),u.rotation.y=o*5,u.children.forEach((f,p)=>f.position.y=(p?1:-1)*(.16+Math.max(0,o-2)*.62)),c=o>2?"\u{1F381}":"";else if(i==="sushi"){let f=(t-r.bite)/1e3;if(u.visible=f<1,u.visible&&(u.position.set(0,1.34+.47*f,.86),n.arms[0].rotation.x=-1.45),f<3&&r.food===5)u.visible=!0,u.children.forEach((p,m)=>p.visible=m>1),u.position.set(0,1.59,.56);else for(let[p,m]of u.children.entries())m.visible=p<2;f<3&&(c=r.food===5?"\u{1F975}\u{1F4A8}":r.food===6?"\u{1F3B5}":"\u{1F495}",n.body.rotation.z=Math.sin(o*11)*.19,r.food===6&&(n.body.position.y+=.45*Math.abs(Math.sin(o*8))))}else if(i==="taiko"){let f=Math.max(0,1-(t-(r.beat||0))/320);for(let p=0;p<2;p++)u.children[p].rotation.x=f*1.44-1,n.arms[p].rotation.x=-1.65+f;c=r.beats>=8?"\u{1F386}\u2728":f?"\u266B":""}else i==="dohyo"&&n.jpSuit?(n.jpSuit.rotation.z=s.winner&&s.winner!==e?1.32:t-r.push<240?.3:0,c=s.winner===e?"\u{1F3C6}":s.bell>t?String(Math.ceil((s.bell-t)/1e3)):""):i==="picnic"&&(n.body.rotation.z=.08*Math.sin(o*1.6+r.slot),u.visible=t-r.tea<4900&&r.tea>(r.feed||0),u.position.set(.4,1.23+.25*Math.sin(o*4),.71),(u.visible||t-r.feed<5e3)&&(n.arms[0].rotation.x=-1.41+.31*Math.sin(o*4)),c=u.visible?"\u{1F375}":t-r.feed<5e3?"\u{1F41F}":Math.sin(o*1.3+r.slot)>.68?"\u{1F4AC}":"")}e===Dn()&&Cs.fortune?.pick===0&&t-Cs.fortune.at<3600&&(c="\u{1F31F}\u2728"),(c||n.jpMarked)&&(n.icon.textContent=c,n.jpMarked=!!c,c&&Un(n.icon,n.root.position.x+1.45,n.root.position.y+3.2,n.root.position.z))};window.pickSushi=n=>{if(te()?.liveRoom!=="sushi")return!1;let t=Yt.getBoundingClientRect(),e=new Po;e.setFromCamera({x:2*(n.clientX-t.left)/t.width-1,y:1-2*(n.clientY-t.top)/t.height},re);let i=e.intersectObjects(Wh,!0)[0];return i?(ys("sushi",Wh.indexOf(i.object.parent)%7),!0):!1};setInterval(()=>{gn&&!document.hidden&&no&&(Object.keys(Cs.forms||{}).length||Ne.some(n=>n.jpSuit||n.jpID))&&Oe(0)},700);window.reframeJapan=()=>{let n=te()?.liveRoom,t=wi[n];!t||n==="bullet"&&cn||(tn(),de=t[2],Ae=1.6-t[3]*.6,$t=68/Math.max(30,ze*20))};{let k=function(F=117,D=97,it=126){$e(F,1-D*.6,it,!0)},j=function(){dialog.close(),Vt("office").scrollIntoView(),y&&k(...Bt.clientWidth<760?[91,102,39]:[117,106,126])},$=function(){openPanel();let F=add(content,"div","","twBanner");if(add(F,"small","TAIWAN   \u2022   \u53F0 \u7063"),add(F,"h2","LITTLE TAIWAN \u{1F1F9}\u{1F1FC}"),add(F,"p","The Island of Endless Fun"),!y){add(F,"strong","Connecting\u2026"),add(F,"p","Please reopen Little Taiwan once the world is connected.");return}Ht(F,y.private?"PRIVATE PREVIEW \u2014 ENTER TAIWAN":"ENTER TAIWAN",j).className="chip";for(let[D,it,at,K]of[["Night Market",91,102,44],["Taipei City",141,94,48],["Jiufen & Pingxi",139,117,49],["Alishan",138,155,74]])Ht(content,D,()=>{j(),k(it,at,Bt.clientWidth<760||Bt.clientHeight<425?Math.min(40,K):K)}).className="chip";Ht(content,"Pingxi \u2022 All wishes",vt).className="chip",add(content,"h3","Explore Taiwan");for(let[D,,it,at]of Object.values(y.sites))Ht(content,D,()=>{j(),k(it,at-2,Math.max(26,ze*20))}).className="chip"},ft=function(){let F=[];for(let D=57;D<=166.5;D+=1.5)for(let it=79.5;it<=187.5;it+=1.5){if(D<69&&Math.abs(it-106.5)>1.6||Object.values(y.sites).some(([,,K,dt])=>Math.abs(D-K)<8.4&&it<dt+1&&it>dt-10))continue;let at={x:D,z:it,tw:!0};xn.push(at),F.push(at),Is.set(Rs(D,it),at)}for(let D of[...F,...xn.filter(it=>it.x===55.5&&it.z>100)])D.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([it,at])=>Is.get(Rs(D.x+it,D.z+at))).filter(Boolean)},xt=function(F,D,it){openPanel(),add(content,"small","LITTLE TAIWAN   \u2022   \u53F0\u7063"),add(content,"h2",F),D.forEach((at,K)=>Ht(content,at,()=>{dialog.close(),it(K)}).className="chip")},qt=function(F,D){He[F].room?.seats.find(at=>at.uid===Dn())&&Be("interact",F,{item:D})},ue=function(){ft();for(let[F,[D,it,at,K,dt]]of Object.entries(y.sites)){He[F]={id:F,title:D,classic:!0,players:[],cap:dt},du[F]=[at,K+3];for(let Y=0;Y<dt;Y++)on.push({kind:F,ride:{g:gt(i,at,0,K),h:0},gate:{x:at,z:K},x:at,z:K,height:.1});let ut=add(Yt,"div","","jpRow twSite"),Ut=add(ut,"span"),U=Ht(ut,it,()=>Tt(F)),A=add(ut,"div","","twTools");F==="wish"&&(Ht(ut,"All wishes",vt).className="skyRead"),ut.dataset.tw=F,U.className="jpStart";let C=Ht(ut,"EXIT",()=>Be("leave",F));C.className="jpExit";let z=(Y,nt)=>Ht(A,Y,nt);if((F==="sky101"||F==="ali")&&(z("ENJOY THE VIEW",()=>{b=!b,b?k(118,148,Math.max(106,ze*40)):(tn(),cn=te(),$t=68/Math.max(26,ze*22),Ls(1),Nn())}),F==="sky101"&&z("SKY ADVENTURE",()=>{cn=te(),b=!1,$t=68/Math.max(29,ze*23),qt(F,1)})),F==="lion"){let Y=z("\u266B On",()=>{S=!S,S&&w(),Y.textContent=S?"\u266B On":"Muted"})}a[F]={row:ut,name:Ut,go:U,tools:A,exit:C,x:at,z:K}}},Ot=function(){let F=gt(i,0,0,0),D=gt(F,0,0,0),it=[],at=[],K=2306652,dt=16775149,ut=1644326;F.scale.setScalar(2.25),I(D,0,.89,0,.7,.68,.48,K,.07),I(D,0,1.07,.25,.23,.29,.04,dt),I(D,0,1.07,.29,.09,.23,.04,l),I(D,0,1.57,0,.91,.78,.77,dt,.15),I(D,0,1.93,-.03,1,.35,.87,6830375,.14),I(D,.22,1.8,.35,.51,.19,.19,6830375,.06).rotation.z=-.22;let Ut=I(D,0,1.37,.4,.14,.1,.05,8857146,.02);for(let U of[-1,1]){let A=gt(D,U*.17,.6,0);it.push(A),I(A,0,-.23,0,.3,.48,.36,K),I(A,0,-.49,.04,.32,.2,.46,ut),I(D,U*.18,1.55,.39,.08,.12,.04,ut),I(D,U*.16,1.05,.27,.09,.33,.04,c).rotation.z=-U*.42,I(D,U*.44,.99,U>0?.22:0,.23,.47,.32,K,.08).rotation.x=U>0?-1.45:0,I(D,U*.43,U>0?1.06:.7,U>0?.49:0,.23,.23,.25,dt,.08);let C=gt(F,U*.72,2,0);at.push(C),I(C,0,0,0,.21,.16,.1,u,.04),I(C,.075,.15,0,.06,.34,.08,u),I(C,.14,.3,0,.17,.08,.08,u)}I(D,.32,1.17,.54,.085,.5,.09,ut).rotation.z=.65,q(D,.17,1.35,.54,.12,.12,.12,u),se=U=>{let A=Math.sin(U*7),C=Math.sin(U*.13);F.position.set(105+29*C,.56+Math.abs(A)*.12,99.5),Un(ne,F.position.x,F.position.y+5.45,F.position.z),F.rotation.y=.85*Math.tanh(5*Math.cos(U*.13)),it[0].rotation.x=A*.5,it[1].rotation.x=-A*.5,Ut.scale.y=1+.65*Math.sin(U*12),at.forEach((z,Y)=>{z.position.y=1.8+(U+Y*.7)%1.4,z.rotation.z=.23*Math.sin(U*4+Y)})}},Re=function(){Ot(),N=!0;let F=gt(i,0,0,0),D=(...A)=>I(F,...A),it=(...A)=>q(F,...A),at=(A,C,z,Y=.14)=>rn(F,Gt(...A),Gt(...C),Y,z);function K(A,C,z){D(A,C,z,.84,1.2,.84,l,.24),D(A,C-.68,z,.34,.54,.35,u),D(A,C+.63,z,.53,.18,.55,u)}function dt(A,C,z,Y,nt){for(let tt=0;tt<5;tt++){D(A,C+tt*.38,z,Y-tt*1.25,.48,6-tt*1.07,nt);for(let Rt of[-1,1])D(A+Rt*(Y/2+tt*.32-.4),C+tt*.28,z,1,.45,5-tt*.88,nt)}D(A,C+1.9,z,Y-3,.24,.53,u)}function ut(A,C,z){D(A,z*.33,C,.56,z*.68,.56,m);for(let Y=0;Y<3;Y++)D(A,z*(.55+Y*.19),C,3.1-Y*.71,1.78,3.1-Y*.71,[2381641,3437148,5477740][Y],.37)}function Ut(A,C,z){D(A,z+2,C,5.2,4,4,m);for(let Y=-1;Y<=1;Y++)D(A+Y*1.44,z+2.4,C+2,1.1,1.85,.12,Y?u:l);D(A,z+4.34,C,5.9,.69,4.7,c),K(A+2,z+3.26,C+2.47)}D(118,-.52,110,104,1,66,7575153),D(91,.04,100,46,.14,42,4538968),D(141,.04,90,53,.16,21,7902362),D(140,.05,113,52,.16,24,12290920);for(let A of[100,121])D(117,.16,A,99,.25,4.2,14599318);for(let A of[91,115,140])D(A,.18,101,3.9,.28,42,14334607);for(let A=0;A<=19;A++){let C=51+A,z=.32+4.3*Math.max(0,1-((A-7)/7)**2);D(C,z,106.5,1.02,.39,4.8,m);for(let Y of[-1,1])D(C,z+.9,106.5+2.18*Y,1.1,.18,.21,l),D(C,z+.4,106.5+2.18*Y,.14,.85,.14,l)}for(let A=0;A<22;A++)D(69+A*2,.23,100,1.38,.06,.16,h),A%3===0&&K(69+A*2,5.35+Math.cos(A*.31),99);for(let A=0;A<4;A++)for(let C=0;C<2;C++)Ut(118+A*5.5,106+C*3.1,2.85-C*1.42);for(let A=0;A<10;A++)D(115,.41+A*.45,114-A,3,.55,1,h),K(113,2+A*.45,114-A);for(let[A,C]of["pearl","tofu","cutlet"].entries()){let[,,z,Y]=E(C),nt=[9915529,13586729,13580593][A];D(z,2.6,Y-6,16,5,2,c);for(let tt of[-1,1])D(z+tt*7.6,3,Y-2,.47,6,.5,m),K(z+tt*6.9,4,Y-1.9);for(let tt=-6;tt<=6;tt++)D(z+tt*1.27,5.7,Y-4,1.29,.45,6,tt%2?nt:h),D(z+tt*1.27,5.26,Y-1,1.29,1,.54,tt%2?nt:h,.17);if(D(z,1.05,Y-2,15.7,1.9,1.72,nt),D(z,2,Y-2,16,.3,2,h),M(F,z,6.54,Y-1.3,12,2.12,["\u73CD\u73E0\u5976\u8336","\u9165\u70B8\u81ED\u8C46\u8150","\u8D85\u5927\u96DE\u6392"][A],["#7c3265","#ac4422","#ab3026"][A]),A===0){D(z,8.2,Y-4,3.74,4.76,3.74,14788709,.54),D(z,10.62,Y-4,4.22,.46,4.2,h),D(z+.58,11.9,Y-4,.46,2.8,.46,l).rotation.z=-.29;for(let tt=-2;tt<3;tt++)it(z+tt*.69,8.3+.37*Math.cos(tt*4),Y-2.11,.32,.33,.33,3745083),D(z+tt*1.9,2.77,Y-2,.89,1.25,.84,_[(tt+2)%4],.2)}else if(A===1){for(let tt=-2;tt<3;tt++)D(z+tt*1.49,2.63,Y-2,1.37,.93,1.1,15772497,.14),D(z+tt*1.49,3.13,Y-2,.41,.17,.53,p);for(let tt=-1;tt<=1;tt++)D(z+tt*2,7.6,Y-4,1.93,2.51,2.58,u,.22).rotation.z=tt*.3}else for(let tt=0;tt<3;tt++)it(z+tt-1,8+tt*.59,Y-4,2.4,1.45,.86,15830052).rotation.z=tt*.52}for(let A=0;A<8;A++){let C=3+A*3.31;for(let z=0;z<4;z++){let Y=6.9+z*.57;D(128,C+z*.77,92,Y,.81,Y,2653051),D(128,C+z*.77+.35,92,Y+.2,.16,Y+.2,9492685)}for(let z of[-1,1])D(128+4.36*z,C+2.43,96,.71,.83,.71,u)}D(128,1.53,92,12,3,10,c),D(128,30,92,3,5,3,o),D(128,35,92,.4,7,.4,h),D(128,28.19,94,11,.49,10,h),M(F,128,26.72,98,6,2,"TAIPEI 101","#215652"),en=gt(i,128,0,98),I(en,0,0,0,9,.45,3,u);for(let A of[121,135])for(let C=0;C<4;C++)D(A,2+C*1.35,90,3,1.24,4,C%2?o:c);for(let A=0;A<4;A++)D(152,.38+A*.34,115,18-A,.48,8-A,9866113);for(let A=-2;A<=2;A++)D(152+A*3,4,115,.71,6,.72,l),K(152+A*3,5,117);dt(152,6.5,113,17,p),dt(152,9.1,113,11,l),M(F,152,7.6,117,8,2,"\u7948 \u798F \u5BAE","#572834");for(let A of[143,161])it(A,1.3,117,1,1.37,.9,10724762),it(A,2.53,117,1,1,1,12567471);for(let A=0;A<15;A++){let C=gt(i,0,0,0);I(C,0,0,0,1,1.52,1,_[A%4],.18),I(C,0,-.75,0,.76,.25,.7,u),Wt.push(C)}for(let A=0;A<14;A++){let C=gt(i,0,0,0);if(q(C,0,0,0,1.11,1.02,1.02,A%2?u:l),I(C,0,.91,0,.6,.41,.77,u),!A){I(C,0,0,0,2.89,2.11,2.29,l,.49);for(let z of[-1,1])q(C,z*.77,.55,1.18,.43,.46,.24,h),q(C,z*.77,.6,1.4,.18,.22,.12,c),I(C,z*.94,1.23,0,.34,1.4,.38,u).rotation.z=-z*.48;I(C,0,-.52,1.19,1.89,.42,.37,h)}zt.push(C)}for(let A=0;A<42;A++)Kt.push(I(i,0,0,0,.27,.63,.29,A%2?u:l));for(let A=0;A<9;A++)K(92+A*3,5,126),D(92+A*3,2.5,126,.12,5,.15,m);function U(A,C,z,Y=0){let nt=new Vi(A.map(([Se,le,ge])=>Gt(Se,ge||.42,le)),!0),tt=nt.getLength(),Rt=Math.ceil(tt/.93);for(let Se=0;Se<Rt;Se++){let le=Se/Rt,ge=nt.getPointAt(le),hn=nt.getTangentAt(le),pi=Math.atan2(-hn.z,hn.x);if(D(ge.x,ge.y,ge.z,1.15,.25,C,z).rotation.y=pi,Y){for(let Ai of[-1,1])D(ge.x+hn.z*Ai,ge.y+.19,ge.z-hn.x*Ai,1.2,.16,.16,11183512).rotation.y=pi;Se%4===0&&D(ge.x,ge.y*.5,ge.z,1.25,ge.y,1.5,m)}else Se%3===0&&(D(ge.x,ge.y+.14,ge.z,1.29,.06,.21,u).rotation.y=pi)}return nt}D(118,-.74,166,104,1.42,48,5801322),D(80,.21,112,20,.34,18,6391395);for(let A=0;A<4;A++)for(let C=0;C<5;C++)D(75+2.5*A,.5+A*.24,106+C*2,2.27,.93,1.65,C%2?8760657:6330168,.25);for(let A=0;A<5;A++)ut(72+A*3,117,4+A%3);M(F,80,3.6,115,10,1.88,"\u963F\u91CC\u5C71\u8336\u5712","#245541");for(let A=0;A<20;A++){let C=70+4.98*A,z=4.1+Math.cos(A*2)*2.2+Math.sin(A)*1.36;for(let Y=0;Y<5;Y++)D(C,z*(Y/5),184,9.3-1.68*Y,z*.34,9.7-1.7*Y,[3298893,4286808,5669985,7445106,11321736][Y],.42);ut(C,178+A%2,4+A%4)}for(let A=0;A<3;A++)for(let C=0;C<8;C++)ut(75+C*3.6,147+A*4.2,4+Math.sin(C)*1.6+A),ut(130+C*3.5,158+A*3.55,5.4+A+Math.cos(C));for(let A=0;A<6;A++)for(let C=0;C<10;C++)D(97+C*2.84,.44+.19*A,161+A*1.74+.88*Math.sin(C*.6),2.74,1.13,1.48,A%2?10271048:6923077,.25);for(let A=0;A<8;A++)D(112+Math.sin(A*.65)*1.4,.13,143+A*2.15,4,.23,2.33,7650744);for(let A of[119,124,129])Ut(A,146,0),ut(A,151,4);for(let A=0;A<4;A++)D(144,1.8,147,15,3.6,4.3,11619894),D(139+A*3.3,2,149.2,2.15,2.4,.23,h);dt(144,3.91,147,16,c),M(F,144,5.1,150,13,2,"\u963F\u91CC\u5C71 \u2022 ALISHAN","#763332"),oe=U([[153,96],[141,100],[117,100],[91,100],[73,100],[69.5,109],[69.5,139],[70,166],[76,175],[103,175],[141,175],[161,174],[167,165],[166,129],[166,102],[164,89],[154,85],[144,88],[145,94]],4.35,4277586),Ce=U([[149,153],[158,151],[161,137,2],[155,127,3],[126,125,2],[99,123,3],[78,124,4],[75,134,4],[83,140,3],[98,141,1],[104,149],[94,157,1],[80,159,2],[76,165,3],[89,170,2],[124,170],[155,169],[158,163],[150,158]],3.32,4863536,1);for(let A=0;A<6;A++){let C=145+A*2.86;D(C,.74,91,2.57,.73,1.28,c);for(let z of[-1,1])it(C+z*.83,.46,91,.46,.46,.42,ct);D(C+.73,1.4,91,.54,1.24,1.14,_[A%4])}M(F,153,3.87,91,12,1.82,"\u74B0\u5CF6 \u2022 SCOOTERS","#165448");for(let A=0;A<4;A++){let C=gt(i,0,0,0);ot.push(C),I(C,0,.68,0,6.3,1.31,3.5,l,.16),I(C,0,1.27,0,6.34,.28,3.56,h),I(C,0,1.94,-1.55,6.22,1.88,.29,l);for(let z of[-1,1]){I(C,z*1.51,2,-1.34,2.45,1.17,.24,16763508);for(let Y of[-1,1])q(C,z*1.91,.26,Y*1.61,.55,.55,.28,c)}A||(I(C,2.31,2,0,1.9,2.33,3.46,l),I(C,2.38,3.31,0,2.19,.34,3.73,c),q(C,3.32,1.59,0,.23,.48,.48,h))}for(let A=0;A<12;A++)ut(70+A*1.66,129+A%3*2,4+A%4),ut(121+A*1.72,128+A%2*2,4+A%5);for(let A=0;A<5;A++)for(let C=0;C<6;C++)D(93+A*2,.56,128+C*1.39,1.79,.92,1.2,C%2?5275971:8956237,.29);for(let A of[-1,1])D(80,4,138+2.7*A,5,7,1.65,c);D(80,8,138,6,2,7,4677975,.48),Le=q(i,140,5,164,4,4,1,16758098),W=new jn({color:16758360,transparent:!0,opacity:.35}),Le.material=W;for(let A=0;A<6;A++){let C=gt(i,0,0,0),z=[o,f,l,c,u,m][A];Et.push(C),I(C,0,.94,0,2.7,.97,1.09,z,.3),I(C,.9,1.53,0,.51,1.6,1.02,z),I(C,.88,2.19,0,.32,.27,1.9,c),q(C,1.24,1.83,0,.26,.35,.38,h);for(let Y of[-1,1])q(C,Y*1.04,.46,0,.54,.54,.52,c)}for(let A=0;A<6;A++){let C=gt(i,0,0,0);_t.push(C),I(C,0,0,0,1.64,2.38,1.64,l,.36),I(C,0,-1.22,0,1.2,.37,1.16,u)}for(let A=0;A<6;A++){let C=144+A*3.72;D(C,2,80,3.57,3.9,3.4,A%2?p:c),D(C,4.16,80,3.82,.42,3.81,m);for(let z=0;z<3;z++)D(C+(z-1)*.92,2.46,81.78,.64,1.35,.2,u)}for(let A=0;A<8;A++)ut(117+A*1.54,135+A%2*1.2,3.1+A%4);for(let A=0;A<12;A++){let C=70+A%6*7.2,z=A<6?79:102;D(C,1.56,z,.18,3,.18,m),K(C,3.29,z)}for(let[A,C,z,Y]of[[69.5,92,"\u5976 \u8336","#722662"],[112,92,"\u8C46 \u8150","#ac3026"],[69.5,113,"\u591C \u5E02","#225652"],[112,113,"\u96DE \u6392","#8f2520"]])D(A,2.5,C,.27,5,.27,m),M(F,A,4.7,C,3.66,1.8,z,Y);for(let A=0;A<3;A++){let C=124+A*5;D(C,.35,116,3.1,.48,1.7,m),D(C,.95,116,2.1,1.1,1.4,l);for(let z of[-1,1])D(C+z*.84,1.7,116,.23,2.6,.23,m);D(C,3.02,116,3.26,.35,2,u),K(C,2.21,117)}for(let A of[-1,1])D(150+A*6,.81,135,.38,1.78,.38,m),D(150+A*6,1.6,135,1.11,.35,1.24,u);for(let A=0;A<7;A++){let C=71+A*3.2,z=3+Math.sin(A*2)*2;for(let Y=0;Y<4;Y++)D(C,z*Y*.32,121.2,5.6-Y,.98,3.7-Y*.7,[3237464,4683621,6655344,9152121][Y],.32)}Ko(F)},w=function(){window.AudioContext&&(Ct??=new AudioContext,Ct.resume().catch(()=>{}))},Q=function(F){if(!S||!Ct||document.hidden||!no||F-P<.32)return;P=F;let D=Ct.createOscillator(),it=Ct.createGain(),at=Ct.currentTime;D.frequency.value=Math.floor(F*3)%2?193:290,D.frequency.exponentialRampToValueAtTime(60,at+.2),it.gain.value=Math.max(.001,Qr*.4),it.gain.exponentialRampToValueAtTime(.001,at+.29),D.connect(it),it.connect(Ct.destination),D.start(),D.stop(at+.3)},ht=function(F,D,it,at=0){it=(it%1+1)%1;let K=D.getTangentAt(it);F.position.copy(D.getPointAt(it)),F.position.x+=K.z*at,F.position.z-=K.x*at,F.rotation.y=Math.atan2(-K.z,K.x)},vt=function(){openPanel(),add(content,"h2","Pingxi \u2022 \u5929\u71C8\u5FC3\u9858");let F=(y?.lanterns||[]).filter(D=>D.end>Qe()).reverse();F.length||add(content,"p","The sky is waiting for its first wish.");for(let D of F){let it=add(content,"p",D.text,"skyLine");it.dataset.until=D.end,add(it,"small",new Date(D.at).toLocaleString("en-GB",{timeZone:"Asia/Bangkok"})+" \xB7 Bangkok")}},wt=function(F){let D=y.lanterns;if(!D?.length)return;let[it,at]=ui(129,0,121),K=Bt.clientWidth,dt=Bt.clientHeight;if(it<0||it>100||at<0||at>110)return;let ut=Math.min(D.length,K<680?1:K<1100?2:3),Ut=Math.floor(F/8500)*ut;for(let U=0;U<ut;U++){let A=D[(Ut+U)%D.length],C=e[U];A.end<=F||(C.hidden=!1,C.textContent!==A.text&&(C.textContent=A.text),C.style.setProperty("--glow",["#a83329","#905000","#11645e","#983758"][A.color]),C.style.left=Math.max(92*ut/2,Math.min(K-92*ut/2,it*K/100))+(U-(ut-1)/2)*184+"px",C.style.top=Math.max(43,Math.min(dt-145,at*dt/100-157))+(Ye?0:Math.sin(B+U)*6)+"px")}},ae=function(F,D){let it=(...K)=>q(F,...K),at=(...K)=>I(F,...K);if([0,1,11].includes(D)){let K=gt(F,1.93,.7,.19);F.pet=K,I(K,0,0,0,1.26,1.24,1.04,D===0?u:D===1?2368310:l,.3);for(let dt of[-1,1])q(K,dt*.24,.09,.52,.097,.1,.067,h),D===1&&q(K,dt*.46,.61,0,.21,.22,.21,c),D===11&&q(K,dt*.46,-.51,.53,.26,.26,.12,c);if(D===1)for(let dt of[-1,1])I(K,dt*.15,-.31,.54,.39,.11,.11,h).rotation.z=dt*.5;if(!D){I(K,0,.87,0,.13,.87,.16,l);for(let dt=-1;dt<=1;dt++)it(1.93+dt*.24,.36,.72,.1,.1,.1,m)}D===11&&I(K,0,.56,0,1.7,.29,1.15,h)}else if(D===2)at(0,3.56,0,1.78,.69,1.38,u,.15),at(0,3.94,0,.89,.13,.8,m);else if(D===3)it(0,1.89,-.72,1.27,1.49,.46,u).rotation.z=.42;else if(D===4){at(0,1.64,0,1.48,1.25,1.01,l);for(let K=0;K<9;K++)it((K%3-1)*.47,1.31+Math.floor(K/3)*.36,.53,.18,.14,.07,K%2?f:h)}else if(D===5)for(let K of[-1,1])at(K*.42,.19,.22,.81,.42,1.28,h),at(K*.42,.42,.41,.81,.14,.54,3239105);else if(D===6)it(0,3.06,0,1.12,.76,1,l),at(0,3,.81,1.9,.28,.59,u);else if(D===7){for(let K=0;K<5;K++)at(0,3.42+K*.28,0,1-K*.07,.23,1-K*.07,o);at(0,4.83,0,.13,.46,.13,c)}else if(D===10)for(let K of[-1,1])for(let dt=0;dt<6;dt++)it(K*(1+dt*.29),1.5+dt*.28,-.33,.26,.96,.22,u).rotation.z=-K*.61;else for(let K=0;K<12;K++)at(Math.cos(K*be/12)*1.47,D===8?4.06:.31,Math.sin(K*be/12)*1.47,.32,D===8?.59:.27,.32,D===8?l:_[K%4])},n=Vt("taiwanGate"),t=Ht(Yt,"LITTLE TAIWAN \u{1F1F9}\u{1F1FC} \xB7 Connecting\u2026",$);t.className="jpRow twGate";let e=Array.from({length:6},()=>{let F=add(Yt,"div","","twWish");return F.hidden=!0,F}),i=gt(he,0,0,0),s=[],r={},a={},o=5880233,l=14036537,c=2507612,h=16772036,u=16759364,f=16090267,p=3635300,m=9916473,_=[l,u,o,f],g=["Bubble Tea Pet","Formosan Black Bear Pet","Pineapple Cake Hat","Giant Fried Chicken Backpack","Taiwanese Floral Outfit","Blue & White Slippers","Retro Scooter Helmet","Mini Taipei 101 Hat","Sky Lantern Halo","Night Market Neon Aura","Golden Dragon Wings","Mini Forest Train Pet"],d=["Write my own wish","May we all be happy and healthy.","Good luck to our team!","More adventures together.","May our dreams take flight."],x=["Good things are coming your way.","May your day be filled with happiness.","New opportunities are waiting for you.","Wishing you peace, friendship, and good fortune."],y,v=!1,N=!1,R=0,L=!1,B=0,S=!0,b=!1,I=(F,...D)=>J(F,...D),q=(F,D,it,at,K,dt,ut,Ut)=>Gi(F,D,it,at,K,dt,ut,Ut),M=(F,D,it,at,K,dt,ut,Ut="#87263a")=>wn(F,D,it,at,K,dt,[ut],Ut,"#fff2cb"),E=F=>y?.sites?.[F],O=()=>te()?.liveRoom;window.twSite=E,n.onclick=$,window.taiwanBag=F=>{if(!y)return;let D=add(F,"details");add(D,"summary","Taiwan Collection \xB7 "+y.bag.length+" / 12");for(let[it,at]of g.entries()){if(!y.bag.includes(it)){add(D,"p","\u25C7 "+at);continue}let K=y.gear[Dn()]===it;Ht(D,(K?"Remove \u2022 ":"Equip \u2022 ")+at,async()=>{await Be("twWear","",{item:K?-1:it})&&(Ft.backpack(),content.querySelector("details").open=!0,Oe(0))}).className="chip"}};async function Tt(F,D,it=0){if(!E(F)||L)return;let at=te(),[K,,dt,ut]=E(F);if(!at)return Ft.toast("Open your personal link to play.");if(D==null){if(F==="pearl")return xt(K,["Classic Pearl Milk Tea","Brown Sugar Bubble Tea","Taro Bubble Tea"],Ut=>Tt(F,Ut));if(F==="wish"){openPanel(),add(content,"h2","Pingxi \u2022 Make a wish");let Ut=add(content,"select");d.forEach((A,C)=>Ut.add(new Option(A,C)));let U=add(content,"textarea");U.maxLength=120,U.placeholder="Write your wish\u2026  \u5BEB\u4E0B\u4F60\u7684\u9858\u671B",U.rows=3,Ut.onchange=()=>{U.value=d[Ut.selectedIndex]&&Ut.selectedIndex?d[Ut.selectedIndex]:""},add(content,"p","Anyone, including visitors, can read your wish for 24 hours. Choose a colour to publish. \u9078\u8272\u5373\u516C\u958B 24 \u5C0F\u6642\uFF0C\u8ACB\u52FF\u586B\u5BEB\u79C1\u4EBA\u8CC7\u6599\u3002"),["Vermilion","Golden","Jade","Rose"].forEach((A,C)=>Ht(content,A,()=>{if(!U.value.trim()){U.focus();return}dialog.close(),Tt(F,C,U.value.trim())}).className="chip");return}}L=!0;try{if(at.liveRoom&&(!confirm("Leave your current activity?")||!await Be("leave",at.liveRoom))||(F==="lion"&&S&&w(),!await Be("play",F,{item:D||0,message:it,publish:F==="wish"})))return;b=!1,tn(),cn=at,Wi=!0,$t=68/Math.max(26,ze*21),Ls(1),Nn()}finally{L=!1}}window.twSync=F=>{if(y=F.tw,!y){t.textContent="LITTLE TAIWAN \u{1F1F9}\u{1F1FC} \xB7 Connecting\u2026",i.visible=!1;for(let it of Object.values(a))it.row.hidden=!0;return}v||(v=!0,ue(),t.textContent="\u{1F1F9}\u{1F1FC} ENTER LITTLE TAIWAN");let D=y.news;D&&D.at!==R&&F.now-D.at<5e3&&(R=D.at,Ft.toast(D.id==="temple"?x[D.pick]:"Alishan \u2022 "+g[D.pick]+" \xB7 Backpack"))};let ot=[],mt=[],Et=[],_t=[],zt=[],Wt=[],Kt=[],Ce,oe,Le,W,en,ne=add(Yt,"div","\u4E03\u91CC\u9999","twSingerName");ne.hidden=!0;let se,Ct,P=0,lt=F=>Math.max(0,Math.min(1,F)),rt=add(Bt,"div","","twDawn");rt.hidden=!0,rt.innerHTML="<i></i><b></b><em></em><small>\u963F \u91CC \u5C71\u3000 \u2022\u3000 FIRST LIGHT</small>";let At=Ht(Bt,"TAIWAN \u2022 EXPLORE",$);At.className="jpTitle twExplore",At.hidden=!0,setInterval(()=>{if(dialog.open)for(let F of content.querySelectorAll(".skyLine"))+F.dataset.until<=Qe()&&F.remove()},1e3),window.twTick=F=>{let D=Qe(),it=O(),at=E(it),K=!!y&&re.right>51&&re.left<171&&re.bottom<-42,[dt,ut]=ui(60,5,106.5);t.hidden=dt<0||dt>100||ut<0||ut>100||68/$t>155,t.hidden||(t.style.left=dt+"%",t.style.top=ut+"%"),At.hidden=!K||de<59||Ae>-41||!!at,rt.hidden=!(K&&it==="ali"&&He.ali.room&&D-He.ali.room.start>34700),ne.hidden=!K;for(let nt of e)nt.hidden=!0;if(!y)return;if(i.visible=K,!K&&!at){for(let nt of Object.values(a))nt.row.hidden=!0;return}N||Re(),K&&wt(D),Ye||(B+=F),se(B);let Ut=He.ali.room,U=Ut?(D-Ut.start)/48e3:D%48e3/48e3;ot.forEach((nt,tt)=>ht(nt,Ce,U+(1.5-tt)*6.61/Ce.getLength()));let A=lt((U-.74)*4);rt.hidden||rt.style.setProperty("--rise",A.toFixed(2)),Le.position.y=4+A*7,W.opacity=.44+A*.56,W.color.setHex(A>.4?16766585:15041883),Wt.forEach((nt,tt)=>{nt.position.set(118+tt*1.45+Math.sin(B+tt),3+(B*1.2+tt*5.1)%13,107+tt%3),nt.rotation.z=.13*Math.sin(tt+B)});let C=He.lion.room,z=C?(D-C.start)/18e3:0;function Y(nt){let tt=z*be-nt*.124;return[103+13*Math.sin(tt),132+4*Math.cos(tt)]}zt.forEach((nt,tt)=>{let[Rt,Se]=Y(tt);nt.visible=tt<(C?.seats.length===1?3:14),nt.position.set(Rt,5+Math.sin(B*6-tt*.65),Se),nt.rotation.y=1.54-z*be+tt*.124}),it==="lion"&&Q(B),Kt.forEach((nt,tt)=>{if(nt.visible=z>.81,nt.visible){let Rt=(z-.81)*38;nt.position.set(103+Math.cos(tt*2)*Rt+(tt%3-1)*9,9+Math.sin(tt*2)*Rt,131+tt%3),nt.rotation.z=tt*2}}),Et.forEach((nt,tt)=>{nt.visible=!1}),_t.forEach(nt=>nt.visible=!1),en.position.y=.3;for(let[nt,tt]of Object.entries(a)){let{row:Rt,name:Se,go:le,tools:ge,exit:hn,x:pi,z:Ai}=tt,Fn=He[nt],Ns=Fn.room,$i=Ns?.seats.find(_n=>_n.uid===Dn()),Xn=!!$i;for(let _n of Ns?.seats||[]){let sa=jo(_n.uid),ei=sa?.sharedSeat?.ride.g;if(!ei||sa.liveRoom!==nt)continue;let T=_n.slot,G=(D-_n.at)/1e3;if(ei.position.set(pi+(T-(Fn.cap-1)/2)*2.45,.42,Ai),nt==="ali"){let Z=ot[T>>1];ei.position.copy(Z.localToWorld(Gt(T%2?1.12:-1.42,1.4,0)))}if(nt==="scoot"){let Z=Et[T];Z.visible=!0,ht(Z,oe,G/62+T*.009,(T%3-1)*.67),Z.children[0].material=Sn[[o,f,l,c,u,m][_n.item]],Z.scale.setScalar(_n.item===2?1.55:1),ei.position.copy(Z.position),ei.position.y+=Z.scale.x*1.19,ei.rotation.y=Z.rotation.y}if(nt==="lion"){let[Z,et]=Y(T*1.45);ei.position.set(Z,.48,et)}if(nt==="wish"){let Z=_t[T];Z.visible=!0,Z.children[0].material=Sn[_[_n.item]],Z.position.set(ei.position.x+Math.sin(G),3.6+G*1.32,Ai-G*.43)}if(nt==="sky101"){let Z=_n.glide?lt((D-_n.glide)/9200):0,et=28*lt(G/3)*(1-Z);en.position.y=Math.max(en.position.y,et),ei.position.set(pi+(T-2.5)*1.47-36*Z+Math.sin(Z*be)*7,.63+et,98+5*Z)}}let[Ki,Fs]=ui(pi,0,Ai+2),Qi=Bt.clientWidth<760||Bt.clientHeight<425;if(Rt.hidden=!Xn&&(!K||Ki<0||Ki>100||Fs<0||Fs>100||68/$t>(Qi?52:128)),Rt.hidden)continue;Rt.classList.toggle("jpActive",Xn),le.hidden=Xn,ge.hidden=hn.hidden=!Xn,Rt.style.left=Xn?"50%":"clamp(80px,"+Ki+"%,calc(100% - 80px))",Rt.style.top=Xn?"auto":"clamp(8px,"+Fs+"%,calc(100% - 82px))",!Xn&&Qi&&nt==="ali"&&(Rt.style.top="clamp(10px,"+Fs+"%,calc(100% - 132px))"),Rt.style.bottom=Xn?Qi?"60px":"14px":"auto";let mi=Fn.players.length+"/"+Fn.cap;if(Xn){let _n=(D-$i.at)/1e3;nt==="sky101"?(ge.hidden=_n<3||!!$i.glide,mi=$i.glide?"Gliding":_n<3?"Ascending":"Observation deck"):nt==="wish"?mi="Wish released \u2022 24h":nt==="ali"?mi=U>.74?"Sunrise":U>.48?"Tea terraces":"Forest line":nt==="lion"?mi=Ns.seats.length===1?"Lion dance":"Dragon dance":nt==="scoot"?mi="Island tour \xB7 "+Math.max(0,Math.ceil(($i.until-D)/1e3))+"s":mi="Enjoy!"}let ro=Fn.title+" \xB7 "+mi;Se.textContent!==ro&&(Se.textContent=ro)}},window.twPose=F=>{let D=Ft.uid(F),it=E(F.liveRoom)?F.liveRoom:"",at=He[it]?.room?.seats.find(z=>z.uid===D),K=Qe(),dt=y?.effects[D],ut=dt?.end>K&&!F.play&&!F.seat?dt.id:"",Ut=y?.gear[D],U=at?(K-at.at)/1e3:B;F.twGear!==Ut&&(F.twObj?.removeFromParent(),F.twGear=Ut,F.twObj=null,Ut!=null&&(F.twObj=gt(F.root,0,0,0),ae(F.twObj,Ut))),F.twObj?.pet&&(F.twObj.pet.position.y=.85+.19*Math.sin(B*4));let A=it+ut+(ut?dt.item:"")+(at?.glide?"glide":"");if(A!==F.twKey&&(F.twKey==="tofu0"&&!F.play&&(F.arms[0].rotation.x=0),F.twKey==="cutlet0"&&!F.play&&(F.body.position.y=0),F.twHide&&!F.jpSuit&&(F.body.visible=!0),F.twHide=!1,F.twKey=A,F.tw?.removeFromParent(),F.tw=null,A)){let z=F.tw=gt(F.root,0,0,0),Y=(...tt)=>q(z,...tt),nt=(...tt)=>I(z,...tt);if(ut==="pearl"){F.twHide=!0,F.body.visible=!1;let tt=[4531768,13333807,11239638][dt.item];Y(0,1.46,0,1.46,1.45,1.33,tt);for(let Rt of[-1,1])Y(Rt*.54,.25,.2,.47,.28,.48,tt),Y(Rt*1.37,1.44,0,.32,.45,.32,tt),Y(Rt*.45,1.77,1.26,.19,.26,.12,h),Y(Rt*.45,1.77,1.35,.12,.18,.08,c),Y(Rt*.81,1.37,1.09,.21,.12,.12,f);if(Y(0,1.27,1.32,.32,.12,.1,l),dt.item||(nt(0,2.89,0,1.74,.23,1.91,h),nt(.27,3.24,0,.22,.98,.22,l).rotation.z=.32),dt.item===1){Y(0,2.56,0,1.2,.44,1.09,m);for(let Rt=-1;Rt<=1;Rt++)Y(Rt*.66,2.47,1,.19,.54,.21,m)}if(dt.item===2)for(let Rt of[-1,1])Y(Rt*.72,2.97,0,.41,.81,.39,tt).rotation.z=-Rt*.32}if(ut==="tofu"||ut==="pearl"){z.bits=[];for(let tt=0;tt<8;tt++)z.bits.push(Y(0,0,0,.18,.18,.18,ut==="tofu"?10075752:[m,u,14522362][dt.item]))}if(ut==="cutlet"){z.plumes=[];for(let tt=0;tt<8;tt++)z.plumes.push(Y(0,0,0,.1,.33,.12,h))}if(ut==="cutlet")for(let tt of[-1,1])for(let Rt=0;Rt<6;Rt++)Y(tt*(1+Rt*.33),1.85+Rt*.26,-.26,.36,1,.24,h).rotation.z=-tt*.66;if(it==="pearl"&&(nt(.55,1.89,.91,1,.99,.83,[m,u,10516151][at.item]),nt(.52,2.6,.83,.12,.59,.14,h)),it==="tofu"&&nt(.24,1.87,.95,1.1,.91,.95,u),it==="cutlet"&&(Y(.79,1.91,1.12,1.71,2.24,.58,u).rotation.z=.5),it==="temple")for(let tt of[-1,1])Y(tt*.48,.4,1.26,.32,.18,.69,l).rotation.z=tt*.87;if(it==="scoot"){if(ae(z,6),at.item===5)for(let tt of[-1,1])Y(tt*.73,3.66,0,.39,.38,.33,m);if(at.item===4)for(let tt=-1;tt<2;tt++)nt(tt*.47,3.8,0,.25,.64,.27,u);at.item===3&&nt(0,2.92,.91,1.99,.34,.34,o)}if(at?.glide)for(let tt=-3;tt<=3;tt++)Y(tt*.88,6.1-.14*tt*tt,0,.81,.87,1.83,_[(tt+3)%4]),Math.abs(tt)===3&&(nt(tt*.55,3.52,0,.06,3.66,.08,h).rotation.z=-tt*.19)}let C=F.tw;if(C){if(ut==="tofu"&&(F.arms[0].rotation.x=-.5+.25*Math.sin(U*6)),ut==="pearl"&&(C.position.y=Math.abs(Math.sin(U*(dt.item===0?6:3)))*.68,C.rotation.z=Math.sin(U*5)*(dt.item===2?.37:.1)),C.bits&&C.bits.forEach((z,Y)=>{let nt=U+Y*be/8;if(z.position.set(1.87*Math.sin(nt),ut==="tofu"?(U*2+Y)%4:.55+Math.sin(nt*3)*.31,1.85*Math.cos(nt)),ut==="pearl"&&dt.item===1){let tt=(U+Y*.25)%2;z.position.z=-tt*1.7,z.position.y=.24,z.position.x=Math.sin(Y)*.78}z.scale.setScalar(ut==="tofu"?.22+.14*Math.sin(nt):.17)}),ut==="cutlet"){C.plumes.forEach((Y,nt)=>{Y.position.set((nt%2?1:-1)*(1.1+(nt+U)%2),2-(nt*.65+U*1.7)%3,.6),Y.rotation.z=nt+U});let z=1.89+Math.sin(U*3);C.position.y=z,F.body.position.y=z,C.rotation.z=.16*Math.sin(U*8)}it==="temple"&&(C.position.y=Math.abs(Math.sin(U*4))*1.31,C.rotation.x=U*4,F.body.rotation.x=.39*Math.abs(Math.sin(U*3))),["cutlet","pearl","tofu"].includes(it)&&(C.position.y=.43*Math.sin(U*7),F.arms[0].rotation.x=-1.32,it==="tofu"&&(F.body.rotation.z=.24*Math.sin(U*13))),it==="lion"&&(F.arms[0].rotation.x=F.arms[1].rotation.x=-2.46),it==="scoot"&&(F.arms[0].rotation.x=F.arms[1].rotation.x=-1.3,F.body.rotation.y=C.rotation.y=Et[at.slot].rotation.y+Math.PI/2)}}}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
