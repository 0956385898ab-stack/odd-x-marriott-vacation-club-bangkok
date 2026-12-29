(()=>{var Bd=0,ou=1,zd=2;var pf=1,kd=2,Ei=3,$i=0,gn=1,Rn=2,ji=0,or=1,au=2,lu=3,cu=4,Vd=5,Ss=100,Hd=101,Gd=102,Wd=103,Xd=104,qd=200,Yd=201,Zd=202,jd=203,Gl=204,Wl=205,Jd=206,$d=207,Kd=208,Qd=209,tp=210,ep=211,np=212,ip=213,sp=214,Xl=0,ql=1,Yl=2,hr=3,Zl=4,jl=5,Jl=6,$l=7,mf=0,rp=1,op=2,Ji=0,ap=1,lp=2,cp=3,hp=4,up=5,fp=6,dp=7;var gf=300,ur=301,fr=302,Kl=303,Ql=304,Da=306,tc=1e3,Es=1001,ec=1002,Qn=1003,pp=1004;var zo=1005;var ui=1006,cl=1007;var As=1008;var Pi=1009,xf=1010,_f=1011,Qr=1012,dh=1013,Cs=1014,Ci=1015,fo=1016,ph=1017,mh=1018,dr=1020,yf=35902,vf=1021,Mf=1022,Kn=1023,bf=1024,Sf=1025,ar=1026,pr=1027,wf=1028,gh=1029,Tf=1030,xh=1031;var _h=1033,ha=33776,ua=33777,fa=33778,da=33779,nc=35840,ic=35841,sc=35842,rc=35843,oc=36196,ac=37492,lc=37496,cc=37808,hc=37809,uc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,xc=37816,_c=37817,yc=37818,vc=37819,Mc=37820,bc=37821,pa=36492,Sc=36494,wc=36495,Ef=36283,Tc=36284,Ec=36285,Ac=36286;var ma=2300,Cc=2301,hl=2302,hu=2400,uu=2401,fu=2402;var mp=3200,gp=3201;var Af=0,xp=1,Yi="",hn="srgb",br="srgb-linear",Ua="linear",_e="srgb";var Xs=7680;var du=519,_p=512,yp=513,vp=514,Cf=515,Mp=516,bp=517,Sp=518,wp=519,pu=35044;var mu="300 es",Ri=2e3,ga=2001,Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ul=Math.PI/180,Rc=180/Math.PI;function po(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function rn(n,t,e){return Math.max(t,Math.min(e,n))}function Tp(n,t){return(n%t+t)%t}function fl(n,t,e){return(1-e)*n+e*t}function Gr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ct=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(rn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],m=i[8],v=s[0],g=s[3],d=s[6],_=s[1],b=s[4],M=s[7],P=s[2],E=s[5],C=s[8];return r[0]=a*v+o*_+l*P,r[3]=a*g+o*b+l*E,r[6]=a*d+o*M+l*C,r[1]=c*v+h*_+u*P,r[4]=c*g+h*b+u*E,r[7]=c*d+h*M+u*C,r[2]=f*v+p*_+m*P,r[5]=f*g+p*b+m*E,r[8]=f*d+p*M+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,m=e*u+i*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(dl.makeScale(t,e)),this}rotate(t){return this.premultiply(dl.makeRotation(-t)),this}translate(t,e){return this.premultiply(dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dl=new kt;function Rf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ep(){let n=xa("canvas");return n.style.display="block",n}var gu={};function Zr(n){n in gu||(gu[n]=!0,console.warn(n))}function Ap(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Cp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Rp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var re={enabled:!0,workingColorSpace:br,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(n.r=Ii(n.r),n.g=Ii(n.g),n.b=Ii(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(n.r=lr(n.r),n.g=lr(n.g),n.b=lr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Yi?Ua:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xu=[.64,.33,.3,.6,.15,.06],_u=[.2126,.7152,.0722],yu=[.3127,.329],vu=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re.define({[br]:{primaries:xu,whitePoint:yu,transfer:Ua,toXYZ:vu,fromXYZ:Mu,luminanceCoefficients:_u,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:xu,whitePoint:yu,transfer:_e,toXYZ:vu,fromXYZ:Mu,luminanceCoefficients:_u,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}});var qs,Ic=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qs===void 0&&(qs=xa("canvas")),qs.width=t.width,qs.height=t.height;let i=qs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=qs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ii(e[i]/255)*255):e[i]=Ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ip=0,_a=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=po(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pl(s[a].image)):r.push(pl(s[a]))}else r=pl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function pl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ic.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pp=0,In=class n extends Ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Es,s=Es,r=ui,a=As,o=Kn,l=Pi,c=n.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=po(),this.name="",this.source=new _a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tc:t.x=t.x-Math.floor(t.x);break;case Es:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tc:t.y=t.y-Math.floor(t.y);break;case Es:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=gf;In.DEFAULT_ANISOTROPY=1;var De=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],m=l[9],v=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(p+1)/2,P=(d+1)/2,E=(h+f)/4,C=(u+v)/4,D=(m+g)/4;return b>M&&b>P?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=C/i):M>P?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=E/s,r=D/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=C/r,s=D/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends Ki{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new In(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new _a(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends Pc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ya=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lc=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==f||c!==p||h!==m){let g=1-o,d=l*f+c*p+h*m+u*v,_=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let P=Math.sqrt(b),E=Math.atan2(P,d*_);g=Math.sin(g*E)/P,o=Math.sin(o*E)/P}let M=o*_;if(l=l*g+f*M,c=c*g+p*M,h=h*g+m*M,u=u*g+v*M,g===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*f,t[e+1]=l*m+h*f+c*u-o*p,t[e+2]=c*m+h*p+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"YZX":this._x=f*h*u+c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u-f*p*m;break;case"XZY":this._x=f*h*u-c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(rn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(rn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new U,bu=new Qi,Rs=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ko.copy(i.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wr),Vo.subVectors(this.max,Wr),Ys.subVectors(t.a,Wr),Zs.subVectors(t.b,Wr),js.subVectors(t.c,Wr),Vi.subVectors(Zs,Ys),Hi.subVectors(js,Zs),gs.subVectors(Ys,js);let e=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-gs.z,gs.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,gs.z,0,-gs.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-gs.y,gs.x,0];return!gl(e,Ys,Zs,js,Vo)||(e=[1,0,0,0,1,0,0,0,1],!gl(e,Ys,Zs,js,Vo))?!1:(Ho.crossVectors(Vi,Hi),e=[Ho.x,Ho.y,Ho.z],gl(e,Ys,Zs,js,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mi=[new U,new U,new U,new U,new U,new U,new U,new U],jn=new U,ko=new Rs,Ys=new U,Zs=new U,js=new U,Vi=new U,Hi=new U,gs=new U,Wr=new U,Vo=new U,Ho=new U,xs=new U;function gl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xs.fromArray(n,r);let o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Lp=new Rs,Xr=new U,xl=new U,mr=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Lp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Xr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(xl)),this.expandByPoint(Xr.copy(t.center).sub(xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new U,_l=new U,Go=new U,Gi=new U,yl=new U,Wo=new U,vl=new U,to=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){_l.copy(t).add(e).multiplyScalar(.5),Go.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(_l);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Go),o=Gi.dot(this.direction),l=-Gi.dot(Go),c=Gi.lengthSq(),h=Math.abs(1-a*a),u,f,p,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_l).addScaledVector(Go,f),p}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let i=bi.dot(this.direction),s=bi.dot(bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,i,s,r){yl.subVectors(e,t),Wo.subVectors(i,t),vl.crossVectors(yl,Wo);let a=this.direction.dot(vl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gi.subVectors(this.origin,t);let l=o*this.direction.dot(Wo.crossVectors(Gi,Wo));if(l<0)return null;let c=o*this.direction.dot(yl.cross(Gi));if(c<0||l+c>a)return null;let h=-o*Gi.dot(vl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,f,p,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,p,m,v,g)}set(t,e,i,s,r,a,o,l,c,h,u,f,p,m,v,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=m,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),a=1/Js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,m=c*h,v=c*u;e[0]=f+v*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,m=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dp,t,Up)}lookAt(t,e,i){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Wi.crossVectors(i,En),Wi.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Wi.crossVectors(i,En)),Wi.normalize(),Xo.crossVectors(En,Wi),s[0]=Wi.x,s[4]=Xo.x,s[8]=En.x,s[1]=Wi.y,s[5]=Xo.y,s[9]=En.y,s[2]=Wi.z,s[6]=Xo.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],m=i[2],v=i[6],g=i[10],d=i[14],_=i[3],b=i[7],M=i[11],P=i[15],E=s[0],C=s[4],D=s[8],x=s[12],y=s[1],T=s[5],I=s[9],R=s[13],z=s[2],Z=s[6],X=s[10],et=s[14],q=s[3],rt=s[7],mt=s[11],At=s[15];return r[0]=a*E+o*y+l*z+c*q,r[4]=a*C+o*T+l*Z+c*rt,r[8]=a*D+o*I+l*X+c*mt,r[12]=a*x+o*R+l*et+c*At,r[1]=h*E+u*y+f*z+p*q,r[5]=h*C+u*T+f*Z+p*rt,r[9]=h*D+u*I+f*X+p*mt,r[13]=h*x+u*R+f*et+p*At,r[2]=m*E+v*y+g*z+d*q,r[6]=m*C+v*T+g*Z+d*rt,r[10]=m*D+v*I+g*X+d*mt,r[14]=m*x+v*R+g*et+d*At,r[3]=_*E+b*y+M*z+P*q,r[7]=_*C+b*T+M*Z+P*rt,r[11]=_*D+b*I+M*X+P*mt,r[15]=_*x+b*R+M*et+P*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],m=t[3],v=t[7],g=t[11],d=t[15];return m*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*p-i*l*p)+v*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+g*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],m=t[12],v=t[13],g=t[14],d=t[15],_=u*g*c-v*f*c+v*l*p-o*g*p-u*l*d+o*f*d,b=m*f*c-h*g*c-m*l*p+a*g*p+h*l*d-a*f*d,M=h*v*c-m*u*c+m*o*p-a*v*p-h*o*d+a*u*d,P=m*u*l-h*v*l-m*o*f+a*v*f+h*o*g-a*u*g,E=e*_+i*b+s*M+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=_*C,t[1]=(v*f*r-u*g*r-v*s*p+i*g*p+u*s*d-i*f*d)*C,t[2]=(o*g*r-v*l*r+v*s*c-i*g*c-o*s*d+i*l*d)*C,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*p-i*l*p)*C,t[4]=b*C,t[5]=(h*g*r-m*f*r+m*s*p-e*g*p-h*s*d+e*f*d)*C,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*d-e*l*d)*C,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*C,t[8]=M*C,t[9]=(m*u*r-h*v*r-m*i*p+e*v*p+h*i*d-e*u*d)*C,t[10]=(a*v*r-m*o*r+m*i*c-e*v*c-a*i*d+e*o*d)*C,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*C,t[12]=P*C,t[13]=(h*v*s-m*u*s+m*i*f-e*v*f-h*i*g+e*u*g)*C,t[14]=(m*o*s-a*v*s-m*i*l+e*v*l+a*i*g-e*o*g)*C,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,m=r*u,v=a*h,g=a*u,d=o*u,_=l*c,b=l*h,M=l*u,P=i.x,E=i.y,C=i.z;return s[0]=(1-(v+d))*P,s[1]=(p+M)*P,s[2]=(m-b)*P,s[3]=0,s[4]=(p-M)*E,s[5]=(1-(f+d))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(m+b)*C,s[9]=(g-_)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Js.set(s[0],s[1],s[2]).length(),a=Js.set(s[4],s[5],s[6]).length(),o=Js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);let c=1/r,h=1/a,u=1/o;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Ri){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,m;if(o===Ri)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ga)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ri){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*c,p=(i+s)*h,m,v;if(o===Ri)m=(a+r)*u,v=-2*u;else if(o===ga)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Js=new U,Jn=new ye,Dp=new U(0,0,0),Up=new U(1,1,1),Wi=new U,Xo=new U,En=new U,Su=new ye,wu=new Qi,fi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Su,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wu.setFromEuler(this),this.setFromQuaternion(wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Np=0,Tu=new U,$s=new Qi,Si=new ye,qo=new U,qr=new U,Fp=new U,Op=new Qi,Eu=new U(1,0,0),Au=new U(0,1,0),Cu=new U(0,0,1),Ru={type:"added"},Bp={type:"removed"},Ks={type:"childadded",child:null},Ml={type:"childremoved",child:null},on=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new fi,i=new Qi,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new kt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(Eu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qo.copy(t):qo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(qr,qo,this.up):Si.lookAt(qo,qr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Si),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ru),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),Ml.child=t,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ru),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,Fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};on.DEFAULT_UP=new U(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new U,wi=new U,bl=new U,Ti=new U,Qs=new U,tr=new U,Iu=new U,Sl=new U,wl=new U,Tl=new U,El=new De,Al=new De,Cl=new De,ws=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$n.subVectors(s,e),wi.subVectors(i,e),bl.subVectors(t,e);let a=$n.dot($n),o=$n.dot(wi),l=$n.dot(bl),c=wi.dot(wi),h=wi.dot(bl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return El.setScalar(0),Al.setScalar(0),Cl.setScalar(0),El.fromBufferAttribute(t,e),Al.fromBufferAttribute(t,i),Cl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(El,r.x),a.addScaledVector(Al,r.y),a.addScaledVector(Cl,r.z),a}static isFrontFacing(t,e,i,s){return $n.subVectors(i,e),wi.subVectors(t,e),$n.cross(wi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),$n.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Qs.subVectors(s,i),tr.subVectors(r,i),Sl.subVectors(t,i);let l=Qs.dot(Sl),c=tr.dot(Sl);if(l<=0&&c<=0)return e.copy(i);wl.subVectors(t,s);let h=Qs.dot(wl),u=tr.dot(wl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Qs,a);Tl.subVectors(t,r);let p=Qs.dot(Tl),m=tr.dot(Tl);if(m>=0&&p<=m)return e.copy(r);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(tr,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Iu.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Iu,o);let d=1/(g+v+f);return a=v*d,o=f*d,e.copy(i).addScaledVector(Qs,a).addScaledVector(tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Rl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=Tp(t,1),e=rn(e,0,1),i=rn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Rl(a,r,t+1/3),this.g=Rl(a,r,t),this.b=Rl(a,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let i=If[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return re.fromWorkingColorSpace(sn.copy(this),t),Math.round(rn(sn.r*255,0,255))*65536+Math.round(rn(sn.g*255,0,255))*256+Math.round(rn(sn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(sn.copy(this),e);let i=sn.r,s=sn.g,r=sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=hn){re.fromWorkingColorSpace(sn.copy(this),t);let e=sn.r,i=sn.g,s=sn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Yo);let i=fl(Xi.h,Yo.h,e),s=fl(Xi.s,Yo.s,e),r=fl(Xi.l,Yo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new $t;$t.NAMES=If;var zp=0,ts=class extends Ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=po(),this.name="",this.blending=or,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Wl,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gl&&(i.blendSrc=this.blendSrc),this.blendDst!==Wl&&(i.blendDst=this.blendDst),this.blendEquation!==Ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==du&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ti=class extends ts{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new U,Zo=new Ct,xn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pu,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=mn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gr(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gr(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gr(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pu&&(t.usage=this.usage),t}};var va=class extends xn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ma=class extends xn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends xn{constructor(t,e,i){super(new Float32Array(t),e,i)}},kp=0,Bn=new ye,Il=new on,er=new U,An=new Rs,Yr=new Rs,qe=new U,Ye=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rf(t)?Ma:va)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return Il.lookAt(t),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(An.min,Yr.min),An.expandByPoint(qe),qe.addVectors(An.max,Yr.max),An.expandByPoint(qe)):(An.expandByPoint(Yr.min),An.expandByPoint(Yr.max))}An.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qe.fromBufferAttribute(o,c),l&&(er.fromBufferAttribute(t,c),qe.add(er)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new U,l[D]=new U;let c=new U,h=new U,u=new U,f=new Ct,p=new Ct,m=new Ct,v=new U,g=new U;function d(D,x,y){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,x),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),m.sub(f);let T=1/(p.x*m.y-m.x*p.y);isFinite(T)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(T),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(T),o[D].add(v),o[x].add(v),o[y].add(v),l[D].add(g),l[x].add(g),l[y].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,x=_.length;D<x;++D){let y=_[D],T=y.start,I=y.count;for(let R=T,z=T+I;R<z;R+=3)d(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let b=new U,M=new U,P=new U,E=new U;function C(D){P.fromBufferAttribute(s,D),E.copy(P);let x=o[D];b.copy(x),b.sub(P.multiplyScalar(P.dot(x))).normalize(),M.crossVectors(E,x);let T=M.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,T)}for(let D=0,x=_.length;D<x;++D){let y=_[D],T=y.start,I=y.count;for(let R=T,z=T+I;R<z;R+=3)C(t.getX(R+0)),C(t.getX(R+1)),C(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)f[m++]=c[p++]}return new xn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pu=new ye,_s=new to,jo=new mr,Lu=new U,Jo=new U,$o=new U,Ko=new U,Pl=new U,Qo=new U,Du=new U,ta=new U,be=class extends on{constructor(t=new Ye,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Pl.fromBufferAttribute(u,t),a?Qo.addScaledVector(Pl,h):Qo.addScaledVector(Pl.sub(e),h))}e.add(Qo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(r),_s.copy(t.ray).recast(t.near),!(jo.containsPoint(_s.origin)===!1&&(_s.intersectSphere(jo,Lu)===null||_s.origin.distanceToSquared(Lu)>(t.far-t.near)**2))&&(Pu.copy(r).invert(),_s.copy(t.ray).applyMatrix4(Pu),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],d=a[g.materialIndex],_=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=_,P=b;M<P;M+=3){let E=o.getX(M),C=o.getX(M+1),D=o.getX(M+2);s=ea(this,d,t,i,c,h,u,E,C,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=m,d=v;g<d;g+=3){let _=o.getX(g),b=o.getX(g+1),M=o.getX(g+2);s=ea(this,a,t,i,c,h,u,_,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],d=a[g.materialIndex],_=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=_,P=b;M<P;M+=3){let E=M,C=M+1,D=M+2;s=ea(this,d,t,i,c,h,u,E,C,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,d=v;g<d;g+=3){let _=g,b=g+1,M=g+2;s=ea(this,a,t,i,c,h,u,_,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Vp(n,t,e,i,s,r,a,o){let l;if(t.side===gn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===$i,o),l===null)return null;ta.copy(o),ta.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ta);return c<e.near||c>e.far?null:{distance:c,point:ta.clone(),object:n}}function ea(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Jo),n.getVertexPosition(l,$o),n.getVertexPosition(c,Ko);let h=Vp(n,t,e,i,Jo,$o,Ko,Du);if(h){let u=new U;ws.getBarycoord(Du,Jo,$o,Ko,u),s&&(h.uv=ws.getInterpolatedAttribute(s,o,l,c,u,new Ct)),r&&(h.uv1=ws.getInterpolatedAttribute(r,o,l,c,u,new Ct)),a&&(h.normal=ws.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};ws.getNormal(Jo,$o,Ko,f.normal),h.face=f,h.barycoord=u}return h}var zn=class n extends Ye{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function m(v,g,d,_,b,M,P,E,C,D,x){let y=M/C,T=P/D,I=M/2,R=P/2,z=E/2,Z=C+1,X=D+1,et=0,q=0,rt=new U;for(let mt=0;mt<X;mt++){let At=mt*T-R;for(let jt=0;jt<Z;jt++){let Me=jt*y-I;rt[v]=Me*_,rt[g]=At*b,rt[d]=z,c.push(rt.x,rt.y,rt.z),rt[v]=0,rt[g]=0,rt[d]=E>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(jt/C),u.push(1-mt/D),et+=1}}for(let mt=0;mt<D;mt++)for(let At=0;At<C;At++){let jt=f+At+Z*mt,Me=f+At+Z*(mt+1),J=f+(At+1)+Z*(mt+1),st=f+(At+1)+Z*mt;l.push(jt,Me,st),l.push(Me,J,st),q+=6}o.addGroup(p,q,x),p+=q,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function cn(n){let t={};for(let e=0;e<n.length;e++){let i=gr(n[e]);for(let s in i)t[s]=i[s]}return t}function Hp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Pf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Gp={clone:gr,merge:cn},Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends ts{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=Hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ba=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new U,Uu=new Ct,Nu=new Ct,Cn=class extends ba{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rc*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Uu,Nu),e.subVectors(Nu,Uu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ul*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nr=-90,ir=1,Dc=class extends on{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new Cn(nr,ir,t,e);r.layers=this.layers,this.add(r);let a=new Cn(nr,ir,t,e);a.layers=this.layers,this.add(a);let o=new Cn(nr,ir,t,e);o.layers=this.layers,this.add(o);let l=new Cn(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new Cn(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Sa=class extends In{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ur,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Uc=class extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Sa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ui}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zn(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:ji});r.uniforms.tEquirect.value=e;let a=new be(s,r),o=e.minFilter;return e.minFilter===As&&(e.minFilter=ui),new Dc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ll=new U,qp=new U,Yp=new kt,Ai=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ll.subVectors(i,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ll),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Yp.getNormalMatrix(t),s=this.coplanarPoint(Ll).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new mr,na=new U,no=class{constructor(t=new Ai,e=new Ai,i=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],m=s[9],v=s[10],g=s[11],d=s[12],_=s[13],b=s[14],M=s[15];if(i[0].setComponents(l-r,f-c,g-p,M-d).normalize(),i[1].setComponents(l+r,f+c,g+p,M+d).normalize(),i[2].setComponents(l+a,f+h,g+m,M+_).normalize(),i[3].setComponents(l-a,f-h,g-m,M-_).normalize(),i[4].setComponents(l-o,f-u,g-v,M-b).normalize(),e===Ri)i[5].setComponents(l+o,f+u,g+v,M+b).normalize();else if(e===ga)i[5].setComponents(o,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lf(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Zp(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<u.length;p++){let m=u[f],v=u[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,m=u.length;p<m;p++){let v=u[p];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Is=class n extends Ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],m=[],v=[],g=[];for(let d=0;d<h;d++){let _=d*f-a;for(let b=0;b<c;b++){let M=b*u-r;m.push(M,-_,0),v.push(0,0,1),g.push(b/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<o;_++){let b=_+c*d,M=_+c*(d+1),P=_+1+c*(d+1),E=_+1+c*d;p.push(b,M,E),p.push(M,P,E)}this.setIndex(p),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jp=`#ifdef USE_ALPHAHASH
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
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,km=`uniform bool receiveShadow;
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
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,Ym=`struct PhysicalMaterial {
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
}`,Zm=`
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Km=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,r0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,u0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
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
#endif`,_0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D0=`float getShadowMask() {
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
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j0=`uniform sampler2D t2D;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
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
}`,e1=`#if DEPTH_PACKING == 3200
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
}`,n1=`#define DISTANCE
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
}`,i1=`#define DISTANCE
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`uniform float scale;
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
}`,a1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#define LAMBERT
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
}`,u1=`#define LAMBERT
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
}`,f1=`#define MATCAP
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
}`,d1=`#define MATCAP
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
}`,p1=`#define NORMAL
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
}`,m1=`#define NORMAL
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
}`,g1=`#define PHONG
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
}`,x1=`#define PHONG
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
}`,_1=`#define STANDARD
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
}`,y1=`#define STANDARD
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
}`,v1=`#define TOON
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
}`,M1=`#define TOON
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
}`,b1=`uniform float size;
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
}`,S1=`uniform vec3 diffuse;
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
}`,w1=`#include <common>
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
}`,T1=`uniform vec3 color;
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
}`,E1=`uniform float rotation;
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
}`,A1=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:jp,alphahash_pars_fragment:Jp,alphamap_fragment:$p,alphamap_pars_fragment:Kp,alphatest_fragment:Qp,alphatest_pars_fragment:tm,aomap_fragment:em,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:sm,begin_vertex:rm,beginnormal_vertex:om,bsdfs:am,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:fm,clipping_planes_vertex:dm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:xm,common:_m,cube_uv_reflection_fragment:ym,defaultnormal_vertex:vm,displacementmap_pars_vertex:Mm,displacementmap_vertex:bm,emissivemap_fragment:Sm,emissivemap_pars_fragment:wm,colorspace_fragment:Tm,colorspace_pars_fragment:Em,envmap_fragment:Am,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Rm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Vm,envmap_vertex:Pm,fog_vertex:Lm,fog_pars_vertex:Dm,fog_fragment:Um,fog_pars_fragment:Nm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Om,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:zm,lights_pars_begin:km,lights_toon_fragment:Hm,lights_toon_pars_fragment:Gm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:qm,lights_physical_pars_fragment:Ym,lights_fragment_begin:Zm,lights_fragment_maps:jm,lights_fragment_end:Jm,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:Km,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:t0,map_fragment:e0,map_pars_fragment:n0,map_particle_fragment:i0,map_particle_pars_fragment:s0,metalnessmap_fragment:r0,metalnessmap_pars_fragment:o0,morphinstance_vertex:a0,morphcolor_vertex:l0,morphnormal_vertex:c0,morphtarget_pars_vertex:h0,morphtarget_vertex:u0,normal_fragment_begin:f0,normal_fragment_maps:d0,normal_pars_fragment:p0,normal_pars_vertex:m0,normal_vertex:g0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:_0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:v0,iridescence_pars_fragment:M0,opaque_fragment:b0,packing:S0,premultiplied_alpha_fragment:w0,project_vertex:T0,dithering_fragment:E0,dithering_pars_fragment:A0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:R0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:P0,shadowmap_vertex:L0,shadowmask_pars_fragment:D0,skinbase_vertex:U0,skinning_pars_vertex:N0,skinning_vertex:F0,skinnormal_vertex:O0,specularmap_fragment:B0,specularmap_pars_fragment:z0,tonemapping_fragment:k0,tonemapping_pars_fragment:V0,transmission_fragment:H0,transmission_pars_fragment:G0,uv_pars_fragment:W0,uv_pars_vertex:X0,uv_vertex:q0,worldpos_vertex:Y0,background_vert:Z0,background_frag:j0,backgroundCube_vert:J0,backgroundCube_frag:$0,cube_vert:K0,cube_frag:Q0,depth_vert:t1,depth_frag:e1,distanceRGBA_vert:n1,distanceRGBA_frag:i1,equirect_vert:s1,equirect_frag:r1,linedashed_vert:o1,linedashed_frag:a1,meshbasic_vert:l1,meshbasic_frag:c1,meshlambert_vert:h1,meshlambert_frag:u1,meshmatcap_vert:f1,meshmatcap_frag:d1,meshnormal_vert:p1,meshnormal_frag:m1,meshphong_vert:g1,meshphong_frag:x1,meshphysical_vert:_1,meshphysical_frag:y1,meshtoon_vert:v1,meshtoon_frag:M1,points_vert:b1,points_frag:S1,shadow_vert:w1,shadow_frag:T1,sprite_vert:E1,sprite_frag:A1},ot={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},hi={basic:{uniforms:cn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:cn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new $t(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:cn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:cn([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:cn([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new $t(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:cn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:cn([ot.points,ot.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:cn([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:cn([ot.common,ot.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:cn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:cn([ot.sprite,ot.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:cn([ot.common,ot.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:cn([ot.lights,ot.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};hi.physical={uniforms:cn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var ia={r:0,b:0,g:0},vs=new fi,C1=new ye;function R1(n,t,e,i,s,r,a){let o=new $t(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function m(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?e:t).get(b)),b}function v(_){let b=!1,M=m(_);M===null?d(o,l):M&&M.isColor&&(d(M,1),b=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,b){let M=m(b);M&&(M.isCubeTexture||M.mapping===Da)?(h===void 0&&(h=new be(new zn(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:gr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vs.copy(b.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(C1.makeRotationFromEuler(vs)),h.material.toneMapped=re.getTransfer(M.colorSpace)!==_e,(u!==M||f!==M.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,p=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new be(new Is(2,2),new kn({name:"BackgroundMaterial",uniforms:gr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=re.getTransfer(M.colorSpace)!==_e,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,b){_.getRGB(ia,Pf(n)),i.buffers.color.setClear(ia.r,ia.g,ia.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(o,l)},render:v,addToRenderList:g}}function I1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(y,T,I,R,z){let Z=!1,X=u(R,I,T);r!==X&&(r=X,c(r.object)),Z=p(y,R,I,z),Z&&m(y,R,I,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(y,T,I,R),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,T,I){let R=I.wireframe===!0,z=i[y.id];z===void 0&&(z={},i[y.id]=z);let Z=z[T.id];Z===void 0&&(Z={},z[T.id]=Z);let X=Z[R];return X===void 0&&(X=f(l()),Z[R]=X),X}function f(y){let T=[],I=[],R=[];for(let z=0;z<e;z++)T[z]=0,I[z]=0,R[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:R,object:y,attributes:{},index:null}}function p(y,T,I,R){let z=r.attributes,Z=T.attributes,X=0,et=I.getAttributes();for(let q in et)if(et[q].location>=0){let mt=z[q],At=Z[q];if(At===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(At=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(At=y.instanceColor)),mt===void 0||mt.attribute!==At||At&&mt.data!==At.data)return!0;X++}return r.attributesNum!==X||r.index!==R}function m(y,T,I,R){let z={},Z=T.attributes,X=0,et=I.getAttributes();for(let q in et)if(et[q].location>=0){let mt=Z[q];mt===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor));let At={};At.attribute=mt,mt&&mt.data&&(At.data=mt.data),z[q]=At,X++}r.attributes=z,r.attributesNum=X,r.index=R}function v(){let y=r.newAttributes;for(let T=0,I=y.length;T<I;T++)y[T]=0}function g(y){d(y,0)}function d(y,T){let I=r.newAttributes,R=r.enabledAttributes,z=r.attributeDivisors;I[y]=1,R[y]===0&&(n.enableVertexAttribArray(y),R[y]=1),z[y]!==T&&(n.vertexAttribDivisor(y,T),z[y]=T)}function _(){let y=r.newAttributes,T=r.enabledAttributes;for(let I=0,R=T.length;I<R;I++)T[I]!==y[I]&&(n.disableVertexAttribArray(I),T[I]=0)}function b(y,T,I,R,z,Z,X){X===!0?n.vertexAttribIPointer(y,T,I,z,Z):n.vertexAttribPointer(y,T,I,R,z,Z)}function M(y,T,I,R){v();let z=R.attributes,Z=I.getAttributes(),X=T.defaultAttributeValues;for(let et in Z){let q=Z[et];if(q.location>=0){let rt=z[et];if(rt===void 0&&(et==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),et==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),rt!==void 0){let mt=rt.normalized,At=rt.itemSize,jt=t.get(rt);if(jt===void 0)continue;let Me=jt.buffer,J=jt.type,st=jt.bytesPerElement,St=J===n.INT||J===n.UNSIGNED_INT||rt.gpuType===dh;if(rt.isInterleavedBufferAttribute){let ct=rt.data,Dt=ct.stride,Ot=rt.offset;if(ct.isInstancedInterleavedBuffer){for(let Jt=0;Jt<q.locationSize;Jt++)d(q.location+Jt,ct.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Jt=0;Jt<q.locationSize;Jt++)g(q.location+Jt);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let Jt=0;Jt<q.locationSize;Jt++)b(q.location+Jt,At/q.locationSize,J,mt,Dt*st,(Ot+At/q.locationSize*Jt)*st,St)}else{if(rt.isInstancedBufferAttribute){for(let ct=0;ct<q.locationSize;ct++)d(q.location+ct,rt.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let ct=0;ct<q.locationSize;ct++)g(q.location+ct);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let ct=0;ct<q.locationSize;ct++)b(q.location+ct,At/q.locationSize,J,mt,At*st,At/q.locationSize*ct*st,St)}}else if(X!==void 0){let mt=X[et];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(q.location,mt);break;case 3:n.vertexAttrib3fv(q.location,mt);break;case 4:n.vertexAttrib4fv(q.location,mt);break;default:n.vertexAttrib1fv(q.location,mt)}}}}_()}function P(){D();for(let y in i){let T=i[y];for(let I in T){let R=T[I];for(let z in R)h(R[z].object),delete R[z];delete T[I]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;let T=i[y.id];for(let I in T){let R=T[I];for(let z in R)h(R[z].object),delete R[z];delete T[I]}delete i[y.id]}function C(y){for(let T in i){let I=i[T];if(I[y.id]===void 0)continue;let R=I[y.id];for(let z in R)h(R[z].object),delete R[z];delete I[y.id]}}function D(){x(),a=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:x,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function P1(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function L1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Kn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let D=C===fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Pi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ci&&!D)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:P,maxSamples:E}}function D1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ai,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,d=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,b=_*4,M=d.clippingState||null;l.value=M,M=h(m,f,b,p);for(let P=0;P!==b;++P)M[P]=e[P];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let d=p+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<d)&&(g=new Float32Array(d));for(let b=0,M=p;b!==v;++b,M+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function U1(n){let t=new WeakMap;function e(a,o){return o===Kl?a.mapping=ur:o===Ql&&(a.mapping=fr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Kl||o===Ql)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Uc(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var es=class extends ba{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rr=4,Fu=[.125,.215,.35,.446,.526,.582],Ts=20,Dl=new es,Ou=new $t,Ul=null,Nl=0,Fl=0,Ol=!1,bs=(1+Math.sqrt(5))/2,sr=1/bs,Bu=[new U(-bs,sr,0),new U(bs,sr,0),new U(-sr,0,bs),new U(sr,0,bs),new U(0,bs,-sr),new U(0,bs,sr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],wa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ul=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),Ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ul,Nl,Fl),this._renderer.xr.enabled=Ol,t.scissorTest=!1,sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ur||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ul=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),Ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:fo,format:Kn,colorSpace:br,depthBuffer:!1},s=zu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N1(r)),this._blurMaterial=F1(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,Dl)}_sceneToCubeUV(t,e,i,s){let o=new Cn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ou),h.toneMapping=Ji,h.autoClear=!1;let p=new ti({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new be(new zn,p),v=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,v=!0):(p.color.copy(Ou),v=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):_===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let b=this._cubeSize;sa(s,_*b,d>2?b:0,b,b),h.setRenderTarget(s),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ur||t.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;sa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Dl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bu[(s-r-1)%Bu.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new be(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ts-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Ts;g>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ts}`);let d=[],_=0;for(let C=0;C<Ts;++C){let D=C/v,x=Math.exp(-D*D/2);d.push(x),C===0?_+=x:C<g&&(_+=2*x)}for(let C=0;C<d.length;C++)d[C]=d[C]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-i;let M=this._sizeLods[s],P=3*M*(s>b-rr?s-b+rr:0),E=4*(this._cubeSize-M);sa(e,P,E,3*M,2*M),l.setRenderTarget(e),l.render(u,Dl)}};function N1(n){let t=[],e=[],i=[],s=n,r=n-rr+1+Fu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-rr?l=Fu[a-n+rr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,v=3,g=2,d=1,_=new Float32Array(v*m*p),b=new Float32Array(g*m*p),M=new Float32Array(d*m*p);for(let E=0;E<p;E++){let C=E%3*2/3-1,D=E>2?0:-1,x=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];_.set(x,v*m*E),b.set(f,g*m*E);let y=[E,E,E,E,E,E];M.set(y,d*m*E)}let P=new Ye;P.setAttribute("position",new xn(_,v)),P.setAttribute("uv",new xn(b,g)),P.setAttribute("faceIndex",new xn(M,d)),t.push(P),s>rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function zu(n,t,e){let i=new Li(n,t,e);return i.texture.mapping=Da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function F1(n,t,e){let i=new Float32Array(Ts),s=new U(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function ku(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Vu(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function yh(){return`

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
	`}function O1(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Kl||l===Ql,h=l===ur||l===fr;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new wa(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new wa(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function B1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function z1(n,t,e,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,d=v.length;g<d;g++)t.remove(v[g])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let m in p){let v=p[m];for(let g=0,d=v.length;g<d;g++)t.update(v[g],n.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,m=u.attributes.position,v=0;if(p!==null){let _=p.array;v=p.version;for(let b=0,M=_.length;b<M;b+=3){let P=_[b+0],E=_[b+1],C=_[b+2];f.push(P,E,E,C,C,P)}}else if(m!==void 0){let _=m.array;v=m.version;for(let b=0,M=_.length/3-1;b<M;b+=3){let P=b+0,E=b+1,C=b+2;f.push(P,E,E,C,C,P)}}else return;let g=new(Rf(f)?Ma:va)(f,1);g.version=v;let d=r.get(u);d&&t.remove(d),r.set(u,g)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function k1(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),e.update(p,i,1)}function c(f,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,f*a,m),e.update(p,i,m))}function h(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];e.update(g,i,1)}function u(f,p,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],v[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,v,0,m);let d=0;for(let _=0;_<m;_++)d+=p[_]*v[_];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function V1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function H1(n,t,e){let i=new WeakMap,s=new De;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let x=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;p===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let M=o.attributes.position.count*b,P=1;M>t.maxTextureSize&&(P=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*P*4*u),C=new ya(E,M,P,u);C.type=Ci,C.needsUpdate=!0;let D=b*4;for(let y=0;y<u;y++){let T=g[y],I=d[y],R=_[y],z=M*P*4*y;for(let Z=0;Z<T.count;Z++){let X=Z*D;p===!0&&(s.fromBufferAttribute(T,Z),E[z+X+0]=s.x,E[z+X+1]=s.y,E[z+X+2]=s.z,E[z+X+3]=0),m===!0&&(s.fromBufferAttribute(I,Z),E[z+X+4]=s.x,E[z+X+5]=s.y,E[z+X+6]=s.z,E[z+X+7]=0),v===!0&&(s.fromBufferAttribute(R,Z),E[z+X+8]=s.x,E[z+X+9]=s.y,E[z+X+10]=s.z,E[z+X+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Ct(M,P)},i.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function G1(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ta=class extends In{constructor(t,e,i,s,r,a,o,l,c,h=ar){if(h!==ar&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ar&&(i=Cs),i===void 0&&h===pr&&(i=dr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Qn,this.minFilter=l!==void 0?l:Qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Df=new In,Hu=new Ta(1,1),Uf=new ya,Nf=new Lc,Ff=new Sa,Gu=[],Wu=[],Xu=new Float32Array(16),qu=new Float32Array(9),Yu=new Float32Array(4);function Sr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gu[s];if(r===void 0&&(r=new Float32Array(s),Gu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Na(n,t){let e=Wu[t];e===void 0&&(e=new Int32Array(t),Wu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function W1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function X1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function Y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function Z1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Yu.set(i),n.uniformMatrix2fv(this.addr,!1,Yu),We(e,i)}}function j1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;qu.set(i),n.uniformMatrix3fv(this.addr,!1,qu),We(e,i)}}function J1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Xu.set(i),n.uniformMatrix4fv(this.addr,!1,Xu),We(e,i)}}function $1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function K1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function Q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function eg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function rg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hu.compareFunction=Cf,r=Hu):r=Df,e.setTexture2D(t||r,s)}function og(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Nf,s)}function ag(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ff,s)}function lg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Uf,s)}function cg(n){switch(n){case 5126:return W1;case 35664:return X1;case 35665:return q1;case 35666:return Y1;case 35674:return Z1;case 35675:return j1;case 35676:return J1;case 5124:case 35670:return $1;case 35667:case 35671:return K1;case 35668:case 35672:return Q1;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return lg}}function hg(n,t){n.uniform1fv(this.addr,t)}function ug(n,t){let e=Sr(t,this.size,2);n.uniform2fv(this.addr,e)}function fg(n,t){let e=Sr(t,this.size,3);n.uniform3fv(this.addr,e)}function dg(n,t){let e=Sr(t,this.size,4);n.uniform4fv(this.addr,e)}function pg(n,t){let e=Sr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function mg(n,t){let e=Sr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function gg(n,t){let e=Sr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function xg(n,t){n.uniform1iv(this.addr,t)}function _g(n,t){n.uniform2iv(this.addr,t)}function yg(n,t){n.uniform3iv(this.addr,t)}function vg(n,t){n.uniform4iv(this.addr,t)}function Mg(n,t){n.uniform1uiv(this.addr,t)}function bg(n,t){n.uniform2uiv(this.addr,t)}function Sg(n,t){n.uniform3uiv(this.addr,t)}function wg(n,t){n.uniform4uiv(this.addr,t)}function Tg(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Df,r[a])}function Eg(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nf,r[a])}function Ag(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ff,r[a])}function Cg(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Uf,r[a])}function Rg(n){switch(n){case 5126:return hg;case 35664:return ug;case 35665:return fg;case 35666:return dg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return xg;case 35667:case 35671:return _g;case 35668:case 35672:return yg;case 35669:case 35673:return vg;case 5125:return Mg;case 36294:return bg;case 36295:return Sg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Cg}}var Nc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=cg(e.type)}},Fc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rg(e.type)}},Oc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function Zu(n,t){n.seq.push(t),n.map[t.id]=t}function Ig(n,t,e){let i=n.name,s=i.length;for(Bl.lastIndex=0;;){let r=Bl.exec(i),a=Bl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zu(e,c===void 0?new Nc(o,n,t):new Fc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Oc(o),Zu(e,u)),e=u}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ig(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ju(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Pg=37297,Lg=0;function Dg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ju=new kt;function Ug(n){re._getMatrix(Ju,re.workingColorSpace,n);let t=`mat3( ${Ju.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case Ua:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $u(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Dg(n.getShaderSource(t),a)}else return s}function Ng(n,t){let e=Ug(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fg(n,t){let e;switch(t){case ap:e="Linear";break;case lp:e="Reinhard";break;case cp:e="Cineon";break;case hp:e="ACESFilmic";break;case fp:e="AgX";break;case dp:e="Neutral";break;case up:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ra=new U;function Og(){re.getLuminanceCoefficients(ra);let n=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function zg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function kg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function jr(n){return n!==""}function Ku(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(n){return n.replace(Vg,Gg)}var Hg=new Map;function Gg(n,t){let e=Xt[t];if(e===void 0){let i=Hg.get(t);if(i!==void 0)e=Xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Bc(e)}var Wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(n){return n.replace(Wg,Xg)}function Xg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ef(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function qg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===pf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===kd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Yg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ur:case fr:t="ENVMAP_TYPE_CUBE";break;case Da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fr&&(t="ENVMAP_MODE_REFRACTION"),t}function jg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case mf:t="ENVMAP_BLENDING_MULTIPLY";break;case rp:t="ENVMAP_BLENDING_MIX";break;case op:t="ENVMAP_BLENDING_ADD";break}return t}function Jg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function $g(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=qg(e),c=Yg(e),h=Zg(e),u=jg(e),f=Jg(e),p=Bg(e),m=zg(r),v=s.createProgram(),g,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(jr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(jr).join(`
`),d.length>0&&(d+=`
`)):(g=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),d=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ji?Fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Ng("linearToOutputTexel",e.outputColorSpace),Og(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),a=Bc(a),a=Ku(a,e),a=Qu(a,e),o=Bc(o),o=Ku(o,e),o=Qu(o,e),a=tf(a),o=tf(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=_+g+a,M=_+d+o,P=ju(s,s.VERTEX_SHADER,b),E=ju(s,s.FRAGMENT_SHADER,M);s.attachShader(v,P),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(T){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(v).trim(),R=s.getShaderInfoLog(P).trim(),z=s.getShaderInfoLog(E).trim(),Z=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,E);else{let et=$u(s,P,"vertex"),q=$u(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+et+`
`+q)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(R===""||z==="")&&(X=!1);X&&(T.diagnostics={runnable:Z,programLog:I,vertexShader:{log:R,prefix:g},fragmentShader:{log:z,prefix:d}})}s.deleteShader(P),s.deleteShader(E),D=new cr(s,v),x=kg(s,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let x;this.getAttributes=function(){return x===void 0&&C(this),x};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Pg)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=E,this}var Kg=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new kc(t),e.set(t,i)),i}},kc=class{constructor(t){this.id=Kg++,this.code=t,this.usedTimes=0}};function Qg(n,t,e,i,s,r,a){let o=new eo,l=new zc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,y,T,I,R){let z=I.fog,Z=R.geometry,X=x.isMeshStandardMaterial?I.environment:null,et=(x.isMeshStandardMaterial?e:t).get(x.envMap||X),q=et&&et.mapping===Da?et.image.height:null,rt=m[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let mt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,At=mt!==void 0?mt.length:0,jt=0;Z.morphAttributes.position!==void 0&&(jt=1),Z.morphAttributes.normal!==void 0&&(jt=2),Z.morphAttributes.color!==void 0&&(jt=3);let Me,J,st,St;if(rt){let ge=hi[rt];Me=ge.vertexShader,J=ge.fragmentShader}else Me=x.vertexShader,J=x.fragmentShader,l.update(x),st=l.getVertexShaderID(x),St=l.getFragmentShaderID(x);let ct=n.getRenderTarget(),Dt=n.state.buffers.depth.getReversed(),Ot=R.isInstancedMesh===!0,Jt=R.isBatchedMesh===!0,Pe=!!x.map,ie=!!x.matcap,Oe=!!et,B=!!x.aoMap,Fn=!!x.lightMap,Kt=!!x.bumpMap,Qt=!!x.normalMap,It=!!x.displacementMap,Te=!!x.emissiveMap,Rt=!!x.metalnessMap,A=!!x.roughnessMap,S=x.anisotropy>0,V=x.clearcoat>0,$=x.dispersion>0,tt=x.iridescence>0,j=x.sheen>0,wt=x.transmission>0,ht=S&&!!x.anisotropyMap,gt=V&&!!x.clearcoatMap,se=V&&!!x.clearcoatNormalMap,nt=V&&!!x.clearcoatRoughnessMap,_t=tt&&!!x.iridescenceMap,Pt=tt&&!!x.iridescenceThicknessMap,Ut=j&&!!x.sheenColorMap,yt=j&&!!x.sheenRoughnessMap,te=!!x.specularMap,Wt=!!x.specularColorMap,Se=!!x.specularIntensityMap,N=wt&&!!x.transmissionMap,at=wt&&!!x.thicknessMap,Y=!!x.gradientMap,K=!!x.alphaMap,pt=x.alphaTest>0,ut=!!x.alphaHash,Bt=!!x.extensions,Le=Ji;x.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Le=n.toneMapping);let en={shaderID:rt,shaderType:x.type,shaderName:x.name,vertexShader:Me,fragmentShader:J,defines:x.defines,customVertexShaderID:st,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Jt,batchingColor:Jt&&R._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&R.instanceColor!==null,instancingMorph:Ot&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:br,alphaToCoverage:!!x.alphaToCoverage,map:Pe,matcap:ie,envMap:Oe,envMapMode:Oe&&et.mapping,envMapCubeUVHeight:q,aoMap:B,lightMap:Fn,bumpMap:Kt,normalMap:Qt,displacementMap:f&&It,emissiveMap:Te,normalMapObjectSpace:Qt&&x.normalMapType===xp,normalMapTangentSpace:Qt&&x.normalMapType===Af,metalnessMap:Rt,roughnessMap:A,anisotropy:S,anisotropyMap:ht,clearcoat:V,clearcoatMap:gt,clearcoatNormalMap:se,clearcoatRoughnessMap:nt,dispersion:$,iridescence:tt,iridescenceMap:_t,iridescenceThicknessMap:Pt,sheen:j,sheenColorMap:Ut,sheenRoughnessMap:yt,specularMap:te,specularColorMap:Wt,specularIntensityMap:Se,transmission:wt,transmissionMap:N,thicknessMap:at,gradientMap:Y,opaque:x.transparent===!1&&x.blending===or&&x.alphaToCoverage===!1,alphaMap:K,alphaTest:pt,alphaHash:ut,combine:x.combine,mapUv:Pe&&v(x.map.channel),aoMapUv:B&&v(x.aoMap.channel),lightMapUv:Fn&&v(x.lightMap.channel),bumpMapUv:Kt&&v(x.bumpMap.channel),normalMapUv:Qt&&v(x.normalMap.channel),displacementMapUv:It&&v(x.displacementMap.channel),emissiveMapUv:Te&&v(x.emissiveMap.channel),metalnessMapUv:Rt&&v(x.metalnessMap.channel),roughnessMapUv:A&&v(x.roughnessMap.channel),anisotropyMapUv:ht&&v(x.anisotropyMap.channel),clearcoatMapUv:gt&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:yt&&v(x.sheenRoughnessMap.channel),specularMapUv:te&&v(x.specularMap.channel),specularColorMapUv:Wt&&v(x.specularColorMap.channel),specularIntensityMapUv:Se&&v(x.specularIntensityMap.channel),transmissionMapUv:N&&v(x.transmissionMap.channel),thicknessMapUv:at&&v(x.thicknessMap.channel),alphaMapUv:K&&v(x.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Qt||S),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!Z.attributes.uv&&(Pe||K),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:R.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:jt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:Pe&&x.map.isVideoTexture===!0&&re.getTransfer(x.map.colorSpace)===_e,decodeVideoTextureEmissive:Te&&x.emissiveMap.isVideoTexture===!0&&re.getTransfer(x.emissiveMap.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Rn,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Bt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&x.extensions.multiDraw===!0||Jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return en.vertexUv1s=c.has(1),en.vertexUv2s=c.has(2),en.vertexUv3s=c.has(3),c.clear(),en}function d(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)y.push(T),y.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(_(y,x),b(y,x),y.push(n.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function _(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function b(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),x.push(o.mask)}function M(x){let y=m[x.type],T;if(y){let I=hi[y];T=Gp.clone(I.uniforms)}else T=x.uniforms;return T}function P(x,y){let T;for(let I=0,R=h.length;I<R;I++){let z=h[I];if(z.cacheKey===y){T=z,++T.usedTimes;break}}return T===void 0&&(T=new $g(n,y,x,r),h.push(T)),T}function E(x){if(--x.usedTimes===0){let y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),x.destroy()}}function C(x){l.remove(x)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:M,acquireProgram:P,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:D}}function tx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ex(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function nf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function sf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,p,m,v,g){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=v,d.group=g),t++,d}function o(u,f,p,m,v,g){let d=a(u,f,p,m,v,g);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,m,v,g){let d=a(u,f,p,m,v,g);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||ex),i.length>1&&i.sort(f||nf),s.length>1&&s.sort(f||nf)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function nx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new sf,n.set(i,[a])):s>=r.length?(a=new sf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function ix(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new $t};break;case"SpotLight":e={position:new U,direction:new U,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function sx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var rx=0;function ox(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ax(n){let t=new ix,e=sx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new ye,a=new ye;function o(c){let h=0,u=0,f=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let p=0,m=0,v=0,g=0,d=0,_=0,b=0,M=0,P=0,E=0,C=0;c.sort(ox);for(let x=0,y=c.length;x<y;x++){let T=c[x],I=T.color,R=T.intensity,z=T.distance,Z=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=I.r*R,u+=I.g*R,f+=I.b*R;else if(T.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(T.sh.coefficients[X],R);C++}else if(T.isDirectionalLight){let X=t.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let et=T.shadow,q=e.get(T);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=T.shadow.matrix,_++}i.directional[p]=X,p++}else if(T.isSpotLight){let X=t.get(T);X.position.setFromMatrixPosition(T.matrixWorld),X.color.copy(I).multiplyScalar(R),X.distance=z,X.coneCos=Math.cos(T.angle),X.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),X.decay=T.decay,i.spot[v]=X;let et=T.shadow;if(T.map&&(i.spotLightMap[P]=T.map,P++,et.updateMatrices(T),T.castShadow&&E++),i.spotLightMatrix[v]=et.matrix,T.castShadow){let q=e.get(T);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=Z,M++}v++}else if(T.isRectAreaLight){let X=t.get(T);X.color.copy(I).multiplyScalar(R),X.halfWidth.set(T.width*.5,0,0),X.halfHeight.set(0,T.height*.5,0),i.rectArea[g]=X,g++}else if(T.isPointLight){let X=t.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),X.distance=T.distance,X.decay=T.decay,T.castShadow){let et=T.shadow,q=e.get(T);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,q.shadowCameraNear=et.camera.near,q.shadowCameraFar=et.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=T.shadow.matrix,b++}i.point[m]=X,m++}else if(T.isHemisphereLight){let X=t.get(T);X.skyColor.copy(T.color).multiplyScalar(R),X.groundColor.copy(T.groundColor).multiplyScalar(R),i.hemi[d]=X,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let D=i.hash;(D.directionalLength!==p||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==g||D.hemiLength!==d||D.numDirectionalShadows!==_||D.numPointShadows!==b||D.numSpotShadows!==M||D.numSpotMaps!==P||D.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+P-E,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,D.directionalLength=p,D.pointLength=m,D.spotLength=v,D.rectAreaLength=g,D.hemiLength=d,D.numDirectionalShadows=_,D.numPointShadows=b,D.numSpotShadows=M,D.numSpotMaps=P,D.numLightProbes=C,i.version=rx++)}function l(c,h){let u=0,f=0,p=0,m=0,v=0,g=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let b=c[d];if(b.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(b.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let M=i.rectArea[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let M=i.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function rf(n){let t=new ax(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function lx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new rf(n),t.set(s,[o])):r>=a.length?(o=new rf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Vc=class extends ts{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hc=class extends ts{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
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
}`;function ux(n,t,e){let i=new no,s=new Ct,r=new Ct,a=new De,o=new Vc({depthPacking:gp}),l=new Hc,c={},h=e.maxTextureSize,u={[$i]:gn,[gn]:$i,[Rn]:Rn},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:cx,fragmentShader:hx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ye;m.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new be(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pf;let d=this.type;this.render=function(E,C,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let x=n.getRenderTarget(),y=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),I=n.state;I.setBlending(ji),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let R=d!==Ei&&this.type===Ei,z=d===Ei&&this.type!==Ei;for(let Z=0,X=E.length;Z<X;Z++){let et=E[Z],q=et.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let rt=q.getFrameExtents();if(s.multiply(rt),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,q.mapSize.y=r.y)),q.map===null||R===!0||z===!0){let At=this.type!==Ei?{minFilter:Qn,magFilter:Qn}:{};q.map!==null&&q.map.dispose(),q.map=new Li(s.x,s.y,At),q.map.texture.name=et.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let mt=q.getViewportCount();for(let At=0;At<mt;At++){let jt=q.getViewport(At);a.set(r.x*jt.x,r.y*jt.y,r.x*jt.z,r.y*jt.w),I.viewport(a),q.updateMatrices(et,At),i=q.getFrustum(),M(C,D,q.camera,et,this.type)}q.isPointLightShadow!==!0&&this.type===Ei&&_(q,D),q.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(x,y,T)};function _(E,C){let D=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Li(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,D,f,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,D,p,v,null)}function b(E,C,D,x){let y=null,T=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)y=T;else if(y=D.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let I=y.uuid,R=C.uuid,z=c[I];z===void 0&&(z={},c[I]=z);let Z=z[R];Z===void 0&&(Z=y.clone(),z[R]=Z,C.addEventListener("dispose",P)),y=Z}if(y.visible=C.visible,y.wireframe=C.wireframe,x===Ei?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=n.properties.get(y);I.light=D}return y}function M(E,C,D,x,y){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Ei)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let R=t.update(E),z=E.material;if(Array.isArray(z)){let Z=R.groups;for(let X=0,et=Z.length;X<et;X++){let q=Z[X],rt=z[q.materialIndex];if(rt&&rt.visible){let mt=b(E,rt,x,y);E.onBeforeShadow(n,E,C,D,R,mt,q),n.renderBufferDirect(D,null,R,mt,E,q),E.onAfterShadow(n,E,C,D,R,mt,q)}}}else if(z.visible){let Z=b(E,z,x,y);E.onBeforeShadow(n,E,C,D,R,Z,null),n.renderBufferDirect(D,null,R,Z,E,null),E.onAfterShadow(n,E,C,D,R,Z,null)}}let I=E.children;for(let R=0,z=I.length;R<z;R++)M(I[R],C,D,x,y)}function P(E){E.target.removeEventListener("dispose",P);for(let D in c){let x=c[D],y=E.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}var fx={[Xl]:ql,[Yl]:Jl,[Zl]:$l,[hr]:jl,[ql]:Xl,[Jl]:Yl,[$l]:Zl,[jl]:hr};function dx(n,t){function e(){let N=!1,at=new De,Y=null,K=new De(0,0,0,0);return{setMask:function(pt){Y!==pt&&!N&&(n.colorMask(pt,pt,pt,pt),Y=pt)},setLocked:function(pt){N=pt},setClear:function(pt,ut,Bt,Le,en){en===!0&&(pt*=Le,ut*=Le,Bt*=Le),at.set(pt,ut,Bt,Le),K.equals(at)===!1&&(n.clearColor(pt,ut,Bt,Le),K.copy(at))},reset:function(){N=!1,Y=null,K.set(-1,0,0,0)}}}function i(){let N=!1,at=!1,Y=null,K=null,pt=null;return{setReversed:function(ut){if(at!==ut){let Bt=t.get("EXT_clip_control");at?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let Le=pt;pt=null,this.setClear(Le)}at=ut},getReversed:function(){return at},setTest:function(ut){ut?ct(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(ut){Y!==ut&&!N&&(n.depthMask(ut),Y=ut)},setFunc:function(ut){if(at&&(ut=fx[ut]),K!==ut){switch(ut){case Xl:n.depthFunc(n.NEVER);break;case ql:n.depthFunc(n.ALWAYS);break;case Yl:n.depthFunc(n.LESS);break;case hr:n.depthFunc(n.LEQUAL);break;case Zl:n.depthFunc(n.EQUAL);break;case jl:n.depthFunc(n.GEQUAL);break;case Jl:n.depthFunc(n.GREATER);break;case $l:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=ut}},setLocked:function(ut){N=ut},setClear:function(ut){pt!==ut&&(at&&(ut=1-ut),n.clearDepth(ut),pt=ut)},reset:function(){N=!1,Y=null,K=null,pt=null,at=!1}}}function s(){let N=!1,at=null,Y=null,K=null,pt=null,ut=null,Bt=null,Le=null,en=null;return{setTest:function(ge){N||(ge?ct(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(ge){at!==ge&&!N&&(n.stencilMask(ge),at=ge)},setFunc:function(ge,Yn,yi){(Y!==ge||K!==Yn||pt!==yi)&&(n.stencilFunc(ge,Yn,yi),Y=ge,K=Yn,pt=yi)},setOp:function(ge,Yn,yi){(ut!==ge||Bt!==Yn||Le!==yi)&&(n.stencilOp(ge,Yn,yi),ut=ge,Bt=Yn,Le=yi)},setLocked:function(ge){N=ge},setClear:function(ge){en!==ge&&(n.clearStencil(ge),en=ge)},reset:function(){N=!1,at=null,Y=null,K=null,pt=null,ut=null,Bt=null,Le=null,en=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],m=null,v=!1,g=null,d=null,_=null,b=null,M=null,P=null,E=null,C=new $t(0,0,0),D=0,x=!1,y=null,T=null,I=null,R=null,z=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,et=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=et>=2);let rt=null,mt={},At=n.getParameter(n.SCISSOR_BOX),jt=n.getParameter(n.VIEWPORT),Me=new De().fromArray(At),J=new De().fromArray(jt);function st(N,at,Y,K){let pt=new Uint8Array(4),ut=n.createTexture();n.bindTexture(N,ut),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<Y;Bt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(at+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return ut}let St={};St[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),St[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),St[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(n.DEPTH_TEST),a.setFunc(hr),Kt(!1),Qt(ou),ct(n.CULL_FACE),B(ji);function ct(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Dt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ot(N,at){return u[N]!==at?(n.bindFramebuffer(N,at),u[N]=at,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=at),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=at),!0):!1}function Jt(N,at){let Y=p,K=!1;if(N){Y=f.get(at),Y===void 0&&(Y=[],f.set(at,Y));let pt=N.textures;if(Y.length!==pt.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Bt=pt.length;ut<Bt;ut++)Y[ut]=n.COLOR_ATTACHMENT0+ut;Y.length=pt.length,K=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,K=!0);K&&n.drawBuffers(Y)}function Pe(N){return m!==N?(n.useProgram(N),m=N,!0):!1}let ie={[Ss]:n.FUNC_ADD,[Hd]:n.FUNC_SUBTRACT,[Gd]:n.FUNC_REVERSE_SUBTRACT};ie[Wd]=n.MIN,ie[Xd]=n.MAX;let Oe={[qd]:n.ZERO,[Yd]:n.ONE,[Zd]:n.SRC_COLOR,[Gl]:n.SRC_ALPHA,[tp]:n.SRC_ALPHA_SATURATE,[Kd]:n.DST_COLOR,[Jd]:n.DST_ALPHA,[jd]:n.ONE_MINUS_SRC_COLOR,[Wl]:n.ONE_MINUS_SRC_ALPHA,[Qd]:n.ONE_MINUS_DST_COLOR,[$d]:n.ONE_MINUS_DST_ALPHA,[ep]:n.CONSTANT_COLOR,[np]:n.ONE_MINUS_CONSTANT_COLOR,[ip]:n.CONSTANT_ALPHA,[sp]:n.ONE_MINUS_CONSTANT_ALPHA};function B(N,at,Y,K,pt,ut,Bt,Le,en,ge){if(N===ji){v===!0&&(Dt(n.BLEND),v=!1);return}if(v===!1&&(ct(n.BLEND),v=!0),N!==Vd){if(N!==g||ge!==x){if((d!==Ss||M!==Ss)&&(n.blendEquation(n.FUNC_ADD),d=Ss,M=Ss),ge)switch(N){case or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case au:n.blendFunc(n.ONE,n.ONE);break;case lu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case au:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case lu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,b=null,P=null,E=null,C.set(0,0,0),D=0,g=N,x=ge}return}pt=pt||at,ut=ut||Y,Bt=Bt||K,(at!==d||pt!==M)&&(n.blendEquationSeparate(ie[at],ie[pt]),d=at,M=pt),(Y!==_||K!==b||ut!==P||Bt!==E)&&(n.blendFuncSeparate(Oe[Y],Oe[K],Oe[ut],Oe[Bt]),_=Y,b=K,P=ut,E=Bt),(Le.equals(C)===!1||en!==D)&&(n.blendColor(Le.r,Le.g,Le.b,en),C.copy(Le),D=en),g=N,x=!1}function Fn(N,at){N.side===Rn?Dt(n.CULL_FACE):ct(n.CULL_FACE);let Y=N.side===gn;at&&(Y=!Y),Kt(Y),N.blending===or&&N.transparent===!1?B(ji):B(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let K=N.stencilWrite;o.setTest(K),K&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Te(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(N){y!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),y=N)}function Qt(N){N!==Bd?(ct(n.CULL_FACE),N!==T&&(N===ou?n.cullFace(n.BACK):N===zd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),T=N}function It(N){N!==I&&(X&&n.lineWidth(N),I=N)}function Te(N,at,Y){N?(ct(n.POLYGON_OFFSET_FILL),(R!==at||z!==Y)&&(n.polygonOffset(at,Y),R=at,z=Y)):Dt(n.POLYGON_OFFSET_FILL)}function Rt(N){N?ct(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function A(N){N===void 0&&(N=n.TEXTURE0+Z-1),rt!==N&&(n.activeTexture(N),rt=N)}function S(N,at,Y){Y===void 0&&(rt===null?Y=n.TEXTURE0+Z-1:Y=rt);let K=mt[Y];K===void 0&&(K={type:void 0,texture:void 0},mt[Y]=K),(K.type!==N||K.texture!==at)&&(rt!==Y&&(n.activeTexture(Y),rt=Y),n.bindTexture(N,at||St[N]),K.type=N,K.texture=at)}function V(){let N=mt[rt];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(N){Me.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Me.copy(N))}function yt(N){J.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function te(N,at){let Y=c.get(at);Y===void 0&&(Y=new WeakMap,c.set(at,Y));let K=Y.get(N);K===void 0&&(K=n.getUniformBlockIndex(at,N.name),Y.set(N,K))}function Wt(N,at){let K=c.get(at).get(N);l.get(at)!==K&&(n.uniformBlockBinding(at,K,N.__bindingPointIndex),l.set(at,K))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},rt=null,mt={},u={},f=new WeakMap,p=[],m=null,v=!1,g=null,d=null,_=null,b=null,M=null,P=null,E=null,C=new $t(0,0,0),D=0,x=!1,y=null,T=null,I=null,R=null,z=null,Me.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Dt,bindFramebuffer:Ot,drawBuffers:Jt,useProgram:Pe,setBlending:B,setMaterial:Fn,setFlipSided:Kt,setCullFace:Qt,setLineWidth:It,setPolygonOffset:Te,setScissorTest:Rt,activeTexture:A,bindTexture:S,unbindTexture:V,compressedTexImage2D:$,compressedTexImage3D:tt,texImage2D:_t,texImage3D:Pt,updateUBOMapping:te,uniformBlockBinding:Wt,texStorage2D:se,texStorage3D:nt,texSubImage2D:j,texSubImage3D:wt,compressedTexSubImage2D:ht,compressedTexSubImage3D:gt,scissor:Ut,viewport:yt,reset:Se}}function of(n,t,e,i){let s=px(i);switch(e){case vf:return n*t;case bf:return n*t;case Sf:return n*t*2;case wf:return n*t/s.components*s.byteLength;case gh:return n*t/s.components*s.byteLength;case Tf:return n*t*2/s.components*s.byteLength;case xh:return n*t*2/s.components*s.byteLength;case Mf:return n*t*3/s.components*s.byteLength;case Kn:return n*t*4/s.components*s.byteLength;case _h:return n*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fa:case da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ic:case rc:return Math.max(n,16)*Math.max(t,8)/4;case nc:case sc:return Math.max(n,8)*Math.max(t,8)/2;case oc:case ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case pa:case Sc:case wc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ef:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ec:case Ac:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function px(n){switch(n){case Pi:case xf:return{byteLength:1,components:1};case Qr:case _f:case fo:return{byteLength:2,components:1};case ph:case mh:return{byteLength:2,components:4};case Cs:case dh:case Ci:return{byteLength:4,components:1};case yf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function mx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return p?new OffscreenCanvas(A,S):xa("canvas")}function v(A,S,V){let $=1,tt=Rt(A);if((tt.width>V||tt.height>V)&&($=V/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let j=Math.floor($*tt.width),wt=Math.floor($*tt.height);u===void 0&&(u=m(j,wt));let ht=S?m(j,wt):u;return ht.width=j,ht.height=wt,ht.getContext("2d").drawImage(A,0,0,j,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+wt+")."),ht}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function g(A){return A.generateMipmaps}function d(A){n.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,S,V,$,tt=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=S;if(S===n.RED&&(V===n.FLOAT&&(j=n.R32F),V===n.HALF_FLOAT&&(j=n.R16F),V===n.UNSIGNED_BYTE&&(j=n.R8)),S===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.R8UI),V===n.UNSIGNED_SHORT&&(j=n.R16UI),V===n.UNSIGNED_INT&&(j=n.R32UI),V===n.BYTE&&(j=n.R8I),V===n.SHORT&&(j=n.R16I),V===n.INT&&(j=n.R32I)),S===n.RG&&(V===n.FLOAT&&(j=n.RG32F),V===n.HALF_FLOAT&&(j=n.RG16F),V===n.UNSIGNED_BYTE&&(j=n.RG8)),S===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RG8UI),V===n.UNSIGNED_SHORT&&(j=n.RG16UI),V===n.UNSIGNED_INT&&(j=n.RG32UI),V===n.BYTE&&(j=n.RG8I),V===n.SHORT&&(j=n.RG16I),V===n.INT&&(j=n.RG32I)),S===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGB8UI),V===n.UNSIGNED_SHORT&&(j=n.RGB16UI),V===n.UNSIGNED_INT&&(j=n.RGB32UI),V===n.BYTE&&(j=n.RGB8I),V===n.SHORT&&(j=n.RGB16I),V===n.INT&&(j=n.RGB32I)),S===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),V===n.UNSIGNED_INT&&(j=n.RGBA32UI),V===n.BYTE&&(j=n.RGBA8I),V===n.SHORT&&(j=n.RGBA16I),V===n.INT&&(j=n.RGBA32I)),S===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),S===n.RGBA){let wt=tt?Ua:re.getTransfer($);V===n.FLOAT&&(j=n.RGBA32F),V===n.HALF_FLOAT&&(j=n.RGBA16F),V===n.UNSIGNED_BYTE&&(j=wt===_e?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(A,S){let V;return A?S===null||S===Cs||S===dr?V=n.DEPTH24_STENCIL8:S===Ci?V=n.DEPTH32F_STENCIL8:S===Qr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Cs||S===dr?V=n.DEPTH_COMPONENT24:S===Ci?V=n.DEPTH_COMPONENT32F:S===Qr&&(V=n.DEPTH_COMPONENT16),V}function P(A,S){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Qn&&A.minFilter!==ui?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function E(A){let S=A.target;S.removeEventListener("dispose",E),D(S),S.isVideoTexture&&h.delete(S)}function C(A){let S=A.target;S.removeEventListener("dispose",C),y(S)}function D(A){let S=i.get(A);if(S.__webglInit===void 0)return;let V=A.source,$=f.get(V);if($){let tt=$[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&x(A),Object.keys($).length===0&&f.delete(V)}i.remove(A)}function x(A){let S=i.get(A);n.deleteTexture(S.__webglTexture);let V=A.source,$=f.get(V);delete $[S.__cacheKey],a.memory.textures--}function y(A){let S=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let tt=0;tt<S.__webglFramebuffer[$].length;tt++)n.deleteFramebuffer(S.__webglFramebuffer[$][tt]);else n.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)n.deleteFramebuffer(S.__webglFramebuffer[$]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=A.textures;for(let $=0,tt=V.length;$<tt;$++){let j=i.get(V[$]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(V[$])}i.remove(A)}let T=0;function I(){T=0}function R(){let A=T;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),T+=1,A}function z(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function Z(A,S){let V=i.get(A);if(A.isVideoTexture&&It(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){let $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,A,S);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+S)}function X(A,S){let V=i.get(A);if(A.version>0&&V.__version!==A.version){J(V,A,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+S)}function et(A,S){let V=i.get(A);if(A.version>0&&V.__version!==A.version){J(V,A,S);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+S)}function q(A,S){let V=i.get(A);if(A.version>0&&V.__version!==A.version){st(V,A,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+S)}let rt={[tc]:n.REPEAT,[Es]:n.CLAMP_TO_EDGE,[ec]:n.MIRRORED_REPEAT},mt={[Qn]:n.NEAREST,[pp]:n.NEAREST_MIPMAP_NEAREST,[zo]:n.NEAREST_MIPMAP_LINEAR,[ui]:n.LINEAR,[cl]:n.LINEAR_MIPMAP_NEAREST,[As]:n.LINEAR_MIPMAP_LINEAR},At={[_p]:n.NEVER,[wp]:n.ALWAYS,[yp]:n.LESS,[Cf]:n.LEQUAL,[vp]:n.EQUAL,[Sp]:n.GEQUAL,[Mp]:n.GREATER,[bp]:n.NOTEQUAL};function jt(A,S){if(S.type===Ci&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ui||S.magFilter===cl||S.magFilter===zo||S.magFilter===As||S.minFilter===ui||S.minFilter===cl||S.minFilter===zo||S.minFilter===As)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,rt[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,rt[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,rt[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,mt[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,mt[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,At[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qn||S.minFilter!==zo&&S.minFilter!==As||S.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Me(A,S){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",E));let $=S.source,tt=f.get($);tt===void 0&&(tt={},f.set($,tt));let j=z(S);if(j!==A.__cacheKey){tt[j]===void 0&&(tt[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[j].usedTimes++;let wt=tt[A.__cacheKey];wt!==void 0&&(tt[A.__cacheKey].usedTimes--,wt.usedTimes===0&&x(S)),A.__cacheKey=j,A.__webglTexture=tt[j].texture}return V}function J(A,S,V){let $=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=n.TEXTURE_3D);let tt=Me(A,S),j=S.source;e.bindTexture($,A.__webglTexture,n.TEXTURE0+V);let wt=i.get(j);if(j.version!==wt.__version||tt===!0){e.activeTexture(n.TEXTURE0+V);let ht=re.getPrimaries(re.workingColorSpace),gt=S.colorSpace===Yi?null:re.getPrimaries(S.colorSpace),se=S.colorSpace===Yi||ht===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let nt=v(S.image,!1,s.maxTextureSize);nt=Te(S,nt);let _t=r.convert(S.format,S.colorSpace),Pt=r.convert(S.type),Ut=b(S.internalFormat,_t,Pt,S.colorSpace,S.isVideoTexture);jt($,S);let yt,te=S.mipmaps,Wt=S.isVideoTexture!==!0,Se=wt.__version===void 0||tt===!0,N=j.dataReady,at=P(S,nt);if(S.isDepthTexture)Ut=M(S.format===pr,S.type),Se&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,Ut,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Ut,nt.width,nt.height,0,_t,Pt,null));else if(S.isDataTexture)if(te.length>0){Wt&&Se&&e.texStorage2D(n.TEXTURE_2D,at,Ut,te[0].width,te[0].height);for(let Y=0,K=te.length;Y<K;Y++)yt=te[Y],Wt?N&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,yt.width,yt.height,_t,Pt,yt.data):e.texImage2D(n.TEXTURE_2D,Y,Ut,yt.width,yt.height,0,_t,Pt,yt.data);S.generateMipmaps=!1}else Wt?(Se&&e.texStorage2D(n.TEXTURE_2D,at,Ut,nt.width,nt.height),N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,nt.width,nt.height,_t,Pt,nt.data)):e.texImage2D(n.TEXTURE_2D,0,Ut,nt.width,nt.height,0,_t,Pt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Wt&&Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,Ut,te[0].width,te[0].height,nt.depth);for(let Y=0,K=te.length;Y<K;Y++)if(yt=te[Y],S.format!==Kn)if(_t!==null)if(Wt){if(N)if(S.layerUpdates.size>0){let pt=of(yt.width,yt.height,S.format,S.type);for(let ut of S.layerUpdates){let Bt=yt.data.subarray(ut*pt/yt.data.BYTES_PER_ELEMENT,(ut+1)*pt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ut,yt.width,yt.height,1,_t,Bt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,nt.depth,_t,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Ut,yt.width,yt.height,nt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?N&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,nt.depth,_t,Pt,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,Ut,yt.width,yt.height,nt.depth,0,_t,Pt,yt.data)}else{Wt&&Se&&e.texStorage2D(n.TEXTURE_2D,at,Ut,te[0].width,te[0].height);for(let Y=0,K=te.length;Y<K;Y++)yt=te[Y],S.format!==Kn?_t!==null?Wt?N&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,yt.width,yt.height,_t,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?N&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,yt.width,yt.height,_t,Pt,yt.data):e.texImage2D(n.TEXTURE_2D,Y,Ut,yt.width,yt.height,0,_t,Pt,yt.data)}else if(S.isDataArrayTexture)if(Wt){if(Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,Ut,nt.width,nt.height,nt.depth),N)if(S.layerUpdates.size>0){let Y=of(nt.width,nt.height,S.format,S.type);for(let K of S.layerUpdates){let pt=nt.data.subarray(K*Y/nt.data.BYTES_PER_ELEMENT,(K+1)*Y/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,_t,Pt,pt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,_t,Pt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,nt.width,nt.height,nt.depth,0,_t,Pt,nt.data);else if(S.isData3DTexture)Wt?(Se&&e.texStorage3D(n.TEXTURE_3D,at,Ut,nt.width,nt.height,nt.depth),N&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,_t,Pt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,nt.width,nt.height,nt.depth,0,_t,Pt,nt.data);else if(S.isFramebufferTexture){if(Se)if(Wt)e.texStorage2D(n.TEXTURE_2D,at,Ut,nt.width,nt.height);else{let Y=nt.width,K=nt.height;for(let pt=0;pt<at;pt++)e.texImage2D(n.TEXTURE_2D,pt,Ut,Y,K,0,_t,Pt,null),Y>>=1,K>>=1}}else if(te.length>0){if(Wt&&Se){let Y=Rt(te[0]);e.texStorage2D(n.TEXTURE_2D,at,Ut,Y.width,Y.height)}for(let Y=0,K=te.length;Y<K;Y++)yt=te[Y],Wt?N&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,_t,Pt,yt):e.texImage2D(n.TEXTURE_2D,Y,Ut,_t,Pt,yt);S.generateMipmaps=!1}else if(Wt){if(Se){let Y=Rt(nt);e.texStorage2D(n.TEXTURE_2D,at,Ut,Y.width,Y.height)}N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Pt,nt)}else e.texImage2D(n.TEXTURE_2D,0,Ut,_t,Pt,nt);g(S)&&d($),wt.__version=j.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function st(A,S,V){if(S.image.length!==6)return;let $=Me(A,S),tt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);let j=i.get(tt);if(tt.version!==j.__version||$===!0){e.activeTexture(n.TEXTURE0+V);let wt=re.getPrimaries(re.workingColorSpace),ht=S.colorSpace===Yi?null:re.getPrimaries(S.colorSpace),gt=S.colorSpace===Yi||wt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let se=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,_t=[];for(let K=0;K<6;K++)!se&&!nt?_t[K]=v(S.image[K],!0,s.maxCubemapSize):_t[K]=nt?S.image[K].image:S.image[K],_t[K]=Te(S,_t[K]);let Pt=_t[0],Ut=r.convert(S.format,S.colorSpace),yt=r.convert(S.type),te=b(S.internalFormat,Ut,yt,S.colorSpace),Wt=S.isVideoTexture!==!0,Se=j.__version===void 0||$===!0,N=tt.dataReady,at=P(S,Pt);jt(n.TEXTURE_CUBE_MAP,S);let Y;if(se){Wt&&Se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,at,te,Pt.width,Pt.height);for(let K=0;K<6;K++){Y=_t[K].mipmaps;for(let pt=0;pt<Y.length;pt++){let ut=Y[pt];S.format!==Kn?Ut!==null?Wt?N&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,0,0,ut.width,ut.height,Ut,ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,te,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,0,0,ut.width,ut.height,Ut,yt,ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,te,ut.width,ut.height,0,Ut,yt,ut.data)}}}else{if(Y=S.mipmaps,Wt&&Se){Y.length>0&&at++;let K=Rt(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,at,te,K.width,K.height)}for(let K=0;K<6;K++)if(nt){Wt?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,_t[K].width,_t[K].height,Ut,yt,_t[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,te,_t[K].width,_t[K].height,0,Ut,yt,_t[K].data);for(let pt=0;pt<Y.length;pt++){let Bt=Y[pt].image[K].image;Wt?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,0,0,Bt.width,Bt.height,Ut,yt,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,te,Bt.width,Bt.height,0,Ut,yt,Bt.data)}}else{Wt?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ut,yt,_t[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,te,Ut,yt,_t[K]);for(let pt=0;pt<Y.length;pt++){let ut=Y[pt];Wt?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,0,0,Ut,yt,ut.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,te,Ut,yt,ut.image[K])}}}g(S)&&d(n.TEXTURE_CUBE_MAP),j.__version=tt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function St(A,S,V,$,tt,j){let wt=r.convert(V.format,V.colorSpace),ht=r.convert(V.type),gt=b(V.internalFormat,wt,ht,V.colorSpace),se=i.get(S),nt=i.get(V);if(nt.__renderTarget=S,!se.__hasExternalTextures){let _t=Math.max(1,S.width>>j),Pt=Math.max(1,S.height>>j);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,gt,_t,Pt,S.depth,0,wt,ht,null):e.texImage2D(tt,j,gt,_t,Pt,0,wt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),Qt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,tt,nt.__webglTexture,0,Kt(S)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,tt,nt.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(A,S,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){let $=S.depthTexture,tt=$&&$.isDepthTexture?$.type:null,j=M(S.stencilBuffer,tt),wt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Kt(S);Qt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,j,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,j,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,j,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,A)}else{let $=S.textures;for(let tt=0;tt<$.length;tt++){let j=$[tt],wt=r.convert(j.format,j.colorSpace),ht=r.convert(j.type),gt=b(j.internalFormat,wt,ht,j.colorSpace),se=Kt(S);V&&Qt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,gt,S.width,S.height):Qt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,gt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,gt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);let tt=$.__webglTexture,j=Kt(S);if(S.depthTexture.format===ar)Qt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(S.depthTexture.format===pr)Qt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ot(A){let S=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let $=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=$}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Dt(S.__webglFramebuffer,A)}else if(V){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=n.createRenderbuffer(),ct(S.__webglDepthbuffer[$],A,!1);else{let tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,j)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ct(S.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(A,S,V){let $=i.get(A);S!==void 0&&St($.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ot(A)}function Pe(A){let S=A.texture,V=i.get(A),$=i.get(S);A.addEventListener("dispose",C);let tt=A.textures,j=A.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=S.version,a.memory.textures++),j){V.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[ht]=[];for(let gt=0;gt<S.mipmaps.length;gt++)V.__webglFramebuffer[ht][gt]=n.createFramebuffer()}else V.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)V.__webglFramebuffer[ht]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(wt)for(let ht=0,gt=tt.length;ht<gt;ht++){let se=i.get(tt[ht]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&Qt(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ht=0;ht<tt.length;ht++){let gt=tt[ht];V.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ht]);let se=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),_t=b(gt.internalFormat,se,nt,gt.colorSpace,A.isXRRenderTarget===!0),Pt=Kt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,_t,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,V.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),jt(n.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)St(V.__webglFramebuffer[ht][gt],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else St(V.__webglFramebuffer[ht],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(S)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ht=0,gt=tt.length;ht<gt;ht++){let se=tt[ht],nt=i.get(se);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture),jt(n.TEXTURE_2D,se),St(V.__webglFramebuffer,A,se,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),g(se)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,$.__webglTexture),jt(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)St(V.__webglFramebuffer[gt],A,S,n.COLOR_ATTACHMENT0,ht,gt);else St(V.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,ht,0);g(S)&&d(ht),e.unbindTexture()}A.depthBuffer&&Ot(A)}function ie(A){let S=A.textures;for(let V=0,$=S.length;V<$;V++){let tt=S[V];if(g(tt)){let j=_(A),wt=i.get(tt).__webglTexture;e.bindTexture(j,wt),d(j),e.unbindTexture()}}}let Oe=[],B=[];function Fn(A){if(A.samples>0){if(Qt(A)===!1){let S=A.textures,V=A.width,$=A.height,tt=n.COLOR_BUFFER_BIT,j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(A),ht=S.length>1;if(ht)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let se=i.get(S[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,V,$,0,0,V,$,tt,n.NEAREST),l===!0&&(Oe.length=0,B.length=0,Oe.push(n.COLOR_ATTACHMENT0+gt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Oe.push(j),B.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let se=i.get(S[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,se,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Kt(A){return Math.min(s.maxSamples,A.samples)}function Qt(A){let S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function It(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Te(A,S){let V=A.colorSpace,$=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==br&&V!==Yi&&(re.getTransfer(V)===_e?($!==Kn||tt!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function Rt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=I,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=et,this.setTextureCube=q,this.rebindTextures=Jt,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=Fn,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Qt}function gx(n,t){function e(i,s=Yi){let r,a=re.getTransfer(s);if(i===Pi)return n.UNSIGNED_BYTE;if(i===ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xf)return n.BYTE;if(i===_f)return n.SHORT;if(i===Qr)return n.UNSIGNED_SHORT;if(i===dh)return n.INT;if(i===Cs)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===fo)return n.HALF_FLOAT;if(i===vf)return n.ALPHA;if(i===Mf)return n.RGB;if(i===Kn)return n.RGBA;if(i===bf)return n.LUMINANCE;if(i===Sf)return n.LUMINANCE_ALPHA;if(i===ar)return n.DEPTH_COMPONENT;if(i===pr)return n.DEPTH_STENCIL;if(i===wf)return n.RED;if(i===gh)return n.RED_INTEGER;if(i===Tf)return n.RG;if(i===xh)return n.RG_INTEGER;if(i===_h)return n.RGBA_INTEGER;if(i===ha||i===ua||i===fa||i===da)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nc||i===ic||i===sc||i===rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oc||i===ac||i===lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oc||i===ac)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===_c||i===yc||i===vc||i===Mc||i===bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_c)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pa||i===Sc||i===wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===pa)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ef||i===Tc||i===Ec||i===Ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===pa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Gc=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Zi=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},xx={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),d=this._getHandJoint(c,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Zi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},_x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new In,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new kn({vertexShader:_x,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Is(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends Ki{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,m=null,v=new Wc,g=e.getContextAttributes(),d=null,_=null,b=[],M=[],P=new Ct,E=null,C=new Cn;C.viewport=new De;let D=new Cn;D.viewport=new De;let x=[C,D],y=new Gc,T=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let st=b[J];return st===void 0&&(st=new Jr,b[J]=st),st.getTargetRaySpace()},this.getControllerGrip=function(J){let st=b[J];return st===void 0&&(st=new Jr,b[J]=st),st.getGripSpace()},this.getHand=function(J){let st=b[J];return st===void 0&&(st=new Jr,b[J]=st),st.getHandSpace()};function R(J){let st=M.indexOf(J.inputSource);if(st===-1)return;let St=b[st];St!==void 0&&(St.update(J.inputSource,J.frame,c||a),St.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<b.length;J++){let st=M[J];st!==null&&(M[J]=null,b[J].disconnect(st))}T=null,I=null,v.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,_=null,Me.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Li(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,St=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?pr:ar,St=g.stencil?dr:Cs);let Dt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Li(f.textureWidth,f.textureHeight,{format:Kn,type:Pi,depthTexture:new Ta(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(J){for(let st=0;st<J.removed.length;st++){let St=J.removed[st],ct=M.indexOf(St);ct>=0&&(M[ct]=null,b[ct].disconnect(St))}for(let st=0;st<J.added.length;st++){let St=J.added[st],ct=M.indexOf(St);if(ct===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=M.length){M.push(St),ct=Ot;break}else if(M[Ot]===null){M[Ot]=St,ct=Ot;break}if(ct===-1)break}let Dt=b[ct];Dt&&Dt.connect(St)}}let X=new U,et=new U;function q(J,st,St){X.setFromMatrixPosition(st.matrixWorld),et.setFromMatrixPosition(St.matrixWorld);let ct=X.distanceTo(et),Dt=st.projectionMatrix.elements,Ot=St.projectionMatrix.elements,Jt=Dt[14]/(Dt[10]-1),Pe=Dt[14]/(Dt[10]+1),ie=(Dt[9]+1)/Dt[5],Oe=(Dt[9]-1)/Dt[5],B=(Dt[8]-1)/Dt[0],Fn=(Ot[8]+1)/Ot[0],Kt=Jt*B,Qt=Jt*Fn,It=ct/(-B+Fn),Te=It*-B;if(st.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Te),J.translateZ(It),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Dt[10]===-1)J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Rt=Jt+It,A=Pe+It,S=Kt-Te,V=Qt+(ct-Te),$=ie*Pe/A*Rt,tt=Oe*Pe/A*Rt;J.projectionMatrix.makePerspective(S,V,$,tt,Rt,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function rt(J,st){st===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(st.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let st=J.near,St=J.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(St=v.depthFar)),y.near=D.near=C.near=st,y.far=D.far=C.far=St,(T!==y.near||I!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,I=y.far),C.layers.mask=J.layers.mask|2,D.layers.mask=J.layers.mask|4,y.layers.mask=C.layers.mask|D.layers.mask;let ct=J.parent,Dt=y.cameras;rt(y,ct);for(let Ot=0;Ot<Dt.length;Ot++)rt(Dt[Ot],ct);Dt.length===2?q(y,C,D):y.projectionMatrix.copy(C.projectionMatrix),mt(J,y,ct)};function mt(J,st,St){St===null?J.matrix.copy(st.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(st.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Rc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let At=null;function jt(J,st){if(h=st.getViewerPose(c||a),m=st,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let ct=!1;St.length!==y.cameras.length&&(y.cameras.length=0,ct=!0);for(let Ot=0;Ot<St.length;Ot++){let Jt=St[Ot],Pe=null;if(p!==null)Pe=p.getViewport(Jt);else{let Oe=u.getViewSubImage(f,Jt);Pe=Oe.viewport,Ot===0&&(t.setRenderTargetTextures(_,Oe.colorTexture,f.ignoreDepthValues?void 0:Oe.depthStencilTexture),t.setRenderTarget(_))}let ie=x[Ot];ie===void 0&&(ie=new Cn,ie.layers.enable(Ot),ie.viewport=new De,x[Ot]=ie),ie.matrix.fromArray(Jt.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Jt.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Ot===0&&(y.matrix.copy(ie.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ct===!0&&y.cameras.push(ie)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let Ot=u.getDepthInformation(St[0]);Ot&&Ot.isValid&&Ot.texture&&v.init(t,Ot,s.renderState)}}for(let St=0;St<b.length;St++){let ct=M[St],Dt=b[St];ct!==null&&Dt!==void 0&&Dt.update(ct,st,c||a)}At&&At(J,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),m=null}let Me=new Lf;Me.setAnimationLoop(jt),this.setAnimationLoop=function(J){At=J},this.dispose=function(){}}},Ms=new fi,vx=new ye;function Mx(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Pf(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,_,b,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,M)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),v(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,_,b):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===gn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===gn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let _=t.get(d),b=_.envMap,M=_.envMapRotation;b&&(g.envMap.value=b,Ms.copy(M),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),g.envMapRotation.value.setFromMatrix4(vx.makeRotationFromEuler(Ms)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,_,b){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*_,g.scale.value=b*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,_){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===gn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){let _=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bx(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let M=b.program;i.uniformBlockBinding(_,M)}function c(_,b){let M=s[_.id];M===void 0&&(m(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",g));let P=b.program;i.updateUBOMapping(_,P);let E=t.render.frame;r[_.id]!==E&&(f(_),r[_.id]=E)}function h(_){let b=u();_.__bindingPointIndex=b;let M=n.createBuffer(),P=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,P,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let b=s[_.id],M=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,C=M.length;E<C;E++){let D=Array.isArray(M[E])?M[E]:[M[E]];for(let x=0,y=D.length;x<y;x++){let T=D[x];if(p(T,E,x,P)===!0){let I=T.__offset,R=Array.isArray(T.value)?T.value:[T.value],z=0;for(let Z=0;Z<R.length;Z++){let X=R[Z],et=v(X);typeof X=="number"||typeof X=="boolean"?(T.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,I+z,T.__data)):X.isMatrix3?(T.__data[0]=X.elements[0],T.__data[1]=X.elements[1],T.__data[2]=X.elements[2],T.__data[3]=0,T.__data[4]=X.elements[3],T.__data[5]=X.elements[4],T.__data[6]=X.elements[5],T.__data[7]=0,T.__data[8]=X.elements[6],T.__data[9]=X.elements[7],T.__data[10]=X.elements[8],T.__data[11]=0):(X.toArray(T.__data,z),z+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,b,M,P){let E=_.value,C=b+"_"+M;if(P[C]===void 0)return typeof E=="number"||typeof E=="boolean"?P[C]=E:P[C]=E.clone(),!0;{let D=P[C];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return P[C]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function m(_){let b=_.uniforms,M=0,P=16;for(let C=0,D=b.length;C<D;C++){let x=Array.isArray(b[C])?b[C]:[b[C]];for(let y=0,T=x.length;y<T;y++){let I=x[y],R=Array.isArray(I.value)?I.value:[I.value];for(let z=0,Z=R.length;z<Z;z++){let X=R[z],et=v(X),q=M%P,rt=q%et.boundary,mt=q+rt;M+=rt,mt!==0&&P-mt<et.storage&&(M+=P-mt),I.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=et.storage}}}let E=M%P;return E>0&&(M+=P-E),_.__size=M,_.__cache={},this}function v(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){let b=_.target;b.removeEventListener("dispose",g);let M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var io=class{constructor(t={}){let{canvas:e=Ep(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,d=null,_=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=Ji,this.toneMappingExposure=1;let M=this,P=!1,E=0,C=0,D=null,x=-1,y=null,T=new De,I=new De,R=null,z=new $t(0),Z=0,X=e.width,et=e.height,q=1,rt=null,mt=null,At=new De(0,0,X,et),jt=new De(0,0,X,et),Me=!1,J=new no,st=!1,St=!1,ct=new ye,Dt=new ye,Ot=new U,Jt=new De,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Oe(){return D===null?q:1}let B=i;function Fn(w,F){return e.getContext(w,F)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),B===null){let F="webgl2";if(B=Fn(F,w),B===null)throw Fn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Kt,Qt,It,Te,Rt,A,S,V,$,tt,j,wt,ht,gt,se,nt,_t,Pt,Ut,yt,te,Wt,Se,N;function at(){Kt=new B1(B),Kt.init(),Wt=new gx(B,Kt),Qt=new L1(B,Kt,t,Wt),It=new dx(B,Kt),Qt.reverseDepthBuffer&&f&&It.buffers.depth.setReversed(!0),Te=new V1(B),Rt=new tx,A=new mx(B,Kt,It,Rt,Qt,Wt,Te),S=new U1(M),V=new O1(M),$=new Zp(B),Se=new I1(B,$),tt=new z1(B,$,Te,Se),j=new G1(B,tt,$,Te),Ut=new H1(B,Qt,A),nt=new D1(Rt),wt=new Qg(M,S,V,Kt,Qt,Se,nt),ht=new Mx(M,Rt),gt=new nx,se=new lx(Kt),Pt=new R1(M,S,V,It,j,p,l),_t=new ux(M,j,Qt),N=new bx(B,Te,Qt,It),yt=new P1(B,Kt,Te),te=new k1(B,Kt,Te),Te.programs=wt.programs,M.capabilities=Qt,M.extensions=Kt,M.properties=Rt,M.renderLists=gt,M.shadowMap=_t,M.state=It,M.info=Te}at();let Y=new Xc(M,B);this.xr=Y,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=Kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(X,et,!1))},this.getSize=function(w){return w.set(X,et)},this.setSize=function(w,F,H=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,et=F,e.width=Math.floor(w*q),e.height=Math.floor(F*q),H===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(X*q,et*q).floor()},this.setDrawingBufferSize=function(w,F,H){X=w,et=F,q=H,e.width=Math.floor(w*H),e.height=Math.floor(F*H),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(At)},this.setViewport=function(w,F,H,G){w.isVector4?At.set(w.x,w.y,w.z,w.w):At.set(w,F,H,G),It.viewport(T.copy(At).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(jt)},this.setScissor=function(w,F,H,G){w.isVector4?jt.set(w.x,w.y,w.z,w.w):jt.set(w,F,H,G),It.scissor(I.copy(jt).multiplyScalar(q).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(w){It.setScissorTest(Me=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){mt=w},this.getClearColor=function(w){return w.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(w=!0,F=!0,H=!0){let G=0;if(w){let O=!1;if(D!==null){let it=D.texture.format;O=it===_h||it===xh||it===gh}if(O){let it=D.texture.type,ft=it===Pi||it===Cs||it===Qr||it===dr||it===ph||it===mh,vt=Pt.getClearColor(),Mt=Pt.getClearAlpha(),Ft=vt.r,zt=vt.g,bt=vt.b;ft?(m[0]=Ft,m[1]=zt,m[2]=bt,m[3]=Mt,B.clearBufferuiv(B.COLOR,0,m)):(v[0]=Ft,v[1]=zt,v[2]=bt,v[3]=Mt,B.clearBufferiv(B.COLOR,0,v))}else G|=B.COLOR_BUFFER_BIT}F&&(G|=B.DEPTH_BUFFER_BIT),H&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),gt.dispose(),se.dispose(),Rt.dispose(),S.dispose(),V.dispose(),j.dispose(),Se.dispose(),N.dispose(),wt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Kh),Y.removeEventListener("sessionend",Qh),ms.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=Te.autoReset,F=_t.enabled,H=_t.autoUpdate,G=_t.needsUpdate,O=_t.type;at(),Te.autoReset=w,_t.enabled=F,_t.autoUpdate=H,_t.needsUpdate=G,_t.type=O}function ut(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Bt(w){let F=w.target;F.removeEventListener("dispose",Bt),Le(F)}function Le(w){en(w),Rt.remove(w)}function en(w){let F=Rt.get(w).programs;F!==void 0&&(F.forEach(function(H){wt.releaseProgram(H)}),w.isShaderMaterial&&wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,H,G,O,it){F===null&&(F=Pe);let ft=O.isMesh&&O.matrixWorld.determinant()<0,vt=Nd(w,F,H,G,O);It.setMaterial(G,ft);let Mt=H.index,Ft=1;if(G.wireframe===!0){if(Mt=tt.getWireframeAttribute(H),Mt===void 0)return;Ft=2}let zt=H.drawRange,bt=H.attributes.position,le=zt.start*Ft,we=(zt.start+zt.count)*Ft;it!==null&&(le=Math.max(le,it.start*Ft),we=Math.min(we,(it.start+it.count)*Ft)),Mt!==null?(le=Math.max(le,0),we=Math.min(we,Mt.count)):bt!=null&&(le=Math.max(le,0),we=Math.min(we,bt.count));let Ee=we-le;if(Ee<0||Ee===1/0)return;Se.setup(O,G,vt,H,Mt);let pn,he=yt;if(Mt!==null&&(pn=$.get(Mt),he=te,he.setIndex(pn)),O.isMesh)G.wireframe===!0?(It.setLineWidth(G.wireframeLinewidth*Oe()),he.setMode(B.LINES)):he.setMode(B.TRIANGLES);else if(O.isLine){let Tt=G.linewidth;Tt===void 0&&(Tt=1),It.setLineWidth(Tt*Oe()),O.isLineSegments?he.setMode(B.LINES):O.isLineLoop?he.setMode(B.LINE_LOOP):he.setMode(B.LINE_STRIP)}else O.isPoints?he.setMode(B.POINTS):O.isSprite&&he.setMode(B.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)he.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))he.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Tt=O._multiDrawStarts,vi=O._multiDrawCounts,ue=O._multiDrawCount,Zn=Mt?$.get(Mt).bytesPerElement:1,Ws=Rt.get(G).currentProgram.getUniforms();for(let Tn=0;Tn<ue;Tn++)Ws.setValue(B,"_gl_DrawID",Tn),he.render(Tt[Tn]/Zn,vi[Tn])}else if(O.isInstancedMesh)he.renderInstances(le,Ee,O.count);else if(H.isInstancedBufferGeometry){let Tt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,vi=Math.min(H.instanceCount,Tt);he.renderInstances(le,Ee,vi)}else he.render(le,Ee)};function ge(w,F,H){w.transparent===!0&&w.side===Rn&&w.forceSinglePass===!1?(w.side=gn,w.needsUpdate=!0,Bo(w,F,H),w.side=$i,w.needsUpdate=!0,Bo(w,F,H),w.side=Rn):Bo(w,F,H)}this.compile=function(w,F,H=null){H===null&&(H=w),d=se.get(H),d.init(F),b.push(d),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),w!==H&&w.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let G=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let it=O.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){let vt=it[ft];ge(vt,H,O),G.add(vt)}else ge(it,H,O),G.add(it)}),b.pop(),d=null,G},this.compileAsync=function(w,F,H=null){let G=this.compile(w,F,H);return new Promise(O=>{function it(){if(G.forEach(function(ft){Rt.get(ft).currentProgram.isReady()&&G.delete(ft)}),G.size===0){O(w);return}setTimeout(it,10)}Kt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Yn=null;function yi(w){Yn&&Yn(w)}function Kh(){ms.stop()}function Qh(){ms.start()}let ms=new Lf;ms.setAnimationLoop(yi),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(w){Yn=w,Y.setAnimationLoop(w),w===null?ms.stop():ms.start()},Y.addEventListener("sessionstart",Kh),Y.addEventListener("sessionend",Qh),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,F,D),d=se.get(w,b.length),d.init(F),b.push(d),Dt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(Dt),St=this.localClippingEnabled,st=nt.init(this.clippingPlanes,St),g=gt.get(w,_.length),g.init(),_.push(g),Y.enabled===!0&&Y.isPresenting===!0){let it=M.xr.getDepthSensingMesh();it!==null&&ll(it,F,-1/0,M.sortObjects)}ll(w,F,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(rt,mt),ie=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ie&&Pt.addToRenderList(g,w),this.info.render.frame++,st===!0&&nt.beginShadows();let H=d.state.shadowsArray;_t.render(H,w,F),st===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=g.opaque,O=g.transmissive;if(d.setupLights(),F.isArrayCamera){let it=F.cameras;if(O.length>0)for(let ft=0,vt=it.length;ft<vt;ft++){let Mt=it[ft];eu(G,O,w,Mt)}ie&&Pt.render(w);for(let ft=0,vt=it.length;ft<vt;ft++){let Mt=it[ft];tu(g,w,Mt,Mt.viewport)}}else O.length>0&&eu(G,O,w,F),ie&&Pt.render(w),tu(g,w,F);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(M,w,F),Se.resetDefaultState(),x=-1,y=null,b.pop(),b.length>0?(d=b[b.length-1],st===!0&&nt.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function ll(w,F,H,G){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){G&&Jt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);let ft=j.update(w),vt=w.material;vt.visible&&g.push(w,ft,vt,H,Jt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){let ft=j.update(w),vt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Jt.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Jt.copy(ft.boundingSphere.center)),Jt.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(vt)){let Mt=ft.groups;for(let Ft=0,zt=Mt.length;Ft<zt;Ft++){let bt=Mt[Ft],le=vt[bt.materialIndex];le&&le.visible&&g.push(w,ft,le,H,Jt.z,bt)}}else vt.visible&&g.push(w,ft,vt,H,Jt.z,null)}}let it=w.children;for(let ft=0,vt=it.length;ft<vt;ft++)ll(it[ft],F,H,G)}function tu(w,F,H,G){let O=w.opaque,it=w.transmissive,ft=w.transparent;d.setupLightsView(H),st===!0&&nt.setGlobalState(M.clippingPlanes,H),G&&It.viewport(T.copy(G)),O.length>0&&Oo(O,F,H),it.length>0&&Oo(it,F,H),ft.length>0&&Oo(ft,F,H),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function eu(w,F,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new Li(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?fo:Pi,minFilter:As,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let it=d.state.transmissionRenderTarget[G.id],ft=G.viewport||T;it.setSize(ft.z,ft.w);let vt=M.getRenderTarget();M.setRenderTarget(it),M.getClearColor(z),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),ie&&Pt.render(H);let Mt=M.toneMapping;M.toneMapping=Ji;let Ft=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),st===!0&&nt.setGlobalState(M.clippingPlanes,G),Oo(w,H,G),A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let bt=0,le=F.length;bt<le;bt++){let we=F[bt],Ee=we.object,pn=we.geometry,he=we.material,Tt=we.group;if(he.side===Rn&&Ee.layers.test(G.layers)){let vi=he.side;he.side=gn,he.needsUpdate=!0,nu(Ee,H,G,pn,he,Tt),he.side=vi,he.needsUpdate=!0,zt=!0}}zt===!0&&(A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it))}M.setRenderTarget(vt),M.setClearColor(z,Z),Ft!==void 0&&(G.viewport=Ft),M.toneMapping=Mt}function Oo(w,F,H){let G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,it=w.length;O<it;O++){let ft=w[O],vt=ft.object,Mt=ft.geometry,Ft=G===null?ft.material:G,zt=ft.group;vt.layers.test(H.layers)&&nu(vt,F,H,Mt,Ft,zt)}}function nu(w,F,H,G,O,it){w.onBeforeRender(M,F,H,G,O,it),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(M,F,H,G,w,it),O.transparent===!0&&O.side===Rn&&O.forceSinglePass===!1?(O.side=gn,O.needsUpdate=!0,M.renderBufferDirect(H,F,G,O,w,it),O.side=$i,O.needsUpdate=!0,M.renderBufferDirect(H,F,G,O,w,it),O.side=Rn):M.renderBufferDirect(H,F,G,O,w,it),w.onAfterRender(M,F,H,G,O,it)}function Bo(w,F,H){F.isScene!==!0&&(F=Pe);let G=Rt.get(w),O=d.state.lights,it=d.state.shadowsArray,ft=O.state.version,vt=wt.getParameters(w,O.state,it,F,H),Mt=wt.getProgramCacheKey(vt),Ft=G.programs;G.environment=w.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(w.isMeshStandardMaterial?V:S).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",Bt),Ft=new Map,G.programs=Ft);let zt=Ft.get(Mt);if(zt!==void 0){if(G.currentProgram===zt&&G.lightsStateVersion===ft)return su(w,vt),zt}else vt.uniforms=wt.getUniforms(w),w.onBeforeCompile(vt,M),zt=wt.acquireProgram(vt,Mt),Ft.set(Mt,zt),G.uniforms=vt.uniforms;let bt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(bt.clippingPlanes=nt.uniform),su(w,vt),G.needsLights=Od(w),G.lightsStateVersion=ft,G.needsLights&&(bt.ambientLightColor.value=O.state.ambient,bt.lightProbe.value=O.state.probe,bt.directionalLights.value=O.state.directional,bt.directionalLightShadows.value=O.state.directionalShadow,bt.spotLights.value=O.state.spot,bt.spotLightShadows.value=O.state.spotShadow,bt.rectAreaLights.value=O.state.rectArea,bt.ltc_1.value=O.state.rectAreaLTC1,bt.ltc_2.value=O.state.rectAreaLTC2,bt.pointLights.value=O.state.point,bt.pointLightShadows.value=O.state.pointShadow,bt.hemisphereLights.value=O.state.hemi,bt.directionalShadowMap.value=O.state.directionalShadowMap,bt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,bt.spotShadowMap.value=O.state.spotShadowMap,bt.spotLightMatrix.value=O.state.spotLightMatrix,bt.spotLightMap.value=O.state.spotLightMap,bt.pointShadowMap.value=O.state.pointShadowMap,bt.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=zt,G.uniformsList=null,zt}function iu(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=cr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function su(w,F){let H=Rt.get(w);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function Nd(w,F,H,G,O){F.isScene!==!0&&(F=Pe),A.resetTextureUnits();let it=F.fog,ft=G.isMeshStandardMaterial?F.environment:null,vt=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:br,Mt=(G.isMeshStandardMaterial?V:S).get(G.envMap||ft),Ft=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,zt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),bt=!!H.morphAttributes.position,le=!!H.morphAttributes.normal,we=!!H.morphAttributes.color,Ee=Ji;G.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ee=M.toneMapping);let pn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,he=pn!==void 0?pn.length:0,Tt=Rt.get(G),vi=d.state.lights;if(st===!0&&(St===!0||w!==y)){let On=w===y&&G.id===x;nt.setState(G,w,On)}let ue=!1;G.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==vi.state.version||Tt.outputColorSpace!==vt||O.isBatchedMesh&&Tt.batching===!1||!O.isBatchedMesh&&Tt.batching===!0||O.isBatchedMesh&&Tt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Tt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Tt.instancing===!1||!O.isInstancedMesh&&Tt.instancing===!0||O.isSkinnedMesh&&Tt.skinning===!1||!O.isSkinnedMesh&&Tt.skinning===!0||O.isInstancedMesh&&Tt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Tt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Tt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Tt.instancingMorph===!1&&O.morphTexture!==null||Tt.envMap!==Mt||G.fog===!0&&Tt.fog!==it||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==nt.numPlanes||Tt.numIntersection!==nt.numIntersection)||Tt.vertexAlphas!==Ft||Tt.vertexTangents!==zt||Tt.morphTargets!==bt||Tt.morphNormals!==le||Tt.morphColors!==we||Tt.toneMapping!==Ee||Tt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Tt.__version=G.version);let Zn=Tt.currentProgram;ue===!0&&(Zn=Bo(G,F,O));let Ws=!1,Tn=!1,Vr=!1,Ae=Zn.getUniforms(),ci=Tt.uniforms;if(It.useProgram(Zn.program)&&(Ws=!0,Tn=!0,Vr=!0),G.id!==x&&(x=G.id,Tn=!0),Ws||y!==w){It.buffers.depth.getReversed()?(ct.copy(w.projectionMatrix),Cp(ct),Rp(ct),Ae.setValue(B,"projectionMatrix",ct)):Ae.setValue(B,"projectionMatrix",w.projectionMatrix),Ae.setValue(B,"viewMatrix",w.matrixWorldInverse);let zi=Ae.map.cameraPosition;zi!==void 0&&zi.setValue(B,Ot.setFromMatrixPosition(w.matrixWorld)),Qt.logarithmicDepthBuffer&&Ae.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ae.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,Tn=!0,Vr=!0)}if(O.isSkinnedMesh){Ae.setOptional(B,O,"bindMatrix"),Ae.setOptional(B,O,"bindMatrixInverse");let On=O.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Ae.setValue(B,"boneTexture",On.boneTexture,A))}O.isBatchedMesh&&(Ae.setOptional(B,O,"batchingTexture"),Ae.setValue(B,"batchingTexture",O._matricesTexture,A),Ae.setOptional(B,O,"batchingIdTexture"),Ae.setValue(B,"batchingIdTexture",O._indirectTexture,A),Ae.setOptional(B,O,"batchingColorTexture"),O._colorsTexture!==null&&Ae.setValue(B,"batchingColorTexture",O._colorsTexture,A));let Hr=H.morphAttributes;if((Hr.position!==void 0||Hr.normal!==void 0||Hr.color!==void 0)&&Ut.update(O,H,Zn),(Tn||Tt.receiveShadow!==O.receiveShadow)&&(Tt.receiveShadow=O.receiveShadow,Ae.setValue(B,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ci.envMap.value=Mt,ci.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(ci.envMapIntensity.value=F.environmentIntensity),Tn&&(Ae.setValue(B,"toneMappingExposure",M.toneMappingExposure),Tt.needsLights&&Fd(ci,Vr),it&&G.fog===!0&&ht.refreshFogUniforms(ci,it),ht.refreshMaterialUniforms(ci,G,q,et,d.state.transmissionRenderTarget[w.id]),cr.upload(B,iu(Tt),ci,A)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(cr.upload(B,iu(Tt),ci,A),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ae.setValue(B,"center",O.center),Ae.setValue(B,"modelViewMatrix",O.modelViewMatrix),Ae.setValue(B,"normalMatrix",O.normalMatrix),Ae.setValue(B,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let On=G.uniformsGroups;for(let zi=0,ki=On.length;zi<ki;zi++){let ru=On[zi];N.update(ru,Zn),N.bind(ru,Zn)}}return Zn}function Fd(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Od(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,F,H){Rt.get(w.texture).__webglTexture=F,Rt.get(w.depthTexture).__webglTexture=H;let G=Rt.get(w);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){let H=Rt.get(w);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,H=0){D=w,E=F,C=H;let G=!0,O=null,it=!1,ft=!1;if(w){let Mt=Rt.get(w);if(Mt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(B.FRAMEBUFFER,null),G=!1;else if(Mt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(Mt.__hasExternalTextures)A.rebindTextures(w,Rt.get(w.texture).__webglTexture,Rt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let bt=w.depthTexture;if(Mt.__boundDepthTexture!==bt){if(bt!==null&&Rt.has(bt)&&(w.width!==bt.image.width||w.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}let Ft=w.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(ft=!0);let zt=Rt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?O=zt[F][H]:O=zt[F],it=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?O=Rt.get(w).__webglMultisampledFramebuffer:Array.isArray(zt)?O=zt[H]:O=zt,T.copy(w.viewport),I.copy(w.scissor),R=w.scissorTest}else T.copy(At).multiplyScalar(q).floor(),I.copy(jt).multiplyScalar(q).floor(),R=Me;if(It.bindFramebuffer(B.FRAMEBUFFER,O)&&G&&It.drawBuffers(w,O),It.viewport(T),It.scissor(I),It.setScissorTest(R),it){let Mt=Rt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Mt.__webglTexture,H)}else if(ft){let Mt=Rt.get(w.texture),Ft=F||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mt.__webglTexture,H||0,Ft)}x=-1},this.readRenderTargetPixels=function(w,F,H,G,O,it,ft){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){It.bindFramebuffer(B.FRAMEBUFFER,vt);try{let Mt=w.texture,Ft=Mt.format,zt=Mt.type;if(!Qt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-G&&H>=0&&H<=w.height-O&&B.readPixels(F,H,G,O,Wt.convert(Ft),Wt.convert(zt),it)}finally{let Mt=D!==null?Rt.get(D).__webglFramebuffer:null;It.bindFramebuffer(B.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(w,F,H,G,O,it,ft){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){let Mt=w.texture,Ft=Mt.format,zt=Mt.type;if(!Qt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-G&&H>=0&&H<=w.height-O){It.bindFramebuffer(B.FRAMEBUFFER,vt);let bt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,bt),B.bufferData(B.PIXEL_PACK_BUFFER,it.byteLength,B.STREAM_READ),B.readPixels(F,H,G,O,Wt.convert(Ft),Wt.convert(zt),0);let le=D!==null?Rt.get(D).__webglFramebuffer:null;It.bindFramebuffer(B.FRAMEBUFFER,le);let we=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ap(B,we,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,bt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,it),B.deleteBuffer(bt),B.deleteSync(we),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,H=0){w.isTexture!==!0&&(Zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);let G=Math.pow(2,-H),O=Math.floor(w.image.width*G),it=Math.floor(w.image.height*G),ft=F!==null?F.x:0,vt=F!==null?F.y:0;A.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,H,0,0,ft,vt,O,it),It.unbindTexture()},this.copyTextureToTexture=function(w,F,H=null,G=null,O=0){w.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1],F=arguments[2],O=arguments[3]||0,H=null);let it,ft,vt,Mt,Ft,zt,bt,le,we,Ee=w.isCompressedTexture?w.mipmaps[O]:w.image;H!==null?(it=H.max.x-H.min.x,ft=H.max.y-H.min.y,vt=H.isBox3?H.max.z-H.min.z:1,Mt=H.min.x,Ft=H.min.y,zt=H.isBox3?H.min.z:0):(it=Ee.width,ft=Ee.height,vt=Ee.depth||1,Mt=0,Ft=0,zt=0),G!==null?(bt=G.x,le=G.y,we=G.z):(bt=0,le=0,we=0);let pn=Wt.convert(F.format),he=Wt.convert(F.type),Tt;F.isData3DTexture?(A.setTexture3D(F,0),Tt=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),Tt=B.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),Tt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let vi=B.getParameter(B.UNPACK_ROW_LENGTH),ue=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Zn=B.getParameter(B.UNPACK_SKIP_PIXELS),Ws=B.getParameter(B.UNPACK_SKIP_ROWS),Tn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ee.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ee.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Mt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ft),B.pixelStorei(B.UNPACK_SKIP_IMAGES,zt);let Vr=w.isDataArrayTexture||w.isData3DTexture,Ae=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let ci=Rt.get(w),Hr=Rt.get(F),On=Rt.get(ci.__renderTarget),zi=Rt.get(Hr.__renderTarget);It.bindFramebuffer(B.READ_FRAMEBUFFER,On.__webglFramebuffer),It.bindFramebuffer(B.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let ki=0;ki<vt;ki++)Vr&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.get(w).__webglTexture,O,zt+ki),w.isDepthTexture?(Ae&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.get(F).__webglTexture,O,we+ki),B.blitFramebuffer(Mt,Ft,it,ft,bt,le,it,ft,B.DEPTH_BUFFER_BIT,B.NEAREST)):Ae?B.copyTexSubImage3D(Tt,O,bt,le,we+ki,Mt,Ft,it,ft):B.copyTexSubImage2D(Tt,O,bt,le,we+ki,Mt,Ft,it,ft);It.bindFramebuffer(B.READ_FRAMEBUFFER,null),It.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ae?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Tt,O,bt,le,we,it,ft,vt,pn,he,Ee.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Tt,O,bt,le,we,it,ft,vt,pn,Ee.data):B.texSubImage3D(Tt,O,bt,le,we,it,ft,vt,pn,he,Ee):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,O,bt,le,it,ft,pn,he,Ee.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,O,bt,le,Ee.width,Ee.height,pn,Ee.data):B.texSubImage2D(B.TEXTURE_2D,O,bt,le,it,ft,pn,he,Ee);B.pixelStorei(B.UNPACK_ROW_LENGTH,vi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ue),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Zn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ws),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Tn),O===0&&F.generateMipmaps&&B.generateMipmap(Tt),It.unbindTexture()},this.copyTextureToTexture3D=function(w,F,H=null,G=null,O=0){return w.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,w=arguments[2],F=arguments[3],O=arguments[4]||0),Zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,H,G,O)},this.initRenderTarget=function(w){Rt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),It.unbindTexture()},this.resetState=function(){E=0,C=0,D=null,It.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var so=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ro=class extends ts{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},af=new ye,qc=new to,oa=new mr,aa=new U,Ea=class extends on{constructor(t=new Ye,e=new ro){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;af.copy(s).invert(),qc.copy(t.ray).applyMatrix4(af);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=f,v=p;m<v;m++){let g=c.getX(m);aa.fromBufferAttribute(u,g),lf(aa,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=f,v=p;m<v;m++)aa.fromBufferAttribute(u,m),lf(aa,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lf(n,t,e,i,s,r,a){let o=qc.distanceSqToPoint(n);if(o<e){let l=new U;qc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var oo=class extends In{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ct:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new U,s=[],r=[],a=[],o=new U,l=new ye;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(rn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(rn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Aa=class extends Vn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yc=class extends Aa{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var la=new U,zl=new vh,kl=new vh,Vl=new vh,Ps=class extends Vn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(la.subVectors(s[0],s[1]).add(s[0]),c=la);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(la.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=la),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),zl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,g),kl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,g),Vl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),kl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Vl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(zl.calc(l),kl.calc(l),Vl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Sx(n,t){let e=1-n;return e*e*t}function wx(n,t){return 2*(1-n)*n*t}function Tx(n,t){return n*n*t}function $r(n,t,e,i){return Sx(n,t)+wx(n,e)+Tx(n,i)}function Ex(n,t){let e=1-n;return e*e*e*t}function Ax(n,t){let e=1-n;return 3*e*e*n*t}function Cx(n,t){return 3*(1-n)*n*n*t}function Rx(n,t){return n*n*n*t}function Kr(n,t,e,i,s){return Ex(n,t)+Ax(n,e)+Cx(n,i)+Rx(n,s)}var Zc=class extends Vn{constructor(t=new Ct,e=new Ct,i=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ct){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Kr(t,s.x,r.x,a.x,o.x),Kr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jc=class extends Vn{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Kr(t,s.x,r.x,a.x,o.x),Kr(t,s.y,r.y,a.y,o.y),Kr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jc=class extends Vn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xr=class extends Vn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$c=class extends Vn{constructor(t=new Ct,e=new Ct,i=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ct){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends Vn{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y),$r(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kc=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(cf(o,l.x,c.x,h.x,u.x),cf(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},Qc=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:Ps,CubicBezierCurve:Zc,CubicBezierCurve3:jc,EllipseCurve:Aa,LineCurve:Jc,LineCurve3:xr,QuadraticBezierCurve:$c,QuadraticBezierCurve3:_r,SplineCurve:Kc}),Ca=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Qc[s.type]().fromJSON(s))}return this}};var Ra=class n extends Ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new Ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ns=class n extends Ye{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],m=0,v=[],g=i/2,d=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(p,2));function _(){let M=new U,P=new U,E=0,C=(e-t)/i;for(let D=0;D<=r;D++){let x=[],y=D/r,T=y*(e-t)+t;for(let I=0;I<=s;I++){let R=I/s,z=R*l+o,Z=Math.sin(z),X=Math.cos(z);P.x=T*Z,P.y=-y*i+g,P.z=T*X,u.push(P.x,P.y,P.z),M.set(Z,C,X).normalize(),f.push(M.x,M.y,M.z),p.push(R,1-y),x.push(m++)}v.push(x)}for(let D=0;D<s;D++)for(let x=0;x<r;x++){let y=v[x][D],T=v[x+1][D],I=v[x+1][D+1],R=v[x][D+1];(t>0||x!==0)&&(h.push(y,T,R),E+=3),(e>0||x!==r-1)&&(h.push(T,I,R),E+=3)}c.addGroup(d,E,0),d+=E}function b(M){let P=m,E=new Ct,C=new U,D=0,x=M===!0?t:e,y=M===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*y,0),f.push(0,y,0),p.push(.5,.5),m++;let T=m;for(let I=0;I<=s;I++){let z=I/s*l+o,Z=Math.cos(z),X=Math.sin(z);C.x=x*X,C.y=g*y,C.z=x*Z,u.push(C.x,C.y,C.z),f.push(0,y,0),E.x=Z*.5+.5,E.y=X*.5*y+.5,p.push(E.x,E.y),m++}for(let I=0;I<s;I++){let R=P+I,z=T+I;M===!0?h.push(z,z+1,R):h.push(z+1,z,R),D+=3}c.addGroup(d,D,M===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ao=class n extends ns{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ia=class n extends Ye{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,p=new U,m=new Ct;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let d=r+g/i*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<s;v++){let g=v*(i+1);for(let d=0;d<i;d++){let _=d+g,b=_,M=_+i+1,P=_+i+2,E=_+1;o.push(b,M,E),o.push(M,P,E)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var yr=class n extends Ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,f=new U,p=[],m=[],v=[],g=[];for(let d=0;d<=i;d++){let _=[],b=d/i,M=0;d===0&&a===0?M=.5/e:d===i&&l===Math.PI&&(M=-.5/e);for(let P=0;P<=e;P++){let E=P/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(E+M,1-b),_.push(c++)}h.push(_)}for(let d=0;d<i;d++)for(let _=0;_<e;_++){let b=h[d][_+1],M=h[d][_],P=h[d+1][_],E=h[d+1][_+1];(d!==0||a>0)&&p.push(b,M,E),(d!==i-1||l<Math.PI)&&p.push(M,P,E)}this.setIndex(p),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vr=class n extends Ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new U,u=new U,f=new U;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){let v=m/s*r,g=p/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let v=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,d=(s+1)*(p-1)+m,_=(s+1)*p+m;a.push(v,g,_),a.push(g,d,_)}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var lo=class n extends Ye{constructor(t=new _r(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new Ct,h=new U,u=[],f=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(p,2));function v(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),_(),d()}function g(b){h=t.getPointAt(b/e,h);let M=a.normals[b],P=a.binormals[b];for(let E=0;E<=s;E++){let C=E/s*Math.PI*2,D=Math.sin(C),x=-Math.cos(C);l.x=x*M.x+D*P.x,l.y=x*M.y+D*P.y,l.z=x*M.z+D*P.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function d(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let P=(s+1)*(b-1)+(M-1),E=(s+1)*b+(M-1),C=(s+1)*b+M,D=(s+1)*(b-1)+M;m.push(P,E,D),m.push(E,C,D)}}function _(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)c.x=b/e,c.y=M/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Qc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ei=class extends ts{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Af,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ca(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ix(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Mr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},th=class extends Mr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uu:r=t,o=2*e-i;break;case fu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uu:a=t,l=2*i-e;break;case fu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),v=m*m,g=v*m,d=-f*g+2*f*v-f*m,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,b=(-1-p)*g+(1.5+p)*v+.5*m,M=p*g-p*v;for(let P=0;P!==o;++P)r[P]=d*a[h+P]+_*a[c+P]+b*a[l+P]+M*a[u+P];return r}},eh=class extends Mr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},nh=class extends Mr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ni=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ca(e,this.TimeBufferType),this.values=ca(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ca(t.times,Array),values:ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new th(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ma:e=this.InterpolantFactoryMethodDiscrete;break;case Cc:e=this.InterpolantFactoryMethodLinear;break;case hl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return Cc;case this.InterpolantFactoryMethodSmooth:return hl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ix(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===hl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,p=u+i;for(let m=0;m!==i;++m){let v=e[u+m];if(v!==e[f+m]||v!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Cc;var Ls=class extends ni{constructor(t,e,i){super(t,e,i)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=ma;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends ni{};ih.prototype.ValueTypeName="color";var sh=class extends ni{};sh.prototype.ValueTypeName="number";var rh=class extends Mr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Qi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pa=class extends ni{InterpolantFactoryMethodLinear(t){return new rh(this.times,this.values,this.getValueSize(),t)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends ni{constructor(t,e,i){super(t,e,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=ma;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends ni{};oh.prototype.ValueTypeName="vector";var ah=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},Px=new ah,lh=class{constructor(t){this.manager=t!==void 0?t:Px,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var La=class extends on{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},co=class extends La{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Hl=new ye,hf=new U,uf=new U,ch=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(hf),uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uf),e.updateMatrixWorld(),Hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var hh=class extends ch{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends La{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new hh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Mh="\\[\\]\\.:\\/",Lx=new RegExp("["+Mh+"]","g"),bh="[^"+Mh+"]",Dx="[^"+Mh.replace("\\.","")+"]",Ux=/((?:WC+[\/:])*)/.source.replace("WC",bh),Nx=/(WCOD+)?/.source.replace("WCOD",Dx),Fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),Ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),Bx=new RegExp("^"+Ux+Nx+Fx+Ox+"$"),zx=["material","materials","bones","map"],uh=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lx,"")}static parseTrackName(t){let e=Bx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=uh;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var ff=new ye,uo=class{constructor(t,e,i=0,s=1/0){this.ray=new to(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ff.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ff),this}intersectObject(t,e=!0,i=[]){return fh(t,this,i,e),i.sort(df),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)fh(t[s],this,i,e);return i.sort(df),i}};function df(n,t){return n.distance-t.distance}function fh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)fh(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var mo=new U;function Hn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;mo.copy(t),mo[i]=0,mo.normalize();let c=.5*a/(a+o),h=1-mo.angleTo(n)/l;return Math.sign(mo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Fa=class extends zn{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new U,l=new U,c=new U(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,m=new U,v=.5/s;for(let g=0,d=0;g<h.length;g+=3,d+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/p)){case 0:m.set(1,0,0),f[d+0]=Hn(m,l,"z","y",r,i),f[d+1]=1-Hn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),f[d+0]=1-Hn(m,l,"z","y",r,i),f[d+1]=1-Hn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),f[d+0]=1-Hn(m,l,"x","z",r,t),f[d+1]=Hn(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),f[d+0]=1-Hn(m,l,"x","z",r,t),f[d+1]=1-Hn(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),f[d+0]=1-Hn(m,l,"x","y",r,t),f[d+1]=1-Hn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),f[d+0]=Hn(m,l,"x","y",r,t),f[d+1]=1-Hn(m,l,"y","x",r,e);break}}};function Bf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ye,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Of(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][f]);let m=Of(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Of(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new xn(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let m=0;m<e;m++){let v=h.getComponent(f,m);o.setComponent(f+u,m,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Nt=n=>document.getElementById(n),Zt=Nt("world"),Gt=Nt("view"),ne=new so,me=new es(-18.7,18.7,12.1,-12.1,.1,130),Io=new io({preserveDrawingBuffer:!1,alpha:!0,antialias:!0});Io.setPixelRatio(1);Zt.prepend(Io.domElement);me.position.set(4,23,65);me.lookAt(0,9.8,0);ne.add(new co(16774884,11904409,2.1));var Ha=new ho(16773079,2.05);Ha.position.set(-12,24,14);ne.add(Ha);var Un={},Mo={},Q=3155509,qt=12880476,W=16773074,Ke=2647639;function xt(n,t,e,i){let s=new Zi;return n.add(s),s.position.set(t,e,i),s}function k(n,t,e,i,s,r,a,o,l=.04){let c=[s,r,a,l].join(),h=Mo[c]??=l?new Fa(s,r,a,1,l):new zn(s,r,a),u=Un[o]??=new ei({color:o,roughness:.58}),f=new be(h,u);return n.add(f),f.position.set(t,e,i),f}function Po(n,t,e){k(n,t,.32,e,.65,.64,.65,14120529,.1);for(let i=-2;i<=2;i++)k(n,t+i*.14,1.15-Math.abs(i)*.1,e,.23,1.22,.29,i%2?4356945:7577429,.1).rotation.z=-i*.34}var Re=[],Vx=[4624781,15962950,12934755,6522046,13539515,15054148,5535587],Hx=[3744546,2104868,8275244,5518379];function Gx(n,t){let e=cs[t].special,i=3-Math.floor(t/7),s=t%7,r=-11.7+s*3.86,a=i*4.32,o=xt(ne,r,a,1.48),l=xt(o,0,0,0),c=cs[t].look??t,h=e?6496412:Vx[c%7],u=16775149,f=e?4661333:Hx[c%4],p=cs[Re.length],m=[],v=[];for(let b of[-1,1]){let M=xt(l,b*.17,.6,0);m.push(M),k(M,0,-.23,0,.3,.48,.36,e?14101828:3360605),k(M,0,-.49,.04,.32,.2,.46,e?14101828:Q);let P=xt(l,b*.41,1.12,0);v.push(P),k(P,0,-.18,0,.22,.46,.32,h,.09),k(P,0,-.46,.04,.23,.24,.27,u,.1)}if(k(l,0,.88,0,.69,.68,.46,h,.1),k(l,0,1.04,.245,.15,.18,.05,e?16766036:W),k(l,0,1.57,0,.91,.78,.77,u,.18),k(l,0,1.93,-.03,1,.35,.87,f,.16),!e&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&Re.length%2===0:c%4===2)&&k(l,0,2.18,-.14,.45,.39,.45,f,.18),!e&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&Re.length%2===1:c%4===3))for(let b of[-1,1])k(l,b*.43,1.53,0,.2,.84,.66,f,.1);k(l,-.27,1.81,.34,.44,.2,.18,f,.09).rotation.z=.24,((p?p.hair?p.hair!=="short":p.gender==="F":c%3===1)||e)&&k(l,0,1.51,-.33,1,.88,.32,f,.15);let g=xt(l,0,0,0);if(g.name="expression",e)for(let b of[-1,1])k(l,b*.51,1.81,-.13,.33,.72,.41,16764197,.16).rotation.z=b*.34;e&&(k(l,0,.61,0,.9,.23,.65,7808153),k(l,.5,1.93,-.23,.35,.7,.36,f),k(l,0,1.8,.42,.14,.14,.05,16759861).rotation.z=.785),n==="Ikawa, Hanako"&&Wx(l);let d=document.createElement("button");d.className=p.manager?"tag manager":"tag",d.title=n,d.textContent=n,Zt.append(d);let _={root:o,body:l,legs:m,arms:v,tag:d,name:n,x:r,y:a,i:t,hero:e};_.styleIndex=c,Zf(_,""),Re.push(_),d.onclick=()=>Za(_)}function Zf(n,t){if(n.mood===t)return;n.mood=t;let e=n.body.getObjectByName("expression");if(e.clear(),n.name==="Ikawa, Hanako"&&(e.position.z=.031,!t)){for(let r of[-1,1]){let a=(o,l,c,h,u,f)=>{let p=new be(Mo.moonSphere,Un[f]??=new ei({color:f}));p.position.set(o,l,c),p.scale.set(h,u,.021),e.add(p)};a(r*.172,1.59,.399,.079,.113,Q),a(r*.172,1.57,.407,.059,.082,1472393),a(r*.172-.016,1.626,.427,.025,.031,W),a(r*.172,1.695,.392,.086,.016,Q)}for(let r of[-1,1])k(e,r*.033,1.44,.387,.078,.021,.023,9845598).rotation.z=r*.3;delete n.tag.dataset.mood;return}let i=(r,a,o,l,c=Q,h=0,u=.402)=>{let f=k(e,r,a,u,o,l,.022,c,.009);f.rotation.z=h};for(let r of[-1,1]){let a=.176*r;if(t==="laugh"||t==="cry"){for(let o of[-1,1])i(a+o*.039,1.57,.104,.039,Q,-o*.73);t==="cry"?(i(a,1.445,.067,.161,4430554,0,.41),i(a-.012,1.47,.019,.098,10152703,0,.425)):i(r*.273,1.467,.105,.039,16095885)}else if(t==="sleep")for(let o of[-1,1])i(a+o*.041,1.549,.094,.034,Q,o*.29);else{let o=t==="wow";i(a,1.567,o?.111:.074,o?.134:.104),(o||t==="smirk")&&i(a-.012,1.59,.026,.028,W,0,.422),t==="smirk"&&i(a,1.66,.179,.046,Q,r*.41,.427),o&&i(a,1.68,.12,.027,Q,r*.14)}!n.hero&&n.styleIndex%5===1&&i(a,1.58,.25,.026,Q,0,.43)}if(t==="laugh")i(0,1.418,.277,.093),i(0,1.368,.195,.058),i(0,1.447,.23,.031,W,0,.423),i(0,1.37,.134,.037,15692412,0,.423);else if(t==="cry")i(0,1.407,.14,.104),i(0,1.365,.2,.052),i(0,1.37,.12,.043,15235193,0,.425);else if(t==="smirk")i(.012,1.4,.205,.041,Q,.12),i(.136,1.438,.12,.04,Q,.54);else if(t==="sleep"){i(0,1.403,.084,.062);for(let r=0;r<2;r++){let a=.31+r*.092,o=1.4+r*.127;for(let l of[-1,1])i(a,o+l*.036,.086,.021,5399460,0,.45);i(a,o,.097,.023,5399460,.78,.45)}}else t==="wow"?(i(0,1.405,.134,.14),i(0,1.405,.072,.078,9977424,0,.423)):i(0,1.4,.15,.038);let s={laugh:"\u{1F604}",cry:"\u{1F62D}",smirk:"\u{1F60F}",sleep:"\u{1F634}",wow:"\u{1F632}"}[t];s?n.tag.dataset.mood=s:delete n.tag.dataset.mood}function Wx(n){let o=(u,f,p,m,v,g,d,_)=>{let b=new be(Mo.moonSphere??=new yr(1,24,16),Un[_]??=new ei({color:_}));return b.position.set(f,p,m),b.scale.set(v,g,d),u.add(b),b};for(let u of n.children.slice(4))u.name!=="expression"&&(u.visible=!1);for(let u of[-1,1]){let f=n.children[u<0?0:2],p=n.children[u<0?1:3];f.children[0].visible=!1,f.children[1].visible=!1,o(f,0,-.17,0,.104,.25,.104,16771033);let m=xt(f,0,0,0);m.name="moonBoot",o(f,0,-.356,0,.115,.219,.118,12851784).name="moonShaft",o(f,0,-.174,0,.12,.03,.12,W).name="moonTrim",o(m,0,-.518,.046,.119,.086,.18,12851784),p.children.forEach(v=>v.visible=!1),o(p,0,-.16,0,.084,.23,.09,16771033),o(p,0,-.38,0,.09,.185,.089,16775925),o(p,0,-.288,0,.099,.035,.1,12851784).name="moonCuff",o(p,0,-.516,0,.085,.093,.089,W),o(p,0,-.036,0,.136,.117,.155,16775925)}o(n,0,.946,0,.303,.38,.219,16775925),o(n,0,1.27,0,.12,.18,.12,16771033),o(n,0,.788,0,.314,.069,.235,16775925);let l=xt(n,0,.76,0);l.name="moonSkirt";for(let u=0;u<16;u++){let f=xt(l,0,0,0);f.rotation.y=u*Math.PI/8,o(f,0,-.15,.315,.11,.235,.067,u%2?3299504:2111881).rotation.x=-.58,o(f,0,-.31,.421,.096,.026,.056,3299504)}let c=xt(n,0,0,0);c.name="moonBow";for(let u of[-1,1])o(c,u*.18,1.173,.147,.234,.065,.09,2111881).rotation.z=u*.46,o(c,u*.166,1.06,.224,.18,.126,.063,12851784).rotation.z=u*.31,o(c,u*.108,.939,.226,.058,.15,.037,12851784).rotation.z=u*.48,o(c,u*.232,.788,-.244,.248,.134,.093,12851784).rotation.z=u*.4;o(c,0,1.06,.286,.095,.095,.046,16763442),o(c,0,1.06,.328,.06,.06,.024,16463970);let h=xt(n,0,0,0);h.name="moonPony",o(h,0,1.762,-.063,.535,.546,.479,16763442),o(n,0,1.636,.04,.461,.457,.407,16771033);for(let u of[-1,1]){o(h,u*.426,2.167,-.067,.205,.205,.21,16763442),o(h,u*.45,2.183,.087,.147,.147,.073,16775925),o(h,u*.45,2.183,.122,.12,.12,.065,12851784),o(h,u*.425,2.23,.183,.036,.036,.016,W);let f=[[.46,2.15,-.18],[.59,1.89,-.29],[.65,1.26,-.32],[.831,.61,-.31],[.82,.32,-.21],[.684,.263,-.157],[.625,.368,-.143]];for(let p of[0,1]){let m=new Ps(f.map(([v,g,d])=>new U(v*u,g,d+p*.074)));h.add(new be(new lo(m,32,p?.022:.083,10,!1),Un[p?W:16763442]))}o(h,u*.418,1.774,.16,.1,.32,.132,16763442).rotation.z=u*.17,o(n,u*.45,1.366,.173,.043,.084,.044,16763442),o(h,u*.222,1.996,.28,.26,.142,.136,16763442).rotation.z=-u*.56,o(h,u*.11,2.021,.316,.084,.175,.109,16763442).rotation.z=u*.54,o(h,u*.15,1.817,.391,.167,.025,.022,16763442).rotation.z=u*.32,o(n,u*.284,1.483,.354,.063,.03,.022,16621985)}o(h,0,1.784,.425,.046,.059,.025,12851784)}var Bh=[["Reception",0,17],["Member Services",-14,0],["Coffee corner",-22,-16],["Meeting room",21,-15],["Lounge",-20,14],["Garden",21,14],["Event space",12,1],["Games",-3,-15],["Studio",24,0]],zh=[["bar",-23,-18],["table",-23,-11],["table",21,-14],["table",24,0],["sofa",-21,11],["sofa",-21,17],["low",-21,14],["bar",0,17],["sofa",21,13],["game",-4,-15],["low",11,2],...[-17,-10,-3].flatMap(n=>[-4,4].map(t=>["desk",n,t])),...[[-27,-18],[-17,-18],[5,-18],[14,-18],[27,-18],[-27,4],[-26,11],[-16,17],[16,16],[26,17],[25,10],[18,11],[27,-5],[8,18],[-7,18]].map(([n,t])=>["plant",n,t])],lt=(...n)=>k(ne,...n),jf=[],Bs=7830629,pe=8465213;me.far=220;me.position.set(0,91,120);me.lookAt(0,1,0);Object.assign(me,{left:-34,right:34,top:16,bottom:-18});me.updateProjectionMatrix();me.updateMatrixWorld();function rs(n,t,e){let i=new U(n,t,e).project(me);return[(i.x+1)*50,(1-i.y)*50]}function Nn(n,t,e,i){let[s,r]=rs(t,e,i);n.style.left=s+"%",n.style.top=r+"%"}function Yt(n,t,e,i){jf.push([n,t,e/2,i/2])}lt(0,-.5,4,68,1,56,qt);for(let n=0;n<48;n++)lt(0,0,n-23.5,60,.05,.995,[15058337,15322025,14860183][n%3],0);var Ga=+new Intl.DateTimeFormat("en-GB",{hour:"2-digit",timeZone:"Asia/Bangkok"}).format(new Date),za=Ga>=19||Ga<6;lt(0,2,-22,68,5,.5,5652531);for(let n=-32.5;n<34;n+=5){lt(n,2.45,-21.65,4.8,4.3,.15,za?3422538:Ga>16?15907988:12048860);for(let t=-3;t<4;t++){let e=.8+Math.abs(Math.sin(n*t+3))*1.7;lt(n+t*.67,.35+e/2,-21.52,.62,e,.1,za?1646647:8625052),za&&lt(n+t*.67,.96,-21.44,.23,.14,.03,16768645)}lt(n,2.4,-21.3,.09,4.35,.12,W)}for(let[n,t,e,i,s]of[[-21,14,13,10,11959653],[21,14,14,11,10396808],[21,-14,14,11,12036759],[11,2,10,9,13547677],[-4,-15,11,9,10989210],[0,17,12,6,12021090]])lt(n,.04,t,e,.06,i,s);for(let[n,t,e,i]of[[14,-15,.3,11],[23,-8,10,.3],[19,0,.3,7],[-16,-17,.3,7],[21,5,4,.3]]){Yt(n,t,e,i),lt(n,.4,t,e,.8,i,8675661),lt(n,.85,t,e+.15,.12,i+.15,W);for(let s=-4;s<=4;s+=2)lt(n+(e>i?s:0),1.15,t+(e<i?s:0),.65,.58,.6,Bs,.19)}for(let[n,t,e]of zh){if(n==="plant"){Po(ne,t,e),Yt(t,e,1.6,1);continue}if(n==="sofa"){Yt(t,e,7,1.5),lt(t,.45,e,7,.85,1.5,Bs,.18),lt(t,1,e-.65,7,1,.4,5398343,.18);for(let a of[-2.25,0,2.25])lt(t+a,.89,e,2.18,.2,1.1,11317913,.09);continue}let i={desk:4,bar:8,game:5,low:4,table:6}[n],s=n==="low"?.55:1.1,r=n==="desk"?1.5:2.4;if(Yt(t,e,i,r),lt(t,s/2,e,i-.4,s,r-.4,9856843),lt(t,s,e,i,.19,r,n==="game"?4354916:W,.1),n==="bar"){lt(t,.6,e+1.04,i-.6,.78,.09,pe);for(let a of[-2.5,2.5])lt(t+a,1.6,e,.85,1,.7,Q)}if(n==="desk")for(let a of[-1,1])lt(t+a,1.6,e-.3,1.1,.83,.15,Q),lt(t+a,1.6,e-.2,.94,.66,.05,7377561),lt(t+a,1.23,e+.35,.84,.06,.35,7624518);if(n==="game"&&lt(t,1.36,e,.08,.5,r,W),n==="table")for(let a of[-2,0,2])for(let o of[-1,1])lt(t+a,.44,e+o*1.9,1,.85,1,Bs,.13),Yt(t+a,e+o*1.9,1,1)}for(let[n,t,e]of Bh){let i=add(Zt,"span",n,"zone");Nn(i,t,.15,e+2.2)}for(let[n,t,e]of zh){if(n==="bar"){for(let i of[-1.1,-.55,0,.55,1.1])lt(t+i,1.36,e+.42,.33,.36,.33,i===0?pe:14996933,.08);for(let i of[-2.5,2.5])lt(t+i,1.78,e+.38,.65,.1,.08,13545340),lt(t+i,1.47,e+.38,.42,.23,.07,11451066)}if(n==="table"||n==="low"){let i=n==="low"?.55:1.1;lt(t,i+.32,e,.58,.54,.58,12547666,.12);for(let s of[-1,0,1])lt(t+s*.27,i+.71,e,.34,.53,.35,6846289,.13)}if(n==="sofa")for(let i of[-3,3])lt(t+i,1.15,e,.49,.54,1.42,5594951,.13),lt(t+i*.76,1.29,e-.2,.8,.75,.39,i>0?pe:W,.13).rotation.z=i*.08;if(n==="game"){for(let i of[-1,1])lt(t+i*1.7,1.24,e+.4,.58,.09,.47,i>0?pe:W,.04);lt(t+.87,1.29,e-.41,.21,.21,.21,W,.1)}}for(let n of[-27,-11,8,27])lt(n,3.22,-21,.13,2.9,.13,Q),lt(n,1.88,-21,.98,.58,.98,12422231,.14),lt(n,1.53,-21,.58,.19,.58,16768660);for(let n of[17,21,25])for(let t of[16,18])lt(n,.072,t,2.65,.01,1.15,14010285,0);function tl(n){n.updateWorldMatrix(!0,!0);let t=new Map,e=[];n.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrixWorld),t.has(i.material)||t.set(i.material,[]),t.get(i.material).push(s),e.push(i)}),e.forEach(i=>i.removeFromParent()),t.forEach((i,s)=>{n.add(new be(Bf(i),s)),i.forEach(r=>r.dispose())})}tl(ne);function Xx(){let n=document.createElement("canvas");n.width=2048,n.height=1536;let t=n.getContext("2d");t.fillStyle="#957153",t.fillRect(0,0,n.width,n.height);let e=99,i=()=>(e=e*16807%2147483647)/2147483647;t.translate(1024,768),t.rotate(Math.PI/4);function s(o,l,c){t.save(),t.translate(o,l),c&&t.rotate(Math.PI/2),t.fillStyle=["#cb9f76","#c89c73","#d1aa82","#cfa47c","#c19770","#d2a67d"][Math.floor(i()*6)],t.fillRect(0,0,95.4,23.4);for(let h=0;h<6;h++)t.fillStyle="rgba(98,61,31,.07)",t.fillRect(i()*35,i()*23,35+i()*26,.8);t.restore()}for(let o=-72;o<72;o++)for(let l=-20;l<=20;l++){let c=o*24+l*96,h=o*24-l*96;s(c,h,!1),s(c+120,h-72,!0)}let r=new oo(n);r.colorSpace=hn;let a=new be(new Is(68,56),new ei({map:r,roughness:.92}));a.rotation.x=-Math.PI/2,a.position.z=4,a.position.y=.03,ne.add(a)}Xx();function bo(n,t,e,i,s,r,a,o){let l=new be(new zn(i,s,r),new ti({color:a,transparent:!0,opacity:o,depthWrite:!1}));return l.position.set(n,t,e),ne.add(l),l}for(let n of[14,19]){let t=n===14?-15:0,e=n===14?11:7;bo(n,2,t,.11,2.52,e,13035496,.32),lt(n,3.24,t,.13,.13,e,Q);for(let i of[-.5,0,.5])lt(n,2,t+e*i,.12,2.52,.1,Q)}for(let n of[18,23,28])lt(n,1.9,-8,.11,2.25,.12,Q);lt(23,3,-8,10,.12,.1,Q);bo(23,2,-8,10,2,.12,13166055,.24);for(let n of[-27.6,-18,-12.8,14.8,27.5])for(let t of[10,17])if(!(Math.abs(n)<16&&t===10)){lt(n,.61,t,1.25,1.2,1.25,9132352,.23),Yt(n,t,1.45,1.45);for(let e=-3;e<=3;e++)lt(n+.25*e,1.9+.66*Math.cos(e*.6),t+.32*Math.sin(e),.48,1.8,.46,[4678980,6849624,3692088][(e+3)%3],.2).rotation.z=-e*.34}for(let n of[-11,9]){lt(n,1.45,-20,5.7,2.9,.7,5780774),Yt(n,-20,5.7,.7);for(let t=0;t<3;t++){lt(n,t*.87+.24,-19.55,5.7,.13,.68,qt);for(let e=0;e<16;e++)e%6!==0&&lt(n-2.4+e*.32,.62+t*.87,-19.5,.27,.56+.16*Math.sin(e+t),.4,[W,pe,Bs,9661772][(e+t)%4])}}for(let n of[8,14])lt(n,.52,5,1.8,.96,1.7,pe,.19),lt(n,1,4.38,1.8,1.45,.46,pe,.19),Yt(n,5,1.8,1.8);lt(0,1.35,14,7.7,2.65,.4,6702385);Yt(0,14,7.7,.4);for(let n=-18;n<=18;n++)lt(n*.2,1.35,14.23,.11,2.64,.09,9857868);lt(0,.69,17,8.2,1.3,2.42,14997695,.11);var qx=add(Zt,"span","ODD.","mark");Nn(qx,0,1.9,14.4);for(let n of[-1,1])lt(n*.38,1.33,17,.02,.05,2.32,12034188);for(let n=0;n<5;n++)lt(-25+n*.43,1.34,-18.5,.37,.25,.35,12416576,.12);lt(-23,1.35,11,1.16,.66,.81,13533501,.24);lt(-22.38,1.51,11,.69,.59,.59,15115105,.16);for(let n of[-1,1])lt(-22.38+n*.22,1.85,11,.17,.22,.2,14190916),lt(-22.38+n*.14,1.54,11.31,.12,.03,.02,Q);var Yx=()=>{let n=new Date(Date.now()+252e5);return n.getUTCHours()*60+n.getUTCMinutes()},Jf=[];for(let n=-27.5;n<30;n+=5){let t=bo(n,.087,-15.5,4.6,.008,11,16768938,.19);t.geometry.applyMatrix4(new ye().makeShear(0,0,0,0,.29,0)),Jf.push(t);for(let e of[-2,0,2])bo(n+e,.094,-15.5,.075,.008,11,5652012,.16).geometry.applyMatrix4(new ye().makeShear(0,0,0,0,.29,0))}function $f(){let n=Yx(),t=n<360||n>=1320?4:n<660?0:n<960?1:n<1110?2:3;Ha.color.set([16770238,16774367,16759425,16762249,12176127][t]),Ha.intensity=[1.87,1.95,2.1,1.33,1.03][t],Un[za?3422538:Ga>16?15907988:12048860].color.set([14735817,11655135,15904633,4341842,1647678][t]),Jf.forEach(e=>e.material.opacity=[.22,.15,.29,.025,0][t])}$f();setInterval($f,6e4);var Ir=xt(ne,-36,1.65,-21.05);for(let n=0;n<3;n++){let t=n*4.7;k(Ir,t,0,0,4.55,1,.4,W,.12),k(Ir,t,-.28,.22,4.48,.14,.06,pe);for(let e=-2;e<=2;e++)k(Ir,t+e*.81,.15,.23,.64,.41,.08,2504e3)}var pi=0,Zx=Array.from({length:4},()=>bo(-23,2,-18,.14,.18,.14,16777215,.55));function jx(n){pi+=n,Ir.position.x=-39+pi%42*3.8,Ir.visible=Ir.position.x<35,Zx.forEach((t,e)=>{let i=(pi*.55+e/4)%1;t.position.set(-23+.17*Math.sin(i*7),1.57+i*1.38,-17.6),t.material.opacity=.64*(1-i)})}var Kf=[-25.5,-19.5,-13.5].map(n=>({x:n,z:24.5,kind:"sleep"}));lt(-19.5,.05,24.5,19,.07,7.7,10201491);for(let{x:n,z:t}of Kf)lt(n,.48,t,3.4,.8,5,7820096,.16),lt(n,.98,t,3.28,.43,4.9,16642520,.18),lt(n,1.15,t-2.4,3.5,1.9,.35,6965561,.1),lt(n,1.27,t-1.5,2.55,.32,1.05,W,.15),lt(n,1.24,t+.8,3.42,.25,3,6522493,.12),lt(n,1.39,t+1.8,3.43,.09,.25,W),Yt(n,t,3.4,5);lt(19,.05,24.5,19,.07,8.4,pe);for(let n=-3;n<=3;n++)for(let t=0;t<3;t++)lt(19+n*1.85,.1,22+t*2,1.8,.04,1.95,[11826536,9656160,14001011][(n+t+3)%3]);for(let n of[11,27]){lt(n,1.29,22,1.7,2.48,1.2,Q,.14),Yt(n,22,1.7,1.2);for(let t of[.78,1.85])lt(n,t,22.63,1,.9,.14,12953461,.4),lt(n,t,22.73,.56,.54,.13,Q,.22)}for(let n of[-30,30])for(let t of[-16,-6,16,25])Po(ne,n,t),Yt(n,t,1.6,1.5);for(let n of[-5,5])lt(n,.56,25,7,1.08,1.85,qt),lt(n,1.14,25,7.2,.16,2,W),Yt(n,25,7.2,2);var Qf=[["Nap room",-19.5,24.5],["Music lounge",19,24.5]];for(let[n,t,e]of Qf)Nn(add(Zt,"span",n,"zone"),t,.15,28.2);Bh.push(...Qf);var He=null,_n=null,Wa=n=>Math.round(n/68),Mn=xt(ne,0,0,0),L=(...n)=>k(Mn,...n),dt=14918461,oe=12142661,ai=3573386,kh=9940601,Jx=5023929,Fr=[...Zt.querySelectorAll(".zone,.mark")].map(n=>({node:n,x:parseFloat(n.style.left)*.68-34,y:1+(16-parseFloat(n.style.top)*.34)/.8,z:0})),Lo=[],_i=[],Ue=Math.PI*2;function Vt(n,t,e,i=.3,s){let r=add(Zt,s?"button":"span",n,s?"gate":"zone");s&&(r.onclick=s),Fr.push({node:r,x:t,z:e,y:i,zone:Wa(t)})}function Qe(n,t,e,i,s){let r=e.clone().sub(t);k(n,...t.clone().lerp(e,.5).toArray(),i,r.length(),i,s,0).quaternion.setFromUnitVectors(new U(0,1,0),r.normalize())}function Be(n,t,e=3){L(n,e*.45,t,.57,e,.57,8409142),L(n,e,t,2.55,2.2,2.48,5339221,.4),L(n-.28,e+1,t,1.87,1.7,1.8,7575127,.3),Yt(n,t,1.8,1.8)}function $x(n,t,e,i){L(n,.075,t,e+.8,.18,i+.8,W),L(n,.18,t,e,.13,i,Jx),Yt(n,t,e,i)}function Hs(n,t,e,i,s=.55){Lo.push({kind:n,g:t,x:e,z:i,h:s})}for(let n of[-1,1]){let t=n*68;L(t,-.5,3,68,1,56,n<0?11452039:kh),L(t,.03,0,68,.09,5.4,15521453),L(t,.03,3,5.6,.1,54,15521453);for(let e=-31;e<33;e+=3)L(t+e,.09,0,2.85,.04,4.25,16113594);for(let e of n>0?[-20,-13,-7]:[-20,-13,-7,7,14,22])Be(t+n*29,e,2.8+Math.cos(e));for(let e of n>0?[-16,-10]:[-16,-10,10,18,24])Be(t-n*29,e);for(let e of[-24,-10,10,24])L(t+e,1.6,-2.8,.16,3.2,.16,Q),L(t+e,3.35,-2.8,.67,.86,.67,16768907,.17),L(t+e,3.86,-2.8,.89,.17,.89,Q)}Vt("\u2190 Fun Park",-30,1,4.8,()=>Je(-1));Vt("Zoo \u2192",30,1,4.8,()=>Je(1));Vt("Office \u2192",-38,1,4.8,()=>Je(0));Vt("\u2190 Office",38,1,4.8,()=>Je(0));var Ht=(...n)=>new U(...n),Di=xt(ne,-84,12,-5);for(let n of[-1,1])Qe(Mn,Ht(-84+n*6,0,-7),Ht(-84,12,-6),.56,ai),Qe(Di,Ht(0,0,-.6),Ht(n*5,-9,-.6),.24,dt),k(Di,n*5.85,-8.85,0,2.4,1.67,2.8,pe).rotation.z=n*.56,k(Di,n*6.7,-7.25,0,.18,2.2,.19,qt),k(Di,n*6.7+.67,-6.5,0,1.38,.83,.11,oe);k(Di,0,-9.64,0,11,1.42,3,8864563);k(Di,0,-9.24,1.51,11,.22,.12,dt);for(let n=-2;n<=2;n++)k(Di,n*2,-9.77,1.55,.64,.64,.12,Q,.22),Hs("ship",xt(Di,n*2,-8.91,.7),-84+n*2,1.5,.1);_i.push(n=>Di.rotation.z=.89*Math.sin(n*.89));Yt(-84,-6,23,7);Vt("Pirate Ship",-84,2);for(let n of[-95,-90,-85,-80,-75,-70])Be(n,-17,2.2);var Xa=n=>Ht(-52+11*Math.cos(n),1.55+(1-Math.sin(n))*(2.1+1.4*Math.cos(n*3)),-8+6*Math.sin(n));for(let n=0;n<100;n++){let t=Xa(n*Ue/100),e=Xa((n+1)*Ue/100);Qe(Mn,t,e,.45,oe),n%5===0&&(Qe(Mn,Ht(t.x,0,t.z),t,.32,ai),Yt(t.x,t.z,.65,.65))}Yt(-52,-8,22,11);L(-52,.04,-8,22,.08,11,8231527);for(let n=0;n<4;n++){let t=xt(ne,0,0,0);k(t,0,.65,0,1.82,.96,1.88,n%2?dt:oe),k(t,0,1.12,-.63,1.82,.67,.34,W),_i.push(e=>{let i=1.6+e*.48-n*.265,s=Xa(i);t.position.copy(s),t.lookAt(Xa(i+.03))}),(n%2===0||n===3)&&Hs("coaster",t,-51+n*2,1.5,1.27)}Vt("Roller coaster",-51,2);for(let n of[-58,-52,-46])Be(n,-9,2),Be(n+1.5,-6,1.6);for(let n=0;n<12;n++){let t=-28+n*5;for(let e of[-68,68]){L(t+e,.42,-21,4.97,.84,1,6916181);for(let i=-1;i<2;i++)L(t+e+i,.97,-21,.42,.42,.45,[W,oe,dt][(n+i+3)%3])}}L(-83,.01,16,23,.16,19,14267273);$x(-83,16,18,13);for(let n of[-88,-83,-78])L(n,.27,16,.11,.04,12,15918778);for(let n=0;n<3;n++){let t=xt(ne,0,0,0);for(let e of[-1,1])k(t,e*.91,0,0,.53,.05,.12,13102830);_i.push(e=>t.position.set(-89+n*6,.32,16+4.8*Math.sin(e*.54+n))),Hs("pool",t,-90+n*6,7.5,.08)}for(let n of[-92,-85,-78])L(n,1.62,25,.19,3.2,.19,W),L(n,3.19,25,4,.45,3.6,oe),L(n,3.56,25,2.6,.37,2.2,W),L(n,3.9,25,1.35,.34,1.2,oe),L(n+2,.36,25,1.7,.45,3.6,W),L(n+2,.9,23.61,1.7,.32,1.75,ai).rotation.x=.74,L(n+2,.63,25.5,1.55,.12,2.3,ai),Yt(n+1,25,3,3);Vt("Swimming Pool",-84,23);L(-53,.17,15,20,.34,14,7572625);Yt(-53,15,20,14);for(let n=0;n<10;n++)for(let t of[-1,1])L(-62+n*2,.51,15+t*7,1.98,.68,.65,n%2?oe:W);for(let n=0;n<5;n++){let t=xt(ne,0,0,0),e=[oe,ai,dt,pe,Ke][n];k(t,0,.24,0,3.48,.53,2.64,Q,.24),k(t,0,.66,0,3.12,.69,2.38,e,.28),k(t,0,1,-.8,1.73,.87,.38,W),k(t,0,1.16,.75,1,.18,.39,Q),_i.push(i=>{let s=i*.48+n*Ue/5;t.position.set(-53+7*Math.cos(s),.37,15+4*Math.sin(s)+.45*Math.cos(s*4)),t.rotation.y=.48*Math.sin(s)}),Hs("cars",t,-60+n*3,6,1)}Vt("Bumper Cars",-53,23);for(let n of[-65,-40,-62,-45])Be(n,24);for(let n of[46,56,68,78,90]){Be(n,-19,3.4),Be(n+1.5,-16,2.4);for(let t of[-3,6])if(!(n===68&&t===6)){L(n,.71,t,5,1.2,1.14,9526072),L(n,1.45,t-.61,5,.92,.25,8474935),Yt(n,t,5,1.2);for(let e of[-1.4,1.4])Lo.push({kind:"bench",x:n+e,z:t+2,bench:[n+e,t+.35]})}}for(let[n,t,e,i,s]of[[52,-11,18,11,12241032],[78,-11,17,10,13155718],[54,17,19,12,8693095],[84,17,21,12,7384496]]){Yt(n,t,e,i);for(let r=-i/2;r<=i/2;r++){let a=e*Math.sqrt(1-(r/(i*.58))**2);L(n,.09,t+r,a,.17,1.1,s,0);for(let o of[-1,1])L(n+o*a/2,.27,t+r,1,.5+.24*Math.cos(r),1.2,r%3?7636823:11314315,.18)}for(let r of[-1,1])Be(n+r*e*.42,t-4,3),Po(Mn,n+r*4,t+5)}for(let n=0;n<28;n++){let t=40+n*2;L(t,.065,8.8+.73*Math.sin(n*.5),2.3,.09,2.5,15125660),L(t,.065,25+.8*Math.sin(n*.5),2.3,.09,2.6,15125660)}for(let n of[43,63,74,96])for(let t of[11,23])Be(n,t,2.35);for(let n=0;n<9;n++)L(84,.28,13+n,3,.32,.94,qt);for(let n of[82.5,85.5])L(n,1,17,.16,.15,9,W);function Vh(n,t,e,i){Yt(n,t,5,3),L(n,.62,t,5,1.25,2.8,qt);for(let s of[-2,2])L(n+s,2,t,.18,3,.18,W);for(let s=-3;s<=3;s++)L(n+s*.82,3.42,t,.83,.4,3.55,s%2?i:W).rotation.x=.18;for(let s=-2;s<=2;s++)L(n+s*.66,1.6,t,.52,.69,.48,s%2?dt:W);Vt(e,n,t+1.6)}Vh(54,14,"Pet caf\xE9",ai);Vh(-62,26,"Popcorn",oe);Vh(-42,20,"Gelato",ai);L(-51,.32,-.7,10,.62,1.65,qt);for(let n of[-1,1])L(-92+n*.74,.68,10,.11,1.3,.14,W);for(let n=0;n<16;n++)L(-91+n%5*3.8,.27,11+n*7%11,1.13,.04,.13,10410976);function qn(n,t,e,i,s){let r=xt(ne,n,0,t),a=e==="giraffe",o=e==="cat",l=e==="dog",c=e==="elephant",h=a?3.5:c?2.6:1.35;r.scale.setScalar(s);let u=(..._)=>k(r,..._),f=[],p=e==="zebra",m=e==="rabbit";if(p)for(let _=-2;_<=2;_++)for(let b of[-1,1])u(_*.54,h,b*.78,.2,1.5,.06,Q).rotation.z=_*.1;u(0,h,0,2.9,1.62,1.54,i,.22);for(let _ of[-1,1])for(let b of[-1,1]){let M=xt(r,_*.97,h,b*.48);f.push([M,_*b]),k(M,0,-h/2,0,c?.78:.42,h,c?.72:.42,i)}let v=a?h+4:h+1;if(a){u(1.04,h+2,0,.91,4,.93,i);for(let _=0;_<5;_++)u(1.04,h+.75*_,.48,.48,.39,.07,9520423);for(let _ of[-1,0,1])u(_*.78,h,.8,.52,.68,.08,9851682)}u(1.32,v,0,1.73,1.54,1.68,i,.16),u(2.1,v-.32,.14,.8,.68,1.19,c?i:W);for(let _ of[-1,1])u(1.69,v+.16,_*.851,.21,.24,.07,Q),u(1.02,v+(m?1.4:o?.99:l?.06:c?0:.89),_*.72,c?1.2:.55,c?1.65:m?1.9:l?1.36:.65,.46,l?5453867:i),a&&u(1.4,v+1,_*.4,.16,.65,.17,8799526);let g;c?g=u(2.4,v-1.12,0,.49,2.33,.65,i,.14):u(2.54,v-.18,0,.16,.23,.34,Q);let d=u(-1.69,h+.45,0,.32,1.72,.33,i);d.rotation.z=.65,_i.push(_=>{let b=_*.21+n,M=Math.cos(b),P=Math.abs(M);if(r.position.x=n+Math.sin(b)*1.68,r.position.z=t+.7*Math.cos(b),r.position.y=.18+P*Math.abs(Math.sin(_*3))*(m?.22:.035),r.rotation.y=-Math.atan2(-.7*Math.sin(b),1.68*M),l){let E=_*.027,C=Math.cos(E);r.position.set(96*Math.sin(E),.14,1.07*Math.sin(6*E)),r.position.y=as(r.position.x,r.position.z)+.06,r.rotation.y=C>0?0:Math.PI,P=Math.abs(C)}d.rotation.x=.62*Math.sin(_*3+n),g&&(g.rotation.z=.22*Math.sin(_*1.7));for(let[E,C]of f)E.rotation.z=C*P*.29*Math.sin(_*3+n)})}qn(49,-10,"giraffe",14984774,.65);qn(55,-10,"giraffe",16039012,.48);qn(76,-11,"elephant",8885395,.74);qn(82,-9,"zebra",W,.57);qn(0,0,"dog",12287046,.155);qn(55,19,"cat",15575632,.15);qn(59,17,"rabbit",W,.108);for(let n=0;n<7;n++){let t=xt(ne,0,.18,0),e=n<3,i=e?15044227:W,s=e?1.4:.41;if(k(t,0,s*.46,0,.78,.4,.47,i),k(t,.28,s*.71,0,.14,s*.6,.16,i),k(t,.29,s,0,.34,.31,.34,i),k(t,.54,s,0,.25,.12,.21,e?Q:dt),e)for(let r of[-1,1])k(t,r*.14,.29,0,.05,.58,.05,oe);_i.push(r=>{t.position.x=(e?79:89)+1.6*Math.sin(r*.35+n),t.position.z=14+n%4*2+Math.cos(r*.35+n),t.rotation.y=r*.35+n})}qn(57,-13,"zebra",W,.41);qn(78,-8,"elephant",10398381,.39);qn(51,20,"rabbit",13152412,.14);qn(58,20,"cat",6840664,.16);qn(51,-8,"giraffe",16039522,.36);Vt("Giraffes",52,-5);Vt("Savanna",78,-5);Vt("Flamingo pond",84,23);function Kx(n){return 2.12*Math.sin((n-41)*.116)+.64*Math.sin((n-51)*.218)}function os(n){return 45+Kx(n)}function Bi(n){return os(n)-6.2}for(let n=0;n<544;n++){let t=-101.75+n*.5,e=os(t);L(t,.095,e,.51,.16,12.5,4751237),L(t,.187,e-.45,.52,.025,8.5,4224638),L(t,.21,e-6.34,.52,.44,.46,12424808),L(t,.095,e-7.65,.52,.17,2.28,14928545),L(t,.14,e+6.23,.52,.32,.4,14992792);for(let i of[-4.8,4.85])L(t,.206,e+i,.51,.02,.14,6789018);if(n%3===0){let i=n*7.21%10-5;L(t,.221,e+i,1.15,.025,.1,9615795).rotation.y=-.16*Math.cos(t*.116)}}for(let n=-101;n<130;n+=1.5)Math.abs(n-13.5)>3.2&&Yt(n,Bi(n)+9,1.55,18);for(let n of[-76,-34,0,35,73,116]){let t=Bi(n);L(n,.18,(t+29)/2,2.4,.12,t-29,14599067),L(n,.37,t+1,4.3,.49,3.36,qt);for(let e of[-1.75,1.75])L(n+e,.93,t+2.35,.33,1.47,.33,Q),L(n+e,1.69,t+2.35,.38,.19,.38,W)}for(let n of[-94,-63,-43,-18,-6,6,22,44,63,86,97]){let t=Bi(n)-.48;L(n,1.55,t,.16,3,.16,Q),L(n,3.07,t,.64,.79,.64,16766871,.16),L(n,3.53,t,.9,.19,.9,Q),Yt(n,t,.2,.2)}for(let n=0;n<5;n++){let t=xt(ne,0,0,0);k(t,0,.51,0,7.4,.72,1.92,9519404),k(t,0,.9,0,7.55,.14,1.97,dt);for(let e of[-1,1])k(t,e*4,.89,0,1.44,.45,1.6,qt).rotation.z=.41*e,k(t,e*2.4,1.84,-.66,.12,2,.12,W);k(t,0,2.99,-.68,5.75,.2,1.45,n?oe:ai);for(let e of[-1,1])k(t,-5.3,.11,e*1.24,3,.06,.13,12900812).rotation.y=e*.24;_i.push(e=>{let i=e*.076+1.15+n*Math.PI,s=n===4?116+11*Math.sin(i):(n-1.5)*48+20*Math.sin(i),r=os(s)+2.38*Math.cos(i);t.position.set(s,.17+.08*Math.cos(e*2),r),t.rotation.y=-Math.atan2((os(s+.1)-os(s-.1))*5*20*Math.cos(i)-2.38*Math.sin(i),20*Math.cos(i))});for(let e of[-1,1])Hs("boat",xt(t,e*1.26,1,.52),[-76,-34,0,73,116][n]+e*1.5,Bi([-76,-34,0,73,116][n])-1.7,.21)}Vt("Chao Phraya",0,39);Vt("\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32",-10,46,.6);function Qx(n,t,e){let i=e?19:19.35;if(L(n,.56,t,6.5,1.12,4.4,14010805),Yt(n,t,6.5,4.4),e){L(n,9.6,t,3.28,18.4,3.2,4217961);for(let s=0;s<26;s++){let r=1+s*.68;for(let a=0;a<4;a++)for(let o=0;o<8;o++){let l=(o+8*a-s*1.56+64)%32,c=l<5+s%3||l>30,h=a*Math.PI/2,u=(o-3.5)*.56,f=c?1.64:2.18,p=c?s%3===0?11716813:4810617:[8232102,7573656,9547187,10598332][(o+Math.floor(s/6))%4],m=L(n+u*Math.cos(h)+f*Math.sin(h),r,t+f*Math.cos(h)-u*Math.sin(h),.548,.65,.38,p,0);m.rotation.y=h,c&&s%2===0&&L(m.position.x,r-.29,m.position.z,.69,.08,.68,W,0)}}L(n,18.68,t,4.52,.46,4.49,13226956),L(n-.78,19.35,t-.44,2.79,.93,2.92,7441302)}}Qx(19,71,!0);Vt("King Power Mahanakhon",19,74,1.5);L(0,-.6,51,204,1.18,48,9611126);L(0,.02,32,204,.06,4,14863007);for(let n=-99;n<100;n+=5)Math.abs(n%17)>4&&Math.abs(n-13.5)>4&&Be(n,57+Math.sin(n)*2,2+Math.cos(n)),Math.abs(n%12)>4&&Math.abs(Math.abs(n)-34)>5&&Be(n,29,2);for(let n of[-90,-74,-55,-36,36,56,75,91])for(let t=-2;t<=2;t++){let e=3+Math.abs(Math.sin(n+t))*6,i=n+t*3.2;L(i,e/2,68,3,e,5,t%2?10713697:13416084);for(let s=1;s<e;s++)L(i,s,70.55,2.44,.44,.12,s%3?5335664:14728580)}for(let n=0;n<6;n++)L(-14+n*.28,1+n*1.22,65,20-n*1.4,1.22,8,5536130),L(-14+n*.28,1.57+n*1.22,65,21-n*1.4,.24,8.6,W);Vt("ICONSIAM",-14,71);for(let n of[-35,-33]){Qe(Mn,Ht(n,.2,34),Ht(n,.2,56),.75,qt),Qe(Mn,Ht(n,0,54),Ht(-34,15,54),.47,W);for(let t=0;t<8;t++)Qe(Mn,Ht(-34,15-t*.5,54),Ht(n,.55,35+2*t),.092,dt)}Vt("Rama VIII Bridge",-34,56);function Rh(n,t,e){let i=0;for(let s=0;s<17;s++){let r=(s<4?6.2-s*.48:4.6*Math.pow((17-s)/13,.8))*e,a=(s<4?.67:.84)*e,o=L(n,i+a/2,t,r,a,r,s%4===1?14722390:16773327);if(o.rotation.y=Math.PI/4,L(n,i+a,t,r*.84,.16*e,r*.84,s%3?16044954:9855554),s<12)for(let l of[-1,1])L(n+l*r*.28,i+a*.5,t+r*.42,.26*e,.44*e,.29*e,s%2?4691854:10765362);i+=a}L(n,i+1.25*e,t,.21*e,3*e,.21*e,dt)}L(0,.28,68,22,.66,9,W);Rh(0,67,1.12);for(let n of[-1,1])Rh(n*5.7,68,.6),Rh(n*9,68,.38);Vt("Wat Arun \xB7 \u0E27\u0E31\u0E14\u0E2D\u0E23\u0E38\u0E13",0,73,1.8);L(136,-.55,25,68,1.1,100,11241584);L(136,.025,0,68,.06,7.6,4408909);for(let n=-3;n<=3;n++)L(136,.085,n,3.8,.05,.52,W);for(let n=103;n<170;n+=2){for(let t of[-1,1])L(n,.11,t*3.84,2,.21,.35,n%4===1?oe:W),L(n,.074,t*4.48,1.92,.09,.8,14404014);n%4===1&&L(n,.07,0,2,.04,.12,16761684)}function el(n,t,e){L(n,t,e,.78,1,.77,15021856,.24);for(let i of[-1,1])L(n,t+i*.5,e,.43,.13,.4,dt);L(n,t-.76,e,.11,.45,.11,dt)}function Sn(n,t,e,i,s,r,a,o,l){let c=document.createElement("canvas");c.width=Math.ceil(s*70),c.height=Math.ceil(r*70);let h=c.getContext("2d"),u=c.width,f=c.height;h.fillStyle=o,h.fillRect(0,0,u,f),h.strokeStyle=l,h.lineWidth=4,h.strokeRect(6,6,u-12,f-12),h.textAlign="center",h.textBaseline="middle",h.fillStyle=h.shadowColor=l,h.shadowBlur=5,a.forEach((v,g)=>{h.font="bold "+Math.min(f/a.length*.77,u*.75)+'px "Leelawadee UI","Microsoft JhengHei",sans-serif',h.fillText(v,u/2,f*(g+.54)/a.length,u*.92)});let p=new oo(c);p.colorSpace=hn;let m=new be(new Is(s,r),new ti({map:p,side:Rn}));return m.position.set(t,e,i),m.rotation.x=-.38,n.add(m),m}var t_=[["\u0E19\u0E49\u0E33\u0E0A\u0E32","\u8336\u838A","\u8336\u8449\u884C","#096353","#faffbb"],["\u0E2B\u0E49\u0E32\u0E07\u0E17\u0E2D\u0E07","\u91D1\u884C","\u91D1\u9280\u6A13","#a41217","#ffe269"],["\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32","\u85E5\u623F","\u4E2D\u85E5\u884C","#15504f","#83ffe4"],["Wacoal","\u83EF\u6B4C\u723E\u5167\u8863\u5C08\u8CE3\u5E97","\u83EF\u6B4C\u723E","#9b254e","#fff1ee"],["\u0E15\u0E34\u0E48\u0E21\u0E0B\u0E33","\u9EDE\u5FC3","\u5927\u9152\u6A13","#b62316","#ffebb0"],["\u0E01\u0E4B\u0E27\u0E22\u0E08\u0E31\u0E4A\u0E1A","\u7CBF\u6C41","\u8001\u5B57\u865F","#163661","#ffe698"],["\u0E01\u0E32\u0E41\u0E1F","\u5496\u5561","\u5496\u5561\u5E97","#7b1717","#ffe994"]];for(let[n,[t,e,i,s,r]]of t_.entries()){let a=109+n*9,o=[10,14,11,12,14,10,13][n],l=[10373181,2517344,12024903,10768488][n%4];L(a,o/2,-17,8.94,o,8,[14600101,13142889,9809827,15191480][n%4]),Yt(a,-16,9,10);for(let u=6.4;u<o-.6;u+=3.25){for(let f of[-2.7,0,2.7])if(L(a+f,u,-12.91,2.18,2.4,.22,4470838),L(a+f,u,-12.75,1.9,2,.1,n+f>3?16763508:4677736),L(a+f,u,-12.61,.11,2.2,.15,W),f&&n%2===0)for(let p of[-1,1])L(a+f+p*.95,u,-12.57,.43,2.22,.22,l);L(a,u-1.19,-12.48,9,.22,1.5,W);for(let f=-4;f<=4;f++)L(a+f,u-.7,-11.8,.08,.96,.1,Q);L(a,u-.24,-11.8,8.6,.09,.1,Q)}L(a,o,-17,9.05,.38,8.6,W);for(let u of[-3,-1,1,3]){L(a+u,2,-12.85,1.91,3.9,.43,u===1?Q:16757585),L(a+u,3.76,-11.4,2.04,.25,2.7,u===1||u===-3?l:W).rotation.x=.26;for(let f=0;f<3;f++)L(a+u,.65+f*.62,-12.52,1.89,.12,.3,qt)}for(let u of[-4,4])L(a+u,2,-10.32,.36,4,.41,W);Sn(ne,a,4.88,-10.2,8.45,1.93,[t+"  "+e],s,r);let c=a-3.16,h=8.8+n%3*.66;L(c,h,-10.56,1.65,6,.42,l),Sn(ne,c,h,-9.26,1.7,6,[...i],s,r);for(let u of[-3,3])el(a+u,3,-9.7)}for(let n of[106,125,147,167])if(L(n,3.4,-6,.23,6.8,.25,Q),L(n,6.75,-5,.22,.17,2.3,Q),L(n,6.65,-4,.78,.2,.69,16767628),n<167)for(let t of[0,.3,.51])for(let e=0;e<8;e++){let i=s=>Ht(n+s*(n===125?22:20),6+t-.75*Math.sin(s*Math.PI),-6);Qe(Mn,i(e/8),i((e+1)/8),.055,Q)}for(let[n,t]of[113,129,145,161].entries()){let e=-6.5;Yt(t,e,3.8,1.6),L(t,.84,e,3.8,1.23,1.52,11054250);for(let i of[-1,1])L(t+i*1.37,.42,e+.73,.83,.83,.24,Q,.32),L(t+i*1.37,.42,e+.88,.46,.46,.08,W,.17),L(t+i*1.74,2,e,.09,2.8,.09,Q);L(t,3.26,e,4.23,.2,2,n%2?1476480:11612707),L(t,3.1,e+.85,3.25,.13,.12,16772521);for(let i=-2;i<=2;i++)L(t+i*.61,1.61,e,.53,.36,.74,W,.12),L(t+i*.61,1.84,e,.42,.18,.5,i%2?dt:oe,.08);Sn(ne,t,1.02,e+.82,3.52,.9,[["\u0E02\u0E49\u0E32\u0E27\u0E21\u0E31\u0E19\u0E44\u0E01\u0E48","\u0E2B\u0E21\u0E39\u0E1B\u0E34\u0E49\u0E07","\u0E1C\u0E31\u0E14\u0E44\u0E17\u0E22","\u0E1A\u0E31\u0E27\u0E25\u0E2D\u0E22"][n]],"#8d1e20","#fff5b5")}for(let n of[115,157])for(let t of[12,19]){L(n,1,t,3,.25,2,12698555),L(n,.5,t,.22,1,.22,Q);for(let e of[-1,1])L(n+e*2,.44,t,.88,.84,.85,12922920),L(n+e*.7,1.23,t,.65,.24,.62,W,.1);Yt(n,t,4.8,2)}for(let n of[108,122,150,164]){Be(n,21,3),Be(n,8,2);for(let t of[-1,1])L(n+t*3.4,2,14,.25,4,.25,qt);for(let t=-3;t<=3;t++)L(n+t,4,14,1,.4,4,t%2?W:oe);L(n,.7,15,7,1.4,2,qt),Yt(n,14,7,4);for(let t=-3;t<=3;t++)L(n+t*.8,1.64,15,.67,.56,.71,[oe,dt,kh][t+3>>1]||W,.2)}for(let n of[129,143])L(n,4,18,.94,8,1,oe),L(n,.6,18,1.8,1.2,1.8,W),Yt(n,18,1.5,1.5);for(let n=0;n<3;n++){L(136,6+n*1.2,18,19-n*3,.51,4-n*.7,2253916),L(136,5.7+n*1.2,18,19-n*3,.18,4-n*.7,dt);for(let t of[-1,1])L(136+t*(9-n*1.5),6.42+n*1.2,18,2,.55,4-n*.7,2253916).rotation.z=.44*t}Sn(ne,136,5.15,20,10,2,["\u0E40\u0E22\u0E32\u0E27\u0E23\u0E32\u0E0A  \u2022  \u8000\u83EF\u529B\u8DEF"],"#942320","#ffdb83");for(let n=108;n<=164;n+=4)Qe(Mn,Ht(n,5.7+Math.cos(n*.21),24),Ht(n+4,5.7+Math.cos((n+4)*.21),24),.065,Q);for(let n=108;n<=164;n+=4)el(n,5+Math.cos(n*.21),24);var wr=new Map;function e_(n,t){let e=n+":"+t;if(wr.has(e))return wr.get(e);let i=(Math.imul(n,2654435761)^Math.imul(t+1,2246822519))>>>0;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i>.5*4294967296}let r=s(),a=s(),o=s()?-335:-283,l=[[150,1.65],[136,1.65],...r?[[68,0],[68,31.5]]:[[136,31.5]],[0,31.5],[-68,31.5],...a?[[-68,0],[-135.75,0],[-135.75,31.5]]:[],[-138,31.5],[-149,25.5],[-170,25.5],[-184,26.9],[o,26.9],[o-2.2,25.4],[o,23.75],[-184,23.75],[-170,25.5],[-149,25.5],[-138,31.5],...a?[]:[[-135.75,31.5],[-135.75,0],[-68,0],[-68,31.5]],[0,31.5],...r?[[136,31.5]]:[[68,31.5],[68,0],[127,0]],[136,-1.65],[162,-1.65],[164,0],[162,1.65],[150,1.65]],c=new Ca,h=f=>Ht(f[0],0,f[1]),u=h(l[0]);for(let f=1;f<l.length-1;f++){let p=h(l[f-1]),m=h(l[f]),v=h(l[f+1]),g=Math.min(3.1,m.distanceTo(p)*.42,m.distanceTo(v)*.42),d=m.clone().lerp(p,g/m.distanceTo(p)),_=m.clone().lerp(v,g/m.distanceTo(v));c.add(new xr(u,d)),c.add(new _r(d,m,_)),u=_}return c.add(new xr(u,h(l.at(-1)))),c.getLength(),wr.size>8&&wr.delete(wr.keys().next().value),wr.set(e,c),c}function td(n,t,e){let i=t/174+e/3,s=Math.floor(i),r=i-s,a=e_(s,e),o=a.getPoint(r),l=a.getPoint(Math.min(.99999999,r+42e-5)),c=Math.atan2(o.z-l.z,l.x-o.x),h=Math.cos(c)*2,u=-Math.sin(c)*2;o.x>-135&&o.x<99&&o.z>30&&(o.z+=1.24*Math.cos(c)*Math.min(1,(o.x+135)/6,(99-o.x)/6,(o.z-30)/1.5));let f=as(o.x+h,o.z+u),p=as(o.x-h,o.z-u);n.position.set(o.x,Math.max(as(o.x,o.z),(f+p)*.5)+.055,o.z),n.rotation.set(0,c,Math.atan2(f-p,4),"YXZ")}var Oa=14477284,n_=1333165;for(let n=0;n<3;n++){let a=function(o,l,c,h,u,f){let p=new be(new ns(h,h,u,16),Un[f]??=new ei({color:f}));return p.rotation.x=Math.PI/2,p.position.set(o,l,c),t.add(p),p},t=xt(ne,0,0,0),e=xt(t,0,0,0),i=[n_,1472088,12398904][n],s=(...o)=>k(t,...o),r=(o,l,c=.09,h=Oa)=>Qe(t,Ht(...o),Ht(...l),c,h);for(let[o,l]of[[-1.65,-1.07],[-1.65,1.07],[2.47,0]]){a(o,.58,l,.59,.45,1645607),a(o,.58,l+.24,.35,.04,Oa),a(o,.58,l+.27,.19,.06,i);for(let c=0;c<7;c++){let h=.1+c*.48;s(o+.68*Math.cos(h),.58+.68*Math.sin(h),l,.36,.1,.62,i).rotation.z=h-Math.PI/2}}s(-.53,.67,0,4.19,.2,2.36,Oa),s(-1.56,1.11,0,2.24,.76,2.55,i,.15);for(let o of[-1,1]){for(let l=0;l<3;l++)s(-1.57,1.16+.13*l,o*1.29,2.1,.104,.07,[oe,W,dt][l]);r([-2.6,.75,o*1.22],[-2.6,3.55,o*1.18]),r([1.96,1.65,o*.85],[1.38,3.5,o*1.12],.13),r([-2.58,1.67,o*1.22],[-.52,1.67,o*1.22]),r([-.52,1.67,o*1.22],[-.52,.7,o*1.22]),s(-2.62,1.19,o*1.06,.2,.38,.25,16728869)}s(-2.39,1.89,0,.42,1.17,2.28,12464429,.16),s(-1.64,1.48,0,1.6,.24,2.22,16039223),s(.48,1.12,0,1.01,.91,1.1,Q),s(.48,1.64,0,1.18,.21,1.23,11417904),s(1.77,1.58,0,.97,1.24,1.86,i,.22).rotation.z=.26,s(2.24,1.78,0,.26,.31,1.78,dt);for(let o of[-1,1])s(2.34,1.75,o*.67,.23,.34,.38,16774591,.11);a(2.02,1.77,.97,.25,.08,16772500),r([2.47,.55,.25],[1.58,2.28,.25],.13),r([1.62,2.22,-.74],[1.62,2.22,.74],.12,Q);for(let o of[-1,1])r([1.68,2,o*.78],[1.94,2.55,o*1.18]);a(1.94,2.58,1.18,.17,.1,Oa);for(let o=-3;o<=3;o++){let l=3.95-.05*o*o;k(e,-.58,l,o*.37-.37,4.49,.18,.44,1587056,.08),s(1.68,l,o*.37-.37,.09,.2,.43,dt)}for(let o=0;o<3;o++)k(e,-.58,3.42+o*.097,.93,4.56,.097,.1,[oe,W,dt][o]);s(.84,4.21,-.12,1.12,.47,.55,16760878),Sn(t,.84,4.22,.18,1.13,.47,["TAXI"],"#ffca32","#27190d"),_i.push(o=>{td(t,o,n),e.scale.z=tn.some(l=>l.ride?.g?.parent===t&&l.owner?.action==="tuk")?.48:1,e.position.z=(t.rotation.y>1.57||t.rotation.y<-1.57?1:-1)*(1-e.scale.z)*1.65}),Hs("tuk",xt(t,-1.48,1.59,.42),115+n*20,5,.04)}Vt("Tuk-tuk",136,4);var _o=xt(ne,0,0,0);{let n=xt(_o,0,4,0),t=1476727,e=5356689,i=16769957,s=16741952,r=(f,p,m,v,g,d,_,b,M=.12)=>k(f,p,m,v,g,d,_,b,M);r(n,0,0,0,5,3.65,3.1,t,.48),r(n,.55,-1.15,0,3.94,1.65,2.92,i,.4),r(n,1.84,1.53,0,2.38,3.9,2.42,e,.38).rotation.z=.25,r(n,2.75,1.42,0,.77,3,2.12,i,.29).rotation.z=.25;let a=xt(n,2.35,3.43,0);r(a,0,.17,0,3.29,2.88,3.45,t,.43),r(a,1.81,-.05,0,2.55,1.57,3.17,e,.3),r(a,1.39,-1.05,0,3.2,.59,2.95,Q),r(a,1.28,-1.49,0,3.36,.62,3.04,i,.23);let o=[],l=[];for(let f of[-1,1]){r(a,.56,.58,1.71*f,1.17,1.22,.23,W,.11),r(a,.74,.57,1.85*f,.63,.83,.12,Q),r(a,.89,.79,1.93*f,.21,.23,.06,16777215),r(a,.4,1.29,1.69*f,1.41,.26,.39,e).rotation.z=-.14,r(a,2.7,.66,f,.44,.27,.4,Ke),r(a,-.62,-.3,f*1.73,.61,.29,.12,16749925);for(let v=0;v<4;v++)r(a,.67+v*.67,-.91,f*1.47,.33,.43,.25,W,.05);let p=xt(n,-.7,-.47,f*1.39);o.push(p),r(p,0,-.49,0,1.87,2.5,1.08,t,.29),r(p,-.32,-2,0,1.1,1.97,.92,e),r(p,.23,-3.02,0,2.37,.86,1.21,t);for(let v=-1;v<=1;v++)r(p,1.48,-3.12,v*.4,.52,.44,.31,i);let m=xt(n,1.94,.14,f*1.45);l.push(m),r(m,.21,-.44,0,.62,1.34,.58,t),r(m,.82,-.84,0,1.21,.51,.6,e);for(let v=0;v<2;v++)r(m,1.46,-.8,.31*v-.15,.34,.33,.22,i);for(let v=0;v<3;v++)r(n,-1.72+v*.84,.81,f*1.56,.49,.59,.1,e)}for(let f=0;f<3;f++)r(a,-1.25+f*.77,1.57,0,.76,.79,.6,f===1?dt:s).rotation.z=.78;let c=xt(n,-2,.16,0);for(let f=0;f<6;f++){let p=2.4-f*.37,m=-.46*f+.088*f*f;r(c,-f*.88,m,0,1.2,p,p,t),r(c,-f*.88,m+p*.5,0,.71,.71,.54,f%2?s:dt).rotation.z=.78}r(n,-.71,1.85,0,3.24,.4,3.4,dt),r(n,-.71,2.1,0,3.13,.36,3.21,9973319);for(let f of[-1,1])r(n,-.74,1.46,f*1.66,2.58,.97,.18,9973319),r(n,-.74,1.4,f*1.78,.56,.56,.15,dt).rotation.z=.785,Hs("dino",xt(n,-.69+f*.91,1.57,f*.42),136+f*2,0,0);Vt("Dino Express",136,0);let h=Fr.at(-1),u=[];for(let f=0;f<3;f++){let p=xt(ne,0,0,0),m=new ti({color:[16762419,16729723,5764863][f]});for(let v=0;v<24;v++){let g=r(p,0,0,0,.145,.44,.15,W,0);g.material=m,g.rotation.z=v*Ue/24}u.push(p)}_i.push(f=>{td(_o,f*.54+23,4);let p=f*4.25,m=Math.sin(p);n.position.y=4+.13*Math.abs(m),a.rotation.z=.065*Math.sin(p*.5),c.rotation.y=.26*m,o.forEach((b,M)=>{let P=M?1:-1;b.rotation.z=P*.38*m,b.position.y=-.47+.46*Math.max(0,P*Math.cos(p)),l[M].rotation.z=-P*.27*m});let{x:v,y:g,z:d}=_o.position;h.x=v,h.y=g-.73,h.z=d+1.1,window.positionRide?.(h);let _=tn.filter(b=>b.kind==="dino"&&b.owner?.action==="dino");u.forEach((b,M)=>{if(b.visible=_.length>0,!b.visible)return;let P=(f/1.95+M/3)%1;_[M%_.length].ride.g.getWorldPosition(b.position),b.position.y+=3.4+Math.min(1,P*4)*2.85,b.position.x+=(M-1)*2.38*Math.min(1,P*4);let C=Math.max(0,(P-.25)/.75);b.scale.setScalar(1-C*C),b.children.forEach((D,x)=>{D.visible=C>0||x===0;let y=(x%2?2.55:1.65)*Math.sqrt(C);D.position.set(-Math.sin(D.rotation.z)*y,Math.cos(D.rotation.z)*y-1.55*C*C,0)})})})}function ed(n){let t=Zt.getBoundingClientRect(),e=new uo;return e.setFromCamera({x:2*(n.clientX-t.left)/t.width-1,y:1-2*(n.clientY-t.top)/t.height},me),e.intersectObject(_o,!0).length>0}var Do=[-34,34,102],Ar=(n,t)=>Math.max(0,1-(n/t)**2);function as(n,t){if(Math.abs(n-13.5)<3&&Math.abs(t-46.5)<13.5)return .14+1.95*Ar(t-46.5,13.5);if(Math.abs(n-135)<3.2&&Math.abs(t-45)<12)return .14+1.95*Ar(t-45,12);if(Math.abs(n+169.5)<5.5&&Math.abs(t-25.5)<2.7)return .17+.97*Ar(n+169.5,5.5);for(let e of[-102,...Do])if(Math.abs(n-e)<5.5&&(Math.abs(t)<2.7||Math.abs(t-31.5)<2.7||Math.abs(t+25.5)<2.7))return .17+.97*Ar(n-e,5.5);return .09}function ls(n,t,e,i,s){let r=(o,l,c)=>e?Ht(n+c,l,t+o):Ht(n+o,l,t+c),a=o=>e?.14+1.95*Ar(o,i):.17+.97*Ar(o,i);for(let o=-i;o<i;o+=.5){let l=a(o+.25);L(...r(o+.25,l-.13,0).toArray(),e?5.6:.485,.24,e?.485:5.6,Math.round(o*2)%2?12683356:14131822,0);for(let c of[-1,1]){let h=c*2.62;for(let u of[.18,1])Qe(Mn,r(o,a(o)+u,h),r(o+.5,a(o+.5)+u,h),u===1?.15:.23,s);Math.round((o+i)*2)%3===0&&(L(...r(o,a(o)+.57,h).toArray(),.18,1.22,.18,s),L(...r(o,a(o)+1.21,h).toArray(),.26,.16,.26,dt))}}for(let o of[-1,1])for(let l of[-1,1]){let c=r(o*(i-1),a(i-1),l*2.65);L(c.x,c.y+1.1,c.z,.28,2.3,.28,s),L(c.x,c.y+2.34,c.z,.66,.86,.66,e?16737080:16767625,.14),L(c.x,c.y+2.83,c.z,.81,.16,.81,s),L(c.x,c.y+3,c.z,.24,.21,.24,dt)}}for(let n of Do){L(n,.095,5,5.65,.16,59,4224638,0);for(let t of[-1,1])L(n+t*2.92,.16,5,.28,.35,59,14728847,0);for(let t=0;t<50;t++){let e=t*1.16-23,i=n+1.76*Math.sin(t*4.8);L(i,.189,e,.84,.016,.09,8632497,0),t%4===0&&Math.abs(e)>5&&e<27&&(L(i,.205,e,.74,.045,.63,7574618,.17),L(i,.29,e,.32,.13,.32,t%8?W:16755637,.06))}ls(n,0,!1,5.5,n===102?pe:n>0?2712146:8930865),ls(n,31.5,!1,5.5,7491898)}ls(135,45,!0,12,10628134);L(136,.013,31.5,67,.065,5,15451793);L(136,.02,64,67,.08,22,10253145);for(let n=0;n<34;n++)L(103+n*2,.06,64,1.95,.05,22,n%2?12291429:12555372,0);for(let n of[109,118,126,144,152,161]){let t=[12071466,1665113,13732647][n%3];for(let e of[29,60]){Yt(n,e,5.5,3),L(n,.72,e,5.4,1.44,2.6,qt);for(let i of[-1,1])L(n+i*2.42,2,e,.18,4,.18,Q);for(let i=-3;i<=3;i++){L(n+i*.82,3.56,e,.84,.25,3.38,i%2?t:W).rotation.x=.17,L(n+i*.82,3.1,e+1.62,.82,.49,.14,i%2?t:W);for(let s of[-1,1])L(n+i*.64,1.66,e+s*.46,.55,.51,.68,[16366147,14439734,8629334,W][(n+i+s)%4],.14)}el(n-2,2.52,e+1.45),e===60&&Sn(ne,n,1,e+1.48,4.56,.98,[["\u0E42\u0E23\u0E15\u0E35","\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E2B\u0E21\u0E39\u0E2A\u0E30\u0E40\u0E15\u0E4A\u0E30","\u0E1B\u0E32\u0E17\u0E48\u0E2D\u0E07\u0E42\u0E01\u0E4B","\u0E02\u0E19\u0E21\u0E44\u0E17\u0E22","\u0E19\u0E49\u0E33\u0E25\u0E33\u0E44\u0E22"][[109,118,126,144,152,161].indexOf(n)]],"#752023","#ffe792")}}for(let n of[109,121,149,161]){Be(n+4,72,2.5),Be(n+3,55,2.4),L(n,1,68,4,.22,2,W),L(n,.52,68,.3,1,.3,Q),Yt(n,68,4,2);for(let t of[-1,1])L(n+t*1.1,.43,69.6,1,.8,1,oe),Lo.push({kind:"bench",x:n+t*1.1,z:71,bench:[n+t*1.1,69.6]})}for(let n=0;n<12;n++){let t=105+n*5,e=i=>Ht(i,5.8+Math.cos(i*.31),66);Qe(Mn,e(t),e(t+5),.063,Q),el(t,e(t).y-.64,66)}for(let n=0;n<16;n++){let t=143+n*1.55,e=os(t)+Math.sin(n*2.7)*3.6;L(t,.28,e,1,.1,.84,4351827,.12);for(let i=0;i<5;i++)L(t+.29*Math.cos(i*Ue/5),.41,e+.28*Math.sin(i*Ue/5),.34,.26,.32,n%2?15762294:15974228,.1);L(t,.67,e,.15,.38,.15,16773289),L(t,.24,e+.91,.17,.025,.56,14986849)}for(let n of[111,121,149,159])for(let t of[-1,1]){let e=n+t*3;L(e,.7,35,4,.48,1.3,qt),L(e,1.26,34.46,4,.84,.17,9195831),Yt(e,35,4,1.4)}for(let n of[127,143]){Be(n,70,3);for(let t=0;t<5;t++)Po(Mn,n+1.2*t-2.4,72)}Sn(ne,135,3.6,62,9,2,["\u0E15\u0E25\u0E32\u0E14\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19","\u591C \u5E02"],"#77202a","#ffda8b");for(let n of[-1,1])L(135+n*4.5,2.4,62,.19,4.8,.19,oe);Vt("Night Market \u2193",135,27,.45,()=>Je(4));Vt("\u2191 Chinatown",135,53,.5,()=>Je(3));L(-136,-.52,25,68,1,100,13284249);L(-136,.025,0,68,.06,6,15654082);for(let n=0;n<9;n++){let t=n<5,e=t?-162+n*13:-158+(n-5)*15+(n<7?-1.5:1.5),i=t?-13:17,s=[pe,3302497,8673603,5061475,11826754,3626601,11890283,6637137,2565681][n],r=t?11.6:13,a=n===8?8:5.5+n%3*.55;Yt(e,i,r,8),L(e,a/2,i,r,a,8,s);for(let o of[-1,1])L(e+o*r*.31,2.2,i+4,r*.31,3.9,.3,n===8?6705460:16767386),L(e+o*r*.31,.53,i+4.5,r*.29,.73,1,W),L(e+o*r*.31,1.72,i+4.56,1.05,1.44,.62,o===1?s:dt),L(e+o*r*.31,2.93,i+4.57,.87,.91,.72,W,.2),L(e+o*r*.46,2.4,i+4.23,.26,4.8,.55,dt);L(e,2,i+4.1,2.35,4,.28,Q),L(e,2,i+4.3,.12,4,.1,dt);for(let o=-4;o<=4;o++)L(e+o*r/9,4.46,i+4.8,r/9,.22,1.83,o%2?s:W).rotation.x=.2;L(e,a,i,r+.38,.29,8.35,n===8?dt:W);for(let o=-3;o<=3;o++)L(e+o*r/8,a+.2,i,r/8-.09,.19,6.9,n===8?5190437:s,0);for(let o of[-1,1]){for(let l=-1;l<=1;l++)L(e+o*(r*.5-.55),a+.38,i+l*1.85,.82,.54,1.82,Bs,.14);L(e+o*1.36,2.17,i+4.33,.15,4.34,.15,W)}if(n===8)for(let o=-2;o<=2;o++)L(e+o*.85,a+.84,i,1,.66,1,dt).rotation.y=.785;else{let o=["01  /  ATELIER","02  /  DENIM","03  /  SOLES","04  /  MASKS","05  /  OBJECTS","06  /  TECH","07  /  HAIR","08  /  COSTUME"][n],l=Sn(ne,e,a+.39,i,7.8,2.4,[o],"#29221d","#f4dcac");l.rotation.x=-Math.PI/2}Vt(window.shopNames[n],e,i+4.46,5.65,()=>window.club.storeView(n)),Fr.at(-1).node.classList.add("boutique")}for(let n of[-159,-145,-127,-112])Be(n,6),L(n,.54,9,5,.95,1.19,qt),Yt(n,9,5,1.2),Lo.push({kind:"bench",x:n,z:10.5,bench:[n,9]});for(let n=-164;n<-106;n+=4)L(n,.082,0,2.7,.035,2.7,13676168).rotation.y=.785;L(-102,.04,2,5,.13,49,4685699);ls(-102,0,!1,5.5,pe);Vt("Shopping \u2190",-98,0,4,()=>Je(5));Vt("Fun Park \u2192",-106,0,4,()=>Je(-1));L(-136,.02,45,68,.08,30,kh);for(let n=-165;n<-106;n+=6)Math.abs(n+135)>3&&Be(n,35,2.6);Yt(-136,39,20,1);L(-136,2.8,39,20,5.6,1,qt);L(-136,2.9,39.6,19,5,.3,W);for(let n=-6;n<=6;n++)L(-136+n*1.34,2.4+Math.sin(n),39.85,1.1,1.4,.13,[pe,dt,ai][(n+6)%3]).rotation.z=Math.sin(n)*.23;Vt("Appreciation Wall",-136,40,5.3,()=>window.club.wall());Vt("Wall \u2193",-136,26,.3,()=>je(-136,-23,58));Vt("Event Room \u2197",-136,4,.32,()=>document.getElementById("room").click());var zf=-169.5;function i_(){function i(a,o,l,c){L(a,.073,o,l,.08,c,15255965,0);for(let h of[-1,1])L(a,.121,o+h*(c/2-.19),l,.035,.21,12026196,0)}function s(a,o){L(a,1.26,o,.18,2.52,.18,Q),L(a,2.64,o,.64,.87,.64,16768390,.09),L(a,3.14,o,.89,.17,.89,pe),L(a,3.3,o,.28,.22,.28,dt)}function r(a,o,l,c){L(a,.154,o,c,.064,l,4224638,0);for(let h of[-1,1])L(a+h*c/2,.18,o,.38,.27,l,14003579);for(let h=1;h<l;h+=2.4)L(a+Math.sin(h)*c*.24,.195,o-l/2+h,1.12,.018,.13,8830656,0)}for(let a of[-136,-68,0,68,136]){L(a,-.62,-33,68,1.18,22,8623723,0),i(a,-25.5,68,4.5);for(let o of[-1,1]){let l=a+o*15;L(l,.015,-35.6,26,.15,10,6651736);let c=a===0||a===136||a===-136&&o===1;if(c){L(l,.12,-35.6,23,.1,7,a===136?10967101:11517816);for(let h of[-1,1]){L(l+h*6,.36,-35,8,.5,2.9,4417613,.24);for(let u=-3;u<=3;u++)L(l+h*6+u,.69,-35+.5*Math.sin(u),.76,.38,.78,[16767382,16752261,W][(u+3)%3],.11)}for(let h=-2;h<=2;h++)L(l,.24,-35+h*1.65,2.45,.13,1.4,15390894)}else L(l,.12,-35.6,23,.1,7,4224638);for(let h=-3;h<=3;h++){let u=l+h*3.3;c||L(u,.19,-35+Math.sin(h+l)*1.8,1.8,.026,.16,9615795),h%2===0&&(Be(u,-41,2.6+.64*Math.sin(u)),Be(u,-30,2.35+.5*Math.cos(u))),!c&&h%3===0&&(L(u,.22,-34,1.2,.12,1,8431210,.12),L(u,.38,-34,.46,.26,.46,16759964))}for(let h of[-1,1])s(l+h*8,-28.2)}for(let o=-1;o<=1;o++)L(a+o*1.9,.14,-25.5,1.23,.07,1.23,12026196).rotation.y=.785}for(let a of[...Do,-102])r(a,-33,22,5.65),ls(a,-25.5,!1,5.5,4743762);r(-102,49,58,5.6),ls(-102,31.5,!1,5.5,pe),r(zf,17,122,5.4),ls(zf,25.5,!1,5.5,3495003),L(136,.042,17.8,5.6,.08,26.4,6707022);for(let a of[133.3,138.7])L(a,.092,17.8,.15,.06,26.4,15780756);for(let a=7;a<30;a+=3)L(136,.096,a,.13,.04,1.46,15980446);for(let a of[-68,0,68,136])i(a,31.5,59,5.2);i(-130,31.5,47,5.2),i(-155.5,25.5,19,5.2);for(let a=0;a<=11;a++){let o=-149+a,l=25.5+6*a/11;L(o,.088,l,1.1,.09,5.7,15255965,0);for(let c of[-1,1])L(o,.15,l+c*2.65,1.18,.046,.19,12026196).rotation.y=-.499}for(let a of[-135.75])L(a,.073,13,3.6,.08,26,15255965),L(a,.08,28.5,3.6,.08,7,15255965);L(-135.75,.088,34,3.6,.1,6,15255965);for(let a of[-161,-153,-135,-124,-113,-91,-72,-49,-23,21,49,77,94,115,155])s(a,a<-145?28.5:34.25);for(let a of[-158,-120,-85,-58,52,86,119,151]){let o=a<-145?25.5:31.5;for(let l of[-1,1]){let c=L(a,.157,o+l*.54,1.67,.06,.25,9259312,0);c.rotation.y=-l*.68}}for(let a of[-161,-110])L(a,.12,36,3.4,.14,12,15255965);for(let a of[-329,-306,-285,-242,-202,-190,-177]){L(a,.083,21.5,3.3,.11,6,15255965);for(let o of[-1,1])L(a+o*1.7,.16,21.5,.17,.23,6,dt)}for(let a of[-308,-222])L(a,.09,30,4,.12,7,15255965);Vt("\u2190 Playground",-162,25.5,2.6,()=>je(-186,-12,57)),Vt("Riverwalk \u2192",-114,31.5,2.6,()=>je(-80,-18,74)),Vt("\u2190 Shops",-92,31.5,2.6,()=>je(-128,-14,72)),Vt("Shopping \u2192",-181,25.5,2.6,()=>Je(5))}i_();var gi={ramen:["Magical Ramen Shop","ORDER RAMEN!",-35,91,5],fortune:["Lucky Shrine","DRAW YOUR FORTUNE",0,91,3],onsen:["Japanese Onsen","SOAK & RELAX",35,91,6],sushi:["Sushi Express","LET\u2019S EAT SUSHI!",-35,111,5],picnic:["Sakura Garden","RELAX UNDER THE SAKURA",0,111,6],taiko:["Taiko Festival","LET\u2019S PLAY TAIKO!",35,111,4],capsule:["Gachapon Station","TURN & SURPRISE!",-35,131,3],bullet:["Shinkansen Express","BOARD SHINKANSEN!",0,131,8],dohyo:["Sumo Championship","JOIN SUMO!",35,131,2]};{ls(13.5,46.5,!0,13.5,11938336),Vt("Little Japan \u2193",13.5,34,1,()=>Je(12)),Vt("Office \u2191",13.5,60,.6,()=>Je(0)),L(13.5,.036,69,5.6,.12,18,14005900);for(let[n,[,,t,e]]of Object.entries(gi))n!=="bullet"&&Yt(t,e-3,22,10)}var ii=xt(ne,0,0,0),Us=[],Ih=[],qa=[],nd=[],Ph=!1,Lh=!1,kf=0,id,sd=0;function s_(){if(Ph)return;Ph=!0;let n=xt(ii,0,0,0),t=(...x)=>k(n,...x),e=12006696,i=2373200,s=8865582,r=16773070,a=7905892,o=12937280,l=new ti({color:16760423}),c=(x,y,T)=>{t(x,y,T,.76,1.12,.76,e,.22).material=l;for(let I of[-1,1])t(x,y+I*.55,T,.66,.12,.66,Q)},h=(x,y,T,I,R,z,Z="#882922")=>Sn(n,x,y,T,I,R,[z],Z,"#fff2c4"),u=(x,y,T,I)=>Qe(n,Ht(...x),Ht(...y),T,I);function f(x,y,T,I,R,z,Z,X=24,et=R){let q="jp"+[R,z,X,et],rt=new be(Mo[q]??=new ns(et,R,z,X),Un[Z]??=new ei({color:Z}));return x.add(rt),rt.position.set(y,T,I),rt}let p=(...x)=>f(n,...x);t(0,-.6,109.5,116,1.18,69,9479800);for(let x of[-1,1]){t(x*60,-.25,109.5,4,.33,69,4226700),t(x*64,-.44,109.5,4,.85,69,5535574),t(x*17.5,.04,109,7,.12,68,14861973);for(let y=0;y<28;y++)t(60*x+Math.sin(y),.03,76+y*2.41,1.36,.06,.16,9948609)}for(let x of[78,98,118,138]){t(0,.07,x,110,.11,5.2,14139043);for(let y=-54;y<=54;y+=2)t(y,.135,x,1.93,.035,4.6,15191978,0);for(let y of[-50,-14,14,50])t(y,1.64,x-2,.15,3.2,.15,Q),c(y,3.47,x-2),t(y,4.09,x-2,1.02,.17,1.02,i)}function m(x,y,T=5){t(x,T*.46,y,.6,T,.6,s);for(let I=0;I<9;I++){let R=x+2.15*Math.cos(I*2.4),z=y+1.85*Math.sin(I*2.4),Z=T+Math.sin(I*4);u([x,T*.52,y],[R,Z,z],.24,s),t(R,Z,z,2.86,1.98,2.71,[16756671,15499931,16766933][I%3],.5),t(R,.21,z,.35,.046,.24,16760528)}t(x,T+1.74,y,3.83,2.1,3.6,16759242,.46)}for(let x of[-1,1]){for(let y of[86,106,126])m(48*x,y);for(let y of[85,106,129])m(13*x,y,4)}function v(x,y,T,I){for(let R=0;R<5;R++)t(x,y+R*.43,T,I-R*1.2,.5,7-R*1.28,R===0?s:i);for(let R of[-1,1])for(let z=0;z<3;z++)t(x+R*(I/2+z*.44-.7),y+.39+z*.19,T,1.2,.4,6.8,i)}function g(x,y,T,I){t(x,.28,y,21,.47,8,s),t(x,2.9,y-2.85,20,5.7,1,qt);for(let R=-4;R<=4;R++){t(x+R*2.15,3,y-2.2,1.9,4.4,.19,r).material=l;for(let z of[2,3,4])t(x+R*2.15,z,y-2,2.1,.1,.18,s);t(x+R*2.15,5,y+3,2.08,1.7,.24,I)}for(let R of[-1,1])t(x+9.67*R,3,y+2,.55,6,.55,s),c(x+8.6*R,4,y+3.4);v(x,6,y,21),x!==0&&h(x,6.6,y+3.73,10,2,T,I===i?"#253450":"#9d2926")}for(let x=0;x<11;x++)p(-25,x*1.13+.51,68,10.8-x*.84,1.3,x>6?r:5601697,12,10-x*.84);for(let x=0;x<10;x++)t(-36+x*2.5,1.3,80,3,2+Math.sin(x),3,4549972,.6);function d(x,y,T,I){for(let R of[-1,1])t(x+R*T*.38,I/2,y,.68,I,.68,e),t(x+R*T*.38,.69,y,.92,1.35,.92,Q),c(x+R*T*.3,I-1.83,y);t(x,I-1,y,T,.45,.54,e),t(x,I,y,T+1,.59,.81,e),t(x,I+.4,y,T+1.7,.36,1,Q)}d(15,80,15,5.7),h(16,5.35,81.6,11.4,1.69,"Welcome to Japan"),t(23,5.65,80,.13,11.3,.13,Q);let _=xt(ii,23,9.4,80);for(let x=0;x<21;x++){let y=x/21,T=xt(_,x*.25,0,0);k(T,0,0,0,.265,3.5,.05,16777215,0),Math.abs(x-10)<=4&&k(T,0,0,.04,.26,2.09*Math.sqrt(1-((x-10)/4.25)**2),.05,12320813,0),Us.push(I=>{T.position.z=.43*y*Math.sin(7*y-I*3),T.position.y=.23*y*Math.cos(7*y-I*3)})}g(-35,86,"\u9B54\u6CD5\u3089\u30FC\u3081\u3093",e),g(-35,106,"\u56DE\u8EE2\u5BFF\u53F8",i),g(-35,126,"\u30AC\u30C1\u30E3\u30DD\u30F3",i);function b(x,y,T,I,R){f(x,y,T,I,R*.61,R*.77,r,18,R),f(x,y,T+R*.28,I,R,.14,e),f(x,y,T+R*.41,I,R*.91,.085,14653500);for(let z of[-1,1])f(x,y+z*R*.36,T+R*.5,I,R*.24,.115,W),f(x,y+z*R*.36,T+R*.57,I,R*.12,.112,dt);k(x,y,T+R*.72,I-R*.52,R*.6,R*.81,.14,Ke).rotation.z=.35}b(n,-35,9.68,86,3.65);for(let x of[-1,1])u([-34+x*.6,11,86],[-31+x*.65,15,86],.2,qt);function M(x,y,T,I){for(let R=0;R<I;R++){let z=k(ii,0,0,0,.53,.58,.51,r,.21);Us.push(Z=>{let X=(R/I+Z*.41)%1;z.position.set(x+Math.sin(R*4)*I*.28+Math.sin(Z+R)*.52,y+X*3,T+Math.cos(R)),z.scale.setScalar(.12+Math.sin(X*Math.PI)*.92)})}}M(-35,11.2,86,6),t(-35,1,92,20,1.9,1.6,qt);for(let x=-2;x<=2;x++)p(-35+x*3.6,.78,90,.76,1.56,e),b(n,-35+x*3.6,2.18,92,.51);t(-35,1,112,21,1.6,3,s),t(-35,1.85,112,21.4,.19,2.96,Q);let P=[16749394,14430794,16763968,16750198,Ke,10014266,8365158];for(let x=0;x<14;x++){let y=xt(ii,0,2.12,0);f(y,0,0,0,.79,.19,P[(x+3)%7]),k(y,0,.25,0,1,.38,.61,r,.16),k(y,0,.51,0,1.22,.23,.71,P[x%7]),Ih.push(y),Us.push(T=>{let I=(T*.06+x/14)%1;y.position.x=-35+9.6*(1-4*Math.abs(I-.5)),y.position.z=112+(I>.5?-.81:.81)})}for(let x=0;x<4;x++)t(0,.19+x*.29,87,18-x,.45,10-x,10789015);g(0,85,"\u958B\u904B\u795E\u793E",e),d(0,90,16,4.6),v(0,8,84,11),h(0,7.6,89,8,2,"\u958B\u904B\u795E\u793E");for(let x of[-1,1])t(x*9,1.24,91,1.2,2.5,1.2,E()),c(x*9,2.83,91),t(x*9,3.6,91,2,.42,2,i);function E(){return 9012864}p(35,.06,89,8,.21,5749183,30);for(let x=0;x<23;x++){let y=x*Ue/23;t(35+9*Math.sin(y),.47,89+6*Math.cos(y),2.7,1.52+.6*Math.sin(5*y),2.2,9015442,.47)}t(35,.36,89,17,.36,11,7852747,.17),M(35,1.6,89,20);for(let x=0;x<5;x++)t(33+x,2,82,1.4,4.6,3,6842205),t(33+x,2.2,83.7,.96,4.2,.63,10152156);v(43,4,84,6),t(43,2,84,6,4,5,s),h(43,3,86.8,4,2,"\u3086 \u2668"),m(-7,105,7),m(6,105,6),p(0,.13,105,5.5,.31,4431290);for(let x=-6;x<=6;x++){let y=1.5-x*x*.033;t(x,y,105,.98,.3,3,qt);for(let T of[-1,1])t(x,y+.67,105+1.4*T,1.08,.23,.21,e)}for(let x=-2;x<=2;x++)t(x*3,.23,111,2.96,.13,5,x%2?r:15237746);for(let x of[-1,1])t(x*9,.6,111,3,.4,1,qt),t(x*9,1,110.5,3,1,.22,s);t(35,.47,109,22,.93,10,s),v(35,6,104,22);for(let x of[-1,1])t(35+x*10,3,104,.6,6,.6,e);for(let x=-5;x<=5;x++)c(35+x*1.82,4.93,106);h(35,7,108,11,2,"\u592A\u9F13\u796D\u308A");for(let x=0;x<4;x++){let y=xt(ii,35+(x-1.5)*4,2.2,111);nd.push(y),f(y,0,0,0,1.44,1.97,e),f(y,0,1,0,1.49,.18,r);for(let T=0;T<12;T++)k(y,1.39*Math.cos(T*Ue/12),1.1,1.39*Math.sin(T*Ue/12),.14,.13,.14,Q)}p(35,.27,129,9,.58,s,40),p(35,.61,129,8,.17,W,40),p(35,.74,129,7.53,.15,14791793,40);for(let x of[-1,1]){for(let y=0;y<3;y++)t(35+x*(9+y),1+y*.55,129,1,1+y,11,i);h(35+x*9,4,126,2,5,"\u52DD","#9b2924")}for(let x=0;x<5;x++){let y=-43+x*4;t(y,2,129,3.6,4,2,P[x]),t(y,2.8,130,3.2,2,.16,i);for(let T=-1;T<=1;T++)p(y+T,2.6+.52*Math.cos(T+x),130.1,.47,.83,P[(T+x+4)%7],8);t(y,1.18,130.21,1.45,.38,.47,r),t(y,.46,130,1.88,.51,.25,Q)}h(0,5,129,16,2.5,"\u65B0\u5E79\u7DDA \u2022 EXPRESS","#20355b");for(let x of[-1,1])t(x*7,2.5,129,.35,5,.36,i);t(0,.35,133,25,.61,7,10331306);let C=new Ps([[0,136],[39,136],[50,134],[54,126],[54,89],[51,81],[42,79],[0,79],[-42,79],[-51,81],[-54,89],[-54,126],[-50,134],[-39,136]].map(([x,y])=>Ht(x,0,y)),!0);for(let x=0;x<240;x++){let y=C.getPointAt(x/240),T=C.getPointAt((x+1)/240),I=T.clone().sub(y).normalize(),R=y.z<83?4.8:Math.max(.47,4.8-Math.max(0,y.z-83)*.14);t(y.x,R,y.z,1.61,.31,3.52,Q,0).rotation.y=Math.atan2(-I.z,I.x),x%5===0&&R>1&&Math.abs(y.x-13.5)>3&&t(y.x,R/2,y.z,.58,R,.76,i);for(let z of[-1,1])t(y.x+z*I.z,R+.2,y.z-z*I.x,1.61,.14,.14,11712955,0).rotation.y=Math.atan2(-I.z,I.x)}for(let x=0;x<4;x++){let y=xt(ii,0,0,0);qa.push(y),k(y,0,.73,0,6.48,1.19,3.24,16055292,.34),k(y,0,.61,1.62,6.42,.3,.07,1857431),k(y,0,1.82,-1.36,6.4,1.84,.4,13888500);for(let T of[-1,1])k(y,T*1.55,1.9,-1.16,2.5,1.25,.08,i).material=l;if(!x)for(let T=0;T<6;T++)k(y,3.5+T*.57,1.21-T*.122,0,.87,2.1-T*.28,3.2-.32*T,T===1?i:16252927,.24)}id=x=>qa.forEach((y,T)=>{let I=(1+x+(1.5-T)*6.68/C.getLength())%1,R=C.getPointAt(I),z=C.getTangentAt(I);y.position.set(R.x,Math.max(.47,4.8-Math.max(0,R.z-83)*.14)+.28,R.z),y.rotation.y=Math.atan2(-z.z,z.x)});let D=[];for(let x=0;x<100;x++)D.push(k(ii,0,0,0,.32,.14,.22,x%2?16746421:16769007));Us.push(x=>{let y=Dn()<sd;D.forEach((T,I)=>{if(T.visible=I<(y?Ur==="Low"?40:100:14),!T.visible)return;let R=(I*.341+x*.24)%1;T.position.set(-12+(I*7.24+R*(y?16:5))%24,9*(1-R),104+I%10),T.rotation.z=7*R+I}),l.color.setHex(Lh?16757051:16768926)});for(let[x,y]of[[-35,86],[-35,106],[-35,126],[0,85],[35,104]]){for(let T=-4;T<=4;T++)if(Math.abs(T)>2){let I=x+T*2.09;t(I,4.42,y+3.9,.84,1.59,.85,e,.28),t(I,4.42,y+4.36,.19,1.1,.07,r);for(let R of[-1,1])t(I,4.42+R*.77,y+3.9,.72,.15,.74,Q)}for(let T=-9;T<=9;T++)t(x+T,6.26,y+3.25,.16,.23,.6,5398907)}t(-35,8.72,106,7.2,1.85,3.4,r,.65),t(-35,9.93,106,8.7,.92,3.9,15558216,.38);for(let x=-3;x<=3;x++)t(-35+x,10.43,106,.25,.08,3.89,16759946).rotation.y=.21;t(-35,9.45,106,1.51,2.3,4.03,1980722);for(let x=-1;x<=1;x++)p(-35+3*x,8.94,126,1.52,1.7,P[x+2],12,1.65),p(-35+3*x,10.13,126,1.64,1,r,12,.92),p(-35+3*x,9.69,126,1.72,.2,i);for(let x of[-1,1]){t(35+x*6,3.5,123,.16,7,.16,s),t(35+x*6,6,123,3.32,2.2,.12,r),p(35+x*6,6,123.12,.77,.18,e).rotation.x=Math.PI/2;for(let y=0;y<5;y++)t(35+x*10,2.15,125+y*2,1.1,.3,1.35,y%2?e:r);for(let y=0;y<3;y++){let T=35+x*(4+y*1.1);t(T,1.26,83,.81,2.5+Math.sin(y*5),.88,Ke)}for(let y of[93,113,133])for(let T of[13,22,48]){t(T*x,.44,y,2,.8,1.61,5604949,.3);for(let I=-1;I<=1;I++)t(T*x+I*.61,1,y+.3*Math.sin(I),.58,.52,.61,I?16759980:r,.18)}}for(let x=0;x<4;x++){let y=new be(Mo.jpRipple??=new vr(1,.046,4,24),Un[r]);ii.add(y),y.rotation.x=Math.PI/2,y.position.set(30+x*3,.61,87+x%2*4),Us.push(T=>y.scale.setScalar(.45+1.28*((T*.46+x*.34)%1)))}for(let x of[30,40]){let y=xt(ii,x,8,110);for(let T=0;T<18;T++){let I=T*Ue/18;k(y,Math.sin(I)*3,Math.cos(I)*3,0,.2,.62,.22,[dt,r,16736377][T%3]).rotation.z=-I}Us.push(T=>{let I=Wn.taiko.room?.seats.find(R=>R.beats>=8)?.until;y.visible=!!I&&Dn()<I,y.visible&&(y.scale.setScalar(Ze?1:.14+(T+x*.015)%1),y.rotation.z=T*.3)})}tl(n)}tl(Mn);function Gs(){for(let n of Fr)window.positionRide?.(n)||Nn(n.node,n.x,n.y,n.z)}function Je(n){if(window.changeZone?.(n),n===12)return bn<.95?je(0,-64,33,!0):je(0,-62,Math.max(104,bn*51),!0);if(n>=6)return je(...{6:[-136,-32,68],7:[-307,7,78],8:[-222,-29,98],9:[-242,7,78],10:[-308,-28,68],11:[-190,5,65]}[n]);if(n===5)return je(-136,-3.8,Math.max(83,bn*33),!document.body.classList.contains("mobileWorld"));if(n===4)return je(135,-30,68);je(n===3?136:n===2?0:n*68,n===2?-30:-1,n===2?86:68)}function rd(){for(let n of _i)n(window.parkTime?.()??pi);for(let n of tn)if(n.ride?.g){let t=n.ride.g.getWorldPosition(new U);n.x=t.x,n.z=t.z,n.height=t.y+n.ride.h}window.drawLanding?.()}Gs();var wn=[],Or=(n,t)=>n+","+t,Br=new Map,is=n=>n[Math.floor(Math.random()*n.length)],an=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);for(let n=-168;n<=168;n+=1.5)for(let t=-25.5;t<=(Math.abs(n)<=55.5?141:72);t+=1.5){let i=Math.abs(n-13.5)<=1.5&&t>=33&&t<=60||t>=58.5&&t<76.5&&Math.abs(n-13.5)<=1.5||t>=76.5&&Math.abs(n)<=55.5;if(n<-101&&t>42||Math.abs(n+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let s=Math.abs(n-135)<=1.5&&t>=33&&t<=57;if(n>101&&Math.abs(t)<3.5&&Math.abs(n-136)>2&&n>107||n>=-101&&t>Bi(n)-1&&!i&&!s&&!(n>=106&&t>=Math.max(55.5,os(n)+7.5))||t<76.5&&[...Do,-102].some(a=>Math.abs(n-a)<3.7)&&Math.abs(t)>1.5&&Math.abs(t-31.5)>1.5&&Math.abs(t+25.5)>1.5||jf.some(([a,o,l,c])=>Math.abs(n-a)<l+.87&&Math.abs(t-o)<c+.87))continue;let r={x:n,z:t};wn.push(r),Br.set(Or(n,t),r)}for(let n=-340.5;n<-168;n+=1.5)for(let t of[22.5,24,25.5,27]){if(Math.abs(n+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let e={x:n,z:t};wn.push(e),Br.set(Or(n,t),e)}for(let[n,t]of[[-328.5,19.5],[-306,19.5],[-285,19.5],[-241.5,19.5],[-202.5,19.5],[-190.5,19.5],[-177,19.5],[-307.5,31.5],[-222,31.5]])for(let e=-1;e<=1;e++)for(let i=t;i<22.5||i>27;i+=i<22.5?1.5:-1.5){let s={x:n+e*1.5,z:i};wn.push(s),Br.set(Or(s.x,i),s)}for(let n=-25.5;n<22.5;n+=1.5){let t={x:-210,z:n};wn.push(t),Br.set(Or(t.x,t.z),t)}for(let n=-208.5;n<=-174;n+=1.5){let t={x:n,z:-3};wn.push(t),Br.set(Or(t.x,t.z),t)}for(let n of wn)n.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([t,e])=>Br.get(Or(n.x+t,n.z+e))).filter(Boolean);function r_(n){return n.x===13.5&&n.z>=33&&n.z<105||(n.z===126||n.z===94.5||Math.abs(Math.abs(n.x)-35)<1&&n.z>94)&&Math.abs(n.x)<56}function Hh(n,t){if(!t||n===t)return[];let e=new Map([[n,null]]),i=new Map([[n,0]]),s=[{c:n,f:0}],r=new Set,a=t.x>n.x;for(;s.length;){let l=0;for(let h=1;h<s.length;h++)s[h].f<s[l].f&&(l=h);let c=s[l].c;if(s[l]=s.at(-1),s.pop(),c===t)break;if(!r.has(c)){r.add(c);for(let h of c.links){if(r.has(h)||h.owner||h.station?.owner&&h!==t)continue;let u=Math.abs(h.x)>32,f=Math.abs(h.z)<=1.5,p=h.z>28&&(Math.abs(h.z-Bi(h.x)+1.6)<1.4||[51,62,84,93].some(g=>Math.abs(h.x-g)<1.1&&h.z>=0)),m=r_(h)||Math.abs(h.x+135.75)<1&&h.z>0||Math.abs(h.z-31.5)<=1.5||Math.abs(h.z+25.5)<=1.5||h.x<-145&&Math.abs(h.z-25.5)<=1.5||f||p||u&&Math.abs(Math.abs(h.x)-68)<2,v=i.get(c)+(m?1:u?1.7:1.24);f&&h.x!==c.x&&h.z!==(a?1.5:-1.5)&&(v+=.22),e.get(c)&&e.get(c).x!==h.x&&e.get(c).z!==h.z&&(v+=.41),h.station&&h!==t&&(v+=2),!(v>=(i.get(h)??1/0))&&(i.set(h,v),e.set(h,c),s.push({c:h,f:v+(Math.abs(h.x-t.x)+Math.abs(h.z-t.z))/1.5}))}}}let o=[];if(e.has(t))for(let l=t;l!==n;l=e.get(l))o.unshift(l);return o}var o_=Bh.map(([n,t,e])=>({title:n,cells:wn.filter(i=>an(i,{x:t,z:e})<6)})),tn=[];function Pr(n,t,e,i,s,r=.65,a=0){let o=wn.filter(c=>!c.station).sort((c,h)=>an(c,{x:i,z:s})-an(h,{x:i,z:s}))[0];if(!o||an(o,{x:i,z:s})>2)return;let l={x:n,z:t,kind:e,gate:o,height:r,angle:a};o.station=l,tn.push(l)}for(let n of Kf)Pr(n.x,n.z+1,"sleep",n.x+3,n.z,1.54);for(let[n,t]of[[15,22.5],[21,22.5],[18,25.5],[24,25.5]])Pr(n,t,n===21||n===24?"sing":"dance",n,t,.13);for(let[n,t,e]of zh){if(n==="sofa")for(let i of[-2,0,2])Pr(t+i,e+.54,"sit",t+i,e+1.8,.74);if(n==="table")for(let i of[-2,0,2])for(let s of[-1,1])Pr(t+i,e+s*1.9,"sit",t+i,e+s*3.65,.61,s>0?Math.PI:0);if(n==="desk")for(let i of[-1,1]){let s=t+i;lt(s,.36,e+1.55,.96,.7,.92,Bs,.12),Pr(s,e+1.55,"sit",s,e+2.7,.53,Math.PI)}}for(let n of[-7.5,-4.5,-1.5,1.5,4.5,7.5])lt(n,.4,26.8,1,.8,.9,Bs),Pr(n,26.8,"sit",n,27,.57,Math.PI);for(let n of Lo){let t=wn.filter(i=>!i.station&&Wa(i.x)===Wa(n.x)).sort((i,s)=>an(i,n)-an(s,n))[0],e={kind:n.kind,ride:n,gate:t,x:n.bench?.[0]??n.x,z:n.bench?.[1]??n.z,height:1,angle:0};tn.push(e),t.station=e}rd();function Gh(n,t){n.seat=t,t.owner=n}function Ni(n){n.boarded=!1,n.seat&&(n.seat.owner=null,n.seat=null)}function nl(n){n.manual&&!He&&Fi(n.name+" \xB7 Arrived"),n.action=n.seat?.kind||(n.cell.x>11&&n.cell.x<27&&n.cell.z>=21&&n.cell.z<28?is(["dance","sing"]):"idle"),n.wait=n.manual?300:(n.action==="sit"?90:30)+Math.random()*65,n.manual=null,n.angle=n.seat?.angle??Math.random()-.5,n.goal=null}var a_=()=>Re.filter(n=>n.next||n.path.length).length;function l_(n){if(a_()>=7){n.wait=2+Math.random()*6;return}let t=tn.filter(o=>!o.ride?.g&&!o.owner&&!o.gate.owner),e=t.filter(o=>o.kind!=="sit"),i=is(Math.random()<.6&&e.length?e:t),s=Math.random()<.53,r=is([0,1,2,3,5,4,6]),a=s?is(wn.filter(o=>od(o,r))):i?i.gate:is(is(o_).cells);if(a){if(n.path=Hh(n.cell,a),!n.path.length){n.wait=2+Math.random()*7;return}i&&!s&&Gh(n,i),n.goal=a}}function So(n,t){let e=n.root.position,i=n.phase+pi*(n.i%3*.34+2.9),s=n.seat,r=n.action,a=r==="pool",o=r==="sleep",l=r==="dance",c=r==="sing",h=r==="sit"||r!=="idle"&&!!s?.ride;(r==="tuk"||r==="dino")&&s?.ride?.g&&(n.angle=Math.PI/2+(r==="dino"?_o:s.ride.g.parent).rotation.y);let u=n.body,f=s?.ride?1:Math.min(1,t*4),p=n.next?(u.userData.shoe===19?.19:.49)*Math.sin(n.phase):0;r==="idle"&&!n.leaving&&(e.y=as(e.x,e.z)),s&&r!=="idle"&&!n.next&&!n.path.length&&e.lerp(new U(s.x,s.height,s.z),f),u.rotation.x+=((a?1.24*Math.cos(pi*.54+n.i):o?-Math.PI/2:0)-u.rotation.x)*f,u.rotation.y+=Math.atan2(Math.sin(n.angle-u.rotation.y),Math.cos(n.angle-u.rotation.y))*f,u.rotation.z=l?.24*Math.sin(i):c?.08*Math.sin(i):0,n.poseY=u.position.y=l?.32*Math.abs(Math.sin(i)):o?.025*Math.sin(i):Math.abs(p)*.12;for(let v=0;v<2;v++){let g=v?1:-1;n.legs[v].rotation.x=a?.28*g*Math.sin(i*3):h?-1.46:l?.48*Math.sin(i)*g:p*g,n.arms[v].rotation.x=a?i*2+v*Math.PI:c&&v?-1.96:h?-.54+.14*Math.sin(i):l?-.72:-p*g,n.arms[v].rotation.z=l?g*(1.44+.97*Math.sin(i+g)):0}n.wave>performance.now()&&(n.arms[1].rotation.z=2.3+.42*Math.sin(performance.now()/90));let m=o?"Z\u1DBB \u1DBB":c?"\u266B":l?"\u266A":"";n.icon.textContent!==m&&(n.icon.textContent=m),m&&Nn(n.icon,e.x+1.15,e.y+(o?1:1.96)+.22*Math.sin(i),e.z)}function c_(n,t){let e=n.root.position;if(He===n){n.seat?.ride&&So(n,t);return}if(n.wait-=t,n.leaving)n.seat?.ride&&e.set(n.cell.x,.09,n.cell.z),e.lerp(new U(n.cell.x,.09,n.cell.z),Math.min(1,t*4)),an(e,n.cell)<.05&&(n.leaving=!1,Ni(n),n.wait=n.manual?0:4+Math.random()*14);else if(n.wait<=0)if(n.action!=="idle")n.action="idle",n.leaving=!0;else{if(!n.next&&!n.path.length&&(n.manual?md(n):l_(n)),!n.next&&n.path.length){let i=n.path.shift();i.owner||i.station?.owner&&i.station.owner!==n?(n.path=Hh(n.cell,n.goal),n.path.length||(Ni(n),n.wait=n.manual?1:4+Math.random()*10)):(n.next=i,i.owner=n)}if(n.next){let i=n.next,s=an(i,e),r=Math.min(1,t*(n.manual?6.5:n.speed)/Math.max(s,.001));n.angle=Math.atan2(i.x-e.x,i.z-e.z),e.x+=(i.x-e.x)*r,e.z+=(i.z-e.z)*r,n.phase+=t*n.speed*4,r===1&&(n.cell.owner=null,n.cell=i,n.next=null,n.path.length||(n.manual&&!n.goal?n.wait=0:nl(n)))}}So(n,t)}var cs=window.hubData.profiles.length?window.hubData.profiles:Array.from({length:54},(n,t)=>({name:"",look:t})),Ns=tn.filter((n,t)=>n.ride?n.kind==="bench"?t%3===0:!1:n.kind==="sit"?t%3===0:t%2===0);function od(n,t){return n.station||n.owner||Do.some(e=>Math.abs(n.x-e)<5)||Math.abs(n.x-135)<3&&n.z>32&&n.z<58?!1:[Math.abs(n.x)<29&&n.z<26,n.x<-39&&n.x>-99&&n.z<27,n.x>39&&n.x<99&&n.z<27,n.x>105&&Math.abs(n.z)>4&&n.z<30,n.z>=31&&Math.abs(n.x)<91,n.x>106&&n.z>57,n.x<-107&&n.x>=-168&&n.z<26][t]}for(let n=Ns.length-1;n>0;n--){let t=Math.floor(Math.random()*(n+1));[Ns[n],Ns[t]]=[Ns[t],Ns[n]]}for(let[n,t]of cs.entries())ad(n,t);function ad(n,t){let e=wn.filter(o=>od(o,[0,3,2,4,1,5,2,6][n%8])),i=is(e);if(!i)return;for(let o=0;o<26;o++){let l=is(e);if(Re.every(c=>Math.hypot(c.cell.x-l.x,(c.cell.z-l.z)*.7)>3)){i=l;break}}let s=n>=8&&n<8+Ns.length?Ns[n-8]:null;s&&(i=s.gate),Gx(t.name||"",n);let r=Re.at(-1);r.body.scale.setScalar(t.manager?1.78:1.5),r.root.position.set(i.x,.09,i.z),i.owner=r,Object.assign(r,{cell:i,home:i,wait:n<6?n*2:12+Math.random()*95,path:[],speed:.88+Math.random()*.88,angle:Math.random()-.5,phase:Math.random()*6,profile:t}),r.action="idle",r.icon=add(Zt,"span","","activity"),s&&(Gh(r,s),nl(r),r.wait=s.kind==="sit"?40+Math.random()*135:22+Math.random()*70,So(r,1)),r.tag.tabIndex=-1;let a=r.hit=add(Zt,"button","","hit"+(t.scale>1?" big":""));a.setAttribute("aria-label",t.name||"Office character"),a.onclick=r.tag.onclick=()=>d_(r),a.onfocus=a.onpointerenter=()=>{t.name&&r.tag.classList.add("active")},a.onblur=a.onpointerleave=()=>r.tag.classList.remove("active")}var dn=matchMedia("(prefers-reduced-motion: reduce)").matches,il=!0,Sh=0;function Ne(n){jx(n),window.rideLens?.(n),window.animateZone?.(n),n&&No(n),window.japanTick?.(n),rd();for(let t of Re){t.liveGate?t.root.position.set(t.liveGate.x,.15,t.liveGate.z):t.sharedSeat?So(t,n):n&&!t.play&&!t.parked&&c_(t,n),window.animatePlayer?.(t,n),window.dressTick&&window.dressTick(t),window.jpPose?.(t);let{x:e,y:i,z:s}=t.root.position,[r,a]=rs(e,i,s),o=!t.root.visible||r<0||r>100||a<0||a>105;t.hit.hidden=t.tag.hidden=t.icon.hidden=o,!o&&(Nn(t.hit,e,i,s),Nn(t.tag,e,i+(t.action==="sleep"&&!t.play?1.85:2.58*t.body.scale.x+t.body.position.y),s))}He?(ss.visible=!0,ss.position.copy(He.root.position),ss.position.y+=.12):ss.visible=!1,Zt.route&&Zt.route(),cd(),Io.render(ne,me),window.newYearFrame?.(n)}function ld(n){requestAnimationFrame(ld),!(!il||dn||document.hidden||n-Sh<(window.frameMS||50))&&(Ne(Math.min(.12,(n-Sh)/1e3)),Sh=n)}new IntersectionObserver(([n])=>il=n.isIntersecting).observe(Gt);Io.setSize(innerWidth<700?1536:2048,innerWidth<700?768:1024,!1);var h_=new Ra(.63,18),u_=new ti({color:4666142,transparent:!0,opacity:.19,depthWrite:!1});for(let n of Re){let t=new be(h_,u_);t.rotation.x=-Math.PI/2,t.position.y=.018,t.scale.setScalar(n.body.scale.x*.92),n.root.add(t)}var ss=new be(new Ia(.89,1.19,36),new ti({color:16764967,side:Rn,depthTest:!1,transparent:!0,opacity:.95}));ss.rotation.x=-Math.PI/2;ss.renderOrder=100;ne.add(ss);Zt.classList.add("labels");var Ya=0;function cd(){if(!Zt.classList.contains("labels")||performance.now()-Ya<110)return;Ya=performance.now();let n=Zt.clientWidth,t=Zt.clientHeight,e=[],i=Re.filter(s=>!s.tag.hidden).map(s=>({a:s,x:parseFloat(s.tag.style.left)*n/100,y:parseFloat(s.tag.style.top)*t/100,w:s.tag.offsetWidth,h:s.tag.offsetHeight}));for(let{a:s,x:r,y:a,w:o,h:l}of i.sort((c,h)=>c.y-h.y)){let c=Math.max(1,Math.min(n-o-1,r-o/2)),h=Math.max(1,a-l),u=1/0;for(let f of[0,-1,1,-2,2,-3,3,-4,4])for(let p of[0,-.52,.52,-1,1]){let m=Math.max(1,Math.min(n-o-1,r-o/2+p*o)),v=Math.max(1,Math.min(t-l-1,a-l+f*(l+2))),g=Math.abs(m+o/2-r)+Math.abs(v+l-a)*1.4;g>=u||(e.some(d=>m<d.r+1&&m+o>d.l-1&&v<d.b+1&&v+l>d.t-1)&&(g+=3e3),i.some(d=>d.x>m-n*.008&&d.x<m+o+n*.008&&d.y+n*.008>v&&d.y+n*.008<v+l)&&(g+=80),g<u&&(c=m,h=v,u=g))}e.push({l:c,t:h,r:c+o,b:h+l}),s.tag.style.transform="translate("+(c-r)+"px,"+(h-a)+"px)"}}Ne(0);requestAnimationFrame(ld);var Pn=Nt("stage"),fs=Nt("dept");if(!cs.some(n=>n.name))for(let n of["find","names","dept"])Nt(n).hidden=!0;var ve=0,Ce=-1,ae=1,bn=2,Gn=null,Fs=!0,wo=0,wh=(n,t)=>Math.max(-Math.max(0,t),Math.min(Math.max(0,t),n)),hd={left:-342,right:170,top:26,bottom:-86.8};function Wh(){let{left:n,right:t,top:e,bottom:i}=hd;return 68/Math.min(t-n,(e-i)*bn)}function li(n=!0){ae=Math.max(Wh(),ae);let t=68/ae,e=t/bn,{left:i,right:s,top:r,bottom:a}=hd;ve=Math.max(i+t/2,Math.min(s-t/2,ve)),Ce=Math.max(a+e/2,Math.min(r-e/2,Ce)),window.loadZones?.(ve,t),Object.assign(me,{left:ve-t/2,right:ve+t/2,top:Ce+e/2,bottom:Ce-e/2}),me.updateProjectionMatrix(),Gs(),Ya=-200,Zt.style.setProperty("--unit",Gt.clientWidth/t+"px"),Zt.classList.toggle("far",t>108);let o=Math.abs(ve)<59&&Ce<-44?12:ve<-170?Ce<-15?ve<-274?10:8:ve<-274?7:ve<-209?9:11:ve<-102&&Ce<-21?6:Ce<-19?ve>102?4:2:ve>102?3:ve<-102?5:Wa(ve);for(let l of document.querySelectorAll("[data-zone]"))l.setAttribute("aria-pressed",t<150&&+l.dataset.zone===o);n&&Ne(0)}function ln(){window.unhookRide?.(),wo++,Gn=null}function je(n,t,e,i=!1){ln();let s=wo,r=performance.now(),a=ve,o=Ce,l=ae,c=68/(i?e:document.body.classList.contains("mobileWorld")?Math.min(e,24):Math.min(e,Math.max(24,bn*39)));function h(u){if(s!==wo)return;let f=Math.min(1,(u-r)/Math.min(1900,500+Math.hypot(n-a,t-o)*10)),p=dn?1:f*f*(3-2*f);ve=a+(n-a)*p,Ce=o+(t-o)*p,ae=l+(c-l)*p,li(),p<1&&requestAnimationFrame(h)}h(r)}function ud(){ln(),ae=Wh(),li()}function ps(){let n=innerHeight-(document.body.classList.contains("mobileWorld")?55:0)-Nt("arcade").offsetHeight-[".districts",".tools",".caption"].reduce((s,r)=>s+Pn.querySelector(r).offsetHeight,4),t=Gt.clientWidth,e=document.fullscreenElement||Pn.classList.contains("expanded")?n:t<760?Math.min(n,innerHeight*.58):t/2;Gt.style.height=Math.max(170,e)+"px",e=Gt.clientHeight,bn=t/e;let i=Math.min(window.detailRatio||1.55,1900/t,1100/e);Io.setSize(Math.round(t*i),Math.round(e*i),!1),Zt.style.width||(Zt.style.width=Zt.style.height="100%",ae=Math.max(1,68/(35*bn))),typeof window.reframeJapan=="function"&&window.reframeJapan(),li()}new ResizeObserver(ps).observe(Gt);new ResizeObserver(ps).observe(Nt("arcade"));window.addEventListener("resize",ps);ps();function sl(n,t=Gt.clientWidth/2,e=Gt.clientHeight/2){ln();let i=ae;ae=Math.min(5,Math.max(Wh(),n));let s=68/i-68/ae;ve+=s*(t/Gt.clientWidth-.5),Ce-=s*(e/Gt.clientHeight-.5)/bn,li()}Gt.addEventListener("wheel",n=>{n.preventDefault();let t=Gt.getBoundingClientRect();sl(ae*Math.exp(-n.deltaY*.0016),n.clientX-t.left,n.clientY-t.top)},{passive:!1});Nt("fit").onclick=ud;Nt("plus").onclick=()=>sl(ae*1.35);Nt("minus").onclick=()=>sl(ae/1.35);Nt("names").onclick=()=>Nt("names").setAttribute("aria-pressed",Zt.classList.toggle("labels"));Nt("names").addEventListener("click",()=>{Ya=-200;for(let n of Re)n.tag.style.transform="";cd()});function fd(){Nt("pause").textContent=dn?"Play":"Pause"}fd();Nt("pause").onclick=()=>{dn=!dn,fd()};Nt("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():Pn.requestFullscreen?await Pn.requestFullscreen():(Pn.classList.toggle("expanded"),Nt("full").textContent=Pn.classList.contains("expanded")?"Exit":"Fullscreen"),ps()};document.onfullscreenchange=()=>{ps(),Nt("full").textContent=document.fullscreenElement?"Exit":"Fullscreen"};var Ui=new Map,di=!1;Gt.onpointerdown=n=>{if(n.target.closest(".jpRow,.jpTitle,.boutique,.rideStrip")){di=!1;return}if(n.target.closest("#findMeNow,#quitRide")){di=!1;return}di=Ui.size>0,di&&(_n=null),Ui.set(n.pointerId,n),n.target.setPointerCapture(n.pointerId)};Gt.onpointermove=n=>{let t=Ui.get(n.pointerId);if(!t)return;let e=n.clientX-t.clientX,i=n.clientY-t.clientY;if(!di&&Math.hypot(e,i)<4)return;if(di=!0,_n&&Ui.size===1){ln();let r=Zt.getBoundingClientRect();Os.hidden=!1,Os.style.left=n.clientX-r.left+"px",Os.style.top=n.clientY-r.top+"px",Os.textContent=_n.name;return}let s=[...Ui.values()].find(r=>r!==t);if(s){let r=o=>Math.hypot(o.clientX-s.clientX,o.clientY-s.clientY),a=Gt.getBoundingClientRect();sl(ae*r(n)/Math.max(1,r(t)),(n.clientX+s.clientX)/2-a.left,(n.clientY+s.clientY)/2-a.top)}else ln(),ve-=e*68/ae/Gt.clientWidth,Ce+=i*68/ae/Gt.clientWidth,li();Ui.set(n.pointerId,n)};Gt.onpointerup=Gt.onpointercancel=n=>Ui.delete(n.pointerId);Gt.addEventListener("click",n=>{di&&n.detail&&n.stopPropagation()},!0);function dd(n){let t=n.root.position;gd(n),je(t.x,-.6*t.z,43),n.hit.focus({preventScroll:!0}),n===ee()&&(n.wave=performance.now()+3200)}function Za(n){window.club.profile(n)}function pd(){openPanel(),add(content,"h2","Find a colleague");let n=add(content,"input");n.placeholder="Search by name";let t=add(content,"div");t.id="results",n.oninput=()=>{t.replaceChildren();for(let e of Re.filter(i=>i.name&&(!fs.value||i.profile.department===fs.value)&&i.name.toLowerCase().includes(n.value.toLowerCase()))){let i=add(t,"button",e.name);i.onclick=()=>{dialog.close(),dd(e)}}t.children.length||add(t,"p","No matching published profiles.")},n.oninput(),n.focus()}fs.append(new Option("All departments",""));for(let n of hubData.departments)fs.append(new Option(n,n));fs.onchange=()=>fs.value?pd():ud();Nt("find").onclick=pd;var zs=Pn.querySelector(".caption span"),Uo="Double-tap to walk \xB7 Drag to teleport \xB7 Drop on a ride to play",Dh;function Fi(n){clearTimeout(Dh),zs.textContent=n,Dh=setTimeout(()=>zs.textContent=He?He.name+" \xB7 Select a destination":Uo,7500)}zs.textContent=Uo;function md(n){let t=n.manual,e=t.ride,i=tn.filter(s=>!s.owner&&(!s.gate.owner||s.gate===n.cell)&&(e?s.kind===e:s.ride?!1:an(t,s)<(s.kind==="sleep"&&t.z>21&&t.z<28?14:3.4))).sort((s,r)=>an(t,s)-an(t,r));for(let s of[...i.map(r=>r.gate),...wn.filter(r=>!r.owner&&!r.station?.owner).sort((r,a)=>an(t,r)-an(t,a)).slice(0,24)]){let r=dn?[s]:Hh(n.cell,s);if(!(!r.length&&s!==n.cell)){t.z>21&&t.z<28&&t.x<-10&&t.x>-30&&!i.includes(s.station)&&Fi("Beds are busy. Resting nearby."),e&&!i.includes(s.station)&&Fi("No free seat \xB7 heading to the nearest path"),i.includes(s.station)&&Gh(n,s.station),n.path=r,n.goal=s,r.length||nl(n);return}}n.manual=null,n.wait=5,Fi("No clear route. Choose another spot.")}function rl(n,t){if(!n||n!==ee())return;let e=Zt.getBoundingClientRect(),i=(t.clientX-e.left)/e.width,s=(t.clientY-e.top)/e.height;if(!t.ride&&!t.dest&&(i<0||i>1||s<0||s>1))return;let r=rs(0,0,0)[1],a=rs(0,0,1)[1];if(t.dest){ri(),$e("jump","",t.dest);return}let o={x:me.left+i*(me.right-me.left),z:(s*100-r)/(a-r)};if(t.walk){dn&&Nt("pause").click(),ri(),$e("move","",o);return}n.manual=o;let{x:l,z:c}=n.manual;if(!t.ride&&window.dropPlay?.(n,l,c,t)){n.manual=null;return}Math.abs(l+84)<12&&Math.abs(c+6)<5?n.manual.ride="ship":Math.abs(l+52)<12&&Math.abs(c+8)<7?n.manual.ride="coaster":Math.abs(l+83)<9.5&&Math.abs(c-16)<7?n.manual.ride="pool":Math.abs(l+53)<10.5&&Math.abs(c-15)<7.5&&(n.manual.ride="cars"),l>107&&Math.abs(c)<3&&(n.manual.ride="tuk"),Math.abs(l-13.5)>3&&Math.abs(l-135)>3&&c>Bi(l)&&c<os(l)+6&&(n.manual.ride="boat");let h=tn.filter(m=>m.ride?.g).map(m=>{let[v,g]=rs(m.x,m.height+.6,m.z);return{s:m,d:Math.hypot(v/100-i,(g/100-s)/bn)*68/ae}}).sort((m,v)=>m.d-v.d)[0];h&&h.d<(["boat","tuk"].includes(h.s.kind)?3.5:2.2)&&(n.manual.ride=h.s.kind,n.manual.preferred=h.s),t.ride&&(n.manual.ride=t.ride),n.manual.ride==="boat"&&!n.manual.preferred&&(n.manual.preferred=tn.filter(m=>m.kind==="boat").sort((m,v)=>Math.abs(m.x-l)-Math.abs(v.x-l))[0]);let u=n.manual.ride,f=n.manual.preferred;if(n.manual=null,ri(),u)return Xn(u,f?tn.filter(m=>m.kind===u&&m.ride?.g).indexOf(f):void 0);ln();let p=n.pendingDrop={x:l,z:c};$e("jump","",p).finally(()=>{n.pendingDrop===p&&(n.pendingDrop=null)})}function f_(n,t){n.parked=!1,n.manual=t;let e=n.manual.ride;n.wait=0,n.path=[],n.goal=null,n.action==="idle"&&!n.leaving&&Ni(n),n===ee()&&(He=null,ln(),zr=n,Fs&&(Gn=n)),dn&&(n.next&&(n.next.owner=null,n.next=null),Ni(n),n.action="idle",n.leaving=!1,md(n),n.goal&&(n.cell.owner=null,n.cell=n.goal,n.cell.owner=n,n.path=[],n.root.position.set(n.cell.x,.09,n.cell.z),nl(n)),So(n,1),Gn&&No(1),Ne(0)),zs.textContent===Uo&&Fi(n.name+" \xB7 "+(e?Oi[e]:"Destination selected")+(dn?"":" \xB7 On the way")),Ne(0)}document.addEventListener("keydown",n=>{n.key==="Escape"&&(He=null,Gt.classList.remove("choosing"),zs.textContent=Uo)});var Os=add(Zt,"span","","destination"),Vf=0,ka=null;function ri(){He=null,ss.visible=!1,Gt.classList.remove("choosing"),zs.textContent=Uo,Ne(0)}function d_(n){if(dialog.open)return;if(n!==ee()){ri(),Za(n);return}let t=performance.now();if(ka===n&&t-Vf<570){ka=null,ri(),Za(n);return}ka=n,Vf=t,gd(n),window.focusPlayerGame?.(n)}function gd(n){n===ee()&&(ln(),clearTimeout(Dh),He=n,Gt.classList.add("choosing"),zs.textContent=n.name+" \xB7 Select a destination or press Esc",Ne(0))}Gt.addEventListener("pointerdown",n=>{_n=Ui.size===1?Re.find(t=>t===ee()&&(t.hit===n.target||t.tag===n.target)):null,Ui.size>1&&(Os.hidden=!0)});Gt.addEventListener("pointerup",n=>{if(Os.hidden=!0,_n&&di){if(ed(n)){_n=null,Xn("dino");return}let t=p_(n);if(t!=null){_n=null,Xn("boat",t);return}let e=document.elementFromPoint(n.clientX,n.clientY)?.closest("[data-play]");if(e){window.joinPlay(_n,e.dataset.play),_n=null;return}let i=document.elementFromPoint(n.clientX,n.clientY)?.closest(".ride"),s=i&&Object.keys(Oi).find(r=>i.textContent.startsWith(Oi[r]));s?xd(_n,s):rl(_n,n)}_n=null});Gt.addEventListener("click",n=>{if(!n.target.closest("button")&&!di){if(window.pickSushi?.(n))return;ed(n)?Xn("dino"):H_(n)}});Gt.addEventListener("pointercancel",()=>{_n=null,Os.hidden=!0,Xh()});var Uh=tn.filter(n=>n.kind==="boat"),To=Uh.filter((n,t)=>t%2===0).map((n,t)=>{let e=add(Zt,"span","Board \u2193","boardHere");return e.hidden=!0,e});function Xh(){for(let n of To)n.hidden=!0}function p_(n){let t=1/0,e;for(let i=0;i<To.length;i++){let s=To[i];if(s.hidden)continue;let r=s.getBoundingClientRect(),a=Math.hypot(n.clientX-r.x-r.width/2,n.clientY-r.y-r.height/2);a<t&&a<Math.max(43,Gt.clientWidth*3.8*ae/68)&&(t=a,e=i*2)}return e}window.drawLanding=()=>{if(!_n||!di){Xh();return}for(let n=0;n<To.length;n++){let t=Uh[2*n],e=Uh[2*n+1],i=To[n];i.hidden=!1,Nn(i,(t.x+e.x)/2,t.height+.5,(t.z+e.z)/2)}};Gt.addEventListener("pointermove",()=>window.drawLanding());Gt.addEventListener("pointerup",Xh);document.querySelectorAll("[data-zone]").forEach(n=>n.onclick=()=>Je(+n.dataset.zone));document.addEventListener("keydown",n=>{n.key==="Escape"&&ri()});Gt.addEventListener("dblclick",n=>{let t=Re.find(e=>e.hit===n.target||e.tag===n.target);t&&!dialog.open&&(ri(),Za(t))});var Oi={dino:"Dino Express",tuk:"Tuk-tuk",ship:"Pirate Ship",coaster:"Roller coaster",pool:"Swimming Pool",cars:"Bumper Cars",boat:"River boat"};function xd(n,t){n===ee()&&ol(t)}function ol(n){Xn(n)}for(let n of Fr){let t=n.node.textContent==="Chao Phraya"?"boat":Object.keys(Oi).find(i=>Oi[i]===n.node.textContent);if(!t)continue;let e=n.node;n.node=add(Zt,"button",Oi[t]+" \u2197","gate ride"),e.remove(),n.node.dataset.ride=t,n.node.onclick=()=>ol(t),t==="boat"&&(n.x=0,n.z=Bi(0))}Gs();var zr=null,ja=[["Office",0,0],["Shopping District",-136,0],["Coffee Corner",-22,-15],["Swimming Pool","pool"],["Pirate Ship","ship"],["Roller Coaster","coaster"],["Bumper Cars","cars"],["Zoo",59,0],["Chinatown",136,8],["Night Market",135,66],["Tuk-tuk","tuk"],["Riverside",0,35],["River Boat","boat"],["Music Room",18,25.5],["Nap Room",-19.5,24],["Garden Walk",-190.5,-3],["Riverwalk Bridge",-102,31.5],["Shopping Arcade",-135,25.5],["Playground Bridge",-169.5,25.5],["Games Boulevard",-241.5,25.5],["Dino Express","dino"],["Little Japan",0,118.5],["Japan Bridge",13.5,45],["Food Street",-35,97],["Festival",35,118.5]];for(let[n,[t]]of ja.entries())Nt("go").add(new Option(t,n));Nt("go").onchange=n=>{if(!ja[+n.target.value])return;let[,t,e]=ja[+n.target.value];if(n.target.selectedIndex=0,He=ee(),!He)return Fi("Use your personal link to move");typeof t=="string"?xd(He,t):rl(He,{dest:{x:t,z:e}})};Nt("follow").onclick=n=>{Fs=!Fs,Gn=Fs?He||zr:null,n.target.textContent=Fs?"Follow \u2713":"Follow",n.target.setAttribute("aria-pressed",Fs),Gn&&(wo++,No(1),Ne(0))};function No(n){if(!Gn)return;let t=Gn.root.position,e=Math.min(1,n*6);ve+=(t.x-ve)*e,Ce+=(-.6*t.z+.8*t.y-Ce)*e,ae+=(Math.max(ae,1)-ae)*e,li(!1)}var Cr=document.createElementNS("http://www.w3.org/2000/svg","svg");Cr.innerHTML='<polyline stroke="#ffc635" stroke-width="4" stroke-dasharray="6 6" fill="none"/><circle r="8" stroke="#ffda55" stroke-width="4" fill="#812b3d"/>';Zt.append(Cr);Zt.route=()=>{let n=zr;if(Cr.style.display=n?.manual?"block":"none",!n?.manual)return;let t=[n.root.position,n.next,...n.path,n.goal||n.manual].filter(Boolean).map(e=>{let[i,s]=rs(e.x,e.y||as(e.x,e.z)+.1,e.z);return[i*Zt.clientWidth/100,s*Zt.clientHeight/100]});Cr.firstChild.setAttribute("points",t.join(" ")),Cr.lastChild.setAttribute("cx",t.at(-1)[0]),Cr.lastChild.setAttribute("cy",t.at(-1)[1])};function m_(n,t,e,i,s){let r=e<7?[20,8,13,12,15,7,11][e]:e,a={7:.46,8:.32,9:.36,10:.37,11:.42,12:.22,13:.17,14:.3,19:.23,20:.085}[r]??.14;n.userData.lift=a,n.userData.shoe=r;let o=[16135268,16749603,16770650,5561233,3455742,10447094];for(let l of[-1,1]){let m=function(g,d,_,b,M,P,E,C=.03){return k(h,g,d,_,b,M,P,E,C)},v=function(g,d){let _=g.material.clone();return _.emissive.setHex(d),_.emissiveIntensity=.9,g.material=_,s.push(b=>_.emissiveIntensity=.8+.4*Math.cos(4*b)),g},c=n.children[l===1?2:0];c.children[1].visible=!1;let h=t(c);h.position.x=l*.055;let u=-.6-a,f=r===8?.382:r===11?.5:r===15?.53:.44,p=r===15?.95:r===20?.73:.84;if(r<=10){let g=r===7?.235:.068,d=r===7?.24:.075;if(m(0,-.46,-.11,f,.26,.32,i,.09),m(0,u+(-.48-u)/2,-.17,g,-.48-u,.103,r===9?dt:Q),m(0,u+.03,-.17,g+.038,.06,.14,dt),m(0,u+d/2,.34,f+.032,d,.43,r===7?Q:i),m(0,u+d+.075,.32,f,.17,.44,i,.08),m(0,(u+d-.48)/2,.075,f,.125,.51,i).rotation.x=.56,m(0,-.29,-.015,.375,.075,.43,i),r>=9)for(let _=-1;_<=1;_++)v(m(_*.12,u+.28,.41,.107,.129,.13,r===9?dt:12450815,0),r===9?16762186:10349823).rotation.z=.78}else{let g=r===11?.35:r===14?.23:r===19?.09:.105,d=u+g;if(m(0,u+g/2,.13,f,g,p,r===17?o[4]:r===18?W:Q,.05),m(0,d+(-.34-d)/2,.11,f,-.34-d,p-.03,i,.09),[11,12,14,19].includes(r)){let _=r===12?.94:r===19?.43:.71;m(0,-.46+_/2,0,.382,_,.446,i),m(0,-.46+_,0,.402,.1,.48,r===12?Q:dt)}if(r===14||r===13)for(let _=0;_<2;_++)v(m(0,d+_*.15,.13,f+.024,.055,p+.02,_?16730621:4653055),_?16720623:64255);if(r===17)for(let _=0;_<6;_++)m(0,d+.045+_*.053,.13,f+.02,.055,p+.02,o[_]);if(r===15||r===16||r>20){m(0,-.32,.405,f,.355,.39,i,.13);for(let _ of[-1,1])m(.103*_,-.31,.607,.065,.086,.05,Q),r!==15&&m(_*.17,-.146,.39,.145,r===21?.42:.16,.14,r===21?i:Q,.065);if(m(0,-.425,.65,r===15?.38:.13,.096,.16,r===15?16740892:Q),r===22)for(let _=-1;_<=1;_++)m(.12*_,-.134,.39,.045,.042,.19,Q)}if(r===18)for(let _=0;_<5;_++)m(Math.sin(_*2)*.148,-.39,.11+_*.18-.31,.37,.36,.36,16121855,.17);if(r===19){h.children.forEach(_=>_.position.y+=.14);for(let _ of[-1,1])for(let b of[-1,1])m(_*.18,u+.108,.12+b*.245,.13,.216,.216,dt,.06)}if([13,19,20].includes(r))for(let _=0;_<3;_++)m(0,-.332,.035+_*.096,.29,.035,.032,r===20?11503702:W);r===20&&m(0,-.495,.45,.405,.19,.09,2955028,.05)}}}window.cast=Re;var Lt=window.club;function g_(n){n.userData.lift=0,n.userData.shoe=-1;for(let e of[0,2])n.children[e].children[1].visible=!n.children[e].getObjectByName("moonBoot");let t=[];n.traverse(e=>{e.name==="garment"&&t.push(e)});for(let e of t)e.removeFromParent()}function _d(n,t,e){if(g_(n),n.getObjectByName("moonSkirt")){let f=Object.values(t).filter(Boolean).map(p=>Number((p.base||p.id).slice(1).split("-")[0]));n.getObjectByName("moonBow").visible=!f.includes(0)&&!f.includes(7),n.getObjectByName("moonSkirt").visible=!f.includes(1)&&!f.includes(7),n.getObjectByName("moonPony").visible=!f.includes(6);for(let p of[0,2]){let m=n.children[p];m.getObjectByName("moonBoot").visible=!f.includes(2);for(let v of["moonShaft","moonTrim"])m.getObjectByName(v).visible=!f.includes(2)&&!f.includes(1)&&!f.includes(7);n.children[p+1].getObjectByName("moonCuff").visible=n.getObjectByName("moonBow").visible}}let i=f=>{let p=xt(f,0,0,0);return p.name="garment",p},s=i(n),r=(...f)=>k(s,...f),a=[],o=n.children.slice(0,4),l=f=>{for(let p of[-1,1]){let m=xt(s,p*.32,1.1,-.39);for(let v=0;v<6;v++)k(m,p*(.27+v*.14),.04+v*.115,0,.2,1.14-v*.075,.14,v%2?f:16771766).rotation.z=-p*.48;a.push(v=>m.rotation.y=p*(.24+Math.sin(v*4)*.45))}};function c(f){r(0,2.16,0,1.13,.24,.93,f);for(let p=-2;p<=2;p++)r(p*.22,2.34,.38,.14,p%2?.25:.46,.13,f);r(0,2.26,.5,.18,.18,.12,8645119).rotation.z=.78}function h(f,p){for(let m=0;m<4;m++)r(0,.68-p*m/4,0,.82+m*.12,p/4+.04,.64+.09*m,m===3?dt:f)}function u(f){r(0,.69,-.53,1.2,1.5,.12,f).rotation.x=.19,r(0,1.26,-.35,1.21,.24,.44,dt)}for(let f of Object.values(t)){if(!f)continue;let[p,m]=(f.base||f.id).slice(1).split("-").map(Number),v=parseInt(f.color.slice(1),16),g=2367530;if(p===0||p===7){r(0,.91,0,.75,.7,.53,v);for(let d of[-1,1])k(i(o[d<0?1:3]),0,-.14,0,.25,m===5?.25:.5,.36,v);if([0,1,4,7].includes(m)||p===7){for(let d of[-1,1])r(d*.12,1.08,.3,.13,.36,.05,m===1?Q:W).rotation.z=.47*d;r(0,.94,.345,.075,.33,.06,pe),r(0,1.13,.36,.12,.11,.06,dt).rotation.z=.785;for(let d=0;d<3;d++)r(.12,.68+d*.11,.29,.043,.043,.04,dt)}if(p===0){if(m===1&&r(0,.47,-.32,.8,.71,.12,v),[3,9,10,11].includes(m)&&h(v,m===11?.36:.65),m===4&&r(-.21,1.05,.31,.19,.07,.05,dt),(m===2||m===5)&&r(.17,.94,.3,.2,.18,.05,W),m===6||m===8)for(let d=-2;d<=2;d++)r(.13*d,.9,.3,.064,.62,.05,W).rotation.z=m===8?.35:0;m>=9&&r(0,.8,.33,.83,.15,.09,15974253)}else{if([0,1,7,10].includes(m)&&u(m===7?pe:v),m<2&&c(dt),[1,3,9,10].includes(m)&&h(v,.62),m===2&&(r(0,2.11,0,1.47,.23,1,Q),r(0,2.29,0,.84,.33,.72,Q),r(.19,1.58,.45,.28,.25,.1,Q)),m===3)for(let d=0;d<6;d++)r(0,2.14+.13*d,0,1.27-d*.2,.15,1.18-d*.19,v);if(m===4){r(0,2,0,1.15,.5,1.1,Ke);for(let d=0;d<5;d++)r(0,.7+d*.32,-.49,.26,.32,.46,dt).rotation.x=.6;r(0,1.78,.55,1,.23,.33,Ke)}if([5,8].includes(m)&&(r(0,1.7,0,1.17,1.08,1,W),r(0,1.68,.52,1.04,.63,.15,m===5?3438746:Q),r(0,1.77,.61,.79,.08,.02,9169151)),m===6&&(l(W),r(0,2.48,0,.86,.08,.65,dt)),m===9&&r(0,1.59,.47,1,.2,.1,dt),m===11){for(let d=0;d<6;d++)r(.026*d*d,2+d*.14,0,1-d*.15,.2,.85-d*.1,dt);r(0,.53,0,1,.84,.78,dt)}}}else if(p===2)m_(n,i,m,v,a);else if(p===1)if(p===1&&(m===4||m===6))h(v,m===4?.56:.29);else for(let d of[0,2]){let _=i(o[d]),b=p===1&&m>=3?.41:.337;p===1?(k(_,0,m===2?-.1:-.22,0,b,m===2?.29:.51,.41,v),m===5&&k(_,0,-.39,.03,.46,.19,.48,v),m===1&&k(_,0,-.25,.225,.26,.04,.02,W)):(k(_,0,-.49,.06,.36,.23,.51,v),k(_,0,-.58,.06,.37,m===5?.19:.063,.52,m===2?W:Q),m===1&&k(_,0,-.65,-.1,.16,.21,.13,v),m===3&&k(_,0,-.31,0,.37,.46,.42,v),m>=2&&k(_,0,-.43,.23,.33,.085,.21,m===6?dt:W))}else if(p===3){for(let d of[-1,1])r(d*.23,1.58,.457,.49,.31,.1,v).rotation.z=d*(m%3)*.22,r(.18*d,1.58,.53,.135,.105,.04,Q),[1,2,6].includes(m)&&(r(d*.48,2.09,.1,.32,m===1?.32:.65,.25,v,.12).rotation.z=-d*.34),(m===6||m===0)&&(r(d*.56,1.74,.45,.2,.55,.1,dt).rotation.z=-d*.62);m===3&&r(0,1.96,0,1.17,.61,1,v),m===4&&r(.13,1.39,.47,.34,.22,.09,v)}else if(p===4||p===5){if(f.slot==="head"&&(m===6?c(dt):(r(0,2.07,0,m===8?1.65:1.33,.12,1.17,v),r(0,2.27,0,1,.38,.86,v),r(0,2.2,0,1.03,.11,.91,pe))),f.slot==="mask"&&r(0,1.59,.47,1,m===5?.4:.22,.16,g),f.slot==="ears")for(let d of[-1,1])r(d*.56,1.49,0,.18,p===5?.46:.18,.3,v);if(f.slot==="neck"&&r(0,1.14,.33,.26,.21,.07,dt),f.slot==="hand"){let d=i(o[3]);if(k(d,.22,-.52,.25,.54,.57,.18,v),p===4&&m===5&&(k(d,.45,.18,0,.06,1.86,.06,qt),k(d,.45,1.2,0,1.79,.22,1.38,v)),p===5&&(k(d,.22,-.52,.355,.38,.34,.05,Q),m===0&&k(d,.22,-.79,.55,.8,.08,.61,v),m===3&&k(d,.22,-.52,.43,.28,.28,.2,x_),m===4))for(let _ of[-1,1])k(d,.22+_*.31,-.52,.34,.15,.42,.13,oe)}f.slot==="back"&&(p===4?l(v):r(0,.87,-.47,.83,1,.5,v))}else if(p===6){if(r(0,1.99,0,1.07,.46,.93,v,.16),[0,1,2,6].includes(m))for(let d of[-1,1])r(d*.49,1.55,0,.24,m===2?1.44:.82,.73,v,.11);m===4&&r(0,1.26,.36,.66,.35,.24,v),m===5&&r(0,2.36,0,.22,.74,.9,v)}else if(p===8){if(m===0&&l(dt),m===1&&c(10939130),m===4&&u(pe),m===2||m===5){let d=xt(s,1,.48,0);for(let _=0;_<5;_++)k(d,_*.18,.12*Math.sin(_),0,.32,.36,.4,m===2?dt:W,.11);k(d,0,.1,.21,.07,.07,.04,Q),a.push(_=>d.position.y=.52+.17*Math.sin(_*3))}if(m===3||m===6){m===6&&u(5787053);for(let d=0;d<9;d++){let _=r(0,0,0,.093,.1,.1,dt);a.push(b=>_.position.set(Math.sin(b+d)*.89,(b+d*.32)%2.7,.65*Math.cos(b+d)))}}}}return e&&(r(0,2.32,0,.65,.54,.61,oe),r(0,2.71,0,.27,.28,.26,dt),r(.81,1.6,0,.036,2.3,.036,W),r(.81,2.78,0,.62,.77,.6,pe,.25)),a}var x_=12240334,Lr=new io({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});function yd(){let n=new so,t=new ho(16772564,2.2);return t.position.set(-3,6,7),n.add(t,new co(16774115,12362390,2.15)),n}function vd(n,t){let e=n.body.clone();e.position.set(0,0,0),e.scale.setScalar(1),e.rotation.set(0,0,0);for(let i=0;i<4;i++)e.children[i].rotation.set(0,0,0);return _d(e,t,Lt.born(Lt.uid(n))),e.position.y=e.userData.lift,e}window.paintAvatar=(n,t,e,i)=>{let s=yd(),r=vd(t,e);s.add(r),r.rotation.y=-.43;let a=new es(-1.82,1.82,1.72,-1.72,.1,50);a.position.set(0,2.4,8),a.lookAt(0,1.32,0),Lr.setSize(i*2,i*2,!1),Lr.render(s,a);let o=add(n,"canvas","","portrait");o.width=o.height=i*2,o.style.width=i+"px",o.setAttribute("aria-label",t.name),o.getContext("2d").drawImage(Lr.domElement,0,0)};window.partyRoom=(n,t,e)=>{for(let i=0;i<t.length;i+=6){let f=function(p){!a.isConnected||!dialog.open||(l.forEach((m,v)=>{let g=dn||Math.sin(p*46e-5+v*4)<.72;m.position.y=g?.46:.03+m.userData.lift,m.children[0].rotation.x=m.children[2].rotation.x=g?-1.47:0,m.children[3].rotation.z=dn?0:.3+.31*Math.sin(p*.002+v)}),Lr.setSize(960,486,!1),Lr.render(s,c),a.getContext("2d").drawImage(Lr.domElement,0,0),!dn&&dialog.open&&setTimeout(()=>f(performance.now()),230))},s=yd(),r=add(n,"div","","restaurant"),a=add(r,"canvas"),o=t.slice(i,i+6),l=[];a.width=960,a.height=486;let c=new es(-7,7,3.7,-3.7,.1,60);c.position.set(0,8,14),c.lookAt(0,1.5,0);let h={Beach:ai,Birthday:10832744,Garden:Ke}[e.theme]||pe;k(s,0,-.18,0,24,.36,18,12817768),k(s,0,3,-3.6,22,7,.2,h),Sn(s,0,3.23,-3.3,5.7,1.1,e.id==="china-2027"?["321 \u70E7\u70E4"]:[e.title],"#52121a","#ffde89");for(let p of[-6,-4,4,6]){k(s,p,3.5,-2.9,.85,1.09,.85,oe,.3);for(let m of[-1,1])k(s,p,3.5+m*.54,-2.9,.45,.16,.45,dt)}k(s,0,.86,0,6.6,.25,2.14,8860458,.12);for(let p=-3;p<=3;p++){k(s,p,1,0,.89,.09,1.14,W,.04);for(let m=-1;m<=1;m++)k(s,p+m*.22,1.13,0,.2,.2,.57,[Ke,oe,dt,qt][(p+3)%4]),p<0&&k(s,p+m*.22,1.15,.3,.032,.04,.8,qt)}o.forEach((p,m)=>{let v=vd(p,Lt.wardrobe(Lt.uid(p))),g=[-2,0,2,-4.25,4.25,0][m],d=m<3?-1.46:m===5?2:0;v.position.set(g,v.userData.lift,d),v.rotation.y=-g*.18,s.add(v),l.push(v),k(s,g,.3,d,.96,.6,.87,Q)});let u=add(r,"div","","names");for(let p of o)btn(u,p.name,()=>Lt.profile(p));f(0)}};window.greet=(n,t)=>{dd(n),n.tag.textContent=n.name+" \xB7 "+t,setTimeout(()=>n.tag.textContent=n.name,2600)};Nt("reset").onclick=()=>{ri(),Je(0)};window.dressTick=n=>{if(n.hero){let i=n.body.getObjectByName("moonPony");i&&(i.rotation.z=.014*Math.sin(pi*3))}let t=n.action!=="idle"&&!!n.seat,e=t?n.action==="tuk"?1.02:1.22:n.profile.manager?1.78:1.5;window.magicTick?.(n),n.play&&(n.body.position.y=(n.body.userData.lift||0)*e*(n.play.size??1)*(n.magicScale||1)),n.body.scale.setScalar(e*(n.play?.size??1)*(n.magicScale||1)),n.play||(n.body.position.y=(n.poseY||0)+(t||n.action==="sleep"?0:(n.body.userData.lift||0)*n.body.scale.x)),n.fx?.forEach(i=>i(pi)),n.envelope&&(n.envelope.hidden=n.hit.hidden,Nn(n.envelope,n.root.position.x+1.4,n.root.position.y+e*2.74,n.root.position.z)),n.bubble&&(n.bubble.hidden=n.hit.hidden||!(n.tag.classList.contains("active")||n===He),Nn(n.bubble,n.root.position.x,n.root.position.y+e*2.75+.94,n.root.position.z))};window.updateCast=()=>{for(let n of Lt.all("person").reverse()){let t=Re.find(e=>Lt.uid(e)===n.id);if(!t){let e={...n.data,id:n.id,look:cs.length,scale:1};cs.push(e),ad(cs.length-1,e),t=Re.at(-1)}Object.assign(t.profile,n.data),t.name=t.tag.title=t.tag.textContent=n.data.name,t.tag.classList.toggle("manager",n.data.manager),t.hit.setAttribute("aria-label",t.name),[...fs.options].some(e=>e.value===n.data.department)||fs.add(new Option(n.data.department,n.data.department))}for(let n of Re){let t=Lt.uid(n),e=Lt.wardrobe(t),i=Lt.born(t),s=JSON.stringify([e,i]);Zf(n,Lt.one("expression",t)?.mood||""),n.lookKey!==s&&(n.fx=_d(n.body,e,i),n.lookKey=s),t===Lt.current()&&Lt.unread()?(n.envelope??=add(Zt,"button","","letter"),n.envelope.textContent="\u2709 "+Lt.unread(),n.envelope.onclick=()=>document.getElementById("mail").click()):(n.envelope?.remove(),n.envelope=null);let r=Lt.one("profile",t)?.status;r?(n.bubble??=add(Zt,"span","","bubble"),n.bubble.textContent=r):n.bubble&&(n.bubble.remove(),n.bubble=null)}Ne(0)};window.updateCast();window.startClub();function __(n){let c=(d,_,b,M,P,E,C)=>k(n,d,_,b,M,P,E,C,0),h=(d,_,b,M,P,E=.022)=>c(d,E-.04,_,b,.08,M,P);function u(d,_,b=4,M=5603152){h(d+.38,_+.4,2.75,2.35,6849873,.076),c(d,b*.43,_,.52,b*.86,.56,qt),c(d,b*.77,_,2.85,1.75,2.65,M),c(d-.42,b*.77+1.19,_-.16,1.95,.85,1.86,M===3563083?5603152:9154130),c(d+.98,b*.77+.76,_+.55,1.2,.69,1.33,M)}function f(d,_,b,M=!1,P=12801097){c(d,.24,_,M?1.24:b,.42,M?b:1.24,12155220),c(d,.58,_,M?1.12:b-.15,.42,M?b-.15:1.12,3563083);for(let E=.5;E<b;E+=.85){let C=E-b/2;c(d+(M?0:C),.88+.12*Math.cos(E*5),_+(M?C:0),.52,.38,.5,Math.floor(E)%3?P:xe)}}function p(d,_){for(let b of[-1,1])c(d+b*1.4,.38,_,.32,.72,1.36,Q);for(let b of[-1,0,1])c(d,.81,_+b*.43,4.25,.18,.37,qt);c(d,1.29,_-.58,4.25,.75,.24,10051903)}function m(d,_,b=xe){c(d,1.67,_,.21,3.28,.21,Q),c(d,.27,_,.6,.52,.6,Q),c(d,3.28,_,.76,1.04,.76,b),c(d,3.91,_,1,.22,1,Q),c(d,4.14,_,.4,.26,.4,dt)}function v(d,_,b){c(d,1,_,6,2,3.45,b),c(d,2.04,_,6.42,.2,3.88,16769452);for(let M of[-1,1])c(d+M*2.67,3.1,_,.24,2.7,.25,qt);for(let M=-3;M<=3;M++)c(d+M*.94,4.69,_,.94,.26,4.43,M%2?b:W).rotation.x=.16,c(d+M*.94,4.06,_+2.12,.94,.59,.28,M%2?b:W),c(d+M*.65,2.37,_+.83,.42,.53,.43,[12801097,Ke,xe][(M+3)%3]);for(let M of[-1,1])Po(n,d+M*3.6,_+1)}function g(d,_,b){for(let M of[-1,1])c(d+M*b/2,3.25,_,.2,6.5,.2,qt);for(let M=0;M<b;M++){let P=6.52-1.53*Math.sin(Math.PI*M/b);c(d+M-b/2,P,_,1.1,.1,.1,Q).rotation.z=-.22*Math.cos(Math.PI*M/b),M%2&&c(d+M-b/2,P-.38,_,.48,.69,.48,[12801097,xe,W,2714224][(M>>1)%4])}}h(-256,-33,171,21.95,9612657);for(let d=0;d<43;d++){let _=-340+d*3.92;u(_,-40+1.2*Math.sin(d*3.4),4.6+1.3*Math.sin(d),d%3?3563083:5603152),d%3!==1&&u(_+1.45,-35+.83*Math.cos(d),3.75,d%2?5603152:3563083)}h(-256,-26,168,4.6,14925458,.064);for(let d=-338;d<-172;d+=12)m(d,-28.8);h(-190,-2,39,43,9612657),h(-190,-2.6,42,5.2,14925458,.07),h(-210,-2,2.6,45,14925458,.08);for(let d of[-202,-190,-177]){for(let _ of[-14,9]){h(d,_,11.8,14,16769452,.048),h(d,_,11.22,13.42,_<0?14067582:14858630,.066),h(d,_+8,4,4.3,14925458,.075);for(let b of[-1,1])f(d+4.17*b,_+7.53,2.9,!1,d===-190?15567513:12801097)}for(let _=0;_<6;_++)h(d-5+_*2,-2.55,1.88,3.8,15980716,.088);f(d,-22.3,10,!1,16033376)}for(let d of[-208.4,-196,-183.5,-171.8]){for(let _ of[-22,-8,1,15]){if(_===15||_===-8){f(d,_-1,2.8,!0,16102565);continue}u(d,_,_===1?3.45:4.3,d<-190?3563083:5603152)}m(d,-4.7)}for(let d of[-202,-190,-177])p(d,-.36);for(let d of[-202,-177])v(d,-31,d===-202?12801097:2714224);g(-190,-21,34),h(-242,-2,63,43,9612657),h(-242,15,62,8,14925458,.059);for(let d=0;d<14;d++){let _=-272+d*4.65;u(_,-22+Math.sin(d*2),3.5+Math.sin(d),d%2?3563083:5603152),d%3===1&&u(_,-17,3.1)}for(let d of[-273,-212.2])for(let _=-16;_<=13;_+=4.5)u(d,_,4+Math.sin(_),3563083);for(let d=0;d<7;d++)u(-264+d*3,7+1.3*Math.sin(d),3.2,5603152);for(let d of[-1,1]){let _=-242+d*28;v(_,14,d===1?2714224:12801097),f(_,18,9),m(_-d*4,18);for(let b=0;b<4;b++)c(-242+d*(5+b*3.85),2.5,9.35,.31,5,.31,qt);for(let b=0;b<14;b++)c(-242+d*(4.2+b),5.2,9.35,.99,.28,2.4,b%2?2714224:W).rotation.x=.17}h(-308,-2,67,43,8693610);for(let[d,_]of[[-329,12],[-306,10],[-285,10]]){for(let b of[-1,1]){let M=d+b*(_-1.15);for(let E of[-17,-11,-5,1])E===1||E===-11?f(M,E,3.5,!0,16028009):u(M,E,3.4+Math.sin(E),E<0?3563083:5603152);for(let E=0;E<3;E++)c(d+b*(4.9+E*1.35),.48,18,1.13,.38,2.32,E%2?W:2714224);let P=d+b*6.32;c(P,1.65,17,.14,3.1,.14,qt);for(let E=-2;E<=2;E++)c(P+E*.79,3.15-.16*Math.abs(E),17,.79,.34,3.14,E%2?W:d===-306?2714224:12801097);m(d+b*3.1,18.9)}for(let b=-8;b<=8;b++)c(d+b*.93,11.56,-16.4,.9,.47,.53,b%2?W:2714224),c(d+b*.93,.61,5,.8,.22,.35,W);for(let b=0;b<12;b++)h(d+(b%2?-1:1)*(3+b%5),7+b*.76,1.17,.13,11071471,.49);g(d,-22,18)}for(let d of[-339,-318,-295,-274,-227,-216,-196,-183])f(d,20.75,5),m(d,20.57);for(let d of[-337,-331,-325,-291,-285,-279]){let _=2.5+1.2*Math.sin(d);c(d,.52,35,4.3,1.04,3,3754099);for(let b=-1;b<=1;b++)c(d+b*.99,1+_*.5,35,.74,_+.66*Math.cos(d+b),.74,b?7827900:7527133).rotation.z=-b*.26}for(let d of[-1,1])for(let _=d<0?3:0;_<7;_++){let b=-308+d*(26+2*Math.sin(_)),M=47+_*4;c(b,.48,M,2.35,.87,2.42,3622258),c(b,1.03,M,1.66,.25,1.72,_%2?8772318:12753919),c(b,1.71,M,1,1.3,1,5852815)}}var Fe={},ke=5369838,hs=7819746,vn=14238835,xe=16763986,un=2236472,Ln=[vn,xe,ke,hs,8439894,16744773],y_=[["run","Fashion Runway",-152,56,8,16,8],["fans","Front Row",-163,56,3,14,7],["mystery","The Mystery Claw",-134,49,9,9,6],["king","Royal Throne",-114,49,8,9,1],["disco","Disco Plaza",-125,67,18,8,15],["racer","Rainbow Racer",-329,-3,12,22,4],["spiral","Extreme Spiral",-306,-3,10,22,4],["raft","Family Raft",-285,-3,10,22,6],["mega","Mega Roller Coaster",-242,-3,32,22,16],["claw","Human Claw",-202,-14,7,10,4],["cake","Birthday Cake",-190,-14,7,10,5],["keys","Giant Keyboard",-177,9,7,10,6],["cannon","Human Cannon",-202,9,7,10,6],["bounce","Trampoline",-190,9,6,10,4],["sumo","Sumo Arena",-177,-14,5,10,2],["ufo","UFO Invasion",-308,54,33,23,16],["space","Zero Gravity",-222,54,51,23,30]];for(let[n,t,e,i,s,r,a]of y_)Fe[n]={id:n,title:t,x:e,z:i,w:s,d:r,cap:a,players:[],t:0,running:!1,mode:0,anim:[],theme:0};var Th=new Map;function mi(n,t,e,i,s,r,a=1){let o=e+"-"+a;Th.has(o)||Th.set(o,new ei({color:e,transparent:a<1,opacity:a,depthWrite:a===1,roughness:.39,side:Rn}));let l=new be(t,Th.get(o));return n.add(l),l.position.set(i,s,r),l}function ks(n,t,e,i,s,r,a,o=24){return mi(n,new ns(s,s,r,o),a,t,e,i)}function Xe(n,t,e,i,s,r,a=1){return mi(n,new yr(s,16,12),r,t,e,i,a)}function si(n,t,e,i,s,r,a){return mi(n,new vr(s,r,7,44),a,t,e,i)}function Nh(n,t,e,i,s){let r=[];for(let l=0;l<t;l++)r.push(...e.map(c=>(Math.random()-.5)*c));let a=new Ye;a.setAttribute("position",new fe(r,3));let o=new Ea(a,new ro({size:s,color:i,transparent:!0,opacity:.87}));return n.add(o),o}function v_(n,t){let{id:e,x:i,z:s,w:r,d:a}=n,o=n.root=xt(ne,i,0,s),l=xt(t,i,0,s),c=(..._)=>k(l,..._),h=(..._)=>ks(l,..._),u=(..._)=>Xe(l,..._),f=(..._)=>si(l,..._);function p(_){n.anim.push(_)}function m(_,b,M,P,E,C){return mi(o,new zn(P,E,C),9760511,_,b,M,.135)}function v(_,b,M,P){for(let E=-M;E<=M;E++)c(E*.85,_,b,.29,.29,.27,E%2?P:W)}if(e==="run"){o.scale.x=l.scale.x=1.28,o.scale.z=l.scale.z=1.18,c(0,.37,0,10,.74,26,Q),c(0,.76,0,6,.08,26,pe),c(0,4,-11,12,8,.6,un),Sn(o,0,6,-10.4,9.3,2.1,["FASHION WEEK"],"#281623","#ffdeb1");for(let _ of[-1,1]){c(_*3,.81,0,.13,.07,26,dt),c(_*5,4,-10,1.2,8,.32,pe);for(let M=-8;M<=10;M+=3)u(_*4.4,.92,M,.19,xe);let b=mi(o,new ao(2.17,9,16),16769952,_*2,5,-2,.13);p(M=>{b.position.z=-7+14*(Et(M%8/3)-Et((M%8-5)/3)),b.rotation.z=_*.35+.24*Math.sin(M)}),c(_*4.4,8,-2,.75,.78,1,Q),c(_*4.4,7.6,-2,.68,.16,.85,xe)}c(0,8,-10,9,.18,.23,Q);for(let _ of[-1,1]){let b=_*3.9;c(b,1.45,11,.88,1.45,.79,Q),c(b,2.54,11,1,1,.9,W),c(b,3,11,1.13,.42,1,Q),c(b,2.48,10.46,1,.67,.36,Q);let M=Xe(o,b,2.91,10.25,.45,16776429);p(P=>M.visible=n.running&&!Ze&&P%8>4&&P%8<4.18)}}else if(e==="fans")for(let _=-3;_<=3;_++)c(0,.58,_*3,2.8,1.1,2.2,pe),c(-1.24,1.57,_*3,.4,1.66,2.22,un);else if(e==="mystery")T_(n,o,l);else if(e==="king"){c(0,.15,1,10,.3,10,pe);for(let _=0;_<3;_++)c(0,.3+_*.31,0,9-_*1.2,.32,7-_,dt);c(0,3.7,-1.7,5,6,1,dt),c(0,3.75,-1.2,4.36,5,.8,pe),c(0,1.32,0,5,1,3.5,pe);for(let _ of[-1,1])c(_*2.35,1.87,0,.74,1.77,4,dt),u(_*2.35,2.88,1.63,.51,xe),c(_*4,4,-3,2,8,.4,pe);for(let _=-2;_<=2;_++){let b=7+Math.abs(_%2)*.44;c(_,b,-1.72,.82,1,.5,xe).rotation.z=.78,u(_,b+.72,-1.72,.21,oe)}mi(o,new ao(3,10,12),xe,0,5,0,.095)}else if(e==="disco"){c(0,.23,0,33,.46,12,Q);for(let b=-7;b<=7;b++)for(let M=-2;M<=2;M++){let P=k(o,b*2,.49,M*2,1.92,.1,1.92,vn);p(E=>P.material=Un[Ln[(Math.floor(E*2)+b+10+M+n.theme*2)%6]]||P.material)}for(let b of Ln)c(0,.16,0,.1,.1,.1,b);let _=xt(o,0,6.4,-2);Xe(_,0,0,0,1.45,11586797);for(let b=0;b<48;b++){let M=b*Ue/12,P=Math.floor(b/12)*.58-.9;k(_,1.46*Math.cos(M)*Math.cos(P),1.45*Math.sin(P),1.46*Math.sin(M)*Math.cos(P),.39,.39,.39,Ln[b%6])}p(b=>_.rotation.y=b);for(let b of[-1,1]){c(b*15,2,-4,2.2,4,2,Q);for(let M of[1.1,2.8])f(b*15,M,-2.98,.61,.14,W)}}else if(e==="claw"){c(0,.7,0,11,1.4,7,vn),c(0,4,-3.46,10,7,.3,4861281);for(let _ of[-1,1])c(_*5,4,0,.38,7.4,7,xe);c(0,8,-3,11,.8,1,vn),v(8,3.52,5,dt),m(0,4,3.31,10,6,.1),n.hook=xt(o,0,6.5,0),n.wire=k(o,0,7,0,.13,1,.13,W);for(let _ of[-1,1])k(n.hook,_*.53,-.52,0,.19,1.27,.28,W).rotation.z=_*.55;c(4,.5,4,2.2,1,2,Q)}else if(e==="cake"){for(let _=0;_<3;_++){let b=5.66-_*1.62;h(0,1+_*1.63,0,b,1.87,16029596),h(0,1.89+_*1.63,0,b+.1,.34,W);for(let M=0;M<12;M++)u(b*.94*Math.cos(M*Ue/12),2.15+_*1.63,b*.94*Math.sin(M*Ue/12),.26,oe)}n.flames=[];for(let _=-1;_<=1;_++)c(_,6,0,.34,1.56,.34,Ln[_+2]),n.flames.push(Xe(o,_,6.98,0,.31,xe))}else if(e==="keys"){n.keys=[],c(0,.25,0,11.8,.5,10,un);for(let _=0;_<12;_++){let b=(_%4-1.5)*2.78,M=(Math.floor(_/4)-1)*3,P=k(o,b,.81,M,2.61,.86,2.79,W);n.keys.push(P);let E=Sn(P,0,.46,0,1.27,1.2,["QWERASDFZXCV"[_]],"#fff0cf","#31284a");E.rotation.x=-1.57}}else if(e==="cannon"){for(let b of[-1,1]){let M=h(-2,1.45,2+b*1.25,1.4,.4,dt);M.rotation.x=1.57}let _=h(-2,2.63,2,1.51,5,un);_.rotation.z=-.58,h(-.62,4.75,2,1.78,.6,oe).rotation.z=-.58;for(let b=0;b<3;b++)h(3,.23+b*.09,-2,2.5-b*.68,.14,b%2?W:oe)}else if(e==="bounce"||e==="sumo"){if(h(0,.8,0,5.55,1.4,e==="sumo"?oe:ai),h(0,1.56,0,5.1,.24,e==="sumo"?15381863:un),f(0,1.64,0,5.22,.43,e==="sumo"?dt:ke).rotation.x=1.57,f(0,1.7,0,3.55,.08,W).rotation.x=1.57,e==="bounce")for(let _ of[-1,1])h(_*4.8,1.63,-3,1.4,2.54,vn)}else e==="space"?(M_(n,o,l),o.scale.x=l.scale.x=1.48):b_(n,o,l);let g=e==="cake"?s-4:e==="ufo"?s+10:e==="mega"?s+22:e==="space"||e==="run"?s+15:e==="fans"?s+10:e==="disco"?s+6:s+a*.73;Vt(n.title,i,g,.45,()=>Xn(e));let d=Fr.at(-1).node;d.dataset.play=e,d.classList.add("playSign"),n.label=d}function M_(n,t,e){let i=k(t,0,-.28,0,69,.55,48,1052204);i.material=new kn({uniforms:{phase:{value:0}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec2 v;uniform float phase;
 float noise(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.545);}
 void main(){vec2 p=v-.5;float wave=p.y+.54*p.x+.044*sin(p.x*13.+phase);
 float f=exp(-7.*abs(wave))*(.5+.5*noise(floor(v*260.)));
 vec3 c=mix(vec3(.043,.047,.155),vec3(.295,.12,.54),f);
 c+=vec3(.025,.19,.36)*exp(-13.*abs(wave+.12));
 if(noise(floor(v*vec2(310.,190.)))>.993)c+=vec3(.6);
 gl_FragColor=vec4(c,1.);}`}),n.sky=i,Xe(t,0,0,0,1,8549605,.066).scale.set(26,10,18);for(let o=0;o<3;o++){let l=si(t,0,.25,0,25+o*.77,.12,o===0?ke:hs);l.rotation.x=1.57,l.scale.y=.73}for(let o of[-1,1]){let l=mi(t,new vr(25,.115,8,72,Math.PI),8420044,0,.3,0);l.scale.y=.39,l.rotation.x=o*.56;for(let c=-2;c<=2;c++){let h=c*.41;k(e,o*26*Math.cos(h),.51,18.4*Math.sin(h),1.72,.94,2.7,5132931).rotation.y=-o*h,k(e,o*26*Math.cos(h),1,18.4*Math.sin(h),1.06,.12,2,ke).rotation.y=-o*h}}n.planets=[[-14,3,-5,3.33,7882205],[0,3,3,2.28,1477059],[14,4,-4,3.03,15565649]];for(let[o,l,c,h,u]of n.planets){let f=xt(t,o,l,c);Xe(f,0,0,0,h,u);for(let p=0;p<3;p++)si(f,0,0,0,h*(1.26+p*.11),.084,p===1?W:ke).rotation.set(1.22,.32,.17);for(let p=0;p<10;p++)Xe(f,Math.cos(p*2.4)*h*.91,Math.sin(p*1.3)*h*.65,.51*h,.12+p%3*.1,W,.54);n.anim.push(p=>{f.position.y=l+.35*Math.sin(p*.53+o),f.rotation.z=.25*Math.sin(p*.3+o)})}n.hole=xt(t,-19,2.5,8),Xe(n.hole,0,0,0,2.03,393241);for(let o=0;o<6;o++){let l=si(n.hole,.18*Math.sin(o),0,0,2.19+o*.26,.09,o%2?11170815:5557503);l.rotation.x=.5+o*.16}let r=Nh(n.hole,260,[8,7,2],12503807,.12),a=Nh(t,innerWidth<700?290:870,[66,13,39],16770046,.081);n.props=[];for(let o=0;o<7;o++){let l=xt(t,-24+o*8,2,11*(o%2?1:-1)),c=(...u)=>k(l,...u);if(o===0&&(c(0,0,0,1.55,.16,1.5,Q),c(0,.8,-.67,1.52,1.57,.18,hs),c(0,-.45,0,.2,1,.2,W),c(0,-1,0,1.58,.16,.35,W)),o===1&&(c(0,0,0,1.82,.12,1.32,W),c(0,.72,-.6,1.79,1.36,.13,un),c(0,.71,-.51,1.59,1.14,.04,ke)),o===2&&(ks(l,0,0,0,.56,1.08,W),si(l,.58,0,0,.37,.083,W),ks(l,0,.55,0,.45,.04,qt)),o===3)for(let u=0;u<3;u++)c(u*.5,0,0,1,.05,1.48,W).rotation.z=u*.47;o===4&&(Xe(l,0,0,0,.98,W),c(0,0,.56,1.68,1.05,.88,un,.32)),o===5&&(c(0,0,0,1.28,1.38,.56,vn),c(0,.42,0,2.26,.56,.62,vn)),o===6&&Xe(l,0,0,0,1.23,7656391),n.props.push(l);let h=l.position.clone();n.anim.push(u=>{let{fly:f,until:p}=l.userData;if(f?.play?.id==="space"&&u<p&&n.running){let m=f.root.position;l.position.lerp(Ht((m.x-n.x+2)/1.48,m.y+1.2,m.z-n.z),.15),l.rotation.y=u;return}l.userData.fly=null,l.position.lerp(h,.14),l.position.y=2.72+1.04*Math.sin(u*.63+o),l.rotation.set(.22*u,.42*Math.sin(u),u*.37+o)})}n.anim.push(o=>{n.hole.rotation.z=o,r.rotation.z=o,a.rotation.y=.085*Math.sin(o*.2),i.material.uniforms.phase.value=o*.17})}var Ja=!1;function kr(){if(Ja)return;Ja=!0;let n=xt(ne,0,0,0);k(n,-256,-.7,26,172,1,104,1974848),k(n,-256,-.13,-12,172,.24,64,15325642),k(n,-256,-.06,25,172,.14,10,4671065);for(let t=0;t<43;t++)k(n,-340+t*4,.05,25,2,.04,.17,W);for(let t of[20,30])k(n,-256,.06,t,172,.12,.51,xe);__(n),k(n,-136,-.11,58,68,.29,34,5324871),k(n,-136,.06,55,68,.11,29,4601150);for(let t=-168;t<-102;t+=4)k(n,t,.135,42,3.76,.05,.33,dt);for(let t of Object.values(Fe))v_(t,n);tl(n),Vt("ADVENTURE WORLD",-307,22,.4),Vt("COSMIC WORLD",-265,29,.4),Vt("Fashion Plaza \u2193",-158,28,.6,()=>Je(6)),Vt("Shopping \u2191",-164,38,.6,()=>Je(5)),Vt("Zero Gravity \u2193",-230,28,.6,()=>Je(8)),Vt("Adventure \u2191",-245,32,.6,()=>Je(7)),Gs()}var Md=["racer","spiral","raft"];function Ba(n,t,e,i,s=1){return mi(n,new lo(t,144,e,10,t.closed),i,0,0,0,s)}function b_(n,t,e){let i=(...a)=>k(e,...a),s=(...a)=>ks(e,...a),r=(a,o=!1)=>new Ps(a.map(l=>Ht(...l)),o);if(n.id==="mega"){n.track=r([[-15,2,16],[14,2,16],[26,4,12],[28,7,2],[22,13,-13],[11,17,-16],[6,16,-15],[1,3,-13],[-4,2,-12],[-9,7,-11],[-4,12,-10],[1,7,-9],[-4,2,-8],[-21,3,-8],[-27,7,-3],[-24,9,6],[-15,8,8],[-11,6,3],[-16,4,-2],[-23,3,1],[-26,2,11]],!0),Ba(e,n.track,.48,un),Ba(e,n.track,.26,oe);for(let a=0;a<112;a++){let o=n.track.getPointAt(a/112),l=n.track.getTangentAt(a/112),c=Ht(-l.z,0,l.x).normalize();if(Qe(e,o.clone().addScaledVector(c,-1.45),o.clone().addScaledVector(c,1.45),.24,xe),a%4===0&&Qe(e,o,Ht(o.x,.01,o.z),.32,3765880),a>=96&&a<=102){let h=si(e,...o.clone().add(Ht(0,1.87,0)).toArray(),3.35,.28,a%2?vn:ke);h.lookAt(h.position.clone().add(l))}}for(let a=0;a<18;a++){let o=a*Ue/18,l=10+9*Math.cos(o),c=3+5*Math.sin(o);i(l,1.65,c,.42,3.3,.42,qt),Xe(e,l,3.7,c,1.44,a%2?Ke:6657105)}s(10,.1,3,8,.24,6081235),s(10,.3,3,3.2,.3,Ke);for(let a of[-1,1])i(a*17,2.32,18,.67,4.32,.67,un),i(a*17,4.44,18,2,.44,2,xe);i(0,.48,17,37,1,6,qt),Sn(t,0,1.3,19.94,14,1.8,["SKYLINE   EXPRESS"],"#32253e","#ffdc9a"),n.cars=Array.from({length:8},(a,o)=>{let l=xt(t,0,0,0);k(l,0,.62,0,4,.65,3.21,o%2?vn:oe,.22),k(l,0,1.19,-1.34,4,1.25,.39,un,.12);for(let c of[-1.85,1.85])k(l,c,1.18,0,.32,1.14,3.15,xe);return l.bar=k(l,0,2.4,1,3.74,.19,.2,Q),l})}else if(n.id==="ufo"){s(0,.15,0,22,.4,4274535,48);for(let o of[10,12,19,21])si(e,0,.43,0,o,.14,o>13?hs:ke).rotation.x=1.57;for(let o=0;o<12;o++){let l=o*Ue/12;i(20*Math.cos(l),1.3,20*Math.sin(l),2.2,2.6,2.2,un),i(20*Math.cos(l),2.7,20*Math.sin(l),1.88,.3,1.88,ke)}n.ship=xt(t,0,10,0),ks(n.ship,0,0,0,16,.8,7896508,64),Xe(n.ship,0,.3,0,1,8317695,.32).scale.set(12,6,12);for(let o of[11,15,16])si(n.ship,0,.6,0,o,.23,ke).rotation.x=1.57;for(let o=0;o<24;o++)Xe(n.ship,14*Math.cos(o*Ue/24),.6,14*Math.sin(o*Ue/24),.5,o%2?xe:hs);for(let o=0;o<8;o++){let l=o*Ue/8,c=k(n.ship,7*Math.cos(l),1,7*Math.sin(l),2,1,1,un);c.rotation.y=-l,k(n.ship,c.position.x,1.6,c.position.z,1.4,.2,.88,ke).rotation.y=-l}n.ray=mi(t,new ns(5,10,1,32),ke,0,5,0,.2);for(let o=0;o<3;o++)si(e,-25,5,-6+o,5,.35,o%2?hs:ke);Nh(t,260,[46,19,36],ke,.18)}else{let a=n.id==="racer",o=n.id==="spiral";i(0,.06,0,n.w*2,.1,43,16241049),i(0,.26,12,n.w*2-.4,.42,15,4836309,.18),i(0,11,-14,16,.8,5,16748619);for(let l of[-7,7])for(let c of[-15,-12])i(l,5.5,c,.55,11,.55,un);for(let l of[-8,8]){i(l,3,16,.44,5.6,.48,qt);for(let c=0;c<6;c++){let h=c*Ue/6;Qe(e,Ht(l,6,16),Ht(l+2.5*Math.sin(h),5,16+2.5*Math.cos(h)),.63,Ke)}}i(-8,3.1,4,2,6,1,8184815);for(let l=0;l<6;l++){let c=k(t,-8,3,4.6,1.95,.18,.16,W);n.anim.push(h=>c.position.y=6-(h*4+l)%6)}n.paths=Array.from({length:a?4:1},(l,c)=>{let h=(c-1.5)*4.2,u=a?[[h,11,-12],[h,10,-7],[h,5,-2],[h,4,3],[h,1,8],[h,.5,13]]:o?[[0,11,-12],...Array.from({length:30},(p,m)=>[6*Math.sin(m*.43),10-m*.26,-3-6*Math.cos(m*.43)]),[6,2,4],[0,.5,13]]:[[0,11,-12],[-4,9,-7],[4,6,-1],[-4,3,6],[0,.5,13]],f=r(u);Ba(o?t:e,f,o?1.95:a?1.43:3.3,o?ke:Ln[c],o?.26:1),Ba(e,f,.63,6016741);for(let p=0;p<9;p++){let m=Xe(t,0,0,0,.19,W);n.anim.push(v=>{m.position.copy(f.getPointAt((p/9+v*.29)%1)),m.position.y+=o?.68:a?1.45:3.3})}return f}),n.float=si(t,4,.75,15,a?1.3:3.36,.64,xe),n.float.rotation.x=1.57}}function S_(n){let t=n.t;if(n.cars){let e=t<11?.24*Et((t-1)/10):.24+.76*Et((t-12)/21);n.cars.forEach((i,s)=>{let r=(1+e+(13-s*3.65)/n.track.getLength())%1,a=n.track.getTangentAt(r);i.position.copy(n.track.getPointAt(r));let o=Ht(0,1,0),l=Ht().crossVectors(o,a).normalize();i.position.z<-7&&i.position.x<2&&i.position.x>-10&&(l=Ht(0,0,1).cross(a).cross(a).normalize().negate()),i.quaternion.setFromRotationMatrix(new ye().makeBasis(l,Ht().crossVectors(a,l),a)),i.bar.position.y=2.94-1.18*(Et(t)-Et(t-33))})}if(n.ship){let e=Et((t-5)/3)-Et((t-12)/3),i=Et(t/4)-Et((t-15)/4);n.ship.position.set(10*e*Math.sin(t*.65),10+e*5,6*e*Math.cos(t*.65)),n.ship.rotation.y=t*.45,n.ray.visible=n.running&&e<.1,n.ray.scale.y=10,n.ray.rotation.y=t,n.ship.children[0].visible=!n.inside&&(!n.players.length||i>.94),n.ship.children[1].visible=!n.inside,n.lift=i}if(n.id==="raft"){let e=Et((t-3)/6),i=n.paths[0].getPointAt(e);n.float.position.copy(i),n.float.position.y+=3.56-2.5*Et((e-.86)/.14)}}function w_(n,t,e){let i=n.t,s=t.play,r=s.slot,a=(r%4-1.5)*3,o=14+Math.floor(r/4)*2,l=.6,c=0,h=0,u=0,f=.25,p=0;if(n.cars){let m=n.cars[r>>1],v=Ht(r%2?1:-1,1.13,0).applyQuaternion(m.quaternion).add(m.position),g=Et(i)-Et(i-34);a=v.x,l=.99+(v.y-.99)*g,o=v.z+3*(1-g),p=1.42*g,f=i>12&&i<30?2.65:.6,t.root.quaternion.copy(m.quaternion),s.size=.8}else if(n.ship){let m=r*2.4,v=2+Math.sqrt(r)*1.85,g=n.lift||0;if(a=v*Math.sin(m+i*.35*g)+n.ship.position.x,o=v*Math.cos(m+i*.35*g)+n.ship.position.z,l=.55+g*(n.ship.position.y+1.6+Math.sin(m+i)),u=g*.45*Math.sin(i+m),h=i*g,f=g*1.91,!s.alien){s.alien=xt(s.props,0,3.65,0);for(let d of[-1,1])k(s.alien,.34*d,.33,0,.1,.72,.1,Ke),Xe(s.alien,.34*d,.75,0,.22,9633584)}s.alien.visible=!!s.alienMode}else{let m=n.id==="racer",v=n.id==="raft",g=r*Ue/6,d=Et((i-3-(m?r*.12:v?0:r*.6))/6),_=n.paths[m?r:0].getPointAt(d),b=v?3.64:m?1.44:.72,M=Et((i-10.9)/1.9);a=_.x+(v?2.08*Math.cos(g):0),o=_.z+(v?2.08*Math.sin(g):0),l=_.y+b,!m&&!v&&(a+=(r-1.5)*2.4*(1-Et(d*6))),!m&&!v&&(a+=(r-1.5)*2.4*Et((d-.8)*5)),v&&d>.86&&(l-=2.5*Et((d-.86)/.14)),l=.55+(l-.55)*(1-M)*Et(s.transition/1.1+i),o-=M*25,M>.8&&(l+=b*Et((M-.8)*5)+10.95*Et((M-.8)*5)),p=1.3*(1-M),f=d>0&&d<1?2.4:.5,d===1&&!s.splashed&&(ds(n,a,1,o,32,12778239),s.splashed=!0)}return[a,l,o,c,h,u,f,p]}var Fh=["Giant Potion","Mini Potion","Dinosaur","Alien","Robot","Ghost","Giant Head","Rainbow","Angel Wings","Mystery Crown","Floating Cloud","Mini UFO","Rainbow Halo","Galaxy Halo","Flower Hat","Dinosaur Pet","Mystery Pet","Giant Balloon","Magic Cape"];function T_(n,t,e){k(e,0,.1,0,17,.28,15,un),k(e,0,2,0,15,3.6,9,vn),k(e,0,6,-4.5,15,10,.55,3744589);for(let i of[-1,1])for(let s of[-4,4])k(e,i*7.2,6,s,.5,11,.54,xe);mi(t,new zn(14,7,.12),ke,0,7,4,.1),Sn(t,0,11,-3.95,14,2,["THE MYSTERY CLAW"],"#3d1438","#ffe8ad"),k(e,5,1.8,4.5,3,2.3,.35,Q),n.boxes=[];for(let i=0;i<15;i++){let s=(i%5-2)*2.5,r=(Math.floor(i/5)-1)*2.5,a=Ln[i%6],o=xt(t,s,4.25,r);n.boxes.push(o),i%2?Xe(o,0,0,0,.77,a):(k(o,0,0,0,1.44,1.24,1.4,a),k(o,0,0,0,.23,1.36,1.44,xe),k(o,0,.52,0,1.57,.28,1.56,W))}n.grip=xt(t,0,9,0),ks(n.grip,0,0,0,.6,.55,xe);for(let i of[-1,1])k(n.grip,i*.68,-.64,0,.22,1.46,.28,W).rotation.z=i*.44;for(let i=-6;i<=6;i++){let s=Xe(t,i,3.28,4.54,.18,ke);n.anim.push(r=>s.visible=Math.sin(i+r*6)>-.45)}n.col=n.row=0}function E_(n){let t=n.t,e=n.boxes[n.col+2+5*(n.row+1)],i=n.col*2.5,s=n.row*2.5,r=Et((t-2.6)/1.5),a=Et((t-4.8)/1.1),o=Et(t/1.35)-Et((t-1.35)/1.25);if(n.grip.position.set(i+(5-i)*(r-a),9-3.45*o,s+(4-s)*(r-a)),t>1.35&&t<5.95?e.position.set(i+(5-i)*r,7.7-3.45*o-6*Et((t-4.1)/.7),s+(5-s)*r):e.position.set(i,4.25,s),t>=4.8&&n.winner){let l=n.winner;n.winner=null,ds(n,5,2,5,44)}}window.mysteryShelf=(n,t)=>{if(!n||n!==ee())return;let e=Lt.uid(n),i=Lt.member()&&e===Lt.current();openPanel(),add(content,"small",i?"MY MYSTERY COLLECTION":"TEMPORARY \xB7 THIS VISIT"),add(content,"h2",t!=null?"\u2605 "+Fh[t]:"Mystery Collection");let s=async r=>{if(i)try{await Lt.save("magic",{id:r})}catch(a){Lt.toast(a.message);return}else n.previewMagic=r;dialog.close(),Ne(0)};for(let r of i?Lt.all("mystery").filter(a=>a.author===e).map(a=>a.data.pick):n.demoPrizes||[])ce(content,(r<8?"Transform \xB7 ":"Equip \xB7 ")+Fh[r],()=>s(r)).className="chip";ce(content,"Unequip \xB7 Restore Original",()=>{i||delete n.previewMagic,i?s(-1):(dialog.close(),Ne(0))}).className="chip"};window.magicTick=n=>{let t=n.previewMagic??Lt.one("magic",Lt.uid(n))?.pick??-1;if(n.magicScale=t===0?n.seat||["mega","claw","mystery","racer","raft","king","fans"].includes(n.play?.id)?1.14:2:t===1?.5:1,t===n.magicId&&n.magicLook===n.lookKey){n.charm&&(n.charm.position.y=.06*Math.sin(pi*3));return}n.magicId=t,n.magicLook=n.lookKey,n.charm?.removeFromParent(),n.charm=null;for(let[r,a]of n.oldMaterials||[])r.material.dispose(),r.material=a;if(n.oldMaterials=[],t<0)return;[5,7].includes(t)&&n.body.traverse(r=>{r.isMesh&&(n.oldMaterials.push([r,r.material]),r.material=r.material.clone(),t===5?(r.material.transparent=!0,r.material.opacity=.42):r.material.color.setHex(Ln[n.oldMaterials.length%6]))});let e=n.charm=xt(n.body,0,0,0),i=(...r)=>k(e,...r),s=(...r)=>Xe(e,...r);if(e.name="garment",[2,3,4,6].includes(t)){let r=t===2?Ke:t===3?9760625:t===4?8491446:16775149,a=t===6?1.58:1.15;i(0,1.8,0,a,a,a,r,.16);for(let o of[-1,1])i(o*a*.22,1.88,a*.51,.145,t===3?.31:.17,.07,Q),t===3&&(i(o*.38,2.57,0,.08,.59,.08,r),s(o*.38,2.9,0,.13,vn));if(t===2){i(0,1.52,.68,.95,.38,.63,r);for(let o=0;o<5;o++)i(0,2.41-o*.39,-.46-o*.14,.27,.29,.32,xe).rotation.x=.7;i(0,.62,-.8,.44,.42,1.16,r)}t===4&&(i(0,1,0,.84,.7,.71,r),i(0,1,.39,.38,.22,.09,ke))}if(t===8)for(let r of[-1,1])for(let a=0;a<6;a++)i(r*(.52+a*.2),1.1+a*.16,-.39,.28,1.5-a*.14,.23,a%2?W:xe).rotation.z=-r*.56;if(t===9)for(let r=-2;r<=2;r++)i(r*.23,2.42,0,.23,r%2?.42:.67,.82,xe);if(t===10)for(let r=-2;r<=2;r++)s(r*.31,0,0,.43,W);if(t===11&&(ks(e,0,2.77,0,.77,.18,hs),s(0,2.85,0,.39,ke)),t===12||t===13||t===14)for(let r=0;r<14;r++)s(.69*Math.sin(r*Ue/14),2.64,.69*Math.cos(r*Ue/14),t===14?.28:.105,t===13?10984703:Ln[r%6]);if(t===15||t===16){i(1,.46,0,.74,.8,.67,t===15?Ke:vn);for(let r of[-1,1])i(1+.15*r,.58,.35,.09,.12,.08,Q);for(let r=0;r<3;r++)i(1,.91-r*.2,-.25*r,.2,.22,.23,xe)}if(t===17&&(i(.69,2.3,0,.035,3,.035,W),s(.69,3.85,0,.84,vn)),t===18)for(let r=0;r<7;r++)i(0,1.28-r*.19,-.42-r*.05,.82+r*.12,.24,.13,r===6?xe:hs)};var de=null,Ze=matchMedia("(prefers-reduced-motion: reduce)").matches,yn,Dr=!1,Ur=innerWidth<750?"Medium":"High",xo=0,Ve=Nt("arcade"),Oh=n=>Math.max(0,Math.min(1,n)),Et=n=>Oh(n)**2*(3-2*Oh(n)),Eo=n=>n.x+n.w>me.left&&n.x-n.w<me.right&&-.6*(n.z+n.d)-1<me.top&&-.6*(n.z-n.d)+8>me.bottom;window.loadZones=(n,t)=>{n-t/2<-103&&kr()};function Vs(n=440,t=.12){if(!Co||!Dr||!yn||document.hidden||!il)return;let e=yn.createOscillator(),i=yn.createGain(),s=yn.currentTime;e.type="sine",e.frequency.value=n,i.gain.setValueAtTime(.047*Co,s),i.gain.exponentialRampToValueAtTime(1e-4,s+t),e.connect(i),i.connect(yn.destination),e.start(),e.stop(s+t)}function bd(){Dr=!Dr,Dr?(yn??=new AudioContext,yn.resume(),Vs()):yn?.suspend()}function ce(n,t,e){let i=add(n,"button",t);return i.onclick=e,i}function A_(n){Ur=n,window.detailRatio={High:1.65,Medium:1.1,Low:.78}[n],window.frameMS={High:33,Medium:50,Low:67}[n],ps()}Nt("settings").onclick=()=>{openPanel(),add(content,"h2","Play settings"),U_(content);for(let n of["High","Medium","Low"])ce(content,n,()=>{A_(n),dialog.close()},"chip").className="chip";ce(content,"Sound \xB7 "+(Dr?"On":"Off"),()=>{bd(),dialog.close()}).className="chip",ce(content,"Reduce motion \xB7 "+(Ze?"On":"Off"),()=>{Ze=!Ze,dialog.close()}).className="chip"};function Ao(n){n.body.rotation.set(0,0,0),n.body.scale.setScalar(n.profile.manager?1.78:1.5);for(let t of[...n.legs,...n.arms])t.rotation.set(0,0,0);n.poseY=0,n.body.position.set(0,0,0)}function qh(n){if(!n.play)return;let t=n.play,e=Fe[t.id];if(e.players=e.players.filter(i=>i!==n),t.id!=="space"&&e.x<-170){let i=wn.filter(s=>s.x<-168&&!s.owner).sort((s,r)=>Math.abs(s.x-e.x)-Math.abs(r.x-e.x))[0];i&&(n.cell.owner=null,n.cell=i,i.owner=n)}t.heart?.remove(),t.props.removeFromParent(),n.root.quaternion.identity(),n.play=null,Ao(n),n.action="idle",n.wait=22,n.root.position.set(n.cell.x,as(n.cell.x,n.cell.z),n.cell.z),e.players.length||(e.running=!1,e.t=0,e.selected=null,e.grabTime=null,e.holding=null,fn===e&&(fn=null)),e.winner===n&&(e.winner=null),e.holding===n&&(e.holding=null,e.grabTime=null),de===e&&xi()}function C_(n,t,e=!1){kr();let i=Fe[t];if(n.play?.id===t){i.selected=n,Nr(t);return}if(!e){Fi("Wait for the next round or free a place");return}qh(n),Ni(n),n.next&&(n.next.owner=null,n.next=null),Object.assign(n,{manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:30}),n.icon.textContent="",Ao(n);let s=n.play={id:t,phase:"Entering",transition:0,props:xt(n.root,0,0,0),from:n.root.position.clone(),velocity:new U,delay:i.t,rot:0};if((Math.abs(s.from.x-i.x)>i.w+6||Math.abs(s.from.z-i.z)>i.d+6)&&s.from.set(i.x,.2,i.z+Math.min(8,i.d)),t==="sumo"){let r=Xe(s.props,0,1.18,0,1.36,15644801);r.scale.y=.89,si(s.props,0,.85,0,1.27,.19,i.players.length?oe:un).rotation.x=1.57}if(t==="cannon"){s.chute=xt(s.props,0,5,0);for(let r=-3;r<=3;r++){let a=r*.38;k(s.chute,Math.sin(a)*2,Math.cos(a)*2,0,.92,.49,2.2,Ln[r+3]||oe).rotation.z=-a}for(let r of[-1,1])Qe(s.chute,Ht(r*2,.85,0),Ht(r*.48,-3,0),.057,W)}t==="fans"&&(s.heart=add(Zt,"span","\u2665","heart")),i.players.length||(i.t=0,i.changed=0,i.blown=void 0,i.turn=0,i.mode=0,i.grabTime=null,i.hookX=0,i.caught=null),i.players.push(n),i.selected=n,s.slot=Array.from({length:i.cap},(r,a)=>a).find(r=>!i.players.some(a=>a.play.slot===r)),!e&&(He=null,ka=null,Gt.classList.remove("choosing"),ln(),Nr(t,!Eo(i)),i.running&&Fo(i),Vs(530),Fi(n.name+" \xB7 "+i.title),Ne(0))}window.joinPlay=(n,t)=>{n===ee()&&Xn(t)};function Sd(n,t){if(!(n>-102||!Ja))return Object.values(Fe).filter(e=>Math.abs(n-e.x)<=e.w+.5&&t>=e.z-e.d-3&&t<=e.z+e.d).sort((e,i)=>Math.hypot(n-e.x,t-e.z)-Math.hypot(n-i.x,t-i.z))[0]}window.dropPlay=(n,t,e,i)=>{if(i.dest)return!1;let s=Sd(t,e);return s?(window.joinPlay(n,s.id),!0):!1};window.inspectPlay=n=>{let t=Zt.getBoundingClientRect(),e=me.left+(n.clientX-t.left)/t.width*(me.right-me.left),i=(-.8-me.top+(n.clientY-t.top)/t.height*(me.top-me.bottom))/.6,s=Sd(e,i);s&&Xn(s.id)};var R_=Nt("go").onchange;for(let n of Object.values(Fe))Nt("go").add(new Option(n.title,"play-"+n.id));Nt("go").onchange=n=>{if(!n.target.value.startsWith("play-"))return R_(n);let t=n.target.value.slice(5);n.target.selectedIndex=0,Xn(t)};var I_=()=>Re.filter(n=>Lt.born(Lt.uid(n))).map(n=>n.name).join(" & "),yo=[];function ds(n,t,e,i,s,r){if(!Ze)for(let a=0;a<s/(Ur==="High"?1:Ur==="Medium"?2:4)&&yo.length<90;a++){let o=k(n.root,t,e,i,.18,.27,.1,r??Ln[a%6],0);yo.push({m:o,s:n,v:Ht(Math.random()*8-4,3+Math.random()*5,Math.random()*6-3),life:.9})}}function P_(n){let t=n.grabTime==null?-1:n.t-n.grabTime;t>=1&&!n.holding&&t<1.6&&(n.holding=n.players.find((a,o)=>Math.abs(o*2-3-n.hookStart)<.85));let e=Et((t-2)/1.2),i=t<0?n.hookX||0:n.hookStart*(1-e)+4*e,s=4*e,r=6.5-2.08*(Et(t)-Et(t-1))+Et(t-1)-3.25*Et(t-3.2);if(n.hook.position.set(i,r,s),n.wire.position.set(i,(8+r)/2,s),n.wire.scale.y=8-r,t>=4.22){let a=n.holding;n.holding=null,n.grabTime=null,a?ds(n,4,2,4,18):Fi("Try lining up the claw above a colleague")}}window.animateZone=n=>{if(xo+=n,L_(n),!!Ja){for(let t of Object.values(Fe)){if(!Eo(t)&&!t.running&&!t.room?.start)continue;let e=t.t;Ad(t);for(let i of t.anim)i(t.players.length?t.t:Ze?0:xo);if(t.keys)for(let i of t.keys)i.position.y=.81,i.material=Un[W];if(t.flames&&(t.lastCheck==null||xo-t.lastCheck>10)&&(t.lastBirthday=I_(),t.lastCheck=xo,t.label.textContent=t.lastBirthday?"Happy birthday \xB7 "+t.lastBirthday:t.title),t.flames)for(let i of t.flames)i.visible=!(t.t-t.blown<4);t.id==="claw"&&P_(t),de===t&&t.running&&["run","disco","space"].includes(t.id)&&Math.floor(e*2)!==Math.floor(t.t*2)&&Vs([220,330,440,277,370,330,494,415][Math.floor(t.t*2)%8],.23),D_(t,e)}for(let t=yo.length-1;t>=0;t--){let e=yo[t];if((e.life-=n)<=0||!Eo(e.s)){e.m.removeFromParent(),yo.splice(t,1);continue}e.v.y-=14*n,e.m.position.addScaledVector(e.v,n),e.m.rotation.z+=n*7}}};window.animatePlayer=(n,t)=>{let e=n.play;if(!e)return;let i=Fe[e.id],s=i.players.indexOf(n),r=n.body,a=n.root.position;if(e.phase==="Exiting"){let x=Et((e.transition+=t)*2.8);a.copy(e.from),a.z+=x*2,a.y+=Math.sin(x*Math.PI),e.size=1-x,x>=1&&qh(n);return}if(e.heart&&!Eo(i)&&(e.heart.hidden=!0),!Eo(i)&&!i.running&&e.phase!=="Entering")return;let o=i.t,l=o+s*1.47,c=s%2?1:-1,h=i.players.length,u=0,f=0,p=0,m=0,v=0,g=0,d=0,_=.15,b=0,{sin:M,cos:P,abs:E,PI:C}=Math;switch(e.size=1,i.id){case"racer":case"raft":case"spiral":case"mega":case"ufo":[u,f,p,m,v,g,_,d]=w_(i,n,e.slot);break;case"mystery":u=(e.slot-2.5)*2.38,p=6.1,f=.22,_=i.running?1.1:.32;break;case"run":{let x=o-8*(i.running?e.order:s);if(f=.82,p=-7,u=c*3.12,p+=Math.floor(s/2)*3.2,x>=0&&x<8){let T=Et(x/.48)-Et((x-7.52)/.48);u=u*(1-T)+.24*M(x*5),p=p*(1-T)+T*(-7+14*(Et(x/3)-Et((x-5)/3)));let I=x>3&&x<5;v=C*2*Et((x-3)/1.6)+C*Et((x-4.7)/.45)-C*Et((x-7.5)/.5),g=I?.21*M(x*4):.09*M(x*6),d=I?.18:.57*M(x*9),_=I?1.28:.22,f+=.1*E(M(x*9))}let y=Et((o-(i.room?.count||h)*8)/1.3)-Et((o-(i.room?.count||h)*8-3)/1.4);u=u*1.28*(1-y)+(s%4-1.5)*2*y,p=p*1.18*(1-y)+(7-Math.floor(s/4)*3)*y,m=y*.6*M((o-h*8)*2),_+=y;break}case"fans":p=s*3-9,f=1.14,v=1.2,d=1.35,_=1.3,b=.42*M(8*l),e.heart.hidden=M(l*2)<.1,Nn(e.heart,i.x,5+M(l*2),i.z+p);break;case"king":f=1.8,d=1.32,p=.45,_=.6,b=.52*M(o*4);break;case"disco":u=(s%5-(Math.min(h,5)-1)/2)*5,f=.55+.52*E(M(l*4)),p=Math.floor(s/5)*3.6-3.6,g=.27*M(l*4),v=e.mode===0?M(l*3):.35,_=1.7+M(l*3),d=.6*M(l*5),e.mode===1&&(u+=M(l*3)),e.mode===2&&(b=M(l*4));break;case"claw":u=s*2-3,f=1.4,n===i.holding&&(u=i.hook.position.x,f=i.hook.position.y-3,p=i.hook.position.z,g=.13*M(o*6));break;case"cake":{let x=(o*.48+s)%4,y=1-P(x*C/2);f=2+1.63*y+E(M(x*C))*.56,u=(4.8-y*1.63)*M(l),p=(4.8-y*1.63)*P(l),d=.3*M(o*6),_=1;break}case"keys":{let x=o*1.75+s*2,y=Math.floor(x)%12,T=x%1,I=i.keys[y],R=i.keys[(y+1)%12];u=I.position.x+(R.position.x-I.position.x)*Et(T),p=I.position.z+(R.position.z-I.position.z)*Et(T),f=1.04+2.24*M(T*C),T<.24&&(I.position.y=.62,I.material=Un[Ln[y%6]]||Un[vn],e.key!==y&&(de===i&&i.running&&Vs(260*2**(y/12)),e.key=y)),_=1;break}case"cannon":{let x=Oh((o-5*(i.running?e.order:s))/5);u=-2+5*Et(x),f=2.7+9*M(x*C)-2.2*x,p=2-4*x,g=x<.5?-2*C*Et(x*2):.12*M(o*5),e.chute.visible=x>.5&&x<.99,_=2.3,i.running&&x>0&&x<.58&&t&&ds(i,u,f,p,2,Ln[Math.floor(o*12)%6]),x===0&&s&&(u=-4+2*(s%4),p=5+Math.floor(s/4)*2,f=.3,_=.25),x===1&&(u=3-s*.94,p=-3,_=.2);break}case"bounce":{let x=i.running?l*.65%1:0,y=M(x*C);u=c*(2+2.8*(1-P(l*.65*C))/2),p=s>1?1.8:-2.6,f=1.72+(E(u)-2)*.46+6*y,m=C*2*Et((x-.17)/.64),_=2*y;break}case"sumo":{let x=o%3;u=c*(h===1?2:1.21+2*E(P(o*C/3))),f=1.72,v=-c*1.47,g=h<2?0:-c*1.39*(Et((x-1.5)*3)-Et((x-2.1)*2)),_=1.35,h>1&&x>1.46&&x<1.55&&i.running&&t&&ds(i,0,3,0,4,xe);break}case"space":{s=e.slot,l=o*(.81+.016*s)+s*2.399;let x=l*.39+s*2.31;if(u=((s+3)%6-2.5)*7+3*M(x),p=((Math.floor(s/6)+2)%5-2)*5+2*P(x),f=5+2.6*M(x),g=.54*M(l)+l*.38,m=.33*P(l),_=1.24,v=.48*M(x),(e.mode===1||e.mode===2)&&(u=(s%6-(Math.min(h,6)-1)/2)*4,p=Math.floor(s/6)*5-10,g=m=0,f=.45+(e.mode===1?5*E(M(l*.89)):0),d=.28*M(l*4)),e.mode===3&&(_=1.5+M(l*4),d=.8*P(l*4),g=l*1.64,m=.44*M(l*2)),e.mode===4&&i.running){let y=(o-(i.changed||0)+s)%7,T=18*(1-Et(y/4));u=-19+T*P(y*3),p=8+T*.35*M(y*3),f=3+T*.46*M(y*3)+T*.36,g=y*4,e.size=1-Et(y-3),y>4&&(e.size=Et(y-4),u=19-20*Et((y-4)/3),p=8,f=3+6*M((y-4)*C/3))}if(e.mode===5){let[y,T,I,R]=i.planets[s%3];u=y+(R+3)*P(l),p=I+(R+3)*M(l),f=T+1+2*M(l),g=l}if((e.mode===2||!i.running)&&(u=(s%6-(Math.min(h,6)-1)/2)*4.2,p=Math.floor(s/6)*4-2,f=.6,g=m=v=0),u*=1.48,e.origin){let y=Et((o-i.changed)/1.1);u=u*y+(e.origin.x-i.x)*(1-y),f=f*y+e.origin.y*(1-y),p=p*y+(e.origin.z-i.z)*(1-y),y===1&&(e.origin=null)}if(i.running||(e.drift=null),!Ze&&i.running&&t){let y=Ht(u,f,p);e.drift??=y.clone();let T=Math.min(t,.05);e.velocity.addScaledVector(y.sub(e.drift),T*92).multiplyScalar(Math.exp(-14*T)),e.drift.addScaledVector(e.velocity,T),e.mode!==4?(u=e.drift.x,f=e.drift.y,p=e.drift.z):e.drift.set(u,f,p)}else e.drift&&!Ze&&e.mode!==4&&(u=e.drift.x,f=e.drift.y,p=e.drift.z);break}}let D=dn||Ze?1:Et((e.transition+=t)*2);e.phase=D<1?"Entering":i.running?"Playing":"Ready",a.set(i.x+u,f,i.z+p),D<1&&(a.lerp(e.from,1-D),a.y+=M(C*D)*1.3),r.position.y=(r.userData.lift||0)*(n.profile.manager?1.78:1.5),r.rotation.set(Ze?0:m,v,Ze?0:g);for(let x=0;x<2;x++){let y=x?-1:1;n.legs[x].rotation.x=d*(i.id==="fans"||i.id==="king"||i.id==="mega"||Md.includes(i.id)?-1:y),n.arms[x].rotation.x=-_+y*d*.36,n.arms[x].rotation.z=y*(.16+b)}};var go=[];function L_(n){if(n){for(let t=go.length-1;t>=0;t--){let e=go[t];e.scale.multiplyScalar(Math.exp(-3.5*n)),e.scale.x<.09&&(e.removeFromParent(),go.splice(t,1))}if(!(Ze||Ur==="Low"||go.length>45))for(let t of Re){let e=t.body.userData.shoe;if(![9,10,14,17,19].includes(e)||t.hit.hidden||!t.next&&!(t.play?.id==="run"&&Fe.run.running))continue;let i=t.root.position;if(!(t.lastPrint&&t.lastPrint.distanceTo(i)<.39)){t.lastPrint=i.clone();for(let s of[-1,1]){let r=e===17?Ln[Math.floor(xo*7)%6]:e===9?xe:ke,a=k(ne,i.x+s*.28,i.y+.04,i.z,.21,.042,.34,r,0);a.rotation.y=t.body.rotation.y,go.push(a)}}}}}var Co=.65,fn=null;function Nr(n,t=!1){kr();let e=Fe[n];de!==e&&(fn=null),de=e,Ve.hidden=!1,e.running&&t?Fo(e):t&&(document.body.classList.contains("mobileWorld")?je(e.x,2-e.z*.6,23):Yh(e)),xi()}function Yh(n){je(n.x,(n.id==="mega"?6:3)-n.z*.6,Math.max(n.w*2.18,bn*(n.d*1.32+10)),!0)}window.focusPlayerGame=n=>{if(n.play){let t=Fe[n.play.id];t.selected=n,Nr(t.id)}};window.changeZone=n=>{fn=null,de=null,Ve.hidden=!0,n>=5&&n!==12&&kr()};window.unhookRide=()=>fn=null;function Fo(n){ln(),n.view==="Overview"?Yh(n):fn=n}window.rideLens=n=>{if(!fn?.selected?.play||!n)return;let t=fn.selected.root.position,e=Ze?1:1-Math.exp(-n*5);ve+=(t.x-ve)*e,Ce+=(-.6*t.z+.8*t.y+1-Ce)*e,ae+=(68/Math.max(fn.view==="Rider View"?11:19,bn*(fn.view==="Rider View"?8:13))-ae)*e,li(!1)};function D_(n,t){let e=n.t;if(n.id==="mystery"&&E_(n),(n.ship||n.cars||n.paths)&&S_(n),!!n.running){if(n.id==="cannon"&&Math.floor(e/5)!==Math.floor(t/5)&&n.players[Math.floor(e/5)]&&(n.selected=n.players[Math.floor(e/5)],de===n&&xi()),n.id==="run"){let i=Math.floor(e/8);if(i<n.players.length&&e%8>=3&&t%8<3)for(let s of[-1,1])ds(n,s*3,2,8,25,xe);i<n.players.length&&Math.floor(t/8)!==i&&(n.selected=n.players[i],de===n&&xi())}de===n&&n.running&&t<.4&&e>=.4&&Vs(330,.18),de===n&&Md.includes(n.id)&&Math.floor(t)!==Math.floor(e)&&e<=4&&Vs(360+e*115)}}var wd=matchMedia("(max-width: 780px), (max-width: 990px) and (max-height: 550px)"),$a=localStorage.getItem("odd.layout")||"Auto Detect";function U_(n){let t=add(n,"input");t.type="range",t.min=0,t.max=100,t.value=Co*100,t.setAttribute("aria-label","Volume"),t.oninput=()=>Co=t.value/100,add(n,"h3","Display");for(let e of["Auto Detect","Desktop Mode","Mobile Mode"])ce(n,(e===$a?"\u2713 ":"")+e,()=>{$a=e,localStorage.setItem("odd.layout",e),dialog.close(),Zh()}).className="chip"}function Zh(){let n=$a==="Mobile Mode"||$a==="Auto Detect"&&wd.matches;document.body.classList.toggle("mobileWorld",n),n&&!de&&(ae=68/23),ps()}function N_(n){let t=Re.find(i=>Lt.uid(i)===Lt.current());if(!t)return Nt("mine").click();let e=t.root.position;ln(),zr=t,je(e.x,-.6*e.z+.8*e.y+1.4,18),n&&(wo++,Gn=t,ae=68/18,No(1),Ne(0))}function F_(){openPanel(),add(content,"h2","Explore"),ce(content,"Reset to Office",()=>{dialog.close(),Nt("reset").click(),Nt("office").scrollIntoView()}).className="chip";for(let n of Pn.querySelectorAll(".districts button"))ce(content,n.textContent,()=>{dialog.close(),n.click(),n.dataset.zone!=null&&Nt("office").scrollIntoView()}).className="chip";add(content,"h3","Little Japan");for(let[n,[t,,e,i]]of Object.entries(gi))ce(content,t,()=>{dialog.close(),Nt("office").scrollIntoView(),je(e,1-i*.6,27,!0)}).className="chip";for(let[n,t,e]of ja.filter(([,i])=>typeof i=="number").slice(-9))ce(content,n,()=>{dialog.close();let i=ee();i?rl(i,{dest:{x:t,z:e}}):je(t,-e*.6,52)}).className="chip";ce(content,"Shops",Jh).className="chip",add(content,"h3","Play together");for(let n of Object.keys(Oi))ce(content,Oi[n],()=>{dialog.close(),ol(n)}).className="chip";for(let n of Object.values(Fe))ce(content,n.title,()=>{dialog.close(),Nt("office").scrollIntoView(),Xn(n.id)}).className="chip"}var Td=add(Pn,"div","","worldDock"),jh=add(Pn,"div","","worldQuick");Pn.prepend(jh);for(let[n,t]of[["World",F_],["Profile",()=>Nt("mine").click()],["Backpack",()=>Lt.backpack()],["Chat",()=>Nt("mail").click()],["Feed",()=>Nt("feedBtn").click()]])ce(Td,n,t);function O_(){ln(),ri(),ae=68/23,li()}for(let[n,t]of[["Reset",O_],["Shops",Jh],["Follow Me",()=>N_(!0)],["Find",()=>Nt("find").click()],["Options",()=>Nt("settings").click()]])ce(jh,n,t);wd.onchange=Zh;Zh();for(let n of[Ve,Td,jh]){let t;n.addEventListener("touchstart",e=>{let i=e.touches[0];t=e.touches.length===1&&e.target.closest("button")?{x:i.clientX,y:i.clientY,b:e.target.closest("button")}:null},{passive:!0}),n.addEventListener("touchend",e=>{let i=e.changedTouches[0],s=t;t=null,!(!s||e.touches.length||Math.hypot(s.x-i.clientX,s.y-i.clientY)>9||!s.b.isConnected)&&(e.preventDefault(),s.b.click())},{passive:!1})}var Wn=Object.fromEntries(Object.entries(Oi).map(([n,t])=>[n,{id:n,title:t,players:[],classic:!0,cap:tn.filter(e=>e.kind===n&&e.ride?.g).length}])),oi=()=>Lt.current(),Ka=n=>Re.find(t=>Lt.uid(t)===n),ee=()=>Lt.member()?Ka(oi()):null,Qa=document.createElement("div");Qa.id="invites";Pn.before(Qa);var Ed=0,Hf=-1,Gf,Wf="",Xf=!1,Dn=()=>Date.now()+Ed;function Ad(n){let t=n.room,e=n.running;n.running=!!t?.start&&Dn()>=t.start&&(!t.end||Dn()<t.end),n.t=n.running?(Dn()-t.start)/1e3:0,!e&&n.running&&(n.id==="claw"&&(n.grabTime=0,n.hookStart=t.hook),n.id==="mystery"&&(n.winner=Ka(t.owner)),n.id==="cake"&&(n.blown=0,ds(n,0,6,0,40)),n.id==="fans"&&ds(n,0,4,1,21),de===n&&!n.classic&&(n.saved=[ve,Ce,68/ae],Fo(n),Vs(550))),e&&!n.running&&(n.holding=null,n.grabTime=null,fn===n&&(fn=null))}function B_(n){if(n.now<Hf)return;Hf=n.now,Ed=n.now-Date.now(),window.jpSync?.(n);let t=new Map(n.rooms.map(i=>[i.id,i]));for(let i of Re){let s=Lt.uid(i),r=n.rooms.find(o=>o.seats.some(l=>l.uid===s)),a=n.moves[s];i.liveGate&&!r&&i.root.position.set(i.cell.x,.1,i.cell.z),i.liveGate=null,i.liveRoom=r?.id,i.play&&i.play.id!==r?.id&&qh(i),i.sharedSeat&&(i.sharedSeat.kind!==r?.id||!r.start||r.start>n.now)&&(["tuk","dino"].includes(i.sharedSeat.kind)&&(i.lastCab={x:i.sharedSeat.x,z:i.sharedSeat.z}),Ni(i),i.sharedSeat=null,Ao(i),i.action="idle",i.wait=12,i.root.position.set(i.cell.x,.1,i.cell.z)),(r||i.manual)&&(i.parked=!1),!r&&a&&a.stamp!==i.walkStamp&&(i.walkStamp=a.stamp,a.exit||a.jump?qf(i,a):(a.from&&qf(i,{ride:a.from}),f_(i,{...a}))),i.liveState=r?r.start&&r.start<=n.now?"Playing":"Waiting":a?.exit&&n.now-a.stamp<600?"Exiting":n.online.includes(s)?i.manual?"Walking":"Idle":"Offline"}for(let i of[...Object.values(Fe),...Object.values(Wn)]){let s=t.get(i.id);if(!s&&!i.room)continue;let r=s?.seats||[],a=[];for(let o of r){let l=Ka(o.uid);if(l)if(a.push(l),i.classic){let c=tn.filter(h=>h.kind===i.id&&h.ride?.g)[o.slot];!s.start||s.start>n.now?c&&(l.next&&(l.next.owner=null),Ni(l),Object.assign(l,{wait:10,next:null,path:[],manual:null,goal:null,action:"idle",leaving:!1,liveGate:c.gate}),Ao(l)):c&&l.sharedSeat!==c&&(Ni(l),l.next&&(l.next.owner=null),Object.assign(l,{manual:null,next:null,path:[],goal:null,leaving:!1,action:i.id,sharedSeat:c,seat:c,boarded:!0}),c.owner=l)}else l.play||(He===l&&(He=null,Gt.classList.remove("choosing")),C_(l,i.id,!0)),Object.assign(l.play,{slot:o.slot,order:o.order,mode:o.mode,alienMode:o.alien}),i.room?.round!==s.round&&(l.play.drift=null,l.play.splashed=!1,l.play.origin=null)}i.room=s,i.players=a,i.selected=a.includes(ee())?ee():a[0],s?.start&&Object.assign(i,{col:s.col,row:s.row,hookX:s.hook}),Ad(i)}G_(),n.win&&Gf!==n.win.round&&(Gf=n.win.round,Xf&&n.now-n.win.stamp<15e3&&Lt.sync().then(()=>{ee()&&Lt.toast("Mystery Collection \xB7 "+Fh[n.win.pick])})),Xf=!0,Qa.replaceChildren();for(let i of n.invites){let s=add(Qa,"div",(Ka(i.from)?.name||"A colleague")+" invited you to join "+(Fe[i.game]||Wn[i.game]).title+"! ");ce(s,"JOIN",async()=>{await $e("accept",i.id)&&Cd(i.game)}),ce(s,"DECLINE",()=>$e("decline",i.id))}let e=JSON.stringify([oi(),n.rooms]);(e!==Wf||n.moves[oi()]?.stamp===n.now)&&(Wf=e,xi(),Ne(0))}function Cd(n){Fe[n]?Nr(n,!0):ol(n)}async function $e(n,t="",e={},i=""){let s=oi();try{let r=await Lt.rpc("arena",{id:t,to:i,data:{action:n,...e}});return s!==oi()?void 0:(B_(r),n==="invite"&&Lt.toast("Invitation sent"),(n==="join"||n==="accept"||n==="play")&&ri(),["start","accept","join","play","move"].includes(n)&&dn&&Nt("pause").click(),!0)}catch(r){["pulse","snapshot"].includes(n)?de&&(Ve.dataset.connection="offline"):Lt.toast(r.message)}}window.pullWorld=n=>$e(n&&Lt.member()?"pulse":"snapshot");setInterval(()=>{document.hidden||window.pullWorld(!0)},24e3);document.addEventListener("visibilitychange",()=>{document.hidden||window.pullWorld(!0)});setInterval(()=>{document.hidden||(!Lt.member()||!window.socketReady?.())&&window.pullWorld()},5e3);function z_(n){openPanel(),add(content,"small",n.title),add(content,"h2","Invite to play");let t=add(content,"input");t.placeholder="Search colleagues";let e=add(content,"div");e.id="results",t.oninput=()=>{e.replaceChildren();for(let i of Re)if(i!==ee()&&i.name.toLowerCase().includes(t.value.toLowerCase())){let s=ce(e,i.name+(i.liveRoom?" \xB7 Busy":" \xB7 Invite"),()=>{dialog.close(),$e("invite",n.id,{},Lt.uid(i))});s.disabled=!!i.liveRoom}},t.oninput()}function xi(){let n=de;if(!n||Ve.hidden)return;let t=n.room,e=t?.seats.find(o=>o.uid===oi()),i=!!e&&t.seats[0]===e,s=(o,l)=>ce(Ve,o,l);function r(o,l,c,h){let u=add(Ve,"select");u.setAttribute("aria-label",o),l.forEach((f,p)=>u.add(new Option(f,p))),u.value=c,u.onchange=()=>h(+u.value)}Ve.replaceChildren(),n.status=add(Ve,"strong"),Rd(n);let a=ee()?.liveRoom;if(!Lt.member())add(Ve,"span","Spectating \xB7 Use your personal link to join");else if(!e)a?s("Back to my ride",()=>Cd(a)):s("Play",()=>Xn(n.id));else{if(i&&!t.start){if(["claw","mystery"].includes(n.id))for(let[o,l,c]of[["\u2190",-1,0],["\u2192",1,0],["\u2191",0,-1],["\u2193",0,1]])c&&n.id==="claw"||s(o,()=>{n.col=wh((n.col||0)+l,2),n.row=wh((n.row||0)+c,1),n.hookX=wh((n.hookX||0)+l,4),Ne(0)});s(["claw","mystery"].includes(n.id)?"GRAB!":"Play",()=>$e("start",n.id,{round:t.round,col:n.col,row:n.row,hook:n.hookX})).className="startPlay"}else(!t.start||n.id==="mystery")&&add(Ve,"span","Queue \xB7 "+(t.seats.indexOf(e)+1));n.players.length<n.cap&&s("Invite",()=>z_(n)),(n.id==="space"||n.id==="disco")&&r("Movement",n.id==="space"?["Zero Gravity","Moon Gravity","Normal Gravity","Space Dance","Black Hole","Planet Orbit"]:["Twist","Shuffle","Wave"],e.mode,o=>$e("mode",n.id,{mode:o})),n.id==="ufo"&&(s(n.inside?"Exterior":"Interior",()=>{n.inside=!n.inside,xi(),Ne(0)}),s("Alien "+(e.alien?"\u2713":""),()=>$e("mode",n.id,{mode:0,alien:!e.alien,transfer:e.transfer})),s(e.transfer?"Return to ground":"To Zero Gravity",()=>$e("mode",n.id,{mode:0,alien:e.alien,transfer:!e.transfer}))),n.id==="space"&&s("Catch a prop",()=>{let o=ee(),l=n.props[o.play.slot%n.props.length];l.userData.fly=o,l.userData.until=n.t+3}),n.id==="disco"&&s("Lights",()=>{n.theme=(n.theme+1)%3,Ne(0)}),n.id==="mystery"&&s("Collection",()=>window.mysteryShelf(ee()))}if(!n.classic){let o=["Follow","Overview","Rider View"];r("Camera",o,Math.max(0,o.indexOf(n.view)),l=>{n.view=o[l],Fo(n)})}s(Dr?"Mute":"Sound",()=>{bd(),xi()}),s("\xD7",()=>{de=null,fn=null,Ve.hidden=!0})}function Rd(n){let t=n.room,e=Math.ceil((t?.start-Dn())/1e3),i=n.title+" \xB7 "+(e>0?"Starting in "+e:t?.start?"Playing":"Ready")+" \xB7 "+n.players.length+"/"+n.cap;n.status&&n.status.textContent!==i&&(n.status.textContent=i)}setInterval(()=>{de&&Rd(de);for(let n of Object.values(Wn))n.room?.start&&!n.running&&Dn()>=n.room.start&&(n.running=!0,window.pullWorld())},300);window.parkTime=()=>Dn()/1e3;function Jh(){openPanel(),add(content,"h2","Shopping District"),window.shopNames.forEach((n,t)=>ce(content,n,()=>Lt.storeView(t)).className="chip")}Nt("shops").onclick=Jh;document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&Pn.contains(dialog)&&document.body.append(dialog)});function k_(){let n=ee();if(!n)return Nt("mine").click();ln(),zr=n,Gn=n,Fs=!0;let t=n.root.position;ve=t.x,Ce=-.6*t.z+.8*t.y+1.35,ae=68/(document.body.classList.contains("mobileWorld")?16:26),Nt("follow").textContent="Follow \u2713",Nt("follow").setAttribute("aria-pressed","true"),li(),n.tag.animate?.([{outline:"3px solid #ffce62"},{outline:"3px solid transparent"}],{duration:1100})}var V_=ce(Gt,"Find me",k_);V_.id="findMeNow";var Ro=ce(Gt,"Leave \xB7 \u96E2\u958B",()=>{let n=ee()?.liveRoom;n&&$e("leave",n)});Ro.id="quitRide";Ro.hidden=!0;var Tr,Eh=!1;function H_(n){let t={x:n.clientX,y:n.clientY,t:performance.now()};if(Tr&&t.t-Tr.t<440&&Math.hypot(t.x-Tr.x,t.y-Tr.y)<19){Tr=null;let e=ee();e&&rl(e,{walk:!0,clientX:n.clientX,clientY:n.clientY})}else Tr=t}function G_(){let n=ee()?.liveRoom;Ro.hidden=!n||!!gi[n],Gs(),n?gi[n]?(Ve.hidden=!0,de=null,fn=null):de&&de.id!==n&&(Fe[n]?Nr(n):(de=Wn[n],Ve.hidden=!1,xi())):de?.mine&&(de.mine=!1,de=null,Ve.hidden=!0,fn=null),n&&de&&(de.mine=!0)}async function Xn(n,t){let e=ee(),i=Fe[n]||Wn[n];if(!e)return Fe[n]?Nr(n,!0):(de=i,Ve.hidden=!1,xi()),Lt.toast("Open your personal link to play");if(!Eh&&!(e.liveRoom&&e.liveRoom!==n&&!confirm("Leave your current activity?"))){Eh=!0;try{if(ri(),ln(),Fe[n]&&kr(),n==="tuk"&&t==null&&(t=tn.filter(s=>s.kind==="tuk"&&s.ride?.g).map((s,r)=>({i:r,d:Math.hypot(s.x-ve,s.z+Ce/.6)})).sort((s,r)=>s.d-r.d)[0]?.i),!await $e("play",n,{slot:t}))return;de=i,i.mine=!0,Ve.hidden=!0,Gs(),i.classic?(Gn=e,ae=68/(document.body.classList.contains("mobileWorld")?21:44),No(1),li()):(Yh(i),i.running&&Fo(i)),Ne(0)}finally{Eh=!1}}}var Id={dino:[136,4],ship:[-84,4],cars:[-53,25],pool:[-84,25],coaster:[-51,4],boat:[0,Bi(0)-2],tuk:[136,6]};function qf(n,t){let e=Fe[t.ride],i=Id[t.ride]||(e?[e.x,Math.min(e.z+e.d+1,e.x<-170?75:73)]:[t.x,t.z]),s=["tuk","dino"].includes(t.ride)&&n.lastCab?{...n.lastCab,z:n.lastCab.z+2.8}:{x:i[0],z:i[1]};e&&kr(),n.next&&(n.next.owner=null),Ni(n),n.cell.owner=null;let r=wn.filter(o=>!o.owner&&!o.station).sort((o,l)=>an(o,s)-an(l,s))[0];r.owner=n,Object.assign(n,{cell:r,manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:300,parked:!0,angle:0}),Ao(n),n.root.quaternion.identity();let a=e?s:r;if(n.root.position.set(a.x,as(a.x,a.z),a.z),n===ee()){if(ln(),He=null,zr=n,t.jump&&n.pendingDrop&&an(n.pendingDrop,t)<.01){Ne(0);return}ve=a.x,Ce=1.4-a.z*.6,ae=68/(document.body.classList.contains("mobileWorld")?22:46),li(!1),Ne(0)}}var W_={dino:"Ride",pool:"Swim",boat:"Board",tuk:"Ride",mystery:"Grab!",claw:"Grab!",disco:"Dance",run:"Walk",fans:"Cheer",king:"Sit",cannon:"Fire!",bounce:"Jump",space:"Float",cake:"Celebrate",keys:"Play",sumo:"Battle",racer:"Slide",spiral:"Slide",raft:"Slide",ufo:"Fly"};window.positionRide=n=>{let t=n.node.dataset.ride||n.node.dataset.play;if(!t)return!1;if(!n.strip){let r=n.strip=add(Zt,"div","","rideStrip");r.dataset.facility=t,r.append(n.node),n.startBtn=ce(r,W_[t]||"Start Ride",()=>Xn(t)),n.startBtn.className="rideStart",n.more=ce(r,"\xB7\xB7\xB7",()=>{de=Fe[t]||Wn[t],Ve.hidden=!Ve.hidden,xi()}),n.more.setAttribute("aria-label","Ride options"),n.more.className="rideOptions"}let e=n.strip,i=ee()?.liveRoom===t;n.on!==i&&(n.on=i,e.classList.toggle("inRide",i),n.more.hidden=!i,n.startBtn.hidden=i,i&&(e.insertBefore(Ro,n.more),Ro.hidden=!1));let s=Wn[t]||Fe[t];if(s){let r=s.players.length+"/"+s.cap;n.count!==r&&(n.count=r,n.node.title=s.title+" \xB7 "+r,n.node.dataset.seats=r)}if(Nn(e,n.x,n.y,n.z),i){let[r,a]=rs(n.x,n.y,n.z);e.style.left="clamp(min(48%, 144px), "+r+"%, max(52%, 100% - 144px))",e.style.top="clamp(34px, "+a+"%, 100% - 82px)"}return!0};Gs();{let c=function(h){if(!s||!r||o&&Ze)return;o=Ze,a+=h,i.clearRect(0,0,s,r),i.lineCap="round";let u=Math.min(76,r*.32,s*.125);for(let f=0;f<2;f++){let p=o?.68:a+(f?1.94:.38),m=Math.floor(p/3.1),v=p%3.1;if(v>2.48)continue;let g=.14+.065*(1+Math.sin(m*4.1+f)),d=s*(f?1-g:g),_=r*(.39+.065*Math.cos(m*3+f)),b=l[(m*3+f)%l.length];if(i.shadowColor="#572323",i.shadowBlur=2,v<.42){let C=v/.42;i.strokeStyle="#fff0a3",i.lineWidth=2,i.beginPath(),i.moveTo(d,_+(1-C)*r*.54),i.lineTo(d,_+(1-C)*r*.54+12),i.stroke();continue}let M=(v-.42)/2.06,P=u*(1-(1-M)**3),E=Ur==="Low"?18:32;for(let C=0;C<E;C++){let D=C*Math.PI*2/E+m*.56,x=C%2?1:.68,y=Math.cos(D)*x,T=Math.sin(D)*x,I=d+P*y,R=_+P*T+M*M*u*.62;i.globalAlpha=Math.min(1,(1-M)*1.65),i.strokeStyle=C%3?b:"#fff3bc",i.lineWidth=C%2?2.5:1.7,i.beginPath(),i.moveTo(I,R),i.lineTo(I-y*P*.22,R-T*P*.22-M*4),i.stroke(),i.fillStyle="#fff9d9",i.fillRect(I-1,R-1,2.6,2.6),C%4===0&&M>.18&&(i.globalAlpha*=.6+.4*Math.sin(C+M*19),i.fillRect(I-4,R,9,1.5),i.fillRect(I,R-4,1.5,9))}i.globalAlpha=1}},n=add(Gt,"div","","festiveSky"),t=add(n,"canvas");t.setAttribute("aria-hidden","true");let e=add(n,"div","","yearRibbon");e.innerHTML='<i aria-hidden="true">\u2726</i> Happy New Year <b>2027</b> <i aria-hidden="true">\u2726</i>';let i=t.getContext("2d"),s=0,r=0,a=0,o=!1;new ResizeObserver(()=>{s=t.clientWidth,r=t.clientHeight;let h=Math.min(1.6,devicePixelRatio);t.width=Math.round(s*h),t.height=Math.round(r*h),i.setTransform(h,0,0,h,0,0),o=!1,c(0)}).observe(t);let l=["#ffc242","#ff547c","#4dfaea","#ffa041","#b995ff"];window.newYearFrame=c}var Pd={},Ld=["Maneki-neko","Sakura crown","Kitsune mask","Indigo yukata","Samurai crest","Matsuri coat","Fuji cap","Daruma","Paper lantern","Petal wings","Firefly halo","Sushi buddy","Ramen hat"],X_=[["\u5927\u5409","Great Blessing","Your kindness will come back to you twice over."],["\u4E2D\u5409","Middle Blessing","A small detour brings a welcome surprise."],["\u5C0F\u5409","Small Blessing","A shared snack will brighten your afternoon."],["\u5409","Blessing","Someone will remember your thoughtful words."],["\u672B\u5409","Future Blessing","Give a good idea one more day to bloom."]],us={},Yf="",Va=!1,vo="Auto",Ah=!1,al=add(Gt,"div","","jpTitle");add(al,"strong","LITTLE JAPAN");add(al,"span","The Land of Surprises");var q_=ce(al,"Auto",()=>{vo={Auto:"Day",Day:"Night",Night:"Auto"}[vo],q_.textContent=vo,Ne(0)}),Ch=add(Gt,"div","","jpTimer");function $h(){openPanel(),add(content,"small","LITTLE JAPAN \u2022 GACHAPON"),add(content,"h2","Japan Collection");let n=Lt.all("japan").filter(e=>e.author===oi());add(content,"p",n.length+" / 13 \xB7 Collect all thirteen keepsakes.");let t=add(content,"div","","jpList");Ld.forEach((e,i)=>add(t,"div",(n.some(s=>s.data.pick===i)?"\u{1F381}  ":"\u25CB  ")+e))}window.japanShelf=$h;function Dd(n,t){if(openPanel(),add(content,"small",n==="fortune"?"\u4ECA\u65E5\u306E\u904B\u52E2  /  BANGKOK TIME":"LITTLE JAPAN \u2022 GACHAPON"),n==="fortune"){let[e,i,s]=X_[t];add(content,"div",e,"jpPaper"),add(content,"h2",i),add(content,"p",s)}else add(content,"div",["\u{1F408}","\u{1F338}","\u{1F98A}","\u{1F458}","\u2694\uFE0F","\u{1F3EE}","\u{1F5FB}","\u{1F38E}","\u{1F3EE}","\u{1FABD}","\u2728","\u{1F363}","\u{1F35C}"][t],"jpPaper"),add(content,"h2",Ld[t]),ce(content,"Japan Collection",$h).className="chip";ce(content,"Back to Japan",()=>dialog.close()).className="chip"}window.jpSync=n=>{us=n,sd=(n.storm||0)+12e3;for(let t of["fortune","japanWin"]){let e=n[t];e&&e.at>n.now-7e3&&Yf!==e.at&&!dialog.open&&(Yf=e.at,Dd(t,e.pick),t==="japanWin"&&Lt.sync())}};function Y_(){openPanel(),add(content,"small","\u9B54\u6CD5\u3089\u30FC\u3081\u3093 \u2022 30 SECOND TRANSFORMATIONS"),add(content,"h2","Magical Ramen Shop"),["Tonkotsu","Spicy Miso","Shoyu"].forEach((t,e)=>{let i=ce(content,"",()=>{dialog.close(),Ud("ramen",e)});i.className="jpDish";let s=add(i,"canvas");s.width=160,s.height=128;let r=s.getContext("2d");function a(l,c,h,u,f){r.fillStyle=f,r.beginPath(),r.ellipse(l,c,h,u,0,0,Math.PI*2),r.fill()}a(80,78,62,43,["#294564","#8b3132","#463327"][e]),a(80,59,69,46,"#f9ebd7"),a(80,58,63,40,["#eaba7b","#cb4c21","#9e542c"][e]);for(let l=0;l<8;l++)r.strokeStyle="#ffdc86",r.lineWidth=3,r.beginPath(),r.moveTo(32,44+l*4),r.bezierCurveTo(52,12+l*6,81,90+l*2,127,38+l*5),r.stroke();for(let l=0;l<=e;l++)a(46+24*l,44,17,14,"#f6b3a0"),a(46+24*l,44,11,9,"#ab5847");a(106,68,21,16,"#fff6d9"),a(107,68,11,10,"#ffa229");for(let l=0;l<9;l++)a(42+l*4,70+Math.sin(l)*6,4,3,e===1?"#a71914":"#54813d");let o=add(i,"span");add(o,"strong",t+" Ramen"),add(o,"small",["Creamy broth \xB7 Bouncy mochi","Chilli and miso \xB7 Fiery cheeks","Soy broth \xB7 Sumo swagger"][e])})}async function Ud(n,t){let e=ee();if(!e)return Lt.toast("Use your personal link to play.");if(!Ah){if(n==="fortune"&&us.fortune?.day===new Date(Dn()+252e5).toISOString().slice(0,10))return Dd(n,us.fortune.pick);if(n==="ramen"&&t==null)return Y_();if(e.liveRoom!==n){Ah=!0;try{if(e.liveRoom&&(!confirm("Leave your current activity?")||!await $e("leave",e.liveRoom)))return;if(await $e("play",n,{item:t})){let[,,i,s]=gi[n];de=null,Ve.hidden=!0,je(i,1.6-s*.6,Math.max(30,bn*20),!0)}}finally{Ah=!1}}}}var Z_=["Salmon","Tuna","Tamago","Shrimp","Cucumber","Wasabi","Matcha"];function Rr(n,t){if(ee()?.liveRoom===n){if(n==="taiko"&&Va){yn??=new AudioContext,yn.resume();let e=yn.createOscillator(),i=yn.createGain(),s=yn.currentTime;e.frequency.setValueAtTime(176,s),e.frequency.exponentialRampToValueAtTime(48,s+.21),i.gain.setValueAtTime(Co*.52,s),i.gain.exponentialRampToValueAtTime(.001,s+.32),e.connect(i),i.connect(yn.destination),e.start(),e.stop(s+.33)}$e("interact",n,{item:t})}}window.addEventListener("keydown",n=>{n.code==="Space"&&!n.repeat&&!dialog.open&&!n.target.closest("input,textarea,button,select,[contenteditable]")&&["taiko","dohyo"].includes(ee()?.liveRoom)&&(n.preventDefault(),Rr(ee().liveRoom))});for(let[n,[t,e,i,s,r]]of Object.entries(gi)){Wn[n]={id:n,title:t,classic:!0,players:[],cap:r},Id[n]=[i,s+5];for(let f=0;f<r;f++)tn.push({kind:n,ride:{g:xt(ii,i,0,s),h:0},gate:{x:i,z:s},x:i,z:s,height:.1});let a=add(Zt,"div","","jpRow");a.dataset.jp=n;let o=add(a,"span"),l=ce(a,e,()=>Ud(n)),c=add(a,"div","","jpTools");l.className="jpStart";let h=ce(a,"EXIT",()=>$e("leave",n));h.className="jpExit";let u=(f,p)=>ce(c,f,p);if(n==="picnic"&&u("SAKURA STORM!",()=>Rr(n)),n==="taiko"){u("BEAT \u2022 Space",()=>Rr(n));let f=u("Sound off",()=>{Va=!Va,f.textContent=Va?"Sound on":"Sound off"})}n==="dohyo"&&u("PUSH!",()=>Rr(n)),n==="sushi"&&Z_.forEach((f,p)=>u(f,()=>Rr(n,p))),n==="capsule"&&(ce(a,"Collection",$h).className="jpShelf"),Pd[n]={row:a,caption:o,start:l,tools:c,exit:h,x:i,z:s}}function j_(n){let t=me.bottom<-35&&me.left<60&&me.right>-60;(t||Object.keys(gi).includes(ee()?.liveRoom))&&s_(),ii.visible=t,al.hidden=!t||Ce>-42||!!gi[ee()?.liveRoom],Lh=vo==="Night"||vo==="Auto"&&((new Date(Dn()).getUTCHours()+7)%24>=18||(new Date(Dn()).getUTCHours()+7)%24<6),Gt.classList.toggle("jpNight",Lh&&t&&Ce<-42);let e=Dn(),i=ee(),s=us.forms?.[oi()];if(Ch.hidden=!(s?.end>e),Ch.hidden||(Ch.textContent=["Mochi","Spicy","Sumo"][s.flavour]+" \xB7 "+Math.ceil((s.end-e)/1e3)+"s"),!Ph)return;if(t){Ze||(kf+=n);for(let a of Us)a(kf)}let r=Wn.bullet.room;(t||r)&&id(r?Math.max(0,Math.min(1,(e-r.depart)/38e3)):0);for(let[a,o]of Object.entries(Pd)){let{row:l,start:c,tools:h,caption:u,exit:f,x:p,z:m}=o,v=Wn[a],g=v.room,d=g?.seats.find(D=>D.uid===oi()),_=!!d,b=p,M=m+1;if(a==="bullet"&&_&&e>g.depart){let D=qa[Math.floor(d.slot/2)];b=D.position.x,M=D.position.z+5}let[P,E]=rs(b,0,M),C=!t||P<0||P>100||E<0||E>105;if(l.hidden=!_&&(C||68/ae>158),_&&C&&(P=100,E=18),!l.hidden){let D=Gt.clientHeight<430&&!_;D&&Ce<-58&&Ce>-66&&68/ae>=98&&(E=30+(m-91)*1.21),l.style.left="clamp(103px,"+P+"%,calc(100% - 103px))",l.style.top="clamp(4px,"+E+"%,calc(100% - "+(_&&a==="sushi"?225:_?160:D?66:Gt.clientWidth<700?156:105)+"px))",c.hidden=_,f.hidden=!_,h.hidden=!_||C,l.classList.toggle("jpActive",_);let x=v.players.length+"/"+v.cap;_&&(e<d.at?x="Arriving":a==="dohyo"?x=g.bell?g.winner?g.winner===d.uid?"Winner!":"Good match":e<g.bell?Math.ceil((g.bell-e)/1e3):"Push! "+g.score:"Waiting for a rival":a==="taiko"?x=(d.beats||0)+"/8 "+(Math.floor(e/420)%2?"\u25CF":"\u25CB"):a==="bullet"&&(x=e<g.depart?"Leaving in "+Math.ceil((g.depart-e)/1e3)+"s":"On board"));let y=v.title+" \xB7 "+x;u.textContent!==y&&(u.textContent=y)}if(g)for(let D of g.seats){let x=tn.find(Z=>Z.kind===a&&Z.owner&&Lt.uid(Z.owner)===D.uid)?.ride.g;if(!x)continue;let y=D.slot,T=(y-(v.cap-1)*.5)*3.6,I=0,R=.18;if(a==="ramen"&&(I=-1,R=.91),a==="sushi"&&(I=-1,R=.74),(a==="onsen"||a==="picnic")&&(T=(y%3-1)*4,I=Math.floor(y/3)*3-2,R=a==="onsen"?-.24:.35),a==="taiko"&&(T=(y-1.5)*4,I=-2,R=1,nd[y].rotation.z=e-D.beat<200?.13:0),a==="dohyo"&&(T=(y?1:-1)*2+(g.score||0)*1.58,I=-2,R=.88),a==="bullet"){let X=qa[Math.floor(y/2)].localToWorld(Ht(y%2?1.5:-1.5,.84,0));T=X.x-p,I=X.z-m,R=X.y,oi()===D.uid&&e>=g.depart&&i.jpDepart!==g.depart&&(i.jpDepart=g.depart,Gn=i)}let z=Math.max(0,Math.min(1,1+(e-D.at)/1800));x.position.set(p+T*z,.1+(R-.1)*z,m+5+(I-5)*z)}}}window.japanTick=j_;var J_=new yr(1,16,12);function Er(n,t,e,i,s,r,a,o){let l=new be(J_,Un[o]??=new ei({color:o}));return l.position.set(t,e,i),l.scale.set(s,r,a),n.add(l),l}function $_(n,t){let e=xt(n.root,0,0,0),i=(...o)=>Er(e,...o),s=[16774630,15680821,15972235,3439764][t],r=i(0,.82,0,t===3?.55:.85,.75,.66,s);t===3&&(r.scale.z=.44);for(let o of[-1,1])i(o*.27,.18,.05,.225,.19,.27,t===3?2248821:s),i(o*(t===3?.51:.78),.95,.04,.2,.32,.22,s).rotation.z=o*.55,t===3&&(k(e,o*.15,1.16,.36,.1,.62,.09,W).rotation.z=-o*.54);let a=xt(e,0,.02,.07);for(let o of n.body.children.slice(4))o.visible&&o.name!=="garment"&&o.name!=="expression"&&o.position.y>1.33&&a.add(o.clone());for(let o of[-1,1])i(o*.17,1.61,.49,.055,t===3?.018:.065,.026,Q),i(o*.294,1.5,.47,.096,.046,.023,16746627);if(i(0,1.465,.501,.096,t===1?.088:.039,.022,9647176),t===0&&(i(0,2.13,0,.25,.17,.24,16750373),i(.12,2.3,0,.13,.052,.082,Ke)),t===1)for(let o of[-1,1])k(e,o*.18,1.74,.49,.2,.043,.06,Q).rotation.z=o*.36;return t===2&&(i(0,2.18,0,.27,.21,.26,Q),i(0,.52,0,.85,.18,.681,2963803),k(e,0,.43,.652,.41,.53,.081,2963803)),t===3&&(k(e,0,2.18,0,.68,.18,.53,W,.08),i(0,.79,0,.592,.14,.49,1519180)),e}function K_(n,t){let e=xt(n.root,0,0,0);if(t==="ramen"){Er(e,0,0,0,.66,.36,.63,W),Er(e,0,.18,0,.63,.14,.6,13930821);for(let i of[-1,1])k(e,.3+i*.092,.64,0,.05,1.26,.05,qt).rotation.z=-.39}if(t==="taiko")for(let i of[-1,1])k(e,i*.54,1.27,.64,.12,.12,1.34,qt);if(t==="fortune"&&(k(e,0,1.1,.74,.52,.74,.52,qt),k(e,0,1.64,.74,.12,.76,.13,W)),t==="capsule")for(let i of[-1,1])Er(e,0,0,0,.63,.36,.63,i<0?W:15880039);if(t==="sushi"){k(e,0,0,0,.94,.36,.52,W),k(e,0,.26,0,1.14,.23,.65,16740183);for(let i of[-1,1])Er(e,i*.31,0,0,.112,.084,.04,16007730),Er(e,i*.19,-.11,.05,.047,.13,.05,6413050)}return e}window.jpPose=n=>{let t=Dn(),e=Lt.uid(n),i=gi[n.liveRoom]?n.liveRoom:"",s=Wn[i]?.room,r=s?.seats.find(u=>u.uid===e),a=us.forms?.[e],o=r?(t-r.at)/1e3:0,l=i==="onsen"?3:i==="dohyo"?2:i==="ramen"&&o>4?r.flavour:!i&&a?.end>t&&!n.play&&!n.seat?a.flavour:-1;l!==n.jpKind&&(n.jpSuit&&(n.jpSuit.removeFromParent(),n.jpSuit=null,n.body.visible=!0),n.jpKind=l,l>=0&&(n.jpSuit=$_(n,l),n.body.visible=!1)),n.jpID!==i&&(n.jpProp?.removeFromParent(),n.jpID=i,n.jpProp=i?K_(n,i):null,!i&&n.jpMarked&&(n.icon.textContent="",n.jpMarked=!1));let c="",h=Ze?0:pi;if(n.jpSuit){let u=n.jpSuit,f=n.next?1:.24,p=[5,11,6,2][l],m=Math.sin(h*p);u.scale.setScalar((n.profile.manager?1.64:1.43)*(i==="ramen"?Math.min(1,.65+(o-4)*.25):1)),u.rotation.y=i==="dohyo"?(r.slot?-1:1)*1.2:i?0:n.body.rotation.y,u.rotation.z=m*.14*f,u.position.y=Math.abs(m)*.19*f,l===1&&(c=Math.sin(h*4)>.47?"\u{1F525}":"\u{1F4A8}"),l===2&&n.next&&(c="\u{1F4A5}",u.position.x=.052*Math.sin(h*18)),l===3&&(u.position.y+=.19*Math.sin(h*2),c="\u2668")}if(r){let u=n.jpProp;if(u.visible=o>=0,o<0)n.legs[0].rotation.x=Math.sin(o*11)*.61,n.legs[1].rotation.x=-n.legs[0].rotation.x;else if(i==="ramen")u.position.set(0,1.43+.36*Math.sin(o*6),.83),u.rotation.x=.42*Math.sin(o*6),o<4&&(n.body.scale.x*=1+Math.max(0,o-1)*.14),n.arms[0].rotation.x=n.arms[1].rotation.x=-1.3-.38*Math.sin(o*6),c=o>4?"\u2728":"\u2668";else if(i==="fortune")n.body.rotation.x=.55*Math.abs(Math.sin(o*2)),u.rotation.z=.36*Math.sin(o*14),c="\u{1F38B}";else if(i==="capsule")u.position.set(0,1.14+Math.max(0,2-o*2),.9),u.rotation.y=o*5,u.children.forEach((f,p)=>f.position.y=(p?1:-1)*(.16+Math.max(0,o-2)*.62)),c=o>2?"\u{1F381}":"";else if(i==="sushi"){let f=(t-r.bite)/1e3;if(u.visible=f<1,u.visible&&(u.position.set(0,1.34+.47*f,.86),n.arms[0].rotation.x=-1.45),f<3&&r.food===5)u.visible=!0,u.children.forEach((p,m)=>p.visible=m>1),u.position.set(0,1.59,.56);else for(let[p,m]of u.children.entries())m.visible=p<2;f<3&&(c=r.food===5?"\u{1F975}\u{1F4A8}":r.food===6?"\u{1F3B5}":"\u{1F495}",n.body.rotation.z=Math.sin(o*11)*.19,r.food===6&&(n.body.position.y+=.45*Math.abs(Math.sin(o*8))))}else if(i==="taiko"){let f=Math.max(0,1-(t-(r.beat||0))/320);for(let p=0;p<2;p++)u.children[p].rotation.x=f*1.44-1,n.arms[p].rotation.x=-1.65+f;c=r.beats>=8?"\u{1F386}\u2728":f?"\u266B":""}else i==="dohyo"&&n.jpSuit?(n.jpSuit.rotation.z=s.winner&&s.winner!==e?1.32:t-r.push<240?.3:0,c=s.winner===e?"\u{1F3C6}":s.bell>t?String(Math.ceil((s.bell-t)/1e3)):""):i==="picnic"&&(n.body.rotation.z=.08*Math.sin(o*1.6+r.slot),c=Math.sin(o*1.3+r.slot)>.68?"\u{1F4AC}":"")}e===oi()&&us.fortune?.pick===0&&t-us.fortune.at<3600&&(c="\u{1F31F}\u2728"),(c||n.jpMarked)&&(n.icon.textContent=c,n.jpMarked=!!c,c&&Nn(n.icon,n.root.position.x+1.45,n.root.position.y+3.2,n.root.position.z))};window.pickSushi=n=>{if(ee()?.liveRoom!=="sushi")return!1;let t=Zt.getBoundingClientRect(),e=new uo;e.setFromCamera({x:2*(n.clientX-t.left)/t.width-1,y:1-2*(n.clientY-t.top)/t.height},me);let i=e.intersectObjects(Ih,!0)[0];return i?(Rr("sushi",Ih.indexOf(i.object.parent)%7),!0):!1};setInterval(()=>{dn&&!document.hidden&&il&&(Object.keys(us.forms||{}).length||Re.some(n=>n.jpSuit||n.jpID))&&Ne(0)},700);window.reframeJapan=()=>{let n=ee()?.liveRoom,t=gi[n];!t||n==="bullet"&&Gn||(ln(),ve=t[2],Ce=1.6-t[3]*.6,ae=68/Math.max(30,bn*20))};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
