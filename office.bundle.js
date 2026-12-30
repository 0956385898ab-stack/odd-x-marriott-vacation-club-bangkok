(()=>{var ip=0,Eh=1,sp=2;var Du=1,rp=2,es=3,Cs=0,Xn=1,ni=2,Es=0,Dr=1,Ah=2,Ch=3,Rh=4,op=5,tr=100,ap=101,lp=102,cp=103,fp=104,hp=200,up=201,dp=202,pp=203,fc=204,hc=205,mp=206,gp=207,xp=208,yp=209,_p=210,vp=211,Mp=212,bp=213,wp=214,uc=0,dc=1,pc=2,zr=3,mc=4,gc=5,xc=6,yc=7,Nu=0,Sp=1,Tp=2,As=0,Ep=1,Ap=2,Cp=3,Rp=4,Ip=5,Pp=6,Lp=7;var Uu=300,Fr=301,Or=302,_c=303,vc=304,el=306,Mc=1e3,ir=1001,bc=1002,Ti=1003,Dp=1004;var aa=1005;var zi=1006,Il=1007;var sr=1008;var as=1009,ku=1010,zu=1011,Eo=1012,kf=1013,rr=1014,is=1015,zo=1016,zf=1017,Ff=1018,Br=1020,Fu=35902,Ou=1021,Bu=1022,Si=1023,Vu=1024,Hu=1025,Nr=1026,Vr=1027,Gu=1028,Of=1029,Wu=1030,Bf=1031;var Vf=1033,La=33776,Da=33777,Na=33778,Ua=33779,wc=35840,Sc=35841,Tc=35842,Ec=35843,Ac=36196,Cc=37492,Rc=37496,Ic=37808,Pc=37809,Lc=37810,Dc=37811,Nc=37812,Uc=37813,kc=37814,zc=37815,Fc=37816,Oc=37817,Bc=37818,Vc=37819,Hc=37820,Gc=37821,ka=36492,Wc=36494,Xc=36495,Xu=36283,qc=36284,jc=36285,Yc=36286;var za=2300,Zc=2301,Pl=2302,Ih=2400,Ph=2401,Lh=2402;var Np=3200,Up=3201;var qu=0,kp=1,Ts="",Nn="srgb",$r="srgb-linear",nl="linear",Ge="srgb";var yr=7680;var Dh=519,zp=512,Fp=513,Op=514,ju=515,Bp=516,Vp=517,Hp=518,Gp=519,Nh=35044;var Uh="300 es",ss=2e3,Fa=2001,Rs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ll=Math.PI/180,Jc=180/Math.PI;function Fo(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[e&255]+Ln[e>>8&255]+Ln[e>>16&255]+Ln[e>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[n&63|128]+Ln[n>>8&255]+"-"+Ln[n>>16&255]+Ln[n>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function Un(e,t,n){return Math.max(t,Math.min(n,e))}function Wp(e,t){return(e%t+t)%t}function Dl(e,t,n){return(1-n)*e+n*t}function go(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Wn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var re=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Un(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xe=class e{constructor(t,n,i,s,r,a,o,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c)}set(t,n,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],m=i[8],v=s[0],g=s[3],d=s[6],y=s[1],x=s[4],_=s[7],A=s[2],R=s[5],L=s[8];return r[0]=a*v+o*y+l*A,r[3]=a*g+o*x+l*R,r[6]=a*d+o*_+l*L,r[1]=c*v+h*y+f*A,r[4]=c*g+h*x+f*R,r[7]=c*d+h*_+f*L,r[2]=u*v+p*y+m*A,r[5]=u*g+p*x+m*R,r[8]=u*d+p*_+m*L,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return n*a*h-n*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,m=n*f+i*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=u*v,t[4]=(h*n-s*l)*v,t[5]=(s*r-o*n)*v,t[6]=p*v,t[7]=(i*l-c*n)*v,t[8]=(a*n-i*r)*v,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(Nl.makeScale(t,n)),this}rotate(t){return this.premultiply(Nl.makeRotation(-t)),this}translate(t,n){return this.premultiply(Nl.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new xe;function Yu(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Oa(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Xp(){let e=Oa("canvas");return e.style.display="block",e}var kh={};function Mo(e){e in kh||(kh[e]=!0,console.warn(e))}function qp(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function jp(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yp(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Le={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===Ge&&(e.r=os(e.r),e.g=os(e.g),e.b=os(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Ge&&(e.r=Ur(e.r),e.g=Ur(e.g),e.b=Ur(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===Ts?nl:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function os(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ur(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var zh=[.64,.33,.3,.6,.15,.06],Fh=[.2126,.7152,.0722],Oh=[.3127,.329],Bh=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Le.define({[$r]:{primaries:zh,whitePoint:Oh,transfer:nl,toXYZ:Bh,fromXYZ:Vh,luminanceCoefficients:Fh,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:zh,whitePoint:Oh,transfer:Ge,toXYZ:Bh,fromXYZ:Vh,luminanceCoefficients:Fh,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}});var _r,$c=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_r===void 0&&(_r=Oa("canvas")),_r.width=t.width,_r.height=t.height;let i=_r.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=_r}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Oa("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(os(n[i]/255)*255):n[i]=os(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zp=0,Ba=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Fo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ul(s[a].image)):r.push(Ul(s[a]))}else r=Ul(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function Ul(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?$c.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jp=0,ii=class e extends Rs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=ir,s=ir,r=zi,a=sr,o=Si,l=as,c=e.DEFAULT_ANISOTROPY,h=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Fo(),this.name="",this.source=new Ba(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mc:t.x=t.x-Math.floor(t.x);break;case ir:t.x=t.x<0?0:1;break;case bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mc:t.y=t.y-Math.floor(t.y);break;case ir:t.y=t.y<0?0:1;break;case bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Uu;ii.DEFAULT_ANISOTROPY=1;var nn=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],v=l[2],g=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(c+1)/2,_=(p+1)/2,A=(d+1)/2,R=(h+u)/4,L=(f+v)/4,O=(m+g)/4;return x>_&&x>A?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=R/i,r=L/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=R/s,r=O/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=L/r,s=O/r),this.set(i,s,r,n),this}let y=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends Rs{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new nn(0,0,t,n),this.scissorTest=!1,this.viewport=new nn(0,0,t,n);let s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ii(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);return this.texture.source=new Ba(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ls=class extends Kc{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Va=class extends ii{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qc=class extends ii{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=f;return}if(o===1){t[n+0]=u,t[n+1]=p,t[n+2]=m,t[n+3]=v;return}if(f!==v||l!==u||c!==p||h!==m){let g=1-o,d=l*u+c*p+h*m+f*v,y=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let A=Math.sqrt(x),R=Math.atan2(A,d*y);g=Math.sin(g*R)/A,o=Math.sin(o*R)/A}let _=o*y;if(l=l*g+u*_,c=c*g+p*_,h=h*g+m*_,f=f*g+v*_,g===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=f}static multiplyQuaternionsFlat(t,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return t[n]=o*m+h*f+l*p-c*u,t[n+1]=l*m+h*u+c*f-o*p,t[n+2]=c*m+h*p+o*u-l*f,t[n+3]=h*m-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],f=n[10],u=i+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Un(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-n)*h)/c,u=Math.sin(n*h)/c;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Hh.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*n-r*s),f=2*(r*i-a*n);return this.x=n+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return kl.copy(this).projectOnVector(t),this.sub(kl)}reflect(t){return this.sub(kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Un(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new Q,Hh=new Is,Fi=class{constructor(t=new Q(1/0,1/0,1/0),n=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Mi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Mi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Mi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xo),ca.subVectors(this.max,xo),vr.subVectors(t.a,xo),Mr.subVectors(t.b,xo),br.subVectors(t.c,xo),_s.subVectors(Mr,vr),vs.subVectors(br,Mr),js.subVectors(vr,br);let n=[0,-_s.z,_s.y,0,-vs.z,vs.y,0,-js.z,js.y,_s.z,0,-_s.x,vs.z,0,-vs.x,js.z,0,-js.x,-_s.y,_s.x,0,-vs.y,vs.x,0,-js.y,js.x,0];return!zl(n,vr,Mr,br,ca)||(n=[1,0,0,0,1,0,0,0,1],!zl(n,vr,Mr,br,ca))?!1:(fa.crossVectors(_s,vs),n=[fa.x,fa.y,fa.z],zl(n,vr,Mr,br,ca))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ji=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Mi=new Q,la=new Fi,vr=new Q,Mr=new Q,br=new Q,_s=new Q,vs=new Q,js=new Q,xo=new Q,ca=new Q,fa=new Q,Ys=new Q;function zl(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Ys.fromArray(e,r);let o=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=t.dot(Ys),c=n.dot(Ys),h=i.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $p=new Fi,yo=new Q,Fl=new Q,Hr=class{constructor(t=new Q,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):$p.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);let n=yo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(yo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(Fl)),this.expandByPoint(yo.copy(t.center).sub(Fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$i=new Q,Ol=new Q,ha=new Q,Ms=new Q,Bl=new Q,ua=new Q,Vl=new Q,Ao=class{constructor(t=new Q,n=new Q(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=$i.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,n),$i.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Ol.copy(t).add(n).multiplyScalar(.5),ha.copy(n).sub(t).normalize(),Ms.copy(this.origin).sub(Ol);let r=t.distanceTo(n)*.5,a=-this.direction.dot(ha),o=Ms.dot(this.direction),l=-Ms.dot(ha),c=Ms.lengthSq(),h=Math.abs(1-a*a),f,u,p,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let v=1/h;f*=v,u*=v,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ol).addScaledVector(ha,u),p}intersectSphere(t,n){$i.subVectors(t.center,this.origin);let i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,n,i,s,r){Bl.subVectors(n,t),ua.subVectors(i,t),Vl.crossVectors(Bl,ua);let a=this.direction.dot(Vl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ms.subVectors(this.origin,t);let l=o*this.direction.dot(ua.crossVectors(Ms,ua));if(l<0)return null;let c=o*this.direction.dot(Bl.cross(Ms));if(c<0||l+c>a)return null;let h=-o*Ms.dot(Vl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class e{constructor(t,n,i,s,r,a,o,l,c,h,f,u,p,m,v,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c,h,f,u,p,m,v,g)}set(t,n,i,s,r,a,o,l,c,h,f,u,p,m,v,g){let d=this.elements;return d[0]=t,d[4]=n,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),r=1/wr.setFromMatrixColumn(t,1).length(),a=1/wr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,m=o*h,v=o*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=p+m*c,n[5]=u-v*c,n[9]=-o*l,n[2]=v-u*c,n[6]=m+p*c,n[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,m=c*h,v=c*f;n[0]=u+v*o,n[4]=m*o-p,n[8]=a*c,n[1]=a*f,n[5]=a*h,n[9]=-o,n[2]=p*o-m,n[6]=v+u*o,n[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,m=c*h,v=c*f;n[0]=u-v*o,n[4]=-a*f,n[8]=m+p*o,n[1]=p+m*o,n[5]=a*h,n[9]=v-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,m=o*h,v=o*f;n[0]=l*h,n[4]=m*c-p,n[8]=u*c+v,n[1]=l*f,n[5]=v*c+u,n[9]=p*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,m=o*l,v=o*c;n[0]=l*h,n[4]=v-u*f,n[8]=m*f+p,n[1]=f,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=p*f+m,n[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,p=a*c,m=o*l,v=o*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=u*f+v,n[5]=a*h,n[9]=p*f-m,n[2]=m*f-p,n[6]=o*h,n[10]=v*f+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kp,t,Qp)}lookAt(t,n,i){let s=this.elements;return Qn.subVectors(t,n),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),bs.crossVectors(i,Qn),bs.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),bs.crossVectors(i,Qn)),bs.normalize(),da.crossVectors(Qn,bs),s[0]=bs.x,s[4]=da.x,s[8]=Qn.x,s[1]=bs.y,s[5]=da.y,s[9]=Qn.y,s[2]=bs.z,s[6]=da.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],m=i[2],v=i[6],g=i[10],d=i[14],y=i[3],x=i[7],_=i[11],A=i[15],R=s[0],L=s[4],O=s[8],S=s[12],M=s[1],C=s[5],j=s[9],w=s[13],P=s[2],H=s[6],V=s[10],it=s[14],at=s[3],Tt=s[7],Nt=s[11],Ht=s[15];return r[0]=a*R+o*M+l*P+c*at,r[4]=a*L+o*C+l*H+c*Tt,r[8]=a*O+o*j+l*V+c*Nt,r[12]=a*S+o*w+l*it+c*Ht,r[1]=h*R+f*M+u*P+p*at,r[5]=h*L+f*C+u*H+p*Tt,r[9]=h*O+f*j+u*V+p*Nt,r[13]=h*S+f*w+u*it+p*Ht,r[2]=m*R+v*M+g*P+d*at,r[6]=m*L+v*C+g*H+d*Tt,r[10]=m*O+v*j+g*V+d*Nt,r[14]=m*S+v*w+g*it+d*Ht,r[3]=y*R+x*M+_*P+A*at,r[7]=y*L+x*C+_*H+A*Tt,r[11]=y*O+x*j+_*V+A*Nt,r[15]=y*S+x*w+_*it+A*Ht,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],v=t[7],g=t[11],d=t[15];return m*(+r*l*f-s*c*f-r*o*u+i*c*u+s*o*p-i*l*p)+v*(+n*l*p-n*c*u+r*a*u-s*a*p+s*c*h-r*l*h)+g*(+n*c*f-n*o*p-r*a*f+i*a*p+r*o*h-i*c*h)+d*(-s*o*h-n*l*f+n*o*u+s*a*f-i*a*u+i*l*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],v=t[13],g=t[14],d=t[15],y=f*g*c-v*u*c+v*l*p-o*g*p-f*l*d+o*u*d,x=m*u*c-h*g*c-m*l*p+a*g*p+h*l*d-a*u*d,_=h*v*c-m*f*c+m*o*p-a*v*p-h*o*d+a*f*d,A=m*f*l-h*v*l-m*o*u+a*v*u+h*o*g-a*f*g,R=n*y+i*x+s*_+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return t[0]=y*L,t[1]=(v*u*r-f*g*r-v*s*p+i*g*p+f*s*d-i*u*d)*L,t[2]=(o*g*r-v*l*r+v*s*c-i*g*c-o*s*d+i*l*d)*L,t[3]=(f*l*r-o*u*r-f*s*c+i*u*c+o*s*p-i*l*p)*L,t[4]=x*L,t[5]=(h*g*r-m*u*r+m*s*p-n*g*p-h*s*d+n*u*d)*L,t[6]=(m*l*r-a*g*r-m*s*c+n*g*c+a*s*d-n*l*d)*L,t[7]=(a*u*r-h*l*r+h*s*c-n*u*c-a*s*p+n*l*p)*L,t[8]=_*L,t[9]=(m*f*r-h*v*r-m*i*p+n*v*p+h*i*d-n*f*d)*L,t[10]=(a*v*r-m*o*r+m*i*c-n*v*c-a*i*d+n*o*d)*L,t[11]=(h*o*r-a*f*r-h*i*c+n*f*c+a*i*p-n*o*p)*L,t[12]=A*L,t[13]=(h*v*s-m*f*s+m*i*u-n*v*u-h*i*g+n*f*g)*L,t[14]=(m*o*s-a*v*s-m*i*l+n*v*l+a*i*g-n*o*g)*L,t[15]=(a*f*s-h*o*s+h*i*l-n*f*l-a*i*u+n*o*u)*L,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,m=r*f,v=a*h,g=a*f,d=o*f,y=l*c,x=l*h,_=l*f,A=i.x,R=i.y,L=i.z;return s[0]=(1-(v+d))*A,s[1]=(p+_)*A,s[2]=(m-x)*A,s[3]=0,s[4]=(p-_)*R,s[5]=(1-(u+d))*R,s[6]=(g+y)*R,s[7]=0,s[8]=(m+x)*L,s[9]=(g-y)*L,s[10]=(1-(u+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,r=wr.set(s[0],s[1],s[2]).length(),a=wr.set(s[4],s[5],s[6]).length(),o=wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bi.copy(this);let c=1/r,h=1/a,f=1/o;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=f,bi.elements[9]*=f,bi.elements[10]*=f,n.setFromRotationMatrix(bi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,n,i,s,r,a,o=ss){let l=this.elements,c=2*r/(n-t),h=2*r/(i-s),f=(n+t)/(n-t),u=(i+s)/(i-s),p,m;if(o===ss)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Fa)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,r,a,o=ss){let l=this.elements,c=1/(n-t),h=1/(i-s),f=1/(a-r),u=(n+t)*c,p=(i+s)*h,m,v;if(o===ss)m=(a+r)*f,v=-2*f;else if(o===Fa)m=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},wr=new Q,bi=new We,Kp=new Q(0,0,0),Qp=new Q(1,1,1),bs=new Q,da=new Q,Qn=new Q,Gh=new We,Wh=new Is,Oi=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(Un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Un(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Un(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},t0=0,Xh=new Q,Sr=new Is,Ki=new We,pa=new Q,_o=new Q,e0=new Q,n0=new Is,qh=new Q(1,0,0),jh=new Q(0,1,0),Yh=new Q(0,0,1),Zh={type:"added"},i0={type:"removed"},Tr={type:"childadded",child:null},Hl={type:"childremoved",child:null},kn=class e extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Q,n=new Oi,i=new Is,s=new Q(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new xe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Sr.setFromAxisAngle(t,n),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,n){return Sr.setFromAxisAngle(t,n),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(jh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,n){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(jh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?pa.copy(t):pa.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(_o,pa,this.up):Ki.lookAt(pa,_o,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(Ki),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(i0),Hl.child=t,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,t,e0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,n0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(n){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};kn.DEFAULT_UP=new Q(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new Q,Qi=new Q,Gl=new Q,ts=new Q,Er=new Q,Ar=new Q,Jh=new Q,Wl=new Q,Xl=new Q,ql=new Q,jl=new nn,Yl=new nn,Zl=new nn,er=class e{constructor(t=new Q,n=new Q,i=new Q){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),wi.subVectors(t,n),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){wi.subVectors(s,n),Qi.subVectors(i,n),Gl.subVectors(t,n);let a=wi.dot(wi),o=wi.dot(Qi),l=wi.dot(Gl),c=Qi.dot(Qi),h=Qi.dot(Gl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,n,i,s,r,a,o,l){return this.getBarycoord(t,n,i,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(t,n,i,s,r,a){return jl.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),jl.fromBufferAttribute(t,n),Yl.fromBufferAttribute(t,i),Zl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jl,r.x),a.addScaledVector(Yl,r.y),a.addScaledVector(Zl,r.z),a}static isFrontFacing(t,n,i,s){return wi.subVectors(i,n),Qi.subVectors(t,n),wi.cross(Qi).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),wi.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,a,o;Er.subVectors(s,i),Ar.subVectors(r,i),Wl.subVectors(t,i);let l=Er.dot(Wl),c=Ar.dot(Wl);if(l<=0&&c<=0)return n.copy(i);Xl.subVectors(t,s);let h=Er.dot(Xl),f=Ar.dot(Xl);if(h>=0&&f<=h)return n.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),n.copy(i).addScaledVector(Er,a);ql.subVectors(t,r);let p=Er.dot(ql),m=Ar.dot(ql);if(m>=0&&p<=m)return n.copy(r);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(Ar,o);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return Jh.subVectors(r,s),o=(f-h)/(f-h+(p-m)),n.copy(s).addScaledVector(Jh,o);let d=1/(g+v+u);return a=v*d,o=u*d,n.copy(i).addScaledVector(Er,a).addScaledVector(Ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Jl(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Ce=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=Le.workingColorSpace){return this.r=t,this.g=n,this.b=i,Le.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=Le.workingColorSpace){if(t=Wp(t,1),n=Un(n,0,1),i=Un(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Jl(a,r,t+1/3),this.g=Jl(a,r,t),this.b=Jl(a,r,t-1/3)}return Le.toWorkingColorSpace(this,s),this}setStyle(t,n=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Nn){let i=Zu[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return Le.fromWorkingColorSpace(Dn.copy(this),t),Math.round(Un(Dn.r*255,0,255))*65536+Math.round(Un(Dn.g*255,0,255))*256+Math.round(Un(Dn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Le.workingColorSpace){Le.fromWorkingColorSpace(Dn.copy(this),n);let i=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=Le.workingColorSpace){return Le.fromWorkingColorSpace(Dn.copy(this),n),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Nn){Le.fromWorkingColorSpace(Dn.copy(this),t);let n=Dn.r,i=Dn.g,s=Dn.b;return t!==Nn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+n,ws.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(ws),t.getHSL(ma);let i=Dl(ws.h,ma.h,n),s=Dl(ws.s,ma.s,n),r=Dl(ws.l,ma.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Ce;Ce.NAMES=Zu;var s0=0,Ps=class extends Rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Fo(),this.name="",this.blending=Dr,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=hc,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(i.blending=this.blending),this.side!==Cs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fc&&(i.blendSrc=this.blendSrc),this.blendDst!==hc&&(i.blendDst=this.blendDst),this.blendEquation!==tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==yr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==yr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bn=class extends Ps{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var hn=new Q,ga=new re,qn=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Nh,this.updateRanges=[],this.gpuType=is,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ga.fromBufferAttribute(this,n),ga.applyMatrix3(t),this.setXY(n,ga.x,ga.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.applyMatrix3(t),this.setXYZ(n,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.applyMatrix4(t),this.setXYZ(n,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.applyNormalMatrix(t),this.setXYZ(n,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.transformDirection(t),this.setXYZ(n,hn.x,hn.y,hn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=go(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Wn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=go(n,this.array)),n}setX(t,n){return this.normalized&&(n=Wn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=go(n,this.array)),n}setY(t,n){return this.normalized&&(n=Wn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=go(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Wn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=go(n,this.array)),n}setW(t,n){return this.normalized&&(n=Wn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Wn(n,this.array),i=Wn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=Wn(n,this.array),i=Wn(i,this.array),s=Wn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=Wn(n,this.array),i=Wn(i,this.array),s=Wn(s,this.array),r=Wn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nh&&(t.usage=this.usage),t}};var Ha=class extends qn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Ga=class extends qn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Re=class extends qn{constructor(t,n,i){super(new Float32Array(t),n,i)}},r0=0,hi=new We,$l=new kn,Cr=new Q,ti=new Fi,vo=new Fi,wn=new Q,un=class e extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yu(t)?Ga:Ha)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new xe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,n,i){return hi.makeTranslation(t,n,i),this.applyMatrix4(hi),this}scale(t,n,i){return hi.makeScale(t,n,i),this.applyMatrix4(hi),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(i,3))}else{for(let i=0,s=n.count;i<s;i++){let r=t[i];n.setXYZ(i,r.x,r.y,r.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];vo.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(ti.min,vo.min),ti.expandByPoint(wn),wn.addVectors(ti.max,vo.max),ti.expandByPoint(wn)):(ti.expandByPoint(vo.min),ti.expandByPoint(vo.max))}ti.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(wn));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)wn.fromBufferAttribute(o,c),l&&(Cr.fromBufferAttribute(t,c),wn.add(Cr)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let O=0;O<i.count;O++)o[O]=new Q,l[O]=new Q;let c=new Q,h=new Q,f=new Q,u=new re,p=new re,m=new re,v=new Q,g=new Q;function d(O,S,M){c.fromBufferAttribute(i,O),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,M),u.fromBufferAttribute(r,O),p.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),h.sub(c),f.sub(c),p.sub(u),m.sub(u);let C=1/(p.x*m.y-m.x*p.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(C),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(C),o[O].add(v),o[S].add(v),o[M].add(v),l[O].add(g),l[S].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let O=0,S=y.length;O<S;++O){let M=y[O],C=M.start,j=M.count;for(let w=C,P=C+j;w<P;w+=3)d(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let x=new Q,_=new Q,A=new Q,R=new Q;function L(O){A.fromBufferAttribute(s,O),R.copy(A);let S=o[O];x.copy(S),x.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(R,S);let C=_.dot(l[O])<0?-1:1;a.setXYZW(O,x.x,x.y,x.z,C)}for(let O=0,S=y.length;O<S;++O){let M=y[O],C=M.start,j=M.count;for(let w=C,P=C+j;w<P;w+=3)L(t.getX(w+0)),L(t.getX(w+1)),L(t.getX(w+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new Q,r=new Q,a=new Q,o=new Q,l=new Q,c=new Q,h=new Q,f=new Q;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(n,m),r.fromBufferAttribute(n,v),a.fromBufferAttribute(n,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=n.count;u<p;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)wn.fromBufferAttribute(t,n),wn.normalize(),t.setXYZ(n,wn.x,wn.y,wn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)u[m++]=c[p++]}return new qn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(n));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=new We,Zs=new Ao,xa=new Hr,Kh=new Q,ya=new Q,_a=new Q,va=new Q,Kl=new Q,Ma=new Q,Qh=new Q,ba=new Q,Be=class extends kn{constructor(t=new un,n=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Kl.fromBufferAttribute(f,t),a?Ma.addScaledVector(Kl,h):Ma.addScaledVector(Kl.sub(n),h))}n.add(Ma)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(xa.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(xa,Kh)===null||Zs.origin.distanceToSquared(Kh)>(t.far-t.near)**2))&&($h.copy(r).invert(),Zs.copy(t.ray).applyMatrix4($h),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Zs)))}_computeIntersections(t,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],d=a[g.materialIndex],y=Math.max(g.start,p.start),x=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=y,A=x;_<A;_+=3){let R=o.getX(_),L=o.getX(_+1),O=o.getX(_+2);s=wa(this,d,t,i,c,h,f,R,L,O),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=m,d=v;g<d;g+=3){let y=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);s=wa(this,a,t,i,c,h,f,y,x,_),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],d=a[g.materialIndex],y=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=y,A=x;_<A;_+=3){let R=_,L=_+1,O=_+2;s=wa(this,d,t,i,c,h,f,R,L,O),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,d=v;g<d;g+=3){let y=g,x=g+1,_=g+2;s=wa(this,a,t,i,c,h,f,y,x,_),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function o0(e,t,n,i,s,r,a,o){let l;if(t.side===Xn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Cs,o),l===null)return null;ba.copy(o),ba.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ba);return c<n.near||c>n.far?null:{distance:c,point:ba.clone(),object:e}}function wa(e,t,n,i,s,r,a,o,l,c){e.getVertexPosition(o,ya),e.getVertexPosition(l,_a),e.getVertexPosition(c,va);let h=o0(e,t,n,i,ya,_a,va,Qh);if(h){let f=new Q;er.getBarycoord(Qh,ya,_a,va,f),s&&(h.uv=er.getInterpolatedAttribute(s,o,l,c,f,new re)),r&&(h.uv1=er.getInterpolatedAttribute(r,o,l,c,f,new re)),a&&(h.normal=er.getInterpolatedAttribute(a,o,l,c,f,new Q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Q,materialIndex:0};er.getNormal(ya,_a,va,u.normal),h.face=u,h.barycoord=f}return h}var ui=class e extends un{constructor(t=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,i,n,t,a,r,0),m("z","y","x",1,-1,i,n,-t,a,r,1),m("x","z","y",1,1,t,i,n,s,a,2),m("x","z","y",1,-1,t,i,-n,s,a,3),m("x","y","z",1,-1,t,n,i,s,r,4),m("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(f,2));function m(v,g,d,y,x,_,A,R,L,O,S){let M=_/L,C=A/O,j=_/2,w=A/2,P=R/2,H=L+1,V=O+1,it=0,at=0,Tt=new Q;for(let Nt=0;Nt<V;Nt++){let Ht=Nt*C-w;for(let le=0;le<H;le++){let me=le*M-j;Tt[v]=me*y,Tt[g]=Ht*x,Tt[d]=P,c.push(Tt.x,Tt.y,Tt.z),Tt[v]=0,Tt[g]=0,Tt[d]=R>0?1:-1,h.push(Tt.x,Tt.y,Tt.z),f.push(le/L),f.push(1-Nt/O),it+=1}}for(let Nt=0;Nt<O;Nt++)for(let Ht=0;Ht<L;Ht++){let le=u+Ht+H*Nt,me=u+Ht+H*(Nt+1),vt=u+(Ht+1)+H*(Nt+1),nt=u+(Ht+1)+H*Nt;l.push(le,me,nt),l.push(me,vt,nt),at+=6}o.addGroup(p,at,S),p+=at,u+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function On(e){let t={};for(let n=0;n<e.length;n++){let i=Gr(e[n]);for(let s in i)t[s]=i[s]}return t}function a0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ju(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var l0={clone:Gr,merge:On},c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends Ps{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=a0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Wa=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=ss}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new Q,tu=new re,eu=new re,ei=class extends Wa{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Jc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jc*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,n){return this.getViewBounds(t,tu,eu),n.subVectors(eu,tu)}setViewOffset(t,n,i,s,r,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Ll*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Rr=-90,Ir=1,tf=class extends kn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ei(Rr,Ir,t,n);s.layers=this.layers,this.add(s);let r=new ei(Rr,Ir,t,n);r.layers=this.layers,this.add(r);let a=new ei(Rr,Ir,t,n);a.layers=this.layers,this.add(a);let o=new ei(Rr,Ir,t,n);o.layers=this.layers,this.add(o);let l=new ei(Rr,Ir,t,n);l.layers=this.layers,this.add(l);let c=new ei(Rr,Ir,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(t===ss)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,a),t.setRenderTarget(i,2,s),t.render(n,o),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Xa=class extends ii{constructor(t,n,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],n=n!==void 0?n:Fr,super(t,n,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ef=class extends ls{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xa(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:zi}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:Es});r.uniforms.tEquirect.value=n;let a=new Be(s,r),o=n.minFilter;return n.minFilter===sr&&(n.minFilter=zi),new tf(1,10,this).update(t,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,n,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(r)}},Ql=new Q,h0=new Q,u0=new xe,ns=class{constructor(t=new Q(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Ql.subVectors(i,n).cross(h0.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Ql),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||u0.getNormalMatrix(t),s=this.coplanarPoint(Ql).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Js=new Hr,Sa=new Q,Ro=class{constructor(t=new ns,n=new ns,i=new ns,s=new ns,r=new ns,a=new ns){this.planes=[t,n,i,s,r,a]}set(t,n,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=ss){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],p=s[8],m=s[9],v=s[10],g=s[11],d=s[12],y=s[13],x=s[14],_=s[15];if(i[0].setComponents(l-r,u-c,g-p,_-d).normalize(),i[1].setComponents(l+r,u+c,g+p,_+d).normalize(),i[2].setComponents(l+a,u+h,g+m,_+y).normalize(),i[3].setComponents(l-a,u-h,g-m,_-y).normalize(),i[4].setComponents(l-o,u-f,g-v,_-x).normalize(),n===ss)i[5].setComponents(l+o,u+f,g+v,_+x).normalize();else if(n===Fa)i[5].setComponents(o,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){return Js.center.set(0,0,0),Js.radius=.7071067811865476,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Sa.x=s.normal.x>0?t.max.x:t.min.x,Sa.y=s.normal.y>0?t.max.y:t.min.y,Sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $u(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function d0(e){let t=new WeakMap;function n(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(e.bindBuffer(c,o),f.length===0)e.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){let m=f[u],v=f[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){let v=f[p];e.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ls=class e extends un{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=n/l,p=[],m=[],v=[],g=[];for(let d=0;d<h;d++){let y=d*u-a;for(let x=0;x<c;x++){let _=x*f-r;m.push(_,-y,0),v.push(0,0,1),g.push(x/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let x=y+c*d,_=y+c*(d+1),A=y+1+c*(d+1),R=y+1+c*d;p.push(x,_,R),p.push(_,A,R)}this.setIndex(p),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,z0=`#define PI 3.141592653589793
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
} // validated`,F0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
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
}`,n1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r1=`uniform bool receiveShadow;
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
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h1=`PhysicalMaterial material;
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
#endif`,u1=`struct PhysicalMaterial {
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
}`,d1=`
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w1=`#if defined( USE_POINTS_UV )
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
#endif`,S1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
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
#endif`,I1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k1=`#ifdef USE_NORMALMAP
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
#endif`,z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K1=`float getShadowMask() {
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
}`,Q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pm=`uniform sampler2D t2D;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,Mm=`#define DISTANCE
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
}`,bm=`#define DISTANCE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Im=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define MATCAP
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
}`,Dm=`#define NORMAL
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
}`,Nm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,km=`#define PHONG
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
}`,zm=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,Bm=`#define TOON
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
}`,Vm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Wm=`uniform vec3 color;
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
}`,Xm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:x0,alphatest_fragment:y0,alphatest_pars_fragment:_0,aomap_fragment:v0,aomap_pars_fragment:M0,batching_pars_vertex:b0,batching_vertex:w0,begin_vertex:S0,beginnormal_vertex:T0,bsdfs:E0,iridescence_fragment:A0,bumpmap_pars_fragment:C0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:I0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:k0,common:z0,cube_uv_reflection_fragment:F0,defaultnormal_vertex:O0,displacementmap_pars_vertex:B0,displacementmap_vertex:V0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:W0,colorspace_pars_fragment:X0,envmap_fragment:q0,envmap_common_pars_fragment:j0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:o1,envmap_vertex:J0,fog_vertex:$0,fog_pars_vertex:K0,fog_fragment:Q0,fog_pars_fragment:t1,gradientmap_pars_fragment:e1,lightmap_pars_fragment:n1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:s1,lights_pars_begin:r1,lights_toon_fragment:a1,lights_toon_pars_fragment:l1,lights_phong_fragment:c1,lights_phong_pars_fragment:f1,lights_physical_fragment:h1,lights_physical_pars_fragment:u1,lights_fragment_begin:d1,lights_fragment_maps:p1,lights_fragment_end:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:x1,logdepthbuf_pars_vertex:y1,logdepthbuf_vertex:_1,map_fragment:v1,map_pars_fragment:M1,map_particle_fragment:b1,map_particle_pars_fragment:w1,metalnessmap_fragment:S1,metalnessmap_pars_fragment:T1,morphinstance_vertex:E1,morphcolor_vertex:A1,morphnormal_vertex:C1,morphtarget_pars_vertex:R1,morphtarget_vertex:I1,normal_fragment_begin:P1,normal_fragment_maps:L1,normal_pars_fragment:D1,normal_pars_vertex:N1,normal_vertex:U1,normalmap_pars_fragment:k1,clearcoat_normal_fragment_begin:z1,clearcoat_normal_fragment_maps:F1,clearcoat_pars_fragment:O1,iridescence_pars_fragment:B1,opaque_fragment:V1,packing:H1,premultiplied_alpha_fragment:G1,project_vertex:W1,dithering_fragment:X1,dithering_pars_fragment:q1,roughnessmap_fragment:j1,roughnessmap_pars_fragment:Y1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:J1,shadowmap_vertex:$1,shadowmask_pars_fragment:K1,skinbase_vertex:Q1,skinning_pars_vertex:tm,skinning_vertex:em,skinnormal_vertex:nm,specularmap_fragment:im,specularmap_pars_fragment:sm,tonemapping_fragment:rm,tonemapping_pars_fragment:om,transmission_fragment:am,transmission_pars_fragment:lm,uv_pars_fragment:cm,uv_pars_vertex:fm,uv_vertex:hm,worldpos_vertex:um,background_vert:dm,background_frag:pm,backgroundCube_vert:mm,backgroundCube_frag:gm,cube_vert:xm,cube_frag:ym,depth_vert:_m,depth_frag:vm,distanceRGBA_vert:Mm,distanceRGBA_frag:bm,equirect_vert:wm,equirect_frag:Sm,linedashed_vert:Tm,linedashed_frag:Em,meshbasic_vert:Am,meshbasic_frag:Cm,meshlambert_vert:Rm,meshlambert_frag:Im,meshmatcap_vert:Pm,meshmatcap_frag:Lm,meshnormal_vert:Dm,meshnormal_frag:Nm,meshphong_vert:Um,meshphong_frag:km,meshphysical_vert:zm,meshphysical_frag:Fm,meshtoon_vert:Om,meshtoon_frag:Bm,points_vert:Vm,points_frag:Hm,shadow_vert:Gm,shadow_frag:Wm,sprite_vert:Xm,sprite_frag:qm},zt={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},ki={basic:{uniforms:On([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:On([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:On([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:On([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:On([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:On([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:On([zt.points,zt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:On([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:On([zt.common,zt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:On([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:On([zt.sprite,zt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:On([zt.common,zt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:On([zt.lights,zt.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};ki.physical={uniforms:On([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Ta={r:0,b:0,g:0},$s=new Oi,jm=new We;function Ym(e,t,n,i,s,r,a){let o=new Ce(0),l=r===!0?0:1,c,h,f=null,u=0,p=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?n:t).get(x)),x}function v(y){let x=!1,_=m(y);_===null?d(o,l):_&&_.isColor&&(d(_,1),x=!0);let A=e.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(y,x){let _=m(x);_&&(_.isCubeTexture||_.mapping===el)?(h===void 0&&(h=new Be(new ui(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Gr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$s.copy(x.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jm.makeRotationFromEuler($s)),h.material.toneMapped=Le.getTransfer(_.colorSpace)!==Ge,(f!==_||u!==_.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,p=e.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Be(new Ls(2,2),new di({name:"BackgroundMaterial",uniforms:Gr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Le.getTransfer(_.colorSpace)!==Ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,p=e.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,x){y.getRGB(Ta,Ju(e)),i.buffers.color.setClear(Ta.r,Ta.g,Ta.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:v,addToRenderList:g}}function Zm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(M,C,j,w,P){let H=!1,V=f(w,j,C);r!==V&&(r=V,c(r.object)),H=p(M,w,j,P),H&&m(M,w,j,P),P!==null&&t.update(P,e.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(M,C,j,w),P!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return e.createVertexArray()}function c(M){return e.bindVertexArray(M)}function h(M){return e.deleteVertexArray(M)}function f(M,C,j){let w=j.wireframe===!0,P=i[M.id];P===void 0&&(P={},i[M.id]=P);let H=P[C.id];H===void 0&&(H={},P[C.id]=H);let V=H[w];return V===void 0&&(V=u(l()),H[w]=V),V}function u(M){let C=[],j=[],w=[];for(let P=0;P<n;P++)C[P]=0,j[P]=0,w[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:j,attributeDivisors:w,object:M,attributes:{},index:null}}function p(M,C,j,w){let P=r.attributes,H=C.attributes,V=0,it=j.getAttributes();for(let at in it)if(it[at].location>=0){let Nt=P[at],Ht=H[at];if(Ht===void 0&&(at==="instanceMatrix"&&M.instanceMatrix&&(Ht=M.instanceMatrix),at==="instanceColor"&&M.instanceColor&&(Ht=M.instanceColor)),Nt===void 0||Nt.attribute!==Ht||Ht&&Nt.data!==Ht.data)return!0;V++}return r.attributesNum!==V||r.index!==w}function m(M,C,j,w){let P={},H=C.attributes,V=0,it=j.getAttributes();for(let at in it)if(it[at].location>=0){let Nt=H[at];Nt===void 0&&(at==="instanceMatrix"&&M.instanceMatrix&&(Nt=M.instanceMatrix),at==="instanceColor"&&M.instanceColor&&(Nt=M.instanceColor));let Ht={};Ht.attribute=Nt,Nt&&Nt.data&&(Ht.data=Nt.data),P[at]=Ht,V++}r.attributes=P,r.attributesNum=V,r.index=w}function v(){let M=r.newAttributes;for(let C=0,j=M.length;C<j;C++)M[C]=0}function g(M){d(M,0)}function d(M,C){let j=r.newAttributes,w=r.enabledAttributes,P=r.attributeDivisors;j[M]=1,w[M]===0&&(e.enableVertexAttribArray(M),w[M]=1),P[M]!==C&&(e.vertexAttribDivisor(M,C),P[M]=C)}function y(){let M=r.newAttributes,C=r.enabledAttributes;for(let j=0,w=C.length;j<w;j++)C[j]!==M[j]&&(e.disableVertexAttribArray(j),C[j]=0)}function x(M,C,j,w,P,H,V){V===!0?e.vertexAttribIPointer(M,C,j,P,H):e.vertexAttribPointer(M,C,j,w,P,H)}function _(M,C,j,w){v();let P=w.attributes,H=j.getAttributes(),V=C.defaultAttributeValues;for(let it in H){let at=H[it];if(at.location>=0){let Tt=P[it];if(Tt===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(Tt=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(Tt=M.instanceColor)),Tt!==void 0){let Nt=Tt.normalized,Ht=Tt.itemSize,le=t.get(Tt);if(le===void 0)continue;let me=le.buffer,vt=le.type,nt=le.bytesPerElement,lt=vt===e.INT||vt===e.UNSIGNED_INT||Tt.gpuType===kf;if(Tt.isInterleavedBufferAttribute){let ot=Tt.data,St=ot.stride,Rt=Tt.offset;if(ot.isInstancedInterleavedBuffer){for(let Vt=0;Vt<at.locationSize;Vt++)d(at.location+Vt,ot.meshPerAttribute);M.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Vt=0;Vt<at.locationSize;Vt++)g(at.location+Vt);e.bindBuffer(e.ARRAY_BUFFER,me);for(let Vt=0;Vt<at.locationSize;Vt++)x(at.location+Vt,Ht/at.locationSize,vt,Nt,St*nt,(Rt+Ht/at.locationSize*Vt)*nt,lt)}else{if(Tt.isInstancedBufferAttribute){for(let ot=0;ot<at.locationSize;ot++)d(at.location+ot,Tt.meshPerAttribute);M.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let ot=0;ot<at.locationSize;ot++)g(at.location+ot);e.bindBuffer(e.ARRAY_BUFFER,me);for(let ot=0;ot<at.locationSize;ot++)x(at.location+ot,Ht/at.locationSize,vt,Nt,Ht*nt,Ht/at.locationSize*ot*nt,lt)}}else if(V!==void 0){let Nt=V[it];if(Nt!==void 0)switch(Nt.length){case 2:e.vertexAttrib2fv(at.location,Nt);break;case 3:e.vertexAttrib3fv(at.location,Nt);break;case 4:e.vertexAttrib4fv(at.location,Nt);break;default:e.vertexAttrib1fv(at.location,Nt)}}}}y()}function A(){O();for(let M in i){let C=i[M];for(let j in C){let w=C[j];for(let P in w)h(w[P].object),delete w[P];delete C[j]}delete i[M]}}function R(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let j in C){let w=C[j];for(let P in w)h(w[P].object),delete w[P];delete C[j]}delete i[M.id]}function L(M){for(let C in i){let j=i[C];if(j[M.id]===void 0)continue;let w=j[M.id];for(let P in w)h(w[P].object),delete w[P];delete j[M.id]}}function O(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Jm(e,t,n){let i;function s(c){i=c}function r(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function a(c,h,f){f!==0&&(e.drawArraysInstanced(i,c,h,f),n.update(h,i,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let m=0;m<f;m++)p+=h[m];n.update(p,i,1)}function l(c,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*u[v];n.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $m(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==Si&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let O=L===zo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==as&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==is&&!O)}function l(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=n.logarithmicDepthBuffer===!0,u=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,R=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:A,maxSamples:R}}function Km(e){let t=this,n=null,i=0,s=!1,r=!1,a=new ns,o=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,d=e.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,x=y*4,_=d.clippingState||null;l.value=_,_=h(m,u,x,p);for(let A=0;A!==x;++A)_[A]=n[A];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let d=p+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<d)&&(g=new Float32Array(d));for(let x=0,_=p;x!==v;++x,_+=4)a.copy(f[x]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Qm(e){let t=new WeakMap;function n(a,o){return o===_c?a.mapping=Fr:o===vc&&(a.mapping=Or),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===_c||o===vc)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ef(l.height);return c.fromEquirectangularTexture(e,a),t.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ds=class extends Wa{constructor(t=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Lr=4,nu=[.125,.215,.35,.446,.526,.582],nr=20,tc=new Ds,iu=new Ce,ec=null,nc=0,ic=0,sc=!1,Qs=(1+Math.sqrt(5))/2,Pr=1/Qs,su=[new Q(-Qs,Pr,0),new Q(Qs,Pr,0),new Q(-Pr,0,Qs),new Q(Pr,0,Qs),new Q(0,Qs,-Pr),new Q(0,Qs,Pr),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],qa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){ec=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ec,nc,ic),this._renderer.xr.enabled=sc,t.scissorTest=!1,Ea(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Fr||t.mapping===Or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ec=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:zi,minFilter:zi,generateMipmaps:!1,type:zo,format:Si,colorSpace:$r,depthBuffer:!1},s=ru(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(t,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tg(r)),this._blurMaterial=eg(r,t,n)}return s}_compileMaterial(t){let n=new Be(this._lodPlanes[0],t);this._renderer.compile(n,tc)}_sceneToCubeUV(t,n,i,s){let o=new ei(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(iu),h.toneMapping=As,h.autoClear=!1;let p=new Bn({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),m=new Be(new ui,p),v=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,v=!0):(p.color.copy(iu),v=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let x=this._cubeSize;Ea(s,y*x,d>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Fr||t.mapping===Or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ou());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ea(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,tc)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=su[(s-r-1)%su.length];this._blur(t,r-1,r,a,o)}n.autoClear=i}_blur(t,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Be(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*nr-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):nr;g>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nr}`);let d=[],y=0;for(let L=0;L<nr;++L){let O=L/v,S=Math.exp(-O*O/2);d.push(S),L===0?y+=S:L<g&&(y+=2*S)}for(let L=0;L<d.length;L++)d[L]=d[L]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-i;let _=this._sizeLods[s],A=3*_*(s>x-Lr?s-x+Lr:0),R=4*(this._cubeSize-_);Ea(n,A,R,3*_,2*_),l.setRenderTarget(n),l.render(f,tc)}};function tg(e){let t=[],n=[],i=[],s=e,r=e-Lr+1+nu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>e-Lr?l=nu[a-e+Lr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,m=6,v=3,g=2,d=1,y=new Float32Array(v*m*p),x=new Float32Array(g*m*p),_=new Float32Array(d*m*p);for(let R=0;R<p;R++){let L=R%3*2/3-1,O=R>2?0:-1,S=[L,O,0,L+2/3,O,0,L+2/3,O+1,0,L,O,0,L+2/3,O+1,0,L,O+1,0];y.set(S,v*m*R),x.set(u,g*m*R);let M=[R,R,R,R,R,R];_.set(M,d*m*R)}let A=new un;A.setAttribute("position",new qn(y,v)),A.setAttribute("uv",new qn(x,g)),A.setAttribute("faceIndex",new qn(_,d)),t.push(A),s>Lr&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function ru(e,t,n){let i=new ls(e,t,n);return i.texture.mapping=el,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ea(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function eg(e,t,n){let i=new Float32Array(nr),s=new Q(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hf(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function ou(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hf(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function au(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function Hf(){return`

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
	`}function ng(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===_c||l===vc,h=l===Fr||l===Or;if(c||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return n===null&&(n=new qa(e)),f=c?n.fromEquirectangular(o,f):n.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(n===null&&(n=new qa(e)),f=c?n.fromEquirectangular(o):n.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function ig(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Mo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function sg(e,t,n,i){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let v=u.morphAttributes[m];for(let g=0,d=v.length;g<d;g++)t.remove(v[g])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER);let p=f.morphAttributes;for(let m in p){let v=p[m];for(let g=0,d=v.length;g<d;g++)t.update(v[g],e.ARRAY_BUFFER)}}function c(f){let u=[],p=f.index,m=f.attributes.position,v=0;if(p!==null){let y=p.array;v=p.version;for(let x=0,_=y.length;x<_;x+=3){let A=y[x+0],R=y[x+1],L=y[x+2];u.push(A,R,R,L,L,A)}}else if(m!==void 0){let y=m.array;v=m.version;for(let x=0,_=y.length/3-1;x<_;x+=3){let A=x+0,R=x+1,L=x+2;u.push(A,R,R,L,L,A)}}else return;let g=new(Yu(u)?Ga:Ha)(u,1);g.version=v;let d=r.get(f);d&&t.remove(d),r.set(f,g)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function rg(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){e.drawElements(i,p,r,u*a),n.update(p,i,1)}function c(u,p,m){m!==0&&(e.drawElementsInstanced(i,p,r,u*a,m),n.update(p,i,m))}function h(u,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];n.update(g,i,1)}function f(u,p,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)c(u[d]/a,p[d],v[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,v,0,m);let d=0;for(let y=0;y<m;y++)d+=p[y]*v[y];n.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function og(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function ag(e,t,n){let i=new WeakMap,s=new nn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let S=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],x=0;p===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let _=o.attributes.position.count*x,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let R=new Float32Array(_*A*4*f),L=new Va(R,_,A,f);L.type=is,L.needsUpdate=!0;let O=x*4;for(let M=0;M<f;M++){let C=g[M],j=d[M],w=y[M],P=_*A*4*M;for(let H=0;H<C.count;H++){let V=H*O;p===!0&&(s.fromBufferAttribute(C,H),R[P+V+0]=s.x,R[P+V+1]=s.y,R[P+V+2]=s.z,R[P+V+3]=0),m===!0&&(s.fromBufferAttribute(j,H),R[P+V+4]=s.x,R[P+V+5]=s.y,R[P+V+6]=s.z,R[P+V+7]=0),v===!0&&(s.fromBufferAttribute(w,H),R[P+V+8]=s.x,R[P+V+9]=s.y,R[P+V+10]=s.z,R[P+V+11]=w.itemSize===4?s.w:1)}}u={count:f,texture:L,size:new re(_,A)},i.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function lg(e,t,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}var ja=class extends ii{constructor(t,n,i,s,r,a,o,l,c,h=Nr){if(h!==Nr&&h!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Nr&&(i=rr),i===void 0&&h===Vr&&(i=Br),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=o!==void 0?o:Ti,this.minFilter=l!==void 0?l:Ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Ku=new ii,lu=new ja(1,1),Qu=new Va,td=new Qc,ed=new Xa,cu=[],fu=[],hu=new Float32Array(16),uu=new Float32Array(9),du=new Float32Array(4);function Kr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=cu[s];if(r===void 0&&(r=new Float32Array(s),cu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function yn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function _n(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function il(e,t){let n=fu[t];n===void 0&&(n=new Int32Array(t),fu[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function cg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;e.uniform2fv(this.addr,t),_n(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yn(n,t))return;e.uniform3fv(this.addr,t),_n(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;e.uniform4fv(this.addr,t),_n(n,t)}}function dg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(yn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_n(n,t)}else{if(yn(n,i))return;du.set(i),e.uniformMatrix2fv(this.addr,!1,du),_n(n,i)}}function pg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(yn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_n(n,t)}else{if(yn(n,i))return;uu.set(i),e.uniformMatrix3fv(this.addr,!1,uu),_n(n,i)}}function mg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(yn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_n(n,t)}else{if(yn(n,i))return;hu.set(i),e.uniformMatrix4fv(this.addr,!1,hu),_n(n,i)}}function gg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;e.uniform2iv(this.addr,t),_n(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yn(n,t))return;e.uniform3iv(this.addr,t),_n(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;e.uniform4iv(this.addr,t),_n(n,t)}}function vg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;e.uniform2uiv(this.addr,t),_n(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yn(n,t))return;e.uniform3uiv(this.addr,t),_n(n,t)}}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;e.uniform4uiv(this.addr,t),_n(n,t)}}function Sg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(lu.compareFunction=ju,r=lu):r=Ku,n.setTexture2D(t||r,s)}function Tg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||td,s)}function Eg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||ed,s)}function Ag(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||Qu,s)}function Cg(e){switch(e){case 5126:return cg;case 35664:return fg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return xg;case 35668:case 35672:return yg;case 35669:case 35673:return _g;case 5125:return vg;case 36294:return Mg;case 36295:return bg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Rg(e,t){e.uniform1fv(this.addr,t)}function Ig(e,t){let n=Kr(t,this.size,2);e.uniform2fv(this.addr,n)}function Pg(e,t){let n=Kr(t,this.size,3);e.uniform3fv(this.addr,n)}function Lg(e,t){let n=Kr(t,this.size,4);e.uniform4fv(this.addr,n)}function Dg(e,t){let n=Kr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ng(e,t){let n=Kr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ug(e,t){let n=Kr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function kg(e,t){e.uniform1iv(this.addr,t)}function zg(e,t){e.uniform2iv(this.addr,t)}function Fg(e,t){e.uniform3iv(this.addr,t)}function Og(e,t){e.uniform4iv(this.addr,t)}function Bg(e,t){e.uniform1uiv(this.addr,t)}function Vg(e,t){e.uniform2uiv(this.addr,t)}function Hg(e,t){e.uniform3uiv(this.addr,t)}function Gg(e,t){e.uniform4uiv(this.addr,t)}function Wg(e,t,n){let i=this.cache,s=t.length,r=il(n,s);yn(i,r)||(e.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)n.setTexture2D(t[a]||Ku,r[a])}function Xg(e,t,n){let i=this.cache,s=t.length,r=il(n,s);yn(i,r)||(e.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||td,r[a])}function qg(e,t,n){let i=this.cache,s=t.length,r=il(n,s);yn(i,r)||(e.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)n.setTextureCube(t[a]||ed,r[a])}function jg(e,t,n){let i=this.cache,s=t.length,r=il(n,s);yn(i,r)||(e.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Qu,r[a])}function Yg(e){switch(e){case 5126:return Rg;case 35664:return Ig;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ng;case 35676:return Ug;case 5124:case 35670:return kg;case 35667:case 35671:return zg;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return Vg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return jg}}var nf=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Cg(n.type)}},sf=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Yg(n.type)}},rf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,n[o.id],i)}}},rc=/(\w+)(\])?(\[|\.)?/g;function pu(e,t){e.seq.push(t),e.map[t.id]=t}function Zg(e,t,n){let i=e.name,s=i.length;for(rc.lastIndex=0;;){let r=rc.exec(i),a=rc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){pu(n,c===void 0?new nf(o,e,t):new sf(o,e,t));break}else{let f=n.map[o];f===void 0&&(f=new rf(o),pu(n,f)),n=f}}}var kr=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(n,s),a=t.getUniformLocation(n,r.name);Zg(r,a,this)}}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in n&&i.push(a)}return i}};function mu(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Jg=37297,$g=0;function Kg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var gu=new xe;function Qg(e){Le._getMatrix(gu,Le.workingColorSpace,e);let t=`mat3( ${gu.elements.map(n=>n.toFixed(4))} )`;switch(Le.getTransfer(e)){case nl:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function xu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+Kg(e.getShaderSource(t),a)}else return s}function t2(e,t){let n=Qg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function e2(e,t){let n;switch(t){case Ep:n="Linear";break;case Ap:n="Reinhard";break;case Cp:n="Cineon";break;case Rp:n="ACESFilmic";break;case Pp:n="AgX";break;case Lp:n="Neutral";break;case Ip:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Aa=new Q;function n2(){Le.getLuminanceCoefficients(Aa);let e=Aa.x.toFixed(4),t=Aa.y.toFixed(4),n=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i2(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function s2(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function r2(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function bo(e){return e!==""}function yu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _u(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o2=/^[ \t]*#include +<([\w\d./]+)>/gm;function of(e){return e.replace(o2,l2)}var a2=new Map;function l2(e,t){let n=_e[t];if(n===void 0){let i=a2.get(t);if(i!==void 0)n=_e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return of(n)}var c2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(e){return e.replace(c2,f2)}function f2(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mu(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function h2(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Du?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===rp?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===es&&(t="SHADOWMAP_TYPE_VSM"),t}function u2(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Fr:case Or:t="ENVMAP_TYPE_CUBE";break;case el:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d2(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Or&&(t="ENVMAP_MODE_REFRACTION"),t}function p2(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Nu:t="ENVMAP_BLENDING_MULTIPLY";break;case Sp:t="ENVMAP_BLENDING_MIX";break;case Tp:t="ENVMAP_BLENDING_ADD";break}return t}function m2(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function g2(e,t,n,i){let s=e.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=h2(n),c=u2(n),h=d2(n),f=p2(n),u=m2(n),p=i2(n),m=s2(r),v=s.createProgram(),g,d,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(bo).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(bo).join(`
`),d.length>0&&(d+=`
`)):(g=[Mu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),d=[Mu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==As?"#define TONE_MAPPING":"",n.toneMapping!==As?_e.tonemapping_pars_fragment:"",n.toneMapping!==As?e2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,t2("linearToOutputTexel",n.outputColorSpace),n2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(bo).join(`
`)),a=of(a),a=yu(a,n),a=_u(a,n),o=of(o),o=yu(o,n),o=_u(o,n),a=vu(a),o=vu(o),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",n.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=y+g+a,_=y+d+o,A=mu(s,s.VERTEX_SHADER,x),R=mu(s,s.FRAGMENT_SHADER,_);s.attachShader(v,A),s.attachShader(v,R),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(C){if(e.debug.checkShaderErrors){let j=s.getProgramInfoLog(v).trim(),w=s.getShaderInfoLog(A).trim(),P=s.getShaderInfoLog(R).trim(),H=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,v,A,R);else{let it=xu(s,A,"vertex"),at=xu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+j+`
`+it+`
`+at)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(w===""||P==="")&&(V=!1);V&&(C.diagnostics={runnable:H,programLog:j,vertexShader:{log:w,prefix:g},fragmentShader:{log:P,prefix:d}})}s.deleteShader(A),s.deleteShader(R),O=new kr(s,v),S=r2(s,v)}let O;this.getUniforms=function(){return O===void 0&&L(this),O};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Jg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$g++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=R,this}var x2=0,af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new lf(t),n.set(t,i)),i}},lf=class{constructor(t){this.id=x2++,this.code=t,this.usedTimes=0}};function y2(e,t,n,i,s,r,a){let o=new Co,l=new af,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,C,j,w){let P=j.fog,H=w.geometry,V=S.isMeshStandardMaterial?j.environment:null,it=(S.isMeshStandardMaterial?n:t).get(S.envMap||V),at=it&&it.mapping===el?it.image.height:null,Tt=m[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let Nt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ht=Nt!==void 0?Nt.length:0,le=0;H.morphAttributes.position!==void 0&&(le=1),H.morphAttributes.normal!==void 0&&(le=2),H.morphAttributes.color!==void 0&&(le=3);let me,vt,nt,lt;if(Tt){let be=ki[Tt];me=be.vertexShader,vt=be.fragmentShader}else me=S.vertexShader,vt=S.fragmentShader,l.update(S),nt=l.getVertexShaderID(S),lt=l.getFragmentShaderID(S);let ot=e.getRenderTarget(),St=e.state.buffers.depth.getReversed(),Rt=w.isInstancedMesh===!0,Vt=w.isBatchedMesh===!0,Zt=!!S.map,se=!!S.matcap,ue=!!it,et=!!S.aoMap,He=!!S.lightMap,pe=!!S.bumpMap,ge=!!S.normalMap,ie=!!S.displacementMap,Ee=!!S.emissiveMap,Yt=!!S.metalnessMap,B=!!S.roughnessMap,I=S.anisotropy>0,ut=S.clearcoat>0,bt=S.dispersion>0,Ct=S.iridescence>0,_t=S.sheen>0,Jt=S.transmission>0,kt=I&&!!S.anisotropyMap,Xt=ut&&!!S.clearcoatMap,Me=ut&&!!S.clearcoatNormalMap,X=ut&&!!S.clearcoatRoughnessMap,G=Ct&&!!S.iridescenceMap,ft=Ct&&!!S.iridescenceThicknessMap,yt=_t&&!!S.sheenColorMap,ct=_t&&!!S.sheenRoughnessMap,Pt=!!S.specularMap,It=!!S.specularColorMap,$t=!!S.specularIntensityMap,W=Jt&&!!S.transmissionMap,U=Jt&&!!S.thicknessMap,F=!!S.gradientMap,$=!!S.alphaMap,rt=S.alphaTest>0,mt=!!S.alphaHash,pt=!!S.extensions,Qt=As;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Qt=e.toneMapping);let Ue={shaderID:Tt,shaderType:S.type,shaderName:S.name,vertexShader:me,fragmentShader:vt,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:lt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Vt,batchingColor:Vt&&w._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&w.instanceColor!==null,instancingMorph:Rt&&w.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ot===null?e.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:$r,alphaToCoverage:!!S.alphaToCoverage,map:Zt,matcap:se,envMap:ue,envMapMode:ue&&it.mapping,envMapCubeUVHeight:at,aoMap:et,lightMap:He,bumpMap:pe,normalMap:ge,displacementMap:u&&ie,emissiveMap:Ee,normalMapObjectSpace:ge&&S.normalMapType===kp,normalMapTangentSpace:ge&&S.normalMapType===qu,metalnessMap:Yt,roughnessMap:B,anisotropy:I,anisotropyMap:kt,clearcoat:ut,clearcoatMap:Xt,clearcoatNormalMap:Me,clearcoatRoughnessMap:X,dispersion:bt,iridescence:Ct,iridescenceMap:G,iridescenceThicknessMap:ft,sheen:_t,sheenColorMap:yt,sheenRoughnessMap:ct,specularMap:Pt,specularColorMap:It,specularIntensityMap:$t,transmission:Jt,transmissionMap:W,thicknessMap:U,gradientMap:F,opaque:S.transparent===!1&&S.blending===Dr&&S.alphaToCoverage===!1,alphaMap:$,alphaTest:rt,alphaHash:mt,combine:S.combine,mapUv:Zt&&v(S.map.channel),aoMapUv:et&&v(S.aoMap.channel),lightMapUv:He&&v(S.lightMap.channel),bumpMapUv:pe&&v(S.bumpMap.channel),normalMapUv:ge&&v(S.normalMap.channel),displacementMapUv:ie&&v(S.displacementMap.channel),emissiveMapUv:Ee&&v(S.emissiveMap.channel),metalnessMapUv:Yt&&v(S.metalnessMap.channel),roughnessMapUv:B&&v(S.roughnessMap.channel),anisotropyMapUv:kt&&v(S.anisotropyMap.channel),clearcoatMapUv:Xt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Me&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ct&&v(S.sheenRoughnessMap.channel),specularMapUv:Pt&&v(S.specularMap.channel),specularColorMapUv:It&&v(S.specularColorMap.channel),specularIntensityMapUv:$t&&v(S.specularIntensityMap.channel),transmissionMapUv:W&&v(S.transmissionMap.channel),thicknessMapUv:U&&v(S.thicknessMap.channel),alphaMapUv:$&&v(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ge||I),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!H.attributes.uv&&(Zt||$),fog:!!P,useFog:S.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:St,skinning:w.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Zt&&S.map.isVideoTexture===!0&&Le.getTransfer(S.map.colorSpace)===Ge,decodeVideoTextureEmissive:Ee&&S.emissiveMap.isVideoTexture===!0&&Le.getTransfer(S.emissiveMap.colorSpace)===Ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ni,flipSided:S.side===Xn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:pt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&S.extensions.multiDraw===!0||Vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function d(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(M,S),x(M,S),M.push(e.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let M=m[S.type],C;if(M){let j=ki[M];C=l0.clone(j.uniforms)}else C=S.uniforms;return C}function A(S,M){let C;for(let j=0,w=h.length;j<w;j++){let P=h[j];if(P.cacheKey===M){C=P,++C.usedTimes;break}}return C===void 0&&(C=new g2(e,M,S,r),h.push(C)),C}function R(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function L(S){l.remove(S)}function O(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:_,acquireProgram:A,releaseProgram:R,releaseShaderCache:L,programs:h,dispose:O}}function _2(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function v2(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function bu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function wu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(f,u,p,m,v,g){let d=e[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},e[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=m,d.renderOrder=f.renderOrder,d.z=v,d.group=g),t++,d}function o(f,u,p,m,v,g){let d=a(f,u,p,m,v,g);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):n.push(d)}function l(f,u,p,m,v,g){let d=a(f,u,p,m,v,g);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):n.unshift(d)}function c(f,u){n.length>1&&n.sort(f||v2),i.length>1&&i.sort(u||bu),s.length>1&&s.sort(u||bu)}function h(){for(let f=t,u=e.length;f<u;f++){let p=e[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function M2(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;return r===void 0?(a=new wu,e.set(i,[a])):s>=r.length?(a=new wu,r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function b2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new Q,color:new Ce};break;case"SpotLight":n={position:new Q,direction:new Q,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Q,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Q,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":n={color:new Ce,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return e[t.id]=n,n}}}function w2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var S2=0;function T2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function E2(e){let t=new b2,n=w2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Q);let s=new Q,r=new We,a=new We;function o(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,m=0,v=0,g=0,d=0,y=0,x=0,_=0,A=0,R=0,L=0;c.sort(T2);for(let S=0,M=c.length;S<M;S++){let C=c[S],j=C.color,w=C.intensity,P=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=j.r*w,f+=j.g*w,u+=j.b*w;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],w);L++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let it=C.shadow,at=n.get(C);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,i.directionalShadow[p]=at,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=C.shadow.matrix,y++}i.directional[p]=V,p++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(j).multiplyScalar(w),V.distance=P,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[v]=V;let it=C.shadow;if(C.map&&(i.spotLightMap[A]=C.map,A++,it.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[v]=it.matrix,C.castShadow){let at=n.get(C);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,i.spotShadow[v]=at,i.spotShadowMap[v]=H,_++}v++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(j).multiplyScalar(w),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=V,g++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let it=C.shadow,at=n.get(C);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,at.shadowCameraNear=it.camera.near,at.shadowCameraFar=it.camera.far,i.pointShadow[m]=at,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=C.shadow.matrix,x++}i.point[m]=V,m++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(w),V.groundColor.copy(C.groundColor).multiplyScalar(w),i.hemi[d]=V,d++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let O=i.hash;(O.directionalLength!==p||O.pointLength!==m||O.spotLength!==v||O.rectAreaLength!==g||O.hemiLength!==d||O.numDirectionalShadows!==y||O.numPointShadows!==x||O.numSpotShadows!==_||O.numSpotMaps!==A||O.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+A-R,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,O.directionalLength=p,O.pointLength=m,O.spotLength=v,O.rectAreaLength=g,O.hemiLength=d,O.numDirectionalShadows=y,O.numPointShadows=x,O.numSpotShadows=_,O.numSpotMaps=A,O.numLightProbes=L,i.version=S2++)}function l(c,h){let f=0,u=0,p=0,m=0,v=0,g=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let x=c[d];if(x.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(x.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function Su(e){let t=new E2(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function a(h){i.push(h)}function o(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function A2(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Su(e),t.set(s,[o])):r>=a.length?(o=new Su(e),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var cf=class extends Ps{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ff=class extends Ps{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},C2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R2=`uniform sampler2D shadow_pass;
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
}`;function I2(e,t,n){let i=new Ro,s=new re,r=new re,a=new nn,o=new cf({depthPacking:Up}),l=new ff,c={},h=n.maxTextureSize,f={[Cs]:Xn,[Xn]:Cs,[ni]:ni},u=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:C2,fragmentShader:R2}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new un;m.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Be(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let d=this.type;this.render=function(R,L,O){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let S=e.getRenderTarget(),M=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),j=e.state;j.setBlending(Es),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let w=d!==es&&this.type===es,P=d===es&&this.type!==es;for(let H=0,V=R.length;H<V;H++){let it=R[H],at=it.shadow;if(at===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;s.copy(at.mapSize);let Tt=at.getFrameExtents();if(s.multiply(Tt),r.copy(at.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Tt.x),s.x=r.x*Tt.x,at.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Tt.y),s.y=r.y*Tt.y,at.mapSize.y=r.y)),at.map===null||w===!0||P===!0){let Ht=this.type!==es?{minFilter:Ti,magFilter:Ti}:{};at.map!==null&&at.map.dispose(),at.map=new ls(s.x,s.y,Ht),at.map.texture.name=it.name+".shadowMap",at.camera.updateProjectionMatrix()}e.setRenderTarget(at.map),e.clear();let Nt=at.getViewportCount();for(let Ht=0;Ht<Nt;Ht++){let le=at.getViewport(Ht);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),j.viewport(a),at.updateMatrices(it,Ht),i=at.getFrustum(),_(L,O,at.camera,it,this.type)}at.isPointLightShadow!==!0&&this.type===es&&y(at,O),at.needsUpdate=!1}d=this.type,g.needsUpdate=!1,e.setRenderTarget(S,M,C)};function y(R,L){let O=t.update(v);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ls(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(L,null,O,u,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(L,null,O,p,v,null)}function x(R,L,O,S){let M=null,C=O.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)M=C;else if(M=O.isPointLight===!0?l:o,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let j=M.uuid,w=L.uuid,P=c[j];P===void 0&&(P={},c[j]=P);let H=P[w];H===void 0&&(H=M.clone(),P[w]=H,L.addEventListener("dispose",A)),M=H}if(M.visible=L.visible,M.wireframe=L.wireframe,S===es?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:f[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,O.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let j=e.properties.get(M);j.light=O}return M}function _(R,L,O,S,M){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===es)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,R.matrixWorld);let w=t.update(R),P=R.material;if(Array.isArray(P)){let H=w.groups;for(let V=0,it=H.length;V<it;V++){let at=H[V],Tt=P[at.materialIndex];if(Tt&&Tt.visible){let Nt=x(R,Tt,S,M);R.onBeforeShadow(e,R,L,O,w,Nt,at),e.renderBufferDirect(O,null,w,Nt,R,at),R.onAfterShadow(e,R,L,O,w,Nt,at)}}}else if(P.visible){let H=x(R,P,S,M);R.onBeforeShadow(e,R,L,O,w,H,null),e.renderBufferDirect(O,null,w,H,R,null),R.onAfterShadow(e,R,L,O,w,H,null)}}let j=R.children;for(let w=0,P=j.length;w<P;w++)_(j[w],L,O,S,M)}function A(R){R.target.removeEventListener("dispose",A);for(let O in c){let S=c[O],M=R.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var P2={[uc]:dc,[pc]:xc,[mc]:yc,[zr]:gc,[dc]:uc,[xc]:pc,[yc]:mc,[gc]:zr};function L2(e,t){function n(){let W=!1,U=new nn,F=null,$=new nn(0,0,0,0);return{setMask:function(rt){F!==rt&&!W&&(e.colorMask(rt,rt,rt,rt),F=rt)},setLocked:function(rt){W=rt},setClear:function(rt,mt,pt,Qt,Ue){Ue===!0&&(rt*=Qt,mt*=Qt,pt*=Qt),U.set(rt,mt,pt,Qt),$.equals(U)===!1&&(e.clearColor(rt,mt,pt,Qt),$.copy(U))},reset:function(){W=!1,F=null,$.set(-1,0,0,0)}}}function i(){let W=!1,U=!1,F=null,$=null,rt=null;return{setReversed:function(mt){if(U!==mt){let pt=t.get("EXT_clip_control");U?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT);let Qt=rt;rt=null,this.setClear(Qt)}U=mt},getReversed:function(){return U},setTest:function(mt){mt?ot(e.DEPTH_TEST):St(e.DEPTH_TEST)},setMask:function(mt){F!==mt&&!W&&(e.depthMask(mt),F=mt)},setFunc:function(mt){if(U&&(mt=P2[mt]),$!==mt){switch(mt){case uc:e.depthFunc(e.NEVER);break;case dc:e.depthFunc(e.ALWAYS);break;case pc:e.depthFunc(e.LESS);break;case zr:e.depthFunc(e.LEQUAL);break;case mc:e.depthFunc(e.EQUAL);break;case gc:e.depthFunc(e.GEQUAL);break;case xc:e.depthFunc(e.GREATER);break;case yc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}$=mt}},setLocked:function(mt){W=mt},setClear:function(mt){rt!==mt&&(U&&(mt=1-mt),e.clearDepth(mt),rt=mt)},reset:function(){W=!1,F=null,$=null,rt=null,U=!1}}}function s(){let W=!1,U=null,F=null,$=null,rt=null,mt=null,pt=null,Qt=null,Ue=null;return{setTest:function(be){W||(be?ot(e.STENCIL_TEST):St(e.STENCIL_TEST))},setMask:function(be){U!==be&&!W&&(e.stencilMask(be),U=be)},setFunc:function(be,Pe,tn){(F!==be||$!==Pe||rt!==tn)&&(e.stencilFunc(be,Pe,tn),F=be,$=Pe,rt=tn)},setOp:function(be,Pe,tn){(mt!==be||pt!==Pe||Qt!==tn)&&(e.stencilOp(be,Pe,tn),mt=be,pt=Pe,Qt=tn)},setLocked:function(be){W=be},setClear:function(be){Ue!==be&&(e.clearStencil(be),Ue=be)},reset:function(){W=!1,U=null,F=null,$=null,rt=null,mt=null,pt=null,Qt=null,Ue=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,p=[],m=null,v=!1,g=null,d=null,y=null,x=null,_=null,A=null,R=null,L=new Ce(0,0,0),O=0,S=!1,M=null,C=null,j=null,w=null,P=null,H=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,it=0,at=e.getParameter(e.VERSION);at.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(at)[1]),V=it>=1):at.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),V=it>=2);let Tt=null,Nt={},Ht=e.getParameter(e.SCISSOR_BOX),le=e.getParameter(e.VIEWPORT),me=new nn().fromArray(Ht),vt=new nn().fromArray(le);function nt(W,U,F,$){let rt=new Uint8Array(4),mt=e.createTexture();e.bindTexture(W,mt),e.texParameteri(W,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(W,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let pt=0;pt<F;pt++)W===e.TEXTURE_3D||W===e.TEXTURE_2D_ARRAY?e.texImage3D(U,0,e.RGBA,1,1,$,0,e.RGBA,e.UNSIGNED_BYTE,rt):e.texImage2D(U+pt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,rt);return mt}let lt={};lt[e.TEXTURE_2D]=nt(e.TEXTURE_2D,e.TEXTURE_2D,1),lt[e.TEXTURE_CUBE_MAP]=nt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[e.TEXTURE_2D_ARRAY]=nt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),lt[e.TEXTURE_3D]=nt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(e.DEPTH_TEST),a.setFunc(zr),pe(!1),ge(Eh),ot(e.CULL_FACE),et(Es);function ot(W){h[W]!==!0&&(e.enable(W),h[W]=!0)}function St(W){h[W]!==!1&&(e.disable(W),h[W]=!1)}function Rt(W,U){return f[W]!==U?(e.bindFramebuffer(W,U),f[W]=U,W===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=U),W===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=U),!0):!1}function Vt(W,U){let F=p,$=!1;if(W){F=u.get(U),F===void 0&&(F=[],u.set(U,F));let rt=W.textures;if(F.length!==rt.length||F[0]!==e.COLOR_ATTACHMENT0){for(let mt=0,pt=rt.length;mt<pt;mt++)F[mt]=e.COLOR_ATTACHMENT0+mt;F.length=rt.length,$=!0}}else F[0]!==e.BACK&&(F[0]=e.BACK,$=!0);$&&e.drawBuffers(F)}function Zt(W){return m!==W?(e.useProgram(W),m=W,!0):!1}let se={[tr]:e.FUNC_ADD,[ap]:e.FUNC_SUBTRACT,[lp]:e.FUNC_REVERSE_SUBTRACT};se[cp]=e.MIN,se[fp]=e.MAX;let ue={[hp]:e.ZERO,[up]:e.ONE,[dp]:e.SRC_COLOR,[fc]:e.SRC_ALPHA,[_p]:e.SRC_ALPHA_SATURATE,[xp]:e.DST_COLOR,[mp]:e.DST_ALPHA,[pp]:e.ONE_MINUS_SRC_COLOR,[hc]:e.ONE_MINUS_SRC_ALPHA,[yp]:e.ONE_MINUS_DST_COLOR,[gp]:e.ONE_MINUS_DST_ALPHA,[vp]:e.CONSTANT_COLOR,[Mp]:e.ONE_MINUS_CONSTANT_COLOR,[bp]:e.CONSTANT_ALPHA,[wp]:e.ONE_MINUS_CONSTANT_ALPHA};function et(W,U,F,$,rt,mt,pt,Qt,Ue,be){if(W===Es){v===!0&&(St(e.BLEND),v=!1);return}if(v===!1&&(ot(e.BLEND),v=!0),W!==op){if(W!==g||be!==S){if((d!==tr||_!==tr)&&(e.blendEquation(e.FUNC_ADD),d=tr,_=tr),be)switch(W){case Dr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ah:e.blendFunc(e.ONE,e.ONE);break;case Ch:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Rh:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Dr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ah:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Ch:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Rh:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,x=null,A=null,R=null,L.set(0,0,0),O=0,g=W,S=be}return}rt=rt||U,mt=mt||F,pt=pt||$,(U!==d||rt!==_)&&(e.blendEquationSeparate(se[U],se[rt]),d=U,_=rt),(F!==y||$!==x||mt!==A||pt!==R)&&(e.blendFuncSeparate(ue[F],ue[$],ue[mt],ue[pt]),y=F,x=$,A=mt,R=pt),(Qt.equals(L)===!1||Ue!==O)&&(e.blendColor(Qt.r,Qt.g,Qt.b,Ue),L.copy(Qt),O=Ue),g=W,S=!1}function He(W,U){W.side===ni?St(e.CULL_FACE):ot(e.CULL_FACE);let F=W.side===Xn;U&&(F=!F),pe(F),W.blending===Dr&&W.transparent===!1?et(Es):et(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let $=W.stencilWrite;o.setTest($),$&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ee(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ot(e.SAMPLE_ALPHA_TO_COVERAGE):St(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(W){M!==W&&(W?e.frontFace(e.CW):e.frontFace(e.CCW),M=W)}function ge(W){W!==ip?(ot(e.CULL_FACE),W!==C&&(W===Eh?e.cullFace(e.BACK):W===sp?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):St(e.CULL_FACE),C=W}function ie(W){W!==j&&(V&&e.lineWidth(W),j=W)}function Ee(W,U,F){W?(ot(e.POLYGON_OFFSET_FILL),(w!==U||P!==F)&&(e.polygonOffset(U,F),w=U,P=F)):St(e.POLYGON_OFFSET_FILL)}function Yt(W){W?ot(e.SCISSOR_TEST):St(e.SCISSOR_TEST)}function B(W){W===void 0&&(W=e.TEXTURE0+H-1),Tt!==W&&(e.activeTexture(W),Tt=W)}function I(W,U,F){F===void 0&&(Tt===null?F=e.TEXTURE0+H-1:F=Tt);let $=Nt[F];$===void 0&&($={type:void 0,texture:void 0},Nt[F]=$),($.type!==W||$.texture!==U)&&(Tt!==F&&(e.activeTexture(F),Tt=F),e.bindTexture(W,U||lt[W]),$.type=W,$.texture=U)}function ut(){let W=Nt[Tt];W!==void 0&&W.type!==void 0&&(e.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function bt(){try{e.compressedTexImage2D.apply(e,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(){try{e.compressedTexImage3D.apply(e,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _t(){try{e.texSubImage2D.apply(e,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Jt(){try{e.texSubImage3D.apply(e,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function kt(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Xt(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Me(){try{e.texStorage2D.apply(e,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function X(){try{e.texStorage3D.apply(e,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function G(){try{e.texImage2D.apply(e,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(){try{e.texImage3D.apply(e,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function yt(W){me.equals(W)===!1&&(e.scissor(W.x,W.y,W.z,W.w),me.copy(W))}function ct(W){vt.equals(W)===!1&&(e.viewport(W.x,W.y,W.z,W.w),vt.copy(W))}function Pt(W,U){let F=c.get(U);F===void 0&&(F=new WeakMap,c.set(U,F));let $=F.get(W);$===void 0&&($=e.getUniformBlockIndex(U,W.name),F.set(W,$))}function It(W,U){let $=c.get(U).get(W);l.get(U)!==$&&(e.uniformBlockBinding(U,$,W.__bindingPointIndex),l.set(U,$))}function $t(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},Tt=null,Nt={},f={},u=new WeakMap,p=[],m=null,v=!1,g=null,d=null,y=null,x=null,_=null,A=null,R=null,L=new Ce(0,0,0),O=0,S=!1,M=null,C=null,j=null,w=null,P=null,me.set(0,0,e.canvas.width,e.canvas.height),vt.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:St,bindFramebuffer:Rt,drawBuffers:Vt,useProgram:Zt,setBlending:et,setMaterial:He,setFlipSided:pe,setCullFace:ge,setLineWidth:ie,setPolygonOffset:Ee,setScissorTest:Yt,activeTexture:B,bindTexture:I,unbindTexture:ut,compressedTexImage2D:bt,compressedTexImage3D:Ct,texImage2D:G,texImage3D:ft,updateUBOMapping:Pt,uniformBlockBinding:It,texStorage2D:Me,texStorage3D:X,texSubImage2D:_t,texSubImage3D:Jt,compressedTexSubImage2D:kt,compressedTexSubImage3D:Xt,scissor:yt,viewport:ct,reset:$t}}function Tu(e,t,n,i){let s=D2(i);switch(n){case Ou:return e*t;case Vu:return e*t;case Hu:return e*t*2;case Gu:return e*t/s.components*s.byteLength;case Of:return e*t/s.components*s.byteLength;case Wu:return e*t*2/s.components*s.byteLength;case Bf:return e*t*2/s.components*s.byteLength;case Bu:return e*t*3/s.components*s.byteLength;case Si:return e*t*4/s.components*s.byteLength;case Vf:return e*t*4/s.components*s.byteLength;case La:case Da:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Na:case Ua:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Sc:case Ec:return Math.max(e,16)*Math.max(t,8)/4;case wc:case Tc:return Math.max(e,8)*Math.max(t,8)/2;case Ac:case Cc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Rc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case kc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ka:case Wc:case Xc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Xu:case qc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case jc:case Yc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function D2(e){switch(e){case as:case ku:return{byteLength:1,components:1};case Eo:case zu:case zo:return{byteLength:2,components:1};case zf:case Ff:return{byteLength:2,components:4};case rr:case kf:case is:return{byteLength:4,components:1};case Fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function N2(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,I){return p?new OffscreenCanvas(B,I):Oa("canvas")}function v(B,I,ut){let bt=1,Ct=Yt(B);if((Ct.width>ut||Ct.height>ut)&&(bt=ut/Math.max(Ct.width,Ct.height)),bt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let _t=Math.floor(bt*Ct.width),Jt=Math.floor(bt*Ct.height);f===void 0&&(f=m(_t,Jt));let kt=I?m(_t,Jt):f;return kt.width=_t,kt.height=Jt,kt.getContext("2d").drawImage(B,0,0,_t,Jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+_t+"x"+Jt+")."),kt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),B;return B}function g(B){return B.generateMipmaps}function d(B){e.generateMipmap(B)}function y(B){return B.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?e.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(B,I,ut,bt,Ct=!1){if(B!==null){if(e[B]!==void 0)return e[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let _t=I;if(I===e.RED&&(ut===e.FLOAT&&(_t=e.R32F),ut===e.HALF_FLOAT&&(_t=e.R16F),ut===e.UNSIGNED_BYTE&&(_t=e.R8)),I===e.RED_INTEGER&&(ut===e.UNSIGNED_BYTE&&(_t=e.R8UI),ut===e.UNSIGNED_SHORT&&(_t=e.R16UI),ut===e.UNSIGNED_INT&&(_t=e.R32UI),ut===e.BYTE&&(_t=e.R8I),ut===e.SHORT&&(_t=e.R16I),ut===e.INT&&(_t=e.R32I)),I===e.RG&&(ut===e.FLOAT&&(_t=e.RG32F),ut===e.HALF_FLOAT&&(_t=e.RG16F),ut===e.UNSIGNED_BYTE&&(_t=e.RG8)),I===e.RG_INTEGER&&(ut===e.UNSIGNED_BYTE&&(_t=e.RG8UI),ut===e.UNSIGNED_SHORT&&(_t=e.RG16UI),ut===e.UNSIGNED_INT&&(_t=e.RG32UI),ut===e.BYTE&&(_t=e.RG8I),ut===e.SHORT&&(_t=e.RG16I),ut===e.INT&&(_t=e.RG32I)),I===e.RGB_INTEGER&&(ut===e.UNSIGNED_BYTE&&(_t=e.RGB8UI),ut===e.UNSIGNED_SHORT&&(_t=e.RGB16UI),ut===e.UNSIGNED_INT&&(_t=e.RGB32UI),ut===e.BYTE&&(_t=e.RGB8I),ut===e.SHORT&&(_t=e.RGB16I),ut===e.INT&&(_t=e.RGB32I)),I===e.RGBA_INTEGER&&(ut===e.UNSIGNED_BYTE&&(_t=e.RGBA8UI),ut===e.UNSIGNED_SHORT&&(_t=e.RGBA16UI),ut===e.UNSIGNED_INT&&(_t=e.RGBA32UI),ut===e.BYTE&&(_t=e.RGBA8I),ut===e.SHORT&&(_t=e.RGBA16I),ut===e.INT&&(_t=e.RGBA32I)),I===e.RGB&&ut===e.UNSIGNED_INT_5_9_9_9_REV&&(_t=e.RGB9_E5),I===e.RGBA){let Jt=Ct?nl:Le.getTransfer(bt);ut===e.FLOAT&&(_t=e.RGBA32F),ut===e.HALF_FLOAT&&(_t=e.RGBA16F),ut===e.UNSIGNED_BYTE&&(_t=Jt===Ge?e.SRGB8_ALPHA8:e.RGBA8),ut===e.UNSIGNED_SHORT_4_4_4_4&&(_t=e.RGBA4),ut===e.UNSIGNED_SHORT_5_5_5_1&&(_t=e.RGB5_A1)}return(_t===e.R16F||_t===e.R32F||_t===e.RG16F||_t===e.RG32F||_t===e.RGBA16F||_t===e.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function _(B,I){let ut;return B?I===null||I===rr||I===Br?ut=e.DEPTH24_STENCIL8:I===is?ut=e.DEPTH32F_STENCIL8:I===Eo&&(ut=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===rr||I===Br?ut=e.DEPTH_COMPONENT24:I===is?ut=e.DEPTH_COMPONENT32F:I===Eo&&(ut=e.DEPTH_COMPONENT16),ut}function A(B,I){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ti&&B.minFilter!==zi?Math.log2(Math.max(I.width,I.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?I.mipmaps.length:1}function R(B){let I=B.target;I.removeEventListener("dispose",R),O(I),I.isVideoTexture&&h.delete(I)}function L(B){let I=B.target;I.removeEventListener("dispose",L),M(I)}function O(B){let I=i.get(B);if(I.__webglInit===void 0)return;let ut=B.source,bt=u.get(ut);if(bt){let Ct=bt[I.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&S(B),Object.keys(bt).length===0&&u.delete(ut)}i.remove(B)}function S(B){let I=i.get(B);e.deleteTexture(I.__webglTexture);let ut=B.source,bt=u.get(ut);delete bt[I.__cacheKey],a.memory.textures--}function M(B){let I=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(I.__webglFramebuffer[bt]))for(let Ct=0;Ct<I.__webglFramebuffer[bt].length;Ct++)e.deleteFramebuffer(I.__webglFramebuffer[bt][Ct]);else e.deleteFramebuffer(I.__webglFramebuffer[bt]);I.__webglDepthbuffer&&e.deleteRenderbuffer(I.__webglDepthbuffer[bt])}else{if(Array.isArray(I.__webglFramebuffer))for(let bt=0;bt<I.__webglFramebuffer.length;bt++)e.deleteFramebuffer(I.__webglFramebuffer[bt]);else e.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&e.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&e.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let bt=0;bt<I.__webglColorRenderbuffer.length;bt++)I.__webglColorRenderbuffer[bt]&&e.deleteRenderbuffer(I.__webglColorRenderbuffer[bt]);I.__webglDepthRenderbuffer&&e.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let ut=B.textures;for(let bt=0,Ct=ut.length;bt<Ct;bt++){let _t=i.get(ut[bt]);_t.__webglTexture&&(e.deleteTexture(_t.__webglTexture),a.memory.textures--),i.remove(ut[bt])}i.remove(B)}let C=0;function j(){C=0}function w(){let B=C;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),C+=1,B}function P(B){let I=[];return I.push(B.wrapS),I.push(B.wrapT),I.push(B.wrapR||0),I.push(B.magFilter),I.push(B.minFilter),I.push(B.anisotropy),I.push(B.internalFormat),I.push(B.format),I.push(B.type),I.push(B.generateMipmaps),I.push(B.premultiplyAlpha),I.push(B.flipY),I.push(B.unpackAlignment),I.push(B.colorSpace),I.join()}function H(B,I){let ut=i.get(B);if(B.isVideoTexture&&ie(B),B.isRenderTargetTexture===!1&&B.version>0&&ut.__version!==B.version){let bt=B.image;if(bt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{vt(ut,B,I);return}}n.bindTexture(e.TEXTURE_2D,ut.__webglTexture,e.TEXTURE0+I)}function V(B,I){let ut=i.get(B);if(B.version>0&&ut.__version!==B.version){vt(ut,B,I);return}n.bindTexture(e.TEXTURE_2D_ARRAY,ut.__webglTexture,e.TEXTURE0+I)}function it(B,I){let ut=i.get(B);if(B.version>0&&ut.__version!==B.version){vt(ut,B,I);return}n.bindTexture(e.TEXTURE_3D,ut.__webglTexture,e.TEXTURE0+I)}function at(B,I){let ut=i.get(B);if(B.version>0&&ut.__version!==B.version){nt(ut,B,I);return}n.bindTexture(e.TEXTURE_CUBE_MAP,ut.__webglTexture,e.TEXTURE0+I)}let Tt={[Mc]:e.REPEAT,[ir]:e.CLAMP_TO_EDGE,[bc]:e.MIRRORED_REPEAT},Nt={[Ti]:e.NEAREST,[Dp]:e.NEAREST_MIPMAP_NEAREST,[aa]:e.NEAREST_MIPMAP_LINEAR,[zi]:e.LINEAR,[Il]:e.LINEAR_MIPMAP_NEAREST,[sr]:e.LINEAR_MIPMAP_LINEAR},Ht={[zp]:e.NEVER,[Gp]:e.ALWAYS,[Fp]:e.LESS,[ju]:e.LEQUAL,[Op]:e.EQUAL,[Hp]:e.GEQUAL,[Bp]:e.GREATER,[Vp]:e.NOTEQUAL};function le(B,I){if(I.type===is&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===zi||I.magFilter===Il||I.magFilter===aa||I.magFilter===sr||I.minFilter===zi||I.minFilter===Il||I.minFilter===aa||I.minFilter===sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(B,e.TEXTURE_WRAP_S,Tt[I.wrapS]),e.texParameteri(B,e.TEXTURE_WRAP_T,Tt[I.wrapT]),(B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY)&&e.texParameteri(B,e.TEXTURE_WRAP_R,Tt[I.wrapR]),e.texParameteri(B,e.TEXTURE_MAG_FILTER,Nt[I.magFilter]),e.texParameteri(B,e.TEXTURE_MIN_FILTER,Nt[I.minFilter]),I.compareFunction&&(e.texParameteri(B,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(B,e.TEXTURE_COMPARE_FUNC,Ht[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Ti||I.minFilter!==aa&&I.minFilter!==sr||I.type===is&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");e.texParameterf(B,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function me(B,I){let ut=!1;B.__webglInit===void 0&&(B.__webglInit=!0,I.addEventListener("dispose",R));let bt=I.source,Ct=u.get(bt);Ct===void 0&&(Ct={},u.set(bt,Ct));let _t=P(I);if(_t!==B.__cacheKey){Ct[_t]===void 0&&(Ct[_t]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,ut=!0),Ct[_t].usedTimes++;let Jt=Ct[B.__cacheKey];Jt!==void 0&&(Ct[B.__cacheKey].usedTimes--,Jt.usedTimes===0&&S(I)),B.__cacheKey=_t,B.__webglTexture=Ct[_t].texture}return ut}function vt(B,I,ut){let bt=e.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(bt=e.TEXTURE_2D_ARRAY),I.isData3DTexture&&(bt=e.TEXTURE_3D);let Ct=me(B,I),_t=I.source;n.bindTexture(bt,B.__webglTexture,e.TEXTURE0+ut);let Jt=i.get(_t);if(_t.version!==Jt.__version||Ct===!0){n.activeTexture(e.TEXTURE0+ut);let kt=Le.getPrimaries(Le.workingColorSpace),Xt=I.colorSpace===Ts?null:Le.getPrimaries(I.colorSpace),Me=I.colorSpace===Ts||kt===Xt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let X=v(I.image,!1,s.maxTextureSize);X=Ee(I,X);let G=r.convert(I.format,I.colorSpace),ft=r.convert(I.type),yt=x(I.internalFormat,G,ft,I.colorSpace,I.isVideoTexture);le(bt,I);let ct,Pt=I.mipmaps,It=I.isVideoTexture!==!0,$t=Jt.__version===void 0||Ct===!0,W=_t.dataReady,U=A(I,X);if(I.isDepthTexture)yt=_(I.format===Vr,I.type),$t&&(It?n.texStorage2D(e.TEXTURE_2D,1,yt,X.width,X.height):n.texImage2D(e.TEXTURE_2D,0,yt,X.width,X.height,0,G,ft,null));else if(I.isDataTexture)if(Pt.length>0){It&&$t&&n.texStorage2D(e.TEXTURE_2D,U,yt,Pt[0].width,Pt[0].height);for(let F=0,$=Pt.length;F<$;F++)ct=Pt[F],It?W&&n.texSubImage2D(e.TEXTURE_2D,F,0,0,ct.width,ct.height,G,ft,ct.data):n.texImage2D(e.TEXTURE_2D,F,yt,ct.width,ct.height,0,G,ft,ct.data);I.generateMipmaps=!1}else It?($t&&n.texStorage2D(e.TEXTURE_2D,U,yt,X.width,X.height),W&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,X.width,X.height,G,ft,X.data)):n.texImage2D(e.TEXTURE_2D,0,yt,X.width,X.height,0,G,ft,X.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){It&&$t&&n.texStorage3D(e.TEXTURE_2D_ARRAY,U,yt,Pt[0].width,Pt[0].height,X.depth);for(let F=0,$=Pt.length;F<$;F++)if(ct=Pt[F],I.format!==Si)if(G!==null)if(It){if(W)if(I.layerUpdates.size>0){let rt=Tu(ct.width,ct.height,I.format,I.type);for(let mt of I.layerUpdates){let pt=ct.data.subarray(mt*rt/ct.data.BYTES_PER_ELEMENT,(mt+1)*rt/ct.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,F,0,0,mt,ct.width,ct.height,1,G,pt)}I.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,F,0,0,0,ct.width,ct.height,X.depth,G,ct.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,F,yt,ct.width,ct.height,X.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?W&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,F,0,0,0,ct.width,ct.height,X.depth,G,ft,ct.data):n.texImage3D(e.TEXTURE_2D_ARRAY,F,yt,ct.width,ct.height,X.depth,0,G,ft,ct.data)}else{It&&$t&&n.texStorage2D(e.TEXTURE_2D,U,yt,Pt[0].width,Pt[0].height);for(let F=0,$=Pt.length;F<$;F++)ct=Pt[F],I.format!==Si?G!==null?It?W&&n.compressedTexSubImage2D(e.TEXTURE_2D,F,0,0,ct.width,ct.height,G,ct.data):n.compressedTexImage2D(e.TEXTURE_2D,F,yt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?W&&n.texSubImage2D(e.TEXTURE_2D,F,0,0,ct.width,ct.height,G,ft,ct.data):n.texImage2D(e.TEXTURE_2D,F,yt,ct.width,ct.height,0,G,ft,ct.data)}else if(I.isDataArrayTexture)if(It){if($t&&n.texStorage3D(e.TEXTURE_2D_ARRAY,U,yt,X.width,X.height,X.depth),W)if(I.layerUpdates.size>0){let F=Tu(X.width,X.height,I.format,I.type);for(let $ of I.layerUpdates){let rt=X.data.subarray($*F/X.data.BYTES_PER_ELEMENT,($+1)*F/X.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$,X.width,X.height,1,G,ft,rt)}I.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,G,ft,X.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,yt,X.width,X.height,X.depth,0,G,ft,X.data);else if(I.isData3DTexture)It?($t&&n.texStorage3D(e.TEXTURE_3D,U,yt,X.width,X.height,X.depth),W&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,G,ft,X.data)):n.texImage3D(e.TEXTURE_3D,0,yt,X.width,X.height,X.depth,0,G,ft,X.data);else if(I.isFramebufferTexture){if($t)if(It)n.texStorage2D(e.TEXTURE_2D,U,yt,X.width,X.height);else{let F=X.width,$=X.height;for(let rt=0;rt<U;rt++)n.texImage2D(e.TEXTURE_2D,rt,yt,F,$,0,G,ft,null),F>>=1,$>>=1}}else if(Pt.length>0){if(It&&$t){let F=Yt(Pt[0]);n.texStorage2D(e.TEXTURE_2D,U,yt,F.width,F.height)}for(let F=0,$=Pt.length;F<$;F++)ct=Pt[F],It?W&&n.texSubImage2D(e.TEXTURE_2D,F,0,0,G,ft,ct):n.texImage2D(e.TEXTURE_2D,F,yt,G,ft,ct);I.generateMipmaps=!1}else if(It){if($t){let F=Yt(X);n.texStorage2D(e.TEXTURE_2D,U,yt,F.width,F.height)}W&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,G,ft,X)}else n.texImage2D(e.TEXTURE_2D,0,yt,G,ft,X);g(I)&&d(bt),Jt.__version=_t.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function nt(B,I,ut){if(I.image.length!==6)return;let bt=me(B,I),Ct=I.source;n.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+ut);let _t=i.get(Ct);if(Ct.version!==_t.__version||bt===!0){n.activeTexture(e.TEXTURE0+ut);let Jt=Le.getPrimaries(Le.workingColorSpace),kt=I.colorSpace===Ts?null:Le.getPrimaries(I.colorSpace),Xt=I.colorSpace===Ts||Jt===kt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Me=I.isCompressedTexture||I.image[0].isCompressedTexture,X=I.image[0]&&I.image[0].isDataTexture,G=[];for(let $=0;$<6;$++)!Me&&!X?G[$]=v(I.image[$],!0,s.maxCubemapSize):G[$]=X?I.image[$].image:I.image[$],G[$]=Ee(I,G[$]);let ft=G[0],yt=r.convert(I.format,I.colorSpace),ct=r.convert(I.type),Pt=x(I.internalFormat,yt,ct,I.colorSpace),It=I.isVideoTexture!==!0,$t=_t.__version===void 0||bt===!0,W=Ct.dataReady,U=A(I,ft);le(e.TEXTURE_CUBE_MAP,I);let F;if(Me){It&&$t&&n.texStorage2D(e.TEXTURE_CUBE_MAP,U,Pt,ft.width,ft.height);for(let $=0;$<6;$++){F=G[$].mipmaps;for(let rt=0;rt<F.length;rt++){let mt=F[rt];I.format!==Si?yt!==null?It?W&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,0,0,mt.width,mt.height,yt,mt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,Pt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?W&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,0,0,mt.width,mt.height,yt,ct,mt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,Pt,mt.width,mt.height,0,yt,ct,mt.data)}}}else{if(F=I.mipmaps,It&&$t){F.length>0&&U++;let $=Yt(G[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,U,Pt,$.width,$.height)}for(let $=0;$<6;$++)if(X){It?W&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,G[$].width,G[$].height,yt,ct,G[$].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Pt,G[$].width,G[$].height,0,yt,ct,G[$].data);for(let rt=0;rt<F.length;rt++){let pt=F[rt].image[$].image;It?W&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,0,0,pt.width,pt.height,yt,ct,pt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,Pt,pt.width,pt.height,0,yt,ct,pt.data)}}else{It?W&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,yt,ct,G[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Pt,yt,ct,G[$]);for(let rt=0;rt<F.length;rt++){let mt=F[rt];It?W&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,0,0,yt,ct,mt.image[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,Pt,yt,ct,mt.image[$])}}}g(I)&&d(e.TEXTURE_CUBE_MAP),_t.__version=Ct.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function lt(B,I,ut,bt,Ct,_t){let Jt=r.convert(ut.format,ut.colorSpace),kt=r.convert(ut.type),Xt=x(ut.internalFormat,Jt,kt,ut.colorSpace),Me=i.get(I),X=i.get(ut);if(X.__renderTarget=I,!Me.__hasExternalTextures){let G=Math.max(1,I.width>>_t),ft=Math.max(1,I.height>>_t);Ct===e.TEXTURE_3D||Ct===e.TEXTURE_2D_ARRAY?n.texImage3D(Ct,_t,Xt,G,ft,I.depth,0,Jt,kt,null):n.texImage2D(Ct,_t,Xt,G,ft,0,Jt,kt,null)}n.bindFramebuffer(e.FRAMEBUFFER,B),ge(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,bt,Ct,X.__webglTexture,0,pe(I)):(Ct===e.TEXTURE_2D||Ct>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,bt,Ct,X.__webglTexture,_t),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ot(B,I,ut){if(e.bindRenderbuffer(e.RENDERBUFFER,B),I.depthBuffer){let bt=I.depthTexture,Ct=bt&&bt.isDepthTexture?bt.type:null,_t=_(I.stencilBuffer,Ct),Jt=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,kt=pe(I);ge(I)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,kt,_t,I.width,I.height):ut?e.renderbufferStorageMultisample(e.RENDERBUFFER,kt,_t,I.width,I.height):e.renderbufferStorage(e.RENDERBUFFER,_t,I.width,I.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Jt,e.RENDERBUFFER,B)}else{let bt=I.textures;for(let Ct=0;Ct<bt.length;Ct++){let _t=bt[Ct],Jt=r.convert(_t.format,_t.colorSpace),kt=r.convert(_t.type),Xt=x(_t.internalFormat,Jt,kt,_t.colorSpace),Me=pe(I);ut&&ge(I)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me,Xt,I.width,I.height):ge(I)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me,Xt,I.width,I.height):e.renderbufferStorage(e.RENDERBUFFER,Xt,I.width,I.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function St(B,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,B),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let bt=i.get(I.depthTexture);bt.__renderTarget=I,(!bt.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),H(I.depthTexture,0);let Ct=bt.__webglTexture,_t=pe(I);if(I.depthTexture.format===Nr)ge(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Ct,0,_t):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Ct,0);else if(I.depthTexture.format===Vr)ge(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Ct,0,_t):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Ct,0);else throw new Error("Unknown depthTexture format")}function Rt(B){let I=i.get(B),ut=B.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==B.depthTexture){let bt=B.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),bt){let Ct=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,bt.removeEventListener("dispose",Ct)};bt.addEventListener("dispose",Ct),I.__depthDisposeCallback=Ct}I.__boundDepthTexture=bt}if(B.depthTexture&&!I.__autoAllocateDepthBuffer){if(ut)throw new Error("target.depthTexture not supported in Cube render targets");St(I.__webglFramebuffer,B)}else if(ut){I.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(n.bindFramebuffer(e.FRAMEBUFFER,I.__webglFramebuffer[bt]),I.__webglDepthbuffer[bt]===void 0)I.__webglDepthbuffer[bt]=e.createRenderbuffer(),ot(I.__webglDepthbuffer[bt],B,!1);else{let Ct=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_t=I.__webglDepthbuffer[bt];e.bindRenderbuffer(e.RENDERBUFFER,_t),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ct,e.RENDERBUFFER,_t)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=e.createRenderbuffer(),ot(I.__webglDepthbuffer,B,!1);else{let bt=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ct=I.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Ct),e.framebufferRenderbuffer(e.FRAMEBUFFER,bt,e.RENDERBUFFER,Ct)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Vt(B,I,ut){let bt=i.get(B);I!==void 0&&lt(bt.__webglFramebuffer,B,B.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),ut!==void 0&&Rt(B)}function Zt(B){let I=B.texture,ut=i.get(B),bt=i.get(I);B.addEventListener("dispose",L);let Ct=B.textures,_t=B.isWebGLCubeRenderTarget===!0,Jt=Ct.length>1;if(Jt||(bt.__webglTexture===void 0&&(bt.__webglTexture=e.createTexture()),bt.__version=I.version,a.memory.textures++),_t){ut.__webglFramebuffer=[];for(let kt=0;kt<6;kt++)if(I.mipmaps&&I.mipmaps.length>0){ut.__webglFramebuffer[kt]=[];for(let Xt=0;Xt<I.mipmaps.length;Xt++)ut.__webglFramebuffer[kt][Xt]=e.createFramebuffer()}else ut.__webglFramebuffer[kt]=e.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){ut.__webglFramebuffer=[];for(let kt=0;kt<I.mipmaps.length;kt++)ut.__webglFramebuffer[kt]=e.createFramebuffer()}else ut.__webglFramebuffer=e.createFramebuffer();if(Jt)for(let kt=0,Xt=Ct.length;kt<Xt;kt++){let Me=i.get(Ct[kt]);Me.__webglTexture===void 0&&(Me.__webglTexture=e.createTexture(),a.memory.textures++)}if(B.samples>0&&ge(B)===!1){ut.__webglMultisampledFramebuffer=e.createFramebuffer(),ut.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let kt=0;kt<Ct.length;kt++){let Xt=Ct[kt];ut.__webglColorRenderbuffer[kt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,ut.__webglColorRenderbuffer[kt]);let Me=r.convert(Xt.format,Xt.colorSpace),X=r.convert(Xt.type),G=x(Xt.internalFormat,Me,X,Xt.colorSpace,B.isXRRenderTarget===!0),ft=pe(B);e.renderbufferStorageMultisample(e.RENDERBUFFER,ft,G,B.width,B.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+kt,e.RENDERBUFFER,ut.__webglColorRenderbuffer[kt])}e.bindRenderbuffer(e.RENDERBUFFER,null),B.depthBuffer&&(ut.__webglDepthRenderbuffer=e.createRenderbuffer(),ot(ut.__webglDepthRenderbuffer,B,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(_t){n.bindTexture(e.TEXTURE_CUBE_MAP,bt.__webglTexture),le(e.TEXTURE_CUBE_MAP,I);for(let kt=0;kt<6;kt++)if(I.mipmaps&&I.mipmaps.length>0)for(let Xt=0;Xt<I.mipmaps.length;Xt++)lt(ut.__webglFramebuffer[kt][Xt],B,I,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Xt);else lt(ut.__webglFramebuffer[kt],B,I,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0);g(I)&&d(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Jt){for(let kt=0,Xt=Ct.length;kt<Xt;kt++){let Me=Ct[kt],X=i.get(Me);n.bindTexture(e.TEXTURE_2D,X.__webglTexture),le(e.TEXTURE_2D,Me),lt(ut.__webglFramebuffer,B,Me,e.COLOR_ATTACHMENT0+kt,e.TEXTURE_2D,0),g(Me)&&d(e.TEXTURE_2D)}n.unbindTexture()}else{let kt=e.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(kt=B.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(kt,bt.__webglTexture),le(kt,I),I.mipmaps&&I.mipmaps.length>0)for(let Xt=0;Xt<I.mipmaps.length;Xt++)lt(ut.__webglFramebuffer[Xt],B,I,e.COLOR_ATTACHMENT0,kt,Xt);else lt(ut.__webglFramebuffer,B,I,e.COLOR_ATTACHMENT0,kt,0);g(I)&&d(kt),n.unbindTexture()}B.depthBuffer&&Rt(B)}function se(B){let I=B.textures;for(let ut=0,bt=I.length;ut<bt;ut++){let Ct=I[ut];if(g(Ct)){let _t=y(B),Jt=i.get(Ct).__webglTexture;n.bindTexture(_t,Jt),d(_t),n.unbindTexture()}}}let ue=[],et=[];function He(B){if(B.samples>0){if(ge(B)===!1){let I=B.textures,ut=B.width,bt=B.height,Ct=e.COLOR_BUFFER_BIT,_t=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Jt=i.get(B),kt=I.length>1;if(kt)for(let Xt=0;Xt<I.length;Xt++)n.bindFramebuffer(e.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Xt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Jt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Xt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Xt=0;Xt<I.length;Xt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Ct|=e.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Ct|=e.STENCIL_BUFFER_BIT)),kt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Jt.__webglColorRenderbuffer[Xt]);let Me=i.get(I[Xt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Me,0)}e.blitFramebuffer(0,0,ut,bt,0,0,ut,bt,Ct,e.NEAREST),l===!0&&(ue.length=0,et.length=0,ue.push(e.COLOR_ATTACHMENT0+Xt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(ue.push(_t),et.push(_t),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,et)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),kt)for(let Xt=0;Xt<I.length;Xt++){n.bindFramebuffer(e.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Xt,e.RENDERBUFFER,Jt.__webglColorRenderbuffer[Xt]);let Me=i.get(I[Xt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Jt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Xt,e.TEXTURE_2D,Me,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let I=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[I])}}}function pe(B){return Math.min(s.maxSamples,B.samples)}function ge(B){let I=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ie(B){let I=a.render.frame;h.get(B)!==I&&(h.set(B,I),B.update())}function Ee(B,I){let ut=B.colorSpace,bt=B.format,Ct=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ut!==$r&&ut!==Ts&&(Le.getTransfer(ut)===Ge?(bt!==Si||Ct!==as)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ut)),I}function Yt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=w,this.resetTextureUnits=j,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=it,this.setTextureCube=at,this.rebindTextures=Vt,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=ge}function U2(e,t){function n(i,s=Ts){let r,a=Le.getTransfer(s);if(i===as)return e.UNSIGNED_BYTE;if(i===zf)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ff)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Fu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ku)return e.BYTE;if(i===zu)return e.SHORT;if(i===Eo)return e.UNSIGNED_SHORT;if(i===kf)return e.INT;if(i===rr)return e.UNSIGNED_INT;if(i===is)return e.FLOAT;if(i===zo)return e.HALF_FLOAT;if(i===Ou)return e.ALPHA;if(i===Bu)return e.RGB;if(i===Si)return e.RGBA;if(i===Vu)return e.LUMINANCE;if(i===Hu)return e.LUMINANCE_ALPHA;if(i===Nr)return e.DEPTH_COMPONENT;if(i===Vr)return e.DEPTH_STENCIL;if(i===Gu)return e.RED;if(i===Of)return e.RED_INTEGER;if(i===Wu)return e.RG;if(i===Bf)return e.RG_INTEGER;if(i===Vf)return e.RGBA_INTEGER;if(i===La||i===Da||i===Na||i===Ua)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wc||i===Sc||i===Tc||i===Ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Cc||i===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ac||i===Cc)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===kc||i===zc||i===Fc||i===Oc||i===Bc||i===Vc||i===Hc||i===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ic)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ka||i===Wc||i===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ka)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xu||i===qc||i===jc||i===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ka)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var hf=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},rs=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},k2={type:"move"},wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=n.getJointPose(v,i),d=this._getHandJoint(c,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(k2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new rs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},z2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F2=`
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

}`,uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){let s=new ii,r=t.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new di({vertexShader:z2,fragmentShader:F2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Be(new Ls(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},df=class extends Rs{constructor(t,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,v=new uf,g=n.getContextAttributes(),d=null,y=null,x=[],_=[],A=new re,R=null,L=new ei;L.viewport=new nn;let O=new ei;O.viewport=new nn;let S=[L,O],M=new hf,C=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(vt){let nt=x[vt];return nt===void 0&&(nt=new wo,x[vt]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(vt){let nt=x[vt];return nt===void 0&&(nt=new wo,x[vt]=nt),nt.getGripSpace()},this.getHand=function(vt){let nt=x[vt];return nt===void 0&&(nt=new wo,x[vt]=nt),nt.getHandSpace()};function w(vt){let nt=_.indexOf(vt.inputSource);if(nt===-1)return;let lt=x[nt];lt!==void 0&&(lt.update(vt.inputSource,vt.frame,c||a),lt.dispatchEvent({type:vt.type,data:vt.inputSource}))}function P(){s.removeEventListener("select",w),s.removeEventListener("selectstart",w),s.removeEventListener("selectend",w),s.removeEventListener("squeeze",w),s.removeEventListener("squeezestart",w),s.removeEventListener("squeezeend",w),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",H);for(let vt=0;vt<x.length;vt++){let nt=_[vt];nt!==null&&(_[vt]=null,x[vt].disconnect(nt))}C=null,j=null,v.reset(),t.setRenderTarget(d),p=null,u=null,f=null,s=null,y=null,me.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(vt){r=vt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(vt){o=vt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(vt){c=vt},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(vt){if(s=vt,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",w),s.addEventListener("selectstart",w),s.addEventListener("selectend",w),s.addEventListener("squeeze",w),s.addEventListener("squeezestart",w),s.addEventListener("squeezeend",w),s.addEventListener("end",P),s.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await n.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ls(p.framebufferWidth,p.framebufferHeight,{format:Si,type:as,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,lt=null,ot=null;g.depth&&(ot=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,nt=g.stencil?Vr:Nr,lt=g.stencil?Br:rr);let St={colorFormat:n.RGBA8,depthFormat:ot,scaleFactor:r};f=new XRWebGLBinding(s,n),u=f.createProjectionLayer(St),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ls(u.textureWidth,u.textureHeight,{format:Si,type:as,depthTexture:new ja(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(vt){for(let nt=0;nt<vt.removed.length;nt++){let lt=vt.removed[nt],ot=_.indexOf(lt);ot>=0&&(_[ot]=null,x[ot].disconnect(lt))}for(let nt=0;nt<vt.added.length;nt++){let lt=vt.added[nt],ot=_.indexOf(lt);if(ot===-1){for(let Rt=0;Rt<x.length;Rt++)if(Rt>=_.length){_.push(lt),ot=Rt;break}else if(_[Rt]===null){_[Rt]=lt,ot=Rt;break}if(ot===-1)break}let St=x[ot];St&&St.connect(lt)}}let V=new Q,it=new Q;function at(vt,nt,lt){V.setFromMatrixPosition(nt.matrixWorld),it.setFromMatrixPosition(lt.matrixWorld);let ot=V.distanceTo(it),St=nt.projectionMatrix.elements,Rt=lt.projectionMatrix.elements,Vt=St[14]/(St[10]-1),Zt=St[14]/(St[10]+1),se=(St[9]+1)/St[5],ue=(St[9]-1)/St[5],et=(St[8]-1)/St[0],He=(Rt[8]+1)/Rt[0],pe=Vt*et,ge=Vt*He,ie=ot/(-et+He),Ee=ie*-et;if(nt.matrixWorld.decompose(vt.position,vt.quaternion,vt.scale),vt.translateX(Ee),vt.translateZ(ie),vt.matrixWorld.compose(vt.position,vt.quaternion,vt.scale),vt.matrixWorldInverse.copy(vt.matrixWorld).invert(),St[10]===-1)vt.projectionMatrix.copy(nt.projectionMatrix),vt.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Yt=Vt+ie,B=Zt+ie,I=pe-Ee,ut=ge+(ot-Ee),bt=se*Zt/B*Yt,Ct=ue*Zt/B*Yt;vt.projectionMatrix.makePerspective(I,ut,bt,Ct,Yt,B),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert()}}function Tt(vt,nt){nt===null?vt.matrixWorld.copy(vt.matrix):vt.matrixWorld.multiplyMatrices(nt.matrixWorld,vt.matrix),vt.matrixWorldInverse.copy(vt.matrixWorld).invert()}this.updateCamera=function(vt){if(s===null)return;let nt=vt.near,lt=vt.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(lt=v.depthFar)),M.near=O.near=L.near=nt,M.far=O.far=L.far=lt,(C!==M.near||j!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,j=M.far),L.layers.mask=vt.layers.mask|2,O.layers.mask=vt.layers.mask|4,M.layers.mask=L.layers.mask|O.layers.mask;let ot=vt.parent,St=M.cameras;Tt(M,ot);for(let Rt=0;Rt<St.length;Rt++)Tt(St[Rt],ot);St.length===2?at(M,L,O):M.projectionMatrix.copy(L.projectionMatrix),Nt(vt,M,ot)};function Nt(vt,nt,lt){lt===null?vt.matrix.copy(nt.matrixWorld):(vt.matrix.copy(lt.matrixWorld),vt.matrix.invert(),vt.matrix.multiply(nt.matrixWorld)),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.updateMatrixWorld(!0),vt.projectionMatrix.copy(nt.projectionMatrix),vt.projectionMatrixInverse.copy(nt.projectionMatrixInverse),vt.isPerspectiveCamera&&(vt.fov=Jc*2*Math.atan(1/vt.projectionMatrix.elements[5]),vt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(vt){l=vt,u!==null&&(u.fixedFoveation=vt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=vt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Ht=null;function le(vt,nt){if(h=nt.getViewerPose(c||a),m=nt,h!==null){let lt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let ot=!1;lt.length!==M.cameras.length&&(M.cameras.length=0,ot=!0);for(let Rt=0;Rt<lt.length;Rt++){let Vt=lt[Rt],Zt=null;if(p!==null)Zt=p.getViewport(Vt);else{let ue=f.getViewSubImage(u,Vt);Zt=ue.viewport,Rt===0&&(t.setRenderTargetTextures(y,ue.colorTexture,u.ignoreDepthValues?void 0:ue.depthStencilTexture),t.setRenderTarget(y))}let se=S[Rt];se===void 0&&(se=new ei,se.layers.enable(Rt),se.viewport=new nn,S[Rt]=se),se.matrix.fromArray(Vt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Vt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Rt===0&&(M.matrix.copy(se.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ot===!0&&M.cameras.push(se)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){let Rt=f.getDepthInformation(lt[0]);Rt&&Rt.isValid&&Rt.texture&&v.init(t,Rt,s.renderState)}}for(let lt=0;lt<x.length;lt++){let ot=_[lt],St=x[lt];ot!==null&&St!==void 0&&St.update(ot,nt,c||a)}Ht&&Ht(vt,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),m=null}let me=new $u;me.setAnimationLoop(le),this.setAnimationLoop=function(vt){Ht=vt},this.dispose=function(){}}},Ks=new Oi,O2=new We;function B2(e,t){function n(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Ju(e)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,y,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,_)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),v(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,y,x):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,n(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Xn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,n(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Xn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,n(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,n(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let y=t.get(d),x=y.envMap,_=y.envMapRotation;x&&(g.envMap.value=x,Ks.copy(_),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),g.envMapRotation.value.setFromMatrix4(O2.makeRotationFromEuler(Ks)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,y,x){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*y,g.scale.value=x*.5,d.map&&(g.map.value=d.map,n(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,y){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){let y=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function V2(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){let _=x.program;i.uniformBlockBinding(y,_)}function c(y,x){let _=s[y.id];_===void 0&&(m(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",g));let A=x.program;i.updateUBOMapping(y,A);let R=t.render.frame;r[y.id]!==R&&(u(y),r[y.id]=R)}function h(y){let x=f();y.__bindingPointIndex=x;let _=e.createBuffer(),A=y.__size,R=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,A,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,_),_}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let x=s[y.id],_=y.uniforms,A=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let R=0,L=_.length;R<L;R++){let O=Array.isArray(_[R])?_[R]:[_[R]];for(let S=0,M=O.length;S<M;S++){let C=O[S];if(p(C,R,S,A)===!0){let j=C.__offset,w=Array.isArray(C.value)?C.value:[C.value],P=0;for(let H=0;H<w.length;H++){let V=w[H],it=v(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,j+P,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,P),P+=it.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,j,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(y,x,_,A){let R=y.value,L=x+"_"+_;if(A[L]===void 0)return typeof R=="number"||typeof R=="boolean"?A[L]=R:A[L]=R.clone(),!0;{let O=A[L];if(typeof R=="number"||typeof R=="boolean"){if(O!==R)return A[L]=R,!0}else if(O.equals(R)===!1)return O.copy(R),!0}return!1}function m(y){let x=y.uniforms,_=0,A=16;for(let L=0,O=x.length;L<O;L++){let S=Array.isArray(x[L])?x[L]:[x[L]];for(let M=0,C=S.length;M<C;M++){let j=S[M],w=Array.isArray(j.value)?j.value:[j.value];for(let P=0,H=w.length;P<H;P++){let V=w[P],it=v(V),at=_%A,Tt=at%it.boundary,Nt=at+Tt;_+=Tt,Nt!==0&&A-Nt<it.storage&&(_+=A-Nt),j.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=_,_+=it.storage}}}let R=_%A;return R>0&&(_+=A-R),y.__size=_,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){let x=y.target;x.removeEventListener("dispose",g);let _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let y in s)e.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Io=class{constructor(t={}){let{canvas:n=Xp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,d=null,y=[],x=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=As,this.toneMappingExposure=1;let _=this,A=!1,R=0,L=0,O=null,S=-1,M=null,C=new nn,j=new nn,w=null,P=new Ce(0),H=0,V=n.width,it=n.height,at=1,Tt=null,Nt=null,Ht=new nn(0,0,V,it),le=new nn(0,0,V,it),me=!1,vt=new Ro,nt=!1,lt=!1,ot=new We,St=new We,Rt=new Q,Vt=new nn,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ue(){return O===null?at:1}let et=i;function He(b,N){return n.getContext(b,N)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r170"),n.addEventListener("webglcontextlost",$,!1),n.addEventListener("webglcontextrestored",rt,!1),n.addEventListener("webglcontextcreationerror",mt,!1),et===null){let N="webgl2";if(et=He(N,b),et===null)throw He(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let pe,ge,ie,Ee,Yt,B,I,ut,bt,Ct,_t,Jt,kt,Xt,Me,X,G,ft,yt,ct,Pt,It,$t,W;function U(){pe=new ig(et),pe.init(),It=new U2(et,pe),ge=new $m(et,pe,t,It),ie=new L2(et,pe),ge.reverseDepthBuffer&&u&&ie.buffers.depth.setReversed(!0),Ee=new og(et),Yt=new _2,B=new N2(et,pe,ie,Yt,ge,It,Ee),I=new Qm(_),ut=new ng(_),bt=new d0(et),$t=new Zm(et,bt),Ct=new sg(et,bt,Ee,$t),_t=new lg(et,Ct,bt,Ee),yt=new ag(et,ge,B),X=new Km(Yt),Jt=new y2(_,I,ut,pe,ge,$t,X),kt=new B2(_,Yt),Xt=new M2,Me=new A2(pe),ft=new Ym(_,I,ut,ie,_t,p,l),G=new I2(_,_t,ge),W=new V2(et,Ee,ge,ie),ct=new Jm(et,pe,Ee),Pt=new rg(et,pe,Ee),Ee.programs=Jt.programs,_.capabilities=ge,_.extensions=pe,_.properties=Yt,_.renderLists=Xt,_.shadowMap=G,_.state=ie,_.info=Ee}U();let F=new df(_,et);this.xr=F,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let b=pe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=pe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(b){b!==void 0&&(at=b,this.setSize(V,it,!1))},this.getSize=function(b){return b.set(V,it)},this.setSize=function(b,N,Y=!0){if(F.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,it=N,n.width=Math.floor(b*at),n.height=Math.floor(N*at),Y===!0&&(n.style.width=b+"px",n.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(V*at,it*at).floor()},this.setDrawingBufferSize=function(b,N,Y){V=b,it=N,at=Y,n.width=Math.floor(b*Y),n.height=Math.floor(N*Y),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(Ht)},this.setViewport=function(b,N,Y,Z){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,N,Y,Z),ie.viewport(C.copy(Ht).multiplyScalar(at).round())},this.getScissor=function(b){return b.copy(le)},this.setScissor=function(b,N,Y,Z){b.isVector4?le.set(b.x,b.y,b.z,b.w):le.set(b,N,Y,Z),ie.scissor(j.copy(le).multiplyScalar(at).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(b){ie.setScissorTest(me=b)},this.setOpaqueSort=function(b){Tt=b},this.setTransparentSort=function(b){Nt=b},this.getClearColor=function(b){return b.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(b=!0,N=!0,Y=!0){let Z=0;if(b){let K=!1;if(O!==null){let q=O.texture.format;K=q===Vf||q===Bf||q===Of}if(K){let q=O.texture.type,ht=q===as||q===rr||q===Eo||q===Br||q===zf||q===Ff,At=ft.getClearColor(),Mt=ft.getClearAlpha(),Et=At.r,Gt=At.g,Dt=At.b;ht?(m[0]=Et,m[1]=Gt,m[2]=Dt,m[3]=Mt,et.clearBufferuiv(et.COLOR,0,m)):(v[0]=Et,v[1]=Gt,v[2]=Dt,v[3]=Mt,et.clearBufferiv(et.COLOR,0,v))}else Z|=et.COLOR_BUFFER_BIT}N&&(Z|=et.DEPTH_BUFFER_BIT),Y&&(Z|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",$,!1),n.removeEventListener("webglcontextrestored",rt,!1),n.removeEventListener("webglcontextcreationerror",mt,!1),Xt.dispose(),Me.dispose(),Yt.dispose(),I.dispose(),ut.dispose(),_t.dispose(),$t.dispose(),W.dispose(),Jt.dispose(),F.dispose(),F.removeEventListener("sessionstart",Fn),F.removeEventListener("sessionend",ci),Pn.stop()};function $(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function rt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let b=Ee.autoReset,N=G.enabled,Y=G.autoUpdate,Z=G.needsUpdate,K=G.type;U(),Ee.autoReset=b,G.enabled=N,G.autoUpdate=Y,G.needsUpdate=Z,G.type=K}function mt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function pt(b){let N=b.target;N.removeEventListener("dispose",pt),Qt(N)}function Qt(b){Ue(b),Yt.remove(b)}function Ue(b){let N=Yt.get(b).programs;N!==void 0&&(N.forEach(function(Y){Jt.releaseProgram(Y)}),b.isShaderMaterial&&Jt.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,Y,Z,K,q){N===null&&(N=Zt);let ht=K.isMesh&&K.matrixWorld.determinant()<0,At=J(b,N,Y,Z,K);ie.setMaterial(Z,ht);let Mt=Y.index,Et=1;if(Z.wireframe===!0){if(Mt=Ct.getWireframeAttribute(Y),Mt===void 0)return;Et=2}let Gt=Y.drawRange,Dt=Y.attributes.position,te=Gt.start*Et,de=(Gt.start+Gt.count)*Et;q!==null&&(te=Math.max(te,q.start*Et),de=Math.min(de,(q.start+q.count)*Et)),Mt!==null?(te=Math.max(te,0),de=Math.min(de,Mt.count)):Dt!=null&&(te=Math.max(te,0),de=Math.min(de,Dt.count));let Ae=de-te;if(Ae<0||Ae===1/0)return;$t.setup(K,Z,At,Y,Mt);let fn,qt=ct;if(Mt!==null&&(fn=bt.get(Mt),qt=Pt,qt.setIndex(fn)),K.isMesh)Z.wireframe===!0?(ie.setLineWidth(Z.wireframeLinewidth*ue()),qt.setMode(et.LINES)):qt.setMode(et.TRIANGLES);else if(K.isLine){let Ut=Z.linewidth;Ut===void 0&&(Ut=1),ie.setLineWidth(Ut*ue()),K.isLineSegments?qt.setMode(et.LINES):K.isLineLoop?qt.setMode(et.LINE_LOOP):qt.setMode(et.LINE_STRIP)}else K.isPoints?qt.setMode(et.POINTS):K.isSprite&&qt.setMode(et.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)qt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))qt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ut=K._multiDrawStarts,en=K._multiDrawCounts,Te=K._multiDrawCount,Kn=Mt?bt.get(Mt).bytesPerElement:1,Yi=Yt.get(Z).currentProgram.getUniforms();for(let En=0;En<Te;En++)Yi.setValue(et,"_gl_DrawID",En),qt.render(Ut[En]/Kn,en[En])}else if(K.isInstancedMesh)qt.renderInstances(te,Ae,K.count);else if(Y.isInstancedBufferGeometry){let Ut=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,en=Math.min(Y.instanceCount,Ut);qt.renderInstances(te,Ae,en)}else qt.render(te,Ae)};function be(b,N,Y){b.transparent===!0&&b.side===ni&&b.forceSinglePass===!1?(b.side=Xn,b.needsUpdate=!0,z(b,N,Y),b.side=Cs,b.needsUpdate=!0,z(b,N,Y),b.side=ni):z(b,N,Y)}this.compile=function(b,N,Y=null){Y===null&&(Y=b),d=Me.get(Y),d.init(N),x.push(d),Y.traverseVisible(function(K){K.isLight&&K.layers.test(N.layers)&&(d.pushLight(K),K.castShadow&&d.pushShadow(K))}),b!==Y&&b.traverseVisible(function(K){K.isLight&&K.layers.test(N.layers)&&(d.pushLight(K),K.castShadow&&d.pushShadow(K))}),d.setupLights();let Z=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let q=K.material;if(q)if(Array.isArray(q))for(let ht=0;ht<q.length;ht++){let At=q[ht];be(At,Y,K),Z.add(At)}else be(q,Y,K),Z.add(q)}),x.pop(),d=null,Z},this.compileAsync=function(b,N,Y=null){let Z=this.compile(b,N,Y);return new Promise(K=>{function q(){if(Z.forEach(function(ht){Yt.get(ht).currentProgram.isReady()&&Z.delete(ht)}),Z.size===0){K(b);return}setTimeout(q,10)}pe.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let Pe=null;function tn(b){Pe&&Pe(b)}function Fn(){Pn.stop()}function ci(){Pn.start()}let Pn=new $u;Pn.setAnimationLoop(tn),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(b){Pe=b,F.setAnimationLoop(b),b===null?Pn.stop():Pn.start()},F.addEventListener("sessionstart",Fn),F.addEventListener("sessionend",ci),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(F.cameraAutoUpdate===!0&&F.updateCamera(N),N=F.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,N,O),d=Me.get(b,x.length),d.init(N),x.push(d),St.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),vt.setFromProjectionMatrix(St),lt=this.localClippingEnabled,nt=X.init(this.clippingPlanes,lt),g=Xt.get(b,y.length),g.init(),y.push(g),F.enabled===!0&&F.isPresenting===!0){let q=_.xr.getDepthSensingMesh();q!==null&&Di(q,N,-1/0,_.sortObjects)}Di(b,N,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Tt,Nt),se=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,se&&ft.addToRenderList(g,b),this.info.render.frame++,nt===!0&&X.beginShadows();let Y=d.state.shadowsArray;G.render(Y,b,N),nt===!0&&X.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,K=g.transmissive;if(d.setupLights(),N.isArrayCamera){let q=N.cameras;if(K.length>0)for(let ht=0,At=q.length;ht<At;ht++){let Mt=q[ht];Gn(Z,K,b,Mt)}se&&ft.render(b);for(let ht=0,At=q.length;ht<At;ht++){let Mt=q[ht];Ni(g,b,Mt,Mt.viewport)}}else K.length>0&&Gn(Z,K,b,N),se&&ft.render(b),Ni(g,b,N);O!==null&&(B.updateMultisampleRenderTarget(O),B.updateRenderTargetMipmap(O)),b.isScene===!0&&b.onAfterRender(_,b,N),$t.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(d=x[x.length-1],nt===!0&&X.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Di(b,N,Y,Z){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||vt.intersectsSprite(b)){Z&&Vt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(St);let ht=_t.update(b),At=b.material;At.visible&&g.push(b,ht,At,Y,Vt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||vt.intersectsObject(b))){let ht=_t.update(b),At=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Vt.copy(b.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Vt.copy(ht.boundingSphere.center)),Vt.applyMatrix4(b.matrixWorld).applyMatrix4(St)),Array.isArray(At)){let Mt=ht.groups;for(let Et=0,Gt=Mt.length;Et<Gt;Et++){let Dt=Mt[Et],te=At[Dt.materialIndex];te&&te.visible&&g.push(b,ht,te,Y,Vt.z,Dt)}}else At.visible&&g.push(b,ht,At,Y,Vt.z,null)}}let q=b.children;for(let ht=0,At=q.length;ht<At;ht++)Di(q[ht],N,Y,Z)}function Ni(b,N,Y,Z){let K=b.opaque,q=b.transmissive,ht=b.transparent;d.setupLightsView(Y),nt===!0&&X.setGlobalState(_.clippingPlanes,Y),Z&&ie.viewport(C.copy(Z)),K.length>0&&T(K,N,Y),q.length>0&&T(q,N,Y),ht.length>0&&T(ht,N,Y),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Gn(b,N,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new ls(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?zo:as,minFilter:sr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));let q=d.state.transmissionRenderTarget[Z.id],ht=Z.viewport||C;q.setSize(ht.z,ht.w);let At=_.getRenderTarget();_.setRenderTarget(q),_.getClearColor(P),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),se&&ft.render(Y);let Mt=_.toneMapping;_.toneMapping=As;let Et=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),nt===!0&&X.setGlobalState(_.clippingPlanes,Z),T(b,Y,Z),B.updateMultisampleRenderTarget(q),B.updateRenderTargetMipmap(q),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Dt=0,te=N.length;Dt<te;Dt++){let de=N[Dt],Ae=de.object,fn=de.geometry,qt=de.material,Ut=de.group;if(qt.side===ni&&Ae.layers.test(Z.layers)){let en=qt.side;qt.side=Xn,qt.needsUpdate=!0,D(Ae,Y,Z,fn,qt,Ut),qt.side=en,qt.needsUpdate=!0,Gt=!0}}Gt===!0&&(B.updateMultisampleRenderTarget(q),B.updateRenderTargetMipmap(q))}_.setRenderTarget(At),_.setClearColor(P,H),Et!==void 0&&(Z.viewport=Et),_.toneMapping=Mt}function T(b,N,Y){let Z=N.isScene===!0?N.overrideMaterial:null;for(let K=0,q=b.length;K<q;K++){let ht=b[K],At=ht.object,Mt=ht.geometry,Et=Z===null?ht.material:Z,Gt=ht.group;At.layers.test(Y.layers)&&D(At,N,Y,Mt,Et,Gt)}}function D(b,N,Y,Z,K,q){b.onBeforeRender(_,N,Y,Z,K,q),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(_,N,Y,Z,b,q),K.transparent===!0&&K.side===ni&&K.forceSinglePass===!1?(K.side=Xn,K.needsUpdate=!0,_.renderBufferDirect(Y,N,Z,K,b,q),K.side=Cs,K.needsUpdate=!0,_.renderBufferDirect(Y,N,Z,K,b,q),K.side=ni):_.renderBufferDirect(Y,N,Z,K,b,q),b.onAfterRender(_,N,Y,Z,K,q)}function z(b,N,Y){N.isScene!==!0&&(N=Zt);let Z=Yt.get(b),K=d.state.lights,q=d.state.shadowsArray,ht=K.state.version,At=Jt.getParameters(b,K.state,q,N,Y),Mt=Jt.getProgramCacheKey(At),Et=Z.programs;Z.environment=b.isMeshStandardMaterial?N.environment:null,Z.fog=N.fog,Z.envMap=(b.isMeshStandardMaterial?ut:I).get(b.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Et===void 0&&(b.addEventListener("dispose",pt),Et=new Map,Z.programs=Et);let Gt=Et.get(Mt);if(Gt!==void 0){if(Z.currentProgram===Gt&&Z.lightsStateVersion===ht)return E(b,At),Gt}else At.uniforms=Jt.getUniforms(b),b.onBeforeCompile(At,_),Gt=Jt.acquireProgram(At,Mt),Et.set(Mt,Gt),Z.uniforms=At.uniforms;let Dt=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Dt.clippingPlanes=X.uniform),E(b,At),Z.needsLights=dt(b),Z.lightsStateVersion=ht,Z.needsLights&&(Dt.ambientLightColor.value=K.state.ambient,Dt.lightProbe.value=K.state.probe,Dt.directionalLights.value=K.state.directional,Dt.directionalLightShadows.value=K.state.directionalShadow,Dt.spotLights.value=K.state.spot,Dt.spotLightShadows.value=K.state.spotShadow,Dt.rectAreaLights.value=K.state.rectArea,Dt.ltc_1.value=K.state.rectAreaLTC1,Dt.ltc_2.value=K.state.rectAreaLTC2,Dt.pointLights.value=K.state.point,Dt.pointLightShadows.value=K.state.pointShadow,Dt.hemisphereLights.value=K.state.hemi,Dt.directionalShadowMap.value=K.state.directionalShadowMap,Dt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Dt.spotShadowMap.value=K.state.spotShadowMap,Dt.spotLightMatrix.value=K.state.spotLightMatrix,Dt.spotLightMap.value=K.state.spotLightMap,Dt.pointShadowMap.value=K.state.pointShadowMap,Dt.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.currentProgram=Gt,Z.uniformsList=null,Gt}function k(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=kr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function E(b,N){let Y=Yt.get(b);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function J(b,N,Y,Z,K){N.isScene!==!0&&(N=Zt),B.resetTextureUnits();let q=N.fog,ht=Z.isMeshStandardMaterial?N.environment:null,At=O===null?_.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:$r,Mt=(Z.isMeshStandardMaterial?ut:I).get(Z.envMap||ht),Et=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Gt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Dt=!!Y.morphAttributes.position,te=!!Y.morphAttributes.normal,de=!!Y.morphAttributes.color,Ae=As;Z.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ae=_.toneMapping);let fn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,qt=fn!==void 0?fn.length:0,Ut=Yt.get(Z),en=d.state.lights;if(nt===!0&&(lt===!0||b!==M)){let fi=b===M&&Z.id===S;X.setState(Z,b,fi)}let Te=!1;Z.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==en.state.version||Ut.outputColorSpace!==At||K.isBatchedMesh&&Ut.batching===!1||!K.isBatchedMesh&&Ut.batching===!0||K.isBatchedMesh&&Ut.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ut.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ut.instancing===!1||!K.isInstancedMesh&&Ut.instancing===!0||K.isSkinnedMesh&&Ut.skinning===!1||!K.isSkinnedMesh&&Ut.skinning===!0||K.isInstancedMesh&&Ut.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ut.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ut.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ut.instancingMorph===!1&&K.morphTexture!==null||Ut.envMap!==Mt||Z.fog===!0&&Ut.fog!==q||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==X.numPlanes||Ut.numIntersection!==X.numIntersection)||Ut.vertexAlphas!==Et||Ut.vertexTangents!==Gt||Ut.morphTargets!==Dt||Ut.morphNormals!==te||Ut.morphColors!==de||Ut.toneMapping!==Ae||Ut.morphTargetsCount!==qt)&&(Te=!0):(Te=!0,Ut.__version=Z.version);let Kn=Ut.currentProgram;Te===!0&&(Kn=z(Z,N,K));let Yi=!1,En=!1,Zi=!1,je=Kn.getUniforms(),Ui=Ut.uniforms;if(ie.useProgram(Kn.program)&&(Yi=!0,En=!0,Zi=!0),Z.id!==S&&(S=Z.id,En=!0),Yi||M!==b){ie.buffers.depth.getReversed()?(ot.copy(b.projectionMatrix),jp(ot),Yp(ot),je.setValue(et,"projectionMatrix",ot)):je.setValue(et,"projectionMatrix",b.projectionMatrix),je.setValue(et,"viewMatrix",b.matrixWorldInverse);let xs=je.map.cameraPosition;xs!==void 0&&xs.setValue(et,Rt.setFromMatrixPosition(b.matrixWorld)),ge.logarithmicDepthBuffer&&je.setValue(et,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&je.setValue(et,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,En=!0,Zi=!0)}if(K.isSkinnedMesh){je.setOptional(et,K,"bindMatrix"),je.setOptional(et,K,"bindMatrixInverse");let fi=K.skeleton;fi&&(fi.boneTexture===null&&fi.computeBoneTexture(),je.setValue(et,"boneTexture",fi.boneTexture,B))}K.isBatchedMesh&&(je.setOptional(et,K,"batchingTexture"),je.setValue(et,"batchingTexture",K._matricesTexture,B),je.setOptional(et,K,"batchingIdTexture"),je.setValue(et,"batchingIdTexture",K._indirectTexture,B),je.setOptional(et,K,"batchingColorTexture"),K._colorsTexture!==null&&je.setValue(et,"batchingColorTexture",K._colorsTexture,B));let mo=Y.morphAttributes;if((mo.position!==void 0||mo.normal!==void 0||mo.color!==void 0)&&yt.update(K,Y,Kn),(En||Ut.receiveShadow!==K.receiveShadow)&&(Ut.receiveShadow=K.receiveShadow,je.setValue(et,"receiveShadow",K.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Ui.envMap.value=Mt,Ui.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&N.environment!==null&&(Ui.envMapIntensity.value=N.environmentIntensity),En&&(je.setValue(et,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&gt(Ui,Zi),q&&Z.fog===!0&&kt.refreshFogUniforms(Ui,q),kt.refreshMaterialUniforms(Ui,Z,at,it,d.state.transmissionRenderTarget[b.id]),kr.upload(et,k(Ut),Ui,B)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(kr.upload(et,k(Ut),Ui,B),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&je.setValue(et,"center",K.center),je.setValue(et,"modelViewMatrix",K.modelViewMatrix),je.setValue(et,"normalMatrix",K.normalMatrix),je.setValue(et,"modelMatrix",K.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let fi=Z.uniformsGroups;for(let xs=0,ys=fi.length;xs<ys;xs++){let Th=fi[xs];W.update(Th,Kn),W.bind(Th,Kn)}}return Kn}function gt(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function dt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,N,Y){Yt.get(b.texture).__webglTexture=N,Yt.get(b.depthTexture).__webglTexture=Y;let Z=Yt.get(b);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){let Y=Yt.get(b);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,Y=0){O=b,R=N,L=Y;let Z=!0,K=null,q=!1,ht=!1;if(b){let Mt=Yt.get(b);if(Mt.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(et.FRAMEBUFFER,null),Z=!1;else if(Mt.__webglFramebuffer===void 0)B.setupRenderTarget(b);else if(Mt.__hasExternalTextures)B.rebindTextures(b,Yt.get(b.texture).__webglTexture,Yt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Dt=b.depthTexture;if(Mt.__boundDepthTexture!==Dt){if(Dt!==null&&Yt.has(Dt)&&(b.width!==Dt.image.width||b.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(b)}}let Et=b.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(ht=!0);let Gt=Yt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Gt[N])?K=Gt[N][Y]:K=Gt[N],q=!0):b.samples>0&&B.useMultisampledRTT(b)===!1?K=Yt.get(b).__webglMultisampledFramebuffer:Array.isArray(Gt)?K=Gt[Y]:K=Gt,C.copy(b.viewport),j.copy(b.scissor),w=b.scissorTest}else C.copy(Ht).multiplyScalar(at).floor(),j.copy(le).multiplyScalar(at).floor(),w=me;if(ie.bindFramebuffer(et.FRAMEBUFFER,K)&&Z&&ie.drawBuffers(b,K),ie.viewport(C),ie.scissor(j),ie.setScissorTest(w),q){let Mt=Yt.get(b.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,Y)}else if(ht){let Mt=Yt.get(b.texture),Et=N||0;et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,Mt.__webglTexture,Y||0,Et)}S=-1},this.readRenderTargetPixels=function(b,N,Y,Z,K,q,ht){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ht!==void 0&&(At=At[ht]),At){ie.bindFramebuffer(et.FRAMEBUFFER,At);try{let Mt=b.texture,Et=Mt.format,Gt=Mt.type;if(!ge.textureFormatReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-Z&&Y>=0&&Y<=b.height-K&&et.readPixels(N,Y,Z,K,It.convert(Et),It.convert(Gt),q)}finally{let Mt=O!==null?Yt.get(O).__webglFramebuffer:null;ie.bindFramebuffer(et.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(b,N,Y,Z,K,q,ht){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ht!==void 0&&(At=At[ht]),At){let Mt=b.texture,Et=Mt.format,Gt=Mt.type;if(!ge.textureFormatReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-Z&&Y>=0&&Y<=b.height-K){ie.bindFramebuffer(et.FRAMEBUFFER,At);let Dt=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,Dt),et.bufferData(et.PIXEL_PACK_BUFFER,q.byteLength,et.STREAM_READ),et.readPixels(N,Y,Z,K,It.convert(Et),It.convert(Gt),0);let te=O!==null?Yt.get(O).__webglFramebuffer:null;ie.bindFramebuffer(et.FRAMEBUFFER,te);let de=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await qp(et,de,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,Dt),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,q),et.deleteBuffer(Dt),et.deleteSync(de),q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,Y=0){b.isTexture!==!0&&(Mo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);let Z=Math.pow(2,-Y),K=Math.floor(b.image.width*Z),q=Math.floor(b.image.height*Z),ht=N!==null?N.x:0,At=N!==null?N.y:0;B.setTexture2D(b,0),et.copyTexSubImage2D(et.TEXTURE_2D,Y,0,0,ht,At,K,q),ie.unbindTexture()},this.copyTextureToTexture=function(b,N,Y=null,Z=null,K=0){b.isTexture!==!0&&(Mo("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,b=arguments[1],N=arguments[2],K=arguments[3]||0,Y=null);let q,ht,At,Mt,Et,Gt,Dt,te,de,Ae=b.isCompressedTexture?b.mipmaps[K]:b.image;Y!==null?(q=Y.max.x-Y.min.x,ht=Y.max.y-Y.min.y,At=Y.isBox3?Y.max.z-Y.min.z:1,Mt=Y.min.x,Et=Y.min.y,Gt=Y.isBox3?Y.min.z:0):(q=Ae.width,ht=Ae.height,At=Ae.depth||1,Mt=0,Et=0,Gt=0),Z!==null?(Dt=Z.x,te=Z.y,de=Z.z):(Dt=0,te=0,de=0);let fn=It.convert(N.format),qt=It.convert(N.type),Ut;N.isData3DTexture?(B.setTexture3D(N,0),Ut=et.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(B.setTexture2DArray(N,0),Ut=et.TEXTURE_2D_ARRAY):(B.setTexture2D(N,0),Ut=et.TEXTURE_2D),et.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,N.flipY),et.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),et.pixelStorei(et.UNPACK_ALIGNMENT,N.unpackAlignment);let en=et.getParameter(et.UNPACK_ROW_LENGTH),Te=et.getParameter(et.UNPACK_IMAGE_HEIGHT),Kn=et.getParameter(et.UNPACK_SKIP_PIXELS),Yi=et.getParameter(et.UNPACK_SKIP_ROWS),En=et.getParameter(et.UNPACK_SKIP_IMAGES);et.pixelStorei(et.UNPACK_ROW_LENGTH,Ae.width),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Ae.height),et.pixelStorei(et.UNPACK_SKIP_PIXELS,Mt),et.pixelStorei(et.UNPACK_SKIP_ROWS,Et),et.pixelStorei(et.UNPACK_SKIP_IMAGES,Gt);let Zi=b.isDataArrayTexture||b.isData3DTexture,je=N.isDataArrayTexture||N.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Ui=Yt.get(b),mo=Yt.get(N),fi=Yt.get(Ui.__renderTarget),xs=Yt.get(mo.__renderTarget);ie.bindFramebuffer(et.READ_FRAMEBUFFER,fi.__webglFramebuffer),ie.bindFramebuffer(et.DRAW_FRAMEBUFFER,xs.__webglFramebuffer);for(let ys=0;ys<At;ys++)Zi&&et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Yt.get(b).__webglTexture,K,Gt+ys),b.isDepthTexture?(je&&et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Yt.get(N).__webglTexture,K,de+ys),et.blitFramebuffer(Mt,Et,q,ht,Dt,te,q,ht,et.DEPTH_BUFFER_BIT,et.NEAREST)):je?et.copyTexSubImage3D(Ut,K,Dt,te,de+ys,Mt,Et,q,ht):et.copyTexSubImage2D(Ut,K,Dt,te,de+ys,Mt,Et,q,ht);ie.bindFramebuffer(et.READ_FRAMEBUFFER,null),ie.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else je?b.isDataTexture||b.isData3DTexture?et.texSubImage3D(Ut,K,Dt,te,de,q,ht,At,fn,qt,Ae.data):N.isCompressedArrayTexture?et.compressedTexSubImage3D(Ut,K,Dt,te,de,q,ht,At,fn,Ae.data):et.texSubImage3D(Ut,K,Dt,te,de,q,ht,At,fn,qt,Ae):b.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,K,Dt,te,q,ht,fn,qt,Ae.data):b.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,K,Dt,te,Ae.width,Ae.height,fn,Ae.data):et.texSubImage2D(et.TEXTURE_2D,K,Dt,te,q,ht,fn,qt,Ae);et.pixelStorei(et.UNPACK_ROW_LENGTH,en),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Te),et.pixelStorei(et.UNPACK_SKIP_PIXELS,Kn),et.pixelStorei(et.UNPACK_SKIP_ROWS,Yi),et.pixelStorei(et.UNPACK_SKIP_IMAGES,En),K===0&&N.generateMipmaps&&et.generateMipmap(Ut),ie.unbindTexture()},this.copyTextureToTexture3D=function(b,N,Y=null,Z=null,K=0){return b.isTexture!==!0&&(Mo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,b=arguments[2],N=arguments[3],K=arguments[4]||0),Mo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,Y,Z,K)},this.initRenderTarget=function(b){Yt.get(b).__webglFramebuffer===void 0&&B.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?B.setTextureCube(b,0):b.isData3DTexture?B.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?B.setTexture2DArray(b,0):B.setTexture2D(b,0),ie.unbindTexture()},this.resetState=function(){R=0,L=0,O=null,ie.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=Le._getDrawingBufferColorSpace(t),n.unpackColorSpace=Le._getUnpackColorSpace()}};var Po=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Wr=class extends Ps{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Eu=new We,pf=new Ao,Ca=new Hr,Ra=new Q,Lo=class extends kn{constructor(t=new un,n=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;Eu.copy(s).invert(),pf.copy(t.ray).applyMatrix4(Eu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=u,v=p;m<v;m++){let g=c.getX(m);Ra.fromBufferAttribute(f,g),Au(Ra,g,l,s,t,n,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=u,v=p;m<v;m++)Ra.fromBufferAttribute(f,m),Au(Ra,m,l,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Au(e,t,n,i,s,r,a){let o=pf.distanceSqToPoint(e);if(o<n){let l=new Q;pf.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Xr=class extends ii{constructor(t,n,i,s,r,a,o,l,c){super(t,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new re:new Q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n){let i=new Q,s=[],r=[],a=[],o=new Q,l=new We;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new Q)}r[0]=new Q,a[0]=new Q;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Un(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(n===!0){let p=Math.acos(Un(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ya=class extends pi{constructor(t=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,n=new re){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mf=class extends Ya{constructor(t,n,i,s,r,a){super(t,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Gf(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Ia=new Q,oc=new Gf,ac=new Gf,lc=new Gf,Bi=class extends pi{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new Q){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ia.subVectors(s[0],s[1]).add(s[0]),c=Ia);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ia),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),oc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,v,g),ac.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,v,g),lc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ac.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),lc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(oc.calc(l),ac.calc(l),lc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cu(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function H2(e,t){let n=1-e;return n*n*t}function G2(e,t){return 2*(1-e)*e*t}function W2(e,t){return e*e*t}function So(e,t,n,i){return H2(e,t)+G2(e,n)+W2(e,i)}function X2(e,t){let n=1-e;return n*n*n*t}function q2(e,t){let n=1-e;return 3*n*n*e*t}function j2(e,t){return 3*(1-e)*e*e*t}function Y2(e,t){return e*e*e*t}function To(e,t,n,i,s){return X2(e,t)+q2(e,n)+j2(e,i)+Y2(e,s)}var gf=class extends pi{constructor(t=new re,n=new re,i=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new re){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(To(t,s.x,r.x,a.x,o.x),To(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xf=class extends pi{constructor(t=new Q,n=new Q,i=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new Q){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(To(t,s.x,r.x,a.x,o.x),To(t,s.y,r.y,a.y,o.y),To(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yf=class extends pi{constructor(t=new re,n=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new re){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new re){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends pi{constructor(t=new Q,n=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new Q){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Q){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_f=class extends pi{constructor(t=new re,n=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new re){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(So(t,s.x,r.x,a.x),So(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends pi{constructor(t=new Q,n=new Q,i=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new Q){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(So(t,s.x,r.x,a.x),So(t,s.y,r.y,a.y),So(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vf=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new re){let i=n,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Cu(o,l.x,c.x,h.x,f.x),Cu(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new re().fromArray(s))}return this}},Mf=Object.freeze({__proto__:null,ArcCurve:mf,CatmullRomCurve3:Bi,CubicBezierCurve:gf,CubicBezierCurve3:xf,EllipseCurve:Ya,LineCurve:yf,LineCurve3:qr,QuadraticBezierCurve:_f,QuadraticBezierCurve3:jr,SplineCurve:vf}),Za=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mf[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new Mf[s.type]().fromJSON(s))}return this}};var Ja=class e extends un{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let r=[],a=[],o=[],l=[],c=new Q,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=n;f++,u+=3){let p=i+f/n*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=n;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ns=class e extends un{constructor(t=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],m=0,v=[],g=i/2,d=0;y(),a===!1&&(t>0&&x(!0),n>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(p,2));function y(){let _=new Q,A=new Q,R=0,L=(n-t)/i;for(let O=0;O<=r;O++){let S=[],M=O/r,C=M*(n-t)+t;for(let j=0;j<=s;j++){let w=j/s,P=w*l+o,H=Math.sin(P),V=Math.cos(P);A.x=C*H,A.y=-M*i+g,A.z=C*V,f.push(A.x,A.y,A.z),_.set(H,L,V).normalize(),u.push(_.x,_.y,_.z),p.push(w,1-M),S.push(m++)}v.push(S)}for(let O=0;O<s;O++)for(let S=0;S<r;S++){let M=v[S][O],C=v[S+1][O],j=v[S+1][O+1],w=v[S][O+1];(t>0||S!==0)&&(h.push(M,C,w),R+=3),(n>0||S!==r-1)&&(h.push(C,j,w),R+=3)}c.addGroup(d,R,0),d+=R}function x(_){let A=m,R=new re,L=new Q,O=0,S=_===!0?t:n,M=_===!0?1:-1;for(let j=1;j<=s;j++)f.push(0,g*M,0),u.push(0,M,0),p.push(.5,.5),m++;let C=m;for(let j=0;j<=s;j++){let P=j/s*l+o,H=Math.cos(P),V=Math.sin(P);L.x=S*V,L.y=g*M,L.z=S*H,f.push(L.x,L.y,L.z),u.push(0,M,0),R.x=H*.5+.5,R.y=V*.5*M+.5,p.push(R.x,R.y),m++}for(let j=0;j<s;j++){let w=A+j,P=C+j;_===!0?h.push(P,P+1,w):h.push(P+1,P,w),O+=3}c.addGroup(d,O,_===!0?1:2),d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yr=class e extends Ns{constructor(t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,n,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bf=class e extends un{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new Q,_=new Q,A=new Q;for(let R=0;R<n.length;R+=3)p(n[R+0],x),p(n[R+1],_),p(n[R+2],A),l(x,_,A,y)}function l(y,x,_,A){let R=A+1,L=[];for(let O=0;O<=R;O++){L[O]=[];let S=y.clone().lerp(_,O/R),M=x.clone().lerp(_,O/R),C=R-O;for(let j=0;j<=C;j++)j===0&&O===R?L[O][j]=S:L[O][j]=S.clone().lerp(M,j/C)}for(let O=0;O<R;O++)for(let S=0;S<2*(R-O)-1;S++){let M=Math.floor(S/2);S%2===0?(u(L[O][M+1]),u(L[O+1][M]),u(L[O][M])):(u(L[O][M+1]),u(L[O+1][M+1]),u(L[O+1][M]))}}function c(y){let x=new Q;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let y=new Q;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let _=g(y)/2/Math.PI+.5,A=d(y)/Math.PI+.5;a.push(_,1-A)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){let x=a[y+0],_=a[y+2],A=a[y+4],R=Math.max(x,_,A),L=Math.min(x,_,A);R>.9&&L<.1&&(x<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,x){let _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function m(){let y=new Q,x=new Q,_=new Q,A=new Q,R=new re,L=new re,O=new re;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),R.set(a[M+0],a[M+1]),L.set(a[M+2],a[M+3]),O.set(a[M+4],a[M+5]),A.copy(y).add(x).add(_).divideScalar(3);let C=g(A);v(R,M+0,y,C),v(L,M+2,x,C),v(O,M+4,_,C)}}function v(y,x,_,A){A<0&&y.x===1&&(a[x]=y.x-1),_.x===0&&_.z===0&&(a[x]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}};var $a=class e extends bf{constructor(t=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,n),this.type="OctahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},Ka=class e extends un{constructor(t=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(n-t)/s,p=new Q,m=new re;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let d=r+g/i*a;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/n+1)/2,m.y=(p.y/n+1)/2,h.push(m.x,m.y)}f+=u}for(let v=0;v<s;v++){let g=v*(i+1);for(let d=0;d<i;d++){let y=d+g,x=y,_=y+i+1,A=y+i+2,R=y+1;o.push(x,_,R),o.push(_,A,R)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Zr=class e extends un{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new Q,u=new Q,p=[],m=[],v=[],g=[];for(let d=0;d<=i;d++){let y=[],x=d/i,_=0;d===0&&a===0?_=.5/n:d===i&&l===Math.PI&&(_=-.5/n);for(let A=0;A<=n;A++){let R=A/n;f.x=-t*Math.cos(s+R*r)*Math.sin(a+x*o),f.y=t*Math.cos(a+x*o),f.z=t*Math.sin(s+R*r)*Math.sin(a+x*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(R+_,1-x),y.push(c++)}h.push(y)}for(let d=0;d<i;d++)for(let y=0;y<n;y++){let x=h[d][y+1],_=h[d][y],A=h[d+1][y],R=h[d+1][y+1];(d!==0||a>0)&&p.push(x,_,R),(d!==i-1||l<Math.PI)&&p.push(_,A,R)}this.setIndex(p),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var or=class e extends un{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new Q,f=new Q,u=new Q;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){let v=m/s*r,g=p/i*Math.PI*2;f.x=(t+n*Math.cos(g))*Math.cos(v),f.y=(t+n*Math.cos(g))*Math.sin(v),f.z=n*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let v=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,d=(s+1)*(p-1)+m,y=(s+1)*p+m;a.push(v,g,y),a.push(g,d,y)}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Do=class e extends un{constructor(t=new jr(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(n,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Q,l=new Q,c=new re,h=new Q,f=[],u=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(p,2));function v(){for(let x=0;x<n;x++)g(x);g(r===!1?n:0),y(),d()}function g(x){h=t.getPointAt(x/n,h);let _=a.normals[x],A=a.binormals[x];for(let R=0;R<=s;R++){let L=R/s*Math.PI*2,O=Math.sin(L),S=-Math.cos(L);l.x=S*_.x+O*A.x,l.y=S*_.y+O*A.y,l.z=S*_.z+O*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function d(){for(let x=1;x<=n;x++)for(let _=1;_<=s;_++){let A=(s+1)*(x-1)+(_-1),R=(s+1)*x+(_-1),L=(s+1)*x+_,O=(s+1)*(x-1)+_;m.push(A,R,O),m.push(R,L,O)}}function y(){for(let x=0;x<=n;x++)for(let _=0;_<=s;_++)c.x=x/n,c.y=_/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new Mf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var si=class extends Ps{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qu,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Pa(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Z2(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Jr=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],t<s)break t}a=n.length;break e}if(!(t>=r)){let o=n[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wf=class extends Jr{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,o=2*n-i;break;case Lh:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:a=t,l=2*i-n;break;case Lh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(i-n)/(s-n),v=m*m,g=v*m,d=-u*g+2*u*v-u*m,y=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,x=(-1-p)*g+(1.5+p)*v+.5*m,_=p*g-p*v;for(let A=0;A!==o;++A)r[A]=d*a[h+A]+y*a[c+A]+x*a[l+A]+_*a[f+A];return r}},Sf=class extends Jr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-n)/(s-n),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Tf=class extends Jr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ei=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pa(n,this.TimeBufferType),this.values=Pa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Pa(t.times,Array),values:Pa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case za:n=this.InterpolantFactoryMethodDiscrete;break;case Zc:n=this.InterpolantFactoryMethodLinear;break;case Pl:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return Zc;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Z2(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,p=f+i;for(let m=0;m!==i;++m){let v=n[f+m];if(v!==n[u+m]||v!==n[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let p=0;p!==i;++p)n[u+p]=n[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=Zc;var ar=class extends Ei{constructor(t,n,i){super(t,n,i)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=za;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Ef=class extends Ei{};Ef.prototype.ValueTypeName="color";var Af=class extends Ei{};Af.prototype.ValueTypeName="number";var Cf=class extends Jr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let h=c+o;c!==h;c+=4)Is.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qa=class extends Ei{InterpolantFactoryMethodLinear(t){return new Cf(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends Ei{constructor(t,n,i){super(t,n,i)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=za;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rf=class extends Ei{};Rf.prototype.ValueTypeName="vector";var If=class{constructor(t,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},J2=new If,Pf=class{constructor(t){this.manager=t!==void 0?t:J2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pf.DEFAULT_MATERIAL_NAME="__DEFAULT";var tl=class extends kn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},No=class extends tl{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},cc=new We,Ru=new Q,Iu=new Q,Lf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ro,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Ru.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ru),Iu.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Iu),n.updateMatrixWorld(),cc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Df=class extends Lf{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Uo=class extends tl{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new Df}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wf="\\[\\]\\.:\\/",$2=new RegExp("["+Wf+"]","g"),Xf="[^"+Wf+"]",K2="[^"+Wf.replace("\\.","")+"]",Q2=/((?:WC+[\/:])*)/.source.replace("WC",Xf),tx=/(WCOD+)?/.source.replace("WCOD",K2),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xf),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xf),ix=new RegExp("^"+Q2+tx+ex+nx+"$"),sx=["material","materials","bones","map"],Nf=class{constructor(t,n,i){let s=i||$e.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},$e=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($2,"")}static parseTrackName(t){let n=ix.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Nf;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xy=new Float32Array(1);var Pu=new We,ko=class{constructor(t,n,i=0,s=1/0){this.ray=new Ao(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new Co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Pu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pu),this}intersectObject(t,n=!0,i=[]){return Uf(t,this,i,n),i.sort(Lu),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Uf(t[s],this,i,n);return i.sort(Lu),i}};function Lu(e,t){return e.distance-t.distance}function Uf(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Uf(r[a],t,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Oo=new Q;function mi(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Oo.copy(t),Oo[i]=0,Oo.normalize();let c=.5*a/(a+o),h=1-Oo.angleTo(e)/l;return Math.sign(Oo[n])===1?h*c:o/(a+o)+c+c*(1-h)}var sl=class extends ui{constructor(t=1,n=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,n/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new Q,l=new Q,c=new Q(t,n,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,m=new Q,v=.5/s;for(let g=0,d=0;g<h.length;g+=3,d+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:m.set(1,0,0),u[d+0]=mi(m,l,"z","y",r,i),u[d+1]=1-mi(m,l,"y","z",r,n);break;case 1:m.set(-1,0,0),u[d+0]=1-mi(m,l,"z","y",r,i),u[d+1]=1-mi(m,l,"y","z",r,n);break;case 2:m.set(0,1,0),u[d+0]=1-mi(m,l,"x","z",r,t),u[d+1]=mi(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),u[d+0]=1-mi(m,l,"x","z",r,t),u[d+1]=1-mi(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),u[d+0]=1-mi(m,l,"x","y",r,t),u[d+1]=1-mi(m,l,"y","x",r,n);break;case 5:m.set(0,0,-1),u[d+0]=mi(m,l,"x","y",r,t),u[d+1]=1-mi(m,l,"y","x",r,n);break}}};function id(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new un,c=0;for(let h=0;h<e.length;++h){let f=e[h],u=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p])}if(t){let p;if(n)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(n){let h=0,f=[];for(let u=0;u<e.length;++u){let p=e[u].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+h);h+=e[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=nd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][u]);let m=nd(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function nd(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new t(r),o=new qn(a,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let f=l/n;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<n;m++){let v=h.getComponent(u,m);o.setComponent(u+f,m,v)}}else a.set(h.array,l);l+=h.count*n}return s!==void 0&&(o.gpuType=s),o}var rl={sites:{wd:["Dragon Rider","RIDE A DRAGON",-99,105,36],wk:["Witch\u2019s Kitchen","MIX THREE",-137,105,0],we:["Creature Hatchery","HATCH MY MAGICAL PET",-176,105,7],ww:["Sky Whale","RIDE THE WHALE",-213,105,58],wg:["Mutation Lab","MUTATE!",-251,105,0],wb:["Magic Battle","JOIN MAGIC BATTLE",-288,105,90],wp:["Mystery Portal","SURPRISE ME!",-325,105,0],wt:["Fortune Wheel","SPIN FREE",-99,136,0],w0:["Broomstick Boutique","FLYING TOOLS",-137,136,0],w1:["Witch & Wizard Fashion","TRY ON",-176,136,0],wmc:["Magic Carpet","ALL ABOARD",-213,136,72],w3:["Mystical Accessories","ACCESSORIES & PETS",-251,136,0],w2:["Magic Wand Shop","CHOOSE WAND",-288,136,0],wcl:["Clone Factory","MAKE MINI ME",-325,136,0]},pets:["Baby Fire Dragon","Baby Ice Dragon","Rainbow Dragon","Phoenix","Unicorn","Flying Cat","Three-Eyed Monster","Mini Ghost","Crystal Fox","Magical Owl","Tiny Witch","Flying Mushroom","Golden Griffin","Celestial Rabbit","Shadow Wolf","Star Spirit"],goods:[["Golden Broomstick","Crystal Broomstick","Rainbow Broomstick","Flaming Broomstick","Ice Broomstick","Flying Vacuum Cleaner","Flying Sofa","Flying Carpet","Flying Bathtub","Giant Flying Banana"],["Witch Hat","Wizard Robe","Magical Cape","Galaxy Dress","Dark Wizard Costume","Golden Sorcerer Outfit","Crystal Crown","Moonlight Fashion","Fantasy Boots"],["Crystal Wand","Fire Wand","Rainbow Wand","Golden Wand","Giant Lollipop Wand","Moon Wand","Dragon Wand","Star Wand"],["Magical Wings","Floating Crown","Crystal Halo","Galaxy Aura","Mini Ghost","Flying Cat","Magical Butterflies","Floating Stars","Mansion Jewel","Witching Hour Halo"],["Sunburst Wings","Aurora Wings","Flame Crown","Ice Queen Tiara","Saturn Rings","Orbiting Moons","Rainbow Cape","Cherry Blossom Cape","Giant Rabbit Hood","Black Cat Ears","Royal Peacock Tail","Fiery Nine Tails","Double Rainbow","Galaxy Halo","Floating Hearts","Golden Stars","Twin Thunderbolts","Crystal Antlers","Butterfly Wings","Lunar Portal","Rose Festival Fan","Flying Lanterns","Comet Train","Emerald Dragon Tail"]],forms:["Silver Wolf","Long Dachshund","Round Corgi","Cool Black Cat","Pink Bunny","Gorilla in a Suit","Giant Goose","Capybara","Giraffe","Mini T-Rex","Running Toilet","Pearl Tea","Walking Fridge","Roast Chicken","Banana in Heels","Salmon Sushi","Sleepy Bed","Flying Potato","Office Chair","Runaway Suitcase","Nine-Tailed Fox","Solar Phoenix","Cerberus","Unicorn","Midnight Pegasus","Crystal Dragon","Six-Winged Angel","Galaxy Beast"],dest:[["Our Office",0,0],["Fun Park",-67,0],["Zoo",59,0],["Chinatown",136,8],["Riverside",0,35],["Shopping District",-136,0],["The Playground",-241.5,25.5],["Little Japan",0,118.5],["Little Taiwan",91.5,103.5]]};var Kt=e=>document.getElementById(e),fe=Kt("world"),jt=Kt("view"),Se=new Po,he=new Ds(-18.7,18.7,12.1,-12.1,.1,130),ea=new Io({preserveDrawingBuffer:!1,alpha:!0,antialias:!0});ea.setPixelRatio(1);fe.prepend(ea.domElement);he.position.set(4,23,65);he.lookAt(0,9.8,0);Se.add(new No(16774884,11904409,2.1));var hl=new Uo(16773079,2.05);hl.position.set(-12,24,14);Se.add(hl);var Tn={},jo={},wt=3155509,ee=12880476,xt=16773074,Cn=2647639;function Lt(e,t,n,i){let s=new rs;return e.add(s),s.position.set(t,n,i),s}function st(e,t,n,i,s,r,a,o,l=.04){let c=[s,r,a,l].join(),h=jo[c]??=l?new sl(s,r,a,1,l):new ui(s,r,a),f=Tn[o]??=new si({color:o,roughness:.58}),u=new Be(h,f);return e.add(u),u.position.set(t,n,i),u}function na(e,t,n){st(e,t,.32,n,.65,.64,.65,14120529,.1);for(let i=-2;i<=2;i++)st(e,t+i*.14,1.15-Math.abs(i)*.1,n,.23,1.22,.29,i%2?4356945:7577429,.1).rotation.z=-i*.34}var Je=[],ax=[4624781,15962950,12934755,6522046,13539515,15054148,5535587],lx=[3744546,2104868,8275244,5518379];function cx(e,t){let n=Vs[t].special,i=3-Math.floor(t/7),s=t%7,r=-11.7+s*3.86,a=i*4.32,o=Lt(Se,r,a,1.48),l=Lt(o,0,0,0),c=Vs[t].look??t,h=n?6496412:ax[c%7],f=16775149,u=n?4661333:lx[c%4],p=Vs[Je.length],m=[],v=[];for(let x of[-1,1]){let _=Lt(l,x*.17,.6,0);m.push(_),st(_,0,-.23,0,.3,.48,.36,n?14101828:3360605),st(_,0,-.49,.04,.32,.2,.46,n?14101828:wt);let A=Lt(l,x*.41,1.12,0);v.push(A),st(A,0,-.18,0,.22,.46,.32,h,.09),st(A,0,-.46,.04,.23,.24,.27,f,.1)}if(st(l,0,.88,0,.69,.68,.46,h,.1),st(l,0,1.04,.245,.15,.18,.05,n?16766036:xt),st(l,0,1.57,0,.91,.78,.77,f,.18),st(l,0,1.93,-.03,1,.35,.87,u,.16),!n&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&Je.length%2===0:c%4===2)&&st(l,0,2.18,-.14,.45,.39,.45,u,.18),!n&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&Je.length%2===1:c%4===3))for(let x of[-1,1])st(l,x*.43,1.53,0,.2,.84,.66,u,.1);st(l,-.27,1.81,.34,.44,.2,.18,u,.09).rotation.z=.24,((p?p.hair?p.hair!=="short":p.gender==="F":c%3===1)||n)&&st(l,0,1.51,-.33,1,.88,.32,u,.15);let g=Lt(l,0,0,0);if(g.name="expression",n)for(let x of[-1,1])st(l,x*.51,1.81,-.13,.33,.72,.41,16764197,.16).rotation.z=x*.34;if(n&&(st(l,0,.61,0,.9,.23,.65,7808153),st(l,.5,1.93,-.23,.35,.7,.36,u),st(l,0,1.8,.42,.14,.14,.05,16759861).rotation.z=.785),e==="Ikawa, Hanako"&&fx(l),e==="Lee, Jina"){l.userData.rabbit=!0;for(let x of[-1,1]){let _=Lt(l,x*.23,1.98,-.06);_.rotation.z=-x*(x<0?.29:.16);let A=x<0?1.39:1.56;st(_,0,A/2,0,.44,A,.27,16775407,.13),st(_,0,A/2+.04,.135,.24,A-.29,.052,16748709,.025),st(_,0,A-.02,0,.32,.21,.235,16775407,.095)}}let d=document.createElement("button");d.className=p.manager?"tag manager":"tag",d.title=e,d.textContent=e,fe.append(d);let y={root:o,body:l,legs:m,arms:v,tag:d,name:e,x:r,y:a,i:t,hero:n};y.styleIndex=c,dd(y,""),Je.push(y),d.onclick=()=>xl(y)}function dd(e,t){if(e.mood===t)return;e.mood=t;let n=e.body.getObjectByName("expression");if(n.clear(),e.name==="Ikawa, Hanako"&&(n.position.z=.031,!t)){for(let r of[-1,1]){let a=(o,l,c,h,f,u)=>{let p=new Be(jo.moonSphere,Tn[u]??=new si({color:u}));p.position.set(o,l,c),p.scale.set(h,f,.021),n.add(p)};a(r*.172,1.59,.399,.079,.113,wt),a(r*.172,1.57,.407,.059,.082,1472393),a(r*.172-.016,1.626,.427,.025,.031,xt),a(r*.172,1.695,.392,.086,.016,wt)}for(let r of[-1,1])st(n,r*.033,1.44,.387,.078,.021,.023,9845598).rotation.z=r*.3;delete e.tag.dataset.mood;return}let i=(r,a,o,l,c=wt,h=0,f=.402)=>{let u=st(n,r,a,f,o,l,.022,c,.009);u.rotation.z=h};for(let r of[-1,1]){let a=.176*r;if(t==="laugh"||t==="cry"){for(let o of[-1,1])i(a+o*.039,1.57,.104,.039,wt,-o*.73);t==="cry"?(i(a,1.445,.067,.161,4430554,0,.41),i(a-.012,1.47,.019,.098,10152703,0,.425)):i(r*.273,1.467,.105,.039,16095885)}else if(t==="sleep")for(let o of[-1,1])i(a+o*.041,1.549,.094,.034,wt,o*.29);else{let o=t==="wow";i(a,1.567,o?.111:.074,o?.134:.104),(o||t==="smirk")&&i(a-.012,1.59,.026,.028,xt,0,.422),t==="smirk"&&i(a,1.66,.179,.046,wt,r*.41,.427),o&&i(a,1.68,.12,.027,wt,r*.14)}!e.hero&&e.styleIndex%5===1&&i(a,1.58,.25,.026,wt,0,.43)}if(t==="laugh")i(0,1.418,.277,.093),i(0,1.368,.195,.058),i(0,1.447,.23,.031,xt,0,.423),i(0,1.37,.134,.037,15692412,0,.423);else if(t==="cry")i(0,1.407,.14,.104),i(0,1.365,.2,.052),i(0,1.37,.12,.043,15235193,0,.425);else if(t==="smirk")i(.012,1.4,.205,.041,wt,.12),i(.136,1.438,.12,.04,wt,.54);else if(t==="sleep"){i(0,1.403,.084,.062);for(let r=0;r<2;r++){let a=.31+r*.092,o=1.4+r*.127;for(let l of[-1,1])i(a,o+l*.036,.086,.021,5399460,0,.45);i(a,o,.097,.023,5399460,.78,.45)}}else t==="wow"?(i(0,1.405,.134,.14),i(0,1.405,.072,.078,9977424,0,.423)):i(0,1.4,.15,.038);let s={laugh:"\u{1F604}",cry:"\u{1F62D}",smirk:"\u{1F60F}",sleep:"\u{1F634}",wow:"\u{1F632}"}[t];s?e.tag.dataset.mood=s:delete e.tag.dataset.mood}function fx(e){let o=(f,u,p,m,v,g,d,y)=>{let x=new Be(jo.moonSphere??=new Zr(1,24,16),Tn[y]??=new si({color:y}));return x.position.set(u,p,m),x.scale.set(v,g,d),f.add(x),x};for(let f of e.children.slice(4))f.name!=="expression"&&(f.visible=!1);for(let f of[-1,1]){let u=e.children[f<0?0:2],p=e.children[f<0?1:3];u.children[0].visible=!1,u.children[1].visible=!1,o(u,0,-.17,0,.104,.25,.104,16771033);let m=Lt(u,0,0,0);m.name="moonBoot",o(u,0,-.356,0,.115,.219,.118,12851784).name="moonShaft",o(u,0,-.174,0,.12,.03,.12,xt).name="moonTrim",o(m,0,-.518,.046,.119,.086,.18,12851784),p.children.forEach(v=>v.visible=!1),o(p,0,-.16,0,.084,.23,.09,16771033),o(p,0,-.38,0,.09,.185,.089,16775925),o(p,0,-.288,0,.099,.035,.1,12851784).name="moonCuff",o(p,0,-.516,0,.085,.093,.089,xt),o(p,0,-.036,0,.136,.117,.155,16775925)}o(e,0,.946,0,.303,.38,.219,16775925),o(e,0,1.27,0,.12,.18,.12,16771033),o(e,0,.788,0,.314,.069,.235,16775925);let l=Lt(e,0,.76,0);l.name="moonSkirt";for(let f=0;f<16;f++){let u=Lt(l,0,0,0);u.rotation.y=f*Math.PI/8,o(u,0,-.15,.315,.11,.235,.067,f%2?3299504:2111881).rotation.x=-.58,o(u,0,-.31,.421,.096,.026,.056,3299504)}let c=Lt(e,0,0,0);c.name="moonBow";for(let f of[-1,1])o(c,f*.18,1.173,.147,.234,.065,.09,2111881).rotation.z=f*.46,o(c,f*.166,1.06,.224,.18,.126,.063,12851784).rotation.z=f*.31,o(c,f*.108,.939,.226,.058,.15,.037,12851784).rotation.z=f*.48,o(c,f*.232,.788,-.244,.248,.134,.093,12851784).rotation.z=f*.4;o(c,0,1.06,.286,.095,.095,.046,16763442),o(c,0,1.06,.328,.06,.06,.024,16463970);let h=Lt(e,0,0,0);h.name="moonPony",o(h,0,1.762,-.063,.535,.546,.479,16763442),o(e,0,1.636,.04,.461,.457,.407,16771033);for(let f of[-1,1]){o(h,f*.426,2.167,-.067,.205,.205,.21,16763442),o(h,f*.45,2.183,.087,.147,.147,.073,16775925),o(h,f*.45,2.183,.122,.12,.12,.065,12851784),o(h,f*.425,2.23,.183,.036,.036,.016,xt);let u=[[.46,2.15,-.18],[.59,1.89,-.29],[.65,1.26,-.32],[.831,.61,-.31],[.82,.32,-.21],[.684,.263,-.157],[.625,.368,-.143]];for(let p of[0,1]){let m=new Bi(u.map(([v,g,d])=>new Q(v*f,g,d+p*.074)));h.add(new Be(new Do(m,32,p?.022:.083,10,!1),Tn[p?xt:16763442]))}o(h,f*.418,1.774,.16,.1,.32,.132,16763442).rotation.z=f*.17,o(e,f*.45,1.366,.173,.043,.084,.044,16763442),o(h,f*.222,1.996,.28,.26,.142,.136,16763442).rotation.z=-f*.56,o(h,f*.11,2.021,.316,.084,.175,.109,16763442).rotation.z=f*.54,o(h,f*.15,1.817,.391,.167,.025,.022,16763442).rotation.z=f*.32,o(e,f*.284,1.483,.354,.063,.03,.022,16621985)}o(h,0,1.784,.425,.046,.059,.025,12851784)}var ch=[["Reception",0,17],["Member Services",-14,0],["Coffee corner",-22,-16],["Meeting room",21,-15],["Lounge",-20,14],["Garden",21,14],["Event space",12,1],["Games",-3,-15],["Studio",24,0]],fh=[["bar",-23,-18],["table",-23,-11],["table",21,-14],["table",24,0],["sofa",-21,11],["sofa",-21,17],["low",-21,14],["bar",0,17],["sofa",21,13],["game",-4,-15],["low",11,2],...[-17,-10,-3].flatMap(e=>[-4,4].map(t=>["desk",e,t])),...[[-27,-18],[-17,-18],[5,-18],[14,-18],[27,-18],[-27,4],[-26,11],[-16,17],[16,16],[26,17],[25,10],[18,11],[27,-5],[8,18],[-7,18]].map(([e,t])=>["plant",e,t])],Bt=(...e)=>st(Se,...e),pd=[],dr=7830629,Fe=8465213;he.far=300;he.position.set(0,136,180);he.lookAt(0,1,0);Object.assign(he,{left:-34,right:34,top:16,bottom:-18});he.updateProjectionMatrix();he.updateMatrixWorld();function li(e,t,n){let i=new Q(e,t,n).project(he);return[(i.x+1)*50,(1-i.y)*50]}function Mn(e,t,n,i){let[s,r]=li(t,n,i);e.style.left=s+"%",e.style.top=r+"%"}function we(e,t,n,i){pd.push([e,t,n/2,i/2])}Bt(0,-.5,4,68,1,56,ee);for(let e=0;e<48;e++)Bt(0,0,e-23.5,60,.05,.995,[15058337,15322025,14860183][e%3],0);var ul=+new Intl.DateTimeFormat("en-GB",{hour:"2-digit",timeZone:"Asia/Bangkok"}).format(new Date),ll=ul>=19||ul<6;Bt(0,2,-22,68,5,.5,5652531);for(let e=-32.5;e<34;e+=5){Bt(e,2.45,-21.65,4.8,4.3,.15,ll?3422538:ul>16?15907988:12048860);for(let t=-3;t<4;t++){let n=.8+Math.abs(Math.sin(e*t+3))*1.7;Bt(e+t*.67,.35+n/2,-21.52,.62,n,.1,ll?1646647:8625052),ll&&Bt(e+t*.67,.96,-21.44,.23,.14,.03,16768645)}Bt(e,2.4,-21.3,.09,4.35,.12,xt)}for(let[e,t,n,i,s]of[[-21,14,13,10,11959653],[21,14,14,11,10396808],[21,-14,14,11,12036759],[11,2,10,9,13547677],[-4,-15,11,9,10989210],[0,17,12,6,12021090]])Bt(e,.04,t,n,.06,i,s);for(let[e,t,n,i]of[[14,-15,.3,11],[23,-8,10,.3],[19,0,.3,7],[-16,-17,.3,7],[21,5,4,.3]]){we(e,t,n,i),Bt(e,.4,t,n,.8,i,8675661),Bt(e,.85,t,n+.15,.12,i+.15,xt);for(let s=-4;s<=4;s+=2)Bt(e+(n>i?s:0),1.15,t+(n<i?s:0),.65,.58,.6,dr,.19)}for(let[e,t,n]of fh){if(e==="plant"){na(Se,t,n),we(t,n,1.6,1);continue}if(e==="sofa"){we(t,n,7,1.5),Bt(t,.45,n,7,.85,1.5,dr,.18),Bt(t,1,n-.65,7,1,.4,5398343,.18);for(let a of[-2.25,0,2.25])Bt(t+a,.89,n,2.18,.2,1.1,11317913,.09);continue}let i={desk:4,bar:8,game:5,low:4,table:6}[e],s=e==="low"?.55:1.1,r=e==="desk"?1.5:2.4;if(we(t,n,i,r),Bt(t,s/2,n,i-.4,s,r-.4,9856843),Bt(t,s,n,i,.19,r,e==="game"?4354916:xt,.1),e==="bar"){Bt(t,.6,n+1.04,i-.6,.78,.09,Fe);for(let a of[-2.5,2.5])Bt(t+a,1.6,n,.85,1,.7,wt)}if(e==="desk")for(let a of[-1,1])Bt(t+a,1.6,n-.3,1.1,.83,.15,wt),Bt(t+a,1.6,n-.2,.94,.66,.05,7377561),Bt(t+a,1.23,n+.35,.84,.06,.35,7624518);if(e==="game"&&Bt(t,1.36,n,.08,.5,r,xt),e==="table")for(let a of[-2,0,2])for(let o of[-1,1])Bt(t+a,.44,n+o*1.9,1,.85,1,dr,.13),we(t+a,n+o*1.9,1,1)}for(let[e,t,n]of ch){let i=add(fe,"span",e,"zone");Mn(i,t,.15,n+2.2)}for(let[e,t,n]of fh){if(e==="bar"){for(let i of[-1.1,-.55,0,.55,1.1])Bt(t+i,1.36,n+.42,.33,.36,.33,i===0?Fe:14996933,.08);for(let i of[-2.5,2.5])Bt(t+i,1.78,n+.38,.65,.1,.08,13545340),Bt(t+i,1.47,n+.38,.42,.23,.07,11451066)}if(e==="table"||e==="low"){let i=e==="low"?.55:1.1;Bt(t,i+.32,n,.58,.54,.58,12547666,.12);for(let s of[-1,0,1])Bt(t+s*.27,i+.71,n,.34,.53,.35,6846289,.13)}if(e==="sofa")for(let i of[-3,3])Bt(t+i,1.15,n,.49,.54,1.42,5594951,.13),Bt(t+i*.76,1.29,n-.2,.8,.75,.39,i>0?Fe:xt,.13).rotation.z=i*.08;if(e==="game"){for(let i of[-1,1])Bt(t+i*1.7,1.24,n+.4,.58,.09,.47,i>0?Fe:xt,.04);Bt(t+.87,1.29,n-.41,.21,.21,.21,xt,.1)}}for(let e of[-27,-11,8,27])Bt(e,3.22,-21,.13,2.9,.13,wt),Bt(e,1.88,-21,.98,.58,.98,12422231,.14),Bt(e,1.53,-21,.58,.19,.58,16768660);for(let e of[17,21,25])for(let t of[16,18])Bt(e,.072,t,2.65,.01,1.15,14010285,0);function lo(e){e.updateWorldMatrix(!0,!0);let t=new Map,n=[];e.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrixWorld),t.has(i.material)||t.set(i.material,[]),t.get(i.material).push(s),n.push(i)}),n.forEach(i=>i.removeFromParent()),t.forEach((i,s)=>{e.add(new Be(id(i),s)),i.forEach(r=>r.dispose())})}lo(Se);function hx(){let e=document.createElement("canvas");e.width=2048,e.height=1536;let t=e.getContext("2d");t.fillStyle="#957153",t.fillRect(0,0,e.width,e.height);let n=99,i=()=>(n=n*16807%2147483647)/2147483647;t.translate(1024,768),t.rotate(Math.PI/4);function s(o,l,c){t.save(),t.translate(o,l),c&&t.rotate(Math.PI/2),t.fillStyle=["#cb9f76","#c89c73","#d1aa82","#cfa47c","#c19770","#d2a67d"][Math.floor(i()*6)],t.fillRect(0,0,95.4,23.4);for(let h=0;h<6;h++)t.fillStyle="rgba(98,61,31,.07)",t.fillRect(i()*35,i()*23,35+i()*26,.8);t.restore()}for(let o=-72;o<72;o++)for(let l=-20;l<=20;l++){let c=o*24+l*96,h=o*24-l*96;s(c,h,!1),s(c+120,h-72,!0)}let r=new Xr(e);r.colorSpace=Nn;let a=new Be(new Ls(68,56),new si({map:r,roughness:.92}));a.rotation.x=-Math.PI/2,a.position.z=4,a.position.y=.03,Se.add(a)}hx();function Yo(e,t,n,i,s,r,a,o){let l=new Be(new ui(i,s,r),new Bn({color:a,transparent:!0,opacity:o,depthWrite:!1}));return l.position.set(e,t,n),Se.add(l),l}for(let e of[14,19]){let t=e===14?-15:0,n=e===14?11:7;Yo(e,2,t,.11,2.52,n,13035496,.32),Bt(e,3.24,t,.13,.13,n,wt);for(let i of[-.5,0,.5])Bt(e,2,t+n*i,.12,2.52,.1,wt)}for(let e of[18,23,28])Bt(e,1.9,-8,.11,2.25,.12,wt);Bt(23,3,-8,10,.12,.1,wt);Yo(23,2,-8,10,2,.12,13166055,.24);for(let e of[-27.6,-18,-12.8,14.8,27.5])for(let t of[10,17])if(!(Math.abs(e)<16&&t===10)){Bt(e,.61,t,1.25,1.2,1.25,9132352,.23),we(e,t,1.45,1.45);for(let n=-3;n<=3;n++)Bt(e+.25*n,1.9+.66*Math.cos(n*.6),t+.32*Math.sin(n),.48,1.8,.46,[4678980,6849624,3692088][(n+3)%3],.2).rotation.z=-n*.34}for(let e of[-11,9]){Bt(e,1.45,-20,5.7,2.9,.7,5780774),we(e,-20,5.7,.7);for(let t=0;t<3;t++){Bt(e,t*.87+.24,-19.55,5.7,.13,.68,ee);for(let n=0;n<16;n++)n%6!==0&&Bt(e-2.4+n*.32,.62+t*.87,-19.5,.27,.56+.16*Math.sin(n+t),.4,[xt,Fe,dr,9661772][(n+t)%4])}}for(let e of[8,14])Bt(e,.52,5,1.8,.96,1.7,Fe,.19),Bt(e,1,4.38,1.8,1.45,.46,Fe,.19),we(e,5,1.8,1.8);Bt(0,1.35,14,7.7,2.65,.4,6702385);we(0,14,7.7,.4);for(let e=-18;e<=18;e++)Bt(e*.2,1.35,14.23,.11,2.64,.09,9857868);Bt(0,.69,17,8.2,1.3,2.42,14997695,.11);var ux=add(fe,"span","ODD.","mark");Mn(ux,0,1.9,14.4);for(let e of[-1,1])Bt(e*.38,1.33,17,.02,.05,2.32,12034188);for(let e=0;e<5;e++)Bt(-25+e*.43,1.34,-18.5,.37,.25,.35,12416576,.12);Bt(-23,1.35,11,1.16,.66,.81,13533501,.24);Bt(-22.38,1.51,11,.69,.59,.59,15115105,.16);for(let e of[-1,1])Bt(-22.38+e*.22,1.85,11,.17,.22,.2,14190916),Bt(-22.38+e*.14,1.54,11.31,.12,.03,.02,wt);var dx=()=>{let e=new Date(Date.now()+252e5);return e.getUTCHours()*60+e.getUTCMinutes()},md=[];for(let e=-27.5;e<30;e+=5){let t=Yo(e,.087,-15.5,4.6,.008,11,16768938,.19);t.geometry.applyMatrix4(new We().makeShear(0,0,0,0,.29,0)),md.push(t);for(let n of[-2,0,2])Yo(e+n,.094,-15.5,.075,.008,11,5652012,.16).geometry.applyMatrix4(new We().makeShear(0,0,0,0,.29,0))}function gd(){let e=dx(),t=e<360||e>=1320?4:e<660?0:e<960?1:e<1110?2:3;hl.color.set([16770238,16774367,16759425,16762249,12176127][t]),hl.intensity=[1.87,1.95,2.1,1.33,1.03][t],Tn[ll?3422538:ul>16?15907988:12048860].color.set([14735817,11655135,15904633,4341842,1647678][t]),md.forEach(n=>n.material.opacity=[.22,.15,.29,.025,0][t])}gd();setInterval(gd,6e4);var eo=Lt(Se,-36,1.65,-21.05);for(let e=0;e<3;e++){let t=e*4.7;st(eo,t,0,0,4.55,1,.4,xt,.12),st(eo,t,-.28,.22,4.48,.14,.06,Fe);for(let n=-2;n<=2;n++)st(eo,t+n*.81,.15,.23,.64,.41,.08,2504e3)}var _i=0,px=Array.from({length:4},()=>Yo(-23,2,-18,.14,.18,.14,16777215,.55));function mx(e){_i+=e,eo.position.x=-39+_i%42*3.8,eo.visible=eo.position.x<35,px.forEach((t,n)=>{let i=(_i*.55+n/4)%1;t.position.set(-23+.17*Math.sin(i*7),1.57+i*1.38,-17.6),t.material.opacity=.64*(1-i)})}var xd=[-25.5,-19.5,-13.5].map(e=>({x:e,z:24.5,kind:"sleep"}));Bt(-19.5,.05,24.5,19,.07,7.7,10201491);for(let{x:e,z:t}of xd)Bt(e,.48,t,3.4,.8,5,7820096,.16),Bt(e,.98,t,3.28,.43,4.9,16642520,.18),Bt(e,1.15,t-2.4,3.5,1.9,.35,6965561,.1),Bt(e,1.27,t-1.5,2.55,.32,1.05,xt,.15),Bt(e,1.24,t+.8,3.42,.25,3,6522493,.12),Bt(e,1.39,t+1.8,3.43,.09,.25,xt),we(e,t,3.4,5);Bt(19,.05,24.5,19,.07,8.4,Fe);for(let e=-3;e<=3;e++)for(let t=0;t<3;t++)Bt(19+e*1.85,.1,22+t*2,1.8,.04,1.95,[11826536,9656160,14001011][(e+t+3)%3]);for(let e of[11,27]){Bt(e,1.29,22,1.7,2.48,1.2,wt,.14),we(e,22,1.7,1.2);for(let t of[.78,1.85])Bt(e,t,22.63,1,.9,.14,12953461,.4),Bt(e,t,22.73,.56,.54,.13,wt,.22)}for(let e of[-30,30])for(let t of[-16,-6,16,25])na(Se,e,t),we(e,t,1.6,1.5);for(let e of[-5,5])Bt(e,.56,25,7,1.08,1.85,ee),Bt(e,1.14,25,7.2,.16,2,xt),we(e,25,7.2,2);var yd=[["Nap room",-19.5,24.5],["Music lounge",19,24.5]];for(let[e,t,n]of yd)Mn(add(fe,"span",e,"zone"),t,.15,28.2);ch.push(...yd);var rn=null,Vn=null,dl=e=>Math.round(e/68),Zn=Lt(Se,0,0,0),tt=(...e)=>st(Zn,...e),Ot=14918461,Ne=12142661,Ii=3573386,hh=9940601,gx=5023929,co=[...fe.querySelectorAll(".zone,.mark")].map(e=>({node:e,x:parseFloat(e.style.left)*.68-34,y:1+(16-parseFloat(e.style.top)*.34)/.8,z:0})),ia=[],ji=[],Oe=Math.PI*2;function ye(e,t,n,i=.3,s){let r=add(fe,s?"button":"span",e,s?"gate":"zone");s&&(r.onclick=s),co.push({node:r,x:t,z:n,y:i,zone:dl(t)})}function xn(e,t,n,i,s){let r=n.clone().sub(t);st(e,...t.clone().lerp(n,.5).toArray(),i,r.length(),i,s,0).quaternion.setFromUnitVectors(new Q(0,1,0),r.normalize())}function an(e,t,n=3){tt(e,n*.45,t,.57,n,.57,8409142),tt(e,n,t,2.55,2.2,2.48,5339221,.4),tt(e-.28,n+1,t,1.87,1.7,1.8,7575127,.3),we(e,t,1.8,1.8)}function xx(e,t,n,i){tt(e,.075,t,n+.8,.18,i+.8,xt),tt(e,.18,t,n,.13,i,gx),we(e,t,n,i)}function gr(e,t,n,i,s=.55){ia.push({kind:e,g:t,x:n,z:i,h:s})}for(let e of[-1,1]){let t=e*68;tt(t,-.5,3,68,1,56,e<0?11452039:hh),tt(t,.03,0,68,.09,5.4,15521453),tt(t,.03,3,5.6,.1,54,15521453);for(let n=-31;n<33;n+=3)tt(t+n,.09,0,2.85,.04,4.25,16113594);for(let n of e>0?[-20,-13,-7]:[-20,-13,-7,7,14,22])an(t+e*29,n,2.8+Math.cos(n));for(let n of e>0?[-16,-10]:[-16,-10,10,18,24])an(t-e*29,n);for(let n of[-24,-10,10,24])tt(t+n,1.6,-2.8,.16,3.2,.16,wt),tt(t+n,3.35,-2.8,.67,.86,.67,16768907,.17),tt(t+n,3.86,-2.8,.89,.17,.89,wt)}ye("\u2190 Fun Park",-30,1,4.8,()=>An(-1));ye("Zoo \u2192",30,1,4.8,()=>An(1));ye("Office \u2192",-38,1,4.8,()=>An(0));ye("\u2190 Office",38,1,4.8,()=>An(0));var oe=(...e)=>new Q(...e),fs=Lt(Se,-84,12,-5);for(let e of[-1,1])xn(Zn,oe(-84+e*6,0,-7),oe(-84,12,-6),.56,Ii),xn(fs,oe(0,0,-.6),oe(e*5,-9,-.6),.24,Ot),st(fs,e*5.85,-8.85,0,2.4,1.67,2.8,Fe).rotation.z=e*.56,st(fs,e*6.7,-7.25,0,.18,2.2,.19,ee),st(fs,e*6.7+.67,-6.5,0,1.38,.83,.11,Ne);st(fs,0,-9.64,0,11,1.42,3,8864563);st(fs,0,-9.24,1.51,11,.22,.12,Ot);for(let e=-2;e<=2;e++)st(fs,e*2,-9.77,1.55,.64,.64,.12,wt,.22),gr("ship",Lt(fs,e*2,-8.91,.7),-84+e*2,1.5,.1);ji.push(e=>fs.rotation.z=.89*Math.sin(e*.89));we(-84,-6,23,7);ye("Pirate Ship",-84,2);for(let e of[-95,-90,-85,-80,-75,-70])an(e,-17,2.2);var pl=e=>oe(-52+11*Math.cos(e),1.55+(1-Math.sin(e))*(2.1+1.4*Math.cos(e*3)),-8+6*Math.sin(e));for(let e=0;e<100;e++){let t=pl(e*Oe/100),n=pl((e+1)*Oe/100);xn(Zn,t,n,.45,Ne),e%5===0&&(xn(Zn,oe(t.x,0,t.z),t,.32,Ii),we(t.x,t.z,.65,.65))}we(-52,-8,22,11);tt(-52,.04,-8,22,.08,11,8231527);for(let e=0;e<4;e++){let t=Lt(Se,0,0,0);st(t,0,.65,0,1.82,.96,1.88,e%2?Ot:Ne),st(t,0,1.12,-.63,1.82,.67,.34,xt),ji.push(n=>{let i=1.6+n*.48-e*.265,s=pl(i);t.position.copy(s),t.lookAt(pl(i+.03))}),(e%2===0||e===3)&&gr("coaster",t,-51+e*2,1.5,1.27)}ye("Roller coaster",-51,2);for(let e of[-58,-52,-46])an(e,-9,2),an(e+1.5,-6,1.6);for(let e=0;e<12;e++){let t=-28+e*5;for(let n of[-68,68]){tt(t+n,.42,-21,4.97,.84,1,6916181);for(let i=-1;i<2;i++)tt(t+n+i,.97,-21,.42,.42,.45,[xt,Ne,Ot][(e+i+3)%3])}}tt(-83,.01,16,23,.16,19,14267273);xx(-83,16,18,13);for(let e of[-88,-83,-78])tt(e,.27,16,.11,.04,12,15918778);for(let e=0;e<3;e++){let t=Lt(Se,0,0,0);for(let n of[-1,1])st(t,n*.91,0,0,.53,.05,.12,13102830);ji.push(n=>t.position.set(-89+e*6,.32,16+4.8*Math.sin(n*.54+e))),gr("pool",t,-90+e*6,7.5,.08)}for(let e of[-92,-85,-78])tt(e,1.62,25,.19,3.2,.19,xt),tt(e,3.19,25,4,.45,3.6,Ne),tt(e,3.56,25,2.6,.37,2.2,xt),tt(e,3.9,25,1.35,.34,1.2,Ne),tt(e+2,.36,25,1.7,.45,3.6,xt),tt(e+2,.9,23.61,1.7,.32,1.75,Ii).rotation.x=.74,tt(e+2,.63,25.5,1.55,.12,2.3,Ii),we(e+1,25,3,3);ye("Swimming Pool",-84,23);tt(-53,.17,15,20,.34,14,7572625);we(-53,15,20,14);for(let e=0;e<10;e++)for(let t of[-1,1])tt(-62+e*2,.51,15+t*7,1.98,.68,.65,e%2?Ne:xt);for(let e=0;e<5;e++){let t=Lt(Se,0,0,0),n=[Ne,Ii,Ot,Fe,Cn][e];st(t,0,.24,0,3.48,.53,2.64,wt,.24),st(t,0,.66,0,3.12,.69,2.38,n,.28),st(t,0,1,-.8,1.73,.87,.38,xt),st(t,0,1.16,.75,1,.18,.39,wt),ji.push(i=>{let s=i*.48+e*Oe/5;t.position.set(-53+7*Math.cos(s),.37,15+4*Math.sin(s)+.45*Math.cos(s*4)),t.rotation.y=.48*Math.sin(s)}),gr("cars",t,-60+e*3,6,1)}ye("Bumper Cars",-53,23);for(let e of[-65,-40,-62,-45])an(e,24);for(let e of[46,56,68,78,90]){an(e,-19,3.4),an(e+1.5,-16,2.4);for(let t of[-3,6])if(!(e===68&&t===6)){tt(e,.71,t,5,1.2,1.14,9526072),tt(e,1.45,t-.61,5,.92,.25,8474935),we(e,t,5,1.2);for(let n of[-1.4,1.4])ia.push({kind:"bench",x:e+n,z:t+2,bench:[e+n,t+.35]})}}for(let[e,t,n,i,s]of[[52,-11,18,11,12241032],[78,-11,17,10,13155718],[54,17,19,12,8693095],[84,17,21,12,7384496]]){we(e,t,n,i);for(let r=-i/2;r<=i/2;r++){let a=n*Math.sqrt(1-(r/(i*.58))**2);tt(e,.09,t+r,a,.17,1.1,s,0);for(let o of[-1,1])tt(e+o*a/2,.27,t+r,1,.5+.24*Math.cos(r),1.2,r%3?7636823:11314315,.18)}for(let r of[-1,1])an(e+r*n*.42,t-4,3),na(Zn,e+r*4,t+5)}for(let e=0;e<28;e++){let t=40+e*2;tt(t,.065,8.8+.73*Math.sin(e*.5),2.3,.09,2.5,15125660),tt(t,.065,25+.8*Math.sin(e*.5),2.3,.09,2.6,15125660)}for(let e of[43,63,74,96])for(let t of[11,23])an(e,t,2.35);for(let e=0;e<9;e++)tt(84,.28,13+e,3,.32,.94,ee);for(let e of[82.5,85.5])tt(e,1,17,.16,.15,9,xt);function uh(e,t,n,i){we(e,t,5,3),tt(e,.62,t,5,1.25,2.8,ee);for(let s of[-2,2])tt(e+s,2,t,.18,3,.18,xt);for(let s=-3;s<=3;s++)tt(e+s*.82,3.42,t,.83,.4,3.55,s%2?i:xt).rotation.x=.18;for(let s=-2;s<=2;s++)tt(e+s*.66,1.6,t,.52,.69,.48,s%2?Ot:xt);ye(n,e,t+1.6)}uh(54,14,"Pet caf\xE9",Ii);uh(-62,26,"Popcorn",Ne);uh(-42,20,"Gelato",Ii);tt(-51,.32,-.7,10,.62,1.65,ee);for(let e of[-1,1])tt(-92+e*.74,.68,10,.11,1.3,.14,xt);for(let e=0;e<16;e++)tt(-91+e%5*3.8,.27,11+e*7%11,1.13,.04,.13,10410976);function vi(e,t,n,i,s){let r=Lt(Se,e,0,t),a=n==="giraffe",o=n==="cat",l=n==="dog",c=n==="elephant",h=a?3.5:c?2.6:1.35;r.scale.setScalar(s);let f=(...y)=>st(r,...y),u=[],p=n==="zebra",m=n==="rabbit";if(p)for(let y=-2;y<=2;y++)for(let x of[-1,1])f(y*.54,h,x*.78,.2,1.5,.06,wt).rotation.z=y*.1;f(0,h,0,2.9,1.62,1.54,i,.22);for(let y of[-1,1])for(let x of[-1,1]){let _=Lt(r,y*.97,h,x*.48);u.push([_,y*x]),st(_,0,-h/2,0,c?.78:.42,h,c?.72:.42,i)}let v=a?h+4:h+1;if(a){f(1.04,h+2,0,.91,4,.93,i);for(let y=0;y<5;y++)f(1.04,h+.75*y,.48,.48,.39,.07,9520423);for(let y of[-1,0,1])f(y*.78,h,.8,.52,.68,.08,9851682)}f(1.32,v,0,1.73,1.54,1.68,i,.16),f(2.1,v-.32,.14,.8,.68,1.19,c?i:xt);for(let y of[-1,1])f(1.69,v+.16,y*.851,.21,.24,.07,wt),f(1.02,v+(m?1.4:o?.99:l?.06:c?0:.89),y*.72,c?1.2:.55,c?1.65:m?1.9:l?1.36:.65,.46,l?5453867:i),a&&f(1.4,v+1,y*.4,.16,.65,.17,8799526);let g;c?g=f(2.4,v-1.12,0,.49,2.33,.65,i,.14):f(2.54,v-.18,0,.16,.23,.34,wt);let d=f(-1.69,h+.45,0,.32,1.72,.33,i);d.rotation.z=.65,ji.push(y=>{let x=y*.21+e,_=Math.cos(x),A=Math.abs(_);if(r.position.x=e+Math.sin(x)*1.68,r.position.z=t+.7*Math.cos(x),r.position.y=.18+A*Math.abs(Math.sin(y*3))*(m?.22:.035),r.rotation.y=-Math.atan2(-.7*Math.sin(x),1.68*_),l){let R=y*.027,L=Math.cos(R);r.position.set(96*Math.sin(R),.14,1.07*Math.sin(6*R)),r.position.y=xi(r.position.x,r.position.z)+.06,r.rotation.y=L>0?0:Math.PI,A=Math.abs(L)}d.rotation.x=.62*Math.sin(y*3+e),g&&(g.rotation.z=.22*Math.sin(y*1.7));for(let[R,L]of u)R.rotation.z=L*A*.29*Math.sin(y*3+e)})}vi(49,-10,"giraffe",14984774,.65);vi(55,-10,"giraffe",16039012,.48);vi(76,-11,"elephant",8885395,.74);vi(82,-9,"zebra",xt,.57);vi(0,0,"dog",12287046,.155);vi(55,19,"cat",15575632,.15);vi(59,17,"rabbit",xt,.108);for(let e=0;e<7;e++){let t=Lt(Se,0,.18,0),n=e<3,i=n?15044227:xt,s=n?1.4:.41;if(st(t,0,s*.46,0,.78,.4,.47,i),st(t,.28,s*.71,0,.14,s*.6,.16,i),st(t,.29,s,0,.34,.31,.34,i),st(t,.54,s,0,.25,.12,.21,n?wt:Ot),n)for(let r of[-1,1])st(t,r*.14,.29,0,.05,.58,.05,Ne);ji.push(r=>{t.position.x=(n?79:89)+1.6*Math.sin(r*.35+e),t.position.z=14+e%4*2+Math.cos(r*.35+e),t.rotation.y=r*.35+e})}vi(57,-13,"zebra",xt,.41);vi(78,-8,"elephant",10398381,.39);vi(51,20,"rabbit",13152412,.14);vi(58,20,"cat",6840664,.16);vi(51,-8,"giraffe",16039522,.36);ye("Giraffes",52,-5);ye("Savanna",78,-5);ye("Flamingo pond",84,23);function yx(e){return 2.12*Math.sin((e-41)*.116)+.64*Math.sin((e-51)*.218)}function Os(e){return 45+yx(e)}function ms(e){return Os(e)-6.2}for(let e=0;e<544;e++){let t=-101.75+e*.5,n=Os(t);tt(t,.095,n,.51,.16,12.5,4751237),tt(t,.187,n-.45,.52,.025,8.5,4224638),tt(t,.21,n-6.34,.52,.44,.46,12424808),tt(t,.095,n-7.65,.52,.17,2.28,14928545),tt(t,.14,n+6.23,.52,.32,.4,14992792);for(let i of[-4.8,4.85])tt(t,.206,n+i,.51,.02,.14,6789018);if(e%3===0){let i=e*7.21%10-5;tt(t,.221,n+i,1.15,.025,.1,9615795).rotation.y=-.16*Math.cos(t*.116)}}for(let e=-101;e<130;e+=1.5)Math.abs(e-13.5)>3.2&&we(e,ms(e)+9,1.55,18);for(let e of[-76,-34,0,35,73,116]){let t=ms(e);tt(e,.18,(t+29)/2,2.4,.12,t-29,14599067),tt(e,.37,t+1,4.3,.49,3.36,ee);for(let n of[-1.75,1.75])tt(e+n,.93,t+2.35,.33,1.47,.33,wt),tt(e+n,1.69,t+2.35,.38,.19,.38,xt)}for(let e of[-94,-63,-43,-18,-6,6,22,44,63,86,97]){let t=ms(e)-.48;tt(e,1.55,t,.16,3,.16,wt),tt(e,3.07,t,.64,.79,.64,16766871,.16),tt(e,3.53,t,.9,.19,.9,wt),we(e,t,.2,.2)}for(let e=0;e<5;e++){let t=Lt(Se,0,0,0);st(t,0,.51,0,7.4,.72,1.92,9519404),st(t,0,.9,0,7.55,.14,1.97,Ot);for(let n of[-1,1])st(t,n*4,.89,0,1.44,.45,1.6,ee).rotation.z=.41*n,st(t,n*2.4,1.84,-.66,.12,2,.12,xt);st(t,0,2.99,-.68,5.75,.2,1.45,e?Ne:Ii);for(let n of[-1,1])st(t,-5.3,.11,n*1.24,3,.06,.13,12900812).rotation.y=n*.24;ji.push(n=>{let i=n*.076+1.15+e*Math.PI,s=e===4?116+11*Math.sin(i):(e-1.5)*48+20*Math.sin(i),r=Os(s)+2.38*Math.cos(i);t.position.set(s,.17+.08*Math.cos(n*2),r),t.rotation.y=-Math.atan2((Os(s+.1)-Os(s-.1))*5*20*Math.cos(i)-2.38*Math.sin(i),20*Math.cos(i))});for(let n of[-1,1])gr("boat",Lt(t,n*1.26,1,.52),[-76,-34,0,73,116][e]+n*1.5,ms([-76,-34,0,73,116][e])-1.7,.21)}ye("Chao Phraya",0,39);ye("\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32",-10,46,.6);function _x(e,t,n){let i=n?19:19.35;if(tt(e,.56,t,6.5,1.12,4.4,14010805),we(e,t,6.5,4.4),n){tt(e,9.6,t,3.28,18.4,3.2,4217961);for(let s=0;s<26;s++){let r=1+s*.68;for(let a=0;a<4;a++)for(let o=0;o<8;o++){let l=(o+8*a-s*1.56+64)%32,c=l<5+s%3||l>30,h=a*Math.PI/2,f=(o-3.5)*.56,u=c?1.64:2.18,p=c?s%3===0?11716813:4810617:[8232102,7573656,9547187,10598332][(o+Math.floor(s/6))%4],m=tt(e+f*Math.cos(h)+u*Math.sin(h),r,t+u*Math.cos(h)-f*Math.sin(h),.548,.65,.38,p,0);m.rotation.y=h,c&&s%2===0&&tt(m.position.x,r-.29,m.position.z,.69,.08,.68,xt,0)}}tt(e,18.68,t,4.52,.46,4.49,13226956),tt(e-.78,19.35,t-.44,2.79,.93,2.92,7441302)}}_x(19,71,!0);ye("King Power Mahanakhon",19,74,1.5);tt(0,-.6,51,204,1.18,48,9611126);tt(0,.02,32,204,.06,4,14863007);for(let e=-99;e<100;e+=5)Math.abs(e%17)>4&&Math.abs(e-13.5)>4&&an(e,57+Math.sin(e)*2,2+Math.cos(e)),Math.abs(e%12)>4&&Math.abs(Math.abs(e)-34)>5&&an(e,29,2);for(let e of[-90,-74,-55,-36,36,56,75,91])for(let t=-2;t<=2;t++){let n=3+Math.abs(Math.sin(e+t))*6,i=e+t*3.2;tt(i,n/2,68,3,n,5,t%2?10713697:13416084);for(let s=1;s<n;s++)tt(i,s,70.55,2.44,.44,.12,s%3?5335664:14728580)}for(let e=0;e<6;e++)tt(-14+e*.28,1+e*1.22,65,20-e*1.4,1.22,8,5536130),tt(-14+e*.28,1.57+e*1.22,65,21-e*1.4,.24,8.6,xt);ye("ICONSIAM",-14,71);for(let e of[-35,-33]){xn(Zn,oe(e,.2,34),oe(e,.2,56),.75,ee),xn(Zn,oe(e,0,54),oe(-34,15,54),.47,xt);for(let t=0;t<8;t++)xn(Zn,oe(-34,15-t*.5,54),oe(e,.55,35+2*t),.092,Ot)}ye("Rama VIII Bridge",-34,56);function Qf(e,t,n){let i=0;for(let s=0;s<17;s++){let r=(s<4?6.2-s*.48:4.6*Math.pow((17-s)/13,.8))*n,a=(s<4?.67:.84)*n,o=tt(e,i+a/2,t,r,a,r,s%4===1?14722390:16773327);if(o.rotation.y=Math.PI/4,tt(e,i+a,t,r*.84,.16*n,r*.84,s%3?16044954:9855554),s<12)for(let l of[-1,1])tt(e+l*r*.28,i+a*.5,t+r*.42,.26*n,.44*n,.29*n,s%2?4691854:10765362);i+=a}tt(e,i+1.25*n,t,.21*n,3*n,.21*n,Ot)}tt(0,.28,68,22,.66,9,xt);Qf(0,67,1.12);for(let e of[-1,1])Qf(e*5.7,68,.6),Qf(e*9,68,.38);ye("Wat Arun \xB7 \u0E27\u0E31\u0E14\u0E2D\u0E23\u0E38\u0E13",0,73,1.8);tt(136,-.55,25,68,1.1,100,11241584);tt(136,.025,0,68,.06,7.6,4408909);for(let e=-3;e<=3;e++)tt(136,.085,e,3.8,.05,.52,xt);for(let e=103;e<170;e+=2){for(let t of[-1,1])tt(e,.11,t*3.84,2,.21,.35,e%4===1?Ne:xt),tt(e,.074,t*4.48,1.92,.09,.8,14404014);e%4===1&&tt(e,.07,0,2,.04,.12,16761684)}function bl(e,t,n){tt(e,t,n,.78,1,.77,15021856,.24);for(let i of[-1,1])tt(e,t+i*.5,n,.43,.13,.4,Ot);tt(e,t-.76,n,.11,.45,.11,Ot)}function gn(e,t,n,i,s,r,a,o,l){let c=document.createElement("canvas");c.width=Math.ceil(s*70),c.height=Math.ceil(r*70);let h=c.getContext("2d"),f=c.width,u=c.height;h.fillStyle=o,h.fillRect(0,0,f,u),h.strokeStyle=l,h.lineWidth=4,h.strokeRect(6,6,f-12,u-12),h.textAlign="center",h.textBaseline="middle",h.fillStyle=h.shadowColor=l,h.shadowBlur=5,a.forEach((v,g)=>{h.font="bold "+Math.min(u/a.length*.77,f*.75)+'px "Leelawadee UI","Microsoft JhengHei",sans-serif',h.fillText(v,f/2,u*(g+.54)/a.length,f*.92)});let p=new Xr(c);p.colorSpace=Nn;let m=new Be(new Ls(s,r),new Bn({map:p,side:ni}));return m.position.set(t,n,i),m.rotation.x=-.38,e.add(m),m}var vx=[["\u0E19\u0E49\u0E33\u0E0A\u0E32","\u8336\u838A","\u8336\u8449\u884C","#096353","#faffbb"],["\u0E2B\u0E49\u0E32\u0E07\u0E17\u0E2D\u0E07","\u91D1\u884C","\u91D1\u9280\u6A13","#a41217","#ffe269"],["\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32","\u85E5\u623F","\u4E2D\u85E5\u884C","#15504f","#83ffe4"],["Wacoal","\u83EF\u6B4C\u723E\u5167\u8863\u5C08\u8CE3\u5E97","\u83EF\u6B4C\u723E","#9b254e","#fff1ee"],["\u0E15\u0E34\u0E48\u0E21\u0E0B\u0E33","\u9EDE\u5FC3","\u5927\u9152\u6A13","#b62316","#ffebb0"],["\u0E01\u0E4B\u0E27\u0E22\u0E08\u0E31\u0E4A\u0E1A","\u7CBF\u6C41","\u8001\u5B57\u865F","#163661","#ffe698"],["\u0E01\u0E32\u0E41\u0E1F","\u5496\u5561","\u5496\u5561\u5E97","#7b1717","#ffe994"]];for(let[e,[t,n,i,s,r]]of vx.entries()){let a=109+e*9,o=[10,14,11,12,14,10,13][e],l=[10373181,2517344,12024903,10768488][e%4];tt(a,o/2,-17,8.94,o,8,[14600101,13142889,9809827,15191480][e%4]),we(a,-16,9,10);for(let f=6.4;f<o-.6;f+=3.25){for(let u of[-2.7,0,2.7])if(tt(a+u,f,-12.91,2.18,2.4,.22,4470838),tt(a+u,f,-12.75,1.9,2,.1,e+u>3?16763508:4677736),tt(a+u,f,-12.61,.11,2.2,.15,xt),u&&e%2===0)for(let p of[-1,1])tt(a+u+p*.95,f,-12.57,.43,2.22,.22,l);tt(a,f-1.19,-12.48,9,.22,1.5,xt);for(let u=-4;u<=4;u++)tt(a+u,f-.7,-11.8,.08,.96,.1,wt);tt(a,f-.24,-11.8,8.6,.09,.1,wt)}tt(a,o,-17,9.05,.38,8.6,xt);for(let f of[-3,-1,1,3]){tt(a+f,2,-12.85,1.91,3.9,.43,f===1?wt:16757585),tt(a+f,3.76,-11.4,2.04,.25,2.7,f===1||f===-3?l:xt).rotation.x=.26;for(let u=0;u<3;u++)tt(a+f,.65+u*.62,-12.52,1.89,.12,.3,ee)}for(let f of[-4,4])tt(a+f,2,-10.32,.36,4,.41,xt);gn(Se,a,4.88,-10.2,8.45,1.93,[t+"  "+n],s,r);let c=a-3.16,h=8.8+e%3*.66;tt(c,h,-10.56,1.65,6,.42,l),gn(Se,c,h,-9.26,1.7,6,[...i],s,r);for(let f of[-3,3])bl(a+f,3,-9.7)}for(let e of[106,125,147,167])if(tt(e,3.4,-6,.23,6.8,.25,wt),tt(e,6.75,-5,.22,.17,2.3,wt),tt(e,6.65,-4,.78,.2,.69,16767628),e<167)for(let t of[0,.3,.51])for(let n=0;n<8;n++){let i=s=>oe(e+s*(e===125?22:20),6+t-.75*Math.sin(s*Math.PI),-6);xn(Zn,i(n/8),i((n+1)/8),.055,wt)}for(let[e,t]of[113,129,145,161].entries()){let n=-6.5;we(t,n,3.8,1.6),tt(t,.84,n,3.8,1.23,1.52,11054250);for(let i of[-1,1])tt(t+i*1.37,.42,n+.73,.83,.83,.24,wt,.32),tt(t+i*1.37,.42,n+.88,.46,.46,.08,xt,.17),tt(t+i*1.74,2,n,.09,2.8,.09,wt);tt(t,3.26,n,4.23,.2,2,e%2?1476480:11612707),tt(t,3.1,n+.85,3.25,.13,.12,16772521);for(let i=-2;i<=2;i++)tt(t+i*.61,1.61,n,.53,.36,.74,xt,.12),tt(t+i*.61,1.84,n,.42,.18,.5,i%2?Ot:Ne,.08);gn(Se,t,1.02,n+.82,3.52,.9,[["\u0E02\u0E49\u0E32\u0E27\u0E21\u0E31\u0E19\u0E44\u0E01\u0E48","\u0E2B\u0E21\u0E39\u0E1B\u0E34\u0E49\u0E07","\u0E1C\u0E31\u0E14\u0E44\u0E17\u0E22","\u0E1A\u0E31\u0E27\u0E25\u0E2D\u0E22"][e]],"#8d1e20","#fff5b5")}for(let e of[115,157])for(let t of[12,19]){tt(e,1,t,3,.25,2,12698555),tt(e,.5,t,.22,1,.22,wt);for(let n of[-1,1])tt(e+n*2,.44,t,.88,.84,.85,12922920),tt(e+n*.7,1.23,t,.65,.24,.62,xt,.1);we(e,t,4.8,2)}for(let e of[108,122,150,164]){an(e,21,3),an(e,8,2);for(let t of[-1,1])tt(e+t*3.4,2,14,.25,4,.25,ee);for(let t=-3;t<=3;t++)tt(e+t,4,14,1,.4,4,t%2?xt:Ne);tt(e,.7,15,7,1.4,2,ee),we(e,14,7,4);for(let t=-3;t<=3;t++)tt(e+t*.8,1.64,15,.67,.56,.71,[Ne,Ot,hh][t+3>>1]||xt,.2)}for(let e of[129,143])tt(e,4,18,.94,8,1,Ne),tt(e,.6,18,1.8,1.2,1.8,xt),we(e,18,1.5,1.5);for(let e=0;e<3;e++){tt(136,6+e*1.2,18,19-e*3,.51,4-e*.7,2253916),tt(136,5.7+e*1.2,18,19-e*3,.18,4-e*.7,Ot);for(let t of[-1,1])tt(136+t*(9-e*1.5),6.42+e*1.2,18,2,.55,4-e*.7,2253916).rotation.z=.44*t}gn(Se,136,5.15,20,10,2,["\u0E40\u0E22\u0E32\u0E27\u0E23\u0E32\u0E0A  \u2022  \u8000\u83EF\u529B\u8DEF"],"#942320","#ffdb83");for(let e=108;e<=164;e+=4)xn(Zn,oe(e,5.7+Math.cos(e*.21),24),oe(e+4,5.7+Math.cos((e+4)*.21),24),.065,wt);for(let e=108;e<=164;e+=4)bl(e,5+Math.cos(e*.21),24);var Qr=new Map;function Mx(e,t){let n=e+":"+t;if(Qr.has(n))return Qr.get(n);let i=(Math.imul(e,2654435761)^Math.imul(t+1,2246822519))>>>0;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i>.5*4294967296}let r=s(),a=s(),o=s()?-335:-283,l=[[150,1.65],[136,1.65],...r?[[68,0],[68,31.5]]:[[136,31.5]],[0,31.5],[-68,31.5],...a?[[-68,0],[-135.75,0],[-135.75,31.5]]:[],[-138,31.5],[-149,25.5],[-170,25.5],[-184,26.9],[o,26.9],[o-2.2,25.4],[o,23.75],[-184,23.75],[-170,25.5],[-149,25.5],[-138,31.5],...a?[]:[[-135.75,31.5],[-135.75,0],[-68,0],[-68,31.5]],[0,31.5],...r?[[136,31.5]]:[[68,31.5],[68,0],[127,0]],[136,-1.65],[162,-1.65],[164,0],[162,1.65],[150,1.65]],c=new Za,h=u=>oe(u[0],0,u[1]),f=h(l[0]);for(let u=1;u<l.length-1;u++){let p=h(l[u-1]),m=h(l[u]),v=h(l[u+1]),g=Math.min(3.1,m.distanceTo(p)*.42,m.distanceTo(v)*.42),d=m.clone().lerp(p,g/m.distanceTo(p)),y=m.clone().lerp(v,g/m.distanceTo(v));c.add(new qr(f,d)),c.add(new jr(d,m,y)),f=y}return c.add(new qr(f,h(l.at(-1)))),c.getLength(),Qr.size>8&&Qr.delete(Qr.keys().next().value),Qr.set(n,c),c}function _d(e,t,n){let i=t/174+n/3,s=Math.floor(i),r=i-s,a=Mx(s,n),o=a.getPoint(r),l=a.getPoint(Math.min(.99999999,r+42e-5)),c=Math.atan2(o.z-l.z,l.x-o.x),h=Math.cos(c)*2,f=-Math.sin(c)*2;o.x>-135&&o.x<99&&o.z>30&&(o.z+=1.24*Math.cos(c)*Math.min(1,(o.x+135)/6,(99-o.x)/6,(o.z-30)/1.5));let u=xi(o.x+h,o.z+f),p=xi(o.x-h,o.z-f);e.position.set(o.x,Math.max(xi(o.x,o.z),(u+p)*.5)+.055,o.z),e.rotation.set(0,c,Math.atan2(u-p,4),"YXZ")}var ol=14477284,bx=1333165;for(let e=0;e<3;e++){let a=function(o,l,c,h,f,u){let p=new Be(new Ns(h,h,f,16),Tn[u]??=new si({color:u}));return p.rotation.x=Math.PI/2,p.position.set(o,l,c),t.add(p),p},t=Lt(Se,0,0,0),n=Lt(t,0,0,0),i=[bx,1472088,12398904][e],s=(...o)=>st(t,...o),r=(o,l,c=.09,h=ol)=>xn(t,oe(...o),oe(...l),c,h);for(let[o,l]of[[-1.65,-1.07],[-1.65,1.07],[2.47,0]]){a(o,.58,l,.59,.45,1645607),a(o,.58,l+.24,.35,.04,ol),a(o,.58,l+.27,.19,.06,i);for(let c=0;c<7;c++){let h=.1+c*.48;s(o+.68*Math.cos(h),.58+.68*Math.sin(h),l,.36,.1,.62,i).rotation.z=h-Math.PI/2}}s(-.53,.67,0,4.19,.2,2.36,ol),s(-1.56,1.11,0,2.24,.76,2.55,i,.15);for(let o of[-1,1]){for(let l=0;l<3;l++)s(-1.57,1.16+.13*l,o*1.29,2.1,.104,.07,[Ne,xt,Ot][l]);r([-2.6,.75,o*1.22],[-2.6,3.55,o*1.18]),r([1.96,1.65,o*.85],[1.38,3.5,o*1.12],.13),r([-2.58,1.67,o*1.22],[-.52,1.67,o*1.22]),r([-.52,1.67,o*1.22],[-.52,.7,o*1.22]),s(-2.62,1.19,o*1.06,.2,.38,.25,16728869)}s(-2.39,1.89,0,.42,1.17,2.28,12464429,.16),s(-1.64,1.48,0,1.6,.24,2.22,16039223),s(.48,1.12,0,1.01,.91,1.1,wt),s(.48,1.64,0,1.18,.21,1.23,11417904),s(1.77,1.58,0,.97,1.24,1.86,i,.22).rotation.z=.26,s(2.24,1.78,0,.26,.31,1.78,Ot);for(let o of[-1,1])s(2.34,1.75,o*.67,.23,.34,.38,16774591,.11);a(2.02,1.77,.97,.25,.08,16772500),r([2.47,.55,.25],[1.58,2.28,.25],.13),r([1.62,2.22,-.74],[1.62,2.22,.74],.12,wt);for(let o of[-1,1])r([1.68,2,o*.78],[1.94,2.55,o*1.18]);a(1.94,2.58,1.18,.17,.1,ol);for(let o=-3;o<=3;o++){let l=3.95-.05*o*o;st(n,-.58,l,o*.37-.37,4.49,.18,.44,1587056,.08),s(1.68,l,o*.37-.37,.09,.2,.43,Ot)}for(let o=0;o<3;o++)st(n,-.58,3.42+o*.097,.93,4.56,.097,.1,[Ne,xt,Ot][o]);s(.84,4.21,-.12,1.12,.47,.55,16760878),gn(t,.84,4.22,.18,1.13,.47,["TAXI"],"#ffca32","#27190d"),ji.push(o=>{_d(t,o,e),n.scale.z=bn.some(l=>l.ride?.g?.parent===t&&l.owner?.action==="tuk")?.48:1,n.position.z=(t.rotation.y>1.57||t.rotation.y<-1.57?1:-1)*(1-n.scale.z)*1.65}),gr("tuk",Lt(t,-1.48,1.59,.42),115+e*20,5,.04)}ye("Tuk-tuk",136,4);var Go=Lt(Se,0,0,0);{let e=Lt(Go,0,4,0),t=1476727,n=5356689,i=16769957,s=16741952,r=(u,p,m,v,g,d,y,x,_=.12)=>st(u,p,m,v,g,d,y,x,_);r(e,0,0,0,5,3.65,3.1,t,.48),r(e,.55,-1.15,0,3.94,1.65,2.92,i,.4),r(e,1.84,1.53,0,2.38,3.9,2.42,n,.38).rotation.z=.25,r(e,2.75,1.42,0,.77,3,2.12,i,.29).rotation.z=.25;let a=Lt(e,2.35,3.43,0);r(a,0,.17,0,3.29,2.88,3.45,t,.43),r(a,1.81,-.05,0,2.55,1.57,3.17,n,.3),r(a,1.39,-1.05,0,3.2,.59,2.95,wt),r(a,1.28,-1.49,0,3.36,.62,3.04,i,.23);let o=[],l=[];for(let u of[-1,1]){r(a,.56,.58,1.71*u,1.17,1.22,.23,xt,.11),r(a,.74,.57,1.85*u,.63,.83,.12,wt),r(a,.89,.79,1.93*u,.21,.23,.06,16777215),r(a,.4,1.29,1.69*u,1.41,.26,.39,n).rotation.z=-.14,r(a,2.7,.66,u,.44,.27,.4,Cn),r(a,-.62,-.3,u*1.73,.61,.29,.12,16749925);for(let v=0;v<4;v++)r(a,.67+v*.67,-.91,u*1.47,.33,.43,.25,xt,.05);let p=Lt(e,-.7,-.47,u*1.39);o.push(p),r(p,0,-.49,0,1.87,2.5,1.08,t,.29),r(p,-.32,-2,0,1.1,1.97,.92,n),r(p,.23,-3.02,0,2.37,.86,1.21,t);for(let v=-1;v<=1;v++)r(p,1.48,-3.12,v*.4,.52,.44,.31,i);let m=Lt(e,1.94,.14,u*1.45);l.push(m),r(m,.21,-.44,0,.62,1.34,.58,t),r(m,.82,-.84,0,1.21,.51,.6,n);for(let v=0;v<2;v++)r(m,1.46,-.8,.31*v-.15,.34,.33,.22,i);for(let v=0;v<3;v++)r(e,-1.72+v*.84,.81,u*1.56,.49,.59,.1,n)}for(let u=0;u<3;u++)r(a,-1.25+u*.77,1.57,0,.76,.79,.6,u===1?Ot:s).rotation.z=.78;let c=Lt(e,-2,.16,0);for(let u=0;u<6;u++){let p=2.4-u*.37,m=-.46*u+.088*u*u;r(c,-u*.88,m,0,1.2,p,p,t),r(c,-u*.88,m+p*.5,0,.71,.71,.54,u%2?s:Ot).rotation.z=.78}r(e,-.71,1.85,0,3.24,.4,3.4,Ot),r(e,-.71,2.1,0,3.13,.36,3.21,9973319);for(let u of[-1,1])r(e,-.74,1.46,u*1.66,2.58,.97,.18,9973319),r(e,-.74,1.4,u*1.78,.56,.56,.15,Ot).rotation.z=.785,gr("dino",Lt(e,-.69+u*.91,1.57,u*.42),136+u*2,0,0);ye("Dino Express",136,0);let h=co.at(-1),f=[];for(let u=0;u<3;u++){let p=Lt(Se,0,0,0),m=new Bn({color:[16762419,16729723,5764863][u]});for(let v=0;v<24;v++){let g=r(p,0,0,0,.145,.44,.15,xt,0);g.material=m,g.rotation.z=v*Oe/24}f.push(p)}ji.push(u=>{_d(Go,u*.54+23,4);let p=u*4.25,m=Math.sin(p);e.position.y=4+.13*Math.abs(m),a.rotation.z=.065*Math.sin(p*.5),c.rotation.y=.26*m,o.forEach((x,_)=>{let A=_?1:-1;x.rotation.z=A*.38*m,x.position.y=-.47+.46*Math.max(0,A*Math.cos(p)),l[_].rotation.z=-A*.27*m});let{x:v,y:g,z:d}=Go.position;h.x=v,h.y=g-.73,h.z=d+1.1,window.positionRide?.(h);let y=bn.filter(x=>x.kind==="dino"&&x.owner?.action==="dino");f.forEach((x,_)=>{if(x.visible=y.length>0,!x.visible)return;let A=(u/1.95+_/3)%1;y[_%y.length].ride.g.getWorldPosition(x.position),x.position.y+=3.4+Math.min(1,A*4)*2.85,x.position.x+=(_-1)*2.38*Math.min(1,A*4);let L=Math.max(0,(A-.25)/.75);x.scale.setScalar(1-L*L),x.children.forEach((O,S)=>{O.visible=L>0||S===0;let M=(S%2?2.55:1.65)*Math.sqrt(L);O.position.set(-Math.sin(O.rotation.z)*M,Math.cos(O.rotation.z)*M-1.55*L*L,0)})})})}function vd(e){let t=fe.getBoundingClientRect(),n=new ko;return n.setFromCamera({x:2*(e.clientX-t.left)/t.width-1,y:1-2*(e.clientY-t.top)/t.height},he),n.intersectObject(Go,!0).length>0}var sa=[-34,34,102],cr=(e,t)=>Math.max(0,1-(e/t)**2);function xi(e,t){if(e<=-55&&e>=-70&&Math.abs(t-118.5)<4)return .4+2*Math.sin(Math.PI*(-55-e)/15);if(e>=51&&e<=70&&Math.abs(t-106.5)<2.5&&window.twSite?.("ali"))return .59+4.3*cr(e-58,7);if(Math.abs(e-13.5)<3&&Math.abs(t-46.5)<13.5)return .14+1.95*cr(t-46.5,13.5);if(Math.abs(e-135)<3.2&&Math.abs(t-45)<12)return .14+1.95*cr(t-45,12);if(Math.abs(e+169.5)<5.5&&Math.abs(t-25.5)<2.7)return .17+.97*cr(e+169.5,5.5);for(let n of[-102,...sa])if(Math.abs(e-n)<5.5&&(Math.abs(t)<2.7||Math.abs(t-31.5)<2.7||Math.abs(t+25.5)<2.7))return .17+.97*cr(e-n,5.5);return .09}function Bs(e,t,n,i,s){let r=(o,l,c)=>n?oe(e+c,l,t+o):oe(e+o,l,t+c),a=o=>n?.14+1.95*cr(o,i):.17+.97*cr(o,i);for(let o=-i;o<i;o+=.5){let l=a(o+.25);tt(...r(o+.25,l-.13,0).toArray(),n?5.6:.485,.24,n?.485:5.6,Math.round(o*2)%2?12683356:14131822,0);for(let c of[-1,1]){let h=c*2.62;for(let f of[.18,1])xn(Zn,r(o,a(o)+f,h),r(o+.5,a(o+.5)+f,h),f===1?.15:.23,s);Math.round((o+i)*2)%3===0&&(tt(...r(o,a(o)+.57,h).toArray(),.18,1.22,.18,s),tt(...r(o,a(o)+1.21,h).toArray(),.26,.16,.26,Ot))}}for(let o of[-1,1])for(let l of[-1,1]){let c=r(o*(i-1),a(i-1),l*2.65);tt(c.x,c.y+1.1,c.z,.28,2.3,.28,s),tt(c.x,c.y+2.34,c.z,.66,.86,.66,n?16737080:16767625,.14),tt(c.x,c.y+2.83,c.z,.81,.16,.81,s),tt(c.x,c.y+3,c.z,.24,.21,.24,Ot)}}for(let e of sa){tt(e,.095,5,5.65,.16,59,4224638,0);for(let t of[-1,1])tt(e+t*2.92,.16,5,.28,.35,59,14728847,0);for(let t=0;t<50;t++){let n=t*1.16-23,i=e+1.76*Math.sin(t*4.8);tt(i,.189,n,.84,.016,.09,8632497,0),t%4===0&&Math.abs(n)>5&&n<27&&(tt(i,.205,n,.74,.045,.63,7574618,.17),tt(i,.29,n,.32,.13,.32,t%8?xt:16755637,.06))}Bs(e,0,!1,5.5,e===102?Fe:e>0?2712146:8930865),Bs(e,31.5,!1,5.5,7491898)}Bs(135,45,!0,12,10628134);tt(136,.013,31.5,67,.065,5,15451793);tt(136,.02,64,67,.08,22,10253145);for(let e=0;e<34;e++)tt(103+e*2,.06,64,1.95,.05,22,e%2?12291429:12555372,0);for(let e of[109,118,126,144,152,161]){let t=[12071466,1665113,13732647][e%3];for(let n of[29,60]){we(e,n,5.5,3),tt(e,.72,n,5.4,1.44,2.6,ee);for(let i of[-1,1])tt(e+i*2.42,2,n,.18,4,.18,wt);for(let i=-3;i<=3;i++){tt(e+i*.82,3.56,n,.84,.25,3.38,i%2?t:xt).rotation.x=.17,tt(e+i*.82,3.1,n+1.62,.82,.49,.14,i%2?t:xt);for(let s of[-1,1])tt(e+i*.64,1.66,n+s*.46,.55,.51,.68,[16366147,14439734,8629334,xt][(e+i+s)%4],.14)}bl(e-2,2.52,n+1.45),n===60&&gn(Se,e,1,n+1.48,4.56,.98,[["\u0E42\u0E23\u0E15\u0E35","\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E2B\u0E21\u0E39\u0E2A\u0E30\u0E40\u0E15\u0E4A\u0E30","\u0E1B\u0E32\u0E17\u0E48\u0E2D\u0E07\u0E42\u0E01\u0E4B","\u0E02\u0E19\u0E21\u0E44\u0E17\u0E22","\u0E19\u0E49\u0E33\u0E25\u0E33\u0E44\u0E22"][[109,118,126,144,152,161].indexOf(e)]],"#752023","#ffe792")}}for(let e of[109,121,149,161]){an(e+4,72,2.5),an(e+3,55,2.4),tt(e,1,68,4,.22,2,xt),tt(e,.52,68,.3,1,.3,wt),we(e,68,4,2);for(let t of[-1,1])tt(e+t*1.1,.43,69.6,1,.8,1,Ne),ia.push({kind:"bench",x:e+t*1.1,z:71,bench:[e+t*1.1,69.6]})}for(let e=0;e<12;e++){let t=105+e*5,n=i=>oe(i,5.8+Math.cos(i*.31),66);xn(Zn,n(t),n(t+5),.063,wt),bl(t,n(t).y-.64,66)}for(let e=0;e<16;e++){let t=143+e*1.55,n=Os(t)+Math.sin(e*2.7)*3.6;tt(t,.28,n,1,.1,.84,4351827,.12);for(let i=0;i<5;i++)tt(t+.29*Math.cos(i*Oe/5),.41,n+.28*Math.sin(i*Oe/5),.34,.26,.32,e%2?15762294:15974228,.1);tt(t,.67,n,.15,.38,.15,16773289),tt(t,.24,n+.91,.17,.025,.56,14986849)}for(let e of[111,121,149,159])for(let t of[-1,1]){let n=e+t*3;tt(n,.7,35,4,.48,1.3,ee),tt(n,1.26,34.46,4,.84,.17,9195831),we(n,35,4,1.4)}for(let e of[127,143]){an(e,70,3);for(let t=0;t<5;t++)na(Zn,e+1.2*t-2.4,72)}gn(Se,135,3.6,62,9,2,["\u0E15\u0E25\u0E32\u0E14\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19","\u591C \u5E02"],"#77202a","#ffda8b");for(let e of[-1,1])tt(135+e*4.5,2.4,62,.19,4.8,.19,Ne);ye("Night Market \u2193",135,27,.45,()=>An(4));ye("\u2191 Chinatown",135,53,.5,()=>An(3));tt(-136,-.52,25,68,1,100,13284249);tt(-136,.025,0,68,.06,6,15654082);for(let e=0;e<9;e++){let t=e<5,n=t?-162+e*13:-158+(e-5)*15+(e<7?-1.5:1.5),i=t?-13:17,s=[Fe,3302497,8673603,5061475,11826754,3626601,11890283,6637137,2565681][e],r=t?11.6:13,a=e===8?8:5.5+e%3*.55;we(n,i,r,8),tt(n,a/2,i,r,a,8,s);for(let o of[-1,1])tt(n+o*r*.31,2.2,i+4,r*.31,3.9,.3,e===8?6705460:16767386),tt(n+o*r*.31,.53,i+4.5,r*.29,.73,1,xt),tt(n+o*r*.31,1.72,i+4.56,1.05,1.44,.62,o===1?s:Ot),tt(n+o*r*.31,2.93,i+4.57,.87,.91,.72,xt,.2),tt(n+o*r*.46,2.4,i+4.23,.26,4.8,.55,Ot);tt(n,2,i+4.1,2.35,4,.28,wt),tt(n,2,i+4.3,.12,4,.1,Ot);for(let o=-4;o<=4;o++)tt(n+o*r/9,4.46,i+4.8,r/9,.22,1.83,o%2?s:xt).rotation.x=.2;tt(n,a,i,r+.38,.29,8.35,e===8?Ot:xt);for(let o=-3;o<=3;o++)tt(n+o*r/8,a+.2,i,r/8-.09,.19,6.9,e===8?5190437:s,0);for(let o of[-1,1]){for(let l=-1;l<=1;l++)tt(n+o*(r*.5-.55),a+.38,i+l*1.85,.82,.54,1.82,dr,.14);tt(n+o*1.36,2.17,i+4.33,.15,4.34,.15,xt)}if(e===8)for(let o=-2;o<=2;o++)tt(n+o*.85,a+.84,i,1,.66,1,Ot).rotation.y=.785;else{let o=["01  /  ATELIER","02  /  DENIM","03  /  SOLES","04  /  MASKS","05  /  OBJECTS","06  /  TECH","07  /  HAIR","08  /  COSTUME"][e],l=gn(Se,n,a+.39,i,7.8,2.4,[o],"#29221d","#f4dcac");l.rotation.x=-Math.PI/2}ye(window.shopNames[e],n,i+4.46,5.65,()=>window.club.storeView(e)),co.at(-1).node.classList.add("boutique")}for(let e of[-159,-145,-127,-112])an(e,6),tt(e,.54,9,5,.95,1.19,ee),we(e,9,5,1.2),ia.push({kind:"bench",x:e,z:10.5,bench:[e,9]});for(let e=-164;e<-106;e+=4)tt(e,.082,0,2.7,.035,2.7,13676168).rotation.y=.785;tt(-102,.04,2,5,.13,49,4685699);Bs(-102,0,!1,5.5,Fe);ye("Shopping \u2190",-98,0,4,()=>An(5));ye("Fun Park \u2192",-106,0,4,()=>An(-1));tt(-136,.02,45,68,.08,30,hh);for(let e=-165;e<-106;e+=6)Math.abs(e+135)>3&&an(e,35,2.6);we(-136,39,20,1);tt(-136,2.8,39,20,5.6,1,ee);tt(-136,2.9,39.6,19,5,.3,xt);for(let e=-6;e<=6;e++)tt(-136+e*1.34,2.4+Math.sin(e),39.85,1.1,1.4,.13,[Fe,Ot,Ii][(e+6)%3]).rotation.z=Math.sin(e)*.23;ye("Appreciation Wall",-136,40,5.3,()=>window.club.wall());ye("Wall \u2193",-136,26,.3,()=>Ye(-136,-23,58));ye("Event Room \u2197",-136,4,.32,()=>document.getElementById("room").click());var sd=-169.5;function wx(){function i(a,o,l,c){tt(a,.073,o,l,.08,c,15255965,0);for(let h of[-1,1])tt(a,.121,o+h*(c/2-.19),l,.035,.21,12026196,0)}function s(a,o){tt(a,1.26,o,.18,2.52,.18,wt),tt(a,2.64,o,.64,.87,.64,16768390,.09),tt(a,3.14,o,.89,.17,.89,Fe),tt(a,3.3,o,.28,.22,.28,Ot)}function r(a,o,l,c){tt(a,.154,o,c,.064,l,4224638,0);for(let h of[-1,1])tt(a+h*c/2,.18,o,.38,.27,l,14003579);for(let h=1;h<l;h+=2.4)tt(a+Math.sin(h)*c*.24,.195,o-l/2+h,1.12,.018,.13,8830656,0)}for(let a of[-136,-68,0,68,136]){tt(a,-.62,-33,68,1.18,22,8623723,0),i(a,-25.5,68,4.5);for(let o of[-1,1]){let l=a+o*15;tt(l,.015,-35.6,26,.15,10,6651736);let c=a===0||a===136||a===-136&&o===1;if(c){tt(l,.12,-35.6,23,.1,7,a===136?10967101:11517816);for(let h of[-1,1]){tt(l+h*6,.36,-35,8,.5,2.9,4417613,.24);for(let f=-3;f<=3;f++)tt(l+h*6+f,.69,-35+.5*Math.sin(f),.76,.38,.78,[16767382,16752261,xt][(f+3)%3],.11)}for(let h=-2;h<=2;h++)tt(l,.24,-35+h*1.65,2.45,.13,1.4,15390894)}else tt(l,.12,-35.6,23,.1,7,4224638);for(let h=-3;h<=3;h++){let f=l+h*3.3;c||tt(f,.19,-35+Math.sin(h+l)*1.8,1.8,.026,.16,9615795),h%2===0&&(an(f,-41,2.6+.64*Math.sin(f)),an(f,-30,2.35+.5*Math.cos(f))),!c&&h%3===0&&(tt(f,.22,-34,1.2,.12,1,8431210,.12),tt(f,.38,-34,.46,.26,.46,16759964))}for(let h of[-1,1])s(l+h*8,-28.2)}for(let o=-1;o<=1;o++)tt(a+o*1.9,.14,-25.5,1.23,.07,1.23,12026196).rotation.y=.785}for(let a of[...sa,-102])r(a,-33,22,5.65),Bs(a,-25.5,!1,5.5,4743762);r(-102,49,58,5.6),Bs(-102,31.5,!1,5.5,Fe),r(sd,17,122,5.4),Bs(sd,25.5,!1,5.5,3495003),tt(136,.042,17.8,5.6,.08,26.4,6707022);for(let a of[133.3,138.7])tt(a,.092,17.8,.15,.06,26.4,15780756);for(let a=7;a<30;a+=3)tt(136,.096,a,.13,.04,1.46,15980446);for(let a of[-68,0,68,136])i(a,31.5,59,5.2);i(-130,31.5,47,5.2),i(-155.5,25.5,19,5.2);for(let a=0;a<=11;a++){let o=-149+a,l=25.5+6*a/11;tt(o,.088,l,1.1,.09,5.7,15255965,0);for(let c of[-1,1])tt(o,.15,l+c*2.65,1.18,.046,.19,12026196).rotation.y=-.499}for(let a of[-135.75])tt(a,.073,13,3.6,.08,26,15255965),tt(a,.08,28.5,3.6,.08,7,15255965);tt(-135.75,.088,34,3.6,.1,6,15255965);for(let a of[-161,-153,-135,-124,-113,-91,-72,-49,-23,21,49,77,94,115,155])s(a,a<-145?28.5:34.25);for(let a of[-158,-120,-85,-58,52,86,119,151]){let o=a<-145?25.5:31.5;for(let l of[-1,1]){let c=tt(a,.157,o+l*.54,1.67,.06,.25,9259312,0);c.rotation.y=-l*.68}}for(let a of[-161,-110])tt(a,.12,36,3.4,.14,12,15255965);for(let a of[-329,-306,-285,-242,-202,-190,-177]){tt(a,.083,21.5,3.3,.11,6,15255965);for(let o of[-1,1])tt(a+o*1.7,.16,21.5,.17,.23,6,Ot)}for(let a of[-308,-222])tt(a,.09,30,4,.12,7,15255965);ye("\u2190 Playground",-162,25.5,2.6,()=>Ye(-186,-12,57)),ye("Riverwalk \u2192",-114,31.5,2.6,()=>Ye(-80,-18,74)),ye("\u2190 Shops",-92,31.5,2.6,()=>Ye(-128,-14,72)),ye("Shopping \u2192",-181,25.5,2.6,()=>An(5))}wx();var Pi={ramen:["Magical Ramen Shop","ORDER RAMEN!",-35,91,5],fortune:["Lucky Shrine","DRAW YOUR FORTUNE",0,91,3],onsen:["Japanese Onsen","SOAK & RELAX",35,91,6],sushi:["Sushi Express","LET\u2019S EAT SUSHI!",-35,111,5],picnic:["Sakura Garden","RELAX UNDER THE SAKURA",0,111,6],taiko:["Taiko Festival","LET\u2019S PLAY TAIKO!",35,111,4],capsule:["Gachapon Station","TURN & SURPRISE!",-35,131,3],bullet:["Shinkansen Express","BOARD SHINKANSEN!",0,131,8],dohyo:["Sumo Championship","JOIN SUMO!",35,131,2]};{Bs(13.5,46.5,!0,13.5,11938336),ye("Little Japan \u2193",20,34,1,()=>An(12)),ye("Office \u2191",20,60,.6,()=>An(0)),tt(13.5,.036,69,5.6,.12,18,14005900);for(let[e,[,,t,n]]of Object.entries(Pi))e!=="bullet"&&we(t,n-3,22,10)}var jn=Lt(Se,0,0,0),cs=[],th=[],Wo=[],Md=[],eh=!1,nh=!1,rd=0,bd,ml=0;function Sx(){if(eh)return;eh=!0;let e=Lt(jn,0,0,0),t=(...w)=>st(e,...w),n=12006696,i=2373200,s=8865582,r=16773070,a=7905892,o=12937280,l=new Bn({color:16760423}),c=(w,P,H)=>{t(w,P,H,.76,1.12,.76,n,.22).material=l;for(let V of[-1,1])t(w,P+V*.55,H,.66,.12,.66,wt)},h=(w,P,H,V,it,at,Tt="#882922")=>gn(e,w,P,H,V,it,[at],Tt,"#fff2c4"),f=(w,P,H,V)=>xn(e,oe(...w),oe(...P),H,V);function u(w,P,H,V,it,at,Tt,Nt=24,Ht=it){let le="jp"+[it,at,Nt,Ht],me=new Be(jo[le]??=new Ns(Ht,it,at,Nt),Tn[Tt]??=new si({color:Tt}));return w.add(me),me.position.set(P,H,V),me}let p=(...w)=>u(e,...w);t(0,-.6,109.5,116,1.18,69,9479800);for(let w of[-1,1]){t(w*60,-.25,109.5,4,.33,69,4226700),t(w*64,-.44,109.5,4,.85,69,5535574),t(w*17.5,.04,109,7,.12,68,14861973);for(let P=0;P<28;P++)t(60*w+Math.sin(P),.03,76+P*2.41,1.36,.06,.16,9948609)}for(let w of[78,98,118,138]){t(0,.07,w,110,.11,5.2,14139043);for(let P=-54;P<=54;P+=2)t(P,.135,w,1.93,.035,4.6,15191978,0);for(let P of[-50,-14,14,50])t(P,1.64,w-2,.15,3.2,.15,wt),c(P,3.47,w-2),t(P,4.09,w-2,1.02,.17,1.02,i)}function m(w,P,H=5){t(w,H*.46,P,.6,H,.6,s);for(let V=0;V<9;V++){let it=w+2.15*Math.cos(V*2.4),at=P+1.85*Math.sin(V*2.4),Tt=H+Math.sin(V*4);f([w,H*.52,P],[it,Tt,at],.24,s),t(it,Tt,at,2.86,1.98,2.71,[16756671,15499931,16766933][V%3],.5),t(it,.21,at,.35,.046,.24,16760528)}t(w,H+1.74,P,3.83,2.1,3.6,16759242,.46)}for(let w of[-1,1]){for(let P of[86,106,126])m(48*w,P);for(let P of[85,106,129])m(13*w,P,4)}function v(w,P,H,V){for(let it=0;it<5;it++)t(w,P+it*.43,H,V-it*1.2,.5,7-it*1.28,it===0?s:i);for(let it of[-1,1])for(let at=0;at<3;at++)t(w+it*(V/2+at*.44-.7),P+.39+at*.19,H,1.2,.4,6.8,i)}function g(w,P,H,V){t(w,.28,P,21,.47,8,s),t(w,2.9,P-2.85,20,5.7,1,ee);for(let it=-4;it<=4;it++){t(w+it*2.15,3,P-2.2,1.9,4.4,.19,r).material=l;for(let at of[2,3,4])t(w+it*2.15,at,P-2,2.1,.1,.18,s);t(w+it*2.15,5,P+3,2.08,1.7,.24,V)}for(let it of[-1,1])t(w+9.67*it,3,P+2,.55,6,.55,s),c(w+8.6*it,4,P+3.4);v(w,6,P,21),w!==0&&h(w,6.6,P+3.73,10,2,H,V===i?"#253450":"#9d2926")}for(let w=0;w<11;w++)p(-25,w*1.13+.51,68,10.8-w*.84,1.3,w>6?r:5601697,12,10-w*.84);for(let w=0;w<10;w++)t(-36+w*2.5,1.3,80,3,2+Math.sin(w),3,4549972,.6);function d(w,P,H,V){for(let it of[-1,1])t(w+it*H*.38,V/2,P,.68,V,.68,n),t(w+it*H*.38,.69,P,.92,1.35,.92,wt),c(w+it*H*.3,V-1.83,P);t(w,V-1,P,H,.45,.54,n),t(w,V,P,H+1,.59,.81,n),t(w,V+.4,P,H+1.7,.36,1,wt)}d(15,80,15,5.7),h(16,5.35,81.6,11.4,1.69,"Welcome to Japan"),t(23,5.65,80,.13,11.3,.13,wt);let y=Lt(jn,23,9.4,80);for(let w=0;w<21;w++){let P=w/21,H=Lt(y,w*.25,0,0);st(H,0,0,0,.265,3.5,.05,16777215,0),Math.abs(w-10)<=4&&st(H,0,0,.04,.26,2.09*Math.sqrt(1-((w-10)/4.25)**2),.05,12320813,0),cs.push(V=>{H.position.z=.43*P*Math.sin(7*P-V*3),H.position.y=.23*P*Math.cos(7*P-V*3)})}g(-35,86,"\u9B54\u6CD5\u3089\u30FC\u3081\u3093",n),g(-35,106,"\u56DE\u8EE2\u5BFF\u53F8",i),g(-35,126,"\u30AC\u30C1\u30E3\u30DD\u30F3",i);function x(w,P,H,V,it){u(w,P,H,V,it*.61,it*.77,r,18,it),u(w,P,H+it*.28,V,it,.14,n),u(w,P,H+it*.41,V,it*.91,.085,14653500);for(let at of[-1,1])u(w,P+at*it*.36,H+it*.5,V,it*.24,.115,xt),u(w,P+at*it*.36,H+it*.57,V,it*.12,.112,Ot);st(w,P,H+it*.72,V-it*.52,it*.6,it*.81,.14,Cn).rotation.z=.35}x(e,-35,9.68,86,3.65);for(let w of[-1,1])f([-34+w*.6,11,86],[-31+w*.65,15,86],.2,ee);function _(w,P,H,V){for(let it=0;it<V;it++){let at=st(jn,0,0,0,.53,.58,.51,r,.21);cs.push(Tt=>{let Nt=(it/V+Tt*.41)%1;at.position.set(w+Math.sin(it*4)*V*.28+Math.sin(Tt+it)*.52,P+Nt*3,H+Math.cos(it)),at.scale.setScalar(.12+Math.sin(Nt*Math.PI)*.92)})}}_(-35,11.2,86,6),t(-35,1,92,20,1.9,1.6,ee);for(let w=-2;w<=2;w++)p(-35+w*3.6,.78,90,.76,1.56,n),x(e,-35+w*3.6,2.18,92,.51);t(-35,1,112,21,1.6,3,s),t(-35,1.85,112,21.4,.19,2.96,wt);let A=[16749394,14430794,16763968,16750198,Cn,10014266,8365158];for(let w=0;w<14;w++){let P=Lt(jn,0,2.12,0);u(P,0,0,0,.79,.19,A[(w+3)%7]),st(P,0,.25,0,1,.38,.61,r,.16),st(P,0,.51,0,1.22,.23,.71,A[w%7]),th.push(P),cs.push(H=>{let V=(H*.06+w/14)%1;P.position.x=-35+9.6*(1-4*Math.abs(V-.5)),P.position.z=112+(V>.5?-.81:.81)})}for(let w=0;w<4;w++)t(0,.19+w*.29,87,18-w,.45,10-w,10789015);g(0,85,"\u958B\u904B\u795E\u793E",n),d(0,90,16,4.6),v(0,8,84,11),h(0,7.6,89,8,2,"\u958B\u904B\u795E\u793E");for(let w of[-1,1])t(w*9,1.24,91,1.2,2.5,1.2,R()),c(w*9,2.83,91),t(w*9,3.6,91,2,.42,2,i);function R(){return 9012864}p(35,.06,89,8,.21,5749183,30);for(let w=0;w<23;w++){let P=w*Oe/23;t(35+9*Math.sin(P),.47,89+6*Math.cos(P),2.7,1.52+.6*Math.sin(5*P),2.2,9015442,.47)}t(35,.36,89,17,.36,11,7852747,.17),_(35,1.6,89,20);for(let w=0;w<5;w++)t(33+w,2,82,1.4,4.6,3,6842205),t(33+w,2.2,83.7,.96,4.2,.63,10152156);v(43,4,84,6),t(43,2,84,6,4,5,s),h(43,3,86.8,4,2,"\u3086 \u2668"),m(-7,105,7),m(6,105,6),p(0,.13,105,5.5,.31,4431290);for(let w=-6;w<=6;w++){let P=1.5-w*w*.033;t(w,P,105,.98,.3,3,ee);for(let H of[-1,1])t(w,P+.67,105+1.4*H,1.08,.23,.21,n)}for(let w=-2;w<=2;w++)t(w*3,.23,111,2.96,.13,5,w%2?r:15237746);for(let w of[-1,1])t(w*9,.6,111,3,.4,1,ee),t(w*9,1,110.5,3,1,.22,s);t(35,.47,109,22,.93,10,s),v(35,6,104,22);for(let w of[-1,1])t(35+w*10,3,104,.6,6,.6,n);for(let w=-5;w<=5;w++)c(35+w*1.82,4.93,106);h(35,7,108,11,2,"\u592A\u9F13\u796D\u308A");for(let w=0;w<4;w++){let P=Lt(jn,35+(w-1.5)*4,2.2,111);Md.push(P),u(P,0,0,0,1.44,1.97,n),u(P,0,1,0,1.49,.18,r);for(let H=0;H<12;H++)st(P,1.39*Math.cos(H*Oe/12),1.1,1.39*Math.sin(H*Oe/12),.14,.13,.14,wt)}p(35,.27,129,9,.58,s,40),p(35,.61,129,8,.17,xt,40),p(35,.74,129,7.53,.15,14791793,40);for(let w of[-1,1]){for(let P=0;P<3;P++)t(35+w*(9+P),1+P*.55,129,1,1+P,11,i);h(35+w*9,4,126,2,5,"\u52DD","#9b2924")}for(let w=0;w<5;w++){let P=-43+w*4;t(P,2,129,3.6,4,2,A[w]),t(P,2.8,130,3.2,2,.16,i);for(let H=-1;H<=1;H++)p(P+H,2.6+.52*Math.cos(H+w),130.1,.47,.83,A[(H+w+4)%7],8);t(P,1.18,130.21,1.45,.38,.47,r),t(P,.46,130,1.88,.51,.25,wt)}h(0,5,129,16,2.5,"\u65B0\u5E79\u7DDA \u2022 EXPRESS","#20355b");for(let w of[-1,1])t(w*7,2.5,129,.35,5,.36,i);t(0,.35,133,25,.61,7,10331306);let L=new Bi([[0,136],[39,136],[50,134],[54,126],[54,89],[51,81],[42,79],[0,79],[-42,79],[-51,81],[-54,89],[-54,126],[-50,134],[-39,136]].map(([w,P])=>oe(w,0,P)),!0);for(let w=0;w<240;w++){let P=L.getPointAt(w/240),H=L.getPointAt((w+1)/240),V=H.clone().sub(P).normalize(),it=P.z<83?4.8:Math.max(.47,4.8-Math.max(0,P.z-83)*.14);t(P.x,it,P.z,1.61,.31,3.52,wt,0).rotation.y=Math.atan2(-V.z,V.x),w%5===0&&it>1&&Math.abs(P.x-13.5)>3&&t(P.x,it/2,P.z,.58,it,.76,i);for(let at of[-1,1])t(P.x+at*V.z,it+.2,P.z-at*V.x,1.61,.14,.14,11712955,0).rotation.y=Math.atan2(-V.z,V.x)}for(let w=0;w<4;w++){let P=Lt(jn,0,0,0);Wo.push(P),st(P,0,.73,0,6.48,1.19,3.24,16055292,.34),st(P,0,.61,1.62,6.42,.3,.07,1857431),st(P,0,1.82,-1.36,6.4,1.84,.4,13888500);for(let H of[-1,1])st(P,H*1.55,1.9,-1.16,2.5,1.25,.08,i).material=l;if(!w)for(let H=0;H<6;H++)st(P,3.5+H*.57,1.21-H*.122,0,.87,2.1-H*.28,3.2-.32*H,H===1?i:16252927,.24)}bd=w=>Wo.forEach((P,H)=>{let V=(1+w+(1.5-H)*6.68/L.getLength())%1,it=L.getPointAt(V),at=L.getTangentAt(V);P.position.set(it.x,Math.max(.47,4.8-Math.max(0,it.z-83)*.14)+.28,it.z),P.rotation.y=Math.atan2(-at.z,at.x)});let O=Wo.slice(0,3).map(w=>{let P=w.clone();jn.add(P),st(P,0,1.43,0,6.42,.21,3.21,2521750);for(let H=-2;H<=2;H++)st(P,H*1.17,1.55,0,.84,.12,1.95,2705250);return P}),S=new Bi([[0,140],[41,140],[53,138],[58,127],[58,88],[54,77],[42,75],[0,75],[-42,75],[-54,77],[-58,88],[-58,127],[-53,138],[-41,140]].map(([w,P])=>oe(w,0,P)),!0),M=w=>Math.max(.47,4.8-Math.max(0,w-83)*.14),C=S.getLength();for(let w=0;w<216;w++){let P=S.getPointAt(w/216),H=S.getTangentAt(w/216),V=M(P.z);t(P.x,V,P.z,C/216+.12,.29,3.15,3687510,0).rotation.y=Math.atan2(-H.z,H.x);for(let it of[-1,1])t(P.x+it*H.z,V+.18,P.z-it*H.x,C/216+.12,.11,.11,12110024,0).rotation.y=Math.atan2(-H.z,H.x);w%6===0&&V>1&&Math.abs(P.x-13.5)>3&&t(P.x,V/2,P.z,.52,V,.7,i)}cs.push(()=>O.forEach((w,P)=>{let H=(1-ke()%46e3/46e3+P*6.68/C)%1,V=S.getPointAt(H),it=S.getTangentAt(H);w.position.set(V.x,M(V.z)+.28,V.z),w.rotation.y=Math.atan2(it.z,-it.x)}));for(let w of[-1,1]){let P=w*7.8;p(P,.17,107.5,3.25,.34,3771029,24);for(let H=0;H<9;H++)t(P+3.17*Math.sin(H*Oe/9),.37,107.5+3.1*Math.cos(H*Oe/9),1.24,.51,1.25,8886151,.22);for(let H=0;H<3;H++){let V=Lt(jn,0,0,0);st(V,0,0,0,1.06,.24,.48,r,.1),st(V,.18,.12,0,.43,.13,.41,H===2?Ot:n),st(V,-.61,0,0,.36,.14,.63,n,.06);let it=st(jn,0,0,0,.18,.14,.18,Ot);cs.push(at=>{let Tt=(ke()-Math.max(0,...(qe.picnic.room?.seats||[]).map(le=>le.feed||0)))/1e3,Nt=at*.8+H*2.1,Ht=Tt<5?1.9-1.3*Math.sin(Tt*Math.PI/5):1.9;V.position.set(P+Math.sin(Nt)*Ht,.48,107.5+Math.cos(Nt)*Ht),V.rotation.y=Nt,it.visible=Tt<4,it.position.set(P+H*.42-.45,.64+Math.max(0,2-Tt*3),107.4)})}t(w*5,.47,111,2.3,.62,1.57,ee);for(let H=-1;H<=1;H++)p(w*5+H*.62,.92,111,.3,.37,[8558436,r,15238040][H+1])}let j=[];for(let w=0;w<100;w++)j.push(st(jn,0,0,0,.32,.14,.22,w%2?16746421:16769007));cs.push(w=>{let P=ke()<ml;j.forEach((H,V)=>{if(H.visible=V<(P?ro==="Low"?40:100:14),!H.visible)return;let it=(V*.341+w*.24)%1;H.position.set(-12+(V*7.24+it*(P?16:5))%24,9*(1-it),104+V%10),H.rotation.z=7*it+V}),l.color.setHex(nh?16757051:16768926)});for(let[w,P]of[[-35,86],[-35,106],[-35,126],[0,85],[35,104]]){for(let H=-4;H<=4;H++)if(Math.abs(H)>2){let V=w+H*2.09;t(V,4.42,P+3.9,.84,1.59,.85,n,.28),t(V,4.42,P+4.36,.19,1.1,.07,r);for(let it of[-1,1])t(V,4.42+it*.77,P+3.9,.72,.15,.74,wt)}for(let H=-9;H<=9;H++)t(w+H,6.26,P+3.25,.16,.23,.6,5398907)}t(-35,8.72,106,7.2,1.85,3.4,r,.65),t(-35,9.93,106,8.7,.92,3.9,15558216,.38);for(let w=-3;w<=3;w++)t(-35+w,10.43,106,.25,.08,3.89,16759946).rotation.y=.21;t(-35,9.45,106,1.51,2.3,4.03,1980722);for(let w=-1;w<=1;w++)p(-35+3*w,8.94,126,1.52,1.7,A[w+2],12,1.65),p(-35+3*w,10.13,126,1.64,1,r,12,.92),p(-35+3*w,9.69,126,1.72,.2,i);for(let w of[-1,1]){t(35+w*6,3.5,123,.16,7,.16,s),t(35+w*6,6,123,3.32,2.2,.12,r),p(35+w*6,6,123.12,.77,.18,n).rotation.x=Math.PI/2;for(let P=0;P<5;P++)t(35+w*10,2.15,125+P*2,1.1,.3,1.35,P%2?n:r);for(let P=0;P<3;P++){let H=35+w*(4+P*1.1);t(H,1.26,83,.81,2.5+Math.sin(P*5),.88,Cn)}for(let P of[93,113,133])for(let H of[13,22,48]){t(H*w,.44,P,2,.8,1.61,5604949,.3);for(let V=-1;V<=1;V++)t(H*w+V*.61,1,P+.3*Math.sin(V),.58,.52,.61,V?16759980:r,.18)}}for(let w=0;w<4;w++){let P=new Be(jo.jpRipple??=new or(1,.046,4,24),Tn[r]);jn.add(P),P.rotation.x=Math.PI/2,P.position.set(30+w*3,.61,87+w%2*4),cs.push(H=>P.scale.setScalar(.45+1.28*((H*.46+w*.34)%1)))}for(let w of[30,40]){let P=Lt(jn,w,8,110);for(let H=0;H<18;H++){let V=H*Oe/18;st(P,Math.sin(V)*3,Math.cos(V)*3,0,.2,.62,.22,[Ot,r,16736377][H%3]).rotation.z=-V}cs.push(H=>{let V=qe.taiko.room?.seats.find(it=>it.beats>=8)?.until;P.visible=!!V&&ke()<V,P.visible&&(P.scale.setScalar(Ke?1:.14+(H+w*.015)%1),P.rotation.z=H*.3)})}lo(e)}lo(Zn);function xr(){for(let e of co)window.positionRide?.(e)||Mn(e.node,e.x,e.y,e.z)}function An(e){if(window.changeZone?.(e),e===12)return Ze<.95?Ye(0,-64,33,!0):Ye(0,-62,Math.max(104,Ze*51),!0);if(e>=6)return Ye(...{6:[-136,-32,68],7:[-307,7,78],8:[-222,-29,98],9:[-242,7,78],10:[-308,-28,68],11:[-190,5,65]}[e]);if(e===5)return Ye(-136,-3.8,Math.max(83,Ze*33),!document.body.classList.contains("mobileWorld"));if(e===4)return Ye(135,-30,68);Ye(e===3?136:e===2?0:e*68,e===2?-30:-1,e===2?86:68)}function wd(){for(let e of ji)e(window.parkTime?.()??_i);for(let e of bn)if(e.ride?.g){let t=e.ride.g.getWorldPosition(new Q);e.x=t.x,e.z=t.z,e.height=t.y+e.ride.h}window.drawLanding?.()}xr();var ln=[],Wi=(e,t)=>e+","+t,Li=new Map,zs=e=>e[Math.floor(Math.random()*e.length)],Jn=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);for(let e=-168;e<=168;e+=1.5)for(let t=-25.5;t<=(Math.abs(e)<=55.5?141:72);t+=1.5){let i=Math.abs(e-13.5)<=1.5&&t>=33&&t<=60||t>=58.5&&t<76.5&&Math.abs(e-13.5)<=1.5||t>=76.5&&Math.abs(e)<=55.5;if(e<-101&&t>42||Math.abs(e+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let s=Math.abs(e-135)<=1.5&&t>=33&&t<=57;if(e>101&&Math.abs(t)<3.5&&Math.abs(e-136)>2&&e>107||e>=-101&&t>ms(e)-1&&!i&&!s&&!(e>=106&&t>=Math.max(55.5,Os(e)+7.5))||t<76.5&&[...sa,-102].some(a=>Math.abs(e-a)<3.7)&&Math.abs(t)>1.5&&Math.abs(t-31.5)>1.5&&Math.abs(t+25.5)>1.5||pd.some(([a,o,l,c])=>Math.abs(e-a)<l+.87&&Math.abs(t-o)<c+.87))continue;let r={x:e,z:t};ln.push(r),Li.set(Wi(e,t),r)}for(let e=-340.5;e<-168;e+=1.5)for(let t of[22.5,24,25.5,27]){if(Math.abs(e+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let n={x:e,z:t};ln.push(n),Li.set(Wi(e,t),n)}for(let[e,t]of[[-328.5,19.5],[-306,19.5],[-285,19.5],[-241.5,19.5],[-202.5,19.5],[-190.5,19.5],[-177,19.5],[-307.5,31.5],[-222,31.5]])for(let n=-1;n<=1;n++)for(let i=t;i<22.5||i>27;i+=i<22.5?1.5:-1.5){let s={x:e+n*1.5,z:i};ln.push(s),Li.set(Wi(s.x,i),s)}for(let e=-25.5;e<22.5;e+=1.5){let t={x:-210,z:e};ln.push(t),Li.set(Wi(t.x,t.z),t)}for(let e=-208.5;e<=-174;e+=1.5){let t={x:e,z:-3};ln.push(t),Li.set(Wi(t.x,t.z),t)}for(let e of ln)e.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([t,n])=>Li.get(Wi(e.x+t,e.z+n))).filter(Boolean);function Tx(e){return e.x===13.5&&e.z>=33&&e.z<105||(e.z===126||e.z===94.5||Math.abs(Math.abs(e.x)-35)<1&&e.z>94)&&Math.abs(e.x)<56}function dh(e,t){if(!t||e===t)return[];let n=new Map([[e,null]]),i=new Map([[e,0]]),s=[{c:e,f:0}],r=new Set,a=t.x>e.x;function o(h){let f=s.length;for(s.push(h);f;){let u=f-1>>1;if(s[u].f<=h.f)break;s[f]=s[u],f=u}s[f]=h}function l(){let h=s[0],f=s.pop();if(!s.length)return h.c;let u=0;for(;2*u+1<s.length;){let p=2*u+1;if(p+1<s.length&&s[p+1].f<s[p].f&&p++,s[p].f>=f.f)break;s[u]=s[p],u=p}return s[u]=f,h.c}for(;s.length;){let h=l();if(h===t)break;if(!r.has(h)){r.add(h);for(let f of h.links){if(r.has(f)||f.owner||f.station?.owner&&f!==t)continue;let u=Math.abs(f.x)>32,p=Math.abs(f.z)<=1.5,m=f.z>28&&(Math.abs(f.z-ms(f.x)+1.6)<1.4||[51,62,84,93].some(d=>Math.abs(f.x-d)<1.1&&f.z>=0)),v=Tx(f)||Math.abs(f.x+135.75)<1&&f.z>0||Math.abs(f.z-31.5)<=1.5||Math.abs(f.z+25.5)<=1.5||f.x<-145&&Math.abs(f.z-25.5)<=1.5||p||m||u&&Math.abs(Math.abs(f.x)-68)<2,g=i.get(h)+(v?1:u?1.7:1.24);p&&f.x!==h.x&&f.z!==(a?1.5:-1.5)&&(g+=.22),n.get(h)&&n.get(h).x!==f.x&&n.get(h).z!==f.z&&(g+=.41),f.station&&f!==t&&(g+=2),!(g>=(i.get(f)??1/0))&&(i.set(f,g),n.set(f,h),o({c:f,f:g+(Math.abs(f.x-t.x)+Math.abs(f.z-t.z))/1.5}))}}}let c=[];if(n.has(t))for(let h=t;h!==e;h=n.get(h))c.push(h);return c.reverse()}var Ex=ch.map(([e,t,n])=>({title:e,cells:ln.filter(i=>Jn(i,{x:t,z:n})<6)})),bn=[];function no(e,t,n,i,s,r=.65,a=0){let o=ln.filter(c=>!c.station).sort((c,h)=>Jn(c,{x:i,z:s})-Jn(h,{x:i,z:s}))[0];if(!o||Jn(o,{x:i,z:s})>2)return;let l={x:e,z:t,kind:n,gate:o,height:r,angle:a};o.station=l,bn.push(l)}for(let e of xd)no(e.x,e.z+1,"sleep",e.x+3,e.z,1.54);for(let[e,t]of[[15,22.5],[21,22.5],[18,25.5],[24,25.5]])no(e,t,e===21||e===24?"sing":"dance",e,t,.13);for(let[e,t,n]of fh){if(e==="sofa")for(let i of[-2,0,2])no(t+i,n+.54,"sit",t+i,n+1.8,.74);if(e==="table")for(let i of[-2,0,2])for(let s of[-1,1])no(t+i,n+s*1.9,"sit",t+i,n+s*3.65,.61,s>0?Math.PI:0);if(e==="desk")for(let i of[-1,1]){let s=t+i;Bt(s,.36,n+1.55,.96,.7,.92,dr,.12),no(s,n+1.55,"sit",s,n+2.7,.53,Math.PI)}}for(let e of[-7.5,-4.5,-1.5,1.5,4.5,7.5])Bt(e,.4,26.8,1,.8,.9,dr),no(e,26.8,"sit",e,27,.57,Math.PI);for(let e of ia){let t=ln.filter(i=>!i.station&&dl(i.x)===dl(e.x)).sort((i,s)=>Jn(i,e)-Jn(s,e))[0],n={kind:e.kind,ride:e,gate:t,x:e.bench?.[0]??e.x,z:e.bench?.[1]??e.z,height:1,angle:0};bn.push(n),t.station=n}wd();function ph(e,t){e.seat=t,t.owner=e}function us(e){e.boarded=!1,e.seat&&(e.seat.owner=null,e.seat=null)}function wl(e){e.manual&&!rn&&Ri(e.name+" \xB7 Arrived"),e.action=e.seat?.kind||(e.cell.x>11&&e.cell.x<27&&e.cell.z>=21&&e.cell.z<28?zs(["dance","sing"]):"idle"),e.wait=e.manual?300:(e.action==="sit"?90:30)+Math.random()*65,e.manual=null,e.angle=e.seat?.angle??Math.random()-.5,e.goal=null}var Ax=()=>Je.filter(e=>e.next||e.path.length).length;function Cx(e){if(Ax()>=7){e.wait=2+Math.random()*6;return}let t=bn.filter(o=>!o.ride?.g&&!o.owner&&!o.gate.owner),n=t.filter(o=>o.kind!=="sit"),i=zs(Math.random()<.6&&n.length?n:t),s=Math.random()<.53,r=zs([0,1,2,3,5,4,6]),a=s?zs(ln.filter(o=>Sd(o,r))):i?i.gate:zs(zs(Ex).cells);if(a){if(e.path=dh(e.cell,a),!e.path.length){e.wait=2+Math.random()*7;return}i&&!s&&ph(e,i),e.goal=a}}function Zo(e,t){let n=e.root.position,i=e.phase+_i*(e.i%3*.34+2.9),s=e.seat,r=e.action,a=r==="pool",o=r==="sleep",l=r==="dance",c=r==="sing",h=r==="sit"||r!=="idle"&&!!s?.ride;(r==="tuk"||r==="dino")&&s?.ride?.g&&(e.angle=Math.PI/2+(r==="dino"?Go:s.ride.g.parent).rotation.y);let f=e.body,u=s?.ride?1:Math.min(1,t*4),p=e.next?(f.userData.shoe===19?.19:.49)*Math.sin(e.phase):0;r==="idle"&&!e.leaving&&(n.y=xi(n.x,n.z)),s&&r!=="idle"&&!e.next&&!e.path.length&&n.lerp(new Q(s.x,s.height,s.z),u),f.rotation.x+=((a?1.24*Math.cos(_i*.54+e.i):o?-Math.PI/2:0)-f.rotation.x)*u,f.rotation.y+=Math.atan2(Math.sin(e.angle-f.rotation.y),Math.cos(e.angle-f.rotation.y))*u,f.rotation.z=l?.24*Math.sin(i):c?.08*Math.sin(i):0,e.poseY=f.position.y=l?.32*Math.abs(Math.sin(i)):o?.025*Math.sin(i):Math.abs(p)*.12;for(let v=0;v<2;v++){let g=v?1:-1;e.legs[v].rotation.x=a?.28*g*Math.sin(i*3):h?-1.46:l?.48*Math.sin(i)*g:p*g,e.arms[v].rotation.x=a?i*2+v*Math.PI:c&&v?-1.96:h?-.54+.14*Math.sin(i):l?-.72:-p*g,e.arms[v].rotation.z=l?g*(1.44+.97*Math.sin(i+g)):0}e.wave>performance.now()&&(e.arms[1].rotation.z=2.3+.42*Math.sin(performance.now()/90));let m=o?"Z\u1DBB \u1DBB":c?"\u266B":l?"\u266A":"";e.icon.textContent!==m&&(e.icon.textContent=m),m&&Mn(e.icon,n.x+1.15,n.y+(o?1:1.96)+.22*Math.sin(i),n.z)}function Rx(e,t){e.manual&&e.cell.witch&&(t*=2.3);let n=e.root.position;if(rn===e){e.seat?.ride&&Zo(e,t);return}if(e.wait-=t,e.leaving)e.seat?.ride&&n.set(e.cell.x,.09,e.cell.z),n.lerp(new Q(e.cell.x,.09,e.cell.z),Math.min(1,t*4)),Jn(n,e.cell)<.05&&(e.leaving=!1,us(e),e.wait=e.manual?0:4+Math.random()*14);else if(e.wait<=0)if(e.action!=="idle")e.action="idle",e.leaving=!0;else{if(!e.next&&!e.path.length&&(e.manual?Dd(e):Cx(e)),!e.next&&e.path.length){let i=e.path.shift();i.owner||i.station?.owner&&i.station.owner!==e?(e.path=dh(e.cell,e.goal),e.path.length||(us(e),e.wait=e.manual?1:4+Math.random()*10)):(e.next=i,i.owner=e)}if(e.next){let i=e.next,s=Jn(i,n),r=Math.min(1,t*(e.manual?6.5:e.speed)/Math.max(s,.001));e.angle=Math.atan2(i.x-n.x,i.z-n.z),n.x+=(i.x-n.x)*r,n.z+=(i.z-n.z)*r,e.phase+=t*e.speed*4,r===1&&(e.cell.owner=null,e.cell=i,e.next=null,e.path.length||(e.manual&&!e.goal?e.wait=0:wl(e)))}}Zo(e,t)}var Vs=window.hubData.profiles.length?window.hubData.profiles:Array.from({length:54},(e,t)=>({name:"",look:t})),fr=bn.filter((e,t)=>e.ride?e.kind==="bench"?t%3===0:!1:e.kind==="sit"?t%3===0:t%2===0);function Sd(e,t){return e.witch||e.station||e.owner||sa.some(n=>Math.abs(e.x-n)<5)||Math.abs(e.x-135)<3&&e.z>32&&e.z<58?!1:[Math.abs(e.x)<29&&e.z<26,e.x<-39&&e.x>-99&&e.z<27,e.x>39&&e.x<99&&e.z<27,e.x>105&&Math.abs(e.z)>4&&e.z<30,e.z>=31&&Math.abs(e.x)<91,e.x>106&&e.z>57,e.x<-107&&e.x>=-168&&e.z<26][t]}for(let e=fr.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[fr[e],fr[t]]=[fr[t],fr[e]]}for(let[e,t]of Vs.entries())Td(e,t);function Td(e,t){let n=ln.filter(o=>Sd(o,[0,3,2,4,1,5,2,6][e%8])),i=zs(n);if(!i)return;for(let o=0;o<26;o++){let l=zs(n);if(Je.every(c=>Math.hypot(c.cell.x-l.x,(c.cell.z-l.z)*.7)>3)){i=l;break}}let s=e>=8&&e<8+fr.length?fr[e-8]:null;s&&(i=s.gate),cx(t.name||"",e);let r=Je.at(-1);r.body.scale.setScalar(t.manager?1.78:1.5),r.root.position.set(i.x,.09,i.z),i.owner=r,Object.assign(r,{cell:i,home:i,wait:e<6?e*2:12+Math.random()*95,path:[],speed:.88+Math.random()*.88,angle:Math.random()-.5,phase:Math.random()*6,profile:t}),r.action="idle",r.icon=add(fe,"span","","activity"),s&&(ph(r,s),wl(r),r.wait=s.kind==="sit"?40+Math.random()*135:22+Math.random()*70,Zo(r,1)),r.tag.tabIndex=-1;let a=r.hit=add(fe,"button","","hit"+(t.scale>1?" big":""));a.setAttribute("aria-label",t.name||"Office character"),a.onclick=r.tag.onclick=()=>Nx(r),a.onfocus=a.onpointerenter=()=>{t.name&&r.tag.classList.add("active")},a.onblur=a.onpointerleave=()=>r.tag.classList.remove("active")}var Rn=matchMedia("(prefers-reduced-motion: reduce)").matches,fo=!0,qf=0;function Qe(e){window.clearCarry?.(),mx(e),window.rideLens?.(e),window.animateZone?.(e),e&&ps(e),window.japanTick?.(e),window.twTick?.(e),window.witchFrame?.(e),wd();for(let t of Je){t.liveGate?t.root.position.set(t.liveGate.x,.15,t.liveGate.z):t.sharedSeat?Zo(t,e):e&&!t.play&&!t.parked&&Rx(t,e),window.animatePlayer?.(t,e),window.dressTick&&window.dressTick(t),window.jpPose?.(t),window.twPose?.(t),window.witchPose?.(t,e);let{x:n,y:i,z:s}=t.root.position,[r,a]=li(n,i,s),o=!t.root.visible||r<0||r>100||a<0||a>105;t.hit.hidden=t.tag.hidden=t.icon.hidden=o,!o&&(Mn(t.hit,n,i,s),Mn(t.tag,n,i+(t.action==="sleep"&&!t.play?1.85:(t.body.userData.rabbit?3.97:2.58)*t.body.scale.x+t.body.position.y),s))}rn?(hs.visible=!0,hs.position.copy(rn.root.position),hs.position.y+=.12):hs.visible=!1,window.paintCarry?.(),fe.route&&fe.route(),Ad(),window.berryFrame?.();try{ea.render(Se,he)}finally{window.berryRestore?.()}window.newYearFrame?.(e)}function Ed(e){requestAnimationFrame(Ed),!(!fo||Rn||document.hidden||e-qf<(window.frameMS||50))&&(Qe(Math.min(.12,(e-qf)/1e3)),qf=e)}new IntersectionObserver(([e])=>fo=e.isIntersecting).observe(jt);ea.setSize(innerWidth<700?1536:2048,innerWidth<700?768:1024,!1);var Ix=new Ja(.63,18),Px=new Bn({color:4666142,transparent:!0,opacity:.19,depthWrite:!1});for(let e of Je){let t=new Be(Ix,Px);t.rotation.x=-Math.PI/2,t.position.y=.018,t.scale.setScalar(e.body.scale.x*.92),e.root.add(t)}var hs=new Be(new Ka(.89,1.19,36),new Bn({color:16764967,side:ni,depthTest:!1,transparent:!0,opacity:.95}));hs.rotation.x=-Math.PI/2;hs.renderOrder=100;Se.add(hs);fe.classList.add("labels");var gl=0;function Ad(){if(!fe.classList.contains("labels")||performance.now()-gl<110)return;gl=performance.now();let e=fe.clientWidth,t=fe.clientHeight,n=[],i=Je.filter(s=>!s.tag.hidden).map(s=>({a:s,x:parseFloat(s.tag.style.left)*e/100,y:parseFloat(s.tag.style.top)*t/100,w:s.tag.offsetWidth,h:s.tag.offsetHeight}));for(let{a:s,x:r,y:a,w:o,h:l}of i.sort((c,h)=>c.y-h.y)){let c=Math.max(1,Math.min(e-o-1,r-o/2)),h=Math.max(1,a-l),f=1/0;for(let u of[0,-1,1,-2,2,-3,3,-4,4])for(let p of[0,-.52,.52,-1,1]){let m=Math.max(1,Math.min(e-o-1,r-o/2+p*o)),v=Math.max(1,Math.min(t-l-1,a-l+u*(l+2))),g=Math.abs(m+o/2-r)+Math.abs(v+l-a)*1.4;g>=f||(n.some(d=>m<d.r+1&&m+o>d.l-1&&v<d.b+1&&v+l>d.t-1)&&(g+=3e3),i.some(d=>d.x>m-e*.008&&d.x<m+o+e*.008&&d.y+e*.008>v&&d.y+e*.008<v+l)&&(g+=80),g<f&&(c=m,h=v,f=g))}n.push({l:c,t:h,r:c+o,b:h+l}),s.tag.style.transform="translate("+(c-r)+"px,"+(h-a)+"px)"}}Qe(0);requestAnimationFrame(Ed);var Sn=Kt("stage"),Ws=Kt("dept");if(!Vs.some(e=>e.name))for(let e of["find","names","dept"])Kt(e).hidden=!0;var Ie=0,Xe=-1,ce=1,Ze=2,on=null,ri=!0,Jo=0,jf=(e,t)=>Math.max(-Math.max(0,t),Math.min(Math.max(0,t),e)),Cd={left:-342,right:170,top:26,bottom:-86.8};function mh(){let{left:e,right:t,top:n,bottom:i}=Cd;return 68/Math.min(t-e,(n-i)*Ze)}function In(e=!0){ce=Math.max(mh(),ce);let t=68/ce,n=t/Ze,{left:i,right:s,top:r,bottom:a}=Cd;Ie=Math.max(i+t/2,Math.min(s-t/2,Ie));let o=a-27*Math.min(1,Math.max(0,(Ie-52)/17));Xe=Math.max(o+n/2,Math.min(r-n/2,Xe)),window.loadZones?.(Ie,t),Object.assign(he,{left:Ie-t/2,right:Ie+t/2,top:Xe+n/2,bottom:Xe-n/2}),he.updateProjectionMatrix(),xr(),gl=-200,fe.style.setProperty("--unit",jt.clientWidth/t+"px"),fe.classList.toggle("far",t>108);let l=Math.abs(Ie)<59&&Xe<-44?12:Ie<-170?Xe<-15?Ie<-274?10:8:Ie<-274?7:Ie<-209?9:11:Ie<-102&&Xe<-21?6:Xe<-19?Ie>102?4:2:Ie>102?3:Ie<-102?5:dl(Ie);for(let c of document.querySelectorAll("[data-zone]"))c.setAttribute("aria-pressed",t<150&&+c.dataset.zone===l);e&&Qe(0)}function cn(){window.unhookRide?.(),Jo++,on=null}function Ye(e,t,n,i=!1){cn();let s=Jo,r=performance.now(),a=Ie,o=Xe,l=ce,c=68/(i?n:document.body.classList.contains("mobileWorld")?Math.min(n,24):Math.min(n,Math.max(24,Ze*39)));function h(f){if(s!==Jo)return;let u=Math.min(1,(f-r)/Math.min(1900,500+Math.hypot(e-a,t-o)*10)),p=Rn?1:u*u*(3-2*u);Ie=a+(e-a)*p,Xe=o+(t-o)*p,ce=l+(c-l)*p,In(),p<1&&requestAnimationFrame(h)}h(r)}function Rd(){cn(),ce=mh(),In()}function gs(){let e=innerHeight-(Sn.querySelector(".expRail")?.offsetHeight||0)-(document.body.classList.contains("mobileWorld")?55:0)-Kt("arcade").offsetHeight-[".districts",".tools",".caption"].reduce((r,a)=>r+Sn.querySelector(a).offsetHeight,4),t=jt.clientWidth,n=document.fullscreenElement||Sn.classList.contains("expanded")?e:t<760?Math.min(e,innerHeight*.58):Math.max(330,Math.min(t/2,innerHeight-295));jt.style.height=Math.max(170,n)+"px",n=jt.clientHeight;let i=Math.abs(Ie)>=69&&!on&&Xe-34/(ce*Ze)<=-113.7;Ze=t/n,i&&(Xe=-113.8+34/(ce*Ze));let s=Math.min(window.detailRatio||1.55,1900/t,1100/n);ea.setSize(Math.round(t*s),Math.round(n*s),!1),fe.style.width||(fe.style.width=fe.style.height="100%",ce=Math.max(1,68/(35*Ze))),typeof window.reframeJapan=="function"&&window.reframeJapan(),In()}new ResizeObserver(gs).observe(jt);new ResizeObserver(gs).observe(Kt("arcade"));window.addEventListener("resize",gs);gs();function Sl(e,t=jt.clientWidth/2,n=jt.clientHeight/2){cn();let i=ce;ce=Math.min(5,Math.max(mh(),e));let s=68/i-68/ce;Ie+=s*(t/jt.clientWidth-.5),Xe-=s*(n/jt.clientHeight-.5)/Ze,In()}jt.addEventListener("wheel",e=>{e.preventDefault();let t=jt.getBoundingClientRect();Sl(ce*Math.exp(-e.deltaY*.0016),e.clientX-t.left,e.clientY-t.top)},{passive:!1});Kt("fit").onclick=Rd;Kt("plus").onclick=()=>Sl(ce*1.35);Kt("minus").onclick=()=>Sl(ce/1.35);Kt("names").onclick=()=>Kt("names").setAttribute("aria-pressed",fe.classList.toggle("labels"));Kt("names").addEventListener("click",()=>{gl=-200;for(let e of Je)e.tag.style.transform="";Ad()});function Id(){Kt("pause").textContent=Rn?"Play":"Pause"}Id();Kt("pause").onclick=()=>{Rn=!Rn,Id()};Kt("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():Sn.requestFullscreen?await Sn.requestFullscreen():(Sn.classList.toggle("expanded"),Kt("full").textContent=Sn.classList.contains("expanded")?"Exit":"Fullscreen"),gs()};document.onfullscreenchange=()=>{gs(),Kt("full").textContent=document.fullscreenElement?"Exit":"Fullscreen"};var oi=new Map,yi=!1;jt.onpointerdown=e=>{if(e.target.closest(".twExplore,.jpRow,.jpTitle,.boutique,.rideStrip")){yi=!1;return}if(e.target.closest("#findMeNow,#quitRide")){yi=!1;return}yi=oi.size>0,yi&&(Vn=null),oi.set(e.pointerId,e),e.target.setPointerCapture(e.pointerId)};jt.onpointermove=e=>{let t=oi.get(e.pointerId);if(!t)return;let n=e.clientX-t.clientX,i=e.clientY-t.clientY;if(!yi&&Math.hypot(n,i)<(e.pointerType==="touch"?11:6))return;if(yi=!0,Vn&&oi.size===1){cn();let r=fe.getBoundingClientRect();hr.hidden=!1,hr.style.left=e.clientX-r.left+"px",hr.style.top=e.clientY-r.top+"px",hr.textContent=Vn.name;return}let s=[...oi.values()].find(r=>r!==t);if(s){let r=o=>Math.hypot(o.clientX-s.clientX,o.clientY-s.clientY),a=jt.getBoundingClientRect();Sl(ce*r(e)/Math.max(1,r(t)),(e.clientX+s.clientX)/2-a.left,(e.clientY+s.clientY)/2-a.top)}else cn(),Ie-=n*68/ce/jt.clientWidth,Xe+=i*68/ce/jt.clientWidth,In();oi.set(e.pointerId,e)};jt.onpointerup=e=>{let t=oi.has(e.pointerId);if(oi.delete(e.pointerId),!t||yi||oi.size||e.button!==0||e.target.closest("button,a,input,select,.tag,.jpRow,.twTools,.xpStick,.xpMini,.rideStrip,.magicTools")){Ai=null;return}if(window.pickSushi?.(e)){Ai=null;return}if(vd(e)){Ai=null,$n("dino");return}oy(e)};jt.onpointercancel=e=>{oi.delete(e.pointerId),Ai=null,yi=!0};jt.addEventListener("lostpointercapture",e=>{oi.delete(e.pointerId)&&(Vn=null,Ai=null,yi=!0)});jt.addEventListener("click",e=>{yi&&e.detail&&e.stopPropagation()},!0);function Pd(e){let t=e.root.position;Ud(e),Ye(t.x,-.6*t.z,43),e.hit.focus({preventScroll:!0}),e===ne()&&(e.wave=performance.now()+3200)}function xl(e){window.club.profile(e)}function Ld(){openPanel(),add(content,"h2","Find a colleague");let e=add(content,"input");e.placeholder="Search by name";let t=add(content,"div");t.id="results",e.oninput=()=>{t.replaceChildren();for(let n of Je.filter(i=>i.name&&(!Ws.value||i.profile.department===Ws.value)&&i.name.toLowerCase().includes(e.value.toLowerCase()))){let i=add(t,"button",n.name);i.onclick=()=>{dialog.close(),Pd(n)}}t.children.length||add(t,"p","No matching published profiles.")},e.oninput(),e.focus()}Ws.append(new Option("All departments",""));for(let e of hubData.departments)Ws.append(new Option(e,e));Ws.onchange=()=>Ws.value?Ld():Rd();Kt("find").onclick=Ld;var Xs=Sn.querySelector(".caption span"),ho="Double-tap to walk \xB7 Drag to teleport \xB7 Drop on a ride to play",ih;function Ri(e){clearTimeout(ih),Xs.textContent=e,ih=setTimeout(()=>Xs.textContent=rn?rn.name+" \xB7 Select a destination":ho,7500)}Xs.textContent=ho;function Lx(e){let t=[];for(let n of ln){if(n.owner||n.station?.owner||!n.links?.length)continue;let i=(n.x-e.x)**2+(n.z-e.z)**2;if(t.length===6&&t[5].d<=i)continue;let s=t.length;for(;s&&t[s-1].d>i;)s--;t.splice(s,0,{d:i,c:n}),t.length>6&&t.pop()}return t.map(n=>n.c)}function Dd(e){let t=e.manual,n=t.ride,i=bn.filter(s=>!s.owner&&(!s.gate.owner||s.gate===e.cell)&&(n?s.kind===n:s.ride?!1:Jn(t,s)<(s.kind==="sleep"&&t.z>21&&t.z<28?14:3.4))).sort((s,r)=>Jn(t,s)-Jn(t,r));for(let s of[...i.map(r=>r.gate),...Lx(t)]){let r=Rn?[s]:dh(e.cell,s);if(!(!r.length&&s!==e.cell)){t.z>21&&t.z<28&&t.x<-10&&t.x>-30&&!i.includes(s.station)&&Ri("Beds are busy. Resting nearby."),n&&!i.includes(s.station)&&Ri("No free seat \xB7 heading to the nearest path"),i.includes(s.station)&&ph(e,s.station),e.path=r,e.goal=s,r.length||wl(e);return}}e.manual=null,e.wait=5,Ri("No clear route. Choose another spot.")}function ra(e,t){if(!e||e!==ne())return;let n=fe.getBoundingClientRect(),i=(t.clientX-n.left)/n.width,s=(t.clientY-n.top)/n.height;if(!t.ride&&!t.dest&&(i<0||i>1||s<0||s>1))return;let r=li(0,0,0)[1],a=li(0,0,1)[1];if(t.dest){Vo=null,Xi(),ve("jump","",t.dest);return}let o={x:he.left+i*(he.right-he.left),z:(s*100-r)/(a-r)};if(t.walk){if(e.liveRoom&&!confirm("Leave this activity and walk here?"))return;Rn&&Kt("pause").click(),rn=null,hs.visible=!1,jt.classList.remove("choosing"),Xs.textContent=ho;let m=1/0,v;for(let y of ln){if(y.owner&&y.owner!==e||!y.links?.length)continue;let x=(o.x-y.x)**2+(o.z-y.z)**2;x<m&&(m=x,v=y)}if(!v)return Ri("Choose an open path");let g=add(fe,"span","","walkDot");Mn(g,v.x,.22,v.z),setTimeout(()=>g.remove(),800);let d=m>12?{x:v.x,z:v.z}:o;(o.z>78||o.z<-25.5||o.x<-340||o.x>168)&&(d.x=v.x,d.z=v.z),Nd(e,d);return}e.manual=o;let{x:l,z:c}=e.manual;if(!t.ride&&window.dropPlay?.(e,l,c,t)){e.manual=null;return}Math.abs(l+84)<12&&Math.abs(c+6)<5?e.manual.ride="ship":Math.abs(l+52)<12&&Math.abs(c+8)<7?e.manual.ride="coaster":Math.abs(l+83)<9.5&&Math.abs(c-16)<7?e.manual.ride="pool":Math.abs(l+53)<10.5&&Math.abs(c-15)<7.5&&(e.manual.ride="cars"),l>107&&Math.abs(c)<3&&(e.manual.ride="tuk"),Math.abs(l-13.5)>3&&Math.abs(l-135)>3&&c>ms(l)&&c<Os(l)+6&&(e.manual.ride="boat");let h=bn.filter(m=>m.ride?.g).map(m=>{let[v,g]=li(m.x,m.height+.6,m.z);return{s:m,d:Math.hypot(v/100-i,(g/100-s)/Ze)*68/ce}}).sort((m,v)=>m.d-v.d)[0];h&&h.d<(["boat","tuk"].includes(h.s.kind)?3.5:2.2)&&(e.manual.ride=h.s.kind,e.manual.preferred=h.s),t.ride&&(e.manual.ride=t.ride),e.manual.ride==="boat"&&!e.manual.preferred&&(e.manual.preferred=bn.filter(m=>m.kind==="boat").sort((m,v)=>Math.abs(m.x-l)-Math.abs(v.x-l))[0]);let f=e.manual.ride,u=e.manual.preferred;if(e.manual=null,Xi(),f)return $n(f,u?bn.filter(m=>m.kind===f&&m.ride?.g).indexOf(u):void 0);cn();let p=e.pendingDrop={x:l,z:c};ve("jump","",p).finally(()=>{e.pendingDrop===p&&(e.pendingDrop=null)})}var Vo=null,Yf=!1;async function Nd(e,t){if(Vo={a:e,dest:t},!Yf){Yf=!0;try{for(;Vo;){let n=Vo;Vo=null,n.a===ne()&&(await ve("move","",n.dest)||Ri("Could not move. Try an open path."))}}finally{Yf=!1}}}function Dx(e,t){e.parked=!1,e.manual=t;let n=e.manual.ride;e.wait=0,e.path=[],e.goal=null,e.action==="idle"&&!e.leaving&&us(e),e===ne()&&(rn=null,cn(),uo=e,ri&&(on=e)),Rn&&(e.next&&(e.next.owner=null,e.next=null),us(e),e.action="idle",e.leaving=!1,Dd(e),e.goal&&(e.cell.owner=null,e.cell=e.goal,e.cell.owner=e,e.path=[],e.root.position.set(e.cell.x,.09,e.cell.z),wl(e)),Zo(e,1),on&&ps(1),Qe(0)),Xs.textContent===ho&&Ri(e.name+" \xB7 "+(n?ds[n]:"Destination selected")+(Rn?"":" \xB7 On the way")),Qe(0)}document.addEventListener("keydown",e=>{e.key==="Escape"&&(rn=null,jt.classList.remove("choosing"),Xs.textContent=ho)});var hr=add(fe,"span","","destination"),od=0,cl=null;function Xi(){rn=null,hs.visible=!1,jt.classList.remove("choosing"),Xs.textContent=ho,Qe(0)}function Nx(e){if(dialog.open)return;if(e!==ne()){Xi(),xl(e);return}let t=performance.now();if(cl===e&&t-od<570){cl=null,Xi(),xl(e);return}cl=e,od=t,Ud(e),window.focusPlayerGame?.(e)}function Ud(e){e===ne()&&(cn(),clearTimeout(ih),rn=e,jt.classList.add("choosing"),Xs.textContent=e.name+" \xB7 Select a destination or press Esc",Qe(0))}jt.addEventListener("pointerdown",e=>{Vn=oi.size===1?Je.find(t=>t===ne()&&(t.hit===e.target||t.tag===e.target)):null,oi.size>1&&(hr.hidden=!0)});jt.addEventListener("pointerup",e=>{if(hr.hidden=!0,Vn&&yi){if(vd(e)){Vn=null,$n("dino");return}let t=Ux(e);if(t!=null){Vn=null,$n("boat",t);return}let n=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-play]");if(n){window.joinPlay(Vn,n.dataset.play),Vn=null;return}let i=document.elementFromPoint(e.clientX,e.clientY)?.closest(".ride"),s=i&&Object.keys(ds).find(r=>i.textContent.startsWith(ds[r]));s?kd(Vn,s):ra(Vn,e)}Vn=null});jt.addEventListener("pointercancel",()=>{Vn=null,hr.hidden=!0,gh()});var sh=bn.filter(e=>e.kind==="boat"),$o=sh.filter((e,t)=>t%2===0).map((e,t)=>{let n=add(fe,"span","Board \u2193","boardHere");return n.hidden=!0,n});function gh(){for(let e of $o)e.hidden=!0}function Ux(e){let t=1/0,n;for(let i=0;i<$o.length;i++){let s=$o[i];if(s.hidden)continue;let r=s.getBoundingClientRect(),a=Math.hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2);a<t&&a<Math.max(43,jt.clientWidth*3.8*ce/68)&&(t=a,n=i*2)}return n}window.drawLanding=()=>{if(!Vn||!yi){gh();return}for(let e=0;e<$o.length;e++){let t=sh[2*e],n=sh[2*e+1],i=$o[e];i.hidden=!1,Mn(i,(t.x+n.x)/2,t.height+.5,(t.z+n.z)/2)}};jt.addEventListener("pointermove",()=>window.drawLanding());jt.addEventListener("pointerup",gh);document.querySelectorAll("[data-zone]").forEach(e=>e.onclick=()=>An(+e.dataset.zone));document.addEventListener("keydown",e=>{e.key==="Escape"&&Xi()});jt.addEventListener("dblclick",e=>{let t=Je.find(n=>n.hit===e.target||n.tag===e.target);t&&!dialog.open&&(Xi(),xl(t))});var ds={dino:"Dino Express",tuk:"Tuk-tuk",ship:"Pirate Ship",coaster:"Roller coaster",pool:"Swimming Pool",cars:"Bumper Cars",boat:"River boat"};function kd(e,t){e===ne()&&Tl(t)}function Tl(e){$n(e)}for(let e of co){let t=e.node.textContent==="Chao Phraya"?"boat":Object.keys(ds).find(i=>ds[i]===e.node.textContent);if(!t)continue;let n=e.node;e.node=add(fe,"button",ds[t]+" \u2197","gate ride"),n.remove(),e.node.dataset.ride=t,e.node.onclick=()=>Tl(t),t==="boat"&&(e.x=0,e.z=ms(0))}xr();var uo=null,xh=[["Little Japan",0,118.5],["Little Taiwan",91.5,103.5],["The Witching World",-97.5,118.5]];function zd([e,t,n]){let i=ne();if(!i)return Ye(t,1-n*.6,46);i.liveRoom&&!confirm("Leave your current activity and go to "+e+"?")||ra(i,{dest:{x:t,z:n}})}var El=[...xh,["Office",0,0],["Shopping District",-136,0],["Coffee Corner",-22,-15],["Swimming Pool","pool"],["Pirate Ship","ship"],["Roller Coaster","coaster"],["Bumper Cars","cars"],["Zoo",59,0],["Chinatown",136,8],["Night Market",135,66],["Tuk-tuk","tuk"],["Riverside",0,35],["River Boat","boat"],["Music Room",18,25.5],["Nap Room",-19.5,24],["Garden Walk",-190.5,-3],["Riverwalk Bridge",-102,31.5],["Shopping Arcade",-135,25.5],["Playground Bridge",-169.5,25.5],["Games Boulevard",-241.5,25.5],["Dino Express","dino"],["Japan Bridge",13.5,45],["Food Street",-35,97],["Festival",35,118.5]];for(let[e,[t]]of El.entries())Kt("go").add(new Option(t,e));Kt("go").onchange=e=>{let t=El[+e.target.value];if(!t)return;let[,n,i]=t;if(e.target.selectedIndex=0,xh.includes(t))return zd(t);if(rn=ne(),!rn)return Ri("Use your personal link to move");typeof n=="string"?kd(rn,n):ra(rn,{dest:{x:n,z:i}})};Kt("follow").onclick=e=>{ri=!ri,on=ri?rn||uo:null,e.target.textContent=ri?"Follow \u2713":"Follow",e.target.setAttribute("aria-pressed",ri),on&&(Jo++,ps(1),Qe(0))};function ps(e){if(!on)return;let t=on.root.position,n=Math.min(1,e*6);Ie+=(t.x-Ie)*n,Xe+=(-.6*t.z+.8*t.y-Xe)*n,ce+=(Math.max(ce,1)-ce)*n,In(!1)}var to=document.createElementNS("http://www.w3.org/2000/svg","svg");to.innerHTML='<polyline stroke="#ffc635" stroke-width="4" stroke-dasharray="6 6" fill="none"/><circle r="8" stroke="#ffda55" stroke-width="4" fill="#812b3d"/>';fe.append(to);fe.route=()=>{let e=uo;if(to.style.display=e?.manual?"block":"none",!e?.manual)return;let t=[e.root.position,e.next,...e.path,e.goal||e.manual].filter(Boolean).map(n=>{let[i,s]=li(n.x,n.y||xi(n.x,n.z)+.1,n.z);return[i*fe.clientWidth/100,s*fe.clientHeight/100]});to.firstChild.setAttribute("points",t.join(" ")),to.lastChild.setAttribute("cx",t.at(-1)[0]),to.lastChild.setAttribute("cy",t.at(-1)[1])};function kx(e,t,n,i,s){let r=n<7?[20,8,13,12,15,7,11][n]:n,a={7:.46,8:.32,9:.36,10:.37,11:.42,12:.22,13:.17,14:.3,19:.23,20:.085}[r]??.14;e.userData.lift=a,e.userData.shoe=r;let o=[16135268,16749603,16770650,5561233,3455742,10447094];for(let l of[-1,1]){let m=function(g,d,y,x,_,A,R,L=.03){return st(h,g,d,y,x,_,A,R,L)},v=function(g,d){let y=g.material.clone();return y.emissive.setHex(d),y.emissiveIntensity=.9,g.material=y,s.push(x=>y.emissiveIntensity=.8+.4*Math.cos(4*x)),g},c=e.children[l===1?2:0];c.children[1].visible=!1;let h=t(c);h.position.x=l*.055;let f=-.6-a,u=r===8?.382:r===11?.5:r===15?.53:.44,p=r===15?.95:r===20?.73:.84;if(r<=10){let g=r===7?.235:.068,d=r===7?.24:.075;if(m(0,-.46,-.11,u,.26,.32,i,.09),m(0,f+(-.48-f)/2,-.17,g,-.48-f,.103,r===9?Ot:wt),m(0,f+.03,-.17,g+.038,.06,.14,Ot),m(0,f+d/2,.34,u+.032,d,.43,r===7?wt:i),m(0,f+d+.075,.32,u,.17,.44,i,.08),m(0,(f+d-.48)/2,.075,u,.125,.51,i).rotation.x=.56,m(0,-.29,-.015,.375,.075,.43,i),r>=9)for(let y=-1;y<=1;y++)v(m(y*.12,f+.28,.41,.107,.129,.13,r===9?Ot:12450815,0),r===9?16762186:10349823).rotation.z=.78}else{let g=r===11?.35:r===14?.23:r===19?.09:.105,d=f+g;if(m(0,f+g/2,.13,u,g,p,r===17?o[4]:r===18?xt:wt,.05),m(0,d+(-.34-d)/2,.11,u,-.34-d,p-.03,i,.09),[11,12,14,19].includes(r)){let y=r===12?.94:r===19?.43:.71;m(0,-.46+y/2,0,.382,y,.446,i),m(0,-.46+y,0,.402,.1,.48,r===12?wt:Ot)}if(r===14||r===13)for(let y=0;y<2;y++)v(m(0,d+y*.15,.13,u+.024,.055,p+.02,y?16730621:4653055),y?16720623:64255);if(r===17)for(let y=0;y<6;y++)m(0,d+.045+y*.053,.13,u+.02,.055,p+.02,o[y]);if(r===15||r===16||r>20){m(0,-.32,.405,u,.355,.39,i,.13);for(let y of[-1,1])m(.103*y,-.31,.607,.065,.086,.05,wt),r!==15&&m(y*.17,-.146,.39,.145,r===21?.42:.16,.14,r===21?i:wt,.065);if(m(0,-.425,.65,r===15?.38:.13,.096,.16,r===15?16740892:wt),r===22)for(let y=-1;y<=1;y++)m(.12*y,-.134,.39,.045,.042,.19,wt)}if(r===18)for(let y=0;y<5;y++)m(Math.sin(y*2)*.148,-.39,.11+y*.18-.31,.37,.36,.36,16121855,.17);if(r===19){h.children.forEach(y=>y.position.y+=.14);for(let y of[-1,1])for(let x of[-1,1])m(y*.18,f+.108,.12+x*.245,.13,.216,.216,Ot,.06)}if([13,19,20].includes(r))for(let y=0;y<3;y++)m(0,-.332,.035+y*.096,.29,.035,.032,r===20?11503702:xt);r===20&&m(0,-.495,.45,.405,.19,.09,2955028,.05)}}}function zx(e,t,n,i,s){let r=Number(s.id.slice(3)),a=r%10,o=parseInt(s.color.slice(1),16),l=16773081,c=16763971,h=2498612,f=16741802,u=15152454,p=2737305,m=5039359,v=[u,16748874,c,p,m,7961069,f],g=[-1,1],d=2*Math.PI,y=Lt(e,0,0,0),x=(...M)=>st(y,...M),_=(...M)=>dn(y,...M),A=Math.sin,R=Math.cos;function L(M,C,j,w,P,H){for(let V=0;V<P;V++){let it=d*V/P;H(M+w*A(it),C+w*R(it),j,V,it)}}function O(M,C,j,w){L(M,C,j,w,6,(P,H,V,it)=>_(P,H,V,w*.68,w*.68,.08,it%2?f:o)),_(M,C,j+.07,w*.83,w*.83,.08,c)}function S(M,C,j,w,P){for(let H=0;H<4;H++)x(M,C,j,w*.35,w*2,.12,P).rotation.z=H*Math.PI/4}if(r<10){if(y.position.y=2.19,x(0,0,0,1.25,.14,1,o),a<2)for(let M of g){let C=a?.46:.81;_(M*.44,C*.8,0,.24,C,.18,o).rotation.z=-M*.31,_(M*.44,C*.8,.14,.12,C*.77,.09,f).rotation.z=-M*.31}if(a===2){_(0,.5,0,.56,.65,.54,o);for(let M=-2;M<=2;M++)x(.11*M,1.19,0,.17,.66,.23,p).rotation.z=-M*.41;for(let M=-1;M<=1;M++)x(M*.25,.5,.53,.12,.12,.09,l).rotation.z=.77}if(a===3)for(let M=-1;M<=1;M++)O(M*.51,.29-.12*Math.abs(M),.32,.24);if(a===4&&(_(0,.5,0,.83,.21,.76,h),_(0,.74,0,.44,.38,.43,o),L(0,0,0,.72,8,(M,C,j,w)=>_(M,.54,C,.11,.11,.11,v[w%7])),i.push(M=>y.rotation.y=M*2)),a===5){for(let M=0;M<3;M++)x(0,.17+M*.26,0,1.1-M*.24,.26,.93-M*.21,M%2?o:l);x(0,.94,0,.11,.36,.11,o),_(0,1.2,0,.1,.17,.1,c)}if(a===6){x(0,.43,0,.75,.87,.68,o),x(0,.92,0,.9,.11,.81,l),x(.16,1.12,0,.1,.57,.13,f).rotation.z=-.32;for(let M=0;M<6;M++)_((M%3-1)*.23,.19+.17*(M%2),.35,.1,.1,.09,h)}if(a===7||a===8)for(let M of g){for(let C=0;C<4;C++)x(M*(.41+C*.18),.2+C*(a===7?.24:.08),0,.24,.32,.21,C%2&&a===8?h:o),a===7&&x(M*(.41+C*.18),.44+C*.24,0,.09,.46,.11,o);a===8&&_(M*1.03,.37,0,.2,.2,.2,c)}if(a===9){for(let M=-2;M<=2;M++)_(M*.31,.58-.07*Math.abs(M),0,.4,.45,.42,l);for(let M=-2;M<=2;M++)x(M*.36,.1,.4,.07,.25,.07,m)}}else if(r<20)for(let M of g){let C=Lt(y,.23*M,1.16,-.34);i.push(j=>C.rotation.y=M*(.28+.42*A(j*(2+a*.28))));for(let j=0;j<6;j++){let w=[1.45,1.77,1.42,1.57,1.28,1.17,1.68,1.86,1.5,1.28][a]*(1-.082*j),P=Lt(C,0,.12,0);P.rotation.z=-M*(.49+j*(a===9?.46:.34));let H=a===7?v[j]:j%2?[c,l,h,p,h,l,h,m,l,f][a]:o;[2,5,8].includes(a)?dn(P,0,w*.68,0,a===2?.45:.31,w*.71,.12,H):st(P,0,w*.64,0,a===4?.3:.22,w*1.27,.17,H),[1,2,3,4,6,8,9].includes(a)&&(st(P,0,w*1.17,.1,.17,.21,.17,a===6?u:c).rotation.z=.77)}}else if(r<30){if(y.position.set(0,1,-.63),a===0)for(let M of g){x(M*.59,.3,0,.54,1.48,.64,l),_(M*.59,1.1,0,.27,.37,.31,o);let C=_(M*.59,-.62,0,.22,.44,.24,c);i.push(j=>C.scale.y=.4+.16*A(j*13))}if(a===1||a===7)for(let M=-5;M<=5;M++){let C=M*.31,j=Lt(y,0,0,0);j.rotation.z=C,st(j,0,.91,0,.14,1.83,.13,c),dn(j,0,1.45,0,.3,.64,.13,a===7?M%2?l:o:p),dn(j,0,1.73,.14,.17,.24,.1,a===7?u:m)}if(a===2)for(let M of g)x(M*.87,.36,0,.09,2.45,.1,c),x(M*1.24,.87,0,.76,1.24,.1,o),_(M*1.24,.88,.09,.28,.28,.06,l);if(a===3){_(0,.27,0,1.02,1,.63,o);for(let M=-2;M<=2;M++)x(M*.26,1.26,0,.22,.59,.3,p).rotation.z=-M*.52,_(M*.41,.3,.33,.07,.1,.09,c)}if(a===4||a===6){x(0,.21,0,1.97,1.58,.79,o);for(let M of g)if(a===4)x(M*.65,.21,0,.16,1.69,.91,c);else for(let C of[-.41,.41])_(M*.6,.13,C,.35,.35,.09,h),_(M*.6,.13,C*1.2,.16,.16,.09,m);x(0,1.1,0,1.31,.16,.23,a===4?c:h)}if(a===5){x(0,.76,0,.21,1.71,.21,o);for(let M of g)L(M*.51,1.78,0,.48,12,(C,j,w)=>_(C,j,w,.15,.15,.16,o));i.push(M=>y.rotation.y=M*2)}a===8&&(L(0,.45,0,1.52,12,(M,C,j,w,P)=>{x(M,C,j,.39,.29,.27,v[w%7]),x(M/2,(C+.45)/2,j,.06,1.51,.08,c).rotation.z=-P}),i.push(M=>y.rotation.z=M*.55)),a===9&&(L(0,.66,0,1.05,14,(M,C,j,w,P)=>_(M,C,j,.29,.59,.15,o).rotation.z=-P),_(0,.66,0,.84,.84,.23,ee))}else if(r<40){y.position.y=1.31;for(let M=0;M<9;M++){let C=M*d/9,j=Lt(y,1.38*A(C),.68,1.38*R(C));if(a===0){for(let w of g)dn(j,w*.08,0,0,.12,.11,.1,o);st(j,0,-.1,0,.17,.17,.12,o).rotation.z=.78}else if(a===1||a===9)dn(j,0,0,0,.22,.22,.22,M%2?l:o),a===1?st(j,0,0,0,.68,.05,.54,c).rotation.z=.32:dn(j,.08,.07,.08,.18,.18,.18,h);else if(a===3)for(let w=0;w<5;w++)dn(j,.12*A(w*d/5),.12*R(w*d/5),0,.09,.08,.09,o);else a===5?(dn(j,0,0,0,.32,.17,.19,o),st(j,0,-.25,0,.1,.35,.09,c).rotation.z=.45):a===6||a===7?dn(j,0,0,0,a===6?.29:.12,a===6?.29:.14,.12,M%2?c:o):st(j,0,0,0,.19,a===4?.32+M%3*.19:.23,.19,a===8?v[M%7]:o).rotation.z=a===4?0:.75;i.push(w=>{j.position.y=a===3?2-(w*.86+M*.39)%3:a===8?M*.29-1:a===5?1.66+.11*A(w*4+M):a===6?1.35:.81+.57*A(w*2+M)})}if(i.push(M=>y.rotation.y=M*(.53+a*.083)),a===4)for(let M of g)x(M*.62,.43,0,.27,.52,.46,o)}else{if(n(t[3]).add(y),y.position.set(.56,-.36,.44),x(0,.27,0,.11,1.66,.12,a===4?ee:c),a===0){L(0,1.46,0,.44,15,(C,j,w)=>_(C,j,w,.105,.105,.105,o));for(let C=0;C<3;C++){let j=_(.12*C,1.77,0,.14,.14,.14,f);i.push(w=>j.position.y=1.75+(w+C*.47)%1.44)}}if(a===1&&(_(0,1.43,0,.52,.52,.19,o),L(0,1.43,.2,.33,6,(C,j,w)=>_(C,j,w,.1,.1,.06,l))),a===2){x(0,1.08,0,.84,.14,.14,o);for(let C=-1;C<=1;C++)x(C*.38,1.42,0,.13,.83-.15*Math.abs(C),.12,o)}if(a===3){_(0,1.27,0,.5,.61,.49,o);for(let C of g)x(0,1.27+C*.54,0,.71,.16,.71,c);x(0,.6,0,.19,.35,.21,c)}if(a===4&&(x(0,1.25,0,.75,.43,.28,Od),x(0,1.68,0,.79,.52,.28,l),x(0,1.94,0,.8,.21,.3,o)),a===5){x(0,1.42,0,1.41,.79,.71,o);for(let C of g)x(C*.66,1.42,0,.21,.92,.82,c)}if(a===6){_(0,1.84,0,1.05,.5,1.05,l);for(let C of g)_(C*.59,2.22,0,.26,.26,.24,h),_(C*.33,1.98,.86,.18,.2,.1,h)}if(a===7&&(x(0,.6,0,.24,1,.2,h),_(0,1.39,0,.39,.47,.41,o),x(0,1.12,0,.72,.08,.74,h)),a===8&&S(0,1.41,0,.66,o),a===9){x(0,1.35,0,.71,1,.41,o),x(0,.91,0,.72,.15,.42,p);for(let C=-1;C<=1;C++)x(C*.21,1.55-.22*Math.abs(C),.23,.08,.13,.06,h)}}}window.cast=Je;var Ft=window.club;function Fx(e){e.userData.lift=0,e.userData.shoe=-1;for(let n of[0,2])e.children[n].children[1].visible=!e.children[n].getObjectByName("moonBoot");let t=[];e.traverse(n=>{n.name==="garment"&&t.push(n)});for(let n of t)n.removeFromParent()}function Fd(e,t,n){if(Fx(e),e.getObjectByName("moonSkirt")){let u=Object.values(t).filter(Boolean).map(p=>Number((p.base||p.id).slice(1).split("-")[0]));e.getObjectByName("moonBow").visible=!u.includes(0)&&!u.includes(7),e.getObjectByName("moonSkirt").visible=!u.includes(1)&&!u.includes(7),e.getObjectByName("moonPony").visible=!u.includes(6);for(let p of[0,2]){let m=e.children[p];m.getObjectByName("moonBoot").visible=!u.includes(2);for(let v of["moonShaft","moonTrim"])m.getObjectByName(v).visible=!u.includes(2)&&!u.includes(1)&&!u.includes(7);e.children[p+1].getObjectByName("moonCuff").visible=e.getObjectByName("moonBow").visible}}let i=u=>{let p=Lt(u,0,0,0);return p.name="garment",p},s=i(e),r=(...u)=>st(s,...u),a=[],o=e.children.slice(0,4),l=u=>{for(let p of[-1,1]){let m=Lt(s,p*.32,1.1,-.39);for(let v=0;v<6;v++)st(m,p*(.27+v*.14),.04+v*.115,0,.2,1.14-v*.075,.14,v%2?u:16771766).rotation.z=-p*.48;a.push(v=>m.rotation.y=p*(.24+Math.sin(v*4)*.45))}};function c(u){r(0,2.16,0,1.13,.24,.93,u);for(let p=-2;p<=2;p++)r(p*.22,2.34,.38,.14,p%2?.25:.46,.13,u);r(0,2.26,.5,.18,.18,.12,8645119).rotation.z=.78}function h(u,p){for(let m=0;m<4;m++)r(0,.68-p*m/4,0,.82+m*.12,p/4+.04,.64+.09*m,m===3?Ot:u)}function f(u){r(0,.69,-.53,1.2,1.5,.12,u).rotation.x=.19,r(0,1.26,-.35,1.21,.24,.44,Ot)}for(let u of Object.values(t)){if(!u)continue;if(u.dusk){if(u.slot==="mask"){r(0,1.91,-.02,1.12,.56,.99,1316392,.16),r(0,1.65,.42,1.05,.32,.17,1316392,.08),r(0,1.51,.49,.17,.2,.09,3423064).rotation.z=.78;for(let A of[-1,1]){r(.46*A,1.64,0,.17,.61,.87,1316392);for(let R=0;R<4;R++)r(A*(.39+R*.03),2.17+R*.1,.02,.29-R*.061,.16,.4-R*.08,1316392);r(.237*A,1.645,.519,.27,.07,.04,9364735).rotation.z=A*.24}}if(u.slot==="top"){r(0,.94,0,.78,.73,.59,1316392,.1);for(let A of[-1,1]){let R=i(o[A<0?1:3]);st(R,0,-.13,0,.306,.64,.44,1316392,.09),st(R,0,.01,0,.37,.26,.54,3423064,.08),st(R,0,-.42,0,.31,.33,.4,3423064),r(.18*A,1.09,.31,.38,.3,.12,3423064).rotation.z=A*.17;for(let L=0;L<3;L++)r(A*(.08+.087*L),1.05+.038*L,.39,.093,.12-L*.021,.04,8746180).rotation.z=.44*A}r(0,1.05,.41,.112,.112,.05,8447999).rotation.z=.78}if(u.slot==="belt"){r(0,.676,0,.85,.16,.71,16760649);for(let A=-2;A<=2;A++)r(A*.166,.68,.366,.14,.185,.088,A===0?16760649:12024872);r(0,.68,.427,.09,.09,.03,1316392).rotation.z=.785}if(u.slot==="bottom"||u.slot==="shoes")for(let A of[0,2]){let R=i(o[A]);u.slot==="bottom"?(st(R,0,-.2,0,.338,.46,.41,1316392),st(R,0,-.236,.19,.275,.18,.09,3423064)):(st(R,0,-.475,.078,.353,.245,.57,1316392),st(R,0,-.35,0,.36,.13,.45,3423064),st(R,0,-.56,.08,.357,.06,.58,8746180))}if(u.slot==="back")for(let A of[-1,1])for(let R=0;R<7;R++){let L=Lt(s,A*(.058+R*.072),1.31,-.38),O=1.26-.22*Math.sin(R%3*Math.PI/3);st(L,0,-O/2,0,.21,O,.11,R%3===0?3423064:1316392),st(L,0,-O,.01,.18,.07,.115,8746180),L.rotation.z=A*R*.099,L.rotation.x=.35,a.push(S=>L.rotation.x=.38+.16*Math.sin(S*4-R*.55))}continue}if(u.delivery){zx(s,o,i,a,u);continue}let[p,m]=(u.base||u.id).slice(1).split("-").map(Number),v=parseInt(u.color.slice(1),16),g=2367530;if(p===0||p===7){r(0,.91,0,.75,.7,.53,v);for(let d of[-1,1])st(i(o[d<0?1:3]),0,-.14,0,.25,m===5?.25:.5,.36,v);if([0,1,4,7].includes(m)||p===7){for(let d of[-1,1])r(d*.12,1.08,.3,.13,.36,.05,m===1?wt:xt).rotation.z=.47*d;r(0,.94,.345,.075,.33,.06,Fe),r(0,1.13,.36,.12,.11,.06,Ot).rotation.z=.785;for(let d=0;d<3;d++)r(.12,.68+d*.11,.29,.043,.043,.04,Ot)}if(p===0){if(m===1&&r(0,.47,-.32,.8,.71,.12,v),[3,9,10,11].includes(m)&&h(v,m===11?.36:.65),m===4&&r(-.21,1.05,.31,.19,.07,.05,Ot),(m===2||m===5)&&r(.17,.94,.3,.2,.18,.05,xt),m===6||m===8)for(let d=-2;d<=2;d++)r(.13*d,.9,.3,.064,.62,.05,xt).rotation.z=m===8?.35:0;m>=9&&r(0,.8,.33,.83,.15,.09,15974253)}else{if([0,1,7,10].includes(m)&&f(m===7?Fe:v),m<2&&c(Ot),[1,3,9,10].includes(m)&&h(v,.62),m===2&&(r(0,2.11,0,1.47,.23,1,wt),r(0,2.29,0,.84,.33,.72,wt),r(.19,1.58,.45,.28,.25,.1,wt)),m===3)for(let d=0;d<6;d++)r(0,2.14+.13*d,0,1.27-d*.2,.15,1.18-d*.19,v);if(m===4){r(0,2,0,1.15,.5,1.1,Cn);for(let d=0;d<5;d++)r(0,.7+d*.32,-.49,.26,.32,.46,Ot).rotation.x=.6;r(0,1.78,.55,1,.23,.33,Cn)}if([5,8].includes(m)&&(r(0,1.7,0,1.17,1.08,1,xt),r(0,1.68,.52,1.04,.63,.15,m===5?3438746:wt),r(0,1.77,.61,.79,.08,.02,9169151)),m===6&&(l(xt),r(0,2.48,0,.86,.08,.65,Ot)),m===9&&r(0,1.59,.47,1,.2,.1,Ot),m===11){for(let d=0;d<6;d++)r(.026*d*d,2+d*.14,0,1-d*.15,.2,.85-d*.1,Ot);r(0,.53,0,1,.84,.78,Ot)}}}else if(p===2)kx(e,i,m,v,a);else if(p===1)if(p===1&&(m===4||m===6))h(v,m===4?.56:.29);else for(let d of[0,2]){let y=i(o[d]),x=p===1&&m>=3?.41:.337;p===1?(st(y,0,m===2?-.1:-.22,0,x,m===2?.29:.51,.41,v),m===5&&st(y,0,-.39,.03,.46,.19,.48,v),m===1&&st(y,0,-.25,.225,.26,.04,.02,xt)):(st(y,0,-.49,.06,.36,.23,.51,v),st(y,0,-.58,.06,.37,m===5?.19:.063,.52,m===2?xt:wt),m===1&&st(y,0,-.65,-.1,.16,.21,.13,v),m===3&&st(y,0,-.31,0,.37,.46,.42,v),m>=2&&st(y,0,-.43,.23,.33,.085,.21,m===6?Ot:xt))}else if(p===3){for(let d of[-1,1])r(d*.23,1.58,.457,.49,.31,.1,v).rotation.z=d*(m%3)*.22,r(.18*d,1.58,.53,.135,.105,.04,wt),[1,2,6].includes(m)&&(r(d*.48,2.09,.1,.32,m===1?.32:.65,.25,v,.12).rotation.z=-d*.34),(m===6||m===0)&&(r(d*.56,1.74,.45,.2,.55,.1,Ot).rotation.z=-d*.62);m===3&&r(0,1.96,0,1.17,.61,1,v),m===4&&r(.13,1.39,.47,.34,.22,.09,v)}else if(p===4||p===5){if(u.slot==="head"&&(m===6?c(Ot):(r(0,2.07,0,m===8?1.65:1.33,.12,1.17,v),r(0,2.27,0,1,.38,.86,v),r(0,2.2,0,1.03,.11,.91,Fe))),u.slot==="mask"&&r(0,1.59,.47,1,m===5?.4:.22,.16,g),u.slot==="ears")for(let d of[-1,1])r(d*.56,1.49,0,.18,p===5?.46:.18,.3,v);if(u.slot==="neck"&&r(0,1.14,.33,.26,.21,.07,Ot),u.slot==="hand"){let d=i(o[3]);if(st(d,.22,-.52,.25,.54,.57,.18,v),p===4&&m===5&&(st(d,.45,.18,0,.06,1.86,.06,ee),st(d,.45,1.2,0,1.79,.22,1.38,v)),p===5&&(st(d,.22,-.52,.355,.38,.34,.05,wt),m===0&&st(d,.22,-.79,.55,.8,.08,.61,v),m===3&&st(d,.22,-.52,.43,.28,.28,.2,Od),m===4))for(let y of[-1,1])st(d,.22+y*.31,-.52,.34,.15,.42,.13,Ne)}u.slot==="back"&&(p===4?l(v):r(0,.87,-.47,.83,1,.5,v))}else if(p===6){if(r(0,1.99,0,1.07,.46,.93,v,.16),[0,1,2,6].includes(m))for(let d of[-1,1])r(d*.49,1.55,0,.24,m===2?1.44:.82,.73,v,.11);m===4&&r(0,1.26,.36,.66,.35,.24,v),m===5&&r(0,2.36,0,.22,.74,.9,v)}else if(p===8){if(m===0&&l(Ot),m===1&&c(10939130),m===4&&f(Fe),m===2||m===5){let d=Lt(s,1,.48,0);for(let y=0;y<5;y++)st(d,y*.18,.12*Math.sin(y),0,.32,.36,.4,m===2?Ot:xt,.11);st(d,0,.1,.21,.07,.07,.04,wt),a.push(y=>d.position.y=.52+.17*Math.sin(y*3))}if(m===3||m===6){m===6&&f(5787053);for(let d=0;d<9;d++){let y=r(0,0,0,.093,.1,.1,Ot);a.push(x=>y.position.set(Math.sin(x+d)*.89,(x+d*.32)%2.7,.65*Math.cos(x+d)))}}}}return n&&(r(0,2.32,0,.65,.54,.61,Ne),r(0,2.71,0,.27,.28,.26,Ot),r(.81,1.6,0,.036,2.3,.036,xt),r(.81,2.78,0,.62,.77,.6,Fe,.25)),a}var Od=12240334,io=new Io({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});function Bd(){let e=new Po,t=new Uo(16772564,2.2);return t.position.set(-3,6,7),e.add(t,new No(16774115,12362390,2.15)),e}function Vd(e,t){let n=e.body.clone();n.visible=!0,n.position.set(0,0,0),n.scale.setScalar(1),n.rotation.set(0,0,0);for(let i=0;i<4;i++)n.children[i].rotation.set(0,0,0);return Fd(n,t,Ft.born(Ft.uid(e))),n.position.y=n.userData.lift,n}window.paintAvatar=(e,t,n,i)=>{let s=Bd(),r=Vd(t,n);s.add(r),r.rotation.y=-.43;let a=new Ds(-1.82,1.82,1.72,-1.72,.1,50);if(a.position.set(0,2.4,8),a.lookAt(0,1.32,0),r.userData.rabbit&&(a.zoom=.73,a.position.y=3,a.lookAt(0,1.94,0),a.updateProjectionMatrix()),i>=150){r.visible=!0,r.updateMatrixWorld(!0);let l=new Fi,c=new Fi;if(r.traverseVisible(h=>{h.isMesh&&(h.geometry.boundingBox||h.geometry.computeBoundingBox(),l.union(c.copy(h.geometry.boundingBox).applyMatrix4(h.matrixWorld)))}),!l.isEmpty()){let h=l.getCenter(new Q),f=l.getSize(new Q),u=Math.max(3.48,f.x*1.13,(f.y+.18*f.z)*1.15);a.zoom=3.44/u,a.position.copy(h).add(new Q(0,1.15,9)),a.lookAt(h),a.updateProjectionMatrix()}}io.setSize(i*2,i*2,!1),io.render(s,a);let o=add(e,"canvas","","portrait");o.width=o.height=i*2,o.style.width=i+"px",o.setAttribute("aria-label",t.name),o.getContext("2d").drawImage(io.domElement,0,0)};window.partyRoom=(e,t,n)=>{for(let i=0;i<t.length;i+=6){let u=function(p){!a.isConnected||!dialog.open||(l.forEach((m,v)=>{let g=Rn||Math.sin(p*46e-5+v*4)<.72;m.position.y=g?.46:.03+m.userData.lift,m.children[0].rotation.x=m.children[2].rotation.x=g?-1.47:0,m.children[3].rotation.z=Rn?0:.3+.31*Math.sin(p*.002+v)}),io.setSize(960,486,!1),io.render(s,c),a.getContext("2d").drawImage(io.domElement,0,0),!Rn&&dialog.open&&setTimeout(()=>u(performance.now()),230))},s=Bd(),r=add(e,"div","","restaurant"),a=add(r,"canvas"),o=t.slice(i,i+6),l=[];a.width=960,a.height=486;let c=new Ds(-7,7,3.7,-3.7,.1,60);c.position.set(0,8,14),c.lookAt(0,1.5,0);let h={Beach:Ii,Birthday:10832744,Garden:Cn}[n.theme]||Fe;st(s,0,-.18,0,24,.36,18,12817768),st(s,0,3,-3.6,22,7,.2,h),gn(s,0,3.23,-3.3,5.7,1.1,n.id==="china-2027"?["321 \u70E7\u70E4"]:[n.title],"#52121a","#ffde89");for(let p of[-6,-4,4,6]){st(s,p,3.5,-2.9,.85,1.09,.85,Ne,.3);for(let m of[-1,1])st(s,p,3.5+m*.54,-2.9,.45,.16,.45,Ot)}st(s,0,.86,0,6.6,.25,2.14,8860458,.12);for(let p=-3;p<=3;p++){st(s,p,1,0,.89,.09,1.14,xt,.04);for(let m=-1;m<=1;m++)st(s,p+m*.22,1.13,0,.2,.2,.57,[Cn,Ne,Ot,ee][(p+3)%4]),p<0&&st(s,p+m*.22,1.15,.3,.032,.04,.8,ee)}o.forEach((p,m)=>{let v=Vd(p,Ft.wardrobe(Ft.uid(p))),g=[-2,0,2,-4.25,4.25,0][m],d=m<3?-1.46:m===5?2:0;v.position.set(g,v.userData.lift,d),v.rotation.y=-g*.18,s.add(v),l.push(v),st(s,g,.3,d,.96,.6,.87,wt)});let f=add(r,"div","","names");for(let p of o)btn(f,p.name,()=>Ft.profile(p));u(0)}};window.greet=(e,t)=>{Pd(e),e.tag.textContent=e.name+" \xB7 "+t,setTimeout(()=>e.tag.textContent=e.name,2600)};Kt("reset").onclick=()=>{Xi(),An(0)};window.dressTick=e=>{if(e.hero){let s=e.body.getObjectByName("moonPony");s&&(s.rotation.z=.014*Math.sin(_i*3))}let t=e.profile.giantBadge&&!e.play&&!e.seat&&!e.jpSuit&&!e.twHide;e.profile.giantBadge&&e.hit.classList.toggle("giantHit",!!t);let n=e.action!=="idle"&&!!e.seat,i=t?4.15:n?e.action==="tuk"?1.02:1.22:e.profile.manager?1.78:1.5;window.magicTick?.(e),e.play&&(e.body.position.y=(e.body.userData.lift||0)*i*(e.play.size??1)*(e.magicScale||1)),e.body.scale.setScalar(i*(e.play?.size??1)*(e.magicScale||1)),e.play||(e.body.position.y=(e.poseY||0)+(n||e.action==="sleep"?0:(e.body.userData.lift||0)*e.body.scale.x)),e.fx?.forEach(s=>s(_i)),e.envelope&&(e.envelope.hidden=e.hit.hidden,Mn(e.envelope,e.root.position.x+1.4,e.root.position.y+i*2.74,e.root.position.z)),e.bubble&&(e.bubble.hidden=e.hit.hidden||!(e.tag.classList.contains("active")||e===rn),Mn(e.bubble,e.root.position.x,e.root.position.y+i*2.75+.94,e.root.position.z))};window.updateCast=()=>{for(let e of Ft.all("person").reverse()){let t=Je.find(n=>Ft.uid(n)===e.id);if(!t){let n={...e.data,id:e.id,look:Vs.length,scale:1};Vs.push(n),Td(Vs.length-1,n),t=Je.at(-1)}Object.assign(t.profile,e.data),t.name=t.tag.title=t.tag.textContent=e.data.name,t.tag.classList.toggle("manager",e.data.manager),t.tag.classList.toggle("giantBadge",!!e.data.giantBadge),t.hit.setAttribute("aria-label",t.name),[...Ws.options].some(n=>n.value===e.data.department)||Ws.add(new Option(e.data.department,e.data.department))}for(let e of Je){let t=Ft.uid(e),n=Ft.wardrobe(t),i=Ft.born(t),s=JSON.stringify([n,i]);dd(e,Ft.one("expression",t)?.mood||""),e.lookKey!==s&&(e.fx=Fd(e.body,n,i),e.lookKey=s),t===Ft.current()&&Ft.unread()?(e.envelope??=add(fe,"button","","letter"),e.envelope.textContent="\u2709 "+Ft.unread(),e.envelope.onclick=()=>document.getElementById("mail").click()):(e.envelope?.remove(),e.envelope=null);let r=Ft.one("profile",t)?.status;r?(e.bubble??=add(fe,"span","","bubble"),e.bubble.textContent=r):e.bubble&&(e.bubble.remove(),e.bubble=null)}Qe(0)};window.updateCast();window.startClub();function Ox(e){let c=(d,y,x,_,A,R,L)=>st(e,d,y,x,_,A,R,L,0),h=(d,y,x,_,A,R=.022)=>c(d,R-.04,y,x,.08,_,A);function f(d,y,x=4,_=5603152){h(d+.38,y+.4,2.75,2.35,6849873,.076),c(d,x*.43,y,.52,x*.86,.56,ee),c(d,x*.77,y,2.85,1.75,2.65,_),c(d-.42,x*.77+1.19,y-.16,1.95,.85,1.86,_===3563083?5603152:9154130),c(d+.98,x*.77+.76,y+.55,1.2,.69,1.33,_)}function u(d,y,x,_=!1,A=12801097){c(d,.24,y,_?1.24:x,.42,_?x:1.24,12155220),c(d,.58,y,_?1.12:x-.15,.42,_?x-.15:1.12,3563083);for(let R=.5;R<x;R+=.85){let L=R-x/2;c(d+(_?0:L),.88+.12*Math.cos(R*5),y+(_?L:0),.52,.38,.5,Math.floor(R)%3?A:Ve)}}function p(d,y){for(let x of[-1,1])c(d+x*1.4,.38,y,.32,.72,1.36,wt);for(let x of[-1,0,1])c(d,.81,y+x*.43,4.25,.18,.37,ee);c(d,1.29,y-.58,4.25,.75,.24,10051903)}function m(d,y,x=Ve){c(d,1.67,y,.21,3.28,.21,wt),c(d,.27,y,.6,.52,.6,wt),c(d,3.28,y,.76,1.04,.76,x),c(d,3.91,y,1,.22,1,wt),c(d,4.14,y,.4,.26,.4,Ot)}function v(d,y,x){c(d,1,y,6,2,3.45,x),c(d,2.04,y,6.42,.2,3.88,16769452);for(let _ of[-1,1])c(d+_*2.67,3.1,y,.24,2.7,.25,ee);for(let _=-3;_<=3;_++)c(d+_*.94,4.69,y,.94,.26,4.43,_%2?x:xt).rotation.x=.16,c(d+_*.94,4.06,y+2.12,.94,.59,.28,_%2?x:xt),c(d+_*.65,2.37,y+.83,.42,.53,.43,[12801097,Cn,Ve][(_+3)%3]);for(let _ of[-1,1])na(e,d+_*3.6,y+1)}function g(d,y,x){for(let _ of[-1,1])c(d+_*x/2,3.25,y,.2,6.5,.2,ee);for(let _=0;_<x;_++){let A=6.52-1.53*Math.sin(Math.PI*_/x);c(d+_-x/2,A,y,1.1,.1,.1,wt).rotation.z=-.22*Math.cos(Math.PI*_/x),_%2&&c(d+_-x/2,A-.38,y,.48,.69,.48,[12801097,Ve,xt,2714224][(_>>1)%4])}}h(-256,-33,171,21.95,9612657);for(let d=0;d<43;d++){let y=-340+d*3.92;f(y,-40+1.2*Math.sin(d*3.4),4.6+1.3*Math.sin(d),d%3?3563083:5603152),d%3!==1&&f(y+1.45,-35+.83*Math.cos(d),3.75,d%2?5603152:3563083)}h(-256,-26,168,4.6,14925458,.064);for(let d=-338;d<-172;d+=12)m(d,-28.8);h(-190,-2,39,43,9612657),h(-190,-2.6,42,5.2,14925458,.07),h(-210,-2,2.6,45,14925458,.08);for(let d of[-202,-190,-177]){for(let y of[-14,9]){h(d,y,11.8,14,16769452,.048),h(d,y,11.22,13.42,y<0?14067582:14858630,.066),h(d,y+8,4,4.3,14925458,.075);for(let x of[-1,1])u(d+4.17*x,y+7.53,2.9,!1,d===-190?15567513:12801097)}for(let y=0;y<6;y++)h(d-5+y*2,-2.55,1.88,3.8,15980716,.088);u(d,-22.3,10,!1,16033376)}for(let d of[-208.4,-196,-183.5,-171.8]){for(let y of[-22,-8,1,15]){if(y===15||y===-8){u(d,y-1,2.8,!0,16102565);continue}f(d,y,y===1?3.45:4.3,d<-190?3563083:5603152)}m(d,-4.7)}for(let d of[-202,-190,-177])p(d,-.36);for(let d of[-202,-177])v(d,-31,d===-202?12801097:2714224);g(-190,-21,34),h(-242,-2,63,43,9612657),h(-242,15,62,8,14925458,.059);for(let d=0;d<14;d++){let y=-272+d*4.65;f(y,-22+Math.sin(d*2),3.5+Math.sin(d),d%2?3563083:5603152),d%3===1&&f(y,-17,3.1)}for(let d of[-273,-212.2])for(let y=-16;y<=13;y+=4.5)f(d,y,4+Math.sin(y),3563083);for(let d=0;d<7;d++)f(-264+d*3,7+1.3*Math.sin(d),3.2,5603152);for(let d of[-1,1]){let y=-242+d*28;v(y,14,d===1?2714224:12801097),u(y,18,9),m(y-d*4,18);for(let x=0;x<4;x++)c(-242+d*(5+x*3.85),2.5,9.35,.31,5,.31,ee);for(let x=0;x<14;x++)c(-242+d*(4.2+x),5.2,9.35,.99,.28,2.4,x%2?2714224:xt).rotation.x=.17}h(-308,-2,67,43,8693610);for(let[d,y]of[[-329,12],[-306,10],[-285,10]]){for(let x of[-1,1]){let _=d+x*(y-1.15);for(let R of[-17,-11,-5,1])R===1||R===-11?u(_,R,3.5,!0,16028009):f(_,R,3.4+Math.sin(R),R<0?3563083:5603152);for(let R=0;R<3;R++)c(d+x*(4.9+R*1.35),.48,18,1.13,.38,2.32,R%2?xt:2714224);let A=d+x*6.32;c(A,1.65,17,.14,3.1,.14,ee);for(let R=-2;R<=2;R++)c(A+R*.79,3.15-.16*Math.abs(R),17,.79,.34,3.14,R%2?xt:d===-306?2714224:12801097);m(d+x*3.1,18.9)}for(let x=-8;x<=8;x++)c(d+x*.93,11.56,-16.4,.9,.47,.53,x%2?xt:2714224),c(d+x*.93,.61,5,.8,.22,.35,xt);for(let x=0;x<12;x++)h(d+(x%2?-1:1)*(3+x%5),7+x*.76,1.17,.13,11071471,.49);g(d,-22,18)}for(let d of[-339,-318,-295,-274,-227,-216,-196,-183])u(d,20.75,5),m(d,20.57);for(let d of[-337,-331,-325,-291,-285,-279]){let y=2.5+1.2*Math.sin(d);c(d,.52,35,4.3,1.04,3,3754099);for(let x=-1;x<=1;x++)c(d+x*.99,1+y*.5,35,.74,y+.66*Math.cos(d+x),.74,x?7827900:7527133).rotation.z=-x*.26}for(let d of[-1,1])for(let y=d<0?3:0;y<7;y++){let x=-308+d*(26+2*Math.sin(y)),_=47+y*4;c(x,.48,_,2.35,.87,2.42,3622258),c(x,1.03,_,1.66,.25,1.72,y%2?8772318:12753919),c(x,1.71,_,1,1.3,1,5852815)}}var sn={},pn=5369838,Hs=7819746,Yn=14238835,Ve=16763986,Hn=2236472,ai=[Yn,Ve,pn,Hs,8439894,16744773],Hd=[["run","Fashion Runway",-152,56,8,16,8],["fans","Front Row",-163,56,3,14,7],["mystery","The Mystery Claw",-134,49,9,9,6],["king","Royal Throne",-114,49,8,9,1],["disco","Disco Plaza",-125,67,18,8,15],["racer","Rainbow Racer",-329,-3,12,22,4],["spiral","Extreme Spiral",-306,-3,10,22,4],["raft","Family Raft",-285,-3,10,22,6],["mega","Mega Roller Coaster",-242,-3,32,22,16],["claw","Human Claw",-202,-14,7,10,4],["cake","Birthday Cake",-190,-14,7,10,5],["keys","Giant Keyboard",-177,9,7,10,6],["cannon","Human Cannon",-202,9,7,10,6],["bounce","Trampoline",-190,9,6,10,4],["sumo","Sumo Arena",-177,-14,5,10,2],["ufo","UFO Invasion",-308,54,33,23,16],["space","Zero Gravity",-222,54,51,23,30]];for(let[e,t,n,i,s,r,a]of Hd)sn[e]={id:e,title:t,x:n,z:i,w:s,d:r,cap:a,players:[],t:0,running:!1,mode:0,anim:[],theme:0};var Zf=new Map;function Gi(e,t,n,i,s,r,a=1){let o=n+"-"+a;Zf.has(o)||Zf.set(o,new si({color:n,transparent:a<1,opacity:a,depthWrite:a===1,roughness:.39,side:ni}));let l=new Be(t,Zf.get(o));return e.add(l),l.position.set(i,s,r),l}function pr(e,t,n,i,s,r,a,o=24){return Gi(e,new Ns(s,s,r,o),a,t,n,i)}function vn(e,t,n,i,s,r,a=1){return Gi(e,new Zr(s,16,12),r,t,n,i,a)}function Ci(e,t,n,i,s,r,a){return Gi(e,new or(s,r,7,44),a,t,n,i)}function rh(e,t,n,i,s){let r=[];for(let l=0;l<t;l++)r.push(...n.map(c=>(Math.random()-.5)*c));let a=new un;a.setAttribute("position",new Re(r,3));let o=new Lo(a,new Wr({size:s,color:i,transparent:!0,opacity:.87}));return e.add(o),o}function Bx(e,t){let{id:n,x:i,z:s,w:r,d:a}=e,o=e.root=Lt(Se,i,0,s),l=Lt(t,i,0,s),c=(...y)=>st(l,...y),h=(...y)=>pr(l,...y),f=(...y)=>vn(l,...y),u=(...y)=>Ci(l,...y);function p(y){e.anim.push(y)}function m(y,x,_,A,R,L){return Gi(o,new ui(A,R,L),9760511,y,x,_,.135)}function v(y,x,_,A){for(let R=-_;R<=_;R++)c(R*.85,y,x,.29,.29,.27,R%2?A:xt)}if(n==="run"){o.scale.x=l.scale.x=1.28,o.scale.z=l.scale.z=1.18,c(0,.37,0,10,.74,26,wt),c(0,.76,0,6,.08,26,Fe),c(0,4,-11,12,8,.6,Hn),gn(o,0,6,-10.4,9.3,2.1,["FASHION WEEK"],"#281623","#ffdeb1");for(let y of[-1,1]){c(y*3,.81,0,.13,.07,26,Ot),c(y*5,4,-10,1.2,8,.32,Fe);for(let _=-8;_<=10;_+=3)f(y*4.4,.92,_,.19,Ve);let x=Gi(o,new Yr(2.17,9,16),16769952,y*2,5,-2,.13);p(_=>{x.position.z=-7+14*(ae(_%8/3)-ae((_%8-5)/3)),x.rotation.z=y*.35+.24*Math.sin(_)}),c(y*4.4,8,-2,.75,.78,1,wt),c(y*4.4,7.6,-2,.68,.16,.85,Ve)}c(0,8,-10,9,.18,.23,wt);for(let y of[-1,1]){let x=y*3.9;c(x,1.45,11,.88,1.45,.79,wt),c(x,2.54,11,1,1,.9,xt),c(x,3,11,1.13,.42,1,wt),c(x,2.48,10.46,1,.67,.36,wt);let _=vn(o,x,2.91,10.25,.45,16776429);p(A=>_.visible=e.running&&!Ke&&A%8>4&&A%8<4.18)}}else if(n==="fans")for(let y=-3;y<=3;y++)c(0,.58,y*3,2.8,1.1,2.2,Fe),c(-1.24,1.57,y*3,.4,1.66,2.22,Hn);else if(n==="mystery")Xx(e,o,l);else if(n==="king"){c(0,.15,1,10,.3,10,Fe);for(let y=0;y<3;y++)c(0,.3+y*.31,0,9-y*1.2,.32,7-y,Ot);c(0,3.7,-1.7,5,6,1,Ot),c(0,3.75,-1.2,4.36,5,.8,Fe),c(0,1.32,0,5,1,3.5,Fe);for(let y of[-1,1])c(y*2.35,1.87,0,.74,1.77,4,Ot),f(y*2.35,2.88,1.63,.51,Ve),c(y*4,4,-3,2,8,.4,Fe);for(let y=-2;y<=2;y++){let x=7+Math.abs(y%2)*.44;c(y,x,-1.72,.82,1,.5,Ve).rotation.z=.78,f(y,x+.72,-1.72,.21,Ne)}Gi(o,new Yr(3,10,12),Ve,0,5,0,.095)}else if(n==="disco"){c(0,.23,0,33,.46,12,wt);for(let x=-7;x<=7;x++)for(let _=-2;_<=2;_++){let A=st(o,x*2,.49,_*2,1.92,.1,1.92,Yn);p(R=>A.material=Tn[ai[(Math.floor(R*2)+x+10+_+e.theme*2)%6]]||A.material)}for(let x of ai)c(0,.16,0,.1,.1,.1,x);let y=Lt(o,0,6.4,-2);vn(y,0,0,0,1.45,11586797);for(let x=0;x<48;x++){let _=x*Oe/12,A=Math.floor(x/12)*.58-.9;st(y,1.46*Math.cos(_)*Math.cos(A),1.45*Math.sin(A),1.46*Math.sin(_)*Math.cos(A),.39,.39,.39,ai[x%6])}p(x=>y.rotation.y=x);for(let x of[-1,1]){c(x*15,2,-4,2.2,4,2,wt);for(let _ of[1.1,2.8])u(x*15,_,-2.98,.61,.14,xt)}}else if(n==="claw"){c(0,.7,0,11,1.4,7,Yn),c(0,4,-3.46,10,7,.3,4861281);for(let y of[-1,1])c(y*5,4,0,.38,7.4,7,Ve);c(0,8,-3,11,.8,1,Yn),v(8,3.52,5,Ot),m(0,4,3.31,10,6,.1),e.hook=Lt(o,0,6.5,0),e.wire=st(o,0,7,0,.13,1,.13,xt);for(let y of[-1,1])st(e.hook,y*.53,-.52,0,.19,1.27,.28,xt).rotation.z=y*.55;c(4,.5,4,2.2,1,2,wt)}else if(n==="cake"){for(let y=0;y<3;y++){let x=5.66-y*1.62;h(0,1+y*1.63,0,x,1.87,16029596),h(0,1.89+y*1.63,0,x+.1,.34,xt);for(let _=0;_<12;_++)f(x*.94*Math.cos(_*Oe/12),2.15+y*1.63,x*.94*Math.sin(_*Oe/12),.26,Ne)}e.flames=[];for(let y=-1;y<=1;y++)c(y,6,0,.34,1.56,.34,ai[y+2]),e.flames.push(vn(o,y,6.98,0,.31,Ve))}else if(n==="keys"){e.keys=[],c(0,.25,0,11.8,.5,10,Hn);for(let y=0;y<12;y++){let x=(y%4-1.5)*2.78,_=(Math.floor(y/4)-1)*3,A=st(o,x,.81,_,2.61,.86,2.79,xt);e.keys.push(A);let R=gn(A,0,.46,0,1.27,1.2,["QWERASDFZXCV"[y]],"#fff0cf","#31284a");R.rotation.x=-1.57}}else if(n==="cannon"){for(let x of[-1,1]){let _=h(-2,1.45,2+x*1.25,1.4,.4,Ot);_.rotation.x=1.57}let y=h(-2,2.63,2,1.51,5,Hn);y.rotation.z=-.58,h(-.62,4.75,2,1.78,.6,Ne).rotation.z=-.58;for(let x=0;x<3;x++)h(3,.23+x*.09,-2,2.5-x*.68,.14,x%2?xt:Ne)}else if(n==="bounce"||n==="sumo"){if(h(0,.8,0,5.55,1.4,n==="sumo"?Ne:Ii),h(0,1.56,0,5.1,.24,n==="sumo"?15381863:Hn),u(0,1.64,0,5.22,.43,n==="sumo"?Ot:pn).rotation.x=1.57,u(0,1.7,0,3.55,.08,xt).rotation.x=1.57,n==="bounce")for(let y of[-1,1])h(y*4.8,1.63,-3,1.4,2.54,Yn)}else n==="space"?(Vx(e,o,l),o.scale.x=l.scale.x=1.48):Hx(e,o,l);let g=n==="cake"?s-4:n==="ufo"?s+10:n==="mega"?s+22:n==="space"||n==="run"?s+15:n==="fans"?s+10:n==="disco"?s+6:s+a*.73;ye(e.title,i,g,.45,()=>$n(n));let d=co.at(-1).node;d.dataset.play=n,d.classList.add("playSign"),e.label=d}function Vx(e,t,n){let i=st(t,0,-.28,0,69,.55,48,1052204);i.material=new di({uniforms:{phase:{value:0}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec2 v;uniform float phase;
 float noise(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.545);}
 void main(){vec2 p=v-.5;float wave=p.y+.54*p.x+.044*sin(p.x*13.+phase);
 float f=exp(-7.*abs(wave))*(.5+.5*noise(floor(v*260.)));
 vec3 c=mix(vec3(.043,.047,.155),vec3(.295,.12,.54),f);
 c+=vec3(.025,.19,.36)*exp(-13.*abs(wave+.12));
 if(noise(floor(v*vec2(310.,190.)))>.993)c+=vec3(.6);
 gl_FragColor=vec4(c,1.);}`}),e.sky=i,vn(t,0,0,0,1,8549605,.066).scale.set(26,10,18);for(let o=0;o<3;o++){let l=Ci(t,0,.25,0,25+o*.77,.12,o===0?pn:Hs);l.rotation.x=1.57,l.scale.y=.73}for(let o of[-1,1]){let l=Gi(t,new or(25,.115,8,72,Math.PI),8420044,0,.3,0);l.scale.y=.39,l.rotation.x=o*.56;for(let c=-2;c<=2;c++){let h=c*.41;st(n,o*26*Math.cos(h),.51,18.4*Math.sin(h),1.72,.94,2.7,5132931).rotation.y=-o*h,st(n,o*26*Math.cos(h),1,18.4*Math.sin(h),1.06,.12,2,pn).rotation.y=-o*h}}e.planets=[[-14,3,-5,3.33,7882205],[0,3,3,2.28,1477059],[14,4,-4,3.03,15565649]];for(let[o,l,c,h,f]of e.planets){let u=Lt(t,o,l,c);vn(u,0,0,0,h,f);for(let p=0;p<3;p++)Ci(u,0,0,0,h*(1.26+p*.11),.084,p===1?xt:pn).rotation.set(1.22,.32,.17);for(let p=0;p<10;p++)vn(u,Math.cos(p*2.4)*h*.91,Math.sin(p*1.3)*h*.65,.51*h,.12+p%3*.1,xt,.54);e.anim.push(p=>{u.position.y=l+.35*Math.sin(p*.53+o),u.rotation.z=.25*Math.sin(p*.3+o)})}e.hole=Lt(t,-19,2.5,8),vn(e.hole,0,0,0,2.03,393241);for(let o=0;o<6;o++){let l=Ci(e.hole,.18*Math.sin(o),0,0,2.19+o*.26,.09,o%2?11170815:5557503);l.rotation.x=.5+o*.16}let r=rh(e.hole,260,[8,7,2],12503807,.12),a=rh(t,innerWidth<700?290:870,[66,13,39],16770046,.081);e.props=[];for(let o=0;o<7;o++){let l=Lt(t,-24+o*8,2,11*(o%2?1:-1)),c=(...f)=>st(l,...f);if(o===0&&(c(0,0,0,1.55,.16,1.5,wt),c(0,.8,-.67,1.52,1.57,.18,Hs),c(0,-.45,0,.2,1,.2,xt),c(0,-1,0,1.58,.16,.35,xt)),o===1&&(c(0,0,0,1.82,.12,1.32,xt),c(0,.72,-.6,1.79,1.36,.13,Hn),c(0,.71,-.51,1.59,1.14,.04,pn)),o===2&&(pr(l,0,0,0,.56,1.08,xt),Ci(l,.58,0,0,.37,.083,xt),pr(l,0,.55,0,.45,.04,ee)),o===3)for(let f=0;f<3;f++)c(f*.5,0,0,1,.05,1.48,xt).rotation.z=f*.47;o===4&&(vn(l,0,0,0,.98,xt),c(0,0,.56,1.68,1.05,.88,Hn,.32)),o===5&&(c(0,0,0,1.28,1.38,.56,Yn),c(0,.42,0,2.26,.56,.62,Yn)),o===6&&vn(l,0,0,0,1.23,7656391),e.props.push(l);let h=l.position.clone();e.anim.push(f=>{let{fly:u,until:p}=l.userData;if(u?.play?.id==="space"&&f<p&&e.running){let m=u.root.position;l.position.lerp(oe((m.x-e.x+2)/1.48,m.y+1.2,m.z-e.z),.15),l.rotation.y=f;return}l.userData.fly=null,l.position.lerp(h,.14),l.position.y=2.72+1.04*Math.sin(f*.63+o),l.rotation.set(.22*f,.42*Math.sin(f),f*.37+o)})}e.anim.push(o=>{e.hole.rotation.z=o,r.rotation.z=o,a.rotation.y=.085*Math.sin(o*.2),i.material.uniforms.phase.value=o*.17})}var yl=!1;function po(){if(yl)return;yl=!0;let e=Lt(Se,0,0,0);st(e,-256,-.7,26,172,1,104,1974848),st(e,-256,-.13,-12,172,.24,64,15325642),st(e,-256,-.06,25,172,.14,10,4671065);for(let t=0;t<43;t++)st(e,-340+t*4,.05,25,2,.04,.17,xt);for(let t of[20,30])st(e,-256,.06,t,172,.12,.51,Ve);Ox(e),st(e,-136,-.11,58,68,.29,34,5324871),st(e,-136,.06,55,68,.11,29,4601150);for(let t=-168;t<-102;t+=4)st(e,t,.135,42,3.76,.05,.33,Ot);for(let t of Object.values(sn))Bx(t,e);lo(e),ye("ADVENTURE WORLD",-307,22,.4),ye("COSMIC WORLD",-265,29,.4),ye("Fashion Plaza \u2193",-158,28,.6,()=>An(6)),ye("Shopping \u2191",-164,38,.6,()=>An(5)),ye("Zero Gravity \u2193",-230,28,.6,()=>An(8)),ye("Adventure \u2191",-245,32,.6,()=>An(7)),xr()}var Gd=["racer","spiral","raft"];function al(e,t,n,i,s=1){return Gi(e,new Do(t,144,n,10,t.closed),i,0,0,0,s)}function Hx(e,t,n){let i=(...a)=>st(n,...a),s=(...a)=>pr(n,...a),r=(a,o=!1)=>new Bi(a.map(l=>oe(...l)),o);if(e.id==="mega"){e.track=r([[-15,2,16],[14,2,16],[26,4,12],[28,7,2],[22,13,-13],[11,17,-16],[6,16,-15],[1,3,-13],[-4,2,-12],[-9,7,-11],[-4,12,-10],[1,7,-9],[-4,2,-8],[-21,3,-8],[-27,7,-3],[-24,9,6],[-15,8,8],[-11,6,3],[-16,4,-2],[-23,3,1],[-26,2,11]],!0),al(n,e.track,.48,Hn),al(n,e.track,.26,Ne);for(let a=0;a<112;a++){let o=e.track.getPointAt(a/112),l=e.track.getTangentAt(a/112),c=oe(-l.z,0,l.x).normalize();if(xn(n,o.clone().addScaledVector(c,-1.45),o.clone().addScaledVector(c,1.45),.24,Ve),a%4===0&&xn(n,o,oe(o.x,.01,o.z),.32,3765880),a>=96&&a<=102){let h=Ci(n,...o.clone().add(oe(0,1.87,0)).toArray(),3.35,.28,a%2?Yn:pn);h.lookAt(h.position.clone().add(l))}}for(let a=0;a<18;a++){let o=a*Oe/18,l=10+9*Math.cos(o),c=3+5*Math.sin(o);i(l,1.65,c,.42,3.3,.42,ee),vn(n,l,3.7,c,1.44,a%2?Cn:6657105)}s(10,.1,3,8,.24,6081235),s(10,.3,3,3.2,.3,Cn);for(let a of[-1,1])i(a*17,2.32,18,.67,4.32,.67,Hn),i(a*17,4.44,18,2,.44,2,Ve);i(0,.48,17,37,1,6,ee),gn(t,0,1.3,19.94,14,1.8,["SKYLINE   EXPRESS"],"#32253e","#ffdc9a"),e.cars=Array.from({length:8},(a,o)=>{let l=Lt(t,0,0,0);st(l,0,.62,0,4,.65,3.21,o%2?Yn:Ne,.22),st(l,0,1.19,-1.34,4,1.25,.39,Hn,.12);for(let c of[-1.85,1.85])st(l,c,1.18,0,.32,1.14,3.15,Ve);return l.bar=st(l,0,2.4,1,3.74,.19,.2,wt),l})}else if(e.id==="ufo"){s(0,.15,0,22,.4,4274535,48);for(let o of[10,12,19,21])Ci(n,0,.43,0,o,.14,o>13?Hs:pn).rotation.x=1.57;for(let o=0;o<12;o++){let l=o*Oe/12;i(20*Math.cos(l),1.3,20*Math.sin(l),2.2,2.6,2.2,Hn),i(20*Math.cos(l),2.7,20*Math.sin(l),1.88,.3,1.88,pn)}e.ship=Lt(t,0,10,0),pr(e.ship,0,0,0,16,.8,7896508,64),vn(e.ship,0,.3,0,1,8317695,.32).scale.set(12,6,12);for(let o of[11,15,16])Ci(e.ship,0,.6,0,o,.23,pn).rotation.x=1.57;for(let o=0;o<24;o++)vn(e.ship,14*Math.cos(o*Oe/24),.6,14*Math.sin(o*Oe/24),.5,o%2?Ve:Hs);for(let o=0;o<8;o++){let l=o*Oe/8,c=st(e.ship,7*Math.cos(l),1,7*Math.sin(l),2,1,1,Hn);c.rotation.y=-l,st(e.ship,c.position.x,1.6,c.position.z,1.4,.2,.88,pn).rotation.y=-l}e.ray=Gi(t,new Ns(5,10,1,32),pn,0,5,0,.2);for(let o=0;o<3;o++)Ci(n,-25,5,-6+o,5,.35,o%2?Hs:pn);rh(t,260,[46,19,36],pn,.18)}else{let a=e.id==="racer",o=e.id==="spiral";i(0,.06,0,e.w*2,.1,43,16241049),i(0,.26,12,e.w*2-.4,.42,15,4836309,.18),i(0,11,-14,16,.8,5,16748619);for(let l of[-7,7])for(let c of[-15,-12])i(l,5.5,c,.55,11,.55,Hn);for(let l of[-8,8]){i(l,3,16,.44,5.6,.48,ee);for(let c=0;c<6;c++){let h=c*Oe/6;xn(n,oe(l,6,16),oe(l+2.5*Math.sin(h),5,16+2.5*Math.cos(h)),.63,Cn)}}i(-8,3.1,4,2,6,1,8184815);for(let l=0;l<6;l++){let c=st(t,-8,3,4.6,1.95,.18,.16,xt);e.anim.push(h=>c.position.y=6-(h*4+l)%6)}e.paths=Array.from({length:a?4:1},(l,c)=>{let h=(c-1.5)*4.2,f=a?[[h,11,-12],[h,10,-7],[h,5,-2],[h,4,3],[h,1,8],[h,.5,13]]:o?[[0,11,-12],...Array.from({length:30},(p,m)=>[6*Math.sin(m*.43),10-m*.26,-3-6*Math.cos(m*.43)]),[6,2,4],[0,.5,13]]:[[0,11,-12],[-4,9,-7],[4,6,-1],[-4,3,6],[0,.5,13]],u=r(f);al(o?t:n,u,o?1.95:a?1.43:3.3,o?pn:ai[c],o?.26:1),al(n,u,.63,6016741);for(let p=0;p<9;p++){let m=vn(t,0,0,0,.19,xt);e.anim.push(v=>{m.position.copy(u.getPointAt((p/9+v*.29)%1)),m.position.y+=o?.68:a?1.45:3.3})}return u}),e.float=Ci(t,4,.75,15,a?1.3:3.36,.64,Ve),e.float.rotation.x=1.57}}function Gx(e){let t=e.t;if(e.cars){let n=t<11?.24*ae(t/11):.24+.76*ae((t-12)/21);e.cars.forEach((i,s)=>{let r=(1+n+(13-s*3.65)/e.track.getLength())%1,a=e.track.getTangentAt(r);i.position.copy(e.track.getPointAt(r));let o=oe(0,1,0),l=oe().crossVectors(o,a).normalize();i.position.z<-7&&i.position.x<2&&i.position.x>-10&&(l=oe(0,0,1).cross(a).cross(a).normalize().negate()),i.quaternion.setFromRotationMatrix(new We().makeBasis(l,oe().crossVectors(a,l),a)),i.bar.position.y=2.94-1.18*(ae(t)-ae(t-33))})}if(e.ship){let n=ae((t-5)/3)-ae((t-12)/3),i=ae(t/4)-ae((t-15)/4);e.ship.position.set(10*n*Math.sin(t*.65),10+n*5,6*n*Math.cos(t*.65)),e.ship.rotation.y=t*.45,e.ray.visible=e.running&&n<.1,e.ray.scale.y=10,e.ray.rotation.y=t,e.ship.children[0].visible=!e.inside&&(!e.players.length||i>.94),e.ship.children[1].visible=!e.inside,e.lift=i}if(e.id==="raft"){let n=ae(t/6),i=e.paths[0].getPointAt(n);e.float.position.copy(i),e.float.position.y+=3.56-2.5*ae((n-.86)/.14)}}function Wx(e,t,n){let i=e.t,s=t.play,r=s.slot,a=(r%4-1.5)*3,o=14+Math.floor(r/4)*2,l=.6,c=0,h=0,f=0,u=.25,p=0;if(e.cars){let m=e.cars[r>>1],v=oe(r%2?1:-1,1.13,0).applyQuaternion(m.quaternion).add(m.position),g=ae(i)-ae(i-34);a=v.x,l=.99+(v.y-.99)*g,o=v.z+3*(1-g),p=1.42*g,u=i>12&&i<30?2.65:.6,t.root.quaternion.copy(m.quaternion),s.size=.8}else if(e.ship){let m=r*2.4,v=2+Math.sqrt(r)*1.85,g=e.lift||0;if(a=v*Math.sin(m+i*.35*g)+e.ship.position.x,o=v*Math.cos(m+i*.35*g)+e.ship.position.z,l=.55+g*(e.ship.position.y+1.6+Math.sin(m+i)),f=g*.45*Math.sin(i+m),h=i*g,u=g*1.91,!s.alien){s.alien=Lt(s.props,0,3.65,0);for(let d of[-1,1])st(s.alien,.34*d,.33,0,.1,.72,.1,Cn),vn(s.alien,.34*d,.75,0,.22,9633584)}s.alien.visible=!!s.alienMode}else{let m=e.id==="racer",v=e.id==="raft",g=r*Oe/6,d=ae(i/(6+(m?r*.12:v?0:r*.6))),y=e.paths[m?r:0].getPointAt(d),x=v?3.64:m?1.44:.72,_=ae((i-(m||v?6.5:8))/1);a=y.x+(v?2.08*Math.cos(g):0),o=y.z+(v?2.08*Math.sin(g):0),l=y.y+x,!m&&!v&&(a+=(r-1.5)*2.4*(1-ae(d*6))),!m&&!v&&(a+=(r-1.5)*2.4*ae((d-.8)*5)),v&&d>.86&&(l-=2.5*ae((d-.86)/.14)),l=.55+(l-.55)*(1-_)*1,o-=_*25,p=1.3*(1-_),u=d>0&&d<1?2.4:.5,d===1&&!s.splashed&&(qs(e,a,1,o,32,12778239),s.splashed=!0)}return[a,l,o,c,h,f,u,p]}var oh=["Giant Potion","Mini Potion","Dinosaur","Alien","Robot","Ghost","Giant Head","Rainbow","Angel Wings","Mystery Crown","Floating Cloud","Mini UFO","Rainbow Halo","Galaxy Halo","Flower Hat","Dinosaur Pet","Mystery Pet","Giant Balloon","Magic Cape"];function Xx(e,t,n){st(n,0,.1,0,17,.28,15,Hn),st(n,0,2,0,15,3.6,9,Yn),st(n,0,6,-4.5,15,10,.55,3744589);for(let i of[-1,1])for(let s of[-4,4])st(n,i*7.2,6,s,.5,11,.54,Ve);Gi(t,new ui(14,7,.12),pn,0,7,4,.1),gn(t,0,11,-3.95,14,2,["THE MYSTERY CLAW"],"#3d1438","#ffe8ad"),st(n,5,1.8,4.5,3,2.3,.35,wt),e.boxes=[];for(let i=0;i<15;i++){let s=(i%5-2)*2.5,r=(Math.floor(i/5)-1)*2.5,a=ai[i%6],o=Lt(t,s,4.25,r);e.boxes.push(o),i%2?vn(o,0,0,0,.77,a):(st(o,0,0,0,1.44,1.24,1.4,a),st(o,0,0,0,.23,1.36,1.44,Ve),st(o,0,.52,0,1.57,.28,1.56,xt))}e.grip=Lt(t,0,9,0),pr(e.grip,0,0,0,.6,.55,Ve);for(let i of[-1,1])st(e.grip,i*.68,-.64,0,.22,1.46,.28,xt).rotation.z=i*.44;for(let i=-6;i<=6;i++){let s=vn(t,i,3.28,4.54,.18,pn);e.anim.push(r=>s.visible=Math.sin(i+r*6)>-.45)}e.col=e.row=0}function qx(e){let t=e.t,n=e.boxes[e.col+2+5*(e.row+1)],i=e.col*2.5,s=e.row*2.5,r=ae((t-2.6)/1.5),a=ae((t-4.8)/1.1),o=ae(t/1.35)-ae((t-1.35)/1.25);if(e.grip.position.set(i+(5-i)*(r-a),9-3.45*o,s+(4-s)*(r-a)),t>1.35&&t<5.95?n.position.set(i+(5-i)*r,7.7-3.45*o-6*ae((t-4.1)/.7),s+(5-s)*r):n.position.set(i,4.25,s),t>=4.8&&e.winner){let l=e.winner;e.winner=null,qs(e,5,2,5,44)}}window.mysteryShelf=(e,t)=>{if(!e||e!==ne())return;let n=Ft.uid(e),i=Ft.member()&&n===Ft.current();openPanel(),add(content,"small",i?"MY MYSTERY COLLECTION":"TEMPORARY \xB7 THIS VISIT"),add(content,"h2",t!=null?"\u2605 "+oh[t]:"Mystery Collection");let s=async r=>{if(i)try{await Ft.save("magic",{id:r})}catch(a){Ft.toast(a.message);return}else e.previewMagic=r;dialog.close(),Qe(0)};for(let r of i?Ft.all("mystery").filter(a=>a.author===n).map(a=>a.data.pick):e.demoPrizes||[])Wt(content,(r<8?"Transform \xB7 ":"Equip \xB7 ")+oh[r],()=>s(r)).className="chip";Wt(content,"Unequip \xB7 Restore Original",()=>{i||delete e.previewMagic,i?s(-1):(dialog.close(),Qe(0))}).className="chip"};window.magicTick=e=>{let t=e.previewMagic??Ft.one("magic",Ft.uid(e))?.pick??-1;if(e.magicScale=t===0?e.seat||["mega","claw","mystery","racer","raft","king","fans"].includes(e.play?.id)?1.14:2:t===1?.5:1,t===e.magicId&&e.magicLook===e.lookKey){e.charm&&(e.charm.position.y=.06*Math.sin(_i*3));return}e.magicId=t,e.magicLook=e.lookKey,e.charm?.removeFromParent(),e.charm=null;for(let[r,a]of e.oldMaterials||[])r.material.dispose(),r.material=a;if(e.oldMaterials=[],t<0)return;[5,7].includes(t)&&e.body.traverse(r=>{r.isMesh&&(e.oldMaterials.push([r,r.material]),r.material=r.material.clone(),t===5?(r.material.transparent=!0,r.material.opacity=.42):r.material.color.setHex(ai[e.oldMaterials.length%6]))});let n=e.charm=Lt(e.body,0,0,0),i=(...r)=>st(n,...r),s=(...r)=>vn(n,...r);if(n.name="garment",[2,3,4,6].includes(t)){let r=t===2?Cn:t===3?9760625:t===4?8491446:16775149,a=t===6?1.58:1.15;i(0,1.8,0,a,a,a,r,.16);for(let o of[-1,1])i(o*a*.22,1.88,a*.51,.145,t===3?.31:.17,.07,wt),t===3&&(i(o*.38,2.57,0,.08,.59,.08,r),s(o*.38,2.9,0,.13,Yn));if(t===2){i(0,1.52,.68,.95,.38,.63,r);for(let o=0;o<5;o++)i(0,2.41-o*.39,-.46-o*.14,.27,.29,.32,Ve).rotation.x=.7;i(0,.62,-.8,.44,.42,1.16,r)}t===4&&(i(0,1,0,.84,.7,.71,r),i(0,1,.39,.38,.22,.09,pn))}if(t===8)for(let r of[-1,1])for(let a=0;a<6;a++)i(r*(.52+a*.2),1.1+a*.16,-.39,.28,1.5-a*.14,.23,a%2?xt:Ve).rotation.z=-r*.56;if(t===9)for(let r=-2;r<=2;r++)i(r*.23,2.42,0,.23,r%2?.42:.67,.82,Ve);if(t===10)for(let r=-2;r<=2;r++)s(r*.31,0,0,.43,xt);if(t===11&&(pr(n,0,2.77,0,.77,.18,Hs),s(0,2.85,0,.39,pn)),t===12||t===13||t===14)for(let r=0;r<14;r++)s(.69*Math.sin(r*Oe/14),2.64,.69*Math.cos(r*Oe/14),t===14?.28:.105,t===13?10984703:ai[r%6]);if(t===15||t===16){i(1,.46,0,.74,.8,.67,t===15?Cn:Yn);for(let r of[-1,1])i(1+.15*r,.58,.35,.09,.12,.08,wt);for(let r=0;r<3;r++)i(1,.91-r*.2,-.25*r,.2,.22,.23,Ve)}if(t===17&&(i(.69,2.3,0,.035,3,.035,xt),s(.69,3.85,0,.84,Yn)),t===18)for(let r=0;r<7;r++)i(0,1.28-r*.19,-.42-r*.05,.82+r*.12,.24,.13,r===6?Ve:Hs)};var ze=null,Ke=matchMedia("(prefers-reduced-motion: reduce)").matches,Fs,gi=!1,ro=innerWidth<750?"Medium":"High",Ho=0,mn=Kt("arcade"),ah=e=>Math.max(0,Math.min(1,e)),ae=e=>ah(e)**2*(3-2*ah(e)),Ko=e=>e.x+e.w>he.left&&e.x-e.w<he.right&&-.6*(e.z+e.d)-1<he.top&&-.6*(e.z-e.d)+8>he.bottom;window.loadZones=(e,t)=>{e-t/2<-103&&po()};function mr(e=440,t=.12){if(!oo||!gi||!Fs||document.hidden||!fo)return;let n=Fs.createOscillator(),i=Fs.createGain(),s=Fs.currentTime;n.type="sine",n.frequency.value=e,i.gain.setValueAtTime(.047*oo,s),i.gain.exponentialRampToValueAtTime(1e-4,s+t),n.connect(i),i.connect(Fs.destination),n.start(),n.stop(s+t)}function Wd(){gi=!gi,gi?(Fs??=new AudioContext,Fs.resume(),mr()):Fs?.suspend()}function Wt(e,t,n){let i=add(e,"button",t);return i.onclick=n,i}function jx(e){ro=e,window.detailRatio={High:1.65,Medium:1.1,Low:.78}[e],window.frameMS={High:33,Medium:50,Low:67}[e],gs()}Kt("settings").onclick=()=>{openPanel(),add(content,"h2","Play settings"),ty(content);for(let e of["High","Medium","Low"])Wt(content,e,()=>{jx(e),dialog.close()},"chip").className="chip";Wt(content,"Sound \xB7 "+(gi?"On":"Off"),()=>{Wd(),dialog.close()}).className="chip",Wt(content,"Reduce motion \xB7 "+(Ke?"On":"Off"),()=>{Ke=!Ke,dialog.close()}).className="chip"};function Qo(e){e.body.rotation.set(0,0,0),e.body.scale.setScalar(e.profile.manager?1.78:1.5);for(let t of[...e.legs,...e.arms])t.rotation.set(0,0,0);e.poseY=0,e.body.position.set(0,0,0)}function yh(e){if(!e.play)return;let t=e.play,n=sn[t.id];if(n.players=n.players.filter(i=>i!==e),t.id!=="space"&&n.x<-170){let i=ln.filter(s=>s.x<-168&&!s.owner).sort((s,r)=>Math.abs(s.x-n.x)-Math.abs(r.x-n.x))[0];i&&(e.cell.owner=null,e.cell=i,i.owner=e)}t.heart?.remove(),t.props.removeFromParent(),e.root.quaternion.identity(),e.play=null,Qo(e),e.action="idle",e.wait=22,e.root.position.set(e.cell.x,xi(e.cell.x,e.cell.z),e.cell.z),n.players.length||(n.running=!1,n.t=0,n.selected=null,n.grabTime=null,n.holding=null,zn===n&&(zn=null)),n.winner===e&&(n.winner=null),n.holding===e&&(n.holding=null,n.grabTime=null),ze===n&&qi()}function Yx(e,t,n=!1){po();let i=sn[t];if(e.play?.id===t){i.selected=e,ao(t);return}if(!n){Ri("Wait for the next round or free a place");return}yh(e),us(e),e.next&&(e.next.owner=null,e.next=null),Object.assign(e,{manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:30}),e.icon.textContent="",Qo(e);let s=e.play={id:t,phase:"Entering",transition:0,props:Lt(e.root,0,0,0),from:e.root.position.clone(),velocity:new Q,delay:i.t,rot:0};if((Math.abs(s.from.x-i.x)>i.w+6||Math.abs(s.from.z-i.z)>i.d+6)&&s.from.set(i.x,.2,i.z+Math.min(8,i.d)),t==="sumo"){let r=vn(s.props,0,1.18,0,1.36,15644801);r.scale.y=.89,Ci(s.props,0,.85,0,1.27,.19,i.players.length?Ne:Hn).rotation.x=1.57}if(t==="cannon"){s.chute=Lt(s.props,0,5,0);for(let r=-3;r<=3;r++){let a=r*.38;st(s.chute,Math.sin(a)*2,Math.cos(a)*2,0,.92,.49,2.2,ai[r+3]||Ne).rotation.z=-a}for(let r of[-1,1])xn(s.chute,oe(r*2,.85,0),oe(r*.48,-3,0),.057,xt)}t==="fans"&&(s.heart=add(fe,"span","\u2665","heart")),i.players.length||(i.t=0,i.changed=0,i.blown=void 0,i.turn=0,i.mode=0,i.grabTime=null,i.hookX=0,i.caught=null),i.players.push(e),i.selected=e,s.slot=Array.from({length:i.cap},(r,a)=>a).find(r=>!i.players.some(a=>a.play.slot===r)),!n&&(rn=null,cl=null,jt.classList.remove("choosing"),cn(),ao(t,!Ko(i)),i.running&&oa(i),mr(530),Ri(e.name+" \xB7 "+i.title),Qe(0))}window.joinPlay=(e,t)=>{e===ne()&&$n(t)};function Xd(e,t){if(!(e>-102||!yl))return Object.values(sn).filter(n=>Math.abs(e-n.x)<=n.w+.5&&t>=n.z-n.d-3&&t<=n.z+n.d).sort((n,i)=>Math.hypot(e-n.x,t-n.z)-Math.hypot(e-i.x,t-i.z))[0]}window.dropPlay=(e,t,n,i)=>{if(i.dest)return!1;let s=Xd(t,n);return s?(window.joinPlay(e,s.id),!0):!1};window.inspectPlay=e=>{let t=fe.getBoundingClientRect(),n=he.left+(e.clientX-t.left)/t.width*(he.right-he.left),i=(-.8-he.top+(e.clientY-t.top)/t.height*(he.top-he.bottom))/.6,s=Xd(n,i);s&&$n(s.id)};var Zx=Kt("go").onchange;for(let e of Object.values(sn))Kt("go").add(new Option(e.title,"play-"+e.id));Kt("go").onchange=e=>{if(!e.target.value.startsWith("play-"))return Zx(e);let t=e.target.value.slice(5);e.target.selectedIndex=0,$n(t)};var Jx=()=>Je.filter(e=>Ft.born(Ft.uid(e))).map(e=>e.name).join(" & "),Xo=[];function qs(e,t,n,i,s,r){if(!Ke)for(let a=0;a<s/(ro==="High"?1:ro==="Medium"?2:4)&&Xo.length<90;a++){let o=st(e.root,t,n,i,.18,.27,.1,r??ai[a%6],0);Xo.push({m:o,s:e,v:oe(Math.random()*8-4,3+Math.random()*5,Math.random()*6-3),life:.9})}}function $x(e){let t=e.grabTime==null?-1:e.t-e.grabTime;t>=1&&!e.holding&&t<1.6&&(e.holding=e.players.find((a,o)=>Math.abs(o*2-3-e.hookStart)<.85));let n=ae((t-2)/1.2),i=t<0?e.hookX||0:e.hookStart*(1-n)+4*n,s=4*n,r=6.5-2.08*(ae(t)-ae(t-1))+ae(t-1)-3.25*ae(t-3.2);if(e.hook.position.set(i,r,s),e.wire.position.set(i,(8+r)/2,s),e.wire.scale.y=8-r,t>=4.22){let a=e.holding;e.holding=null,e.grabTime=null,a?qs(e,4,2,4,18):Ri("Try lining up the claw above a colleague")}}window.animateZone=e=>{if(Ho+=e,Kx(e),!!yl){for(let t of Object.values(sn)){if(!Ko(t)&&!t.running&&!t.room?.start)continue;let n=t.t;Zd(t);for(let i of t.anim)i(t.players.length?t.t:Ke?0:Ho);if(t.keys)for(let i of t.keys)i.position.y=.81,i.material=Tn[xt];if(t.flames&&(t.lastCheck==null||Ho-t.lastCheck>10)&&(t.lastBirthday=Jx(),t.lastCheck=Ho,t.label.textContent=t.lastBirthday?"Happy birthday \xB7 "+t.lastBirthday:t.title),t.flames)for(let i of t.flames)i.visible=!(t.t-t.blown<4);t.id==="claw"&&$x(t),ze===t&&t.running&&["run","disco","space"].includes(t.id)&&Math.floor(n*2)!==Math.floor(t.t*2)&&mr([220,330,440,277,370,330,494,415][Math.floor(t.t*2)%8],.23),Qx(t,n)}for(let t=Xo.length-1;t>=0;t--){let n=Xo[t];if((n.life-=e)<=0||!Ko(n.s)){n.m.removeFromParent(),Xo.splice(t,1);continue}n.v.y-=14*e,n.m.position.addScaledVector(n.v,e),n.m.rotation.z+=e*7}}};window.animatePlayer=(e,t)=>{let n=e.play;if(!n)return;let i=sn[n.id],s=i.players.indexOf(e),r=e.body,a=e.root.position;if(n.phase==="Exiting"){let S=ae((n.transition+=t)*2.8);a.copy(n.from),a.z+=S*2,a.y+=Math.sin(S*Math.PI),n.size=1-S,S>=1&&yh(e);return}if(n.heart&&!Ko(i)&&(n.heart.hidden=!0),!Ko(i)&&!i.running&&n.phase!=="Entering")return;let o=i.t,l=o+s*1.47,c=s%2?1:-1,h=i.players.length,f=0,u=0,p=0,m=0,v=0,g=0,d=0,y=.15,x=0,{sin:_,cos:A,abs:R,PI:L}=Math;switch(n.size=1,i.id){case"racer":case"raft":case"spiral":case"mega":case"ufo":[f,u,p,m,v,g,y,d]=Wx(i,e,n.slot);break;case"mystery":f=(n.slot-2.5)*2.38,p=6.1,u=.22,y=i.running?1.1:.32;break;case"run":{let S=o-8*(i.running?n.order:s);if(u=.82,p=-7,f=c*3.12,p+=Math.floor(s/2)*3.2,S>=0&&S<8){let C=ae(S/.48)-ae((S-7.52)/.48);f=f*(1-C)+.24*_(S*5),p=p*(1-C)+C*(-7+14*(ae(S/3)-ae((S-5)/3)));let j=S>3&&S<5;v=L*2*ae((S-3)/1.6)+L*ae((S-4.7)/.45)-L*ae((S-7.5)/.5),g=j?.21*_(S*4):.09*_(S*6),d=j?.18:.57*_(S*9),y=j?1.28:.22,u+=.1*R(_(S*9))}let M=ae((o-(i.room?.count||h)*8)/1.3)-ae((o-(i.room?.count||h)*8-3)/1.4);f=f*1.28*(1-M)+(s%4-1.5)*2*M,p=p*1.18*(1-M)+(7-Math.floor(s/4)*3)*M,m=M*.6*_((o-h*8)*2),y+=M;break}case"fans":p=s*3-9,u=1.14,v=1.2,d=1.35,y=1.3,x=.42*_(8*l),n.heart.hidden=_(l*2)<.1,Mn(n.heart,i.x,5+_(l*2),i.z+p);break;case"king":u=1.8,d=1.32,p=.45,y=.6,x=.52*_(o*4);break;case"disco":f=(s%5-(Math.min(h,5)-1)/2)*5,u=.55+.52*R(_(l*4)),p=Math.floor(s/5)*3.6-3.6,g=.27*_(l*4),v=n.mode===0?_(l*3):.35,y=1.7+_(l*3),d=.6*_(l*5),n.mode===1&&(f+=_(l*3)),n.mode===2&&(x=_(l*4));break;case"claw":f=s*2-3,u=1.4,e===i.holding&&(f=i.hook.position.x,u=i.hook.position.y-3,p=i.hook.position.z,g=.13*_(o*6));break;case"cake":{let S=(o*.48+s)%4,M=1-A(S*L/2);u=2+1.63*M+R(_(S*L))*.56,f=(4.8-M*1.63)*_(l),p=(4.8-M*1.63)*A(l),d=.3*_(o*6),y=1;break}case"keys":{let S=o*1.75+s*2,M=Math.floor(S)%12,C=S%1,j=i.keys[M],w=i.keys[(M+1)%12];f=j.position.x+(w.position.x-j.position.x)*ae(C),p=j.position.z+(w.position.z-j.position.z)*ae(C),u=1.04+2.24*_(C*L),C<.24&&(j.position.y=.62,j.material=Tn[ai[M%6]]||Tn[Yn],n.key!==M&&(ze===i&&i.running&&mr(260*2**(M/12)),n.key=M)),y=1;break}case"cannon":{let S=ah((o-5*(i.running?n.order:s))/5);f=-2+5*ae(S),u=2.7+9*_(S*L)-2.2*S,p=2-4*S,g=S<.5?-2*L*ae(S*2):.12*_(o*5),n.chute.visible=S>.5&&S<.99,y=2.3,i.running&&S>0&&S<.58&&t&&qs(i,f,u,p,2,ai[Math.floor(o*12)%6]),S===0&&s&&(f=-4+2*(s%4),p=5+Math.floor(s/4)*2,u=.3,y=.25),S===1&&(f=3-s*.94,p=-3,y=.2);break}case"bounce":{let S=i.running?l*.65%1:0,M=_(S*L);f=c*(2+2.8*(1-A(l*.65*L))/2),p=s>1?1.8:-2.6,u=1.72+(R(f)-2)*.46+6*M,m=L*2*ae((S-.17)/.64),y=2*M;break}case"sumo":{let S=o%3;f=c*(h===1?2:1.21+2*R(A(o*L/3))),u=1.72,v=-c*1.47,g=h<2?0:-c*1.39*(ae((S-1.5)*3)-ae((S-2.1)*2)),y=1.35,h>1&&S>1.46&&S<1.55&&i.running&&t&&qs(i,0,3,0,4,Ve);break}case"space":{s=n.slot,l=o*(.81+.016*s)+s*2.399;let S=l*.39+s*2.31;if(f=((s+3)%6-2.5)*7+3*_(S),p=((Math.floor(s/6)+2)%5-2)*5+2*A(S),u=5+2.6*_(S),g=.54*_(l)+l*.38,m=.33*A(l),y=1.24,v=.48*_(S),(n.mode===1||n.mode===2)&&(f=(s%6-(Math.min(h,6)-1)/2)*4,p=Math.floor(s/6)*5-10,g=m=0,u=.45+(n.mode===1?5*R(_(l*.89)):0),d=.28*_(l*4)),n.mode===3&&(y=1.5+_(l*4),d=.8*A(l*4),g=l*1.64,m=.44*_(l*2)),n.mode===4&&i.running){let M=(o-(i.changed||0)+s)%7,C=18*(1-ae(M/4));f=-19+C*A(M*3),p=8+C*.35*_(M*3),u=3+C*.46*_(M*3)+C*.36,g=M*4,n.size=1-ae(M-3),M>4&&(n.size=ae(M-4),f=19-20*ae((M-4)/3),p=8,u=3+6*_((M-4)*L/3))}if(n.mode===5){let[M,C,j,w]=i.planets[s%3];f=M+(w+3)*A(l),p=j+(w+3)*_(l),u=C+1+2*_(l),g=l}if((n.mode===2||!i.running)&&(f=(s%6-(Math.min(h,6)-1)/2)*4.2,p=Math.floor(s/6)*4-2,u=.6,g=m=v=0),f*=1.48,n.origin){let M=ae((o-i.changed)/1.1);f=f*M+(n.origin.x-i.x)*(1-M),u=u*M+n.origin.y*(1-M),p=p*M+(n.origin.z-i.z)*(1-M),M===1&&(n.origin=null)}if(i.running||(n.drift=null),!Ke&&i.running&&t){let M=oe(f,u,p);n.drift??=M.clone();let C=Math.min(t,.05);n.velocity.addScaledVector(M.sub(n.drift),C*92).multiplyScalar(Math.exp(-14*C)),n.drift.addScaledVector(n.velocity,C),n.mode!==4?(f=n.drift.x,u=n.drift.y,p=n.drift.z):n.drift.set(f,u,p)}else n.drift&&!Ke&&n.mode!==4&&(f=n.drift.x,u=n.drift.y,p=n.drift.z);break}}let O=Rn||Ke?1:ae((n.transition+=t)*2);n.phase=O<1?"Entering":i.running?"Playing":"Ready",a.set(i.x+f,u,i.z+p),O<1&&(a.lerp(n.from,1-O),a.y+=_(L*O)*1.3),r.position.y=(r.userData.lift||0)*(e.profile.manager?1.78:1.5),r.rotation.set(Ke?0:m,v,Ke?0:g);for(let S=0;S<2;S++){let M=S?-1:1;e.legs[S].rotation.x=d*(i.id==="fans"||i.id==="king"||i.id==="mega"||Gd.includes(i.id)?-1:M),e.arms[S].rotation.x=-y+M*d*.36,e.arms[S].rotation.z=M*(.16+x)}};var Bo=[];function Kx(e){if(e){for(let t=Bo.length-1;t>=0;t--){let n=Bo[t];n.scale.multiplyScalar(Math.exp(-3.5*e)),n.scale.x<.09&&(n.removeFromParent(),Bo.splice(t,1))}if(!(Ke||ro==="Low"||Bo.length>45))for(let t of Je){let n=t.body.userData.shoe;if(![9,10,14,17,19].includes(n)||t.hit.hidden||!t.next&&!(t.play?.id==="run"&&sn.run.running))continue;let i=t.root.position;if(!(t.lastPrint&&t.lastPrint.distanceTo(i)<.39)){t.lastPrint=i.clone();for(let s of[-1,1]){let r=n===17?ai[Math.floor(Ho*7)%6]:n===9?Ve:pn,a=st(Se,i.x+s*.28,i.y+.04,i.z,.21,.042,.34,r,0);a.rotation.y=t.body.rotation.y,Bo.push(a)}}}}}var oo=.65,zn=null;function ao(e,t=!1){po();let n=sn[e];ze!==n&&(zn=null),ze=n,mn.hidden=!1,n.running&&t?oa(n):t&&(document.body.classList.contains("mobileWorld")?Ye(n.x,2-n.z*.6,23):_h(n)),qi()}function _h(e){Ye(e.x,(e.id==="mega"?6:3)-e.z*.6,Math.max(e.w*2.18,Ze*(e.d*1.32+10)),!0)}window.focusPlayerGame=e=>{if(e.play){let t=sn[e.play.id];t.selected=e,ao(t.id)}};window.changeZone=e=>{zn=null,ze=null,mn.hidden=!0,e>=5&&e!==12&&po()};window.unhookRide=()=>zn=null;function oa(e){cn(),e.view==="Overview"?_h(e):zn=e}window.rideLens=e=>{if(!zn?.selected?.play||!e)return;let t=zn.selected.root.position,n=Ke?1:1-Math.exp(-e*5);Ie+=(t.x-Ie)*n,Xe+=(-.6*t.z+.8*t.y+1-Xe)*n,ce+=(68/Math.max(zn.view==="Rider View"?11:19,Ze*(zn.view==="Rider View"?8:13))-ce)*n,In(!1)};function Qx(e,t){let n=e.t;if(e.id==="mystery"&&qx(e),(e.ship||e.cars||e.paths)&&Gx(e),!!e.running){if(e.id==="cannon"&&Math.floor(n/5)!==Math.floor(t/5)&&e.players[Math.floor(n/5)]&&(e.selected=e.players[Math.floor(n/5)],ze===e&&qi()),e.id==="run"){let i=Math.floor(n/8);if(i<e.players.length&&n%8>=3&&t%8<3)for(let s of[-1,1])qs(e,s*3,2,8,25,Ve);i<e.players.length&&Math.floor(t/8)!==i&&(e.selected=e.players[i],ze===e&&qi())}ze===e&&e.running&&t<.4&&n>=.4&&mr(330,.18),ze===e&&Gd.includes(e.id)&&Math.floor(t)!==Math.floor(n)&&n<=4&&mr(360+n*115)}}var qd=matchMedia("(max-width: 780px), (max-width: 990px) and (max-height: 550px)"),_l=localStorage.getItem("odd.layout")||"Auto Detect";function ty(e){let t=add(e,"input");t.type="range",t.min=0,t.max=100,t.value=oo*100,t.setAttribute("aria-label","Volume"),t.oninput=()=>oo=t.value/100,add(e,"h3","Display");for(let n of["Auto Detect","Desktop Mode","Mobile Mode"])Wt(e,(n===_l?"\u2713 ":"")+n,()=>{_l=n,localStorage.setItem("odd.layout",n),dialog.close(),vh()}).className="chip"}function vh(){let e=_l==="Mobile Mode"||_l==="Auto Detect"&&qd.matches;document.body.classList.toggle("mobileWorld",e),e&&!ze&&(ce=68/23),gs()}function ey(e){let t=Je.find(i=>Ft.uid(i)===Ft.current());if(!t)return Kt("mine").click();let n=t.root.position;cn(),uo=t,Ye(n.x,-.6*n.z+.8*n.y+1.4,18),e&&(Jo++,on=t,ce=68/18,ps(1),Qe(0))}function jd(){openPanel(),add(content,"h2","Explore");for(let e of xh)Wt(content,e[0],()=>{dialog.close(),Kt("office").scrollIntoView(),zd(e)}).className="chip";add(content,"h3","Map views"),Wt(content,"Reset to Office",()=>{dialog.close(),Kt("reset").click(),Kt("office").scrollIntoView()}).className="chip";for(let e of Sn.querySelectorAll(".districts button"))Wt(content,e.textContent,()=>{dialog.close(),e.click(),e.dataset.zone!=null&&Kt("office").scrollIntoView()}).className="chip";add(content,"h3","Little Japan");for(let[e,[t,,n,i]]of Object.entries(Pi))Wt(content,t,()=>{dialog.close(),Kt("office").scrollIntoView(),Ye(n,1-i*.6,27,!0)}).className="chip";for(let[e,t,n]of El.filter(([,i])=>typeof i=="number").slice(-9))Wt(content,e,()=>{dialog.close();let i=ne();i?ra(i,{dest:{x:t,z:n}}):Ye(t,-n*.6,52)}).className="chip";Wt(content,"Shops",bh).className="chip",add(content,"h3","Play together");for(let e of Object.keys(ds))Wt(content,ds[e],()=>{dialog.close(),Tl(e)}).className="chip";for(let e of Object.values(sn))Wt(content,e.title,()=>{dialog.close(),Kt("office").scrollIntoView(),$n(e.id)}).className="chip"}var Mh=add(Sn,"div","","worldDock"),Al=add(Sn,"div","","worldQuick");Sn.prepend(Al);for(let[e,t]of[["World",jd],["Profile",()=>Kt("mine").click()],["Backpack",()=>Ft.backpack()],["Chat",()=>Kt("mail").click()],["Feed",()=>Kt("feedBtn").click()]])Wt(Mh,e,t);function ny(){cn(),Xi(),ce=68/23,In()}for(let[e,t]of[["Reset",ny],["Shops",bh],["Follow Me",()=>ey(!0)],["Find",()=>Kt("find").click()],["Options",()=>Kt("settings").click()]])Wt(Al,e,t);qd.onchange=vh;vh();for(let e of[mn,Mh,Al]){let t;e.addEventListener("touchstart",n=>{let i=n.touches[0];t=n.touches.length===1&&n.target.closest("button")?{x:i.clientX,y:i.clientY,b:n.target.closest("button")}:null},{passive:!0}),e.addEventListener("touchend",n=>{let i=n.changedTouches[0],s=t;t=null,!(!s||n.touches.length||Math.hypot(s.x-i.clientX,s.y-i.clientY)>9||!s.b.isConnected)&&(n.preventDefault(),s.b.click())},{passive:!1})}var qe=Object.fromEntries(Object.entries(ds).map(([e,t])=>[e,{id:e,title:t,players:[],classic:!0,cap:bn.filter(n=>n.kind===e&&n.ride?.g).length}])),De=()=>Ft.current(),Vi=e=>Je.find(t=>Ft.uid(t)===e),ne=()=>Ft.member()?Vi(De()):null,vl=document.createElement("div");vl.id="invites";Sn.before(vl);var Yd=0,ad=-1,ld,cd="",fd=!1,ke=()=>Date.now()+Yd;function Zd(e){let t=e.room,n=e.running;e.running=!!t?.start&&ke()>=t.start&&(!t.end||ke()<t.end),e.t=e.running?(ke()-t.start)/1e3:0,!n&&e.running&&(e.id==="claw"&&(e.grabTime=0,e.hookStart=t.hook),e.id==="mystery"&&(e.winner=Vi(t.owner)),e.id==="cake"&&(e.blown=0,qs(e,0,6,0,40)),e.id==="fans"&&qs(e,0,4,1,21),ze===e&&!e.classic&&(e.saved=[Ie,Xe,68/ce],oa(e),mr(550))),n&&!e.running&&(e.holding=null,e.grabTime=null,zn===e&&(zn=null))}function iy(e){if(e.now<ad)return;ad=e.now,Yd=e.now-Date.now(),window.berrySync?.(e.berries||{}),window.syncCarry?.(e),window.witchSync?.(e),window.twSync?.(e),window.jpSync?.(e);let t=new Map(e.rooms.map(i=>[i.id,i]));for(let i of Je){let s=Ft.uid(i),r=e.rooms.find(o=>o.seats.some(l=>l.uid===s)),a=e.moves[s];i.liveGate&&!r&&i.root.position.set(i.cell.x,.1,i.cell.z),i.liveGate=null,i.liveRoom=r?.id,i.play&&i.play.id!==r?.id&&yh(i),i.sharedSeat&&(i.sharedSeat.kind!==r?.id||!r.start||r.start>e.now)&&(["tuk","dino"].includes(i.sharedSeat.kind)&&(i.lastCab={x:i.sharedSeat.x,z:i.sharedSeat.z}),us(i),i.sharedSeat=null,Qo(i),i.action="idle",i.wait=12,i.root.position.set(i.cell.x,.1,i.cell.z)),(r||i.manual)&&(i.parked=!1),!r&&a&&a.stamp!==i.walkStamp&&(i.walkStamp=a.stamp,a.exit||a.jump?lh(i,a):(a.from&&lh(i,{ride:a.from}),Dx(i,{...a}))),i.liveState=r?r.start&&r.start<=e.now?"Playing":"Waiting":a?.exit&&e.now-a.stamp<600?"Exiting":e.online.includes(s)?i.manual?"Walking":"Idle":"Offline"}for(let i of[...Object.values(sn),...Object.values(qe)]){let s=t.get(i.id);if(!s&&!i.room)continue;let r=s?.seats||[],a=[];for(let o of r){let l=Vi(o.uid);if(l)if(a.push(l),i.classic){let c=bn.filter(h=>h.kind===i.id&&h.ride?.g)[o.slot];!s.start||s.start>e.now?c&&(l.next&&(l.next.owner=null),us(l),Object.assign(l,{wait:10,next:null,path:[],manual:null,goal:null,action:"idle",leaving:!1,liveGate:c.gate}),Qo(l)):c&&l.sharedSeat!==c&&(us(l),l.next&&(l.next.owner=null),Object.assign(l,{manual:null,next:null,path:[],goal:null,leaving:!1,action:i.id,sharedSeat:c,seat:c,boarded:!0}),c.owner=l)}else l.play||(rn===l&&(rn=null,jt.classList.remove("choosing")),Yx(l,i.id,!0)),Object.assign(l.play,{slot:o.slot,order:o.order,mode:o.mode,alienMode:o.alien}),i.room?.round!==s.round&&(l.play.drift=null,l.play.splashed=!1,l.play.origin=null)}i.room=s,i.players=a,i.selected=a.includes(ne())?ne():a[0],s?.start&&Object.assign(i,{col:s.col,row:s.row,hookX:s.hook}),Zd(i)}ay(),e.win&&ld!==e.win.round&&(ld=e.win.round,fd&&e.now-e.win.stamp<15e3&&Ft.sync().then(()=>{ne()&&Ft.toast("Mystery Collection \xB7 "+oh[e.win.pick])})),fd=!0,vl.replaceChildren();for(let i of e.invites){let s=add(vl,"div",(Vi(i.from)?.name||"A colleague")+" invited you to join "+(sn[i.game]||qe[i.game]).title+"! ");Wt(s,"JOIN",async()=>{await ve("accept",i.id)&&Jd(i.game)}),Wt(s,"DECLINE",()=>ve("decline",i.id))}let n=JSON.stringify([De(),e.rooms,e.pairs]);(n!==cd||e.moves[De()]?.stamp===e.now)&&(cd=n,qi(),Qe(0))}function Jd(e){sn[e]?ao(e,!0):Tl(e)}async function ve(e,t="",n={},i=""){let s=De();try{let r=await Ft.rpc("arena",{id:t,to:i,data:{action:e,...n}});return s!==De()?void 0:(iy(r),e==="invite"&&Ft.toast("Invitation sent"),(e==="join"||e==="accept"||e==="play")&&Xi(),["start","accept","join","play","move"].includes(e)&&Rn&&Kt("pause").click(),!0)}catch(r){["pulse","snapshot"].includes(e)?ze&&(mn.dataset.connection="offline"):Ft.toast(r.message)}}window.pullWorld=e=>ve(e&&Ft.member()?"pulse":"snapshot");setInterval(()=>{document.hidden||window.pullWorld(!0)},24e3);document.addEventListener("visibilitychange",()=>{document.hidden||window.pullWorld(!0)});setInterval(()=>{document.hidden||(!Ft.member()||!window.socketReady?.())&&window.pullWorld()},5e3);function sy(e){openPanel(),add(content,"small",e.title),add(content,"h2","Invite to play");let t=add(content,"input");t.placeholder="Search colleagues";let n=add(content,"div");n.id="results",t.oninput=()=>{n.replaceChildren();for(let i of Je)if(i!==ne()&&i.name.toLowerCase().includes(t.value.toLowerCase())){let s=Wt(n,i.name+(i.liveRoom?" \xB7 Busy":" \xB7 Invite"),()=>{dialog.close(),ve("invite",e.id,{},Ft.uid(i))});s.disabled=!!i.liveRoom}},t.oninput()}function qi(){let e=ze;if(!e||mn.hidden)return;let t=e.room,n=t?.seats.find(o=>o.uid===De()),i=!!n&&t.seats[0]===n,s=(o,l)=>Wt(mn,o,l);function r(o,l,c,h){let f=add(mn,"select");f.setAttribute("aria-label",o),l.forEach((u,p)=>f.add(new Option(u,p))),f.value=c,f.onchange=()=>h(+f.value)}mn.replaceChildren(),e.status=add(mn,"strong"),$d(e);let a=ne()?.liveRoom;if(!Ft.member())add(mn,"span","Spectating \xB7 Use your personal link to join");else if(!n)a?s("Back to my ride",()=>Jd(a)):s("Play",()=>$n(e.id));else{if(i&&!t.start){if(["claw","mystery"].includes(e.id))for(let[o,l,c]of[["\u2190",-1,0],["\u2192",1,0],["\u2191",0,-1],["\u2193",0,1]])c&&e.id==="claw"||s(o,()=>{e.col=jf((e.col||0)+l,2),e.row=jf((e.row||0)+c,1),e.hookX=jf((e.hookX||0)+l,4),Qe(0)});s(["claw","mystery"].includes(e.id)?"GRAB!":"Play",()=>ve("start",e.id,{round:t.round,col:e.col,row:e.row,hook:e.hookX})).className="startPlay"}else(!t.start||e.id==="mystery")&&add(mn,"span","Queue \xB7 "+(t.seats.indexOf(n)+1));e.players.length<e.cap&&s("Invite",()=>sy(e)),(e.id==="space"||e.id==="disco")&&r("Movement",e.id==="space"?["Zero Gravity","Moon Gravity","Normal Gravity","Space Dance","Black Hole","Planet Orbit"]:["Twist","Shuffle","Wave"],n.mode,o=>ve("mode",e.id,{mode:o})),e.id==="ufo"&&(s(e.inside?"Exterior":"Interior",()=>{e.inside=!e.inside,qi(),Qe(0)}),s("Alien "+(n.alien?"\u2713":""),()=>ve("mode",e.id,{mode:0,alien:!n.alien,transfer:n.transfer})),s(n.transfer?"Return to ground":"To Zero Gravity",()=>ve("mode",e.id,{mode:0,alien:n.alien,transfer:!n.transfer}))),e.id==="space"&&s("Catch a prop",()=>{let o=ne(),l=e.props[o.play.slot%e.props.length];l.userData.fly=o,l.userData.until=e.t+3}),e.id==="disco"&&s("Lights",()=>{e.theme=(e.theme+1)%3,Qe(0)}),e.id==="mystery"&&s("Collection",()=>window.mysteryShelf(ne()))}if(!e.classic){let o=["Follow","Overview","Rider View"];r("Camera",o,Math.max(0,o.indexOf(e.view)),l=>{e.view=o[l],oa(e)})}s(gi?"Mute":"Sound",()=>{Wd(),qi()}),s("\xD7",()=>{ze=null,zn=null,mn.hidden=!0})}function $d(e){let t=e.room,n=Math.ceil((t?.start-ke())/1e3),i=e.title+" \xB7 "+(n>0?"Starting in "+n:t?.start?"Playing":"Ready")+" \xB7 "+e.players.length+"/"+e.cap;e.status&&e.status.textContent!==i&&(e.status.textContent=i)}setInterval(()=>{ze&&$d(ze);for(let e of Object.values(qe))e.room?.start&&!e.running&&ke()>=e.room.start&&(e.running=!0,window.pullWorld())},300);window.parkTime=()=>ke()/1e3;function bh(){openPanel(),add(content,"h2","Shopping District"),window.shopNames.forEach((e,t)=>Wt(content,e,()=>Ft.storeView(t)).className="chip")}Kt("shops").onclick=bh;document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&Sn.contains(dialog)&&document.body.append(dialog)});function Ml(){let e=ne();if(!e)return Kt("mine").click();cn(),uo=e,on=e,ri=!0;let t=e.root.position;Ie=t.x,Xe=-.6*t.z+.8*t.y+1.35,ce=68/(document.body.classList.contains("mobileWorld")?16:26),Kt("follow").textContent="Follow \u2713",Kt("follow").setAttribute("aria-pressed","true"),In(),e.tag.animate?.([{outline:"3px solid #ffce62"},{outline:"3px solid transparent"}],{duration:1100})}var ry=Wt(jt,"Find me",Ml);ry.id="findMeNow";var ta=Wt(jt,"Leave \xB7 \u96E2\u958B",()=>{let e=ne()?.liveRoom;e&&ve("leave",e)});ta.id="quitRide";ta.hidden=!0;var Ai,Jf=!1;function oy(e){let t={x:e.clientX,y:e.clientY,t:performance.now()};if(Ai&&t.t-Ai.t<(e.pointerType==="touch"?570:510)&&Math.hypot(t.x-Ai.x,t.y-Ai.y)<(e.pointerType==="touch"?30:20)){Ai=null;let n=ne();if(!n)return Ft.toast("Use your personal link to walk");n&&ra(n,{walk:!0,clientX:e.clientX,clientY:e.clientY})}else Ai=t}function ay(){let e=ne()?.liveRoom;ta.hidden=!e||!!Pi[e]||!!(window.twSite?.(e)||window.witchSite?.(e)),xr(),e?Pi[e]||window.twSite?.(e)||window.witchSite?.(e)?(mn.hidden=!0,ze=null,zn=null):ze&&ze.id!==e&&(sn[e]?ao(e):(ze=qe[e],mn.hidden=!1,qi())):ze?.mine&&(ze.mine=!1,ze=null,mn.hidden=!0,zn=null),e&&ze&&(ze.mine=!0)}async function $n(e,t){let n=ne(),i=sn[e]||qe[e];if(!n)return sn[e]?ao(e,!0):(ze=i,mn.hidden=!1,qi()),Ft.toast("Open your personal link to play");if(!Jf&&!(n.liveRoom&&n.liveRoom!==e&&!confirm("Leave your current activity?"))){Jf=!0;try{if(Xi(),cn(),sn[e]&&po(),e==="tuk"&&t==null&&(t=bn.filter(s=>s.kind==="tuk"&&s.ride?.g).map((s,r)=>({i:r,d:Math.hypot(s.x-Ie,s.z+Xe/.6)})).sort((s,r)=>s.d-r.d)[0]?.i),!await ve("play",e,{slot:t}))return;ze=i,i.mine=!0,mn.hidden=!0,xr(),i.classic?(on=n,ce=68/(document.body.classList.contains("mobileWorld")?21:44),ps(1),In()):(_h(i),i.running&&oa(i)),Qe(0)}finally{Jf=!1}}}var Cl={dino:[136,4],ship:[-84,4],cars:[-53,25],pool:[-84,25],coaster:[-51,4],boat:[0,ms(0)-2],tuk:[136,6]};function lh(e,t){let n=sn[t.ride],i=t.landing?[92,103]:Cl[t.ride]||(n?[n.x,Math.min(n.z+n.d+1,n.x<-170?75:73)]:[t.x,t.z]),s=["tuk","dino"].includes(t.ride)&&e.lastCab?{...e.lastCab,z:e.lastCab.z+2.8}:{x:i[0],z:i[1]};n&&po(),e.next&&(e.next.owner=null),us(e),e.cell.owner=null;let r=ln.filter(o=>!o.owner&&!o.station).sort((o,l)=>Jn(o,s)-Jn(l,s))[0];r.owner=e,Object.assign(e,{cell:r,manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:300,parked:!0,angle:0}),Qo(e),e.root.quaternion.identity();let a=n?s:r;if(e.root.position.set(a.x,xi(a.x,a.z),a.z),e===ne()){if(cn(),rn=null,uo=e,t.jump&&e.pendingDrop&&Jn(e.pendingDrop,t)<.01){Qe(0);return}Ie=a.x,Xe=1.4-a.z*.6,ce=68/(document.body.classList.contains("mobileWorld")?22:46),In(!1),Qe(0)}}var ly={dino:"Ride",pool:"Swim",boat:"Board",tuk:"Ride",mystery:"Grab!",claw:"Grab!",disco:"Dance",run:"Walk",fans:"Cheer",king:"Sit",cannon:"Fire!",bounce:"Jump",space:"Float",cake:"Celebrate",keys:"Play",sumo:"Battle",racer:"Slide",spiral:"Slide",raft:"Slide",ufo:"Fly"};window.positionRide=e=>{let t=e.node.dataset.ride||e.node.dataset.play;if(!t)return!1;if(!e.strip){let r=e.strip=add(fe,"div","","rideStrip");r.dataset.facility=t,r.append(e.node),e.startBtn=Wt(r,ly[t]||"Start Ride",()=>$n(t)),e.startBtn.className="rideStart",e.more=Wt(r,"\xB7\xB7\xB7",()=>{ze=sn[t]||qe[t],mn.hidden=!mn.hidden,qi()}),e.more.setAttribute("aria-label","Ride options"),e.more.className="rideOptions"}let n=e.strip,i=ne()?.liveRoom===t;e.on!==i&&(e.on=i,n.classList.toggle("inRide",i),e.more.hidden=!i,e.startBtn.hidden=i,i&&(n.insertBefore(ta,e.more),ta.hidden=!1));let s=qe[t]||sn[t];if(s){let r=s.players.length+"/"+s.cap;e.count!==r&&(e.count=r,e.node.title=s.title+" \xB7 "+r,e.node.dataset.seats=r)}if(Mn(n,e.x,e.y,e.z),i){let[r,a]=li(e.x,e.y,e.z);n.style.left="clamp(min(48%, 144px), "+r+"%, max(52%, 100% - 144px))",n.style.top="clamp(34px, "+a+"%, 100% - 82px)"}return!0};xr();{let c=function(h){if(!s||!r||o&&Ke)return;o=Ke,a+=h,i.clearRect(0,0,s,r),i.lineCap="round";let f=Math.min(76,r*.32,s*.125);for(let u=0;u<2;u++){let p=o?.68:a+(u?1.94:.38),m=Math.floor(p/3.1),v=p%3.1;if(v>2.48)continue;let g=.14+.065*(1+Math.sin(m*4.1+u)),d=s*(u?1-g:g),y=r*(.39+.065*Math.cos(m*3+u)),x=l[(m*3+u)%l.length];if(i.shadowColor="#572323",i.shadowBlur=2,v<.42){let L=v/.42;i.strokeStyle="#fff0a3",i.lineWidth=2,i.beginPath(),i.moveTo(d,y+(1-L)*r*.54),i.lineTo(d,y+(1-L)*r*.54+12),i.stroke();continue}let _=(v-.42)/2.06,A=f*(1-(1-_)**3),R=ro==="Low"?18:32;for(let L=0;L<R;L++){let O=L*Math.PI*2/R+m*.56,S=L%2?1:.68,M=Math.cos(O)*S,C=Math.sin(O)*S,j=d+A*M,w=y+A*C+_*_*f*.62;i.globalAlpha=Math.min(1,(1-_)*1.65),i.strokeStyle=L%3?x:"#fff3bc",i.lineWidth=L%2?2.5:1.7,i.beginPath(),i.moveTo(j,w),i.lineTo(j-M*A*.22,w-C*A*.22-_*4),i.stroke(),i.fillStyle="#fff9d9",i.fillRect(j-1,w-1,2.6,2.6),L%4===0&&_>.18&&(i.globalAlpha*=.6+.4*Math.sin(L+_*19),i.fillRect(j-4,w,9,1.5),i.fillRect(j,w-4,1.5,9))}i.globalAlpha=1}},e=add(jt,"div","","festiveSky"),t=add(e,"canvas");t.setAttribute("aria-hidden","true");let n=add(e,"div","","yearRibbon");n.innerHTML='<i aria-hidden="true">\u2726</i> Happy New Year <b>2027</b> <i aria-hidden="true">\u2726</i>';let i=t.getContext("2d"),s=0,r=0,a=0,o=!1;new ResizeObserver(()=>{s=t.clientWidth,r=t.clientHeight;let h=Math.min(1.6,devicePixelRatio);t.width=Math.round(s*h),t.height=Math.round(r*h),i.setTransform(h,0,0,h,0,0),o=!1,c(0)}).observe(t);let l=["#ffc242","#ff547c","#4dfaea","#ffa041","#b995ff"];window.newYearFrame=c}var Kd={},Qd=["Maneki-neko","Sakura crown","Kitsune mask","Indigo yukata","Samurai crest","Matsuri coat","Fuji cap","Daruma","Paper lantern","Petal wings","Firefly halo","Sushi buddy","Ramen hat"],cy=[["\u5927\u5409","Great Blessing","Your kindness will come back to you twice over."],["\u4E2D\u5409","Middle Blessing","A small detour brings a welcome surprise."],["\u5C0F\u5409","Small Blessing","A shared snack will brighten your afternoon."],["\u5409","Blessing","Someone will remember your thoughtful words."],["\u672B\u5409","Future Blessing","Give a good idea one more day to bloom."]],Gs={},hd="",so=!0,qo="Auto",$f=!1,Rl=add(jt,"div","","jpTitle");add(Rl,"strong","LITTLE JAPAN");add(Rl,"span","The Land of Surprises");var fy=Wt(Rl,"Auto",()=>{qo={Auto:"Day",Day:"Night",Night:"Auto"}[qo],fy.textContent=qo,Qe(0)}),Kf=add(jt,"div","","jpTimer");function wh(){openPanel(),add(content,"small","LITTLE JAPAN \u2022 GACHAPON"),add(content,"h2","Japan Collection");let e=Ft.all("japan").filter(n=>n.author===De());add(content,"p",e.length+" / 13 \xB7 Collect all thirteen keepsakes.");let t=add(content,"div","","jpList");Qd.forEach((n,i)=>add(t,"div",(e.some(s=>s.data.pick===i)?"\u{1F381}  ":"\u25CB  ")+n))}window.japanShelf=wh;function tp(e,t){if(openPanel(),add(content,"small",e==="fortune"?"\u4ECA\u65E5\u306E\u904B\u52E2  /  BANGKOK TIME":"LITTLE JAPAN \u2022 GACHAPON"),e==="fortune"){let[n,i,s]=cy[t];add(content,"div",n,"jpPaper"),add(content,"h2",i),add(content,"p",s)}else add(content,"div",["\u{1F408}","\u{1F338}","\u{1F98A}","\u{1F458}","\u2694\uFE0F","\u{1F3EE}","\u{1F5FB}","\u{1F38E}","\u{1F3EE}","\u{1FABD}","\u2728","\u{1F363}","\u{1F35C}"][t],"jpPaper"),add(content,"h2",Qd[t]),Wt(content,"Japan Collection",wh).className="chip";Wt(content,"Back to Japan",()=>dialog.close()).className="chip"}window.jpSync=e=>{Gs=e,ml=(e.storm||0)+12e3;for(let t of["fortune","japanWin"]){let n=e[t];n&&n.at>e.now-7e3&&hd!==n.at&&!dialog.open&&(hd=n.at,tp(t,n.pick),t==="japanWin"&&Ft.sync())}};function hy(){openPanel(),add(content,"small","\u9B54\u6CD5\u3089\u30FC\u3081\u3093 \u2022 30 SECOND TRANSFORMATIONS"),add(content,"h2","Magical Ramen Shop"),["Tonkotsu","Spicy Miso","Shoyu"].forEach((t,n)=>{let i=Wt(content,"",()=>{dialog.close(),ep("ramen",n)});i.className="jpDish";let s=add(i,"canvas");s.width=160,s.height=128;let r=s.getContext("2d");function a(l,c,h,f,u){r.fillStyle=u,r.beginPath(),r.ellipse(l,c,h,f,0,0,Math.PI*2),r.fill()}a(80,78,62,43,["#294564","#8b3132","#463327"][n]),a(80,59,69,46,"#f9ebd7"),a(80,58,63,40,["#eaba7b","#cb4c21","#9e542c"][n]);for(let l=0;l<8;l++)r.strokeStyle="#ffdc86",r.lineWidth=3,r.beginPath(),r.moveTo(32,44+l*4),r.bezierCurveTo(52,12+l*6,81,90+l*2,127,38+l*5),r.stroke();for(let l=0;l<=n;l++)a(46+24*l,44,17,14,"#f6b3a0"),a(46+24*l,44,11,9,"#ab5847");a(106,68,21,16,"#fff6d9"),a(107,68,11,10,"#ffa229");for(let l=0;l<9;l++)a(42+l*4,70+Math.sin(l)*6,4,3,n===1?"#a71914":"#54813d");let o=add(i,"span");add(o,"strong",t+" Ramen"),add(o,"small",["Creamy broth \xB7 Bouncy mochi","Chilli and miso \xB7 Fiery cheeks","Soy broth \xB7 Sumo swagger"][n])})}async function ep(e,t){let n=ne();if(!n)return Ft.toast("Use your personal link to play.");if(!$f){if(e==="taiko"&&Sh(),e==="fortune"&&Gs.fortune?.day===new Date(ke()+252e5).toISOString().slice(0,10))return tp(e,Gs.fortune.pick);if(e==="ramen"&&t==null)return hy();if(n.liveRoom!==e){$f=!0;try{if(n.liveRoom&&(!confirm("Leave your current activity?")||!await ve("leave",n.liveRoom)))return;if(await ve("play",e,{item:t,turn:e==="capsule"?crypto.randomUUID():void 0})){let[,,i,s]=Pi[e];ze=null,mn.hidden=!0,e==="bullet"?(cn(),on=n,ri=!0,ce=68/Math.max(30,Ze*20),ps(1),In()):Ye(i,1.6-s*.6,Math.max(30,Ze*20),!0)}}finally{$f=!1}}}}var uy=["Salmon","Tuna","Tamago","Shrimp","Cucumber","Wasabi","Matcha"],Hi,Us=0,ud=0,ur;function Sh(){!so||!window.AudioContext||(Hi??=new AudioContext,ur||(ur=Hi.createGain(),ur.connect(Hi.destination)),Hi.resume().catch(()=>{}))}function fl(e,t,n,i=!1,s=Hi.currentTime){let r=Hi.createOscillator(),a=Hi.createGain();r.type=i?"sine":"triangle",r.frequency.setValueAtTime(e,s),i&&r.frequency.exponentialRampToValueAtTime(52,s+.16),a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(n,s+.008),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(a),a.connect(ur),r.start(s),r.stop(s+t+.01)}function np(){if(!Hi)return;let e=so&&!Rn&&!document.hidden&&fo&&ne()?.liveRoom==="taiko"&&he.left<46&&he.right>24&&he.bottom<-53&&he.top>-74,t=Hi.currentTime;if(ur.gain.setTargetAtTime(e?oo:0,t,.018),!e){Us=0,ud=0;return}Us<t-.1&&(Us=t+.02);let n=[392,440,523,659,587,523,440,0,392,523,587,784,659,587,523,440];for(;Us<t+.12;){let i=ud++%16,s=n[i];s&&fl(s,.29,.12,!1,Us),i%2===0&&(fl(i%4?138:196,.24,.17,!0,Us),fl(i<8?196:261.63,.4,.07,!1,Us)),Us+=.21}}document.addEventListener("visibilitychange",()=>{document.hidden&&ur&&(ur.gain.value=0)});function ks(e,t){ne()?.liveRoom===e&&(e==="taiko"&&so&&(Sh(),Hi&&fl(217,.38,.62,!0)),ve("interact",e,{item:t}))}window.addEventListener("keydown",e=>{e.code==="Space"&&!e.repeat&&!dialog.open&&!e.target.closest("input,textarea,button,select,[contenteditable]")&&["taiko","dohyo"].includes(ne()?.liveRoom)&&(e.preventDefault(),ks(ne().liveRoom))});for(let[e,[t,n,i,s,r]]of Object.entries(Pi)){qe[e]={id:e,title:t,classic:!0,players:[],cap:r},Cl[e]=[i,s+5];for(let u=0;u<r;u++)bn.push({kind:e,ride:{g:Lt(jn,i,0,s),h:0},gate:{x:i,z:s},x:i,z:s,height:.1});let a=add(fe,"div","","jpRow");a.dataset.jp=e;let o=add(a,"span"),l=Wt(a,n,()=>ep(e)),c=add(a,"div","","jpTools");l.className="jpStart";let h=Wt(a,"EXIT",()=>ve("leave",e));h.className="jpExit";let f=(u,p)=>Wt(c,u,p);if(e==="picnic"&&(f("Feed koi",()=>ks(e,1)),f("Tea break",()=>ks(e,2)),f("SAKURA STORM!",()=>ks(e))),e==="taiko"){f("BEAT \u2022 Space",()=>ks(e));let u=f("\u266B Music on",()=>{so=!so,Sh(),np(),u.textContent=so?"\u266B Music on":"Music off"})}e==="dohyo"&&f("PUSH!",()=>ks(e)),e==="sushi"&&uy.forEach((u,p)=>f(u,()=>ks(e,p))),e==="capsule"&&(Wt(a,"Collection",wh).className="jpShelf"),Kd[e]={row:a,caption:o,start:l,tools:c,exit:h,x:i,z:s}}function dy(e){np();let t=he.bottom<-35&&he.left<60&&he.right>-60;(t||Object.keys(Pi).includes(ne()?.liveRoom))&&Sx(),jn.visible=t,Rl.hidden=Ie>58||!t||Xe>-42||!!Pi[ne()?.liveRoom],nh=qo==="Night"||qo==="Auto"&&((new Date(ke()).getUTCHours()+7)%24>=18||(new Date(ke()).getUTCHours()+7)%24<6),jt.classList.toggle("jpNight",nh&&Ie<58&&t&&Xe<-42);let n=ke(),i=ne(),s=Gs.forms?.[De()];if(Kf.hidden=!(s?.end>n),Kf.hidden||(Kf.textContent=["Mochi","Spicy","Sumo"][s.flavour]+" \xB7 "+Math.ceil((s.end-n)/1e3)+"s"),!eh)return;if(t){Ke||(rd+=e);for(let a of cs)a(rd)}let r=qe.bullet.room;(t||r)&&bd(r?Math.max(0,Math.min(1,(n-r.depart)/38e3)):0);for(let[a,o]of Object.entries(Kd)){let{row:l,start:c,tools:h,caption:f,exit:u,x:p,z:m}=o,v=qe[a],g=v.room,d=g?.seats.find(O=>O.uid===De()),y=!!d,x=p,_=m+1;if(a==="bullet"&&y&&n>g.depart){let O=Wo[Math.floor(d.slot/2)];x=O.position.x,_=O.position.z+5}let[A,R]=li(x,0,_),L=!t||A<0||A>100||R<0||R>105;if(l.hidden=!y&&(L||68/ce>158),y&&L&&(A=100,R=18),!l.hidden){let O=jt.clientHeight<430&&!y;O&&Xe<-58&&Xe>-66&&68/ce>=98&&(R=30+(m-91)*1.21),l.style.left="clamp(103px,"+A+"%,calc(100% - 103px))",l.style.top="clamp(4px,"+R+"%,calc(100% - "+(y&&a==="sushi"?225:y&&a==="picnic"?202:y?160:O?66:jt.clientWidth<700?156:105)+"px))",c.hidden=y,u.hidden=!y,h.hidden=!y||L,l.classList.toggle("jpActive",y);let S=v.players.length+"/"+v.cap;y&&(n<d.at?S="Arriving":a==="dohyo"?S=g.bell?g.winner?g.winner===d.uid?"Winner!":"Good match":n<g.bell?Math.ceil((g.bell-n)/1e3):"Push! "+g.score:"Waiting for a rival":a==="taiko"?S=(d.beats||0)+"/8 "+(Math.floor(n/420)%2?"\u25CF":"\u25CB"):a==="picnic"?S=ml-12e3>Math.max(d.feed||0,d.tea||0)&&n<ml?"Petal shower":n-d.tea<5e3&&d.tea>(d.feed||0)?"Matcha time":n-d.feed<5e3?"Koi feeding":"Picnic by the pond":a==="bullet"&&(S=n<g.depart?"Leaving in "+Math.ceil((g.depart-n)/1e3)+"s":["Festival","Hot springs","Shrine","Mt Fuji","Food Street","Station"][Math.min(5,Math.floor((n-g.depart)/6500))]+" \xB7 "+Math.max(0,Math.ceil((g.end-n)/1e3))+"s"));let M=v.title+" \xB7 "+S;f.textContent!==M&&(f.textContent=M)}if(g)for(let O of g.seats){let S=bn.find(H=>H.kind===a&&H.owner&&Ft.uid(H.owner)===O.uid)?.ride.g;if(!S)continue;let M=O.slot,C=(M-(v.cap-1)*.5)*3.6,j=0,w=.18;if(a==="ramen"&&(j=-1,w=.91),a==="sushi"&&(j=-1,w=.74),(a==="onsen"||a==="picnic")&&(C=(M%3-1)*4,j=Math.floor(M/3)*3-2,w=a==="onsen"?-.24:.35),a==="taiko"&&(C=(M-1.5)*4,j=-2,w=1,Md[M].rotation.z=n-O.beat<200?.13:0),a==="dohyo"&&(C=(M?1:-1)*2+(g.score||0)*1.58,j=-2,w=.88),a==="bullet"){let V=Wo[Math.floor(M/2)].localToWorld(oe(M%2?1.5:-1.5,.84,0));C=V.x-p,j=V.z-m,w=V.y,De()===O.uid&&n>=g.depart&&i.jpDepart!==g.depart&&(i.jpDepart=g.depart,on=i)}let P=Math.max(0,Math.min(1,1+(n-O.at)/1800));S.position.set(p+C*P,.1+(w-.1)*P,m+5+(j-5)*P)}}}window.japanTick=dy;var py=new Zr(1,16,12);function dn(e,t,n,i,s,r,a,o){let l=new Be(py,Tn[o]??=new si({color:o}));return l.position.set(t,n,i),l.scale.set(s,r,a),e.add(l),l}function my(e,t){let n=Lt(e.root,0,0,0),i=(...o)=>dn(n,...o),s=[16774630,15680821,15972235,3439764][t],r=i(0,.82,0,t===3?.55:.85,.75,.66,s);t===3&&(r.scale.z=.44);for(let o of[-1,1])i(o*.27,.18,.05,.225,.19,.27,t===3?2248821:s),i(o*(t===3?.51:.78),.95,.04,.2,.32,.22,s).rotation.z=o*.55,t===3&&(st(n,o*.15,1.16,.36,.1,.62,.09,xt).rotation.z=-o*.54);let a=Lt(n,0,.02,.07);for(let o of e.body.children.slice(4))o.visible&&o.name!=="garment"&&o.name!=="expression"&&o.position.y>1.33&&a.add(o.clone());for(let o of[-1,1])i(o*.17,1.61,.49,.055,t===3?.018:.065,.026,wt),i(o*.294,1.5,.47,.096,.046,.023,16746627);if(i(0,1.465,.501,.096,t===1?.088:.039,.022,9647176),t===0&&(i(0,2.13,0,.25,.17,.24,16750373),i(.12,2.3,0,.13,.052,.082,Cn)),t===1)for(let o of[-1,1])st(n,o*.18,1.74,.49,.2,.043,.06,wt).rotation.z=o*.36;return t===2&&(i(0,2.18,0,.27,.21,.26,wt),i(0,.52,0,.85,.18,.681,2963803),st(n,0,.43,.652,.41,.53,.081,2963803)),t===3&&(st(n,0,2.18,0,.68,.18,.53,xt,.08),i(0,.79,0,.592,.14,.49,1519180)),n}function gy(e,t){let n=Lt(e.root,0,0,0);if(t==="ramen"){dn(n,0,0,0,.66,.36,.63,xt),dn(n,0,.18,0,.63,.14,.6,13930821);for(let i of[-1,1])st(n,.3+i*.092,.64,0,.05,1.26,.05,ee).rotation.z=-.39}if(t==="picnic"&&(dn(n,0,0,0,.32,.28,.32,xt),dn(n,0,.21,0,.28,.05,.28,6394951)),t==="taiko")for(let i of[-1,1])st(n,i*.54,1.27,.64,.12,.12,1.34,ee);if(t==="fortune"&&(st(n,0,1.1,.74,.52,.74,.52,ee),st(n,0,1.64,.74,.12,.76,.13,xt)),t==="capsule")for(let i of[-1,1])dn(n,0,0,0,.63,.36,.63,i<0?xt:15880039);if(t==="sushi"){st(n,0,0,0,.94,.36,.52,xt),st(n,0,.26,0,1.14,.23,.65,16740183);for(let i of[-1,1])dn(n,i*.31,0,0,.112,.084,.04,16007730),dn(n,i*.19,-.11,.05,.047,.13,.05,6413050)}return n}window.jpPose=e=>{let t=ke(),n=Ft.uid(e),i=Pi[e.liveRoom]?e.liveRoom:"",s=qe[i]?.room,r=s?.seats.find(f=>f.uid===n),a=Gs.forms?.[n],o=r?(t-r.at)/1e3:0,l=i==="onsen"?3:i==="dohyo"?2:i==="ramen"&&o>4?r.flavour:!i&&a?.end>t&&!e.play&&!e.seat?a.flavour:-1;l!==e.jpKind&&(e.jpSuit&&(e.jpSuit.removeFromParent(),e.jpSuit=null,e.body.visible=!0),e.jpKind=l,l>=0&&(e.jpSuit=my(e,l),e.body.visible=!1)),e.jpID!==i&&(e.jpProp?.removeFromParent(),e.jpID=i,e.jpProp=i?gy(e,i):null,!i&&e.jpMarked&&(e.icon.textContent="",e.jpMarked=!1));let c="",h=Ke?0:_i;if(e.jpSuit){let f=e.jpSuit,u=e.next?1:.24,p=[5,11,6,2][l],m=Math.sin(h*p);f.scale.setScalar((e.profile.manager?1.64:1.43)*(i==="ramen"?Math.min(1,.65+(o-4)*.25):1)),f.rotation.y=i==="dohyo"?(r.slot?-1:1)*1.2:i?0:e.body.rotation.y,f.rotation.z=m*.14*u,f.position.y=Math.abs(m)*.19*u,l===1&&(c=Math.sin(h*4)>.47?"\u{1F525}":"\u{1F4A8}"),l===2&&e.next&&(c="\u{1F4A5}",f.position.x=.052*Math.sin(h*18)),l===3&&(f.position.y+=.19*Math.sin(h*2),c="\u2668")}if(r){let f=e.jpProp;if(f.visible=o>=0,o<0)e.legs[0].rotation.x=Math.sin(o*11)*.61,e.legs[1].rotation.x=-e.legs[0].rotation.x;else if(i==="ramen")f.position.set(0,1.43+.36*Math.sin(o*6),.83),f.rotation.x=.42*Math.sin(o*6),o<4&&(e.body.scale.x*=1+Math.max(0,o-1)*.14),e.arms[0].rotation.x=e.arms[1].rotation.x=-1.3-.38*Math.sin(o*6),c=o>4?"\u2728":"\u2668";else if(i==="fortune")e.body.rotation.x=.55*Math.abs(Math.sin(o*2)),f.rotation.z=.36*Math.sin(o*14),c="\u{1F38B}";else if(i==="capsule")f.position.set(0,1.14+Math.max(0,2-o*2),.9),f.rotation.y=o*5,f.children.forEach((u,p)=>u.position.y=(p?1:-1)*(.16+Math.max(0,o-2)*.62)),c=o>2?"\u{1F381}":"";else if(i==="sushi"){let u=(t-r.bite)/1e3;if(f.visible=u<1,f.visible&&(f.position.set(0,1.34+.47*u,.86),e.arms[0].rotation.x=-1.45),u<3&&r.food===5)f.visible=!0,f.children.forEach((p,m)=>p.visible=m>1),f.position.set(0,1.59,.56);else for(let[p,m]of f.children.entries())m.visible=p<2;u<3&&(c=r.food===5?"\u{1F975}\u{1F4A8}":r.food===6?"\u{1F3B5}":"\u{1F495}",e.body.rotation.z=Math.sin(o*11)*.19,r.food===6&&(e.body.position.y+=.45*Math.abs(Math.sin(o*8))))}else if(i==="taiko"){let u=Math.max(0,1-(t-(r.beat||0))/320);for(let p=0;p<2;p++)f.children[p].rotation.x=u*1.44-1,e.arms[p].rotation.x=-1.65+u;c=r.beats>=8?"\u{1F386}\u2728":u?"\u266B":""}else i==="dohyo"&&e.jpSuit?(e.jpSuit.rotation.z=s.winner&&s.winner!==n?1.32:t-r.push<240?.3:0,c=s.winner===n?"\u{1F3C6}":s.bell>t?String(Math.ceil((s.bell-t)/1e3)):""):i==="picnic"&&(e.body.rotation.z=.08*Math.sin(o*1.6+r.slot),f.visible=t-r.tea<4900&&r.tea>(r.feed||0),f.position.set(.4,1.23+.25*Math.sin(o*4),.71),(f.visible||t-r.feed<5e3)&&(e.arms[0].rotation.x=-1.41+.31*Math.sin(o*4)),c=f.visible?"\u{1F375}":t-r.feed<5e3?"\u{1F41F}":Math.sin(o*1.3+r.slot)>.68?"\u{1F4AC}":"")}n===De()&&Gs.fortune?.pick===0&&t-Gs.fortune.at<3600&&(c="\u{1F31F}\u2728"),(c||e.jpMarked)&&(e.icon.textContent=c,e.jpMarked=!!c,c&&Mn(e.icon,e.root.position.x+1.45,e.root.position.y+3.2,e.root.position.z))};window.pickSushi=e=>{if(ne()?.liveRoom!=="sushi")return!1;let t=fe.getBoundingClientRect(),n=new ko;n.setFromCamera({x:2*(e.clientX-t.left)/t.width-1,y:1-2*(e.clientY-t.top)/t.height},he);let i=n.intersectObjects(th,!0)[0];return i?(ks("sushi",th.indexOf(i.object.parent)%7),!0):!1};setInterval(()=>{Rn&&!document.hidden&&fo&&(Object.keys(Gs.forms||{}).length||Je.some(e=>e.jpSuit||e.jpID))&&Qe(0)},700);window.reframeJapan=()=>{let e=ne()?.liveRoom,t=Pi[e];!t||e==="bullet"&&on||(cn(),Ie=t[2],Xe=1.6-t[3]*.6,ce=68/Math.max(30,Ze*20))};{let V=function(X=117,G=97,ft=126){Ye(X,1-G*.6,ft,!0)},it=function(){dialog.close(),Kt("office").scrollIntoView(),x&&V(...jt.clientWidth<760?[91,102,39]:[117,106,126])},at=function(){openPanel();let X=add(content,"div","","twBanner");if(add(X,"small","TAIWAN   \u2022   \u53F0 \u7063"),add(X,"h2","LITTLE TAIWAN \u{1F1F9}\u{1F1FC}"),add(X,"p","The Island of Endless Fun"),!x){add(X,"strong","Connecting\u2026"),add(X,"p","Please reopen Little Taiwan once the world is connected.");return}Wt(X,x.private?"PRIVATE PREVIEW \u2014 ENTER TAIWAN":"ENTER TAIWAN",it).className="chip";for(let[G,ft,yt,ct]of[["Night Market",91,102,44],["Taipei City",141,94,48],["Jiufen & Pingxi",139,117,49],["Alishan",138,155,74]])Wt(content,G,()=>{it(),V(ft,yt,jt.clientWidth<760||jt.clientHeight<425?Math.min(40,ct):ct)}).className="chip";Wt(content,"Pingxi \u2022 All wishes",kt).className="chip",add(content,"h3","Explore Taiwan");for(let[G,,ft,yt]of Object.values(x.sites))Wt(content,G,()=>{it(),V(ft,yt-2,Math.max(26,Ze*20))}).className="chip"},Tt=function(){let X=[];for(let G=57;G<=166.5;G+=1.5)for(let ft=79.5;ft<=187.5;ft+=1.5){if(G<69&&Math.abs(ft-106.5)>1.6||Object.values(x.sites).some(([,,ct,Pt])=>Math.abs(G-ct)<8.4&&ft<Pt+1&&ft>Pt-10))continue;let yt={x:G,z:ft,tw:!0};ln.push(yt),X.push(yt),Li.set(Wi(G,ft),yt)}for(let G of[...X,...ln.filter(ft=>ft.x===55.5&&ft.z>100)])G.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([ft,yt])=>Li.get(Wi(G.x+ft,G.z+yt))).filter(Boolean)},Nt=function(X,G,ft){openPanel(),add(content,"small","LITTLE TAIWAN   \u2022   \u53F0\u7063"),add(content,"h2",X),G.forEach((yt,ct)=>Wt(content,yt,()=>{dialog.close(),ft(ct)}).className="chip")},le=function(X,G){qe[X].room?.seats.find(yt=>yt.uid===De())&&ve("interact",X,{item:G})},me=function(){Tt();for(let[X,[G,ft,yt,ct,Pt]]of Object.entries(x.sites)){qe[X]={id:X,title:G,classic:!0,players:[],cap:Pt},Cl[X]=[yt,ct+3];for(let rt=0;rt<Pt;rt++)bn.push({kind:X,ride:{g:Lt(i,yt,0,ct),h:0},gate:{x:yt,z:ct},x:yt,z:ct,height:.1});let It=add(fe,"div","","jpRow twSite"),$t=add(It,"span"),W=Wt(It,ft,()=>Ht(X)),U=add(It,"div","","twTools");X==="wish"&&(Wt(It,"All wishes",kt).className="skyRead"),It.dataset.tw=X,W.className="jpStart";let F=Wt(It,"EXIT",()=>ve("leave",X));F.className="jpExit";let $=(rt,mt)=>Wt(U,rt,mt);if((X==="sky101"||X==="ali")&&($("ENJOY THE VIEW",()=>{M=!M,M?V(118,148,Math.max(106,Ze*40)):(cn(),on=ne(),ce=68/Math.max(26,Ze*22),ps(1),In())}),X==="sky101"&&$("SKY ADVENTURE",()=>{on=ne(),M=!1,ce=68/Math.max(29,Ze*23),le(X,1)})),X==="lion"){let rt=$("\u266B On",()=>{S=!S,S&&I(),rt.textContent=S?"\u266B On":"Muted"})}a[X]={row:It,name:$t,go:W,tools:U,exit:F,x:yt,z:ct}}},ie=function(){let X=Lt(i,0,0,0),G=Lt(X,0,0,0),ft=[],yt=[],ct=2306652,Pt=16775149,It=1644326;X.scale.setScalar(2.25),C(G,0,.89,0,.7,.68,.48,ct,.07),C(G,0,1.07,.25,.23,.29,.04,Pt),C(G,0,1.07,.29,.09,.23,.04,l),C(G,0,1.57,0,.91,.78,.77,Pt,.15),C(G,0,1.93,-.03,1,.35,.87,6830375,.14),C(G,.22,1.8,.35,.51,.19,.19,6830375,.06).rotation.z=-.22;let $t=C(G,0,1.37,.4,.14,.1,.05,8857146,.02);for(let W of[-1,1]){let U=Lt(G,W*.17,.6,0);ft.push(U),C(U,0,-.23,0,.3,.48,.36,ct),C(U,0,-.49,.04,.32,.2,.46,It),C(G,W*.18,1.55,.39,.08,.12,.04,It),C(G,W*.16,1.05,.27,.09,.33,.04,c).rotation.z=-W*.42,C(G,W*.44,.99,W>0?.22:0,.23,.47,.32,ct,.08).rotation.x=W>0?-1.45:0,C(G,W*.43,W>0?1.06:.7,W>0?.49:0,.23,.23,.25,Pt,.08);let F=Lt(X,W*.72,2,0);yt.push(F),C(F,0,0,0,.21,.16,.1,f,.04),C(F,.075,.15,0,.06,.34,.08,f),C(F,.14,.3,0,.17,.08,.08,f)}C(G,.32,1.17,.54,.085,.5,.09,It).rotation.z=.65,j(G,.17,1.35,.54,.12,.12,.12,f),ge=W=>{let U=Math.sin(W*7),F=Math.sin(W*.13);X.position.set(105+29*F,.56+Math.abs(U)*.12,99.5),Mn(pe,X.position.x,X.position.y+5.45,X.position.z),X.rotation.y=.85*Math.tanh(5*Math.cos(W*.13)),ft[0].rotation.x=U*.5,ft[1].rotation.x=-U*.5,$t.scale.y=1+.65*Math.sin(W*12),yt.forEach(($,rt)=>{$.position.y=1.8+(W+rt*.7)%1.4,$.rotation.z=.23*Math.sin(W*4+rt)})}},Ee=function(){ie(),A=!0;let X=Lt(i,0,0,0),G=(...U)=>C(X,...U),ft=(...U)=>j(X,...U),yt=(U,F,$,rt=.14)=>xn(X,oe(...U),oe(...F),rt,$);function ct(U,F,$){G(U,F,$,.84,1.2,.84,l,.24),G(U,F-.68,$,.34,.54,.35,f),G(U,F+.63,$,.53,.18,.55,f)}function Pt(U,F,$,rt,mt){for(let pt=0;pt<5;pt++){G(U,F+pt*.38,$,rt-pt*1.25,.48,6-pt*1.07,mt);for(let Qt of[-1,1])G(U+Qt*(rt/2+pt*.32-.4),F+pt*.28,$,1,.45,5-pt*.88,mt)}G(U,F+1.9,$,rt-3,.24,.53,f)}function It(U,F,$){G(U,$*.33,F,.56,$*.68,.56,m);for(let rt=0;rt<3;rt++)G(U,$*(.55+rt*.19),F,3.1-rt*.71,1.78,3.1-rt*.71,[2381641,3437148,5477740][rt],.37)}function $t(U,F,$){G(U,$+2,F,5.2,4,4,m);for(let rt=-1;rt<=1;rt++)G(U+rt*1.44,$+2.4,F+2,1.1,1.85,.12,rt?f:l);G(U,$+4.34,F,5.9,.69,4.7,c),ct(U+2,$+3.26,F+2.47)}G(118,-.52,110,104,1,66,7575153),G(91,.04,100,46,.14,42,4538968),G(141,.04,90,53,.16,21,7902362),G(140,.05,113,52,.16,24,12290920);for(let U of[100,121])G(117,.16,U,99,.25,4.2,14599318);for(let U of[91,115,140])G(U,.18,101,3.9,.28,42,14334607);for(let U=0;U<=19;U++){let F=51+U,$=.32+4.3*Math.max(0,1-((U-7)/7)**2);G(F,$,106.5,1.02,.39,4.8,m);for(let rt of[-1,1])G(F,$+.9,106.5+2.18*rt,1.1,.18,.21,l),G(F,$+.4,106.5+2.18*rt,.14,.85,.14,l)}for(let U=0;U<22;U++)G(69+U*2,.23,100,1.38,.06,.16,h),U%3===0&&ct(69+U*2,5.35+Math.cos(U*.31),99);for(let U=0;U<4;U++)for(let F=0;F<2;F++)$t(118+U*5.5,106+F*3.1,2.85-F*1.42);for(let U=0;U<10;U++)G(115,.41+U*.45,114-U,3,.55,1,h),ct(113,2+U*.45,114-U);for(let[U,F]of["pearl","tofu","cutlet"].entries()){let[,,$,rt]=P(F),mt=[9915529,13586729,13580593][U];G($,2.6,rt-6,16,5,2,c);for(let pt of[-1,1])G($+pt*7.6,3,rt-2,.47,6,.5,m),ct($+pt*6.9,4,rt-1.9);for(let pt=-6;pt<=6;pt++)G($+pt*1.27,5.7,rt-4,1.29,.45,6,pt%2?mt:h),G($+pt*1.27,5.26,rt-1,1.29,1,.54,pt%2?mt:h,.17);if(G($,1.05,rt-2,15.7,1.9,1.72,mt),G($,2,rt-2,16,.3,2,h),w(X,$,6.54,rt-1.3,12,2.12,["\u73CD\u73E0\u5976\u8336","\u9165\u70B8\u81ED\u8C46\u8150","\u8D85\u5927\u96DE\u6392"][U],["#7c3265","#ac4422","#ab3026"][U]),U===0){G($,8.2,rt-4,3.74,4.76,3.74,14788709,.54),G($,10.62,rt-4,4.22,.46,4.2,h),G($+.58,11.9,rt-4,.46,2.8,.46,l).rotation.z=-.29;for(let pt=-2;pt<3;pt++)ft($+pt*.69,8.3+.37*Math.cos(pt*4),rt-2.11,.32,.33,.33,3745083),G($+pt*1.9,2.77,rt-2,.89,1.25,.84,v[(pt+2)%4],.2)}else if(U===1){for(let pt=-2;pt<3;pt++)G($+pt*1.49,2.63,rt-2,1.37,.93,1.1,15772497,.14),G($+pt*1.49,3.13,rt-2,.41,.17,.53,p);for(let pt=-1;pt<=1;pt++)G($+pt*2,7.6,rt-4,1.93,2.51,2.58,f,.22).rotation.z=pt*.3}else for(let pt=0;pt<3;pt++)ft($+pt-1,8+pt*.59,rt-4,2.4,1.45,.86,15830052).rotation.z=pt*.52}for(let U=0;U<8;U++){let F=3+U*3.31;for(let $=0;$<4;$++){let rt=6.9+$*.57;G(128,F+$*.77,92,rt,.81,rt,2653051),G(128,F+$*.77+.35,92,rt+.2,.16,rt+.2,9492685)}for(let $ of[-1,1])G(128+4.36*$,F+2.43,96,.71,.83,.71,f)}G(128,1.53,92,12,3,10,c),G(128,30,92,3,5,3,o),G(128,35,92,.4,7,.4,h),G(128,28.19,94,11,.49,10,h),w(X,128,26.72,98,6,2,"TAIPEI 101","#215652"),He=Lt(i,128,0,98),C(He,0,0,0,9,.45,3,f);for(let U of[121,135])for(let F=0;F<4;F++)G(U,2+F*1.35,90,3,1.24,4,F%2?o:c);for(let U=0;U<4;U++)G(152,.38+U*.34,115,18-U,.48,8-U,9866113);for(let U=-2;U<=2;U++)G(152+U*3,4,115,.71,6,.72,l),ct(152+U*3,5,117);Pt(152,6.5,113,17,p),Pt(152,9.1,113,11,l),w(X,152,7.6,117,8,2,"\u7948 \u798F \u5BAE","#572834");for(let U of[143,161])ft(U,1.3,117,1,1.37,.9,10724762),ft(U,2.53,117,1,1,1,12567471);for(let U=0;U<15;U++){let F=Lt(i,0,0,0);C(F,0,0,0,1,1.52,1,v[U%4],.18),C(F,0,-.75,0,.76,.25,.7,f),Rt.push(F)}for(let U=0;U<14;U++){let F=Lt(i,0,0,0);if(j(F,0,0,0,1.11,1.02,1.02,U%2?f:l),C(F,0,.91,0,.6,.41,.77,f),!U){C(F,0,0,0,2.89,2.11,2.29,l,.49);for(let $ of[-1,1])j(F,$*.77,.55,1.18,.43,.46,.24,h),j(F,$*.77,.6,1.4,.18,.22,.12,c),C(F,$*.94,1.23,0,.34,1.4,.38,f).rotation.z=-$*.48;C(F,0,-.52,1.19,1.89,.42,.37,h)}St.push(F)}for(let U=0;U<42;U++)Vt.push(C(i,0,0,0,.27,.63,.29,U%2?f:l));for(let U=0;U<9;U++)ct(92+U*3,5,126),G(92+U*3,2.5,126,.12,5,.15,m);function W(U,F,$,rt=0){let mt=new Bi(U.map(([Ue,be,Pe])=>oe(Ue,Pe||.42,be)),!0),pt=mt.getLength(),Qt=Math.ceil(pt/.93);for(let Ue=0;Ue<Qt;Ue++){let be=Ue/Qt,Pe=mt.getPointAt(be),tn=mt.getTangentAt(be),Fn=Math.atan2(-tn.z,tn.x);if(G(Pe.x,Pe.y,Pe.z,1.15,.25,F,$).rotation.y=Fn,rt){for(let ci of[-1,1])G(Pe.x+tn.z*ci,Pe.y+.19,Pe.z-tn.x*ci,1.2,.16,.16,11183512).rotation.y=Fn;Ue%4===0&&G(Pe.x,Pe.y*.5,Pe.z,1.25,Pe.y,1.5,m)}else Ue%3===0&&(G(Pe.x,Pe.y+.14,Pe.z,1.29,.06,.21,f).rotation.y=Fn)}return mt}G(118,-.74,166,104,1.42,48,5801322),G(80,.21,112,20,.34,18,6391395);for(let U=0;U<4;U++)for(let F=0;F<5;F++)G(75+2.5*U,.5+U*.24,106+F*2,2.27,.93,1.65,F%2?8760657:6330168,.25);for(let U=0;U<5;U++)It(72+U*3,117,4+U%3);w(X,80,3.6,115,10,1.88,"\u963F\u91CC\u5C71\u8336\u5712","#245541");for(let U=0;U<20;U++){let F=70+4.98*U,$=4.1+Math.cos(U*2)*2.2+Math.sin(U)*1.36;for(let rt=0;rt<5;rt++)G(F,$*(rt/5),184,9.3-1.68*rt,$*.34,9.7-1.7*rt,[3298893,4286808,5669985,7445106,11321736][rt],.42);It(F,178+U%2,4+U%4)}for(let U=0;U<3;U++)for(let F=0;F<8;F++)It(75+F*3.6,147+U*4.2,4+Math.sin(F)*1.6+U),It(130+F*3.5,158+U*3.55,5.4+U+Math.cos(F));for(let U=0;U<6;U++)for(let F=0;F<10;F++)G(97+F*2.84,.44+.19*U,161+U*1.74+.88*Math.sin(F*.6),2.74,1.13,1.48,U%2?10271048:6923077,.25);for(let U=0;U<8;U++)G(112+Math.sin(U*.65)*1.4,.13,143+U*2.15,4,.23,2.33,7650744);for(let U of[119,124,129])$t(U,146,0),It(U,151,4);for(let U=0;U<4;U++)G(144,1.8,147,15,3.6,4.3,11619894),G(139+U*3.3,2,149.2,2.15,2.4,.23,h);Pt(144,3.91,147,16,c),w(X,144,5.1,150,13,2,"\u963F\u91CC\u5C71 \u2022 ALISHAN","#763332"),se=W([[153,96],[141,100],[117,100],[91,100],[73,100],[69.5,109],[69.5,139],[70,166],[76,175],[103,175],[141,175],[161,174],[167,165],[166,129],[166,102],[164,89],[154,85],[144,88],[145,94]],4.35,4277586),Zt=W([[149,153],[158,151],[161,137,2],[155,127,3],[126,125,2],[99,123,3],[78,124,4],[75,134,4],[83,140,3],[98,141,1],[104,149],[94,157,1],[80,159,2],[76,165,3],[89,170,2],[124,170],[155,169],[158,163],[150,158]],3.32,4863536,1);for(let U=0;U<6;U++){let F=145+U*2.86;G(F,.74,91,2.57,.73,1.28,c);for(let $ of[-1,1])ft(F+$*.83,.46,91,.46,.46,.42,wt);G(F+.73,1.4,91,.54,1.24,1.14,v[U%4])}w(X,153,3.87,91,12,1.82,"\u74B0\u5CF6 \u2022 SCOOTERS","#165448");for(let U=0;U<4;U++){let F=Lt(i,0,0,0);vt.push(F),C(F,0,.68,0,6.3,1.31,3.5,l,.16),C(F,0,1.27,0,6.34,.28,3.56,h),C(F,0,1.94,-1.55,6.22,1.88,.29,l);for(let $ of[-1,1]){C(F,$*1.51,2,-1.34,2.45,1.17,.24,16763508);for(let rt of[-1,1])j(F,$*1.91,.26,rt*1.61,.55,.55,.28,c)}U||(C(F,2.31,2,0,1.9,2.33,3.46,l),C(F,2.38,3.31,0,2.19,.34,3.73,c),j(F,3.32,1.59,0,.23,.48,.48,h))}for(let U=0;U<12;U++)It(70+U*1.66,129+U%3*2,4+U%4),It(121+U*1.72,128+U%2*2,4+U%5);for(let U=0;U<5;U++)for(let F=0;F<6;F++)G(93+U*2,.56,128+F*1.39,1.79,.92,1.2,F%2?5275971:8956237,.29);for(let U of[-1,1])G(80,4,138+2.7*U,5,7,1.65,c);G(80,8,138,6,2,7,4677975,.48),ue=j(i,140,5,164,4,4,1,16758098),et=new Bn({color:16758360,transparent:!0,opacity:.35}),ue.material=et;for(let U=0;U<6;U++){let F=Lt(i,0,0,0),$=[o,u,l,c,f,m][U];lt.push(F),C(F,0,.94,0,2.7,.97,1.09,$,.3),C(F,.9,1.53,0,.51,1.6,1.02,$),C(F,.88,2.19,0,.32,.27,1.9,c),j(F,1.24,1.83,0,.26,.35,.38,h);for(let rt of[-1,1])j(F,rt*1.04,.46,0,.54,.54,.52,c)}for(let U=0;U<6;U++){let F=Lt(i,0,0,0);ot.push(F),C(F,0,0,0,1.64,2.38,1.64,l,.36),C(F,0,-1.22,0,1.2,.37,1.16,f)}for(let U=0;U<6;U++){let F=144+U*3.72;G(F,2,80,3.57,3.9,3.4,U%2?p:c),G(F,4.16,80,3.82,.42,3.81,m);for(let $=0;$<3;$++)G(F+($-1)*.92,2.46,81.78,.64,1.35,.2,f)}for(let U=0;U<8;U++)It(117+U*1.54,135+U%2*1.2,3.1+U%4);for(let U=0;U<12;U++){let F=70+U%6*7.2,$=U<6?79:102;G(F,1.56,$,.18,3,.18,m),ct(F,3.29,$)}for(let[U,F,$,rt]of[[69.5,92,"\u5976 \u8336","#722662"],[112,92,"\u8C46 \u8150","#ac3026"],[69.5,113,"\u591C \u5E02","#225652"],[112,113,"\u96DE \u6392","#8f2520"]])G(U,2.5,F,.27,5,.27,m),w(X,U,4.7,F,3.66,1.8,$,rt);for(let U=0;U<3;U++){let F=124+U*5;G(F,.35,116,3.1,.48,1.7,m),G(F,.95,116,2.1,1.1,1.4,l);for(let $ of[-1,1])G(F+$*.84,1.7,116,.23,2.6,.23,m);G(F,3.02,116,3.26,.35,2,f),ct(F,2.21,117)}for(let U of[-1,1])G(150+U*6,.81,135,.38,1.78,.38,m),G(150+U*6,1.6,135,1.11,.35,1.24,f);for(let U=0;U<7;U++){let F=71+U*3.2,$=3+Math.sin(U*2)*2;for(let rt=0;rt<4;rt++)G(F,$*rt*.32,121.2,5.6-rt,.98,3.7-rt*.7,[3237464,4683621,6655344,9152121][rt],.32)}lo(X)},I=function(){window.AudioContext&&(Yt??=new AudioContext,Yt.resume().catch(()=>{}))},ut=function(X){if(!S||!Yt||document.hidden||!fo||X-B<.32)return;B=X;let G=Yt.createOscillator(),ft=Yt.createGain(),yt=Yt.currentTime;G.frequency.value=Math.floor(X*3)%2?193:290,G.frequency.exponentialRampToValueAtTime(60,yt+.2),ft.gain.value=Math.max(.001,oo*.4),ft.gain.exponentialRampToValueAtTime(.001,yt+.29),G.connect(ft),ft.connect(Yt.destination),G.start(),G.stop(yt+.3)},Ct=function(X,G,ft,yt=0){ft=(ft%1+1)%1;let ct=G.getTangentAt(ft);X.position.copy(G.getPointAt(ft)),X.position.x+=ct.z*yt,X.position.z-=ct.x*yt,X.rotation.y=Math.atan2(-ct.z,ct.x)},kt=function(){openPanel(),add(content,"h2","Pingxi \u2022 \u5929\u71C8\u5FC3\u9858");let X=(x?.lanterns||[]).filter(G=>G.end>ke()).reverse();X.length||add(content,"p","The sky is waiting for its first wish.");for(let G of X){let ft=add(content,"p",G.text,"skyLine");ft.dataset.until=G.end,add(ft,"small",new Date(G.at).toLocaleString("en-GB",{timeZone:"Asia/Bangkok"})+" \xB7 Bangkok")}},Xt=function(X){let G=x.lanterns;if(!G?.length)return;let[ft,yt]=li(129,0,121),ct=jt.clientWidth,Pt=jt.clientHeight;if(ft<0||ft>100||yt<0||yt>110)return;let It=Math.min(G.length,ct<680?1:ct<1100?2:3),$t=Math.floor(X/8500)*It;for(let W=0;W<It;W++){let U=G[($t+W)%G.length],F=n[W];U.end<=X||(F.hidden=!1,F.textContent!==U.text&&(F.textContent=U.text),F.style.setProperty("--glow",["#a83329","#905000","#11645e","#983758"][U.color]),F.style.left=Math.max(92*It/2,Math.min(ct-92*It/2,ft*ct/100))+(W-(It-1)/2)*184+"px",F.style.top=Math.max(43,Math.min(Pt-145,yt*Pt/100-157))+(Ke?0:Math.sin(O+W)*6)+"px")}},Me=function(X,G){let ft=(...ct)=>j(X,...ct),yt=(...ct)=>C(X,...ct);if([0,1,11].includes(G)){let ct=Lt(X,1.93,.7,.19);X.pet=ct,C(ct,0,0,0,1.26,1.24,1.04,G===0?f:G===1?2368310:l,.3);for(let Pt of[-1,1])j(ct,Pt*.24,.09,.52,.097,.1,.067,h),G===1&&j(ct,Pt*.46,.61,0,.21,.22,.21,c),G===11&&j(ct,Pt*.46,-.51,.53,.26,.26,.12,c);if(G===1)for(let Pt of[-1,1])C(ct,Pt*.15,-.31,.54,.39,.11,.11,h).rotation.z=Pt*.5;if(!G){C(ct,0,.87,0,.13,.87,.16,l);for(let Pt=-1;Pt<=1;Pt++)ft(1.93+Pt*.24,.36,.72,.1,.1,.1,m)}G===11&&C(ct,0,.56,0,1.7,.29,1.15,h)}else if(G===2)yt(0,3.56,0,1.78,.69,1.38,f,.15),yt(0,3.94,0,.89,.13,.8,m);else if(G===3)ft(0,1.89,-.72,1.27,1.49,.46,f).rotation.z=.42;else if(G===4){yt(0,1.64,0,1.48,1.25,1.01,l);for(let ct=0;ct<9;ct++)ft((ct%3-1)*.47,1.31+Math.floor(ct/3)*.36,.53,.18,.14,.07,ct%2?u:h)}else if(G===5)for(let ct of[-1,1])yt(ct*.42,.19,.22,.81,.42,1.28,h),yt(ct*.42,.42,.41,.81,.14,.54,3239105);else if(G===6)ft(0,3.06,0,1.12,.76,1,l),yt(0,3,.81,1.9,.28,.59,f);else if(G===7){for(let ct=0;ct<5;ct++)yt(0,3.42+ct*.28,0,1-ct*.07,.23,1-ct*.07,o);yt(0,4.83,0,.13,.46,.13,c)}else if(G===10)for(let ct of[-1,1])for(let Pt=0;Pt<6;Pt++)ft(ct*(1+Pt*.29),1.5+Pt*.28,-.33,.26,.96,.22,f).rotation.z=-ct*.61;else for(let ct=0;ct<12;ct++)yt(Math.cos(ct*Oe/12)*1.47,G===8?4.06:.31,Math.sin(ct*Oe/12)*1.47,.32,G===8?.59:.27,.32,G===8?l:v[ct%4])},e=Kt("taiwanGate"),t=Wt(fe,"LITTLE TAIWAN \u{1F1F9}\u{1F1FC} \xB7 Connecting\u2026",at);t.className="jpRow twGate";let n=Array.from({length:6},()=>{let X=add(fe,"div","","twWish");return X.hidden=!0,X}),i=Lt(Se,0,0,0),s=[],r={},a={},o=5880233,l=14036537,c=2507612,h=16772036,f=16759364,u=16090267,p=3635300,m=9916473,v=[l,f,o,u],g=["Bubble Tea Pet","Formosan Black Bear Pet","Pineapple Cake Hat","Giant Fried Chicken Backpack","Taiwanese Floral Outfit","Blue & White Slippers","Retro Scooter Helmet","Mini Taipei 101 Hat","Sky Lantern Halo","Night Market Neon Aura","Golden Dragon Wings","Mini Forest Train Pet"],d=["Write my own wish","May we all be happy and healthy.","Good luck to our team!","More adventures together.","May our dreams take flight."],y=["Good things are coming your way.","May your day be filled with happiness.","New opportunities are waiting for you.","Wishing you peace, friendship, and good fortune."],x,_=!1,A=!1,R=0,L=!1,O=0,S=!0,M=!1,C=(X,...G)=>st(X,...G),j=(X,G,ft,yt,ct,Pt,It,$t)=>dn(X,G,ft,yt,ct,Pt,It,$t),w=(X,G,ft,yt,ct,Pt,It,$t="#87263a")=>gn(X,G,ft,yt,ct,Pt,[It],$t,"#fff2cb"),P=X=>x?.sites?.[X],H=()=>ne()?.liveRoom;window.exploreTW=()=>x?.sites,window.twSite=P,e.onclick=at,window.taiwanBag=X=>{if(!x)return;let G=add(X,"details");add(G,"summary","Taiwan Collection \xB7 "+x.bag.length+" / 12");for(let[ft,yt]of g.entries()){if(!x.bag.includes(ft)){add(G,"p","\u25C7 "+yt);continue}let ct=x.gear[De()]===ft;Wt(G,(ct?"Remove \u2022 ":"Equip \u2022 ")+yt,async()=>{await ve("twWear","",{item:ct?-1:ft})&&(Ft.backpack(),content.querySelector("details").open=!0,Qe(0))}).className="chip"}};async function Ht(X,G,ft=0){if(!P(X)||L)return;let yt=ne(),[ct,,Pt,It]=P(X);if(!yt)return Ft.toast("Open your personal link to play.");if(G==null){if(X==="pearl")return Nt(ct,["Classic Pearl Milk Tea","Brown Sugar Bubble Tea","Taro Bubble Tea"],$t=>Ht(X,$t));if(X==="wish"){openPanel(),add(content,"h2","Pingxi \u2022 Make a wish");let $t=add(content,"select");d.forEach((U,F)=>$t.add(new Option(U,F)));let W=add(content,"textarea");W.maxLength=120,W.placeholder="Write your wish\u2026  \u5BEB\u4E0B\u4F60\u7684\u9858\u671B",W.rows=3,$t.onchange=()=>{W.value=d[$t.selectedIndex]&&$t.selectedIndex?d[$t.selectedIndex]:""},add(content,"p","Anyone, including visitors, can read your wish for 24 hours. Choose a colour to publish. \u9078\u8272\u5373\u516C\u958B 24 \u5C0F\u6642\uFF0C\u8ACB\u52FF\u586B\u5BEB\u79C1\u4EBA\u8CC7\u6599\u3002"),["Vermilion","Golden","Jade","Rose"].forEach((U,F)=>Wt(content,U,()=>{if(!W.value.trim()){W.focus();return}dialog.close(),Ht(X,F,W.value.trim())}).className="chip");return}}L=!0;try{if(yt.liveRoom&&(!confirm("Leave your current activity?")||!await ve("leave",yt.liveRoom))||(X==="lion"&&S&&I(),!await ve("play",X,{item:G||0,message:ft,publish:X==="wish"})))return;M=!1,cn(),on=yt,ri=!0,ce=68/Math.max(26,Ze*21),ps(1),In()}finally{L=!1}}window.twSync=X=>{if(x=X.tw,!x){t.textContent="LITTLE TAIWAN \u{1F1F9}\u{1F1FC} \xB7 Connecting\u2026",i.visible=!1;for(let ft of Object.values(a))ft.row.hidden=!0;return}_||(_=!0,me(),t.textContent="\u{1F1F9}\u{1F1FC} ENTER LITTLE TAIWAN");let G=x.news;G&&G.at!==R&&X.now-G.at<5e3&&(R=G.at,Ft.toast(G.id==="temple"?y[G.pick]:"Alishan \u2022 "+g[G.pick]+" \xB7 Backpack"))};let vt=[],nt=[],lt=[],ot=[],St=[],Rt=[],Vt=[],Zt,se,ue,et,He,pe=add(fe,"div","\u4E03\u91CC\u9999","twSingerName");pe.hidden=!0;let ge,Yt,B=0,bt=X=>Math.max(0,Math.min(1,X)),_t=add(jt,"div","","twDawn");_t.hidden=!0,_t.innerHTML="<i></i><b></b><em></em><small>\u963F \u91CC \u5C71\u3000 \u2022\u3000 FIRST LIGHT</small>";let Jt=Wt(jt,"TAIWAN \u2022 EXPLORE",at);Jt.className="jpTitle twExplore",Jt.hidden=!0,setInterval(()=>{if(dialog.open)for(let X of content.querySelectorAll(".skyLine"))+X.dataset.until<=ke()&&X.remove()},1e3),window.twTick=X=>{let G=ke(),ft=H(),yt=P(ft),ct=!!x&&he.right>51&&he.left<171&&he.bottom<-42,[Pt,It]=li(60,5,106.5);t.hidden=Pt<0||Pt>100||It<0||It>100||68/ce>155,t.hidden||(t.style.left=Pt+"%",t.style.top=It+"%"),Jt.hidden=!ct||Ie<59||Xe>-41||!!yt,_t.hidden=!(ct&&ft==="ali"&&qe.ali.room&&G-qe.ali.room.start>34700),pe.hidden=!ct;for(let mt of n)mt.hidden=!0;if(!x)return;if(i.visible=ct,!ct&&!yt){for(let mt of Object.values(a))mt.row.hidden=!0;return}A||Ee(),ct&&Xt(G),Ke||(O+=X),ge(O);let $t=qe.ali.room,W=$t?(G-$t.start)/48e3:G%48e3/48e3;vt.forEach((mt,pt)=>Ct(mt,Zt,W+(1.5-pt)*6.61/Zt.getLength()));let U=bt((W-.74)*4);_t.hidden||_t.style.setProperty("--rise",U.toFixed(2)),ue.position.y=4+U*7,et.opacity=.44+U*.56,et.color.setHex(U>.4?16766585:15041883),Rt.forEach((mt,pt)=>{mt.position.set(118+pt*1.45+Math.sin(O+pt),3+(O*1.2+pt*5.1)%13,107+pt%3),mt.rotation.z=.13*Math.sin(pt+O)});let F=qe.lion.room,$=F?(G-F.start)/18e3:0;function rt(mt){let pt=$*Oe-mt*.124;return[103+13*Math.sin(pt),132+4*Math.cos(pt)]}St.forEach((mt,pt)=>{let[Qt,Ue]=rt(pt);mt.visible=pt<(F?.seats.length===1?3:14),mt.position.set(Qt,5+Math.sin(O*6-pt*.65),Ue),mt.rotation.y=1.54-$*Oe+pt*.124}),ft==="lion"&&ut(O),Vt.forEach((mt,pt)=>{if(mt.visible=$>.81,mt.visible){let Qt=($-.81)*38;mt.position.set(103+Math.cos(pt*2)*Qt+(pt%3-1)*9,9+Math.sin(pt*2)*Qt,131+pt%3),mt.rotation.z=pt*2}}),lt.forEach((mt,pt)=>{mt.visible=!1}),ot.forEach(mt=>mt.visible=!1),He.position.y=.3;for(let[mt,pt]of Object.entries(a)){let{row:Qt,name:Ue,go:be,tools:Pe,exit:tn,x:Fn,z:ci}=pt,Pn=qe[mt],Di=Pn.room,Ni=Di?.seats.find(J=>J.uid===De()),Gn=!!Ni;for(let J of Di?.seats||[]){let gt=Vi(J.uid),dt=gt?.sharedSeat?.ride.g;if(!dt||gt.liveRoom!==mt)continue;let b=J.slot,N=(G-J.at)/1e3;if(dt.position.set(Fn+(b-(Pn.cap-1)/2)*2.45,.42,ci),mt==="ali"){let Y=vt[b>>1];dt.position.copy(Y.localToWorld(oe(b%2?1.12:-1.42,1.4,0)))}if(mt==="scoot"){let Y=lt[b];Y.visible=!0,Ct(Y,se,N/62+b*.009,(b%3-1)*.67),Y.children[0].material=Tn[[o,u,l,c,f,m][J.item]],Y.scale.setScalar(J.item===2?1.55:1),dt.position.copy(Y.position),dt.position.y+=Y.scale.x*1.19,dt.rotation.y=Y.rotation.y}if(mt==="lion"){let[Y,Z]=rt(b*1.45);dt.position.set(Y,.48,Z)}if(mt==="wish"){let Y=ot[b];Y.visible=!0,Y.children[0].material=Tn[v[J.item]],Y.position.set(dt.position.x+Math.sin(N),3.6+N*1.32,ci-N*.43)}if(mt==="sky101"){let Y=J.glide?bt((G-J.glide)/9200):0,Z=28*bt(N/3)*(1-Y);He.position.y=Math.max(He.position.y,Z),dt.position.set(Fn+(b-2.5)*1.47-36*Y+Math.sin(Y*Oe)*7,.63+Z,98+5*Y)}}let[T,D]=li(Fn,0,ci+2),z=jt.clientWidth<760||jt.clientHeight<425;if(Qt.hidden=!Gn&&(!ct||T<0||T>100||D<0||D>100||68/ce>(z?52:128)),Qt.hidden)continue;Qt.classList.toggle("jpActive",Gn),be.hidden=Gn,Pe.hidden=tn.hidden=!Gn,Qt.style.left=Gn?"50%":"clamp(80px,"+T+"%,calc(100% - 80px))",Qt.style.top=Gn?"auto":"clamp(8px,"+D+"%,calc(100% - 82px))",!Gn&&z&&mt==="ali"&&(Qt.style.top="clamp(10px,"+D+"%,calc(100% - 132px))"),Qt.style.bottom=Gn?z?"60px":"14px":"auto";let k=Pn.players.length+"/"+Pn.cap;if(Gn){let J=(G-Ni.at)/1e3;mt==="sky101"?(Pe.hidden=J<3||!!Ni.glide,k=Ni.glide?"Gliding":J<3?"Ascending":"Observation deck"):mt==="wish"?k="Wish released \u2022 24h":mt==="ali"?k=W>.74?"Sunrise":W>.48?"Tea terraces":"Forest line":mt==="lion"?k=Di.seats.length===1?"Lion dance":"Dragon dance":mt==="scoot"?k="Island tour \xB7 "+Math.max(0,Math.ceil((Ni.until-G)/1e3))+"s":k="Enjoy!"}let E=Pn.title+" \xB7 "+k;Ue.textContent!==E&&(Ue.textContent=E)}},window.twPose=X=>{let G=Ft.uid(X),ft=P(X.liveRoom)?X.liveRoom:"",yt=qe[ft]?.room?.seats.find($=>$.uid===G),ct=ke(),Pt=x?.effects[G],It=Pt?.end>ct&&!X.play&&!X.seat?Pt.id:"",$t=x?.gear[G],W=yt?(ct-yt.at)/1e3:O;X.twGear!==$t&&(X.twObj?.removeFromParent(),X.twGear=$t,X.twObj=null,$t!=null&&(X.twObj=Lt(X.root,0,0,0),Me(X.twObj,$t))),X.twObj?.pet&&(X.twObj.pet.position.y=.85+.19*Math.sin(O*4));let U=ft+It+(It?Pt.item:"")+(yt?.glide?"glide":"");if(U!==X.twKey&&(X.twKey==="tofu0"&&!X.play&&(X.arms[0].rotation.x=0),X.twKey==="cutlet0"&&!X.play&&(X.body.position.y=0),X.twHide&&!X.jpSuit&&(X.body.visible=!0),X.twHide=!1,X.twKey=U,X.tw?.removeFromParent(),X.tw=null,U)){let $=X.tw=Lt(X.root,0,0,0),rt=(...pt)=>j($,...pt),mt=(...pt)=>C($,...pt);if(It==="pearl"){X.twHide=!0,X.body.visible=!1;let pt=[4531768,13333807,11239638][Pt.item];rt(0,1.46,0,1.46,1.45,1.33,pt);for(let Qt of[-1,1])rt(Qt*.54,.25,.2,.47,.28,.48,pt),rt(Qt*1.37,1.44,0,.32,.45,.32,pt),rt(Qt*.45,1.77,1.26,.19,.26,.12,h),rt(Qt*.45,1.77,1.35,.12,.18,.08,c),rt(Qt*.81,1.37,1.09,.21,.12,.12,u);if(rt(0,1.27,1.32,.32,.12,.1,l),Pt.item||(mt(0,2.89,0,1.74,.23,1.91,h),mt(.27,3.24,0,.22,.98,.22,l).rotation.z=.32),Pt.item===1){rt(0,2.56,0,1.2,.44,1.09,m);for(let Qt=-1;Qt<=1;Qt++)rt(Qt*.66,2.47,1,.19,.54,.21,m)}if(Pt.item===2)for(let Qt of[-1,1])rt(Qt*.72,2.97,0,.41,.81,.39,pt).rotation.z=-Qt*.32}if(It==="tofu"||It==="pearl"){$.bits=[];for(let pt=0;pt<8;pt++)$.bits.push(rt(0,0,0,.18,.18,.18,It==="tofu"?10075752:[m,f,14522362][Pt.item]))}if(It==="cutlet"){$.plumes=[];for(let pt=0;pt<8;pt++)$.plumes.push(rt(0,0,0,.1,.33,.12,h))}if(It==="cutlet")for(let pt of[-1,1])for(let Qt=0;Qt<6;Qt++)rt(pt*(1+Qt*.33),1.85+Qt*.26,-.26,.36,1,.24,h).rotation.z=-pt*.66;if(ft==="pearl"&&(mt(.55,1.89,.91,1,.99,.83,[m,f,10516151][yt.item]),mt(.52,2.6,.83,.12,.59,.14,h)),ft==="tofu"&&mt(.24,1.87,.95,1.1,.91,.95,f),ft==="cutlet"&&(rt(.79,1.91,1.12,1.71,2.24,.58,f).rotation.z=.5),ft==="temple")for(let pt of[-1,1])rt(pt*.48,.4,1.26,.32,.18,.69,l).rotation.z=pt*.87;if(ft==="scoot"){if(Me($,6),yt.item===5)for(let pt of[-1,1])rt(pt*.73,3.66,0,.39,.38,.33,m);if(yt.item===4)for(let pt=-1;pt<2;pt++)mt(pt*.47,3.8,0,.25,.64,.27,f);yt.item===3&&mt(0,2.92,.91,1.99,.34,.34,o)}if(yt?.glide)for(let pt=-3;pt<=3;pt++)rt(pt*.88,6.1-.14*pt*pt,0,.81,.87,1.83,v[(pt+3)%4]),Math.abs(pt)===3&&(mt(pt*.55,3.52,0,.06,3.66,.08,h).rotation.z=-pt*.19)}let F=X.tw;if(F){if(It==="tofu"&&(X.arms[0].rotation.x=-.5+.25*Math.sin(W*6)),It==="pearl"&&(F.position.y=Math.abs(Math.sin(W*(Pt.item===0?6:3)))*.68,F.rotation.z=Math.sin(W*5)*(Pt.item===2?.37:.1)),F.bits&&F.bits.forEach(($,rt)=>{let mt=W+rt*Oe/8;if($.position.set(1.87*Math.sin(mt),It==="tofu"?(W*2+rt)%4:.55+Math.sin(mt*3)*.31,1.85*Math.cos(mt)),It==="pearl"&&Pt.item===1){let pt=(W+rt*.25)%2;$.position.z=-pt*1.7,$.position.y=.24,$.position.x=Math.sin(rt)*.78}$.scale.setScalar(It==="tofu"?.22+.14*Math.sin(mt):.17)}),It==="cutlet"){F.plumes.forEach((rt,mt)=>{rt.position.set((mt%2?1:-1)*(1.1+(mt+W)%2),2-(mt*.65+W*1.7)%3,.6),rt.rotation.z=mt+W});let $=1.89+Math.sin(W*3);F.position.y=$,X.body.position.y=$,F.rotation.z=.16*Math.sin(W*8)}ft==="temple"&&(F.position.y=Math.abs(Math.sin(W*4))*1.31,F.rotation.x=W*4,X.body.rotation.x=.39*Math.abs(Math.sin(W*3))),["cutlet","pearl","tofu"].includes(ft)&&(F.position.y=.43*Math.sin(W*7),X.arms[0].rotation.x=-1.32,ft==="tofu"&&(X.body.rotation.z=.24*Math.sin(W*13))),ft==="lion"&&(X.arms[0].rotation.x=X.arms[1].rotation.x=-2.46),ft==="scoot"&&(X.arms[0].rotation.x=X.arms[1].rotation.x=-1.3,X.body.rotation.y=F.rotation.y=lt[yt.slot].rotation.y+Math.PI/2)}}}{let nt=function(T,D,z,k,E,J,gt){let dt=Ht(T,D,z,k,le,gt);return dt.scale.set(E,J,E),dt},lt=function(T,D,z,k,E,J,gt){let dt=Ht(T,D,z,k,me,gt);return dt.scale.set(E,J,E),dt},ot=function(T,D,z,k,E,J,gt=!1){let dt=Ht(T,D,z,k,vt,J);return dt.scale.setScalar(E),gt&&(dt.rotation.x=o/2),dt},St=function(T,D,z=1){let k=[];for(let E of[-1,1])for(let J=0;J<z;J++){let gt=r(T,E*.46,.62,-.23);gt.rotation.z=E*(.58-J*.56),k.push(gt);for(let dt=0;dt<3;dt++)s(gt,E*(.58-dt*.1),.28-dt*.21,0,1.24-dt*.26,.23,.17,dt===0?f:D,.08)}return k},Rt=function(T,D){a(T,0,.48,0,.32,.61,.32,g),a(T,0,1,0,.94,.48,.94,D);for(let z=0;z<6;z++)a(T,.64*c(z*1.047),1.31,.64*h(z*1.047),.14,.08,.14,g)},Vt=function(T,D,z=2){s(T,0,.62,0,1.13,1.02,.94,D,.21);for(let k=0;k<z;k++){let E=(k-(z-1)/2)*.62/(z-1);s(T,E,.65,.48,.135,.22,.08,y),s(T,E,.707,.53,.056,.065,.03,g)}s(T,0,.42,.49,.18,.06,.045,m)},Zt=function(T,D){let z=A[D],k=[-1,1];if(Vt(T,z,D===6?3:2),[0,1,2,3,5,9,12].includes(D)&&(T.flap=St(T,D===2?p:z)),D<=2||D===12){s(T,0,.4,.61,.7,.32,.51,g,.1);for(let E=0;E<4;E++)lt(T,0,1.21-E*.2,-E*.33,.2,.32,D===2?_[E]:f)}if([0,1,2,4,5,8,9,13,14].includes(D))for(let E of k)nt(T,E*.35,D===13?1.53:1.19,0,.21,D===13?1.16:.61,D<3?f:z).rotation.z=-E*.24;if(D===4&&nt(T,0,1.42,.26,.15,.85,f),(D===8||D===14)&&(lt(T,.66,.42,-.33,.27,.72,z).rotation.z=-.7),[3,9,12].includes(D)&&lt(T,0,.47,.58,.2,.17,f),D===10&&(nt(T,0,1.52,0,.66,1.22,y),s(T,0,1.1,0,1.54,.11,1.45,v)),D===11&&Rt(r(T,0,.17,0),x),D===15&&(ot(T,0,.6,0,.94,f),lt(T,0,1.4,0,.2,.48,g)),D===7||D===6)for(let E=-1;E<=1;E++)a(T,E*.36,.1,0,.21,.27,.34,z);if(D===9)for(let E of k)ot(T,E*.31,.67,.54,.24,f);for(let E of k)s(T,E*.33,.08,.19,.24,.21,.32,D===13?u:f)},se=function(T,D){Zt(T,D%3);let z=[x,p,u,f,m,16755762][D];s(T,0,.17,-1.25,1.32,1.08,2.14,z,.29);for(let E=0;E<7;E++)lt(T,0,.1+E*.09,-2-E*.36,.52-E*.06,.65-E*.06,D===2?_[E]:z);let k=r(T,0,.1,-1.4);k.scale.set(2.35,2.3,2),T.flap=St(k,z,D===3?2:1),T.flap.forEach((E,J)=>E.userData.side=J<T.flap.length/2?-1:1);for(let E=0;E<5;E++)s(T,0,.34,-.34-E*.36,1.24,.91,.68,z,.19);for(let E of[-1,1])nt(T,E*.49,1.4,0,.17,.72+D*.1,D===4?u:f);for(let E=0;E<5;E++)lt(T,c(E)*.22,.35,.97+E*.29,.2,.27,D===2?_[E]:z)},ue=function(T,D,z,k){let E=[];for(let dt=0;dt<D;dt++)E.push((Math.random()-.5)*z,Math.random()*k,(Math.random()-.5)*z);let J=new un;J.setAttribute("position",new Re(E,3));let gt=new Lo(J,new Wr({color:16768918,size:.19,transparent:!0,opacity:.85}));return T.add(gt),gt},et=function(T,D,z,k,E){s(T,D,k/2,z,4.1,k,4.1,E,.32);for(let J=3;J<k;J+=3)for(let gt of[-1,1])s(T,D+gt*.78,J,z+2.08,.56,1.5,.13,J%2?f:p,.06);s(T,D,k,z,4.65,.61,4.65,f),nt(T,D,k+3.3,z,3.7,7.1,m),nt(T,D,k+5,z,2.25,4.97,v),lt(T,D,k+7.8,z,.49,1.37,f)},He=function(){let T=document.createElement("canvas");T.width=2048,T.height=1024;let D=T.getContext("2d");D.scale(2048/272,1024/66),D.translate(340,-79);let z=(b,N,Y,Z)=>{let K=D.createRadialGradient(b,N,0,b,N,Y);K.addColorStop(0,Z),K.addColorStop(1,"transparent"),D.fillStyle=K,D.fillRect(b-Y,N-Y,Y*2,Y*2)},k=319,E=()=>(k=k*16807%2147483647)/2147483647;D.fillStyle="#171537",D.fillRect(-340,79,272,66);for(let b=0;b<83;b++)z(-340+E()*272,79+E()*66,6+E()*27,["#64388f88","#219ba666","#385fc590"][b%3]);for(let b=0;b<2100;b++){D.fillStyle=b%5?"#d8cdff88":"#ffed98";let N=-340+E()*272,Y=79+E()*66;D.fillRect(N,Y,.18,.18),b%17===0&&(D.fillRect(N-.35,Y,.9,.12),D.fillRect(N,Y-.35,.12,.9))}function J(b,N,Y,Z){D.save(),D.beginPath(),D.rect(b,N,Y,Z),D.clip(),D.fillStyle="#282052",D.fillRect(b,N,Y,Z);for(let K=0;K<Z;K+=1.25)for(let q=-(K%2.5);q<Y;q+=2.5)D.fillStyle=["#4c4476","#514577","#463e6a","#554978"][Math.floor(E()*4)],D.fillRect(b+q,N+K,2.42,1.17);D.strokeStyle="#c59962",D.lineWidth=.38,D.strokeRect(b,N,Y,Z),D.restore()}for(let b of[-306,-269,-232,-194,-156,-117,-78])J(b-2,79,4,66);for(let b of[117,143])J(-340,b-3,272,6);for(let[b,[,,N,Y]]of Object.values(e).entries()){z(N,Y-7,18,["#935eff","#db478d","#327bd6","#08a593"][b%4]),D.strokeStyle="#edcd7c",D.lineWidth=.13;for(let Z of[11,12,12.5])D.beginPath(),D.arc(N,Y-7,Z,0,l),D.stroke();for(let Z=0;Z<24;Z++)D.save(),D.translate(N,Y-7),D.rotate(Z*l/24),D.fillStyle="#fddf91",D.font=".9px serif",D.fillText(Z%3?"\u2727":"\u25C6",-.36,12),D.restore()}let gt=new Xr(T);gt.colorSpace=Nn;let dt=new Be(new Ls(272,66),new Bn({map:gt}));dt.rotation.x=-o/2,dt.position.set(-204,.12,112),i.add(dt)},pe=function(){He();let T=r(i,0,0,0);for(let E=0;E<62;E++){let J=-336+E*41%261,gt=[84,113,142][E%3];for(let dt=0;dt<3;dt++)lt(T,J+dt*.67,.75,gt+.27*dt,.34,1.22-dt*.23,dt%2?p:v).rotation.z=.41-dt*.38}for(let E of[-274,-251,-233,-213,-194,-172,-155,-132,-111,-86,-72])for(let J of[114,143])s(T,E,1.42,J,.24,2.8,.24,m),s(T,E,.3,J,.87,.5,.87,f),s(T,E,3,J,.77,1.06,.77,f),nt(T,E,3.91,J,.78,.89,v);for(let[E,[,,J,gt]]of Object.entries(e)){let dt=r(T,J,0,gt-7);if(j(E)){for(let b of[-1,1])for(let N=0;N<3;N++)s(dt,b*(2+N*1.56),3.2,4.77,.21,4,.22,f),lt(dt,b*(2.78+N*1.49),3.5,4.91,.46,.82,_[(+E[1]+N)%7]);for(let b=0;b<3;b++)s(dt,0,.71-b*.22,5.3+b*.76,8+b,.4,.8,b===1?f:v)}if(E==="we"){for(let b of[-1,1])et(dt,b*8,-3,5,4281246),xn(dt,oe(b*8,7,-3),oe(0,12,-3),.31,f);ot(dt,0,7,-3,6.7,p),lt(dt,0,12,-3,1,2,u)}if(E==="wp"){a(dt,0,7,-.45,8,8,.35,1051688);for(let b=0;b<16;b++){let N=8.92;lt(dt,c(b*o/8)*N,7+h(b*o/8)*N,0,.62,.94,b%2?p:f)}}}lo(T);let D=r(i,-165,21,106);Zt(D,10),X(D,3),D.scale.setScalar(3);let z=ue(r(i,-147,10,100),150,36,21),k=ot(i,-147,1,98,16,f,!0);O.push((E,J)=>{D.visible=z.visible=k.visible=J,J&&(D.position.x=-167+c(E*.36)*74,D.position.y=22+c(E)*4,z.rotation.y=E,k.scale.setScalar(10+6*c(E*2)))})},ge=function(T,D,z,k){let E=r(T,D,z,k);for(let J=0;J<17;J++){let gt=J*l/17;lt(E,c(gt)*4,h(gt)*4,.2*c(3*gt),.19,.47,_[J%7]).rotation.z=-gt}return E},ie=function(){let T=s(i,-204,.154,112,271,.02,65,y,0);T.material=new Bn({transparent:!0,opacity:0,color:590617,depthWrite:!1});let D=r(i,-146,16,99);for(let J=0;J<4;J++)xn(D,oe(J%2,8-J*3,0),oe((J+1)%2,5-J*3,0),.4,p);let z=[-210,-154,-96].map((J,gt)=>ge(i,J,14+gt*3,118)),k=r(i,-165,0,103);X(k,1);let E=r(i,-63,1,118.5);for(let J=0;J<8;J++){let gt=a(E,c(J)*6,2,h(J)*2,1.75,.52,1.16,p);gt.material=Tn.fogW??=new Bn({color:10786559,transparent:!0,opacity:.18,depthWrite:!1})}O.push((J,gt)=>{k.position.set(-160+c(J*.28)*28,8+c(J),110),E.position.y=.3*c(J),T.material.opacity=gt?.34:0,D.visible=gt&&!Ke&&c(J*1.7)>.92,z.forEach((dt,b)=>{dt.visible=gt,dt.scale.setScalar(.24+(J+b*.6)%2),dt.rotation.z=J*.42})});for(let[J,gt]of Object.entries(M)){if(j(J)){let dt=+J[1];if(gn(gt,0,5.88,6.6,14.8,1.68,[["SKY MOTORS","MOON ATELIER","STAR WANDS","FAMILIARS"][dt]],"#251538","#ffdf92"),dt===1)for(let b of[-1,1])et(gt,b*7,-2,5,m);if(dt===2)for(let b=0;b<7;b++){let N=r(gt,0,6,-1);N.rotation.z=(b-3)*.31,s(N,0,4,0,.33,8,.33,f),lt(N,0,8.2,0,.62,1.5,_[b])}if(dt===3)for(let b of[-1,1])nt(gt,6*b,8,0,2,4,u)}if(J==="wk"){let dt=s(gt,3,7,-.7,1,1,6,v);O.push(b=>dt.rotation.y=.45*c(b*3))}if(J==="wb")for(let dt=0;dt<8;dt++){let b=c(dt*o/4)*10,N=h(dt*o/4)*10;s(gt,b,1.35,N,.56,3,.56,m),lt(gt,b,3.7,N,.68,1.21,dt%2?u:p)}}},B=function(T,D){if(T==="wt"){let z=r(D,0,8,0);for(let k=0;k<24;k++){let E=r(z,0,0,0);E.rotation.z=l*k/24,s(E,0,4,.2,1,7.7,.55,_[k%6]),lt(E,0,7.52,.61,.4,.68,g)}ot(D,0,8,0,8.33,f),a(D,0,8,1,2,2,.61,m),lt(D,0,8,1.67,1,1.65,f),nt(D,0,16,1,1,2.7,x).rotation.z=o;for(let k of[-1,1])s(D,k*5,3,0,.97,8,1,f).rotation.z=-k*.45;O.push(k=>{let E=V.spin,J=E?C((ke()-E.at)/3e3):0;z.rotation.z=E?(l*6-l*E.i/24)*(1-(1-J)**3):k*.27})}if(T==="wg"||T==="wcl"){let z=T==="wcl";for(let k=-1;k<=1;k++){let E=r(D,k*6,0,0),J=z?p:_[2*k+3];for(let gt of[1,10])s(E,0,gt,0,5.45,1.5,5.45,m),ot(E,0,gt+.34,0,2.98,f,!0);for(let gt of[-1,1])s(E,2.5*gt,5.4,0,.39,9,.46,J);if(s(E,0,5.42,-1.5,4.89,8,1,2629703),z){let gt=r(E,0,3,0);Zt(gt,5),gt.scale.setScalar(2.54),O.push(dt=>{gt.position.y=3.9+c(dt*2+k),gt.rotation.y=dt})}else{let gt=r(E,0,2,0);for(let dt=0;dt<10;dt++){let b=r(gt,0,dt*.76,0);b.rotation.y=dt*.54,s(b,0,0,0,2.84,.14,.12,g);for(let N of[-1,1])a(b,N*1.42,0,0,.34,.34,.34,N<0?u:d)}O.push(dt=>gt.rotation.y=dt*1.7+k)}}gn(D,0,11.9,2.5,18,2.16,[z?"MINI \u2022 ME":"GENE LAB"],"#351a48","#ffd572")}if(T==="ww"||T==="wmc"){for(let k of[-1,1])s(D,k*7,3,0,.7,6,.7,ee),lt(D,k*7,6.8,0,.84,1.6,p);for(let k=0;k<8;k++)s(D,0,.37+k*.1,6-k,15,.4,.94,k%2?10056281:ee);gn(D,0,5.8,0,14,2,[T==="ww"?"STAR WHALE":"SKY EXPRESS"],"#202445","#ffe7a0");let z=Ee[T]=r(Se,0,0,0);if(T==="ww"){a(z,0,0,0,14,5.85,7,5656760),a(z,-1,-1.86,1,12.6,4.58,6.45,9561589),a(z,-4,.78,0,10,5.13,7.12,5260477);for(let E of[-1,1])a(z,-9,.17,5.86*E,1.04,1.17,.61,wt),a(z,-9.32,.58,6.32*E,.36,.4,.22,g),a(z,-1,-2,6.74*E,4.7,1.16,2.2,8484078).rotation.z=-.46;let k=z.tail=r(z,10,0,0);a(k,4,1,0,6.1,2.8,3.1,4802986);for(let E of[-1,1])a(k,10,2.89,3*E,3,.98,4.95,7433181).rotation.y=-E*.53;for(let E=0;E<26;E++)lt(z,-9+E*.71,1.5+c(E*.64),5.91-E*.015,.12,.34,E%3?p:f);a(z,0,5.33,0,8,.89,4.6,d);for(let E of[-1,1])s(z,E*6,7,-2,.4,2.7,.4,ee),a(z,E*6,8.47,-2,1.88,1.76,1.72,u);for(let E=0;E<5;E++)ot(z,-9,6.1,0,2.85-E*.31,_[E]);z.spray=ue(r(z,-9,5,0),42,5,6)}else{s(z,0,0,0,13,.29,9,11347270);for(let k=0;k<3;k++)s(z,0,.18+k*.06,0,12-k,.11,8-k,[f,m,9778774][k]);for(let k of[-1,1])for(let E=-4;E<=4;E++)s(z,k*6.75,.16,E,.97,.25,.27,f);for(let k=-2;k<=2;k++)s(z,k*2,.37,0,1.34,.11,1.34,f).rotation.y=o/4;ue(z,52,13,2)}}},I=function(T,D){let z=Ee[T];if(!z)return;let k=qe[T].room,E=T==="ww",J=(k?Math.max(0,D-k.start)/1e3/e[T][4]:D/58e3)%1;if(z.visible=!!k||i.visible,!!z.visible)if(E)z.position.set(-210+88*c(l*J),10+6*c(o*J)+1.5*h(l*J*4),98+19*c(l*J*2)),z.tail.rotation.z=.21*c(4*l*J),z.spray.rotation.y=l*J*7;else{let gt=k?Yt.getPointAt(J):oe(-213,0,130);z.position.set(gt.x,k?12+5*c(o*J)+1.3*c(l*J*5):3+.43*c(H),gt.z),z.rotation.z=k?.13*c(l*J*8):0}},ut=function(T,D,z,k,E){let J=Ee[D];if(!J)return;let gt=z.slot,dt=D==="ww",b=oe((gt%4-1.5)*2.45,dt?6.2:.49,(Math.floor(gt/4)-1)*2);k.copy(J.localToWorld(b)),T.body.rotation.z=J.rotation.z;for(let N of T.legs)N.rotation.x=-1.25},bt=function(){let T=r(i,-174,0,115);for(let D=-2;D<=2;D++)s(T,D*2,.36,0,1.94,.65,3.5,ee);s(T,0,1.8,0,4,3,3.5,12546896),nt(T,0,4.2,0,3.87,3.64,v),s(T,0,1.46,1.8,1.68,2.57,.13,m),lt(T,0,3,1.95,.4,.62,f),gn(T,0,4,2.4,5,1.1,["PET HOUSE"],"#211531","#ffecd5")},_t=function(T,D){let z=(...Z)=>s(T,...Z),k=(...Z)=>a(T,...Z),J=[7964578,11228971,15440199,2696249,u,4274508,g,10051901,16759621,d,g,12747871,p,13529907,f,x,9071562,13600839,m,u,g,f,4470860,g,m,p,g,v][D],gt=T.feet=[],dt=T.tails=[],b=[-1,1];function N(Z,K,q,ht){for(let At of b)s(T,Z+At*ht,K,q,.18,.24,.11,y,.04),s(T,Z+At*ht+.03,K+.06,q+.06,.065,.065,.025,g)}function Y(Z,K,q,ht=2){for(let At of b)for(let Mt=0;Mt<ht;Mt++){let Et=r(T,Z*At,q,(Mt*2-ht+1)*K);gt.push(Et),s(Et,0,-q*.43,0,.32,q,.37,D===14?u:J),s(Et,0,-q+.14,.1,.4,.27,.57,D===14?x:y)}}if(D<10||D>=20){let Z=D===1,K=D===8,q=D===27,ht=Z?2.15:1.13;if(k(0,1.29,0,1.14,.91,ht,J),Y(.64,ht*.6,.85),K){z(0,2.8,.2,.72,3.6,.85,J);for(let Mt=0;Mt<4;Mt++)z(.17*c(Mt*3),1.55+Mt*.72,.64,.37,.39,.04,ee)}let At=K?4.72:D===6?3.2:2.12;D===6&&z(0,2.17,.53,.62,2,.67,g);for(let Mt of D===22?[-1,0,1]:[0]){let Et=Mt*1.27,Gt=ht*.83,Dt=At-.33*Math.abs(Mt);z(Et,Dt,Gt,1.56,1.35,1.34,J,.32),N(Et,Dt+.09,Gt+.67,.37),z(Et,Dt-.26,Gt+.84,D===9?1.21:.86,.46,.55,[6,21,26].includes(D)?f:[3,22].includes(D)?7889015:g,.15),[6,21,26].includes(D)||z(Et,Dt-.1,Gt+1.12,.31,.19,.13,y);for(let te of b)[1,7].includes(D)?k(Et+.76*te,Dt-.16,Gt,.3,.69,.32,ee):D===4?(k(Et+.4*te,Dt+1.34,Gt,.27,1.13,.24,u).rotation.z=-te*.2,k(Et+.4*te,Dt+1.34,Gt+.19,.15,.82,.1,g).rotation.z=-te*.2):[6,21,26].includes(D)||(nt(T,Et+te*.51,Dt+.76,Gt,.34,.86,D===8?ee:J).rotation.z=-te*.28),D===3&&(z(Et+te*.4,Dt+.13,Gt+.78,.72,.49,.16,wt),z(Et+te*.4,Dt+.27,Gt+.88,.36,.05,.04,p)),D===5&&(z(te*.77,1.27,1,.39,1.5,.46,y),z(te*.42,1.34,1.03,.28,.83,.18,g).rotation.z=-te*.35)}if(D===5&&z(0,1.38,1.2,.27,.69,.1,x),D===2&&k(0,.99,1.02,.67,.6,.4,g),D===23&&nt(T,0,3.33,1.19,.23,1.36,f),D===26&&ot(T,0,3.33,1,.88,f,!0),[21,24,25,26,27].includes(D)){let Mt=r(T,0,.42,0);Mt.scale.setScalar(1.91),T.flap=St(Mt,D===21?x:D===26?f:J,D===26?3:1)}if(D===25||D===9)for(let Mt=0;Mt<6;Mt++)lt(T,0,2-Mt*.14,-Mt*.43,.3,.62-Mt*.045,D===25?g:d);if(q&&ot(T,0,1.86,0,2.45,p,!0),[0,1,2,3,4,20,21,24].includes(D))for(let Mt=0;Mt<(D===20?9:1);Mt++){let Et=r(T,0,1,-ht*.73);dt.push(Et),Et.rotation.z=D===20?(Mt-4)*.38:.43;let Gt=D===20?2.77:1.36;a(Et,0,Gt*.5,0,.33,Gt*.57,.44,D===20?u:J),lt(Et,0,Gt,0,.33,.57,g)}D===7&&k(0,2.98,1,.34,.3,.31,16748544);return}if(Y(.65,0,.81,1),D===10&&(z(0,2,-.61,2,2.7,.64,g),k(0,1.1,.43,1.14,.73,1.29,g),k(0,1.72,.57,.85,.14,.96,p),z(0,3.41,-.62,2.17,.15,.72,p),N(0,2.66,-.26,.43)),D===11){z(0,1.81,0,2,2.54,1.64,J,.2),z(0,3.12,0,2.24,.25,1.92,g),z(.24,3.67,0,.28,1.34,.3,u).rotation.z=-.3;for(let Z=0;Z<9;Z++)k((Z%5-2)*.37,.91+Math.floor(Z/5)*.37,.83,.17,.17,.17,y);N(0,2.33,.86,.46)}if(D===12&&(z(0,2.45,0,2.21,3.66,1.8,J,.19),z(0,2.87,0,2.22,.12,1.86,y),z(.8,1.97,.92,.14,1.13,.17,g),N(0,3.62,.92,.42)),D===13||D===17){k(0,1.76,0,1.34,1.28,1,J);for(let K of b)D===13&&(k(K*1.2,1.17,.67,.51,.88,.61,ee),z(K*1.3,1.96,.7,.31,.83,.31,g));N(0,2,1,.43);let Z=r(T,0,.56,-.45);Z.scale.setScalar(2),T.flap=St(Z,g)}if(D===14){for(let Z=-4;Z<=4;Z++)k(Z*.39,1.3+.12*Z*Z,0,.55,.62,.55,Math.abs(Z)===4?ee:f);N(0,1.42,.56,.42)}if(D===15){z(0,1.25,0,3,1.26,1.9,g,.32),z(0,2,0,3.56,.56,2.14,16742749,.22);for(let Z=-2;Z<=2;Z++)z(.65*Z,2.3,0,.18,.05,2,g).rotation.y=.36;N(0,1.29,.97,.52)}if(D===16&&(z(0,1,0,3.6,.53,2.24,ee),z(0,1.36,0,3.48,.48,2.17,g),z(.63,1.7,0,2.23,.4,2.29,v),k(-1,1.76,0,.6,.26,.9,u),N(.63,1.69,1.16,.45)),D===18){z(0,1.31,0,2.1,.5,1.8,p),z(0,2.37,-.7,2.1,2.42,.41,p);for(let Z of b)z(1.08*Z,1.64,0,.28,.71,1.78,y);N(0,2.73,-.48,.38)}if(D===19){z(0,2,0,2.44,2.6,1.12,u,.27);for(let Z of b)z(.82*Z,2,.57,.21,2.52,.12,f),z(.48*Z,3.8,0,.13,1.4,.18,g);z(0,4.5,0,1.21,.23,.36,y),N(0,2.29,.62,.42)}},Jt=function(T,D){let gt=[-1,1],dt=[],b=(...q)=>s(T,...q),N=(...q)=>a(T,...q);function Y(q,ht,At=.4){for(let Mt of gt)N(Mt*At,q,ht,.24,.29,.14,g),N(Mt*At,q,ht+.11,.12,.17,.07,y),N(Mt*At-.04,q+.07,ht+.17,.04,.05,.03,g)}function Z(q,ht,At){for(let Mt of gt){let Et=r(T,ht*Mt,q,0);dt.push(Et),At(Et,Mt)}}let K=()=>{};if(D<=10){let q=D===10,ht=D===9,At=q?p:ht?6313886:9462082,Mt=q?1.98:2.8;Z(.64,.37,(Et,Gt)=>{s(Et,0,-.19,0,.51,.59,.62,q?16763030:m),s(Et,0,-.49,.12,.63,.29,.93,q?u:ee)}),b(0,q?.92:1.42,0,1.54,q?.84:1.64,1.18,At,.18),N(0,Mt,0,q?1.4:1.12,q?1.21:1.08,1.01,16763030),Y(Mt,1);for(let Et of gt)N(Et*.72,Mt-.28,.77,.22,.13,.13,16749693);if(q)N(0,.66,.23,.91,.46,.73,g),ot(T,0,Mt+1.34,0,.24,f),N(0,Mt-.48,1.04,.43,.32,.15,u),ot(T,0,Mt-.62,1.24,.22,p),Z(.98,1,(Et,Gt)=>{a(Et,0,0,.6,.31,.33,.49,16763030),Gt>0&&(s(Et,.38,.3,.6,.14,1,.14,f),a(Et,.38,.93,.6,.43,.43,.43,x))});else{for(let Et of gt)b(.94*Et,1.42,0,.42,1.14,.67,At);if(ht){for(let Et=-3;Et<=3;Et++)N(.31*Et,Mt+.93-.06*Et*Et,0,.44,.55,.79,g);for(let Et of gt)ot(T,Et*.42,Mt,1.18,.4,y),N(Et*.27,Mt-.43,1,.36,.14,.2,g);b(0,Mt,1.2,.23,.07,.1,y),b(1.32,1,.53,.17,2,.17,ee),N(1.25,2,.53,.35,.19,.19,f)}else b(0,Mt+.73,0,2.77,.21,2.35,ee),b(0,Mt+1,0,1.89,.64,1.59,3784569,.16),b(.36,1.34,.62,.49,.58,.1,16745021).rotation.z=.22,b(-1.34,2,-.45,.17,4.26,.17,ee).rotation.z=.14,N(-1.85,3.51,-.5,.81,.85,.75,x),N(.83,1.24,1.04,.78,.38,.62,9546440),N(.83,1.52,1.04,.65,.07,.55,y),lt(T,.83,1.69,1.05,.2,.27,f)}K=Et=>dt.forEach((Gt,Dt)=>Gt.rotation.x=.44*c(Et*(ht?3:7)+Dt*o))}else if(D===11){for(let q=0;q<14;q++){let ht=.69-q*.035;dt.push(N(0,ht,-q*.38,ht,ht,ht,q%3?3784569:f))}N(0,1.65,0,.67,1.48,.64,3784569),N(0,2.2,-.31,1.25,1.33,.43,d),N(0,2.93,.42,1.07,.81,.87,3784569),Y(3,1.2);for(let q of gt)b(q*.14,2.51,1.65,.09,.09,1,u).rotation.y=q*.23;K=q=>dt.forEach((ht,At)=>ht.position.x=.85*c(q*4-At*.63)*At/13)}else if(D===12){N(0,2,0,1.51,1.61,1.35,v),Y(2.26,1.28,.54),ot(T,0,1.63,1.35,.3,u);for(let q=0;q<8;q++){let ht=r(T,0,.9,0);ht.rotation.y=q*o/4;let At=r(ht,.83,0,0);dt.push(At),a(At,.66,0,0,1,.44,.4,u),a(At,1.53,.25,0,.38,.54,.34,v)}K=q=>dt.forEach((ht,At)=>ht.rotation.z=.43*c(q*5+At))}else if(D===13)N(0,1.15,0,1.68,.88,1,x),Y(2.04,.48,.64),Z(1.55,1.86,(q,ht)=>{a(q,0,0,0,.63,.68,.53,16745021);for(let At of gt)nt(q,At*.34,.68,0,.34,1,x).rotation.z=-At*.32;for(let At=0;At<3;At++)s(T,ht*(1.12+At*.41),.53,.68-At*.6,.23,1.37,.28,x).rotation.z=.62*ht}),K=q=>dt.forEach((ht,At)=>ht.rotation.z=.55*c(q*6+At*o));else if(D===14){N(0,.51,0,1,.51,1.95,d),N(0,1.75,-.43,1.47,1.48,1.32,16745021);for(let q of gt){for(let ht=0;ht<15;ht++)N(q*1.39,1.78+ht*.057*c(ht*.58),-.43+ht*.057*h(ht*.58),.15,.16,.16,f);b(q*.44,1.68,1.45,.12,1.55,.15,3784569)}N(0,1.13,1.42,.88,.76,.61,d),Y(2.51,1.53,.44),K=q=>T.scale.z=1+.13*c(q*4)}else if(D===15){b(0,1.56,0,1.98,1.84,1.2,9546440,.16),b(0,3,0,2.35,1.43,1.6,y,.18),b(0,3,.83,1.97,.41,.12,p),b(0,3.99,0,.14,.65,.14,g),N(0,4.4,0,.29,.29,.29,x),Z(2.04,1.52,q=>{s(q,0,-.44,0,.74,1.4,.9,m),s(q,0,-1.17,0,.99,.71,1.12,16745021)});for(let q of gt)b(q*.59,.39,0,.96,.76,1.53,y);K=q=>dt.forEach((ht,At)=>ht.rotation.x=-1.1+c(q*4+At*o))}else if(D===16){b(0,.52,0,1.86,1,1.53,16745021,.15),N(0,2.3,0,.91,2,.85,3784569),Y(2.85,.78),Z(1.71,.54,(q,ht)=>{s(q,.54*ht,0,0,1.3,.51,.54,3784569),a(q,ht*1.13,.56,0,.36,.98,.39,3784569)});for(let q=0;q<6;q++)N(.35*c(q*o/3),4.2+.35*h(q*o/3),0,.27,.26,.25,u);K=q=>dt.forEach((ht,At)=>ht.rotation.z=.47*c(q*5+At))}else{N(0,2.3,0,1.23,1.38,1.22,d),Y(2.64,1.13,.51),N(0,1.63,0,2.46,.61,2.46,9546440);let q=r(T,0,1.62,0);for(let ht=0;ht<12;ht++)a(q,2.36*c(ht*o/6),0,2.36*h(ht*o/6),.22,.22,.22,_[ht%6]);nt(T,0,.69,0,.87,1.56,p),K=ht=>q.rotation.y=ht*3}T.animate=q=>{T.position.y=(D===17?.43:.13)*Math.abs(c(q*3)),T.rotation.z=.055*c(q*4),K(q)}},kt=function(T,D,z){if(z>=8)return Jt(T,z);let k=D.body.clone();if(k.visible=!0,k.position.set(0,0,0),k.rotation.set(0,0,0),k.scale.setScalar(1.55),T.add(k),(z===0||z===5)&&(k.children.slice().forEach((E,J)=>{J<6?E.visible=z!==5:(E.scale.multiplyScalar(2.46),E.position.y=(E.position.y-1.55)*2.46+(z===5?1.32:2.62))}),z===5&&(k.visible=!1),z===5)){let E=r(T,0,0,0);Vt(E,g),E.scale.setScalar(3.4),s(E,0,1.17,0,1.22,.33,1,ee)}if(z===1){k.position.y=2;for(let E of[-1,1])s(T,E*.32,1.3,0,.43,2.6,.5,m)}if(z===2)for(let E of[2,3])k.children[E].scale.y=3.6,k.children[E].rotation.x=-.4;if(z===3&&(k.scale.z=.12,k.scale.x=3),z===4)for(let E of[-1,1])a(T,1.27*E,1.6,0,.81,.82,.68,x);if(z===6)for(let E=0;E<8;E++){let J=r(T,0,1.2,0);J.rotation.y=l*E/8,s(J,1,0,0,2,.22,.24,v),s(J,2,-.55,0,.24,1.55,.24,y).rotation.z=.34}if(z===7){k.position.y=2;for(let E=0;E<7;E++)ot(T,0,.26+E*.3,0,.79,_[E],!0)}},Xt=function(T,D){let z=Math.floor(D/2),k=[f,p,x,10353407,v,g,u,d,g,y,p,x,f,v,u,f,p,d,u,v,x,f,p,d][D];if(z===0||D===18){let E=r(T,0,.18,-.56);E.scale.setScalar(2.3),St(E,k,3)}if(z===1||z===8){ot(T,0,3.23,0,1.04,k,!0);for(let E of[-1,1])for(let J=0;J<4;J++)lt(T,E*(.39+J*.24),3.6+(z===8?J*.51:0),0,.22,.56+J*.14,k).rotation.z=E*(z===8?-.56:.12)}if(z===2||z===6||D===19){for(let E=0;E<(D===12?6:2);E++)ot(T,0,2.36+E*.085,-.82,2.25+E*.16,D===12?_[E]:k,z===2).rotation.z=E*.22;for(let E=0;E<7;E++)a(T,2.42*c(E*.9),2.42+2.42*h(E*.9),-.8,.22,.22,.22,D===5?g:_[E])}if(z===3){s(T,0,1.6,-.9,3.1,3,.22,k);for(let E=-3;E<=3;E++)s(T,E*.42,1.6,-.75,.32,2.84,.13,D===6?_[E+3]:g)}if(z===4)for(let E of[-1,1])nt(T,1*E,3.94,0,.6,D===8?2.8:1.46,k).rotation.z=-E*.37,lt(T,E,3.89,.23,.27,.84,u);if(z===5||D===20)for(let E=-4;E<=4;E++){let J=r(T,0,.67,-.89);J.rotation.z=.41*E,a(J,0,2.1,0,.4,2.12,.36,k),lt(J,0,4,0,.34,.54,D===10?d:f)}if(z===7||D===21)for(let E=0;E<7;E++){let J=r(T,2.6*c(E*.9),2.7+1.62*h(E*.9),.5*c(E));D===14?(a(J,-.17,0,0,.26,.28,.22,k),a(J,.17,0,0,.26,.28,.22,k),lt(J,0,-.2,0,.4,.36,k)):D===21?(s(J,0,0,0,.6,.8,.6,x),s(J,0,-.52,0,.12,.47,.12,k)):lt(J,0,0,0,.38,.65,k)}if(D===16)for(let E of[-1,1])for(let J=0;J<3;J++)s(T,E*(1.94+J*.24),1+J,.1,.44,1.53,.32,k).rotation.z=J%2?.55:-.55;if(z===11)for(let E=0;E<10;E++)lt(T,c(E*.54),1+.47*c(E),-1-E*.48,.63-E*.043,1-E*.063,D===22?_[E%7]:k)},Me=function(){P=!0,s(i,-204,-.7,112,272,1.3,66,2367559);for(let k=0;k<15;k++){let E=-55-k,J=xi(E,118.5);s(i,E,J-.44,118.5,.93,.75,6.2,k%2?6838178:8549306);for(let gt of[-1,1])s(i,E,J,118.5+gt*3,.98,.25,.3,f),k%3===1&&lt(i,E,J+.88,118.5+gt*3,.54,1.24,k%2?p:u)}let T=ot(i,-69,3,118.5,6.2,f);T.rotation.y=.9;for(let k of[-1,1]){let E=r(i,-71,.32,118.5+k*5.4);E.scale.setScalar(2.8),Zt(E,9)}ue(r(i,-64,1,118.5),70,12,8);let D=a(i,-259,14,94,7,7,3,f);a(i,-256,15,96,5.9,5.9,3,y);let z=ue(r(i,-176,.7,135),660,180,17);O.push((k,E)=>{D.scale.setScalar(E?9:7),z.position.y=c(k),z.material.size=E?.48:.18});for(let k=0;k<46;k++){let E=-336+k*47%261,J=[83,112,142][k%3],gt=r(i,E,.1,J);gt.scale.setScalar(1+k%4*.42),k%3?(s(gt,0,1,0,.45,2,.45,m),nt(gt,0,2,0,1.56,3,1402213),nt(gt,0,3.3,0,1.13,2.6,2525572),lt(gt,0,4.65,0,.23,.47,p)):(lt(gt,0,1,0,.69,1.84,_[k%7]),ot(gt,0,1,0,1.2,f,!0))}for(let k=0;k<8;k++){let E=r(i,-91-k*24,6,87);nt(E,0,0,0,4,5,5391999).rotation.x=o,a(E,0,2.5,0,4.1,.7,4,d),lt(E,0,4.7,0,1.4,3,_[k%7]),O.push(J=>E.position.y=6+c(J+k))}for(let[k,[E,J,gt,dt]]of Object.entries(e)){let b=M[k]=r(i,gt,0,dt-7);if(B(k,b),ot(b,0,.19,0,10.1,f,!0),a(b,0,0,0,10,.32,10,4733040),k==="wk"){let N=r(b,0,2,-2);Zt(N,10),N.scale.setScalar(6),nt(b,0,4,-2,6,9,v),a(b,0,3,4,5,3,4,y),a(b,0,5,4,4.4,.85,3.5,d),ot(b,0,5,4,4.6,f,!0);let Y=s(b,2,7,4,.46,7,.46,f);O.push(Z=>{Y.position.x=2*c(Z*3),Y.rotation.z=.52*c(Z*3),N.rotation.y=c(Z)*.4}),ue(r(b,0,5,4),60,6,6)}else if(k==="wd"){let N=r(b,0,7,0);se(N,0),N.scale.setScalar(4),O.push((Y,Z)=>{N.position.set(Z?-45+c(Y*.5)*38:0,8+2*c(Y)+(Z?14:0),0),N.flap.forEach((K,q)=>K.rotation.z=(q?1:-1)*(.5+c(Y*3)*.56))})}else if(k==="we"){for(let N=-1;N<=1;N++){let Y=N*5;s(b,Y,1.2,0,4.8,2,5,m),ot(b,Y,2.24,0,2.45,f,!0);let Z=a(b,Y,5,0,2.2,3,2.2,_[2*N+3]);O.push(K=>Z.position.y=6+c(K*2+N)),lt(b,Y,10,0,.5,1,f)}ue(b,85,16,11)}else if(j(k)){let N=+k[1],Y=_[N+1];s(b,0,3,0,15,6,9,m),s(b,0,3,4.6,13,4,.2,Y),s(b,0,2.1,4.85,3,4,.3,y);for(let Z=-4;Z<=4;Z++)s(b,Z*1.7,6,5,1.7,.65,3,Z%2?g:Y).rotation.x=.3;if(N===0&&X(r(b,0,9,0),0).scale.setScalar(2.4),N===1&&nt(b,0,10,0,6,9,v),N===2&&lt(b,0,10,0,3,5,p),N===3){let Z=r(b,0,7,0);Zt(Z,5),Z.scale.setScalar(4)}}else if(k==="wp"||k==="wb"){for(let N=0;N<4;N++){let Y=ot(b,0,k==="wb"?1+N*.52:7,N*.48,9-N*1.55,_[N],k==="wb");k!=="wb"&&O.push(Z=>Y.rotation.y=Z*.64+N)}if(k==="wb"){let N=b.dummy=r(b,0,2,0);Zt(N,6),N.scale.setScalar(3)}}}pe(),ie(),bt()},X=function(T,D){let z=r(T,0,0,0),k=[f,p,u,x,g,d,u,v,g,f][D];if(D<5){s(z,0,0,0,4.7,.16,.19,k);for(let E=-2;E<=2;E++)s(z,-2,-.05,E*.17,1.22,.32,.16,D===2?_[E+2]:E%2?f:k).rotation.y=.15*E}if(D===5&&(s(z,0,0,0,2,.68,1,d),s(z,1.3,.44,0,.18,1.5,.18,g).rotation.z=-.6,s(z,-1.3,0,0,1,.3,1.64,y)),D===6||D===8){s(z,0,0,0,3.2,.6,1.6,k,.27),s(z,0,.55,-.74,3.2,1.4,.26,k);for(let E of[-1,1])s(z,E*1.48,.4,0,.34,1,1.6,k);D===8&&a(z,0,.35,0,1.38,.18,.65,p)}if(D===7)for(let E=-4;E<=4;E++)s(z,E*.47,Math.abs(E)**2*.03,0,.48,.17,2,E%3?k:f);if(D===9)for(let E=-4;E<=4;E++)a(z,E*.42,E*E*.069,0,.44,.42,.54,Math.abs(E)===4?y:k);for(let E=0;E<7;E++)lt(z,-2.3-E*.41,.16*c(E),.37*h(E),.1,.19,_[D===2?E:5]);return z},G=function(T,D,z){let k=_[(z+2)%7];if(D===1)if(z===0)nt(T,0,3.9,0,.94,1.65,m),s(T,0,3.18,0,2.36,.15,2.3,v);else if(z===6)for(let E=0;E<6;E++)lt(T,.63*c(E),3.35,.63*h(E),.23,.56,p);else if(z===8)for(let E of[-1,1])s(T,E*.29,.39,.15,.54,.72,.83,m);else s(T,0,1,-.58,1.6,2,.2,z===5?f:k),z!==2&&nt(T,0,.93,0,z===3?1.18:.87,1.9,z===4?y:z===5?f:k),lt(T,0,1.58,.49,.16,.21,f);else if(D===2)s(T,.9,1.65,.49,.1,2,.1,f).rotation.z=-.26,z===4?a(T,1.2,2.8,.49,.5,.5,.18,u):z===5?ot(T,1.2,2.8,.49,.39,f):lt(T,1.2,2.8,.49,.32,.63,[p,x,u,f,g,g,d,f][z]),ue(r(T,1.2,2.56,.5),12,1,1);else if(D===3)if(z===0||z===6){let E=r(T,0,1,-.58);E.scale.setScalar(1.5),St(E,z?u:p,2)}else if(z===4||z===5)Zt(r(T,-2,1,0),z===4?7:5);else{ot(T,0,z===3?.1:3.8,0,1.14,z===9?f:k,!0);for(let E=0;E<8;E++)lt(T,c(E*o/4),z===3?.24:3.96,h(E*o/4),.14,z===1?.49:.23,f)}},yt=function(T){openPanel(),add(content,"small","THE WITCHING WORLD   \u2726   Where Magic Has No Limits."),add(content,"h2",T)},ct=function(T){dialog.close(),Kt("office").scrollIntoView();let[,,D,z]=e[T];Ye(D,(T==="wc"?9:5)-z*.6,w()?Math.max(32,Ze*22):T==="wc"?83:62,!0)},Pt=function(){yt("The Witching World"),add(content,"p","One magical companion, for life. Visit the Creature Hatchery to choose an egg."),ft(content,"Cross the bridge",()=>{dialog.close(),Kt("office").scrollIntoView(),Ye(-63,-67,36,!0)}),ft(content,"Overview",()=>{dialog.close(),Ye(-204,-65,272,!0)}),ft(content,gi?"Sound on":"Sound off",()=>{gi=!gi,gi&&(Tt??=new AudioContext,Tt.resume(),W()),Pt()});for(let[T,[D]]of Object.entries(e))ft(content,D,()=>ct(T))},W=function(){if(gi){Tt??=new AudioContext,Tt.state==="suspended"&&Tt.resume();for(let T=0;T<4;T++){let D=Tt.currentTime+T*.13,z=Tt.createOscillator(),k=Tt.createGain();z.frequency.value=[392,494,587,784][T],k.gain.setValueAtTime(.046,D),k.gain.exponentialRampToValueAtTime(1e-4,D+.55),z.connect(k),k.connect(Tt.destination),z.start(D),z.stop(D+.6)}}},U=function(T,D){let z=async(k,E)=>{await ve("petCare","",{item:k,hat:E})&&(dialog.close(),k===6&&ct("we"),(k===5||k===6)&&(on=ne(),ri=!0,In()))};["Feed","Pet \u2665","Dance","Nap","Dress up","Giant ride","Pet house","Stop"].forEach((k,E)=>ft(T,k,()=>E===4?tn("Dress up",["Bare","Crown","Wizard hat","Blossom"],J=>z(E,J)):z(E))),D.evolved?add(T,"p","\u2726 Evolved"):D.at+864e5<=ke()?ft(T,"Evolve \u2726",()=>z(8)):add(T,"p","Evolution opens 24 hours after hatching.")},F=function(T){yt("\u2726 "+t[4][T.i]),add(content,"p","Saved to Backpack \xB7 Magic Collection. Next spin at midnight in Bangkok."),ft(content,"Wear now",async()=>{await ve("equipMagic","w4",{slot:4,item:T.i})&&dialog.close()}),ft(content,"Close",()=>dialog.close())},pt=function(T){let D=De(),z=V.fx[D],k=V.pets[D]?.act;if(!D||ne()?.liveRoom){$.hidden=!0;return}let E=z?.end>T?z:k?.i===5&&k.end>T?k:null;if($.hidden=!E,!E)return;$.style.top=$t.hidden?"99px":"150px",rt.hidden=E.kind!=="wcl";let J=(E.kind==="wk"?rl.forms[E.type]:E.kind==="wg"?Ct[E.type]:E.kind==="wcl"?"Mini Me":"Dismount")+" \xB7 "+Math.ceil((E.end-T)/1e3)+"s \xD7 Restore";mt.textContent!==J&&(mt.textContent=J)},Qt=function(T,D,z,k,E){let J=D.act?.end>ke()?D.act.i:-1,gt=[D.hat,D.evolved,J].join("/");if(T.look!==gt){T.look=gt,T.acc?.removeFromParent();let dt=T.acc=r(T,0,0,0);if(D.hat===1)for(let b=-1;b<=1;b++)nt(dt,b*.4,1.56,0,.36,1,f);if(D.hat===2&&(s(dt,0,1.3,0,2,.15,1.6,m),nt(dt,0,1.95,0,.88,1.54,v)),D.hat===3)for(let b=0;b<6;b++)a(dt,.4+.35*c(b*o/3),1.62+.35*h(b*o/3),.5,.27,.27,.24,u);if(D.evolved&&St(dt,f,1.35),J===0&&(a(dt,0,.25,1.2,.5,.5,.5,x),lt(dt,0,.83,1.2,.12,.27,d)),J===1){for(let b of[-1,1])a(dt,b*.25,2.4,0,.34,.34,.28,u);nt(dt,0,2.04,0,.54,.8,u).rotation.z=o}J===3&&gn(dt,0,2,.4,2,.9,["Zzz"],"#221942","#fffaff")}T.scale.setScalar(E?2.72:D.evolved?1.18:.91),E&&T.position.set(k.x,k.y-3,k.z+.2),J===2&&(T.rotation.y=z*6,T.position.y+=.31*Math.abs(c(z*6))),J===3&&(T.rotation.z=1.46),T.acc&&(T.acc.position.y=J===0?.45*c(z*6):J===1?.28*c(z*3):0)},Ue=function(T,D,z,k,E){T.minis||(T.path=[],T.minis=Array.from({length:z.type},()=>{let gt=D.clone();return gt.visible=!0,gt.scale.setScalar(.8),T.group.add(gt),gt}));let J=T.path;(!J.length||J[0].distanceTo(E)>.45)&&(J.unshift(E.clone()),J.length=Math.min(J.length,48)),T.minis.forEach((gt,dt)=>{let b=k*.84+l*dt/z.type,N=(dt+1)*1.65,Y=.2*c(k*6+dt),Z=J[Math.min(J.length-1,dt*3+3)];if(gt.position.set(0,Y,N),gt.rotation.set(0,D.rotation.y,0),!z.mode&&J.length>dt*3+3&&gt.position.copy(Z).sub(E),z.mode===1&&gt.position.set(4*c(b),Y,4*h(b)),z.mode>=2&&gt.position.set((dt%5-2)*1.7,z.mode===2?Math.abs(c(k*6+dt)):0,2+2*Math.floor(dt/5)),z.mode===2&&(gt.rotation.z=.6*c(k*5+dt)),z.mode===3)for(let K of[0,1])gt.children[K].rotation.x=-1.48;z.mode===4&&(gt.position.z+=Math.abs(dt%5-2)+Y)})},be=function(T,D=!1){yt(D?"Magic Collection":e["w"+T][0]),t.forEach((z,k)=>z.forEach((E,J)=>{let gt=V.bag.includes(k+":"+J),dt=V.gear[De()]?.[k]===J;(D?!gt:k!==T||k===3&&J>=8)||ft(content,(dt?"Remove \xB7 ":gt?"Equip \xB7 ":"Wear free \xB7 ")+E,async()=>{await ve("equipMagic","w"+k,{slot:k,item:dt?-1:J})&&(Ft.toast(dt?"Removed":E+" \xB7 Backpack"),dialog.close())})})),ft(content,"LEAVE",()=>dialog.close())},Pe=function(){yt("Your Magical Companion"),window.petInfo(content,De(),!0),ft(content,"LEAVE HATCHERY",()=>dialog.close())},tn=function(T,D,z){yt(T),D.forEach((k,E)=>ft(content,k,()=>{dialog.close(),z(E)})),ft(content,"Cancel",()=>dialog.close())},Di=function(T,D){if(D===0&&(Vt(T,f),s(T,0,.37,.63,.61,.2,.32,x),T.scale.setScalar(2)),D===1||D===3){let z=a(T,0,1.5,0,2,2,2,u);D===1&&(z.material=Tn.bubbleW??=new si({color:p,transparent:!0,opacity:.42}))}if(D===2)for(let z=0;z<7;z++)s(T,c(z*3)*2,z*.91,h(z),.8,.28,.27,f,.12).rotation.z=z;if(D===4)for(let z=0;z<7;z++)ot(T,0,z*.65,0,.5+z*.33,_[z],!0);if(D===6){let z=r(T,0,2,0);Vt(z,g),z.scale.setScalar(3)}D===8&&X(T,6)},Ni=function(T,D,z,k,E){if(D==="wd"){let J=T.mount=r(T,0,-1.1,2.45);se(J,z),J.scale.setScalar(1.95)}if(D==="we"){T.egg=r(T,0,0,1.3);for(let J of[-1,1])a(T.egg,J*.42,1.4,0,.77,1.52,1,_[1+E.egg*2]);lt(T.egg,0,1.6,1,.15,.71,g),ue(T,66,5,5)}D==="wb"&&(z>=0&&Di(T,z),E.dummy?.until>ke()&&Di(r(T,3,0,0),E.dummy.i))},Gn=function(T,D,z,k){if(!D)return;let E=Ke?0:_i,J=D.type,gt=T.root.position;if(!T.familiar){let Y=T.familiar=r(Se,gt.x,gt.y,gt.z);Zt(Y,J),Y.scale.setScalar(.91),lt(Y,0,1.82,0,.1,.22,A[J])}let dt=T.familiar;if(dt.visible=!k&&T.root.visible,!dt.visible)return;let b=oe(gt.x+1.97,gt.y+.8+.32*c(E*(2+J*.1)+J),gt.z+.41),N=dt.position.distanceTo(b);dt.position.lerp(b,N>9||!z?1:Math.min(1,z*(4+N))),dt.rotation.y=.37*c(E+J),dt.rotation.z=.11*c(E*3+J),dt.flap?.forEach((Y,Z)=>Y.rotation.z=(Z?1:-1)*(.53+.51*c(E*6)))},{sites:e,goods:t,pets:n}=rl,i=Lt(Se,0,0,0),s=st,r=Lt,a=dn,o=Math.PI,l=2*o,c=Math.sin,h=Math.cos,f=16764517,u=16735657,p=5696250,m=3155025,v=8473820,g=16773594,d=3464365,y=1577778,x=15684942,_=[x,p,v,d,u,f,g],A=[x,p,u,16749111,g,12945919,d,13430271,8900351,13472630,v,x,f,16762843,7627692,16772497],R=["Fire","Ice","Rainbow","Thunder","Shadow","Golden"],L=["Duck","Bubble","Banana Rain","Ball","Tornado","Tiny","Big Head","Dance","Flying Chair"],O=[],S={},M={},C=T=>Math.min(1,Math.max(0,T)),j=T=>/^w[0-3]$/.test(T),w=()=>jt.clientWidth<760||jt.clientHeight<430,P=!1,H=0,V={pets:{},gear:{},bag:[],fx:{}},it=!1,at=!1,Tt,Nt=-1,Ht=(T,D,z,k,E,J)=>{let gt=new Be(E,Tn[J]??=new si({color:J}));return T.add(gt),gt.position.set(D,z,k),gt},le=new Yr(1,1,8),me=new $a(1),vt=new or(1,.055,6,32),Ee={},Yt=new Bi([[-213,136],[-297,112],[-245,25],[-136,0],[-60,0],[0,0],[62,0],[136,8],[108,44],[94,105],[0,118],[-98,114]].map(([T,D])=>oe(T,0,D)),!0),Ct=["Mega Head","Stilts","Gorilla Arms","Paper Cutout","Muscle Mania","Rolling Head","Spider Legs","Slinky","Wandering Beggar","Grandpa","Giant Baby","King Cobra","Disco Octopus","Mega Crab","Turbo Snail","Boxing Robot","Dancing Cactus","Alien Saucer"],ft=(T,D,z)=>{let k=Wt(T,D,z);return k.className="chip",k};Kt("witchGate").onclick=Pt;let It=Wt(jt,"\u2726 Witching World",Pt);It.className="jpTitle witchAtlas",It.hidden=!0;let $t=Wt(jt,"",async()=>{ke()%9e5>=6e4||await ve("hour")&&Ft.toast("Witching Hour Halo \xB7 Backpack")});$t.className="jpTitle witchHour",$t.hidden=!0;let $=add(jt,"div","","magicTools");$.style.cssText="position:absolute;top:99px;right:6px;z-index:19;max-width:62%;text-align:right;pointer-events:auto";let rt=ft($,"Formation",()=>tn("Mini Me",["Follow","Circle","Dance","Sit","Army"],T=>ve("cloneMode","",{item:T}))),mt=ft($,"Restore",()=>V.fx[De()]?.end>ke()?ve("restoreW",""):ve("petCare","",{item:7}));window.petInfo=(T,D,z)=>{let k=V.pets[D];if(k?.at&&(add(T,"h3","\u2726 "+(k.name||n[k.type])),add(T,"p",n[k.type]+" \xB7 "+new Date(k.at).toLocaleDateString("en-GB",{timeZone:"Asia/Bangkok"})),z)){U(T,k);let E=add(T,"input");E.maxLength=24,E.placeholder="Companion name",E.value=k.name,ft(T,"Save pet name",async()=>{E.value.trim()&&await ve("namePet","",{name:E.value.trim()})&&(Ft.toast("Companion name saved"),dialog.close())})}},window.witchBag=T=>{window.petInfo(T,De(),!0),ft(T,"\u2726 Magic Collection \xB7 "+V.bag.length,()=>be(0,!0))},window.showPet=()=>{if(!ne())return Kt("mine").click();V.pets[De()]?Pe():ct("we")},window.witchBagPage=()=>{yt("Magic & Pet"),window.witchBag(content),ft(content,"Backpack",()=>Ft.backpack())},window.magicInventory=()=>V.bag.map(T=>{let[D,z]=T.split(":").map(Number);return{magic:!0,id:"magic:"+T,name:t[D]?.[z],slot:"Magic",k:D,i:z,worn:V.gear[De()]?.[D]===z}}).filter(T=>T.name),window.toggleMagic=T=>ve("equipMagic","w"+T.k,{slot:T.k,item:T.worn?-1:T.i});async function Fn(T,D){let z=ne();if(!z)return Ft.toast("Use your personal link to play");if(!it){if(T==="we"&&V.pets[De()])return Pe();if(!D){if(gi&&(Tt??=new AudioContext,Tt.resume()),z.liveRoom&&(!confirm("Leave your current game?")||!await ve("leave",z.liveRoom)))return;if(j(T)){let[,,k,E]=e[T];await ve("jump","",{x:k,z:E+2})&&be(+T[1]);return}if(T==="wt"&&V.spin?.day===Math.floor((ke()+252e5)/864e5))return F(V.spin);if(T==="we")return tn("One egg, one permanent companion",["Rose Quartz","Jade","Sunstone"],k=>Fn(T,{item:k}));if(T==="wd")return tn("Choose a dragon",R,k=>Fn(T,{item:k}));if(T==="wb"&&!confirm("Join the arena? Other participants can cast temporary spells on you until you leave."))return;if(T==="wk"){yt("Choose three ingredients");let k=new Set;for(let[E,J]of["Dragon Tears","Moon Dust","Frog Slime","Rainbow Mushrooms","Ghost Candy","Golden Feathers","Monster Hair","Crystal Powder"].entries()){let gt=ft(content,J,()=>{k.has(E)?k.delete(E):k.size<3&&k.add(E),gt.textContent=(k.has(E)?"\u2713 ":"")+J,k.size===3&&(dialog.close(),Fn(T,{recipe:[...k]}))})}ft(content,"Cancel",()=>dialog.close());return}}it=!0;try{if(await ve("play",T,D||{consent:T==="wb"})){if(T==="wt"){W();let k=V.spin;setTimeout(()=>{k&&!dialog.open&&F(k)},3050);return}T==="wp"&&Ft.toast("Welcome \xB7 "+V.destination),cn(),on=z,ri=!0,ce=68/(w()?24:46),ps(1),In(),W()}}finally{it=!1}}}window.witchSite=T=>e[T];let ci;window.witchSync=T=>{if(!T.magic)return;V=T.magic,clearTimeout(ci);let D=Object.values(V.fx).map(z=>z.end).filter(z=>z>T.now);D.length&&(ci=setTimeout(()=>{Qe(0),window.pullWorld()},Math.max(0,Math.min(...D)-ke()+50)))};for(let[T,[D,z,k,E]]of Object.entries(e)){if(!j(T)){qe[T]={id:T,title:D,classic:!0,players:[],cap:12},Cl[T]=[k,E+3];for(let K=0;K<12;K++)bn.push({kind:T,ride:{g:r(i,k,0,E)},gate:{x:k,z:E},x:k,z:E,height:1})}let J=add(fe,"div","","jpRow witchRow"),gt=add(J,"span",D),dt=Wt(J,z,()=>Fn(T)),b=add(J,"div","","twTools"),N=Wt(J,"EXIT",()=>ve("leave",T));J.hidden=!0,J.dataset.magic=T,dt.className="jpStart",N.className="jpExit";let Y=K=>ve("interact",T,{item:K});if(T==="wb"&&Wt(b,"Cast spell",()=>tn(D,L,Y)),T==="wd")for(let[K,q]of[[-1,"\u25C0"],[0,"Boost"],[1,"\u25B6"]])Wt(b,q,()=>Y(K));let Z=Wt(fe,D,()=>ct(T));Z.className="jpRow witchPin",Z.hidden=!0,S[T]={row:J,name:gt,go:dt,tools:b,exit:N,pin:Z}}let Pn=[];for(let T=-339;T<=-57;T+=1.5)for(let D=82.5;D<=144;D+=1.5){if(T>-69&&Math.abs(D-118.5)>1.5)continue;let z={x:T,z:D,witch:!0};ln.push(z),Pn.push(z),Li.set(Wi(T,D),z)}for(let T of[...Pn,...ln.filter(D=>D.x===-55.5&&Math.abs(D.z-118.5)<3)])T.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([D,z])=>Li.get(Wi(T.x+D,T.z+z))).filter(Boolean);window.witchFrame=T=>{let D=ke(),z=ne()?.liveRoom,k=e[z],E=he.left<-54&&he.right>-340&&he.bottom<-43;i.visible=E,It.hidden=!E||Ie>-54||!!k;let J=D%9e5,gt=J<6e4;if($t.hidden=It.hidden||!gt&&J<89e4,$t.hidden||($t.textContent=gt?"\u2726 THE WITCHING HOUR \xB7 JOIN":"Witching Hour \xB7 "+Math.ceil((9e5-J)/1e3)),(E||k||qe.ww.room||qe.wmc.room)&&!P&&Me(),I("ww",D),I("wmc",D),pt(D),!(!E&&!k&&!at)){at=E||!!k,E&&(P||Me(),Ke||(H+=T),gt&&Nt!==Math.floor(D/9e5)&&(W(),Nt=Math.floor(D/9e5)),O.forEach(dt=>dt(H,gt)));for(let[dt,{row:b,name:N,go:Y,tools:Z,exit:K,pin:q}]of Object.entries(S)){let[ht,At,Mt,Et]=e[dt],Gt=qe[dt]?.room,Dt=z===dt,[te,de]=li(Mt,0,Et+1),Ae=ne()?.root.position;!Dt&&Ae&&Math.abs(Ae.x-Mt)<6&&Math.abs(Ae.z-Et)<8&&(de-=Math.min(23,12500/jt.clientHeight)),b.hidden=!Dt&&(!E||te<0||te>100||de<0||de>100||68/ce>(w()?56:158)),q.hidden=!b.hidden||!E||!!k||te<0||te>100||de<0||de>100||jt.clientWidth*ce/68<4.6;let fn=te*jt.clientWidth<18400;if(q.hidden||(q.style.left="clamp(58px,"+te+"%,calc(100% - 58px))",q.style.top="clamp(12px,"+de+"%,calc(100% - "+(fn?106:52)+"px))"),b.hidden)continue;b.classList.toggle("jpActive",Dt),Y.hidden=Dt,Z.hidden=K.hidden=!Dt,b.style.left=Dt?"50%":"clamp(95px,"+te+"%,calc(100% - 95px))",b.style.top=Dt?"auto":"clamp(20px,"+de+"%,calc(100% - "+(fn?150:112)+"px))",b.style.bottom=Dt?w()?"63px":"15px":"auto",dt==="we"&&!V.pets[De()]&&(Y.textContent=At),dt==="we"&&V.pets[De()]&&(Y.textContent="YOUR MAGICAL COMPANION");let Ut=ht+(Gt?" \xB7 "+Gt.seats.length+"/12":"");if(Dt&&Gt){let en=Gt.seats.find(Te=>Te.uid===De());if(en){let Te={wd:R,we:en.until-D<3500?n:[]}[dt]?.[en.type];Ut=(en.found?"Mansion Jewel \xB7 Backpack":Te||ht)+" \xB7 "+Math.max(0,Math.ceil((en.until-D)/1e3))+"s"}}N.textContent!==Ut&&(N.textContent=Ut)}}},window.witchPose=(T,D)=>{let z=Ft.uid(T),k=e[T.liveRoom]?T.liveRoom:"",E=qe[k]?.room?.seats.find(qt=>qt.uid===z),J=T.root.position,gt=ke(),dt=T.body,b=V.gear[z],N=V.pets[z],Y=V.fx[z],Z=J.x<=-58&&J.z>=81&&(!T.liveRoom||k),K=!!E||Z;if(!K&&!N&&!b&&!T.witchData&&!Y)return;let q=T.witchData??={};q.hidden&&(!T.jpSuit&&!T.twHide&&(dt.visible=!0),q.hidden=!1),q.inverted&&!k&&(dt.rotation.z=0,q.inverted=!1);let ht=E?Math.max(0,(gt-E.at)/1e3):0,At=E?C(ht/e[k][4]):0,Mt=Ke?0:_i,Et=E?.type??0;k==="wb"&&(Et=E.spell?.until>gt?E.spell.i:-1);let Gt=!T.liveRoom&&!T.play&&!T.seat,Dt=Y?.end>gt&&Gt,te=Gt&&N?.act?.i===5&&N.act.end>gt,de=Dt&&Y.kind!=="wcl"?Y.type:-1;if(E){let[,,qt,Ut]=e[k],en=E.slot,Te=(en%4-1.5)*2,Kn=c(o*At),Yi=E.boost&&gt-E.boost<1800;if(J.set(qt+(en===0?0:Te),1.1+Math.floor(en/4)*.7,Ut-1+Math.floor(en/4)*2),dt.rotation.set(0,0,0),k==="wd"){let En=At-.25*c(l*At)/l+(Yi?.022*c(o*(gt-E.boost)/1800):0),Zi=[qt-103*(1-h(l*En))*.5,2+Kn*(22+c(ht*.8)*4),Ut+16*c(o*En)**2+c(l*En)*11];J.set(Zi[0]+(E.lane||0)*2+en%4*1.5,Zi[1]+(Yi?3:0)+Math.floor(en/4)*2,Zi[2]),dt.rotation.z=.23*c(ht*1.5)}(k==="ww"||k==="wmc")&&ut(T,k,E,J,gt),k==="wb"&&(J.y+=Et===3||Et===8?Math.abs(c(ht*4))*4:0,Et===5&&dt.scale.multiplyScalar(.4),Et===7&&(dt.rotation.z=.45*c(ht*8))),q.inverted=!0}let Ae=de<0&&!te&&K&&!k;if(Ae&&!k){let qt=C((-J.x-56)/11);J.y=xi(J.x,J.z)+qt*(3.5+.37*c(Mt*2.6+T.i));for(let Ut of T.legs)Ut.rotation.x=-1.1}if(!Ae&&q.wasFlying&&!T.liveRoom&&!T.seat){J.y=xi(J.x,J.z);for(let qt of T.legs)qt.rotation.x=0}te&&(J.y=xi(J.x,J.z)+3.7+.16*c(Mt*3)),q.wasFlying=Ae||te;let fn=[k,Et,de,Ae,Dt,Y?.at,b?.[4],E?.at,E?.tap,E?.dummy?.until>gt,b?.[0],b?.[1],b?.[2],b?.[3]].join("/");if(q.sig!==fn){q.sig=fn;for(let qt of[q.group?.set,q.group])qt&&(qt.traverse(Ut=>{Ut.isPoints&&(Ut.geometry.dispose(),Ut.material.dispose())}),qt.removeFromParent());if(q.group=r(T.root,0,0,0),q.broom=null,q.form=null,q.minis=null,Ae&&(q.broom=X(q.group,b?.[0]??0)),E&&Ni(q.group,k,Et,T,E),de>=0&&(q.form=r(q.group,0,0,0),Y.kind==="wk"?_t(q.form,de):kt(q.form,T,de)),b&&de<0&&!(k==="wb"&&[0,3].includes(Et)))for(let qt=1;qt<=4;qt++)b[qt]!=null&&b[qt]>=0&&(qt===4?Xt(q.group,b[qt]):G(q.group,qt,b[qt]))}if((de>=0||k==="wb"&&[0,3].includes(Et))&&(dt.visible=!1,q.hidden=!0),Dt&&Y.kind==="wcl"&&Ue(q,dt,Y,Mt,J),q.form&&(q.form.rotation.y=dt.rotation.y,q.form.flap?.forEach((qt,Ut)=>qt.rotation.z=(Ut<q.form.flap.length/2?-1:1)*(.5+.26*c(Mt*5)-.53*(Ut%(q.form.flap.length/2)))),q.form.feet?.forEach((qt,Ut)=>qt.rotation.x=.55*c(Mt*7+Ut*o)),q.form.tails?.forEach((qt,Ut)=>qt.rotation.y=.23*c(Mt*3+Ut)),q.form.position.y=.53*Math.abs(c(Mt*(2+de*.25))),q.form.rotation.z=.17*c(Mt*4),q.form.animate?.(Mt)),q.broom&&(q.broom.position.y=.52+.12*c(Mt*(2+(b?.[0]||0)*.33)),q.broom.rotation.z=.09*c(Mt*3),q.broom.rotation.y=dt.rotation.y,k==="wr"&&q.broom.scale.setScalar(1+Math.max(0,c(ht*2))*.42)),q.group.set?.tick?.(ht),q.group.mount&&q.group.mount.flap.forEach((qt,Ut)=>qt.rotation.z=qt.userData.side*(.51+c(ht*(3+Et*.35))*.48)),q.group.finish&&(q.group.finish.visible=At>.91,q.group.finish.scale.setScalar(Math.max(.1,(At-.91)*22))),q.group.egg){let qt=q.group.egg;qt.visible=ht<4,qt.rotation.z=.16*c(ht*14);for(let Ut=0;Ut<2;Ut++)qt.children[Ut].position.x=(Ut?1:-1)*(.42+C(ht-2.7)*2)}k==="wk"&&(T.arms[1].rotation.x=-Math.min(ht,2.5),q.group.position.y=C(ht/2)*.85),k==="we"&&q.group.egg&&(q.group.egg.position.y=.3*Math.sin(ht*4)),q.group.mount&&(q.group.mount.rotation.z=.11*c(ht*(Et+1)),q.group.mount.position.y=-1.1+.21*c(ht*3)),k==="wb"&&Et===2&&(q.group.position.y=2-ht*5%6),k==="wb"&&Et===4&&(q.group.rotation.y=ht*8),k==="we"&&ht>=3.6&&!q.hatched&&(q.hatched=!0,T===ne()&&(W(),Ft.toast("Welcome \xB7 "+n[Et]))),k!=="we"&&(q.hatched=!1),Gn(T,N,D,!!T.liveRoom&&(!E||k==="we"&&ht<3.5)),N&&T.familiar?.visible&&Qt(T.familiar,N,Mt,J,te)}}{let n=function(nt){try{let lt=JSON.parse(localStorage.getItem(t(nt)));return Array.isArray(lt)?lt:[]}catch{return[]}},i=function(nt,lt){try{localStorage.setItem(t(nt),JSON.stringify(lt))}catch{Ft.toast("Device storage unavailable")}},r=function(){let nt=[...s];for(let[lt,ot,St]of El.slice(5))nt.some(Rt=>Rt[0]===lt)||nt.push([lt,ot,St,"\u2197",typeof ot=="string"?"Ride":"Destination"]);for(let[lt,,ot,St]of[...Object.values(Pi),...Object.values(rl.sites),...Object.values(window.exploreTW?.()||{})])nt.push([lt,ot,St+2,"\u2726",ot<-58?"Magic":ot>58?"Taiwan":"Japan"]);for(let[lt,ot]of window.shopNames.entries())nt.push([ot,()=>Ft.storeView(lt),0,"\u25C7","Shopping District"]);for(let[lt,ot,St,Rt]of Hd)nt.push([ot,()=>ne()?$n(lt):Ye(St,1-Rt*.6,40),0,"\u25B6","Playground \xB7 Play"]);return nt},a=function(nt){let[lt,ot,St]=nt;if(dialog.close(),Kt("office").scrollIntoView({block:"start"}),typeof ot=="function")ot();else if(typeof ot=="string")$n(ot);else if(ne()){if(ne().liveRoom&&!confirm("Leave your current activity and go to "+lt+"?"))return;ve("jump","",{x:ot,z:St})}else Ye(ot,1-St*.6,44);i("recent",[lt,...n("recent").filter(Rt=>Rt!==lt)].slice(0,5))},l=function(){openPanel(),dialog.className="wide explorer",add(content,"small","ODD.   /   BANGKOK"),add(content,"h2","World Explorer");let nt=add(content,"input");nt.placeholder="Search worlds, rides & shops",nt.type="search";let lt=e(content,"expNav"),ot=e(content,"expGrid"),St=r(),Rt="Worlds";for(let Zt of["Worlds","Favorites","Recent","All"])Wt(lt,Zt,()=>{Rt=Zt,nt.value="",Vt()});Wt(lt,"Surprise me!",()=>a(s[Math.floor(Math.random()*s.length)]));function Vt(){ot.replaceChildren();let Zt=nt.value.trim().toLowerCase().replace("\u62C9\u9EB5","ramen").replace("\u62C9\u9762","ramen").replace("\u6EAB\u6CC9","onsen").replace("\u65B0\u5E79\u7DDA","shinkansen"),se=n("stars");for(let et of lt.children)et.setAttribute("aria-pressed",et.textContent===Rt&&!Zt);let ue=Zt?St.filter(et=>(et[0]+" "+et[4]+" "+(o[et[0]]||"")).toLowerCase().includes(Zt)):Rt==="Worlds"?s:Rt==="All"?St:n(Rt==="Recent"?"recent":"stars").map(et=>St.find(He=>He[0]===et)).filter(Boolean);ue.length||add(ot,"p",Zt?"No matches":Rt==="Favorites"?"Tap \u2606 to save a destination on this device.":"Your last five destinations appear here.");for(let et of ue){let[He,,,pe,ge]=et,ie=e(ot,"expTile"),Ee=Wt(ie,"",()=>a(et));add(Ee,"span",pe),add(Ee,"strong",He),add(Ee,"small",ge);let Yt=se.includes(He);Wt(ie,Yt?"\u2605":"\u2606",()=>{i("stars",Yt?se.filter(I=>I!==He):[He,...se]),Vt()}).setAttribute("aria-label",(Yt?"Unsave ":"Save ")+He)}}nt.oninput=Vt,Vt()},g=function(nt){if(nt!=="Explore"&&!ne())return Kt("mine").click();m=nt,cn(),ri=nt!=="Explore",ri?(Ml(),nt==="Play"&&(ce=68/(Ze<1?13:19),In())):(Kt("follow").textContent="Follow",Kt("follow").setAttribute("aria-pressed","false"))},M=function(){if(L.hidden)return;S.clearRect(0,0,560,246),S.save(),S.translate(366,34),S.fillStyle="#9ed1d0",S.fillRect(-342,73,510,9),S.fillRect(-69,116,16,5),S.fillRect(55,116,14,5);let nt=[[-342,-25,170,98,"PLAY","#635681"],[-170,-25,70,98,"SHOP","#905361"],[-100,-25,65,55,"PARK","#a76d40"],[-35,-25,70,55,"OFFICE","#745039"],[35,-25,64,55,"ZOO","#437259"],[99,-25,69,98,"CHINA","#a44b40"],[-100,30,199,43,"RIVER","#396785"],[-340,81,271,64,"MAGIC","#61459a"],[-55,81,110,64,"JAPAN","#995973"],[69,81,99,106,"TAIWAN","#407b70"]];S.textAlign="center",S.font="bold 16px Arial";for(let[ot,St,Rt,Vt,Zt,se]of nt){S.fillStyle=se,S.fillRect(ot+1,St+1,Rt-2,Vt-2),S.fillStyle="#ffffff16";for(let ue=6;ue<Rt-6;ue+=12)S.fillRect(ot+ue,St+5,7,6),S.fillRect(ot+ue,St+Vt-11,7,6);S.fillStyle="white",S.fillText(Zt,ot+Rt/2,St+Vt/2+5,Rt-5)}S.strokeStyle="#fff",S.lineWidth=2,S.strokeRect(he.left,-he.top/.6,he.right-he.left,(he.top-he.bottom)/.6);let lt=ne();if(lt){let ot=lt.root.position;S.fillStyle="#ffd566",S.beginPath(),S.arc(ot.x,ot.z,7,0,Math.PI*2),S.fill(),S.stroke()}S.restore()},at=function(nt){let lt=C.getBoundingClientRect(),ot=nt.clientX-lt.left-lt.width/2,St=nt.clientY-lt.top-lt.height/2,Rt=Math.max(28,Math.hypot(ot,St));H=ot/Rt,V=St/Rt,j.style.transform="translate("+H*27+"px,"+V*27+"px)"},Tt=function(){P=null,H=V=0,j.style.transform=""},me=function(){if(document.hidden)return;let nt=ne();le!==nt&&(le?.tag.classList.remove("myName"),nt?.tag.classList.add("myName"),le=nt);let lt=fe.classList.contains("labels");d.textContent=lt?"Hide names":"Show names",C.hidden=!v||!nt||!!nt.liveRoom||!L.hidden&&jt.clientHeight<320,C.hidden&&Tt(),zn?m="Play":!nt||on!==nt?m="Explore":m=ce>=68/(Ze<1?14:20)?"Play":"Follow Me";for(let Rt of[...f.children].slice(0,3))Rt.setAttribute("aria-pressed",Rt.textContent===m);M();let ot=Ft.pinned(),St=JSON.stringify([De(),ot,Ft.wardrobe(De())]);St!==Ht&&(Ht=St,p.replaceChildren(),p.hidden=!nt,ot.forEach((Rt,Vt)=>{let Zt=Wt(p,Vt+1+" "+(Rt?.name||"\uFF0B"),async()=>{if(!Rt)return Ft.editPins(Vt);Zt.disabled=!0;try{await Ft.togglePin(Rt)}catch(se){Ft.toast(se.message)}finally{Zt.disabled=!1}});Zt.title=Rt?.name||"Assign shortcut",Zt.setAttribute("aria-pressed",!!Rt&&Ft.isOn(Rt))}),Wt(p,"Edit",()=>Ft.editPins(0)))},e=(nt,lt)=>add(nt,"div","",lt),t=nt=>"odd.nav."+(De()||"guest")+"."+nt,s=[["Little Japan",0,118.5,"\u{1F338}","Ramen \xB7 shrine \xB7 bullet train"],["Little Taiwan",91.5,103.5,"\u{1F3EE}","Night market \xB7 Alishan"],["The Witching World",-97.5,118.5,"\u{1F52E}","Dragons \xB7 potions \xB7 pets"],["Our Office",0,0,"\u2615","Lounge \xB7 studio \xB7 coffee"],["Fun Park",-67,0,"\u{1F3A1}","Pirate ship \xB7 pool \xB7 cars"],["Zoo",59,0,"\u{1F992}","Animals \xB7 garden paths"],["Chinatown",136,8,"\u{1F6FA}","Tuk-tuk \xB7 night market"],["Riverside",0,35,"\u26F5","River boat \xB7 bridges"],["Shopping District",-136,0,"\u{1F6CD}\uFE0F","Fashion Plaza \xB7 boutiques"],["The Playground",-241.5,25.5,"\u{1F3A2}","Water park \xB7 zero gravity"]],o={"Mutation Lab":"dna \u57FA\u56E0 \u5BE6\u9A57\u5BA4","Witch\u2019s Kitchen":"potion \u8B8A\u8EAB \u5973\u5DEB \u5EDA\u623F","Magic Carpet":"\u98DB\u6BEF","Sky Whale":"\u5DE8\u9BE8","Fortune Wheel":"\u8F49\u76E4","Little Japan":"\u65E5\u672C \u6771\u4EAC","Little Taiwan":"\u53F0\u7063 \u53F0\u6E7E","The Witching World":"\u9B54\u6CD5\u4E16\u754C","Shopping District":"\u5546\u5E97\u8857","The Shoe Store":"\u978B\u5B50 \u9AD8\u8DDF\u978B","Our Office":"\u8FA6\u516C\u5BA4 \u529E\u516C\u5BA4","The Playground":"\u904A\u6A02\u5834 \u6E38\u4E50\u573A","Mega Roller Coaster":"\u96F2\u9704\u98DB\u8ECA \u8FC7\u5C71\u8F66","River Boat":"\u8239 \u904A\u8239 \u6E38\u8239","Bumper Cars":"\u78B0\u78B0\u8ECA \u78B0\u78B0\u8F66","Swimming Pool":"\u6CF3\u6C60 \u6E38\u6CF3"},c=Wt(Sn.querySelector(".tools"),"\u2726 Explore",l);c.id="exploreWorld",Sn.querySelector(".tools").prepend(c),Mh.firstElementChild.onclick=l;let h=e(Sn,"expRail");Kt("split").after(h);let f=e(h,"expCams"),u=e(h,"expShort"),p=e(h,"expSlots"),m="Explore",v=!1;for(let nt of["Explore","Follow Me","Play"])Wt(f,nt,()=>g(nt));let d=Wt(f,"Hide names",()=>{Kt("names").click(),me()}),y=()=>Ft.backpack(),x=[],_=[],A,R=Wt(jt,"",()=>ve("drop"));R.className="xpDrop",R.hidden=!0;for(let nt of["pointerdown","pointerup","click","dblclick"])R.addEventListener(nt,lt=>lt.stopPropagation());window.syncCarry=nt=>{let lt=x;x=nt.pairs||[],lt.some(ot=>!x.some(St=>St.guest===ot.guest))&&window.clearCarry?.();for(let ot of lt){if(x.some(se=>se.guest===ot.guest)||nt.rooms.some(se=>se.seats.some(ue=>ue.uid===ot.guest)))continue;let St=Vi(ot.host),Rt=Vi(ot.guest);if(!St||!Rt||Rt.liveRoom||nt.moves[ot.guest]?.stamp>Rt.walkStamp)continue;let{x:Vt,z:Zt}=St.root.position;Number.isFinite(Vt)&&Number.isFinite(Zt)&&lh(Rt,{x:Vt,z:Zt})}A=x.find(ot=>ot.host===De()||ot.guest===De()),R.hidden=!A,A&&(R.textContent=A.host===De()?"Put down \xB7 \u653E\u4E0B":"Get down \xB7 \u4E0B\u4F86")},window.offerCarry=(nt,lt)=>{let ot=Wt(nt,"Piggyback \xB7 \u80CC\u8D77\u4F86",async()=>{ot.disabled=!0;try{await ve("carry","",{},lt)&&(dialog.close(),Ml())}finally{ot.disabled=!1}});ot.className="primary"},window.clearCarry=()=>{for(let[nt,lt,ot,St]of _)nt.root.position.copy(lt),nt.body.rotation.z=ot,nt.legs.forEach((Rt,Vt)=>Rt.rotation.x=St[Vt]);_=[]},window.paintCarry=()=>{for(let{host:nt,guest:lt}of x){let ot=Vi(nt),St=Vi(lt);if(!ot||!St||ot.liveRoom||St.liveRoom)continue;let Rt=ot.root.position,Vt=ot.body.scale.x*1.49;_.push([St,St.root.position.clone(),St.body.rotation.z,St.legs.map(Zt=>Zt.rotation.x)]),St.root.position.set(Rt.x+.52,Rt.y+Vt,Rt.z-.69),St.body.rotation.z=-.17;for(let Zt of St.legs)Zt.rotation.x=-1.2;St.tag.hidden=St.hit.hidden=ot.hit.hidden,ot.hit.hidden||(Mn(St.hit,Rt.x+.52,Rt.y+Vt,Rt.z-.69),Mn(St.tag,Rt.x+.52,Rt.y+Vt+St.body.scale.x*2.9,Rt.z-.69),Mn(ot.tag,Rt.x-1.2,Rt.y+1,Rt.z+.55))}};for(let[nt,lt]of[["Bag",y],["Outfit",()=>Ft.storeView(-1)],["Faces",()=>Ft.faces()],["Magic",()=>Kt("witchGate").click()],["Pet",()=>window.showPet()],["Mail",()=>Kt("mail").click()]])Wt(u,nt,lt);let L=add(jt,"canvas","","xpMini");L.width=560,L.height=246,L.setAttribute("aria-label","Move camera \xB7 world map");let O=Wt(jt,"Map",()=>{L.hidden=!L.hidden,O.textContent=L.hidden?"Map":"Close map",me()});O.className="xpToggle",L.hidden=document.body.classList.contains("mobileWorld"),O.textContent=L.hidden?"Map":"Close map";let S=L.getContext("2d");L.onclick=nt=>{let lt=L.getBoundingClientRect(),ot=(nt.clientX-lt.left)*560/lt.width-366,St=(nt.clientY-lt.top)*246/lt.height-34;g("Explore"),Ye(ot,-St*.6,Math.min(68/ce,54),!0),jt.clientWidth<700&&O.click()};let C=e(jt,"xpStick"),j=e(C,"xpNub");C.hidden=!0;let w=Wt(f,"Joystick",()=>{v=!v,w.setAttribute("aria-pressed",v),me()}),P=null,H=0,V=0,it=!1;async function Nt(){let nt=ne();if(P===null||it||Math.hypot(H,V)<.22||!nt||nt.liveRoom||document.hidden||dialog.open)return;let lt=nt.root.position,ot=lt.x+H*3.3,St=lt.z+V*3.3,Rt=5,Vt;for(let Zt of ln){let se=(Zt.x-ot)**2+(Zt.z-St)**2;se<Rt&&(Rt=se,Vt=Zt)}if(Vt){it=!0;try{await Nd(nt,{x:Vt.x,z:Vt.z})}finally{it=!1}}}C.onpointerdown=nt=>{P===null&&(P=nt.pointerId,C.setPointerCapture(P),at(nt),on!==ne()&&g("Follow Me"),Nt())},C.onpointermove=nt=>{P===nt.pointerId&&at(nt)},C.onlostpointercapture=Tt,C.onpointercancel=Tt,C.onpointerup=Tt,window.addEventListener("blur",Tt);for(let nt of[C,L,O])for(let lt of["pointerdown","pointerup","pointermove","click","dblclick","touchstart","touchend","wheel"])nt.addEventListener(lt,ot=>ot.stopPropagation());setInterval(Nt,360);let Ht="",le;Wt(Al,"More",jd);let vt=gs;new ResizeObserver(()=>{(document.fullscreenElement||Sn.classList.contains("expanded"))&&vt()}).observe(h),setInterval(me,250),me()}{let r=function(d){let y=new rs,x=(...A)=>st(y,...A),_=(A,R)=>{for(let L of[-1,1])x(.21*L,A,R,.1,.14,.07,wt),x(.34*L,A-.1,R,.13,.07,.06,16749440);x(0,A-.13,R,.14,.05,.06,wt)};if(d===0){x(0,.58,0,1.66,.65,1.35,1669327,.15),x(0,1.25,.49,1.31,.75,.12,10877439),x(0,1.74,0,1.85,.25,1.64,14891316,.12),x(0,1.94,0,.64,.2,.29,16759860);for(let A of[-1,1]){for(let R of[-.55,.55])x(A*.69,1.22,R,.09,.93,.09,16759860);x(A*.75,.34,-.45,.35,.65,.63,wt,.16),x(A*.54,.69,.7,.25,.22,.1,xt,.09)}x(0,.33,.78,.34,.66,.68,wt,.14),x(0,.65,.81,.5,.15,.59,14891316),_(1.3,.58)}else if(d===1){x(0,.18,0,1.72,.34,1.16,13591623,.16),x(0,.48,0,1.59,.44,1,16759860,.21),x(0,.93,0,1,.96,.75,16759860,.24),x(0,1.63,0,1.07,.94,.9,16766824,.32),x(0,2,0,1.12,.42,.94,13142297,.19),x(0,2.29,0,.41,.35,.42,16759860,.16);for(let A of[-1,1])x(A*.57,1.53,0,.15,.49,.2,16759860),x(A*.22,1.58,.46,.22,.045,.04,wt),x(A*.36,.89,.36,.32,.72,.32,16759860,.14).rotation.z=A*-.62;x(0,.67,.48,.75,.2,.3,16768886),x(0,1.74,.47,.08,.08,.05,14891316)}else if(d===2){x(0,.78,0,1.35,1.42,1.18,14891316,.18),x(0,.79,0,1.38,.69,1.2,16759860),_(.87,.61),x(0,1.47,0,1.61,.17,1.39,xt),x(0,1.58,0,1.41,.11,1.19,13190935);for(let A=0;A<6;A++)x(-.4+A*.13,1.82,.1,.08,.62,.09,16759860).rotation.z=-.3;for(let A=0;A<2;A++)x(.56,2.09,A*.23,.07,1.34,.07,ee).rotation.z=-.54;for(let A=0;A<4;A++)x(A*.32-.5,1.68,.4,.19,.13,.15,2463836)}else if(d===3){x(0,.31,0,2,.39,1.52,2463836,.19),x(-.34,.89,0,1.21,1.12,1.23,xt,.47),_(.89,.61);for(let A=0;A<3;A++)x(.41+.18*A,.9,.05,.33,1.14,.93,16759860,.16).rotation.z=-.33;for(let A=0;A<5;A++)x(-.57+A*.14,1.44,.1,.09,.07,.16,ee)}else if(d===4){x(0,.82,0,1.68,1.58,1.57,9095490,.59),x(0,1.53,0,1.15,.27,1.13,xt,.12),x(.21,1.96,0,.1,.92,.11,14891316).rotation.z=-.36,_(.89,.79);for(let A=0;A<5;A++){let R=A*1.257;x(-.48+.17*Math.cos(R),1.67+.17*Math.sin(R),.45,.21,.22,.12,16740781,.08)}}else{x(0,.89,0,1.28,1.72,1.19,15104034,.19),x(0,1.59,0,1.3,.28,1.22,xt),x(0,1.8,0,1.5,.14,1.39,2463836),x(-.24,2,0,.15,.82,.15,wt).rotation.z=.21;for(let A=0;A<5;A++)x(A*.22-.44,.22+A%2*.12,.58,.17,.17,.1,wt,.07);_(1,.61)}return y},p=function(d,y){let x=add(fe,"button","\u{1F353}","berryPick");add(x,"small","take me"),x.title="Double tap \xB7 Thai surprise \xB7 2 min";let _=0,A;for(let R of["pointerdown","pointerup","pointercancel","click","dblclick"])x.addEventListener(R,L=>{if(L.stopPropagation(),R==="pointerdown"&&(A=L),R==="pointercancel"&&(A=null),R==="click"&&L.detail===0)return m();if(R!=="pointerup"||!A||!L.isPrimary||L.button!==0||Math.hypot(L.clientX-A.clientX,L.clientY-A.clientY)>14)return;let O=performance.now();_&&O-_<570?(_=0,m()):_=O});o.push({btn:x,x:d,z:y})},v=function(d){for(let[y,x]of d){let _=6,A;for(let R of ln){let L=Math.hypot(R.x-y,R.z-x);L<_&&R.links?.length&&(_=L,A=R)}A&&p(A.x,A.z)}},e=["Bangkok Tuk-Tuk","Golden Buddha","Tom Yum Noodles","Mango Sticky Rice","Young Coconut","Thai Milk Tea"],a=[],o=[],l=[],c=new Map,h={},f=!1;window.berrySync=d=>{h=d};let u=add(jt,"div","","berryTimer");u.hidden=!0;async function m(){if(!f){if(!ne())return Ft.toast("Open your personal link to transform");f=!0;try{if(await ve("berry")){let d=h[De()];if(!d)return;Rn&&Kt("pause").click(),Ml(),Ft.toast("\u{1F353} "+e[d.type]+" \xB7 2 min")}}finally{f=!1}}}v([[-10,3],[6,2],[18,-9],[-21,14],[11,18],[-81,0],[-60,1],[-72,18],[-48,-16],[47,1],[63,-4],[76,13],[91,-14],[119,9],[143,6],[154,-13],[132,22],[-18,29],[12,33],[38,29],[135,51],[-154,2],[-129,3],[-112,15],[-145,-15],...[-325,-303,-278,-253,-231,-206,-185].map(d=>[d,24]),[-42,95],[-16,114],[9,120],[31,126],[46,108],[-3,135],...[-79,-105,-130,-157,-183,-210,-237,-264,-292,-320].map((d,y)=>[d,y%2?113:120])]);let g=!1;window.berryFrame=()=>{!g&&Li.get("90,106.5")?.tw&&(g=!0,v([[78,103],[98,109],[122,102],[148,119],[83,140],[112,156],[144,170]]));for(let{btn:x,x:_,z:A}of o){let[R,L]=li(_,.15,A),O=R<0||L<0||R>100||L>100;x.hidden!==O&&(x.hidden=O),O||Mn(x,_,.15,A)}let d=ke(),y=h[De()];if(u.hidden=!y||y.end<=d,!u.hidden){let x=Math.ceil((y.end-d)/1e3),_="\u{1F353} "+e[y.type]+" "+Math.floor(x/60)+":"+String(x%60).padStart(2,"0");u.textContent!==_&&(u.textContent=_)}for(let[x,_]of c)(!(h[x]?.end>d)||h[x].type!==_.type)&&(_.g.removeFromParent(),c.delete(x));for(let[x,_]of Object.entries(h)){if(_.end<=d)continue;let A=Vi(x);if(!A||A.liveRoom||!A.root.visible)continue;let R=c.get(x);if(!R){let O=(a[_.type]??=r(_.type)).clone();A.root.add(O),c.set(x,R={g:O,type:_.type})}let L=R.g;L.visible=!0,L.position.y=A.body.position.y+.07+.065*Math.sin(d*.006),L.rotation.y=.3*Math.sin(d*.003),L.scale.setScalar(A.body.scale.x),l.push([A.body,A.body.visible,L]),A.body.visible=!1}},window.berryRestore=()=>{for(let[d,y,x]of l)d.visible=y,x.visible=!1;l.length=0}}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
