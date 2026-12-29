(()=>{var Qd=0,wf=1,tp=2;var Pu=1,ep=2,Ji=3,Ts=0,Wn=1,ei=2,Ss=0,Lr=1,Tf=2,Ef=3,Af=4,np=5,$s=100,ip=101,sp=102,rp=103,op=104,ap=200,lp=201,cp=202,hp=203,lc=204,cc=205,fp=206,up=207,dp=208,pp=209,mp=210,gp=211,xp=212,yp=213,_p=214,hc=0,fc=1,uc=2,Fr=3,dc=4,pc=5,mc=6,gc=7,Lu=0,vp=1,Mp=2,ws=0,bp=1,Sp=2,wp=3,Tp=4,Ep=5,Ap=6,Cp=7;var Du=300,Or=301,kr=302,xc=303,yc=304,tl=306,_c=1e3,tr=1001,vc=1002,bi=1003,Rp=1004;var oa=1005;var Li=1006,Cl=1007;var er=1008;var es=1009,Nu=1010,Uu=1011,To=1012,Dh=1013,nr=1014,Ki=1015,Fo=1016,Nh=1017,Uh=1018,zr=1020,Fu=35902,Ou=1021,ku=1022,Mi=1023,zu=1024,Bu=1025,Dr=1026,Br=1027,Vu=1028,Fh=1029,Hu=1030,Oh=1031;var kh=1033,Pa=33776,La=33777,Da=33778,Na=33779,Mc=35840,bc=35841,Sc=35842,wc=35843,Tc=36196,Ec=37492,Ac=37496,Cc=37808,Rc=37809,Ic=37810,Pc=37811,Lc=37812,Dc=37813,Nc=37814,Uc=37815,Fc=37816,Oc=37817,kc=37818,zc=37819,Bc=37820,Vc=37821,Ua=36492,Hc=36494,Gc=36495,Gu=36283,Wc=36284,Xc=36285,qc=36286;var Fa=2300,Yc=2301,Rl=2302,Cf=2400,Rf=2401,If=2402;var Ip=3200,Pp=3201;var Wu=0,Lp=1,Ms="",Ln="srgb",Jr="srgb-linear",el="linear",Ge="srgb";var xr=7680;var Pf=519,Dp=512,Np=513,Up=514,Xu=515,Fp=516,Op=517,kp=518,zp=519,Lf=35044;var Df="300 es",Qi=2e3,Oa=2001,Es=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,jc=180/Math.PI;function Oo(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[e&255]+In[e>>8&255]+In[e>>16&255]+In[e>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[n&63|128]+In[n>>8&255]+"-"+In[n>>16&255]+In[n>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function Dn(e,t,n){return Math.max(t,Math.min(n,e))}function Bp(e,t){return(e%t+t)%t}function Pl(e,t,n){return(1-n)*e+n*t}function mo(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Gn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var se=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xe=class e{constructor(t,n,i,s,r,a,o,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c)}set(t,n,i,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],p=i[5],m=i[8],y=s[0],g=s[3],d=s[6],x=s[1],_=s[4],v=s[7],k=s[2],P=s[5],F=s[8];return r[0]=a*y+o*x+l*k,r[3]=a*g+o*_+l*P,r[6]=a*d+o*v+l*F,r[1]=c*y+f*x+h*k,r[4]=c*g+f*_+h*P,r[7]=c*d+f*v+h*F,r[2]=u*y+p*x+m*k,r[5]=u*g+p*_+m*P,r[8]=u*d+p*v+m*F,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*a*f-n*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,p=c*r-a*l,m=n*h+i*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=h*y,t[1]=(s*c-f*i)*y,t[2]=(o*i-s*a)*y,t[3]=u*y,t[4]=(f*n-s*l)*y,t[5]=(s*r-o*n)*y,t[6]=p*y,t[7]=(i*l-c*n)*y,t[8]=(a*n-i*r)*y,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(Ll.makeScale(t,n)),this}rotate(t){return this.premultiply(Ll.makeRotation(-t)),this}translate(t,n){return this.premultiply(Ll.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new xe;function qu(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ka(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Vp(){let e=ka("canvas");return e.style.display="block",e}var Nf={};function vo(e){e in Nf||(Nf[e]=!0,console.warn(e))}function Hp(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function Gp(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wp(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Le={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===Ge&&(e.r=ts(e.r),e.g=ts(e.g),e.b=ts(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Ge&&(e.r=Nr(e.r),e.g=Nr(e.g),e.b=Nr(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===Ms?el:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function ts(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Nr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Uf=[.64,.33,.3,.6,.15,.06],Ff=[.2126,.7152,.0722],Of=[.3127,.329],kf=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zf=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Le.define({[Jr]:{primaries:Uf,whitePoint:Of,transfer:el,toXYZ:kf,fromXYZ:zf,luminanceCoefficients:Ff,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:Uf,whitePoint:Of,transfer:Ge,toXYZ:kf,fromXYZ:zf,luminanceCoefficients:Ff,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}});var yr,Zc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yr===void 0&&(yr=ka("canvas")),yr.width=t.width,yr.height=t.height;let i=yr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=yr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=ka("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ts(n[i]/255)*255):n[i]=ts(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xp=0,za=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Oo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dl(s[a].image)):r.push(Dl(s[a]))}else r=Dl(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function Dl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Zc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qp=0,ni=class e extends Es{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=tr,s=tr,r=Li,a=er,o=Mi,l=es,c=e.DEFAULT_ANISOTROPY,f=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Oo(),this.name="",this.source=new za(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _c:t.x=t.x-Math.floor(t.x);break;case tr:t.x=t.x<0?0:1;break;case vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _c:t.y=t.y-Math.floor(t.y);break;case tr:t.y=t.y<0?0:1;break;case vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Du;ni.DEFAULT_ANISOTROPY=1;var nn=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],p=l[5],m=l[9],y=l[2],g=l[6],d=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,v=(p+1)/2,k=(d+1)/2,P=(f+u)/4,F=(h+y)/4,B=(m+g)/4;return _>v&&_>k?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=P/i,r=F/i):v>k?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=P/s,r=B/s):k<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),i=F/r,s=B/r),this.set(i,s,r,n),this}let x=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(u-f)*(u-f));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-y)/x,this.z=(u-f)/x,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends Es{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new nn(0,0,t,n),this.scissorTest=!1,this.viewport=new nn(0,0,t,n);let s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ni(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);return this.texture.source=new za(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ns=class extends Jc{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Ba=class extends ni{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends ni{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],u=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(o===0){t[n+0]=l,t[n+1]=c,t[n+2]=f,t[n+3]=h;return}if(o===1){t[n+0]=u,t[n+1]=p,t[n+2]=m,t[n+3]=y;return}if(h!==y||l!==u||c!==p||f!==m){let g=1-o,d=l*u+c*p+f*m+h*y,x=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let k=Math.sqrt(_),P=Math.atan2(k,d*x);g=Math.sin(g*P)/k,o=Math.sin(o*P)/k}let v=o*x;if(l=l*g+u*v,c=c*g+p*v,f=f*g+m*v,h=h*g+y*v,g===1-o){let k=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=k,c*=k,f*=k,h*=k}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=h}static multiplyQuaternionsFlat(t,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return t[n]=o*m+f*h+l*p-c*u,t[n+1]=l*m+f*u+c*h-o*p,t[n+2]=c*m+f*p+o*u-l*h,t[n+3]=f*m-o*h-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),h=o(r/2),u=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*p*m,this._y=c*p*h-u*f*m,this._z=c*f*m+u*p*h,this._w=c*f*h-u*p*m;break;case"YXZ":this._x=u*f*h+c*p*m,this._y=c*p*h-u*f*m,this._z=c*f*m-u*p*h,this._w=c*f*h+u*p*m;break;case"ZXY":this._x=u*f*h-c*p*m,this._y=c*p*h+u*f*m,this._z=c*f*m+u*p*h,this._w=c*f*h-u*p*m;break;case"ZYX":this._x=u*f*h-c*p*m,this._y=c*p*h+u*f*m,this._z=c*f*m-u*p*h,this._w=c*f*h+u*p*m;break;case"YZX":this._x=u*f*h+c*p*m,this._y=c*p*h+u*f*m,this._z=c*f*m-u*p*h,this._w=c*f*h-u*p*m;break;case"XZY":this._x=u*f*h-c*p*m,this._y=c*p*h-u*f*m,this._z=c*f*m+u*p*h,this._w=c*f*h+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],f=n[6],h=n[10],u=i+o+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Dn(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),h=Math.sin((1-n)*f)/c,u=Math.sin(n*f)/c;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Bf.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Bf.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),f=2*(o*n-r*s),h=2*(r*i-a*n);return this.x=n+l*c+a*h-o*f,this.y=i+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Nl.copy(this).projectOnVector(t),this.sub(Nl)}reflect(t){return this.sub(Nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new Q,Bf=new As,ir=class{constructor(t=new Q(1/0,1/0,1/0),n=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(yi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(yi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=yi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),aa.copy(i.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(go),la.subVectors(this.max,go),_r.subVectors(t.a,go),vr.subVectors(t.b,go),Mr.subVectors(t.c,go),ms.subVectors(vr,_r),gs.subVectors(Mr,vr),Ws.subVectors(_r,Mr);let n=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Ws.z,Ws.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Ws.z,0,-Ws.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Ws.y,Ws.x,0];return!Ul(n,_r,vr,Mr,la)||(n=[1,0,0,0,1,0,0,0,1],!Ul(n,_r,vr,Mr,la))?!1:(ca.crossVectors(ms,gs),n=[ca.x,ca.y,ca.z],Ul(n,_r,vr,Mr,la))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xi=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],yi=new Q,aa=new ir,_r=new Q,vr=new Q,Mr=new Q,ms=new Q,gs=new Q,Ws=new Q,go=new Q,la=new Q,ca=new Q,Xs=new Q;function Ul(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Xs.fromArray(e,r);let o=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),l=t.dot(Xs),c=n.dot(Xs),f=i.dot(Xs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Yp=new ir,xo=new Q,Fl=new Q,Vr=class{constructor(t=new Q,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):Yp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);let n=xo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(xo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(Fl)),this.expandByPoint(xo.copy(t.center).sub(Fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qi=new Q,Ol=new Q,ha=new Q,xs=new Q,kl=new Q,fa=new Q,zl=new Q,Eo=class{constructor(t=new Q,n=new Q(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=qi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,n),qi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Ol.copy(t).add(n).multiplyScalar(.5),ha.copy(n).sub(t).normalize(),xs.copy(this.origin).sub(Ol);let r=t.distanceTo(n)*.5,a=-this.direction.dot(ha),o=xs.dot(this.direction),l=-xs.dot(ha),c=xs.lengthSq(),f=Math.abs(1-a*a),h,u,p,m;if(f>0)if(h=a*l-o,u=a*o-l,m=r*f,h>=0)if(u>=-m)if(u<=m){let y=1/f;h*=y,u*=y,p=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ol).addScaledVector(ha,u),p}intersectSphere(t,n){qi.subVectors(t.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,n,i,s,r){kl.subVectors(n,t),fa.subVectors(i,t),zl.crossVectors(kl,fa);let a=this.direction.dot(zl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xs.subVectors(this.origin,t);let l=o*this.direction.dot(fa.crossVectors(xs,fa));if(l<0)return null;let c=o*this.direction.dot(kl.cross(xs));if(c<0||l+c>a)return null;let f=-o*xs.dot(zl);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class e{constructor(t,n,i,s,r,a,o,l,c,f,h,u,p,m,y,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c,f,h,u,p,m,y,g)}set(t,n,i,s,r,a,o,l,c,f,h,u,p,m,y,g){let d=this.elements;return d[0]=t,d[4]=n,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=f,d[10]=h,d[14]=u,d[3]=p,d[7]=m,d[11]=y,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/br.setFromMatrixColumn(t,0).length(),r=1/br.setFromMatrixColumn(t,1).length(),a=1/br.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,p=a*h,m=o*f,y=o*h;n[0]=l*f,n[4]=-l*h,n[8]=c,n[1]=p+m*c,n[5]=u-y*c,n[9]=-o*l,n[2]=y-u*c,n[6]=m+p*c,n[10]=a*l}else if(t.order==="YXZ"){let u=l*f,p=l*h,m=c*f,y=c*h;n[0]=u+y*o,n[4]=m*o-p,n[8]=a*c,n[1]=a*h,n[5]=a*f,n[9]=-o,n[2]=p*o-m,n[6]=y+u*o,n[10]=a*l}else if(t.order==="ZXY"){let u=l*f,p=l*h,m=c*f,y=c*h;n[0]=u-y*o,n[4]=-a*h,n[8]=m+p*o,n[1]=p+m*o,n[5]=a*f,n[9]=y-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(t.order==="ZYX"){let u=a*f,p=a*h,m=o*f,y=o*h;n[0]=l*f,n[4]=m*c-p,n[8]=u*c+y,n[1]=l*h,n[5]=y*c+u,n[9]=p*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,m=o*l,y=o*c;n[0]=l*f,n[4]=y-u*h,n[8]=m*h+p,n[1]=h,n[5]=a*f,n[9]=-o*f,n[2]=-c*f,n[6]=p*h+m,n[10]=u-y*h}else if(t.order==="XZY"){let u=a*l,p=a*c,m=o*l,y=o*c;n[0]=l*f,n[4]=-h,n[8]=c*f,n[1]=u*h+y,n[5]=a*f,n[9]=p*h-m,n[2]=m*h-p,n[6]=o*f,n[10]=y*h+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jp,t,Zp)}lookAt(t,n,i){let s=this.elements;return Kn.subVectors(t,n),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),ys.crossVectors(i,Kn),ys.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),ys.crossVectors(i,Kn)),ys.normalize(),ua.crossVectors(Kn,ys),s[0]=ys.x,s[4]=ua.x,s[8]=Kn.x,s[1]=ys.y,s[5]=ua.y,s[9]=Kn.y,s[2]=ys.z,s[6]=ua.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],p=i[13],m=i[2],y=i[6],g=i[10],d=i[14],x=i[3],_=i[7],v=i[11],k=i[15],P=s[0],F=s[4],B=s[8],b=s[12],S=s[1],N=s[5],et=s[9],w=s[13],R=s[2],W=s[6],V=s[10],it=s[14],ot=s[3],wt=s[7],Nt=s[11],Ht=s[15];return r[0]=a*P+o*S+l*R+c*ot,r[4]=a*F+o*N+l*W+c*wt,r[8]=a*B+o*et+l*V+c*Nt,r[12]=a*b+o*w+l*it+c*Ht,r[1]=f*P+h*S+u*R+p*ot,r[5]=f*F+h*N+u*W+p*wt,r[9]=f*B+h*et+u*V+p*Nt,r[13]=f*b+h*w+u*it+p*Ht,r[2]=m*P+y*S+g*R+d*ot,r[6]=m*F+y*N+g*W+d*wt,r[10]=m*B+y*et+g*V+d*Nt,r[14]=m*b+y*w+g*it+d*Ht,r[3]=x*P+_*S+v*R+k*ot,r[7]=x*F+_*N+v*W+k*wt,r[11]=x*B+_*et+v*V+k*Nt,r[15]=x*b+_*w+v*it+k*Ht,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],p=t[14],m=t[3],y=t[7],g=t[11],d=t[15];return m*(+r*l*h-s*c*h-r*o*u+i*c*u+s*o*p-i*l*p)+y*(+n*l*p-n*c*u+r*a*u-s*a*p+s*c*f-r*l*f)+g*(+n*c*h-n*o*p-r*a*h+i*a*p+r*o*f-i*c*f)+d*(-s*o*f-n*l*h+n*o*u+s*a*h-i*a*u+i*l*f)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],p=t[11],m=t[12],y=t[13],g=t[14],d=t[15],x=h*g*c-y*u*c+y*l*p-o*g*p-h*l*d+o*u*d,_=m*u*c-f*g*c-m*l*p+a*g*p+f*l*d-a*u*d,v=f*y*c-m*h*c+m*o*p-a*y*p-f*o*d+a*h*d,k=m*h*l-f*y*l-m*o*u+a*y*u+f*o*g-a*h*g,P=n*x+i*_+s*v+r*k;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return t[0]=x*F,t[1]=(y*u*r-h*g*r-y*s*p+i*g*p+h*s*d-i*u*d)*F,t[2]=(o*g*r-y*l*r+y*s*c-i*g*c-o*s*d+i*l*d)*F,t[3]=(h*l*r-o*u*r-h*s*c+i*u*c+o*s*p-i*l*p)*F,t[4]=_*F,t[5]=(f*g*r-m*u*r+m*s*p-n*g*p-f*s*d+n*u*d)*F,t[6]=(m*l*r-a*g*r-m*s*c+n*g*c+a*s*d-n*l*d)*F,t[7]=(a*u*r-f*l*r+f*s*c-n*u*c-a*s*p+n*l*p)*F,t[8]=v*F,t[9]=(m*h*r-f*y*r-m*i*p+n*y*p+f*i*d-n*h*d)*F,t[10]=(a*y*r-m*o*r+m*i*c-n*y*c-a*i*d+n*o*d)*F,t[11]=(f*o*r-a*h*r-f*i*c+n*h*c+a*i*p-n*o*p)*F,t[12]=k*F,t[13]=(f*y*s-m*h*s+m*i*u-n*y*u-f*i*g+n*h*g)*F,t[14]=(m*o*s-a*y*s-m*i*l+n*y*l+a*i*g-n*o*g)*F,t[15]=(a*h*s-f*o*s+f*i*l-n*h*l-a*i*u+n*o*u)*F,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,f=a+a,h=o+o,u=r*c,p=r*f,m=r*h,y=a*f,g=a*h,d=o*h,x=l*c,_=l*f,v=l*h,k=i.x,P=i.y,F=i.z;return s[0]=(1-(y+d))*k,s[1]=(p+v)*k,s[2]=(m-_)*k,s[3]=0,s[4]=(p-v)*P,s[5]=(1-(u+d))*P,s[6]=(g+x)*P,s[7]=0,s[8]=(m+_)*F,s[9]=(g-x)*F,s[10]=(1-(u+y))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,r=br.set(s[0],s[1],s[2]).length(),a=br.set(s[4],s[5],s[6]).length(),o=br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_i.copy(this);let c=1/r,f=1/a,h=1/o;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=f,_i.elements[5]*=f,_i.elements[6]*=f,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,n.setFromRotationMatrix(_i),i.x=r,i.y=a,i.z=o,this}makePerspective(t,n,i,s,r,a,o=Qi){let l=this.elements,c=2*r/(n-t),f=2*r/(i-s),h=(n+t)/(n-t),u=(i+s)/(i-s),p,m;if(o===Qi)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Oa)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,r,a,o=Qi){let l=this.elements,c=1/(n-t),f=1/(i-s),h=1/(a-r),u=(n+t)*c,p=(i+s)*f,m,y;if(o===Qi)m=(a+r)*h,y=-2*h;else if(o===Oa)m=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},br=new Q,_i=new We,jp=new Q(0,0,0),Zp=new Q(1,1,1),ys=new Q,ua=new Q,Kn=new Q,Vf=new We,Hf=new As,Di=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(Dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Vf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vf,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jp=0,Gf=new Q,Sr=new As,Yi=new We,da=new Q,yo=new Q,$p=new Q,Kp=new As,Wf=new Q(1,0,0),Xf=new Q(0,1,0),qf=new Q(0,0,1),Yf={type:"added"},Qp={type:"removed"},wr={type:"childadded",child:null},Bl={type:"childremoved",child:null},Nn=class e extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Oo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Q,n=new Di,i=new As,s=new Q(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new xe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Sr.setFromAxisAngle(t,n),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,n){return Sr.setFromAxisAngle(t,n),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(Wf,t)}rotateY(t){return this.rotateOnAxis(Xf,t)}rotateZ(t){return this.rotateOnAxis(qf,t)}translateOnAxis(t,n){return Gf.copy(t).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Wf,t)}translateY(t){return this.translateOnAxis(Xf,t)}translateZ(t){return this.translateOnAxis(qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?da.copy(t):da.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(yo,da,this.up):Yi.lookAt(da,yo,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(Yi),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yf),wr.child=t,this.dispatchEvent(wr),wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Qp),Bl.child=t,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yf),wr.child=t,this.dispatchEvent(wr),wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,t,$p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(n){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Nn.DEFAULT_UP=new Q(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new Q,ji=new Q,Vl=new Q,Zi=new Q,Tr=new Q,Er=new Q,jf=new Q,Hl=new Q,Gl=new Q,Wl=new Q,Xl=new nn,ql=new nn,Yl=new nn,Ks=class e{constructor(t=new Q,n=new Q,i=new Q){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),vi.subVectors(t,n),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){vi.subVectors(s,n),ji.subVectors(i,n),Vl.subVectors(t,n);let a=vi.dot(vi),o=vi.dot(ji),l=vi.dot(Vl),c=ji.dot(ji),f=ji.dot(Vl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,p=(c*l-o*f)*u,m=(a*f-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,n,i,s,r,a,o,l){return this.getBarycoord(t,n,i,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(t,n,i,s,r,a){return Xl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),Xl.fromBufferAttribute(t,n),ql.fromBufferAttribute(t,i),Yl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xl,r.x),a.addScaledVector(ql,r.y),a.addScaledVector(Yl,r.z),a}static isFrontFacing(t,n,i,s){return vi.subVectors(i,n),ji.subVectors(t,n),vi.cross(ji).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),vi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,a,o;Tr.subVectors(s,i),Er.subVectors(r,i),Hl.subVectors(t,i);let l=Tr.dot(Hl),c=Er.dot(Hl);if(l<=0&&c<=0)return n.copy(i);Gl.subVectors(t,s);let f=Tr.dot(Gl),h=Er.dot(Gl);if(f>=0&&h<=f)return n.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),n.copy(i).addScaledVector(Tr,a);Wl.subVectors(t,r);let p=Tr.dot(Wl),m=Er.dot(Wl);if(m>=0&&p<=m)return n.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(Er,o);let g=f*m-p*h;if(g<=0&&h-f>=0&&p-m>=0)return jf.subVectors(r,s),o=(h-f)/(h-f+(p-m)),n.copy(s).addScaledVector(jf,o);let d=1/(g+y+u);return a=y*d,o=u*d,n.copy(i).addScaledVector(Tr,a).addScaledVector(Er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},pa={h:0,s:0,l:0};function jl(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Ce=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=Le.workingColorSpace){return this.r=t,this.g=n,this.b=i,Le.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=Le.workingColorSpace){if(t=Bp(t,1),n=Dn(n,0,1),i=Dn(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=jl(a,r,t+1/3),this.g=jl(a,r,t),this.b=jl(a,r,t-1/3)}return Le.toWorkingColorSpace(this,s),this}setStyle(t,n=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Ln){let i=Yu[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return Le.fromWorkingColorSpace(Pn.copy(this),t),Math.round(Dn(Pn.r*255,0,255))*65536+Math.round(Dn(Pn.g*255,0,255))*256+Math.round(Dn(Pn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Le.workingColorSpace){Le.fromWorkingColorSpace(Pn.copy(this),n);let i=Pn.r,s=Pn.g,r=Pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=Le.workingColorSpace){return Le.fromWorkingColorSpace(Pn.copy(this),n),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=Ln){Le.fromWorkingColorSpace(Pn.copy(this),t);let n=Pn.r,i=Pn.g,s=Pn.b;return t!==Ln?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(_s),this.setHSL(_s.h+t,_s.s+n,_s.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(_s),t.getHSL(pa);let i=Pl(_s.h,pa.h,n),s=Pl(_s.s,pa.s,n),r=Pl(_s.l,pa.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Ce;Ce.NAMES=Yu;var tm=0,Cs=class extends Es{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Oo(),this.name="",this.blending=Lr,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(i.blending=this.blending),this.side!==Ts&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lc&&(i.blendSrc=this.blendSrc),this.blendDst!==cc&&(i.blendDst=this.blendDst),this.blendEquation!==$s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bn=class extends Cs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var cn=new Q,ma=new se,Xn=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Lf,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ma.fromBufferAttribute(this,n),ma.applyMatrix3(t),this.setXY(n,ma.x,ma.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)cn.fromBufferAttribute(this,n),cn.applyMatrix3(t),this.setXYZ(n,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)cn.fromBufferAttribute(this,n),cn.applyMatrix4(t),this.setXYZ(n,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)cn.fromBufferAttribute(this,n),cn.applyNormalMatrix(t),this.setXYZ(n,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)cn.fromBufferAttribute(this,n),cn.transformDirection(t),this.setXYZ(n,cn.x,cn.y,cn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=mo(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Gn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=mo(n,this.array)),n}setX(t,n){return this.normalized&&(n=Gn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=mo(n,this.array)),n}setY(t,n){return this.normalized&&(n=Gn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=mo(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Gn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=mo(n,this.array)),n}setW(t,n){return this.normalized&&(n=Gn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Gn(n,this.array),i=Gn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=Gn(n,this.array),i=Gn(i,this.array),s=Gn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=Gn(n,this.array),i=Gn(i,this.array),s=Gn(s,this.array),r=Gn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lf&&(t.usage=this.usage),t}};var Va=class extends Xn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Ha=class extends Xn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Re=class extends Xn{constructor(t,n,i){super(new Float32Array(t),n,i)}},em=0,li=new We,Zl=new Nn,Ar=new Q,Qn=new ir,_o=new ir,Mn=new Q,hn=class e extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Oo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qu(t)?Ha:Va)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new xe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,n,i){return li.makeTranslation(t,n,i),this.applyMatrix4(li),this}scale(t,n,i){return li.makeScale(t,n,i),this.applyMatrix4(li),this}lookAt(t){return Zl.lookAt(t),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(i,3))}else{for(let i=0,s=n.count;i<s;i++){let r=t[i];n.setXYZ(i,r.x,r.y,r.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];_o.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(Qn.min,_o.min),Qn.expandByPoint(Mn),Mn.addVectors(Qn.max,_o.max),Qn.expandByPoint(Mn)):(Qn.expandByPoint(_o.min),Qn.expandByPoint(_o.max))}Qn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Mn));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Mn.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(t,c),Mn.add(Ar)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let B=0;B<i.count;B++)o[B]=new Q,l[B]=new Q;let c=new Q,f=new Q,h=new Q,u=new se,p=new se,m=new se,y=new Q,g=new Q;function d(B,b,S){c.fromBufferAttribute(i,B),f.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),u.fromBufferAttribute(r,B),p.fromBufferAttribute(r,b),m.fromBufferAttribute(r,S),f.sub(c),h.sub(c),p.sub(u),m.sub(u);let N=1/(p.x*m.y-m.x*p.y);isFinite(N)&&(y.copy(f).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(N),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-m.x).multiplyScalar(N),o[B].add(y),o[b].add(y),o[S].add(y),l[B].add(g),l[b].add(g),l[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let B=0,b=x.length;B<b;++B){let S=x[B],N=S.start,et=S.count;for(let w=N,R=N+et;w<R;w+=3)d(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let _=new Q,v=new Q,k=new Q,P=new Q;function F(B){k.fromBufferAttribute(s,B),P.copy(k);let b=o[B];_.copy(b),_.sub(k.multiplyScalar(k.dot(b))).normalize(),v.crossVectors(P,b);let N=v.dot(l[B])<0?-1:1;a.setXYZW(B,_.x,_.y,_.z,N)}for(let B=0,b=x.length;B<b;++B){let S=x[B],N=S.start,et=S.count;for(let w=N,R=N+et;w<R;w+=3)F(t.getX(w+0)),F(t.getX(w+1)),F(t.getX(w+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new Q,r=new Q,a=new Q,o=new Q,l=new Q,c=new Q,f=new Q,h=new Q;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(n,m),r.fromBufferAttribute(n,y),a.fromBufferAttribute(n,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=n.count;u<p;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Mn.fromBufferAttribute(t,n),Mn.normalize(),t.setXYZ(n,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),p=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*f;for(let d=0;d<f;d++)u[m++]=c[p++]}return new Xn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],p=t(u,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let p=c[h];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(n));let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zf=new We,qs=new Eo,ga=new Vr,Jf=new Q,xa=new Q,ya=new Q,_a=new Q,Jl=new Q,va=new Q,$f=new Q,Ma=new Q,ze=class extends Nn{constructor(t=new hn,n=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],h=r[l];f!==0&&(Jl.fromBufferAttribute(h,t),a?va.addScaledVector(Jl,f):va.addScaledVector(Jl.sub(n),f))}n.add(va)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(ga.containsPoint(qs.origin)===!1&&(qs.intersectSphere(ga,Jf)===null||qs.origin.distanceToSquared(Jf)>(t.far-t.near)**2))&&(Zf.copy(r).invert(),qs.copy(t.ray).applyMatrix4(Zf),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,qs)))}_computeIntersections(t,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,k=_;v<k;v+=3){let P=o.getX(v),F=o.getX(v+1),B=o.getX(v+2);s=ba(this,d,t,i,c,f,h,P,F,B),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=m,d=y;g<d;g+=3){let x=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);s=ba(this,a,t,i,c,f,h,x,_,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,k=_;v<k;v+=3){let P=v,F=v+1,B=v+2;s=ba(this,d,t,i,c,f,h,P,F,B),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,d=y;g<d;g+=3){let x=g,_=g+1,v=g+2;s=ba(this,a,t,i,c,f,h,x,_,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function nm(e,t,n,i,s,r,a,o){let l;if(t.side===Wn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ts,o),l===null)return null;Ma.copy(o),Ma.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ma);return c<n.near||c>n.far?null:{distance:c,point:Ma.clone(),object:e}}function ba(e,t,n,i,s,r,a,o,l,c){e.getVertexPosition(o,xa),e.getVertexPosition(l,ya),e.getVertexPosition(c,_a);let f=nm(e,t,n,i,xa,ya,_a,$f);if(f){let h=new Q;Ks.getBarycoord($f,xa,ya,_a,h),s&&(f.uv=Ks.getInterpolatedAttribute(s,o,l,c,h,new se)),r&&(f.uv1=Ks.getInterpolatedAttribute(r,o,l,c,h,new se)),a&&(f.normal=Ks.getInterpolatedAttribute(a,o,l,c,h,new Q),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Q,materialIndex:0};Ks.getNormal(xa,ya,_a,u.normal),f.face=u,f.barycoord=h}return f}var ci=class e extends hn{constructor(t=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,p=0;m("z","y","x",-1,-1,i,n,t,a,r,0),m("z","y","x",1,-1,i,n,-t,a,r,1),m("x","z","y",1,1,t,i,n,s,a,2),m("x","z","y",1,-1,t,i,-n,s,a,3),m("x","y","z",1,-1,t,n,i,s,r,4),m("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(h,2));function m(y,g,d,x,_,v,k,P,F,B,b){let S=v/F,N=k/B,et=v/2,w=k/2,R=P/2,W=F+1,V=B+1,it=0,ot=0,wt=new Q;for(let Nt=0;Nt<V;Nt++){let Ht=Nt*N-w;for(let le=0;le<W;le++){let me=le*S-et;wt[y]=me*x,wt[g]=Ht*_,wt[d]=R,c.push(wt.x,wt.y,wt.z),wt[y]=0,wt[g]=0,wt[d]=P>0?1:-1,f.push(wt.x,wt.y,wt.z),h.push(le/F),h.push(1-Nt/B),it+=1}}for(let Nt=0;Nt<B;Nt++)for(let Ht=0;Ht<F;Ht++){let le=u+Ht+W*Nt,me=u+Ht+W*(Nt+1),vt=u+(Ht+1)+W*(Nt+1),nt=u+(Ht+1)+W*Nt;l.push(le,me,nt),l.push(me,vt,nt),ot+=6}o.addGroup(p,ot,b),p+=ot,u+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function zn(e){let t={};for(let n=0;n<e.length;n++){let i=Hr(e[n]);for(let s in i)t[s]=i[s]}return t}function im(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ju(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var sm={clone:Hr,merge:zn},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends Cs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hr(t.uniforms),this.uniformsGroups=im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Ga=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Qi}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vs=new Q,Kf=new se,Qf=new se,ti=class extends Ga{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=jc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jc*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,n){return this.getViewBounds(t,Kf,Qf),n.subVectors(Qf,Kf)}setViewOffset(t,n,i,s,r,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Il*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Cr=-90,Rr=1,Kc=class extends Nn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(Cr,Rr,t,n);s.layers=this.layers,this.add(s);let r=new ti(Cr,Rr,t,n);r.layers=this.layers,this.add(r);let a=new ti(Cr,Rr,t,n);a.layers=this.layers,this.add(a);let o=new ti(Cr,Rr,t,n);o.layers=this.layers,this.add(o);let l=new ti(Cr,Rr,t,n);l.layers=this.layers,this.add(l);let c=new ti(Cr,Rr,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(t===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,a),t.setRenderTarget(i,2,s),t.render(n,o),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(n,f),t.setRenderTarget(h,u,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wa=class extends ni{constructor(t,n,i,s,r,a,o,l,c,f){t=t!==void 0?t:[],n=n!==void 0?n:Or,super(t,n,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qc=class extends ns{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wa(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Li}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:Ss});r.uniforms.tEquirect.value=n;let a=new ze(s,r),o=n.minFilter;return n.minFilter===er&&(n.minFilter=Li),new Kc(1,10,this).update(t,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,n,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(r)}},$l=new Q,am=new Q,lm=new xe,$i=class{constructor(t=new Q(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=$l.subVectors(i,n).cross(am.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta($l),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||lm.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ys=new Vr,Sa=new Q,Co=class{constructor(t=new $i,n=new $i,i=new $i,s=new $i,r=new $i,a=new $i){this.planes=[t,n,i,s,r,a]}set(t,n,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Qi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],f=s[5],h=s[6],u=s[7],p=s[8],m=s[9],y=s[10],g=s[11],d=s[12],x=s[13],_=s[14],v=s[15];if(i[0].setComponents(l-r,u-c,g-p,v-d).normalize(),i[1].setComponents(l+r,u+c,g+p,v+d).normalize(),i[2].setComponents(l+a,u+f,g+m,v+x).normalize(),i[3].setComponents(l-a,u-f,g-m,v-x).normalize(),i[4].setComponents(l-o,u-h,g-y,v-_).normalize(),n===Qi)i[5].setComponents(l+o,u+h,g+y,v+_).normalize();else if(n===Oa)i[5].setComponents(o,h,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){return Ys.center.set(0,0,0),Ys.radius=.7071067811865476,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Sa.x=s.normal.x>0?t.max.x:t.min.x,Sa.y=s.normal.y>0?t.max.y:t.min.y,Sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Zu(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function cm(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,h=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let f=l.array,h=l.updateRanges;if(e.bindBuffer(c,o),h.length===0)e.bufferSubData(c,0,f);else{h.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<h.length;p++){let m=h[u],y=h[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,h[u]=y)}h.length=u+1;for(let p=0,m=h.length;p<m;p++){let y=h[p];e.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Rs=class e extends hn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,h=t/o,u=n/l,p=[],m=[],y=[],g=[];for(let d=0;d<f;d++){let x=d*u-a;for(let _=0;_<c;_++){let v=_*h-r;m.push(v,-x,0),y.push(0,0,1),g.push(_/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){let _=x+c*d,v=x+c*(d+1),k=x+1+c*(d+1),P=x+1+c*d;p.push(_,v,P),p.push(v,k,P)}this.setIndex(p),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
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
#endif`,wm=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,Nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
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
#endif`,l0=`struct PhysicalMaterial {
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
}`,c0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_0=`#if defined( USE_POINTS_UV )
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
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h1=`uniform sampler2D t2D;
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`#include <common>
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
}`,g1=`#if DEPTH_PACKING == 3200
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
}`,x1=`#define DISTANCE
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
}`,y1=`#define DISTANCE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`uniform float scale;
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
}`,b1=`uniform vec3 diffuse;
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
}`,S1=`#include <common>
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
}`,w1=`uniform vec3 diffuse;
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
}`,T1=`#define LAMBERT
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
}`,E1=`#define LAMBERT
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
}`,A1=`#define MATCAP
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
}`,C1=`#define MATCAP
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
}`,R1=`#define NORMAL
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
}`,I1=`#define NORMAL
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
}`,P1=`#define PHONG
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
}`,L1=`#define PHONG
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
}`,D1=`#define STANDARD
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
}`,N1=`#define STANDARD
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
}`,U1=`#define TOON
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
}`,F1=`#define TOON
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
}`,O1=`uniform float size;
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
}`,k1=`uniform vec3 diffuse;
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
}`,z1=`#include <common>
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
}`,B1=`uniform vec3 color;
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
}`,V1=`uniform float rotation;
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
}`,H1=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:hm,alphahash_pars_fragment:fm,alphamap_fragment:um,alphamap_pars_fragment:dm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:xm,batching_pars_vertex:ym,batching_vertex:_m,begin_vertex:vm,beginnormal_vertex:Mm,bsdfs:bm,iridescence_fragment:Sm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Cm,color_fragment:Rm,color_pars_fragment:Im,color_pars_vertex:Pm,color_vertex:Lm,common:Dm,cube_uv_reflection_fragment:Nm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:km,emissivemap_pars_fragment:zm,colorspace_fragment:Bm,colorspace_pars_fragment:Vm,envmap_fragment:Hm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:n0,envmap_vertex:qm,fog_vertex:Ym,fog_pars_vertex:jm,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Km,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:o0,lights_physical_fragment:a0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:h0,lights_fragment_end:f0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:x0,map_particle_fragment:y0,map_particle_pars_fragment:_0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:M0,morphinstance_vertex:b0,morphcolor_vertex:S0,morphnormal_vertex:w0,morphtarget_pars_vertex:T0,morphtarget_vertex:E0,normal_fragment_begin:A0,normal_fragment_maps:C0,normal_pars_fragment:R0,normal_pars_vertex:I0,normal_vertex:P0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:k0,premultiplied_alpha_fragment:z0,project_vertex:B0,dithering_fragment:V0,dithering_pars_fragment:H0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:j0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:$0,skinnormal_vertex:K0,specularmap_fragment:Q0,specularmap_pars_fragment:t1,tonemapping_fragment:e1,tonemapping_pars_fragment:n1,transmission_fragment:i1,transmission_pars_fragment:s1,uv_pars_fragment:r1,uv_pars_vertex:o1,uv_vertex:a1,worldpos_vertex:l1,background_vert:c1,background_frag:h1,backgroundCube_vert:f1,backgroundCube_frag:u1,cube_vert:d1,cube_frag:p1,depth_vert:m1,depth_frag:g1,distanceRGBA_vert:x1,distanceRGBA_frag:y1,equirect_vert:_1,equirect_frag:v1,linedashed_vert:M1,linedashed_frag:b1,meshbasic_vert:S1,meshbasic_frag:w1,meshlambert_vert:T1,meshlambert_frag:E1,meshmatcap_vert:A1,meshmatcap_frag:C1,meshnormal_vert:R1,meshnormal_frag:I1,meshphong_vert:P1,meshphong_frag:L1,meshphysical_vert:D1,meshphysical_frag:N1,meshtoon_vert:U1,meshtoon_frag:F1,points_vert:O1,points_frag:k1,shadow_vert:z1,shadow_frag:B1,sprite_vert:V1,sprite_frag:H1},Ot={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Pi={basic:{uniforms:zn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:zn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Ce(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:zn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:zn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:zn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Ce(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:zn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:zn([Ot.points,Ot.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:zn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:zn([Ot.common,Ot.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:zn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:zn([Ot.sprite,Ot.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:zn([Ot.common,Ot.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:zn([Ot.lights,Ot.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Pi.physical={uniforms:zn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var wa={r:0,b:0,g:0},js=new Di,G1=new We;function W1(e,t,n,i,s,r,a){let o=new Ce(0),l=r===!0?0:1,c,f,h=null,u=0,p=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?n:t).get(_)),_}function y(x){let _=!1,v=m(x);v===null?d(o,l):v&&v.isColor&&(d(v,1),_=!0);let k=e.xr.getEnvironmentBlendMode();k==="additive"?i.buffers.color.setClear(0,0,0,1,a):k==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(x,_){let v=m(_);v&&(v.isCubeTexture||v.mapping===tl)?(f===void 0&&(f=new ze(new ci(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:Hr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(k,P,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),js.copy(_.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(js)),f.material.toneMapped=Le.getTransfer(v.colorSpace)!==Ge,(h!==v||u!==v.version||p!==e.toneMapping)&&(f.material.needsUpdate=!0,h=v,u=v.version,p=e.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ze(new Rs(2,2),new hi({name:"BackgroundMaterial",uniforms:Hr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Le.getTransfer(v.colorSpace)!==Ge,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,p=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,_){x.getRGB(wa,ju(e)),i.buffers.color.setClear(wa.r,wa.g,wa.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(o,l)},render:y,addToRenderList:g}}function X1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(S,N,et,w,R){let W=!1,V=h(w,et,N);r!==V&&(r=V,c(r.object)),W=p(S,w,et,R),W&&m(S,w,et,R),R!==null&&t.update(R,e.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(S,N,et,w),R!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return e.createVertexArray()}function c(S){return e.bindVertexArray(S)}function f(S){return e.deleteVertexArray(S)}function h(S,N,et){let w=et.wireframe===!0,R=i[S.id];R===void 0&&(R={},i[S.id]=R);let W=R[N.id];W===void 0&&(W={},R[N.id]=W);let V=W[w];return V===void 0&&(V=u(l()),W[w]=V),V}function u(S){let N=[],et=[],w=[];for(let R=0;R<n;R++)N[R]=0,et[R]=0,w[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:et,attributeDivisors:w,object:S,attributes:{},index:null}}function p(S,N,et,w){let R=r.attributes,W=N.attributes,V=0,it=et.getAttributes();for(let ot in it)if(it[ot].location>=0){let Nt=R[ot],Ht=W[ot];if(Ht===void 0&&(ot==="instanceMatrix"&&S.instanceMatrix&&(Ht=S.instanceMatrix),ot==="instanceColor"&&S.instanceColor&&(Ht=S.instanceColor)),Nt===void 0||Nt.attribute!==Ht||Ht&&Nt.data!==Ht.data)return!0;V++}return r.attributesNum!==V||r.index!==w}function m(S,N,et,w){let R={},W=N.attributes,V=0,it=et.getAttributes();for(let ot in it)if(it[ot].location>=0){let Nt=W[ot];Nt===void 0&&(ot==="instanceMatrix"&&S.instanceMatrix&&(Nt=S.instanceMatrix),ot==="instanceColor"&&S.instanceColor&&(Nt=S.instanceColor));let Ht={};Ht.attribute=Nt,Nt&&Nt.data&&(Ht.data=Nt.data),R[ot]=Ht,V++}r.attributes=R,r.attributesNum=V,r.index=w}function y(){let S=r.newAttributes;for(let N=0,et=S.length;N<et;N++)S[N]=0}function g(S){d(S,0)}function d(S,N){let et=r.newAttributes,w=r.enabledAttributes,R=r.attributeDivisors;et[S]=1,w[S]===0&&(e.enableVertexAttribArray(S),w[S]=1),R[S]!==N&&(e.vertexAttribDivisor(S,N),R[S]=N)}function x(){let S=r.newAttributes,N=r.enabledAttributes;for(let et=0,w=N.length;et<w;et++)N[et]!==S[et]&&(e.disableVertexAttribArray(et),N[et]=0)}function _(S,N,et,w,R,W,V){V===!0?e.vertexAttribIPointer(S,N,et,R,W):e.vertexAttribPointer(S,N,et,w,R,W)}function v(S,N,et,w){y();let R=w.attributes,W=et.getAttributes(),V=N.defaultAttributeValues;for(let it in W){let ot=W[it];if(ot.location>=0){let wt=R[it];if(wt===void 0&&(it==="instanceMatrix"&&S.instanceMatrix&&(wt=S.instanceMatrix),it==="instanceColor"&&S.instanceColor&&(wt=S.instanceColor)),wt!==void 0){let Nt=wt.normalized,Ht=wt.itemSize,le=t.get(wt);if(le===void 0)continue;let me=le.buffer,vt=le.type,nt=le.bytesPerElement,lt=vt===e.INT||vt===e.UNSIGNED_INT||wt.gpuType===Dh;if(wt.isInterleavedBufferAttribute){let rt=wt.data,St=rt.stride,Rt=wt.offset;if(rt.isInstancedInterleavedBuffer){for(let Vt=0;Vt<ot.locationSize;Vt++)d(ot.location+Vt,rt.meshPerAttribute);S.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Vt=0;Vt<ot.locationSize;Vt++)g(ot.location+Vt);e.bindBuffer(e.ARRAY_BUFFER,me);for(let Vt=0;Vt<ot.locationSize;Vt++)_(ot.location+Vt,Ht/ot.locationSize,vt,Nt,St*nt,(Rt+Ht/ot.locationSize*Vt)*nt,lt)}else{if(wt.isInstancedBufferAttribute){for(let rt=0;rt<ot.locationSize;rt++)d(ot.location+rt,wt.meshPerAttribute);S.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let rt=0;rt<ot.locationSize;rt++)g(ot.location+rt);e.bindBuffer(e.ARRAY_BUFFER,me);for(let rt=0;rt<ot.locationSize;rt++)_(ot.location+rt,Ht/ot.locationSize,vt,Nt,Ht*nt,Ht/ot.locationSize*rt*nt,lt)}}else if(V!==void 0){let Nt=V[it];if(Nt!==void 0)switch(Nt.length){case 2:e.vertexAttrib2fv(ot.location,Nt);break;case 3:e.vertexAttrib3fv(ot.location,Nt);break;case 4:e.vertexAttrib4fv(ot.location,Nt);break;default:e.vertexAttrib1fv(ot.location,Nt)}}}}x()}function k(){B();for(let S in i){let N=i[S];for(let et in N){let w=N[et];for(let R in w)f(w[R].object),delete w[R];delete N[et]}delete i[S]}}function P(S){if(i[S.id]===void 0)return;let N=i[S.id];for(let et in N){let w=N[et];for(let R in w)f(w[R].object),delete w[R];delete N[et]}delete i[S.id]}function F(S){for(let N in i){let et=i[N];if(et[S.id]===void 0)continue;let w=et[S.id];for(let R in w)f(w[R].object),delete w[R];delete et[S.id]}}function B(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:b,dispose:k,releaseStatesOfGeometry:P,releaseStatesOfProgram:F,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function q1(e,t,n){let i;function s(c){i=c}function r(c,f){e.drawArrays(i,c,f),n.update(f,i,1)}function a(c,f,h){h!==0&&(e.drawArraysInstanced(i,c,f,h),n.update(f,i,h))}function o(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let p=0;for(let m=0;m<h;m++)p+=f[m];n.update(p,i,1)}function l(c,f,h,u){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],f[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let m=0;for(let y=0;y<h;y++)m+=f[y]*u[y];n.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Y1(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let F=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==Mi&&i.convert(F)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){let B=F===Fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==es&&i.convert(F)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Ki&&!B)}function l(F){if(F==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=n.logarithmicDepthBuffer===!0,u=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),k=m>0,P=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:k,maxSamples:P}}function j1(e){let t=this,n=null,i=0,s=!1,r=!1,a=new $i,o=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||i!==0||s;return s=u,i=h.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){n=f(h,u,0)},this.setState=function(h,u,p){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,d=e.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let x=r?0:i,_=x*4,v=d.clippingState||null;l.value=v,v=f(m,u,_,p);for(let k=0;k!==_;++k)v[k]=n[k];d.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,p,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let d=p+y*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let _=0,v=p;_!==y;++_,v+=4)a.copy(h[_]).applyMatrix4(x,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function Z1(e){let t=new WeakMap;function n(a,o){return o===xc?a.mapping=Or:o===yc&&(a.mapping=kr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===xc||o===yc)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Qc(l.height);return c.fromEquirectangularTexture(e,a),t.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Is=class extends Ga{constructor(t=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Pr=4,tu=[.125,.215,.35,.446,.526,.582],Qs=20,Kl=new Is,eu=new Ce,Ql=null,tc=0,ec=0,nc=!1,Js=(1+Math.sqrt(5))/2,Ir=1/Js,nu=[new Q(-Js,Ir,0),new Q(Js,Ir,0),new Q(-Ir,0,Js),new Q(Ir,0,Js),new Q(0,Js,-Ir),new Q(0,Js,Ir),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],Xa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){Ql=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ql,tc,ec),this._renderer.xr.enabled=nc,t.scissorTest=!1,Ta(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Or||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ql=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Li,minFilter:Li,generateMipmaps:!1,type:Fo,format:Mi,colorSpace:Jr,depthBuffer:!1},s=iu(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(t,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J1(r)),this._blurMaterial=$1(r,t,n)}return s}_compileMaterial(t){let n=new ze(this._lodPlanes[0],t);this._renderer.compile(n,Kl)}_sceneToCubeUV(t,n,i,s){let o=new ti(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(eu),f.toneMapping=ws,f.autoClear=!1;let p=new Bn({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),m=new ze(new ci,p),y=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,y=!0):(p.color.copy(eu),y=!0);for(let d=0;d<6;d++){let x=d%3;x===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):x===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let _=this._cubeSize;Ta(s,x*_,d>2?_:0,_,_),f.setRenderTarget(s),y&&f.render(m,o),f.render(t,o)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=h,t.background=g}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Or||t.mapping===kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=su());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ta(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Kl)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nu[(s-r-1)%nu.length];this._blur(t,r-1,r,a,o)}n.autoClear=i}_blur(t,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new ze(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qs-1),y=r/m,g=isFinite(r)?1+Math.floor(f*y):Qs;g>Qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qs}`);let d=[],x=0;for(let F=0;F<Qs;++F){let B=F/y,b=Math.exp(-B*B/2);d.push(b),F===0?x+=b:F<g&&(x+=2*b)}for(let F=0;F<d.length;F++)d[F]=d[F]/x;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-i;let v=this._sizeLods[s],k=3*v*(s>_-Pr?s-_+Pr:0),P=4*(this._cubeSize-v);Ta(n,k,P,3*v,2*v),l.setRenderTarget(n),l.render(h,Kl)}};function J1(e){let t=[],n=[],i=[],s=e,r=e-Pr+1+tu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>e-Pr?l=tu[a-e+Pr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,m=6,y=3,g=2,d=1,x=new Float32Array(y*m*p),_=new Float32Array(g*m*p),v=new Float32Array(d*m*p);for(let P=0;P<p;P++){let F=P%3*2/3-1,B=P>2?0:-1,b=[F,B,0,F+2/3,B,0,F+2/3,B+1,0,F,B,0,F+2/3,B+1,0,F,B+1,0];x.set(b,y*m*P),_.set(u,g*m*P);let S=[P,P,P,P,P,P];v.set(S,d*m*P)}let k=new hn;k.setAttribute("position",new Xn(x,y)),k.setAttribute("uv",new Xn(_,g)),k.setAttribute("faceIndex",new Xn(v,d)),t.push(k),s>Pr&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function iu(e,t,n){let i=new ns(e,t,n);return i.texture.mapping=tl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ta(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function $1(e,t,n){let i=new Float32Array(Qs),s=new Q(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zh(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function su(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zh(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function ru(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function zh(){return`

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
	`}function K1(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===xc||l===yc,f=l===Or||l===kr;if(c||f){let h=t.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return n===null&&(n=new Xa(e)),h=c?n.fromEquirectangular(o,h):n.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return c&&p&&p.height>0||f&&p&&s(p)?(n===null&&(n=new Xa(e)),h=c?n.fromEquirectangular(o):n.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function Q1(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&vo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function tg(e,t,n,i){let s={},r=new WeakMap;function a(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let y=u.morphAttributes[m];for(let g=0,d=y.length;g<d;g++)t.remove(y[g])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++),u}function l(h){let u=h.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER);let p=h.morphAttributes;for(let m in p){let y=p[m];for(let g=0,d=y.length;g<d;g++)t.update(y[g],e.ARRAY_BUFFER)}}function c(h){let u=[],p=h.index,m=h.attributes.position,y=0;if(p!==null){let x=p.array;y=p.version;for(let _=0,v=x.length;_<v;_+=3){let k=x[_+0],P=x[_+1],F=x[_+2];u.push(k,P,P,F,F,k)}}else if(m!==void 0){let x=m.array;y=m.version;for(let _=0,v=x.length/3-1;_<v;_+=3){let k=_+0,P=_+1,F=_+2;u.push(k,P,P,F,F,k)}}else return;let g=new(qu(u)?Ha:Va)(u,1);g.version=y;let d=r.get(h);d&&t.remove(d),r.set(h,g)}function f(h){let u=r.get(h);if(u){let p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function eg(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){e.drawElements(i,p,r,u*a),n.update(p,i,1)}function c(u,p,m){m!==0&&(e.drawElementsInstanced(i,p,r,u*a,m),n.update(p,i,m))}function f(u,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];n.update(g,i,1)}function h(u,p,m,y){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)c(u[d]/a,p[d],y[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,y,0,m);let d=0;for(let x=0;x<m;x++)d+=p[x]*y[x];n.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function ng(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function ig(e,t,n){let i=new WeakMap,s=new nn;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==h){let b=function(){F.dispose(),i.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;p===!0&&(_=1),m===!0&&(_=2),y===!0&&(_=3);let v=o.attributes.position.count*_,k=1;v>t.maxTextureSize&&(k=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let P=new Float32Array(v*k*4*h),F=new Ba(P,v,k,h);F.type=Ki,F.needsUpdate=!0;let B=_*4;for(let S=0;S<h;S++){let N=g[S],et=d[S],w=x[S],R=v*k*4*S;for(let W=0;W<N.count;W++){let V=W*B;p===!0&&(s.fromBufferAttribute(N,W),P[R+V+0]=s.x,P[R+V+1]=s.y,P[R+V+2]=s.z,P[R+V+3]=0),m===!0&&(s.fromBufferAttribute(et,W),P[R+V+4]=s.x,P[R+V+5]=s.y,P[R+V+6]=s.z,P[R+V+7]=0),y===!0&&(s.fromBufferAttribute(w,W),P[R+V+8]=s.x,P[R+V+9]=s.y,P[R+V+10]=s.z,P[R+V+11]=w.itemSize===4?s.w:1)}}u={count:h,texture:F,size:new se(v,k)},i.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function sg(e,t,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,h=t.get(l,f);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}var qa=class extends ni{constructor(t,n,i,s,r,a,o,l,c,f=Dr){if(f!==Dr&&f!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Dr&&(i=nr),i===void 0&&f===Br&&(i=zr),super(null,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=o!==void 0?o:bi,this.minFilter=l!==void 0?l:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Ju=new ni,ou=new qa(1,1),$u=new Ba,Ku=new $c,Qu=new Wa,au=[],lu=[],cu=new Float32Array(16),hu=new Float32Array(9),fu=new Float32Array(4);function $r(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=au[s];if(r===void 0&&(r=new Float32Array(s),au[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function gn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function xn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function nl(e,t){let n=lu[t];n===void 0&&(n=new Int32Array(t),lu[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function rg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gn(n,t))return;e.uniform2fv(this.addr,t),xn(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gn(n,t))return;e.uniform3fv(this.addr,t),xn(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gn(n,t))return;e.uniform4fv(this.addr,t),xn(n,t)}}function cg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(gn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xn(n,t)}else{if(gn(n,i))return;fu.set(i),e.uniformMatrix2fv(this.addr,!1,fu),xn(n,i)}}function hg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(gn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xn(n,t)}else{if(gn(n,i))return;hu.set(i),e.uniformMatrix3fv(this.addr,!1,hu),xn(n,i)}}function fg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(gn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xn(n,t)}else{if(gn(n,i))return;cu.set(i),e.uniformMatrix4fv(this.addr,!1,cu),xn(n,i)}}function ug(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gn(n,t))return;e.uniform2iv(this.addr,t),xn(n,t)}}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gn(n,t))return;e.uniform3iv(this.addr,t),xn(n,t)}}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gn(n,t))return;e.uniform4iv(this.addr,t),xn(n,t)}}function gg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gn(n,t))return;e.uniform2uiv(this.addr,t),xn(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gn(n,t))return;e.uniform3uiv(this.addr,t),xn(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gn(n,t))return;e.uniform4uiv(this.addr,t),xn(n,t)}}function vg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(ou.compareFunction=Xu,r=ou):r=Ju,n.setTexture2D(t||r,s)}function Mg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Ku,s)}function bg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||Qu,s)}function Sg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||$u,s)}function wg(e){switch(e){case 5126:return rg;case 35664:return og;case 35665:return ag;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return fg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return xg;case 36295:return yg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Sg}}function Tg(e,t){e.uniform1fv(this.addr,t)}function Eg(e,t){let n=$r(t,this.size,2);e.uniform2fv(this.addr,n)}function Ag(e,t){let n=$r(t,this.size,3);e.uniform3fv(this.addr,n)}function Cg(e,t){let n=$r(t,this.size,4);e.uniform4fv(this.addr,n)}function Rg(e,t){let n=$r(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ig(e,t){let n=$r(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Pg(e,t){let n=$r(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Lg(e,t){e.uniform1iv(this.addr,t)}function Dg(e,t){e.uniform2iv(this.addr,t)}function Ng(e,t){e.uniform3iv(this.addr,t)}function Ug(e,t){e.uniform4iv(this.addr,t)}function Fg(e,t){e.uniform1uiv(this.addr,t)}function Og(e,t){e.uniform2uiv(this.addr,t)}function kg(e,t){e.uniform3uiv(this.addr,t)}function zg(e,t){e.uniform4uiv(this.addr,t)}function Bg(e,t,n){let i=this.cache,s=t.length,r=nl(n,s);gn(i,r)||(e.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)n.setTexture2D(t[a]||Ju,r[a])}function Vg(e,t,n){let i=this.cache,s=t.length,r=nl(n,s);gn(i,r)||(e.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Ku,r[a])}function Hg(e,t,n){let i=this.cache,s=t.length,r=nl(n,s);gn(i,r)||(e.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)n.setTextureCube(t[a]||Qu,r[a])}function Gg(e,t,n){let i=this.cache,s=t.length,r=nl(n,s);gn(i,r)||(e.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||$u,r[a])}function Wg(e){switch(e){case 5126:return Tg;case 35664:return Eg;case 35665:return Ag;case 35666:return Cg;case 35674:return Rg;case 35675:return Ig;case 35676:return Pg;case 5124:case 35670:return Lg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ng;case 35669:case 35673:return Ug;case 5125:return Fg;case 36294:return Og;case 36295:return kg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}var th=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=wg(n.type)}},eh=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Wg(n.type)}},nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,n[o.id],i)}}},ic=/(\w+)(\])?(\[|\.)?/g;function uu(e,t){e.seq.push(t),e.map[t.id]=t}function Xg(e,t,n){let i=e.name,s=i.length;for(ic.lastIndex=0;;){let r=ic.exec(i),a=ic.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){uu(n,c===void 0?new th(o,e,t):new eh(o,e,t));break}else{let h=n.map[o];h===void 0&&(h=new nh(o),uu(n,h)),n=h}}}var Ur=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(n,s),a=t.getUniformLocation(n,r.name);Xg(r,a,this)}}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in n&&i.push(a)}return i}};function du(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var qg=37297,Yg=0;function jg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var pu=new xe;function Zg(e){Le._getMatrix(pu,Le.workingColorSpace,e);let t=`mat3( ${pu.elements.map(n=>n.toFixed(4))} )`;switch(Le.getTransfer(e)){case el:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function mu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+jg(e.getShaderSource(t),a)}else return s}function Jg(e,t){let n=Zg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function $g(e,t){let n;switch(t){case bp:n="Linear";break;case Sp:n="Reinhard";break;case wp:n="Cineon";break;case Tp:n="ACESFilmic";break;case Ap:n="AgX";break;case Cp:n="Neutral";break;case Ep:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ea=new Q;function Kg(){Le.getLuminanceCoefficients(Ea);let e=Ea.x.toFixed(4),t=Ea.y.toFixed(4),n=Ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function t2(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function e2(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Mo(e){return e!==""}function gu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(e){return e.replace(n2,s2)}var i2=new Map;function s2(e,t){let n=_e[t];if(n===void 0){let i=i2.get(t);if(i!==void 0)n=_e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ih(n)}var r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(e){return e.replace(r2,o2)}function o2(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _u(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function a2(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Pu?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===ep?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Ji&&(t="SHADOWMAP_TYPE_VSM"),t}function l2(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Or:case kr:t="ENVMAP_TYPE_CUBE";break;case tl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function c2(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===kr&&(t="ENVMAP_MODE_REFRACTION"),t}function h2(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Lu:t="ENVMAP_BLENDING_MULTIPLY";break;case vp:t="ENVMAP_BLENDING_MIX";break;case Mp:t="ENVMAP_BLENDING_ADD";break}return t}function f2(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function u2(e,t,n,i){let s=e.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=a2(n),c=l2(n),f=c2(n),h=h2(n),u=f2(n),p=Qg(n),m=t2(r),y=s.createProgram(),g,d,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Mo).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Mo).join(`
`),d.length>0&&(d+=`
`)):(g=[_u(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),d=[_u(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ws?"#define TONE_MAPPING":"",n.toneMapping!==ws?_e.tonemapping_pars_fragment:"",n.toneMapping!==ws?$g("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,Jg("linearToOutputTexel",n.outputColorSpace),Kg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Mo).join(`
`)),a=ih(a),a=gu(a,n),a=xu(a,n),o=ih(o),o=gu(o,n),o=xu(o,n),a=yu(a),o=yu(o),n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",n.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=x+g+a,v=x+d+o,k=du(s,s.VERTEX_SHADER,_),P=du(s,s.FRAGMENT_SHADER,v);s.attachShader(y,k),s.attachShader(y,P),n.index0AttributeName!==void 0?s.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function F(N){if(e.debug.checkShaderErrors){let et=s.getProgramInfoLog(y).trim(),w=s.getShaderInfoLog(k).trim(),R=s.getShaderInfoLog(P).trim(),W=!0,V=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(W=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,y,k,P);else{let it=mu(s,k,"vertex"),ot=mu(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+et+`
`+it+`
`+ot)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(w===""||R==="")&&(V=!1);V&&(N.diagnostics={runnable:W,programLog:et,vertexShader:{log:w,prefix:g},fragmentShader:{log:R,prefix:d}})}s.deleteShader(k),s.deleteShader(P),B=new Ur(s,y),b=e2(s,y)}let B;this.getUniforms=function(){return B===void 0&&F(this),B};let b;this.getAttributes=function(){return b===void 0&&F(this),b};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(y,qg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Yg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=k,this.fragmentShader=P,this}var d2=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new rh(t),n.set(t,i)),i}},rh=class{constructor(t){this.id=d2++,this.code=t,this.usedTimes=0}};function p2(e,t,n,i,s,r,a){let o=new Ao,l=new sh,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,N,et,w){let R=et.fog,W=w.geometry,V=b.isMeshStandardMaterial?et.environment:null,it=(b.isMeshStandardMaterial?n:t).get(b.envMap||V),ot=it&&it.mapping===tl?it.image.height:null,wt=m[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let Nt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ht=Nt!==void 0?Nt.length:0,le=0;W.morphAttributes.position!==void 0&&(le=1),W.morphAttributes.normal!==void 0&&(le=2),W.morphAttributes.color!==void 0&&(le=3);let me,vt,nt,lt;if(wt){let be=Pi[wt];me=be.vertexShader,vt=be.fragmentShader}else me=b.vertexShader,vt=b.fragmentShader,l.update(b),nt=l.getVertexShaderID(b),lt=l.getFragmentShaderID(b);let rt=e.getRenderTarget(),St=e.state.buffers.depth.getReversed(),Rt=w.isInstancedMesh===!0,Vt=w.isBatchedMesh===!0,Zt=!!b.map,ie=!!b.matcap,fe=!!it,tt=!!b.aoMap,He=!!b.lightMap,pe=!!b.bumpMap,ge=!!b.normalMap,ee=!!b.displacementMap,Ee=!!b.emissiveMap,Yt=!!b.metalnessMap,z=!!b.roughnessMap,A=b.anisotropy>0,ut=b.clearcoat>0,bt=b.dispersion>0,Ct=b.iridescence>0,_t=b.sheen>0,Jt=b.transmission>0,Ft=A&&!!b.anisotropyMap,Xt=ut&&!!b.clearcoatMap,Me=ut&&!!b.clearcoatNormalMap,X=ut&&!!b.clearcoatRoughnessMap,H=Ct&&!!b.iridescenceMap,ht=Ct&&!!b.iridescenceThicknessMap,yt=_t&&!!b.sheenColorMap,ct=_t&&!!b.sheenRoughnessMap,Pt=!!b.specularMap,It=!!b.specularColorMap,$t=!!b.specularIntensityMap,G=Jt&&!!b.transmissionMap,L=Jt&&!!b.thicknessMap,O=!!b.gradientMap,J=!!b.alphaMap,st=b.alphaTest>0,mt=!!b.alphaHash,pt=!!b.extensions,Kt=ws;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Kt=e.toneMapping);let Ne={shaderID:wt,shaderType:b.type,shaderName:b.name,vertexShader:me,fragmentShader:vt,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:lt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Vt,batchingColor:Vt&&w._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&w.instanceColor!==null,instancingMorph:Rt&&w.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:rt===null?e.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Jr,alphaToCoverage:!!b.alphaToCoverage,map:Zt,matcap:ie,envMap:fe,envMapMode:fe&&it.mapping,envMapCubeUVHeight:ot,aoMap:tt,lightMap:He,bumpMap:pe,normalMap:ge,displacementMap:u&&ee,emissiveMap:Ee,normalMapObjectSpace:ge&&b.normalMapType===Lp,normalMapTangentSpace:ge&&b.normalMapType===Wu,metalnessMap:Yt,roughnessMap:z,anisotropy:A,anisotropyMap:Ft,clearcoat:ut,clearcoatMap:Xt,clearcoatNormalMap:Me,clearcoatRoughnessMap:X,dispersion:bt,iridescence:Ct,iridescenceMap:H,iridescenceThicknessMap:ht,sheen:_t,sheenColorMap:yt,sheenRoughnessMap:ct,specularMap:Pt,specularColorMap:It,specularIntensityMap:$t,transmission:Jt,transmissionMap:G,thicknessMap:L,gradientMap:O,opaque:b.transparent===!1&&b.blending===Lr&&b.alphaToCoverage===!1,alphaMap:J,alphaTest:st,alphaHash:mt,combine:b.combine,mapUv:Zt&&y(b.map.channel),aoMapUv:tt&&y(b.aoMap.channel),lightMapUv:He&&y(b.lightMap.channel),bumpMapUv:pe&&y(b.bumpMap.channel),normalMapUv:ge&&y(b.normalMap.channel),displacementMapUv:ee&&y(b.displacementMap.channel),emissiveMapUv:Ee&&y(b.emissiveMap.channel),metalnessMapUv:Yt&&y(b.metalnessMap.channel),roughnessMapUv:z&&y(b.roughnessMap.channel),anisotropyMapUv:Ft&&y(b.anisotropyMap.channel),clearcoatMapUv:Xt&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Me&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:H&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:ct&&y(b.sheenRoughnessMap.channel),specularMapUv:Pt&&y(b.specularMap.channel),specularColorMapUv:It&&y(b.specularColorMap.channel),specularIntensityMapUv:$t&&y(b.specularIntensityMap.channel),transmissionMapUv:G&&y(b.transmissionMap.channel),thicknessMapUv:L&&y(b.thicknessMap.channel),alphaMapUv:J&&y(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ge||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!W.attributes.uv&&(Zt||J),fog:!!R,useFog:b.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:St,skinning:w.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:Kt,decodeVideoTexture:Zt&&b.map.isVideoTexture===!0&&Le.getTransfer(b.map.colorSpace)===Ge,decodeVideoTextureEmissive:Ee&&b.emissiveMap.isVideoTexture===!0&&Le.getTransfer(b.emissiveMap.colorSpace)===Ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ei,flipSided:b.side===Wn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:pt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&b.extensions.multiDraw===!0||Vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function d(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let N in b.defines)S.push(N),S.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(x(S,b),_(S,b),S.push(e.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function _(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let S=m[b.type],N;if(S){let et=Pi[S];N=sm.clone(et.uniforms)}else N=b.uniforms;return N}function k(b,S){let N;for(let et=0,w=f.length;et<w;et++){let R=f[et];if(R.cacheKey===S){N=R,++N.usedTimes;break}}return N===void 0&&(N=new u2(e,S,b,r),f.push(N)),N}function P(b){if(--b.usedTimes===0){let S=f.indexOf(b);f[S]=f[f.length-1],f.pop(),b.destroy()}}function F(b){l.remove(b)}function B(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:v,acquireProgram:k,releaseProgram:P,releaseShaderCache:F,programs:f,dispose:B}}function m2(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function g2(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function vu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Mu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h,u,p,m,y,g){let d=e[t];return d===void 0?(d={id:h.id,object:h,geometry:u,material:p,groupOrder:m,renderOrder:h.renderOrder,z:y,group:g},e[t]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=p,d.groupOrder=m,d.renderOrder=h.renderOrder,d.z=y,d.group=g),t++,d}function o(h,u,p,m,y,g){let d=a(h,u,p,m,y,g);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):n.push(d)}function l(h,u,p,m,y,g){let d=a(h,u,p,m,y,g);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):n.unshift(d)}function c(h,u){n.length>1&&n.sort(h||g2),i.length>1&&i.sort(u||vu),s.length>1&&s.sort(u||vu)}function f(){for(let h=t,u=e.length;h<u;h++){let p=e[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function x2(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;return r===void 0?(a=new Mu,e.set(i,[a])):s>=r.length?(a=new Mu,r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function y2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new Q,color:new Ce};break;case"SpotLight":n={position:new Q,direction:new Q,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Q,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Q,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":n={color:new Ce,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return e[t.id]=n,n}}}function _2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var v2=0;function M2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function b2(e){let t=new y2,n=_2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Q);let s=new Q,r=new We,a=new We;function o(c){let f=0,h=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,m=0,y=0,g=0,d=0,x=0,_=0,v=0,k=0,P=0,F=0;c.sort(M2);for(let b=0,S=c.length;b<S;b++){let N=c[b],et=N.color,w=N.intensity,R=N.distance,W=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=et.r*w,h+=et.g*w,u+=et.b*w;else if(N.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(N.sh.coefficients[V],w);F++}else if(N.isDirectionalLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let it=N.shadow,ot=n.get(N);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,i.directionalShadow[p]=ot,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=N.shadow.matrix,x++}i.directional[p]=V,p++}else if(N.isSpotLight){let V=t.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(et).multiplyScalar(w),V.distance=R,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,i.spot[y]=V;let it=N.shadow;if(N.map&&(i.spotLightMap[k]=N.map,k++,it.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[y]=it.matrix,N.castShadow){let ot=n.get(N);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,i.spotShadow[y]=ot,i.spotShadowMap[y]=W,v++}y++}else if(N.isRectAreaLight){let V=t.get(N);V.color.copy(et).multiplyScalar(w),V.halfWidth.set(N.width*.5,0,0),V.halfHeight.set(0,N.height*.5,0),i.rectArea[g]=V,g++}else if(N.isPointLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){let it=N.shadow,ot=n.get(N);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,ot.shadowCameraNear=it.camera.near,ot.shadowCameraFar=it.camera.far,i.pointShadow[m]=ot,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=N.shadow.matrix,_++}i.point[m]=V,m++}else if(N.isHemisphereLight){let V=t.get(N);V.skyColor.copy(N.color).multiplyScalar(w),V.groundColor.copy(N.groundColor).multiplyScalar(w),i.hemi[d]=V,d++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ot.LTC_FLOAT_1,i.rectAreaLTC2=Ot.LTC_FLOAT_2):(i.rectAreaLTC1=Ot.LTC_HALF_1,i.rectAreaLTC2=Ot.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let B=i.hash;(B.directionalLength!==p||B.pointLength!==m||B.spotLength!==y||B.rectAreaLength!==g||B.hemiLength!==d||B.numDirectionalShadows!==x||B.numPointShadows!==_||B.numSpotShadows!==v||B.numSpotMaps!==k||B.numLightProbes!==F)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+k-P,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=F,B.directionalLength=p,B.pointLength=m,B.spotLength=y,B.rectAreaLength=g,B.hemiLength=d,B.numDirectionalShadows=x,B.numPointShadows=_,B.numSpotShadows=v,B.numSpotMaps=k,B.numLightProbes=F,i.version=v2++)}function l(c,f){let h=0,u=0,p=0,m=0,y=0,g=f.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){let _=c[d];if(_.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(_.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:i}}function bu(e){let t=new b2(e),n=[],i=[];function s(f){c.camera=f,n.length=0,i.length=0}function r(f){n.push(f)}function a(f){i.push(f)}function o(){t.setup(n)}function l(f){t.setupView(n,f)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function S2(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bu(e),t.set(s,[o])):r>=a.length?(o=new bu(e),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var oh=class extends Cs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ah=class extends Cs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},w2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T2=`uniform sampler2D shadow_pass;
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
}`;function E2(e,t,n){let i=new Co,s=new se,r=new se,a=new nn,o=new oh({depthPacking:Pp}),l=new ah,c={},f=n.maxTextureSize,h={[Ts]:Wn,[Wn]:Ts,[ei]:ei},u=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:w2,fragmentShader:T2}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new hn;m.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ze(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pu;let d=this.type;this.render=function(P,F,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;let b=e.getRenderTarget(),S=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),et=e.state;et.setBlending(Ss),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let w=d!==Ji&&this.type===Ji,R=d===Ji&&this.type!==Ji;for(let W=0,V=P.length;W<V;W++){let it=P[W],ot=it.shadow;if(ot===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let wt=ot.getFrameExtents();if(s.multiply(wt),r.copy(ot.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/wt.x),s.x=r.x*wt.x,ot.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/wt.y),s.y=r.y*wt.y,ot.mapSize.y=r.y)),ot.map===null||w===!0||R===!0){let Ht=this.type!==Ji?{minFilter:bi,magFilter:bi}:{};ot.map!==null&&ot.map.dispose(),ot.map=new ns(s.x,s.y,Ht),ot.map.texture.name=it.name+".shadowMap",ot.camera.updateProjectionMatrix()}e.setRenderTarget(ot.map),e.clear();let Nt=ot.getViewportCount();for(let Ht=0;Ht<Nt;Ht++){let le=ot.getViewport(Ht);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),et.viewport(a),ot.updateMatrices(it,Ht),i=ot.getFrustum(),v(F,B,ot.camera,it,this.type)}ot.isPointLightShadow!==!0&&this.type===Ji&&x(ot,B),ot.needsUpdate=!1}d=this.type,g.needsUpdate=!1,e.setRenderTarget(b,S,N)};function x(P,F){let B=t.update(y);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new ns(s.x,s.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(F,null,B,u,y,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(F,null,B,p,y,null)}function _(P,F,B,b){let S=null,N=B.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(N!==void 0)S=N;else if(S=B.isPointLight===!0?l:o,e.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let et=S.uuid,w=F.uuid,R=c[et];R===void 0&&(R={},c[et]=R);let W=R[w];W===void 0&&(W=S.clone(),R[w]=W,F.addEventListener("dispose",k)),S=W}if(S.visible=F.visible,S.wireframe=F.wireframe,b===Ji?S.side=F.shadowSide!==null?F.shadowSide:F.side:S.side=F.shadowSide!==null?F.shadowSide:h[F.side],S.alphaMap=F.alphaMap,S.alphaTest=F.alphaTest,S.map=F.map,S.clipShadows=F.clipShadows,S.clippingPlanes=F.clippingPlanes,S.clipIntersection=F.clipIntersection,S.displacementMap=F.displacementMap,S.displacementScale=F.displacementScale,S.displacementBias=F.displacementBias,S.wireframeLinewidth=F.wireframeLinewidth,S.linewidth=F.linewidth,B.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let et=e.properties.get(S);et.light=B}return S}function v(P,F,B,b,S){if(P.visible===!1)return;if(P.layers.test(F.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===Ji)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,P.matrixWorld);let w=t.update(P),R=P.material;if(Array.isArray(R)){let W=w.groups;for(let V=0,it=W.length;V<it;V++){let ot=W[V],wt=R[ot.materialIndex];if(wt&&wt.visible){let Nt=_(P,wt,b,S);P.onBeforeShadow(e,P,F,B,w,Nt,ot),e.renderBufferDirect(B,null,w,Nt,P,ot),P.onAfterShadow(e,P,F,B,w,Nt,ot)}}}else if(R.visible){let W=_(P,R,b,S);P.onBeforeShadow(e,P,F,B,w,W,null),e.renderBufferDirect(B,null,w,W,P,null),P.onAfterShadow(e,P,F,B,w,W,null)}}let et=P.children;for(let w=0,R=et.length;w<R;w++)v(et[w],F,B,b,S)}function k(P){P.target.removeEventListener("dispose",k);for(let B in c){let b=c[B],S=P.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var A2={[hc]:fc,[uc]:mc,[dc]:gc,[Fr]:pc,[fc]:hc,[mc]:uc,[gc]:dc,[pc]:Fr};function C2(e,t){function n(){let G=!1,L=new nn,O=null,J=new nn(0,0,0,0);return{setMask:function(st){O!==st&&!G&&(e.colorMask(st,st,st,st),O=st)},setLocked:function(st){G=st},setClear:function(st,mt,pt,Kt,Ne){Ne===!0&&(st*=Kt,mt*=Kt,pt*=Kt),L.set(st,mt,pt,Kt),J.equals(L)===!1&&(e.clearColor(st,mt,pt,Kt),J.copy(L))},reset:function(){G=!1,O=null,J.set(-1,0,0,0)}}}function i(){let G=!1,L=!1,O=null,J=null,st=null;return{setReversed:function(mt){if(L!==mt){let pt=t.get("EXT_clip_control");L?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT);let Kt=st;st=null,this.setClear(Kt)}L=mt},getReversed:function(){return L},setTest:function(mt){mt?rt(e.DEPTH_TEST):St(e.DEPTH_TEST)},setMask:function(mt){O!==mt&&!G&&(e.depthMask(mt),O=mt)},setFunc:function(mt){if(L&&(mt=A2[mt]),J!==mt){switch(mt){case hc:e.depthFunc(e.NEVER);break;case fc:e.depthFunc(e.ALWAYS);break;case uc:e.depthFunc(e.LESS);break;case Fr:e.depthFunc(e.LEQUAL);break;case dc:e.depthFunc(e.EQUAL);break;case pc:e.depthFunc(e.GEQUAL);break;case mc:e.depthFunc(e.GREATER);break;case gc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}J=mt}},setLocked:function(mt){G=mt},setClear:function(mt){st!==mt&&(L&&(mt=1-mt),e.clearDepth(mt),st=mt)},reset:function(){G=!1,O=null,J=null,st=null,L=!1}}}function s(){let G=!1,L=null,O=null,J=null,st=null,mt=null,pt=null,Kt=null,Ne=null;return{setTest:function(be){G||(be?rt(e.STENCIL_TEST):St(e.STENCIL_TEST))},setMask:function(be){L!==be&&!G&&(e.stencilMask(be),L=be)},setFunc:function(be,Pe,tn){(O!==be||J!==Pe||st!==tn)&&(e.stencilFunc(be,Pe,tn),O=be,J=Pe,st=tn)},setOp:function(be,Pe,tn){(mt!==be||pt!==Pe||Kt!==tn)&&(e.stencilOp(be,Pe,tn),mt=be,pt=Pe,Kt=tn)},setLocked:function(be){G=be},setClear:function(be){Ne!==be&&(e.clearStencil(be),Ne=be)},reset:function(){G=!1,L=null,O=null,J=null,st=null,mt=null,pt=null,Kt=null,Ne=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},h={},u=new WeakMap,p=[],m=null,y=!1,g=null,d=null,x=null,_=null,v=null,k=null,P=null,F=new Ce(0,0,0),B=0,b=!1,S=null,N=null,et=null,w=null,R=null,W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,it=0,ot=e.getParameter(e.VERSION);ot.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(ot)[1]),V=it>=1):ot.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),V=it>=2);let wt=null,Nt={},Ht=e.getParameter(e.SCISSOR_BOX),le=e.getParameter(e.VIEWPORT),me=new nn().fromArray(Ht),vt=new nn().fromArray(le);function nt(G,L,O,J){let st=new Uint8Array(4),mt=e.createTexture();e.bindTexture(G,mt),e.texParameteri(G,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(G,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let pt=0;pt<O;pt++)G===e.TEXTURE_3D||G===e.TEXTURE_2D_ARRAY?e.texImage3D(L,0,e.RGBA,1,1,J,0,e.RGBA,e.UNSIGNED_BYTE,st):e.texImage2D(L+pt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,st);return mt}let lt={};lt[e.TEXTURE_2D]=nt(e.TEXTURE_2D,e.TEXTURE_2D,1),lt[e.TEXTURE_CUBE_MAP]=nt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[e.TEXTURE_2D_ARRAY]=nt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),lt[e.TEXTURE_3D]=nt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(e.DEPTH_TEST),a.setFunc(Fr),pe(!1),ge(wf),rt(e.CULL_FACE),tt(Ss);function rt(G){f[G]!==!0&&(e.enable(G),f[G]=!0)}function St(G){f[G]!==!1&&(e.disable(G),f[G]=!1)}function Rt(G,L){return h[G]!==L?(e.bindFramebuffer(G,L),h[G]=L,G===e.DRAW_FRAMEBUFFER&&(h[e.FRAMEBUFFER]=L),G===e.FRAMEBUFFER&&(h[e.DRAW_FRAMEBUFFER]=L),!0):!1}function Vt(G,L){let O=p,J=!1;if(G){O=u.get(L),O===void 0&&(O=[],u.set(L,O));let st=G.textures;if(O.length!==st.length||O[0]!==e.COLOR_ATTACHMENT0){for(let mt=0,pt=st.length;mt<pt;mt++)O[mt]=e.COLOR_ATTACHMENT0+mt;O.length=st.length,J=!0}}else O[0]!==e.BACK&&(O[0]=e.BACK,J=!0);J&&e.drawBuffers(O)}function Zt(G){return m!==G?(e.useProgram(G),m=G,!0):!1}let ie={[$s]:e.FUNC_ADD,[ip]:e.FUNC_SUBTRACT,[sp]:e.FUNC_REVERSE_SUBTRACT};ie[rp]=e.MIN,ie[op]=e.MAX;let fe={[ap]:e.ZERO,[lp]:e.ONE,[cp]:e.SRC_COLOR,[lc]:e.SRC_ALPHA,[mp]:e.SRC_ALPHA_SATURATE,[dp]:e.DST_COLOR,[fp]:e.DST_ALPHA,[hp]:e.ONE_MINUS_SRC_COLOR,[cc]:e.ONE_MINUS_SRC_ALPHA,[pp]:e.ONE_MINUS_DST_COLOR,[up]:e.ONE_MINUS_DST_ALPHA,[gp]:e.CONSTANT_COLOR,[xp]:e.ONE_MINUS_CONSTANT_COLOR,[yp]:e.CONSTANT_ALPHA,[_p]:e.ONE_MINUS_CONSTANT_ALPHA};function tt(G,L,O,J,st,mt,pt,Kt,Ne,be){if(G===Ss){y===!0&&(St(e.BLEND),y=!1);return}if(y===!1&&(rt(e.BLEND),y=!0),G!==np){if(G!==g||be!==b){if((d!==$s||v!==$s)&&(e.blendEquation(e.FUNC_ADD),d=$s,v=$s),be)switch(G){case Lr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Tf:e.blendFunc(e.ONE,e.ONE);break;case Ef:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Af:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Lr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Tf:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Ef:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Af:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}x=null,_=null,k=null,P=null,F.set(0,0,0),B=0,g=G,b=be}return}st=st||L,mt=mt||O,pt=pt||J,(L!==d||st!==v)&&(e.blendEquationSeparate(ie[L],ie[st]),d=L,v=st),(O!==x||J!==_||mt!==k||pt!==P)&&(e.blendFuncSeparate(fe[O],fe[J],fe[mt],fe[pt]),x=O,_=J,k=mt,P=pt),(Kt.equals(F)===!1||Ne!==B)&&(e.blendColor(Kt.r,Kt.g,Kt.b,Ne),F.copy(Kt),B=Ne),g=G,b=!1}function He(G,L){G.side===ei?St(e.CULL_FACE):rt(e.CULL_FACE);let O=G.side===Wn;L&&(O=!O),pe(O),G.blending===Lr&&G.transparent===!1?tt(Ss):tt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let J=G.stencilWrite;o.setTest(J),J&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ee(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?rt(e.SAMPLE_ALPHA_TO_COVERAGE):St(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(G){S!==G&&(G?e.frontFace(e.CW):e.frontFace(e.CCW),S=G)}function ge(G){G!==Qd?(rt(e.CULL_FACE),G!==N&&(G===wf?e.cullFace(e.BACK):G===tp?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):St(e.CULL_FACE),N=G}function ee(G){G!==et&&(V&&e.lineWidth(G),et=G)}function Ee(G,L,O){G?(rt(e.POLYGON_OFFSET_FILL),(w!==L||R!==O)&&(e.polygonOffset(L,O),w=L,R=O)):St(e.POLYGON_OFFSET_FILL)}function Yt(G){G?rt(e.SCISSOR_TEST):St(e.SCISSOR_TEST)}function z(G){G===void 0&&(G=e.TEXTURE0+W-1),wt!==G&&(e.activeTexture(G),wt=G)}function A(G,L,O){O===void 0&&(wt===null?O=e.TEXTURE0+W-1:O=wt);let J=Nt[O];J===void 0&&(J={type:void 0,texture:void 0},Nt[O]=J),(J.type!==G||J.texture!==L)&&(wt!==O&&(e.activeTexture(O),wt=O),e.bindTexture(G,L||lt[G]),J.type=G,J.texture=L)}function ut(){let G=Nt[wt];G!==void 0&&G.type!==void 0&&(e.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function bt(){try{e.compressedTexImage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ct(){try{e.compressedTexImage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{e.texSubImage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Jt(){try{e.texSubImage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ft(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xt(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Me(){try{e.texStorage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function X(){try{e.texStorage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function H(){try{e.texImage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{e.texImage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(G){me.equals(G)===!1&&(e.scissor(G.x,G.y,G.z,G.w),me.copy(G))}function ct(G){vt.equals(G)===!1&&(e.viewport(G.x,G.y,G.z,G.w),vt.copy(G))}function Pt(G,L){let O=c.get(L);O===void 0&&(O=new WeakMap,c.set(L,O));let J=O.get(G);J===void 0&&(J=e.getUniformBlockIndex(L,G.name),O.set(G,J))}function It(G,L){let J=c.get(L).get(G);l.get(L)!==J&&(e.uniformBlockBinding(L,J,G.__bindingPointIndex),l.set(L,J))}function $t(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),f={},wt=null,Nt={},h={},u=new WeakMap,p=[],m=null,y=!1,g=null,d=null,x=null,_=null,v=null,k=null,P=null,F=new Ce(0,0,0),B=0,b=!1,S=null,N=null,et=null,w=null,R=null,me.set(0,0,e.canvas.width,e.canvas.height),vt.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:St,bindFramebuffer:Rt,drawBuffers:Vt,useProgram:Zt,setBlending:tt,setMaterial:He,setFlipSided:pe,setCullFace:ge,setLineWidth:ee,setPolygonOffset:Ee,setScissorTest:Yt,activeTexture:z,bindTexture:A,unbindTexture:ut,compressedTexImage2D:bt,compressedTexImage3D:Ct,texImage2D:H,texImage3D:ht,updateUBOMapping:Pt,uniformBlockBinding:It,texStorage2D:Me,texStorage3D:X,texSubImage2D:_t,texSubImage3D:Jt,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Xt,scissor:yt,viewport:ct,reset:$t}}function Su(e,t,n,i){let s=R2(i);switch(n){case Ou:return e*t;case zu:return e*t;case Bu:return e*t*2;case Vu:return e*t/s.components*s.byteLength;case Fh:return e*t/s.components*s.byteLength;case Hu:return e*t*2/s.components*s.byteLength;case Oh:return e*t*2/s.components*s.byteLength;case ku:return e*t*3/s.components*s.byteLength;case Mi:return e*t*4/s.components*s.byteLength;case kh:return e*t*4/s.components*s.byteLength;case Pa:case La:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Da:case Na:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bc:case wc:return Math.max(e,16)*Math.max(t,8)/4;case Mc:case Sc:return Math.max(e,8)*Math.max(t,8)/2;case Tc:case Ec:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ac:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case kc:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case zc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ua:case Hc:case Gc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Gu:case Wc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Xc:case qc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function R2(e){switch(e){case es:case Nu:return{byteLength:1,components:1};case To:case Uu:case Fo:return{byteLength:2,components:1};case Nh:case Uh:return{byteLength:2,components:4};case nr:case Dh:case Ki:return{byteLength:4,components:1};case Fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function I2(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,f=new WeakMap,h,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,A){return p?new OffscreenCanvas(z,A):ka("canvas")}function y(z,A,ut){let bt=1,Ct=Yt(z);if((Ct.width>ut||Ct.height>ut)&&(bt=ut/Math.max(Ct.width,Ct.height)),bt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let _t=Math.floor(bt*Ct.width),Jt=Math.floor(bt*Ct.height);h===void 0&&(h=m(_t,Jt));let Ft=A?m(_t,Jt):h;return Ft.width=_t,Ft.height=Jt,Ft.getContext("2d").drawImage(z,0,0,_t,Jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+_t+"x"+Jt+")."),Ft}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),z;return z}function g(z){return z.generateMipmaps}function d(z){e.generateMipmap(z)}function x(z){return z.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?e.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(z,A,ut,bt,Ct=!1){if(z!==null){if(e[z]!==void 0)return e[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let _t=A;if(A===e.RED&&(ut===e.FLOAT&&(_t=e.R32F),ut===e.HALF_FLOAT&&(_t=e.R16F),ut===e.UNSIGNED_BYTE&&(_t=e.R8)),A===e.RED_INTEGER&&(ut===e.UNSIGNED_BYTE&&(_t=e.R8UI),ut===e.UNSIGNED_SHORT&&(_t=e.R16UI),ut===e.UNSIGNED_INT&&(_t=e.R32UI),ut===e.BYTE&&(_t=e.R8I),ut===e.SHORT&&(_t=e.R16I),ut===e.INT&&(_t=e.R32I)),A===e.RG&&(ut===e.FLOAT&&(_t=e.RG32F),ut===e.HALF_FLOAT&&(_t=e.RG16F),ut===e.UNSIGNED_BYTE&&(_t=e.RG8)),A===e.RG_INTEGER&&(ut===e.UNSIGNED_BYTE&&(_t=e.RG8UI),ut===e.UNSIGNED_SHORT&&(_t=e.RG16UI),ut===e.UNSIGNED_INT&&(_t=e.RG32UI),ut===e.BYTE&&(_t=e.RG8I),ut===e.SHORT&&(_t=e.RG16I),ut===e.INT&&(_t=e.RG32I)),A===e.RGB_INTEGER&&(ut===e.UNSIGNED_BYTE&&(_t=e.RGB8UI),ut===e.UNSIGNED_SHORT&&(_t=e.RGB16UI),ut===e.UNSIGNED_INT&&(_t=e.RGB32UI),ut===e.BYTE&&(_t=e.RGB8I),ut===e.SHORT&&(_t=e.RGB16I),ut===e.INT&&(_t=e.RGB32I)),A===e.RGBA_INTEGER&&(ut===e.UNSIGNED_BYTE&&(_t=e.RGBA8UI),ut===e.UNSIGNED_SHORT&&(_t=e.RGBA16UI),ut===e.UNSIGNED_INT&&(_t=e.RGBA32UI),ut===e.BYTE&&(_t=e.RGBA8I),ut===e.SHORT&&(_t=e.RGBA16I),ut===e.INT&&(_t=e.RGBA32I)),A===e.RGB&&ut===e.UNSIGNED_INT_5_9_9_9_REV&&(_t=e.RGB9_E5),A===e.RGBA){let Jt=Ct?el:Le.getTransfer(bt);ut===e.FLOAT&&(_t=e.RGBA32F),ut===e.HALF_FLOAT&&(_t=e.RGBA16F),ut===e.UNSIGNED_BYTE&&(_t=Jt===Ge?e.SRGB8_ALPHA8:e.RGBA8),ut===e.UNSIGNED_SHORT_4_4_4_4&&(_t=e.RGBA4),ut===e.UNSIGNED_SHORT_5_5_5_1&&(_t=e.RGB5_A1)}return(_t===e.R16F||_t===e.R32F||_t===e.RG16F||_t===e.RG32F||_t===e.RGBA16F||_t===e.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function v(z,A){let ut;return z?A===null||A===nr||A===zr?ut=e.DEPTH24_STENCIL8:A===Ki?ut=e.DEPTH32F_STENCIL8:A===To&&(ut=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===nr||A===zr?ut=e.DEPTH_COMPONENT24:A===Ki?ut=e.DEPTH_COMPONENT32F:A===To&&(ut=e.DEPTH_COMPONENT16),ut}function k(z,A){return g(z)===!0||z.isFramebufferTexture&&z.minFilter!==bi&&z.minFilter!==Li?Math.log2(Math.max(A.width,A.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?A.mipmaps.length:1}function P(z){let A=z.target;A.removeEventListener("dispose",P),B(A),A.isVideoTexture&&f.delete(A)}function F(z){let A=z.target;A.removeEventListener("dispose",F),S(A)}function B(z){let A=i.get(z);if(A.__webglInit===void 0)return;let ut=z.source,bt=u.get(ut);if(bt){let Ct=bt[A.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&b(z),Object.keys(bt).length===0&&u.delete(ut)}i.remove(z)}function b(z){let A=i.get(z);e.deleteTexture(A.__webglTexture);let ut=z.source,bt=u.get(ut);delete bt[A.__cacheKey],a.memory.textures--}function S(z){let A=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(A.__webglFramebuffer[bt]))for(let Ct=0;Ct<A.__webglFramebuffer[bt].length;Ct++)e.deleteFramebuffer(A.__webglFramebuffer[bt][Ct]);else e.deleteFramebuffer(A.__webglFramebuffer[bt]);A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer[bt])}else{if(Array.isArray(A.__webglFramebuffer))for(let bt=0;bt<A.__webglFramebuffer.length;bt++)e.deleteFramebuffer(A.__webglFramebuffer[bt]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&e.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let bt=0;bt<A.__webglColorRenderbuffer.length;bt++)A.__webglColorRenderbuffer[bt]&&e.deleteRenderbuffer(A.__webglColorRenderbuffer[bt]);A.__webglDepthRenderbuffer&&e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ut=z.textures;for(let bt=0,Ct=ut.length;bt<Ct;bt++){let _t=i.get(ut[bt]);_t.__webglTexture&&(e.deleteTexture(_t.__webglTexture),a.memory.textures--),i.remove(ut[bt])}i.remove(z)}let N=0;function et(){N=0}function w(){let z=N;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),N+=1,z}function R(z){let A=[];return A.push(z.wrapS),A.push(z.wrapT),A.push(z.wrapR||0),A.push(z.magFilter),A.push(z.minFilter),A.push(z.anisotropy),A.push(z.internalFormat),A.push(z.format),A.push(z.type),A.push(z.generateMipmaps),A.push(z.premultiplyAlpha),A.push(z.flipY),A.push(z.unpackAlignment),A.push(z.colorSpace),A.join()}function W(z,A){let ut=i.get(z);if(z.isVideoTexture&&ee(z),z.isRenderTargetTexture===!1&&z.version>0&&ut.__version!==z.version){let bt=z.image;if(bt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{vt(ut,z,A);return}}n.bindTexture(e.TEXTURE_2D,ut.__webglTexture,e.TEXTURE0+A)}function V(z,A){let ut=i.get(z);if(z.version>0&&ut.__version!==z.version){vt(ut,z,A);return}n.bindTexture(e.TEXTURE_2D_ARRAY,ut.__webglTexture,e.TEXTURE0+A)}function it(z,A){let ut=i.get(z);if(z.version>0&&ut.__version!==z.version){vt(ut,z,A);return}n.bindTexture(e.TEXTURE_3D,ut.__webglTexture,e.TEXTURE0+A)}function ot(z,A){let ut=i.get(z);if(z.version>0&&ut.__version!==z.version){nt(ut,z,A);return}n.bindTexture(e.TEXTURE_CUBE_MAP,ut.__webglTexture,e.TEXTURE0+A)}let wt={[_c]:e.REPEAT,[tr]:e.CLAMP_TO_EDGE,[vc]:e.MIRRORED_REPEAT},Nt={[bi]:e.NEAREST,[Rp]:e.NEAREST_MIPMAP_NEAREST,[oa]:e.NEAREST_MIPMAP_LINEAR,[Li]:e.LINEAR,[Cl]:e.LINEAR_MIPMAP_NEAREST,[er]:e.LINEAR_MIPMAP_LINEAR},Ht={[Dp]:e.NEVER,[zp]:e.ALWAYS,[Np]:e.LESS,[Xu]:e.LEQUAL,[Up]:e.EQUAL,[kp]:e.GEQUAL,[Fp]:e.GREATER,[Op]:e.NOTEQUAL};function le(z,A){if(A.type===Ki&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Li||A.magFilter===Cl||A.magFilter===oa||A.magFilter===er||A.minFilter===Li||A.minFilter===Cl||A.minFilter===oa||A.minFilter===er)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(z,e.TEXTURE_WRAP_S,wt[A.wrapS]),e.texParameteri(z,e.TEXTURE_WRAP_T,wt[A.wrapT]),(z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY)&&e.texParameteri(z,e.TEXTURE_WRAP_R,wt[A.wrapR]),e.texParameteri(z,e.TEXTURE_MAG_FILTER,Nt[A.magFilter]),e.texParameteri(z,e.TEXTURE_MIN_FILTER,Nt[A.minFilter]),A.compareFunction&&(e.texParameteri(z,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(z,e.TEXTURE_COMPARE_FUNC,Ht[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===bi||A.minFilter!==oa&&A.minFilter!==er||A.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");e.texParameterf(z,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function me(z,A){let ut=!1;z.__webglInit===void 0&&(z.__webglInit=!0,A.addEventListener("dispose",P));let bt=A.source,Ct=u.get(bt);Ct===void 0&&(Ct={},u.set(bt,Ct));let _t=R(A);if(_t!==z.__cacheKey){Ct[_t]===void 0&&(Ct[_t]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,ut=!0),Ct[_t].usedTimes++;let Jt=Ct[z.__cacheKey];Jt!==void 0&&(Ct[z.__cacheKey].usedTimes--,Jt.usedTimes===0&&b(A)),z.__cacheKey=_t,z.__webglTexture=Ct[_t].texture}return ut}function vt(z,A,ut){let bt=e.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(bt=e.TEXTURE_2D_ARRAY),A.isData3DTexture&&(bt=e.TEXTURE_3D);let Ct=me(z,A),_t=A.source;n.bindTexture(bt,z.__webglTexture,e.TEXTURE0+ut);let Jt=i.get(_t);if(_t.version!==Jt.__version||Ct===!0){n.activeTexture(e.TEXTURE0+ut);let Ft=Le.getPrimaries(Le.workingColorSpace),Xt=A.colorSpace===Ms?null:Le.getPrimaries(A.colorSpace),Me=A.colorSpace===Ms||Ft===Xt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let X=y(A.image,!1,s.maxTextureSize);X=Ee(A,X);let H=r.convert(A.format,A.colorSpace),ht=r.convert(A.type),yt=_(A.internalFormat,H,ht,A.colorSpace,A.isVideoTexture);le(bt,A);let ct,Pt=A.mipmaps,It=A.isVideoTexture!==!0,$t=Jt.__version===void 0||Ct===!0,G=_t.dataReady,L=k(A,X);if(A.isDepthTexture)yt=v(A.format===Br,A.type),$t&&(It?n.texStorage2D(e.TEXTURE_2D,1,yt,X.width,X.height):n.texImage2D(e.TEXTURE_2D,0,yt,X.width,X.height,0,H,ht,null));else if(A.isDataTexture)if(Pt.length>0){It&&$t&&n.texStorage2D(e.TEXTURE_2D,L,yt,Pt[0].width,Pt[0].height);for(let O=0,J=Pt.length;O<J;O++)ct=Pt[O],It?G&&n.texSubImage2D(e.TEXTURE_2D,O,0,0,ct.width,ct.height,H,ht,ct.data):n.texImage2D(e.TEXTURE_2D,O,yt,ct.width,ct.height,0,H,ht,ct.data);A.generateMipmaps=!1}else It?($t&&n.texStorage2D(e.TEXTURE_2D,L,yt,X.width,X.height),G&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,X.width,X.height,H,ht,X.data)):n.texImage2D(e.TEXTURE_2D,0,yt,X.width,X.height,0,H,ht,X.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){It&&$t&&n.texStorage3D(e.TEXTURE_2D_ARRAY,L,yt,Pt[0].width,Pt[0].height,X.depth);for(let O=0,J=Pt.length;O<J;O++)if(ct=Pt[O],A.format!==Mi)if(H!==null)if(It){if(G)if(A.layerUpdates.size>0){let st=Su(ct.width,ct.height,A.format,A.type);for(let mt of A.layerUpdates){let pt=ct.data.subarray(mt*st/ct.data.BYTES_PER_ELEMENT,(mt+1)*st/ct.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,O,0,0,mt,ct.width,ct.height,1,H,pt)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,O,0,0,0,ct.width,ct.height,X.depth,H,ct.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,O,yt,ct.width,ct.height,X.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?G&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,O,0,0,0,ct.width,ct.height,X.depth,H,ht,ct.data):n.texImage3D(e.TEXTURE_2D_ARRAY,O,yt,ct.width,ct.height,X.depth,0,H,ht,ct.data)}else{It&&$t&&n.texStorage2D(e.TEXTURE_2D,L,yt,Pt[0].width,Pt[0].height);for(let O=0,J=Pt.length;O<J;O++)ct=Pt[O],A.format!==Mi?H!==null?It?G&&n.compressedTexSubImage2D(e.TEXTURE_2D,O,0,0,ct.width,ct.height,H,ct.data):n.compressedTexImage2D(e.TEXTURE_2D,O,yt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?G&&n.texSubImage2D(e.TEXTURE_2D,O,0,0,ct.width,ct.height,H,ht,ct.data):n.texImage2D(e.TEXTURE_2D,O,yt,ct.width,ct.height,0,H,ht,ct.data)}else if(A.isDataArrayTexture)if(It){if($t&&n.texStorage3D(e.TEXTURE_2D_ARRAY,L,yt,X.width,X.height,X.depth),G)if(A.layerUpdates.size>0){let O=Su(X.width,X.height,A.format,A.type);for(let J of A.layerUpdates){let st=X.data.subarray(J*O/X.data.BYTES_PER_ELEMENT,(J+1)*O/X.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,J,X.width,X.height,1,H,ht,st)}A.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,H,ht,X.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,yt,X.width,X.height,X.depth,0,H,ht,X.data);else if(A.isData3DTexture)It?($t&&n.texStorage3D(e.TEXTURE_3D,L,yt,X.width,X.height,X.depth),G&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,H,ht,X.data)):n.texImage3D(e.TEXTURE_3D,0,yt,X.width,X.height,X.depth,0,H,ht,X.data);else if(A.isFramebufferTexture){if($t)if(It)n.texStorage2D(e.TEXTURE_2D,L,yt,X.width,X.height);else{let O=X.width,J=X.height;for(let st=0;st<L;st++)n.texImage2D(e.TEXTURE_2D,st,yt,O,J,0,H,ht,null),O>>=1,J>>=1}}else if(Pt.length>0){if(It&&$t){let O=Yt(Pt[0]);n.texStorage2D(e.TEXTURE_2D,L,yt,O.width,O.height)}for(let O=0,J=Pt.length;O<J;O++)ct=Pt[O],It?G&&n.texSubImage2D(e.TEXTURE_2D,O,0,0,H,ht,ct):n.texImage2D(e.TEXTURE_2D,O,yt,H,ht,ct);A.generateMipmaps=!1}else if(It){if($t){let O=Yt(X);n.texStorage2D(e.TEXTURE_2D,L,yt,O.width,O.height)}G&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,H,ht,X)}else n.texImage2D(e.TEXTURE_2D,0,yt,H,ht,X);g(A)&&d(bt),Jt.__version=_t.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function nt(z,A,ut){if(A.image.length!==6)return;let bt=me(z,A),Ct=A.source;n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+ut);let _t=i.get(Ct);if(Ct.version!==_t.__version||bt===!0){n.activeTexture(e.TEXTURE0+ut);let Jt=Le.getPrimaries(Le.workingColorSpace),Ft=A.colorSpace===Ms?null:Le.getPrimaries(A.colorSpace),Xt=A.colorSpace===Ms||Jt===Ft?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Me=A.isCompressedTexture||A.image[0].isCompressedTexture,X=A.image[0]&&A.image[0].isDataTexture,H=[];for(let J=0;J<6;J++)!Me&&!X?H[J]=y(A.image[J],!0,s.maxCubemapSize):H[J]=X?A.image[J].image:A.image[J],H[J]=Ee(A,H[J]);let ht=H[0],yt=r.convert(A.format,A.colorSpace),ct=r.convert(A.type),Pt=_(A.internalFormat,yt,ct,A.colorSpace),It=A.isVideoTexture!==!0,$t=_t.__version===void 0||bt===!0,G=Ct.dataReady,L=k(A,ht);le(e.TEXTURE_CUBE_MAP,A);let O;if(Me){It&&$t&&n.texStorage2D(e.TEXTURE_CUBE_MAP,L,Pt,ht.width,ht.height);for(let J=0;J<6;J++){O=H[J].mipmaps;for(let st=0;st<O.length;st++){let mt=O[st];A.format!==Mi?yt!==null?It?G&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,st,0,0,mt.width,mt.height,yt,mt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,st,Pt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?G&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,st,0,0,mt.width,mt.height,yt,ct,mt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,st,Pt,mt.width,mt.height,0,yt,ct,mt.data)}}}else{if(O=A.mipmaps,It&&$t){O.length>0&&L++;let J=Yt(H[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,L,Pt,J.width,J.height)}for(let J=0;J<6;J++)if(X){It?G&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,H[J].width,H[J].height,yt,ct,H[J].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Pt,H[J].width,H[J].height,0,yt,ct,H[J].data);for(let st=0;st<O.length;st++){let pt=O[st].image[J].image;It?G&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,st+1,0,0,pt.width,pt.height,yt,ct,pt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,st+1,Pt,pt.width,pt.height,0,yt,ct,pt.data)}}else{It?G&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,yt,ct,H[J]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Pt,yt,ct,H[J]);for(let st=0;st<O.length;st++){let mt=O[st];It?G&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,st+1,0,0,yt,ct,mt.image[J]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,st+1,Pt,yt,ct,mt.image[J])}}}g(A)&&d(e.TEXTURE_CUBE_MAP),_t.__version=Ct.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function lt(z,A,ut,bt,Ct,_t){let Jt=r.convert(ut.format,ut.colorSpace),Ft=r.convert(ut.type),Xt=_(ut.internalFormat,Jt,Ft,ut.colorSpace),Me=i.get(A),X=i.get(ut);if(X.__renderTarget=A,!Me.__hasExternalTextures){let H=Math.max(1,A.width>>_t),ht=Math.max(1,A.height>>_t);Ct===e.TEXTURE_3D||Ct===e.TEXTURE_2D_ARRAY?n.texImage3D(Ct,_t,Xt,H,ht,A.depth,0,Jt,Ft,null):n.texImage2D(Ct,_t,Xt,H,ht,0,Jt,Ft,null)}n.bindFramebuffer(e.FRAMEBUFFER,z),ge(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,bt,Ct,X.__webglTexture,0,pe(A)):(Ct===e.TEXTURE_2D||Ct>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,bt,Ct,X.__webglTexture,_t),n.bindFramebuffer(e.FRAMEBUFFER,null)}function rt(z,A,ut){if(e.bindRenderbuffer(e.RENDERBUFFER,z),A.depthBuffer){let bt=A.depthTexture,Ct=bt&&bt.isDepthTexture?bt.type:null,_t=v(A.stencilBuffer,Ct),Jt=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ft=pe(A);ge(A)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ft,_t,A.width,A.height):ut?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ft,_t,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,_t,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Jt,e.RENDERBUFFER,z)}else{let bt=A.textures;for(let Ct=0;Ct<bt.length;Ct++){let _t=bt[Ct],Jt=r.convert(_t.format,_t.colorSpace),Ft=r.convert(_t.type),Xt=_(_t.internalFormat,Jt,Ft,_t.colorSpace),Me=pe(A);ut&&ge(A)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me,Xt,A.width,A.height):ge(A)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me,Xt,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,Xt,A.width,A.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function St(z,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,z),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let bt=i.get(A.depthTexture);bt.__renderTarget=A,(!bt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),W(A.depthTexture,0);let Ct=bt.__webglTexture,_t=pe(A);if(A.depthTexture.format===Dr)ge(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Ct,0,_t):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Ct,0);else if(A.depthTexture.format===Br)ge(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Ct,0,_t):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Ct,0);else throw new Error("Unknown depthTexture format")}function Rt(z){let A=i.get(z),ut=z.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==z.depthTexture){let bt=z.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),bt){let Ct=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,bt.removeEventListener("dispose",Ct)};bt.addEventListener("dispose",Ct),A.__depthDisposeCallback=Ct}A.__boundDepthTexture=bt}if(z.depthTexture&&!A.__autoAllocateDepthBuffer){if(ut)throw new Error("target.depthTexture not supported in Cube render targets");St(A.__webglFramebuffer,z)}else if(ut){A.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[bt]),A.__webglDepthbuffer[bt]===void 0)A.__webglDepthbuffer[bt]=e.createRenderbuffer(),rt(A.__webglDepthbuffer[bt],z,!1);else{let Ct=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer[bt];e.bindRenderbuffer(e.RENDERBUFFER,_t),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ct,e.RENDERBUFFER,_t)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=e.createRenderbuffer(),rt(A.__webglDepthbuffer,z,!1);else{let bt=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ct=A.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Ct),e.framebufferRenderbuffer(e.FRAMEBUFFER,bt,e.RENDERBUFFER,Ct)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Vt(z,A,ut){let bt=i.get(z);A!==void 0&&lt(bt.__webglFramebuffer,z,z.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),ut!==void 0&&Rt(z)}function Zt(z){let A=z.texture,ut=i.get(z),bt=i.get(A);z.addEventListener("dispose",F);let Ct=z.textures,_t=z.isWebGLCubeRenderTarget===!0,Jt=Ct.length>1;if(Jt||(bt.__webglTexture===void 0&&(bt.__webglTexture=e.createTexture()),bt.__version=A.version,a.memory.textures++),_t){ut.__webglFramebuffer=[];for(let Ft=0;Ft<6;Ft++)if(A.mipmaps&&A.mipmaps.length>0){ut.__webglFramebuffer[Ft]=[];for(let Xt=0;Xt<A.mipmaps.length;Xt++)ut.__webglFramebuffer[Ft][Xt]=e.createFramebuffer()}else ut.__webglFramebuffer[Ft]=e.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ut.__webglFramebuffer=[];for(let Ft=0;Ft<A.mipmaps.length;Ft++)ut.__webglFramebuffer[Ft]=e.createFramebuffer()}else ut.__webglFramebuffer=e.createFramebuffer();if(Jt)for(let Ft=0,Xt=Ct.length;Ft<Xt;Ft++){let Me=i.get(Ct[Ft]);Me.__webglTexture===void 0&&(Me.__webglTexture=e.createTexture(),a.memory.textures++)}if(z.samples>0&&ge(z)===!1){ut.__webglMultisampledFramebuffer=e.createFramebuffer(),ut.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let Ft=0;Ft<Ct.length;Ft++){let Xt=Ct[Ft];ut.__webglColorRenderbuffer[Ft]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,ut.__webglColorRenderbuffer[Ft]);let Me=r.convert(Xt.format,Xt.colorSpace),X=r.convert(Xt.type),H=_(Xt.internalFormat,Me,X,Xt.colorSpace,z.isXRRenderTarget===!0),ht=pe(z);e.renderbufferStorageMultisample(e.RENDERBUFFER,ht,H,z.width,z.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ft,e.RENDERBUFFER,ut.__webglColorRenderbuffer[Ft])}e.bindRenderbuffer(e.RENDERBUFFER,null),z.depthBuffer&&(ut.__webglDepthRenderbuffer=e.createRenderbuffer(),rt(ut.__webglDepthRenderbuffer,z,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(_t){n.bindTexture(e.TEXTURE_CUBE_MAP,bt.__webglTexture),le(e.TEXTURE_CUBE_MAP,A);for(let Ft=0;Ft<6;Ft++)if(A.mipmaps&&A.mipmaps.length>0)for(let Xt=0;Xt<A.mipmaps.length;Xt++)lt(ut.__webglFramebuffer[Ft][Xt],z,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Xt);else lt(ut.__webglFramebuffer[Ft],z,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0);g(A)&&d(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Jt){for(let Ft=0,Xt=Ct.length;Ft<Xt;Ft++){let Me=Ct[Ft],X=i.get(Me);n.bindTexture(e.TEXTURE_2D,X.__webglTexture),le(e.TEXTURE_2D,Me),lt(ut.__webglFramebuffer,z,Me,e.COLOR_ATTACHMENT0+Ft,e.TEXTURE_2D,0),g(Me)&&d(e.TEXTURE_2D)}n.unbindTexture()}else{let Ft=e.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Ft=z.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Ft,bt.__webglTexture),le(Ft,A),A.mipmaps&&A.mipmaps.length>0)for(let Xt=0;Xt<A.mipmaps.length;Xt++)lt(ut.__webglFramebuffer[Xt],z,A,e.COLOR_ATTACHMENT0,Ft,Xt);else lt(ut.__webglFramebuffer,z,A,e.COLOR_ATTACHMENT0,Ft,0);g(A)&&d(Ft),n.unbindTexture()}z.depthBuffer&&Rt(z)}function ie(z){let A=z.textures;for(let ut=0,bt=A.length;ut<bt;ut++){let Ct=A[ut];if(g(Ct)){let _t=x(z),Jt=i.get(Ct).__webglTexture;n.bindTexture(_t,Jt),d(_t),n.unbindTexture()}}}let fe=[],tt=[];function He(z){if(z.samples>0){if(ge(z)===!1){let A=z.textures,ut=z.width,bt=z.height,Ct=e.COLOR_BUFFER_BIT,_t=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Jt=i.get(z),Ft=A.length>1;if(Ft)for(let Xt=0;Xt<A.length;Xt++)n.bindFramebuffer(e.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Xt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Jt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Xt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Xt=0;Xt<A.length;Xt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Ct|=e.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Ct|=e.STENCIL_BUFFER_BIT)),Ft){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Jt.__webglColorRenderbuffer[Xt]);let Me=i.get(A[Xt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Me,0)}e.blitFramebuffer(0,0,ut,bt,0,0,ut,bt,Ct,e.NEAREST),l===!0&&(fe.length=0,tt.length=0,fe.push(e.COLOR_ATTACHMENT0+Xt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(fe.push(_t),tt.push(_t),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,tt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Ft)for(let Xt=0;Xt<A.length;Xt++){n.bindFramebuffer(e.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Xt,e.RENDERBUFFER,Jt.__webglColorRenderbuffer[Xt]);let Me=i.get(A[Xt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Jt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Xt,e.TEXTURE_2D,Me,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let A=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[A])}}}function pe(z){return Math.min(s.maxSamples,z.samples)}function ge(z){let A=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ee(z){let A=a.render.frame;f.get(z)!==A&&(f.set(z,A),z.update())}function Ee(z,A){let ut=z.colorSpace,bt=z.format,Ct=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ut!==Jr&&ut!==Ms&&(Le.getTransfer(ut)===Ge?(bt!==Mi||Ct!==es)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ut)),A}function Yt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=w,this.resetTextureUnits=et,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=it,this.setTextureCube=ot,this.rebindTextures=Vt,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=ge}function P2(e,t){function n(i,s=Ms){let r,a=Le.getTransfer(s);if(i===es)return e.UNSIGNED_BYTE;if(i===Nh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Uh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Fu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Nu)return e.BYTE;if(i===Uu)return e.SHORT;if(i===To)return e.UNSIGNED_SHORT;if(i===Dh)return e.INT;if(i===nr)return e.UNSIGNED_INT;if(i===Ki)return e.FLOAT;if(i===Fo)return e.HALF_FLOAT;if(i===Ou)return e.ALPHA;if(i===ku)return e.RGB;if(i===Mi)return e.RGBA;if(i===zu)return e.LUMINANCE;if(i===Bu)return e.LUMINANCE_ALPHA;if(i===Dr)return e.DEPTH_COMPONENT;if(i===Br)return e.DEPTH_STENCIL;if(i===Vu)return e.RED;if(i===Fh)return e.RED_INTEGER;if(i===Hu)return e.RG;if(i===Oh)return e.RG_INTEGER;if(i===kh)return e.RGBA_INTEGER;if(i===Pa||i===La||i===Da||i===Na)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===bc||i===Sc||i===wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tc||i===Ec||i===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tc||i===Ec)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ac)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===kc||i===zc||i===Bc||i===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ic)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ua||i===Hc||i===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ua)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gu||i===Wc||i===Xc||i===qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ua)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var lh=class extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},bs=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},L2={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=n.getJointPose(y,i),d=this._getHandJoint(c,y);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(L2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new bs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},D2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N2=`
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

}`,ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){let s=new ni,r=t.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new hi({vertexShader:D2,fragmentShader:N2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ze(new Rs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends Es{constructor(t,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,p=null,m=null,y=new ch,g=n.getContextAttributes(),d=null,x=null,_=[],v=[],k=new se,P=null,F=new ti;F.viewport=new nn;let B=new ti;B.viewport=new nn;let b=[F,B],S=new lh,N=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(vt){let nt=_[vt];return nt===void 0&&(nt=new bo,_[vt]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(vt){let nt=_[vt];return nt===void 0&&(nt=new bo,_[vt]=nt),nt.getGripSpace()},this.getHand=function(vt){let nt=_[vt];return nt===void 0&&(nt=new bo,_[vt]=nt),nt.getHandSpace()};function w(vt){let nt=v.indexOf(vt.inputSource);if(nt===-1)return;let lt=_[nt];lt!==void 0&&(lt.update(vt.inputSource,vt.frame,c||a),lt.dispatchEvent({type:vt.type,data:vt.inputSource}))}function R(){s.removeEventListener("select",w),s.removeEventListener("selectstart",w),s.removeEventListener("selectend",w),s.removeEventListener("squeeze",w),s.removeEventListener("squeezestart",w),s.removeEventListener("squeezeend",w),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",W);for(let vt=0;vt<_.length;vt++){let nt=v[vt];nt!==null&&(v[vt]=null,_[vt].disconnect(nt))}N=null,et=null,y.reset(),t.setRenderTarget(d),p=null,u=null,h=null,s=null,x=null,me.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(k.width,k.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(vt){r=vt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(vt){o=vt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(vt){c=vt},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(vt){if(s=vt,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",w),s.addEventListener("selectstart",w),s.addEventListener("selectend",w),s.addEventListener("squeeze",w),s.addEventListener("squeezestart",w),s.addEventListener("squeezeend",w),s.addEventListener("end",R),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await n.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(k),s.renderState.layers===void 0){let nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ns(p.framebufferWidth,p.framebufferHeight,{format:Mi,type:es,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,lt=null,rt=null;g.depth&&(rt=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,nt=g.stencil?Br:Dr,lt=g.stencil?zr:nr);let St={colorFormat:n.RGBA8,depthFormat:rt,scaleFactor:r};h=new XRWebGLBinding(s,n),u=h.createProjectionLayer(St),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new ns(u.textureWidth,u.textureHeight,{format:Mi,type:es,depthTexture:new qa(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function W(vt){for(let nt=0;nt<vt.removed.length;nt++){let lt=vt.removed[nt],rt=v.indexOf(lt);rt>=0&&(v[rt]=null,_[rt].disconnect(lt))}for(let nt=0;nt<vt.added.length;nt++){let lt=vt.added[nt],rt=v.indexOf(lt);if(rt===-1){for(let Rt=0;Rt<_.length;Rt++)if(Rt>=v.length){v.push(lt),rt=Rt;break}else if(v[Rt]===null){v[Rt]=lt,rt=Rt;break}if(rt===-1)break}let St=_[rt];St&&St.connect(lt)}}let V=new Q,it=new Q;function ot(vt,nt,lt){V.setFromMatrixPosition(nt.matrixWorld),it.setFromMatrixPosition(lt.matrixWorld);let rt=V.distanceTo(it),St=nt.projectionMatrix.elements,Rt=lt.projectionMatrix.elements,Vt=St[14]/(St[10]-1),Zt=St[14]/(St[10]+1),ie=(St[9]+1)/St[5],fe=(St[9]-1)/St[5],tt=(St[8]-1)/St[0],He=(Rt[8]+1)/Rt[0],pe=Vt*tt,ge=Vt*He,ee=rt/(-tt+He),Ee=ee*-tt;if(nt.matrixWorld.decompose(vt.position,vt.quaternion,vt.scale),vt.translateX(Ee),vt.translateZ(ee),vt.matrixWorld.compose(vt.position,vt.quaternion,vt.scale),vt.matrixWorldInverse.copy(vt.matrixWorld).invert(),St[10]===-1)vt.projectionMatrix.copy(nt.projectionMatrix),vt.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Yt=Vt+ee,z=Zt+ee,A=pe-Ee,ut=ge+(rt-Ee),bt=ie*Zt/z*Yt,Ct=fe*Zt/z*Yt;vt.projectionMatrix.makePerspective(A,ut,bt,Ct,Yt,z),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert()}}function wt(vt,nt){nt===null?vt.matrixWorld.copy(vt.matrix):vt.matrixWorld.multiplyMatrices(nt.matrixWorld,vt.matrix),vt.matrixWorldInverse.copy(vt.matrixWorld).invert()}this.updateCamera=function(vt){if(s===null)return;let nt=vt.near,lt=vt.far;y.texture!==null&&(y.depthNear>0&&(nt=y.depthNear),y.depthFar>0&&(lt=y.depthFar)),S.near=B.near=F.near=nt,S.far=B.far=F.far=lt,(N!==S.near||et!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),N=S.near,et=S.far),F.layers.mask=vt.layers.mask|2,B.layers.mask=vt.layers.mask|4,S.layers.mask=F.layers.mask|B.layers.mask;let rt=vt.parent,St=S.cameras;wt(S,rt);for(let Rt=0;Rt<St.length;Rt++)wt(St[Rt],rt);St.length===2?ot(S,F,B):S.projectionMatrix.copy(F.projectionMatrix),Nt(vt,S,rt)};function Nt(vt,nt,lt){lt===null?vt.matrix.copy(nt.matrixWorld):(vt.matrix.copy(lt.matrixWorld),vt.matrix.invert(),vt.matrix.multiply(nt.matrixWorld)),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.updateMatrixWorld(!0),vt.projectionMatrix.copy(nt.projectionMatrix),vt.projectionMatrixInverse.copy(nt.projectionMatrixInverse),vt.isPerspectiveCamera&&(vt.fov=jc*2*Math.atan(1/vt.projectionMatrix.elements[5]),vt.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(vt){l=vt,u!==null&&(u.fixedFoveation=vt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=vt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(S)};let Ht=null;function le(vt,nt){if(f=nt.getViewerPose(c||a),m=nt,f!==null){let lt=f.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let rt=!1;lt.length!==S.cameras.length&&(S.cameras.length=0,rt=!0);for(let Rt=0;Rt<lt.length;Rt++){let Vt=lt[Rt],Zt=null;if(p!==null)Zt=p.getViewport(Vt);else{let fe=h.getViewSubImage(u,Vt);Zt=fe.viewport,Rt===0&&(t.setRenderTargetTextures(x,fe.colorTexture,u.ignoreDepthValues?void 0:fe.depthStencilTexture),t.setRenderTarget(x))}let ie=b[Rt];ie===void 0&&(ie=new ti,ie.layers.enable(Rt),ie.viewport=new nn,b[Rt]=ie),ie.matrix.fromArray(Vt.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Vt.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Rt===0&&(S.matrix.copy(ie.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),rt===!0&&S.cameras.push(ie)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){let Rt=h.getDepthInformation(lt[0]);Rt&&Rt.isValid&&Rt.texture&&y.init(t,Rt,s.renderState)}}for(let lt=0;lt<_.length;lt++){let rt=v[lt],St=_[lt];rt!==null&&St!==void 0&&St.update(rt,nt,c||a)}Ht&&Ht(vt,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),m=null}let me=new Zu;me.setAnimationLoop(le),this.setAnimationLoop=function(vt){Ht=vt},this.dispose=function(){}}},Zs=new Di,U2=new We;function F2(e,t){function n(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,ju(e)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),h(g,d)):d.isMeshPhongMaterial?(r(g,d),f(g,d)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,v)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),y(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,x,_):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,n(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Wn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,n(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Wn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,n(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,n(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=t.get(d),_=x.envMap,v=x.envMapRotation;_&&(g.envMap.value=_,Zs.copy(v),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),g.envMapRotation.value.setFromMatrix4(U2.makeRotationFromEuler(Zs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,x,_){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=_*.5,d.map&&(g.map.value=d.map,n(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function f(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,x){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Wn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function y(g,d){let x=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function O2(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let v=_.program;i.uniformBlockBinding(x,v)}function c(x,_){let v=s[x.id];v===void 0&&(m(x),v=f(x),s[x.id]=v,x.addEventListener("dispose",g));let k=_.program;i.updateUBOMapping(x,k);let P=t.render.frame;r[x.id]!==P&&(u(x),r[x.id]=P)}function f(x){let _=h();x.__bindingPointIndex=_;let v=e.createBuffer(),k=x.__size,P=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,k,P),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,v),v}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let _=s[x.id],v=x.uniforms,k=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let P=0,F=v.length;P<F;P++){let B=Array.isArray(v[P])?v[P]:[v[P]];for(let b=0,S=B.length;b<S;b++){let N=B[b];if(p(N,P,b,k)===!0){let et=N.__offset,w=Array.isArray(N.value)?N.value:[N.value],R=0;for(let W=0;W<w.length;W++){let V=w[W],it=y(V);typeof V=="number"||typeof V=="boolean"?(N.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,et+R,N.__data)):V.isMatrix3?(N.__data[0]=V.elements[0],N.__data[1]=V.elements[1],N.__data[2]=V.elements[2],N.__data[3]=0,N.__data[4]=V.elements[3],N.__data[5]=V.elements[4],N.__data[6]=V.elements[5],N.__data[7]=0,N.__data[8]=V.elements[6],N.__data[9]=V.elements[7],N.__data[10]=V.elements[8],N.__data[11]=0):(V.toArray(N.__data,R),R+=it.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,et,N.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(x,_,v,k){let P=x.value,F=_+"_"+v;if(k[F]===void 0)return typeof P=="number"||typeof P=="boolean"?k[F]=P:k[F]=P.clone(),!0;{let B=k[F];if(typeof P=="number"||typeof P=="boolean"){if(B!==P)return k[F]=P,!0}else if(B.equals(P)===!1)return B.copy(P),!0}return!1}function m(x){let _=x.uniforms,v=0,k=16;for(let F=0,B=_.length;F<B;F++){let b=Array.isArray(_[F])?_[F]:[_[F]];for(let S=0,N=b.length;S<N;S++){let et=b[S],w=Array.isArray(et.value)?et.value:[et.value];for(let R=0,W=w.length;R<W;R++){let V=w[R],it=y(V),ot=v%k,wt=ot%it.boundary,Nt=ot+wt;v+=wt,Nt!==0&&k-Nt<it.storage&&(v+=k-Nt),et.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=v,v+=it.storage}}}let P=v%k;return P>0&&(v+=k-P),x.__size=v,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){let _=x.target;_.removeEventListener("dispose",g);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),e.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let x in s)e.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ro=class{constructor(t={}){let{canvas:n=Vp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),y=new Int32Array(4),g=null,d=null,x=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ln,this.toneMapping=ws,this.toneMappingExposure=1;let v=this,k=!1,P=0,F=0,B=null,b=-1,S=null,N=new nn,et=new nn,w=null,R=new Ce(0),W=0,V=n.width,it=n.height,ot=1,wt=null,Nt=null,Ht=new nn(0,0,V,it),le=new nn(0,0,V,it),me=!1,vt=new Co,nt=!1,lt=!1,rt=new We,St=new We,Rt=new Q,Vt=new nn,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function fe(){return B===null?ot:1}let tt=i;function He(M,I){return n.getContext(M,I)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r170"),n.addEventListener("webglcontextlost",J,!1),n.addEventListener("webglcontextrestored",st,!1),n.addEventListener("webglcontextcreationerror",mt,!1),tt===null){let I="webgl2";if(tt=He(I,M),tt===null)throw He(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let pe,ge,ee,Ee,Yt,z,A,ut,bt,Ct,_t,Jt,Ft,Xt,Me,X,H,ht,yt,ct,Pt,It,$t,G;function L(){pe=new Q1(tt),pe.init(),It=new P2(tt,pe),ge=new Y1(tt,pe,t,It),ee=new C2(tt,pe),ge.reverseDepthBuffer&&u&&ee.buffers.depth.setReversed(!0),Ee=new ng(tt),Yt=new m2,z=new I2(tt,pe,ee,Yt,ge,It,Ee),A=new Z1(v),ut=new K1(v),bt=new cm(tt),$t=new X1(tt,bt),Ct=new tg(tt,bt,Ee,$t),_t=new sg(tt,Ct,bt,Ee),yt=new ig(tt,ge,z),X=new j1(Yt),Jt=new p2(v,A,ut,pe,ge,$t,X),Ft=new F2(v,Yt),Xt=new x2,Me=new S2(pe),ht=new W1(v,A,ut,ee,_t,p,l),H=new E2(v,_t,ge),G=new O2(tt,Ee,ge,ee),ct=new q1(tt,pe,Ee),Pt=new eg(tt,pe,Ee),Ee.programs=Jt.programs,v.capabilities=ge,v.extensions=pe,v.properties=Yt,v.renderLists=Xt,v.shadowMap=H,v.state=ee,v.info=Ee}L();let O=new hh(v,tt);this.xr=O,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let M=pe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=pe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(M){M!==void 0&&(ot=M,this.setSize(V,it,!1))},this.getSize=function(M){return M.set(V,it)},this.setSize=function(M,I,Y=!0){if(O.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=M,it=I,n.width=Math.floor(M*ot),n.height=Math.floor(I*ot),Y===!0&&(n.style.width=M+"px",n.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(V*ot,it*ot).floor()},this.setDrawingBufferSize=function(M,I,Y){V=M,it=I,ot=Y,n.width=Math.floor(M*Y),n.height=Math.floor(I*Y),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(N)},this.getViewport=function(M){return M.copy(Ht)},this.setViewport=function(M,I,Y,j){M.isVector4?Ht.set(M.x,M.y,M.z,M.w):Ht.set(M,I,Y,j),ee.viewport(N.copy(Ht).multiplyScalar(ot).round())},this.getScissor=function(M){return M.copy(le)},this.setScissor=function(M,I,Y,j){M.isVector4?le.set(M.x,M.y,M.z,M.w):le.set(M,I,Y,j),ee.scissor(et.copy(le).multiplyScalar(ot).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(M){ee.setScissorTest(me=M)},this.setOpaqueSort=function(M){wt=M},this.setTransparentSort=function(M){Nt=M},this.getClearColor=function(M){return M.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor.apply(ht,arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha.apply(ht,arguments)},this.clear=function(M=!0,I=!0,Y=!0){let j=0;if(M){let $=!1;if(B!==null){let q=B.texture.format;$=q===kh||q===Oh||q===Fh}if($){let q=B.texture.type,ft=q===es||q===nr||q===To||q===zr||q===Nh||q===Uh,Et=ht.getClearColor(),Mt=ht.getClearAlpha(),Tt=Et.r,Gt=Et.g,Lt=Et.b;ft?(m[0]=Tt,m[1]=Gt,m[2]=Lt,m[3]=Mt,tt.clearBufferuiv(tt.COLOR,0,m)):(y[0]=Tt,y[1]=Gt,y[2]=Lt,y[3]=Mt,tt.clearBufferiv(tt.COLOR,0,y))}else j|=tt.COLOR_BUFFER_BIT}I&&(j|=tt.DEPTH_BUFFER_BIT),Y&&(j|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",J,!1),n.removeEventListener("webglcontextrestored",st,!1),n.removeEventListener("webglcontextcreationerror",mt,!1),Xt.dispose(),Me.dispose(),Yt.dispose(),A.dispose(),ut.dispose(),_t.dispose(),$t.dispose(),G.dispose(),Jt.dispose(),O.dispose(),O.removeEventListener("sessionstart",kn),O.removeEventListener("sessionend",oi),Rn.stop()};function J(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;let M=Ee.autoReset,I=H.enabled,Y=H.autoUpdate,j=H.needsUpdate,$=H.type;L(),Ee.autoReset=M,H.enabled=I,H.autoUpdate=Y,H.needsUpdate=j,H.type=$}function mt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function pt(M){let I=M.target;I.removeEventListener("dispose",pt),Kt(I)}function Kt(M){Ne(M),Yt.remove(M)}function Ne(M){let I=Yt.get(M).programs;I!==void 0&&(I.forEach(function(Y){Jt.releaseProgram(Y)}),M.isShaderMaterial&&Jt.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,Y,j,$,q){I===null&&(I=Zt);let ft=$.isMesh&&$.matrixWorld.determinant()<0,Et=Z(M,I,Y,j,$);ee.setMaterial(j,ft);let Mt=Y.index,Tt=1;if(j.wireframe===!0){if(Mt=Ct.getWireframeAttribute(Y),Mt===void 0)return;Tt=2}let Gt=Y.drawRange,Lt=Y.attributes.position,te=Gt.start*Tt,de=(Gt.start+Gt.count)*Tt;q!==null&&(te=Math.max(te,q.start*Tt),de=Math.min(de,(q.start+q.count)*Tt)),Mt!==null?(te=Math.max(te,0),de=Math.min(de,Mt.count)):Lt!=null&&(te=Math.max(te,0),de=Math.min(de,Lt.count));let Ae=de-te;if(Ae<0||Ae===1/0)return;$t.setup($,j,Et,Y,Mt);let ln,qt=ct;if(Mt!==null&&(ln=bt.get(Mt),qt=Pt,qt.setIndex(ln)),$.isMesh)j.wireframe===!0?(ee.setLineWidth(j.wireframeLinewidth*fe()),qt.setMode(tt.LINES)):qt.setMode(tt.TRIANGLES);else if($.isLine){let Ut=j.linewidth;Ut===void 0&&(Ut=1),ee.setLineWidth(Ut*fe()),$.isLineSegments?qt.setMode(tt.LINES):$.isLineLoop?qt.setMode(tt.LINE_LOOP):qt.setMode(tt.LINE_STRIP)}else $.isPoints?qt.setMode(tt.POINTS):$.isSprite&&qt.setMode(tt.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)qt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))qt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ut=$._multiDrawStarts,en=$._multiDrawCounts,Te=$._multiDrawCount,$n=Mt?bt.get(Mt).bytesPerElement:1,Gi=Yt.get(j).currentProgram.getUniforms();for(let wn=0;wn<Te;wn++)Gi.setValue(tt,"_gl_DrawID",wn),qt.render(Ut[wn]/$n,en[wn])}else if($.isInstancedMesh)qt.renderInstances(te,Ae,$.count);else if(Y.isInstancedBufferGeometry){let Ut=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,en=Math.min(Y.instanceCount,Ut);qt.renderInstances(te,Ae,en)}else qt.render(te,Ae)};function be(M,I,Y){M.transparent===!0&&M.side===ei&&M.forceSinglePass===!1?(M.side=Wn,M.needsUpdate=!0,U(M,I,Y),M.side=Ts,M.needsUpdate=!0,U(M,I,Y),M.side=ei):U(M,I,Y)}this.compile=function(M,I,Y=null){Y===null&&(Y=M),d=Me.get(Y),d.init(I),_.push(d),Y.traverseVisible(function($){$.isLight&&$.layers.test(I.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),M!==Y&&M.traverseVisible(function($){$.isLight&&$.layers.test(I.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),d.setupLights();let j=new Set;return M.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let q=$.material;if(q)if(Array.isArray(q))for(let ft=0;ft<q.length;ft++){let Et=q[ft];be(Et,Y,$),j.add(Et)}else be(q,Y,$),j.add(q)}),_.pop(),d=null,j},this.compileAsync=function(M,I,Y=null){let j=this.compile(M,I,Y);return new Promise($=>{function q(){if(j.forEach(function(ft){Yt.get(ft).currentProgram.isReady()&&j.delete(ft)}),j.size===0){$(M);return}setTimeout(q,10)}pe.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let Pe=null;function tn(M){Pe&&Pe(M)}function kn(){Rn.stop()}function oi(){Rn.start()}let Rn=new Zu;Rn.setAnimationLoop(tn),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(M){Pe=M,O.setAnimationLoop(M),M===null?Rn.stop():Rn.start()},O.addEventListener("sessionstart",kn),O.addEventListener("sessionend",oi),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(I),I=O.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,I,B),d=Me.get(M,_.length),d.init(I),_.push(d),St.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),vt.setFromProjectionMatrix(St),lt=this.localClippingEnabled,nt=X.init(this.clippingPlanes,lt),g=Xt.get(M,x.length),g.init(),x.push(g),O.enabled===!0&&O.isPresenting===!0){let q=v.xr.getDepthSensingMesh();q!==null&&Ci(q,I,-1/0,v.sortObjects)}Ci(M,I,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(wt,Nt),ie=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,ie&&ht.addToRenderList(g,M),this.info.render.frame++,nt===!0&&X.beginShadows();let Y=d.state.shadowsArray;H.render(Y,M,I),nt===!0&&X.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,$=g.transmissive;if(d.setupLights(),I.isArrayCamera){let q=I.cameras;if($.length>0)for(let ft=0,Et=q.length;ft<Et;ft++){let Mt=q[ft];Hn(j,$,M,Mt)}ie&&ht.render(M);for(let ft=0,Et=q.length;ft<Et;ft++){let Mt=q[ft];Ri(g,M,Mt,Mt.viewport)}}else $.length>0&&Hn(j,$,M,I),ie&&ht.render(M),Ri(g,M,I);B!==null&&(z.updateMultisampleRenderTarget(B),z.updateRenderTargetMipmap(B)),M.isScene===!0&&M.onAfterRender(v,M,I),$t.resetDefaultState(),b=-1,S=null,_.pop(),_.length>0?(d=_[_.length-1],nt===!0&&X.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Ci(M,I,Y,j){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||vt.intersectsSprite(M)){j&&Vt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(St);let ft=_t.update(M),Et=M.material;Et.visible&&g.push(M,ft,Et,Y,Vt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||vt.intersectsObject(M))){let ft=_t.update(M),Et=M.material;if(j&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Vt.copy(M.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Vt.copy(ft.boundingSphere.center)),Vt.applyMatrix4(M.matrixWorld).applyMatrix4(St)),Array.isArray(Et)){let Mt=ft.groups;for(let Tt=0,Gt=Mt.length;Tt<Gt;Tt++){let Lt=Mt[Tt],te=Et[Lt.materialIndex];te&&te.visible&&g.push(M,ft,te,Y,Vt.z,Lt)}}else Et.visible&&g.push(M,ft,Et,Y,Vt.z,null)}}let q=M.children;for(let ft=0,Et=q.length;ft<Et;ft++)Ci(q[ft],I,Y,j)}function Ri(M,I,Y,j){let $=M.opaque,q=M.transmissive,ft=M.transparent;d.setupLightsView(Y),nt===!0&&X.setGlobalState(v.clippingPlanes,Y),j&&ee.viewport(N.copy(j)),$.length>0&&T($,I,Y),q.length>0&&T(q,I,Y),ft.length>0&&T(ft,I,Y),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Hn(M,I,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new ns(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?Fo:es,minFilter:er,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));let q=d.state.transmissionRenderTarget[j.id],ft=j.viewport||N;q.setSize(ft.z,ft.w);let Et=v.getRenderTarget();v.setRenderTarget(q),v.getClearColor(R),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),ie&&ht.render(Y);let Mt=v.toneMapping;v.toneMapping=ws;let Tt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),nt===!0&&X.setGlobalState(v.clippingPlanes,j),T(M,Y,j),z.updateMultisampleRenderTarget(q),z.updateRenderTargetMipmap(q),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Lt=0,te=I.length;Lt<te;Lt++){let de=I[Lt],Ae=de.object,ln=de.geometry,qt=de.material,Ut=de.group;if(qt.side===ei&&Ae.layers.test(j.layers)){let en=qt.side;qt.side=Wn,qt.needsUpdate=!0,C(Ae,Y,j,ln,qt,Ut),qt.side=en,qt.needsUpdate=!0,Gt=!0}}Gt===!0&&(z.updateMultisampleRenderTarget(q),z.updateRenderTargetMipmap(q))}v.setRenderTarget(Et),v.setClearColor(R,W),Tt!==void 0&&(j.viewport=Tt),v.toneMapping=Mt}function T(M,I,Y){let j=I.isScene===!0?I.overrideMaterial:null;for(let $=0,q=M.length;$<q;$++){let ft=M[$],Et=ft.object,Mt=ft.geometry,Tt=j===null?ft.material:j,Gt=ft.group;Et.layers.test(Y.layers)&&C(Et,I,Y,Mt,Tt,Gt)}}function C(M,I,Y,j,$,q){M.onBeforeRender(v,I,Y,j,$,q),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),$.onBeforeRender(v,I,Y,j,M,q),$.transparent===!0&&$.side===ei&&$.forceSinglePass===!1?($.side=Wn,$.needsUpdate=!0,v.renderBufferDirect(Y,I,j,$,M,q),$.side=Ts,$.needsUpdate=!0,v.renderBufferDirect(Y,I,j,$,M,q),$.side=ei):v.renderBufferDirect(Y,I,j,$,M,q),M.onAfterRender(v,I,Y,j,$,q)}function U(M,I,Y){I.isScene!==!0&&(I=Zt);let j=Yt.get(M),$=d.state.lights,q=d.state.shadowsArray,ft=$.state.version,Et=Jt.getParameters(M,$.state,q,I,Y),Mt=Jt.getProgramCacheKey(Et),Tt=j.programs;j.environment=M.isMeshStandardMaterial?I.environment:null,j.fog=I.fog,j.envMap=(M.isMeshStandardMaterial?ut:A).get(M.envMap||j.environment),j.envMapRotation=j.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Tt===void 0&&(M.addEventListener("dispose",pt),Tt=new Map,j.programs=Tt);let Gt=Tt.get(Mt);if(Gt!==void 0){if(j.currentProgram===Gt&&j.lightsStateVersion===ft)return E(M,Et),Gt}else Et.uniforms=Jt.getUniforms(M),M.onBeforeCompile(Et,v),Gt=Jt.acquireProgram(Et,Mt),Tt.set(Mt,Gt),j.uniforms=Et.uniforms;let Lt=j.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Lt.clippingPlanes=X.uniform),E(M,Et),j.needsLights=dt(M),j.lightsStateVersion=ft,j.needsLights&&(Lt.ambientLightColor.value=$.state.ambient,Lt.lightProbe.value=$.state.probe,Lt.directionalLights.value=$.state.directional,Lt.directionalLightShadows.value=$.state.directionalShadow,Lt.spotLights.value=$.state.spot,Lt.spotLightShadows.value=$.state.spotShadow,Lt.rectAreaLights.value=$.state.rectArea,Lt.ltc_1.value=$.state.rectAreaLTC1,Lt.ltc_2.value=$.state.rectAreaLTC2,Lt.pointLights.value=$.state.point,Lt.pointLightShadows.value=$.state.pointShadow,Lt.hemisphereLights.value=$.state.hemi,Lt.directionalShadowMap.value=$.state.directionalShadowMap,Lt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Lt.spotShadowMap.value=$.state.spotShadowMap,Lt.spotLightMatrix.value=$.state.spotLightMatrix,Lt.spotLightMap.value=$.state.spotLightMap,Lt.pointShadowMap.value=$.state.pointShadowMap,Lt.pointShadowMatrix.value=$.state.pointShadowMatrix),j.currentProgram=Gt,j.uniformsList=null,Gt}function D(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=Ur.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function E(M,I){let Y=Yt.get(M);Y.outputColorSpace=I.outputColorSpace,Y.batching=I.batching,Y.batchingColor=I.batchingColor,Y.instancing=I.instancing,Y.instancingColor=I.instancingColor,Y.instancingMorph=I.instancingMorph,Y.skinning=I.skinning,Y.morphTargets=I.morphTargets,Y.morphNormals=I.morphNormals,Y.morphColors=I.morphColors,Y.morphTargetsCount=I.morphTargetsCount,Y.numClippingPlanes=I.numClippingPlanes,Y.numIntersection=I.numClipIntersection,Y.vertexAlphas=I.vertexAlphas,Y.vertexTangents=I.vertexTangents,Y.toneMapping=I.toneMapping}function Z(M,I,Y,j,$){I.isScene!==!0&&(I=Zt),z.resetTextureUnits();let q=I.fog,ft=j.isMeshStandardMaterial?I.environment:null,Et=B===null?v.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Jr,Mt=(j.isMeshStandardMaterial?ut:A).get(j.envMap||ft),Tt=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Gt=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Lt=!!Y.morphAttributes.position,te=!!Y.morphAttributes.normal,de=!!Y.morphAttributes.color,Ae=ws;j.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ae=v.toneMapping);let ln=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,qt=ln!==void 0?ln.length:0,Ut=Yt.get(j),en=d.state.lights;if(nt===!0&&(lt===!0||M!==S)){let ai=M===S&&j.id===b;X.setState(j,M,ai)}let Te=!1;j.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==en.state.version||Ut.outputColorSpace!==Et||$.isBatchedMesh&&Ut.batching===!1||!$.isBatchedMesh&&Ut.batching===!0||$.isBatchedMesh&&Ut.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ut.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ut.instancing===!1||!$.isInstancedMesh&&Ut.instancing===!0||$.isSkinnedMesh&&Ut.skinning===!1||!$.isSkinnedMesh&&Ut.skinning===!0||$.isInstancedMesh&&Ut.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ut.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ut.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ut.instancingMorph===!1&&$.morphTexture!==null||Ut.envMap!==Mt||j.fog===!0&&Ut.fog!==q||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==X.numPlanes||Ut.numIntersection!==X.numIntersection)||Ut.vertexAlphas!==Tt||Ut.vertexTangents!==Gt||Ut.morphTargets!==Lt||Ut.morphNormals!==te||Ut.morphColors!==de||Ut.toneMapping!==Ae||Ut.morphTargetsCount!==qt)&&(Te=!0):(Te=!0,Ut.__version=j.version);let $n=Ut.currentProgram;Te===!0&&($n=U(j,I,$));let Gi=!1,wn=!1,Wi=!1,Ye=$n.getUniforms(),Ii=Ut.uniforms;if(ee.useProgram($n.program)&&(Gi=!0,wn=!0,Wi=!0),j.id!==b&&(b=j.id,wn=!0),Gi||S!==M){ee.buffers.depth.getReversed()?(rt.copy(M.projectionMatrix),Gp(rt),Wp(rt),Ye.setValue(tt,"projectionMatrix",rt)):Ye.setValue(tt,"projectionMatrix",M.projectionMatrix),Ye.setValue(tt,"viewMatrix",M.matrixWorldInverse);let ds=Ye.map.cameraPosition;ds!==void 0&&ds.setValue(tt,Rt.setFromMatrixPosition(M.matrixWorld)),ge.logarithmicDepthBuffer&&Ye.setValue(tt,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ye.setValue(tt,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,wn=!0,Wi=!0)}if($.isSkinnedMesh){Ye.setOptional(tt,$,"bindMatrix"),Ye.setOptional(tt,$,"bindMatrixInverse");let ai=$.skeleton;ai&&(ai.boneTexture===null&&ai.computeBoneTexture(),Ye.setValue(tt,"boneTexture",ai.boneTexture,z))}$.isBatchedMesh&&(Ye.setOptional(tt,$,"batchingTexture"),Ye.setValue(tt,"batchingTexture",$._matricesTexture,z),Ye.setOptional(tt,$,"batchingIdTexture"),Ye.setValue(tt,"batchingIdTexture",$._indirectTexture,z),Ye.setOptional(tt,$,"batchingColorTexture"),$._colorsTexture!==null&&Ye.setValue(tt,"batchingColorTexture",$._colorsTexture,z));let po=Y.morphAttributes;if((po.position!==void 0||po.normal!==void 0||po.color!==void 0)&&yt.update($,Y,$n),(wn||Ut.receiveShadow!==$.receiveShadow)&&(Ut.receiveShadow=$.receiveShadow,Ye.setValue(tt,"receiveShadow",$.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ii.envMap.value=Mt,Ii.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&I.environment!==null&&(Ii.envMapIntensity.value=I.environmentIntensity),wn&&(Ye.setValue(tt,"toneMappingExposure",v.toneMappingExposure),Ut.needsLights&&gt(Ii,Wi),q&&j.fog===!0&&Ft.refreshFogUniforms(Ii,q),Ft.refreshMaterialUniforms(Ii,j,ot,it,d.state.transmissionRenderTarget[M.id]),Ur.upload(tt,D(Ut),Ii,z)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ur.upload(tt,D(Ut),Ii,z),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ye.setValue(tt,"center",$.center),Ye.setValue(tt,"modelViewMatrix",$.modelViewMatrix),Ye.setValue(tt,"normalMatrix",$.normalMatrix),Ye.setValue(tt,"modelMatrix",$.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let ai=j.uniformsGroups;for(let ds=0,ps=ai.length;ds<ps;ds++){let Sf=ai[ds];G.update(Sf,$n),G.bind(Sf,$n)}}return $n}function gt(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function dt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(M,I,Y){Yt.get(M.texture).__webglTexture=I,Yt.get(M.depthTexture).__webglTexture=Y;let j=Yt.get(M);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Y===void 0,j.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,I){let Y=Yt.get(M);Y.__webglFramebuffer=I,Y.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,Y=0){B=M,P=I,F=Y;let j=!0,$=null,q=!1,ft=!1;if(M){let Mt=Yt.get(M);if(Mt.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(tt.FRAMEBUFFER,null),j=!1;else if(Mt.__webglFramebuffer===void 0)z.setupRenderTarget(M);else if(Mt.__hasExternalTextures)z.rebindTextures(M,Yt.get(M.texture).__webglTexture,Yt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Lt=M.depthTexture;if(Mt.__boundDepthTexture!==Lt){if(Lt!==null&&Yt.has(Lt)&&(M.width!==Lt.image.width||M.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(M)}}let Tt=M.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(ft=!0);let Gt=Yt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Gt[I])?$=Gt[I][Y]:$=Gt[I],q=!0):M.samples>0&&z.useMultisampledRTT(M)===!1?$=Yt.get(M).__webglMultisampledFramebuffer:Array.isArray(Gt)?$=Gt[Y]:$=Gt,N.copy(M.viewport),et.copy(M.scissor),w=M.scissorTest}else N.copy(Ht).multiplyScalar(ot).floor(),et.copy(le).multiplyScalar(ot).floor(),w=me;if(ee.bindFramebuffer(tt.FRAMEBUFFER,$)&&j&&ee.drawBuffers(M,$),ee.viewport(N),ee.scissor(et),ee.setScissorTest(w),q){let Mt=Yt.get(M.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+I,Mt.__webglTexture,Y)}else if(ft){let Mt=Yt.get(M.texture),Tt=I||0;tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Mt.__webglTexture,Y||0,Tt)}b=-1},this.readRenderTargetPixels=function(M,I,Y,j,$,q,ft){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Yt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ft!==void 0&&(Et=Et[ft]),Et){ee.bindFramebuffer(tt.FRAMEBUFFER,Et);try{let Mt=M.texture,Tt=Mt.format,Gt=Mt.type;if(!ge.textureFormatReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-j&&Y>=0&&Y<=M.height-$&&tt.readPixels(I,Y,j,$,It.convert(Tt),It.convert(Gt),q)}finally{let Mt=B!==null?Yt.get(B).__webglFramebuffer:null;ee.bindFramebuffer(tt.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(M,I,Y,j,$,q,ft){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Yt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ft!==void 0&&(Et=Et[ft]),Et){let Mt=M.texture,Tt=Mt.format,Gt=Mt.type;if(!ge.textureFormatReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=M.width-j&&Y>=0&&Y<=M.height-$){ee.bindFramebuffer(tt.FRAMEBUFFER,Et);let Lt=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,Lt),tt.bufferData(tt.PIXEL_PACK_BUFFER,q.byteLength,tt.STREAM_READ),tt.readPixels(I,Y,j,$,It.convert(Tt),It.convert(Gt),0);let te=B!==null?Yt.get(B).__webglFramebuffer:null;ee.bindFramebuffer(tt.FRAMEBUFFER,te);let de=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await Hp(tt,de,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,Lt),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,q),tt.deleteBuffer(Lt),tt.deleteSync(de),q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,I=null,Y=0){M.isTexture!==!0&&(vo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,M=arguments[1]);let j=Math.pow(2,-Y),$=Math.floor(M.image.width*j),q=Math.floor(M.image.height*j),ft=I!==null?I.x:0,Et=I!==null?I.y:0;z.setTexture2D(M,0),tt.copyTexSubImage2D(tt.TEXTURE_2D,Y,0,0,ft,Et,$,q),ee.unbindTexture()},this.copyTextureToTexture=function(M,I,Y=null,j=null,$=0){M.isTexture!==!0&&(vo("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,M=arguments[1],I=arguments[2],$=arguments[3]||0,Y=null);let q,ft,Et,Mt,Tt,Gt,Lt,te,de,Ae=M.isCompressedTexture?M.mipmaps[$]:M.image;Y!==null?(q=Y.max.x-Y.min.x,ft=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,Mt=Y.min.x,Tt=Y.min.y,Gt=Y.isBox3?Y.min.z:0):(q=Ae.width,ft=Ae.height,Et=Ae.depth||1,Mt=0,Tt=0,Gt=0),j!==null?(Lt=j.x,te=j.y,de=j.z):(Lt=0,te=0,de=0);let ln=It.convert(I.format),qt=It.convert(I.type),Ut;I.isData3DTexture?(z.setTexture3D(I,0),Ut=tt.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(z.setTexture2DArray(I,0),Ut=tt.TEXTURE_2D_ARRAY):(z.setTexture2D(I,0),Ut=tt.TEXTURE_2D),tt.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,I.flipY),tt.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),tt.pixelStorei(tt.UNPACK_ALIGNMENT,I.unpackAlignment);let en=tt.getParameter(tt.UNPACK_ROW_LENGTH),Te=tt.getParameter(tt.UNPACK_IMAGE_HEIGHT),$n=tt.getParameter(tt.UNPACK_SKIP_PIXELS),Gi=tt.getParameter(tt.UNPACK_SKIP_ROWS),wn=tt.getParameter(tt.UNPACK_SKIP_IMAGES);tt.pixelStorei(tt.UNPACK_ROW_LENGTH,Ae.width),tt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Ae.height),tt.pixelStorei(tt.UNPACK_SKIP_PIXELS,Mt),tt.pixelStorei(tt.UNPACK_SKIP_ROWS,Tt),tt.pixelStorei(tt.UNPACK_SKIP_IMAGES,Gt);let Wi=M.isDataArrayTexture||M.isData3DTexture,Ye=I.isDataArrayTexture||I.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let Ii=Yt.get(M),po=Yt.get(I),ai=Yt.get(Ii.__renderTarget),ds=Yt.get(po.__renderTarget);ee.bindFramebuffer(tt.READ_FRAMEBUFFER,ai.__webglFramebuffer),ee.bindFramebuffer(tt.DRAW_FRAMEBUFFER,ds.__webglFramebuffer);for(let ps=0;ps<Et;ps++)Wi&&tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Yt.get(M).__webglTexture,$,Gt+ps),M.isDepthTexture?(Ye&&tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Yt.get(I).__webglTexture,$,de+ps),tt.blitFramebuffer(Mt,Tt,q,ft,Lt,te,q,ft,tt.DEPTH_BUFFER_BIT,tt.NEAREST)):Ye?tt.copyTexSubImage3D(Ut,$,Lt,te,de+ps,Mt,Tt,q,ft):tt.copyTexSubImage2D(Ut,$,Lt,te,de+ps,Mt,Tt,q,ft);ee.bindFramebuffer(tt.READ_FRAMEBUFFER,null),ee.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else Ye?M.isDataTexture||M.isData3DTexture?tt.texSubImage3D(Ut,$,Lt,te,de,q,ft,Et,ln,qt,Ae.data):I.isCompressedArrayTexture?tt.compressedTexSubImage3D(Ut,$,Lt,te,de,q,ft,Et,ln,Ae.data):tt.texSubImage3D(Ut,$,Lt,te,de,q,ft,Et,ln,qt,Ae):M.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,$,Lt,te,q,ft,ln,qt,Ae.data):M.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,$,Lt,te,Ae.width,Ae.height,ln,Ae.data):tt.texSubImage2D(tt.TEXTURE_2D,$,Lt,te,q,ft,ln,qt,Ae);tt.pixelStorei(tt.UNPACK_ROW_LENGTH,en),tt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Te),tt.pixelStorei(tt.UNPACK_SKIP_PIXELS,$n),tt.pixelStorei(tt.UNPACK_SKIP_ROWS,Gi),tt.pixelStorei(tt.UNPACK_SKIP_IMAGES,wn),$===0&&I.generateMipmaps&&tt.generateMipmap(Ut),ee.unbindTexture()},this.copyTextureToTexture3D=function(M,I,Y=null,j=null,$=0){return M.isTexture!==!0&&(vo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,j=arguments[1]||null,M=arguments[2],I=arguments[3],$=arguments[4]||0),vo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,I,Y,j,$)},this.initRenderTarget=function(M){Yt.get(M).__webglFramebuffer===void 0&&z.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?z.setTextureCube(M,0):M.isData3DTexture?z.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?z.setTexture2DArray(M,0):z.setTexture2D(M,0),ee.unbindTexture()},this.resetState=function(){P=0,F=0,B=null,ee.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=Le._getDrawingBufferColorSpace(t),n.unpackColorSpace=Le._getUnpackColorSpace()}};var Io=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Gr=class extends Cs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wu=new We,fh=new Eo,Aa=new Vr,Ca=new Q,Po=class extends Nn{constructor(t=new hn,n=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;wu.copy(s).invert(),fh.copy(t.ray).applyMatrix4(wu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=u,y=p;m<y;m++){let g=c.getX(m);Ca.fromBufferAttribute(h,g),Tu(Ca,g,l,s,t,n,this)}}else{let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let m=u,y=p;m<y;m++)Ca.fromBufferAttribute(h,m),Tu(Ca,m,l,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tu(e,t,n,i,s,r,a){let o=fh.distanceSqToPoint(e);if(o<n){let l=new Q;fh.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Wr=class extends ni{constructor(t,n,i,s,r,a,o,l,c){super(t,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,p=(a-f)/u;return(s+p)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new se:new Q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n){let i=new Q,s=[],r=[],a=[],o=new Q,l=new We;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new Q)}r[0]=new Q,a[0]=new Q;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Dn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(n===!0){let p=Math.acos(Dn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ya=class extends fi{constructor(t=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,n=new se){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*h+this.aX,c=u*h+p*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},uh=class extends Ya{constructor(t,n,i,s,r,a){super(t,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bh(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+h)+(l-o)/h;u*=f,p*=f,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Ra=new Q,sc=new Bh,rc=new Bh,oc=new Bh,Ni=class extends fi{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new Q){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Ra.subVectors(s[0],s[1]).add(s[0]),c=Ra);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(f),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),sc.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,m,y,g),rc.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,m,y,g),oc.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,m,y,g)}else this.curveType==="catmullrom"&&(sc.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),rc.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),oc.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return i.set(sc.calc(l),rc.calc(l),oc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Eu(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function k2(e,t){let n=1-e;return n*n*t}function z2(e,t){return 2*(1-e)*e*t}function B2(e,t){return e*e*t}function So(e,t,n,i){return k2(e,t)+z2(e,n)+B2(e,i)}function V2(e,t){let n=1-e;return n*n*n*t}function H2(e,t){let n=1-e;return 3*n*n*e*t}function G2(e,t){return 3*(1-e)*e*e*t}function W2(e,t){return e*e*e*t}function wo(e,t,n,i,s){return V2(e,t)+H2(e,n)+G2(e,i)+W2(e,s)}var dh=class extends fi{constructor(t=new se,n=new se,i=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new se){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wo(t,s.x,r.x,a.x,o.x),wo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ph=class extends fi{constructor(t=new Q,n=new Q,i=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new Q){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wo(t,s.x,r.x,a.x,o.x),wo(t,s.y,r.y,a.y,o.y),wo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mh=class extends fi{constructor(t=new se,n=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new se){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new se){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends fi{constructor(t=new Q,n=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new Q){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Q){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gh=class extends fi{constructor(t=new se,n=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new se){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(So(t,s.x,r.x,a.x),So(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends fi{constructor(t=new Q,n=new Q,i=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new Q){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(So(t,s.x,r.x,a.x),So(t,s.y,r.y,a.y),So(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xh=class extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new se){let i=n,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Eu(o,l.x,c.x,f.x,h.x),Eu(o,l.y,c.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new se().fromArray(s))}return this}},yh=Object.freeze({__proto__:null,ArcCurve:uh,CatmullRomCurve3:Ni,CubicBezierCurve:dh,CubicBezierCurve3:ph,EllipseCurve:Ya,LineCurve:mh,LineCurve3:Xr,QuadraticBezierCurve:gh,QuadraticBezierCurve3:qr,SplineCurve:xh}),ja=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yh[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new yh[s.type]().fromJSON(s))}return this}};var Za=class e extends hn{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let r=[],a=[],o=[],l=[],c=new Q,f=new se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=n;h++,u+=3){let p=i+h/n*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=n;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ps=class e extends hn{constructor(t=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],p=[],m=0,y=[],g=i/2,d=0;x(),a===!1&&(t>0&&_(!0),n>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(p,2));function x(){let v=new Q,k=new Q,P=0,F=(n-t)/i;for(let B=0;B<=r;B++){let b=[],S=B/r,N=S*(n-t)+t;for(let et=0;et<=s;et++){let w=et/s,R=w*l+o,W=Math.sin(R),V=Math.cos(R);k.x=N*W,k.y=-S*i+g,k.z=N*V,h.push(k.x,k.y,k.z),v.set(W,F,V).normalize(),u.push(v.x,v.y,v.z),p.push(w,1-S),b.push(m++)}y.push(b)}for(let B=0;B<s;B++)for(let b=0;b<r;b++){let S=y[b][B],N=y[b+1][B],et=y[b+1][B+1],w=y[b][B+1];(t>0||b!==0)&&(f.push(S,N,w),P+=3),(n>0||b!==r-1)&&(f.push(N,et,w),P+=3)}c.addGroup(d,P,0),d+=P}function _(v){let k=m,P=new se,F=new Q,B=0,b=v===!0?t:n,S=v===!0?1:-1;for(let et=1;et<=s;et++)h.push(0,g*S,0),u.push(0,S,0),p.push(.5,.5),m++;let N=m;for(let et=0;et<=s;et++){let R=et/s*l+o,W=Math.cos(R),V=Math.sin(R);F.x=b*V,F.y=g*S,F.z=b*W,h.push(F.x,F.y,F.z),u.push(0,S,0),P.x=W*.5+.5,P.y=V*.5*S+.5,p.push(P.x,P.y),m++}for(let et=0;et<s;et++){let w=k+et,R=N+et;v===!0?f.push(R,R+1,w):f.push(R+1,R,w),B+=3}c.addGroup(d,B,v===!0?1:2),d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yr=class e extends Ps{constructor(t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,n,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_h=class e extends hn{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new Q,v=new Q,k=new Q;for(let P=0;P<n.length;P+=3)p(n[P+0],_),p(n[P+1],v),p(n[P+2],k),l(_,v,k,x)}function l(x,_,v,k){let P=k+1,F=[];for(let B=0;B<=P;B++){F[B]=[];let b=x.clone().lerp(v,B/P),S=_.clone().lerp(v,B/P),N=P-B;for(let et=0;et<=N;et++)et===0&&B===P?F[B][et]=b:F[B][et]=b.clone().lerp(S,et/N)}for(let B=0;B<P;B++)for(let b=0;b<2*(P-B)-1;b++){let S=Math.floor(b/2);b%2===0?(u(F[B][S+1]),u(F[B+1][S]),u(F[B][S])):(u(F[B][S+1]),u(F[B+1][S+1]),u(F[B+1][S]))}}function c(x){let _=new Q;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(x),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function f(){let x=new Q;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let v=g(x)/2/Math.PI+.5,k=d(x)/Math.PI+.5;a.push(v,1-k)}m(),h()}function h(){for(let x=0;x<a.length;x+=6){let _=a[x+0],v=a[x+2],k=a[x+4],P=Math.max(_,v,k),F=Math.min(_,v,k);P>.9&&F<.1&&(_<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),k<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function p(x,_){let v=x*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function m(){let x=new Q,_=new Q,v=new Q,k=new Q,P=new se,F=new se,B=new se;for(let b=0,S=0;b<r.length;b+=9,S+=6){x.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),P.set(a[S+0],a[S+1]),F.set(a[S+2],a[S+3]),B.set(a[S+4],a[S+5]),k.copy(x).add(_).add(v).divideScalar(3);let N=g(k);y(P,S+0,x,N),y(F,S+2,_,N),y(B,S+4,v,N)}}function y(x,_,v,k){k<0&&x.x===1&&(a[_]=x.x-1),v.x===0&&v.z===0&&(a[_]=k/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}};var Ja=class e extends _h{constructor(t=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,n),this.type="OctahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},$a=class e extends hn{constructor(t=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],h=t,u=(n-t)/s,p=new Q,m=new se;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let d=r+g/i*a;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/n+1)/2,m.y=(p.y/n+1)/2,f.push(m.x,m.y)}h+=u}for(let y=0;y<s;y++){let g=y*(i+1);for(let d=0;d<i;d++){let x=d+g,_=x,v=x+i+1,k=x+i+2,P=x+1;o.push(_,v,P),o.push(v,k,P)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var jr=class e extends hn{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new Q,u=new Q,p=[],m=[],y=[],g=[];for(let d=0;d<=i;d++){let x=[],_=d/i,v=0;d===0&&a===0?v=.5/n:d===i&&l===Math.PI&&(v=-.5/n);for(let k=0;k<=n;k++){let P=k/n;h.x=-t*Math.cos(s+P*r)*Math.sin(a+_*o),h.y=t*Math.cos(a+_*o),h.z=t*Math.sin(s+P*r)*Math.sin(a+_*o),m.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),g.push(P+v,1-_),x.push(c++)}f.push(x)}for(let d=0;d<i;d++)for(let x=0;x<n;x++){let _=f[d][x+1],v=f[d][x],k=f[d+1][x],P=f[d+1][x+1];(d!==0||a>0)&&p.push(_,v,P),(d!==i-1||l<Math.PI)&&p.push(v,k,P)}this.setIndex(p),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sr=class e extends hn{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],f=new Q,h=new Q,u=new Q;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){let y=m/s*r,g=p/i*Math.PI*2;h.x=(t+n*Math.cos(g))*Math.cos(y),h.y=(t+n*Math.cos(g))*Math.sin(y),h.z=n*Math.sin(g),o.push(h.x,h.y,h.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let y=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,d=(s+1)*(p-1)+m,x=(s+1)*p+m;a.push(y,g,x),a.push(g,d,x)}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Lo=class e extends hn{constructor(t=new qr(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(n,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Q,l=new Q,c=new se,f=new Q,h=[],u=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(p,2));function y(){for(let _=0;_<n;_++)g(_);g(r===!1?n:0),x(),d()}function g(_){f=t.getPointAt(_/n,f);let v=a.normals[_],k=a.binormals[_];for(let P=0;P<=s;P++){let F=P/s*Math.PI*2,B=Math.sin(F),b=-Math.cos(F);l.x=b*v.x+B*k.x,l.y=b*v.y+B*k.y,l.z=b*v.z+B*k.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,h.push(o.x,o.y,o.z)}}function d(){for(let _=1;_<=n;_++)for(let v=1;v<=s;v++){let k=(s+1)*(_-1)+(v-1),P=(s+1)*_+(v-1),F=(s+1)*_+v,B=(s+1)*(_-1)+v;m.push(k,P,B),m.push(P,F,B)}}function x(){for(let _=0;_<=n;_++)for(let v=0;v<=s;v++)c.x=_/n,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new yh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ii=class extends Cs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wu,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ia(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function X2(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Zr=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],t<s)break t}a=n.length;break e}if(!(t>=r)){let o=n[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vh=class extends Zr{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cf,endingEnd:Cf}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rf:r=t,o=2*n-i;break;case If:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rf:a=t,l=2*i-n;break;case If:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(i-n)/(s-n),y=m*m,g=y*m,d=-u*g+2*u*y-u*m,x=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,_=(-1-p)*g+(1.5+p)*y+.5*m,v=p*g-p*y;for(let k=0;k!==o;++k)r[k]=d*a[f+k]+x*a[c+k]+_*a[l+k]+v*a[h+k];return r}},Mh=class extends Zr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},bh=class extends Zr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Si=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ia(n,this.TimeBufferType),this.values=Ia(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Ia(t.times,Array),values:Ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Fa:n=this.InterpolantFactoryMethodDiscrete;break;case Yc:n=this.InterpolantFactoryMethodLinear;break;case Rl:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return Yc;case this.InterpolantFactoryMethodSmooth:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&X2(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,u=h-i,p=h+i;for(let m=0;m!==i;++m){let y=n[h+m];if(y!==n[u+m]||y!==n[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,u=a*i;for(let p=0;p!==i;++p)n[u+p]=n[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=Yc;var rr=class extends Si{constructor(t,n,i){super(t,n,i)}};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Fa;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Sh=class extends Si{};Sh.prototype.ValueTypeName="color";var wh=class extends Si{};wh.prototype.ValueTypeName="number";var Th=class extends Zr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)As.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ka=class extends Si{InterpolantFactoryMethodLinear(t){return new Th(this.times,this.values,this.getValueSize(),t)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Si{constructor(t,n,i){super(t,n,i)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Fa;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Eh=class extends Si{};Eh.prototype.ValueTypeName="vector";var Ah=class{constructor(t,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return m}return null}}},q2=new Ah,Ch=class{constructor(t){this.manager=t!==void 0?t:q2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ch.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qa=class extends Nn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},Do=class extends Qa{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},ac=new We,Au=new Q,Cu=new Q,Rh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Au.setFromMatrixPosition(t.matrixWorld),n.position.copy(Au),Cu.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Cu),n.updateMatrixWorld(),ac.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ac),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ih=class extends Rh{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},No=class extends Qa{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new Ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Vh="\\[\\]\\.:\\/",Y2=new RegExp("["+Vh+"]","g"),Hh="[^"+Vh+"]",j2="[^"+Vh.replace("\\.","")+"]",Z2=/((?:WC+[\/:])*)/.source.replace("WC",Hh),J2=/(WCOD+)?/.source.replace("WCOD",j2),$2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),K2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),Q2=new RegExp("^"+Z2+J2+$2+K2+"$"),tx=["material","materials","bones","map"],Ph=class{constructor(t,n,i){let s=i||$e.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},$e=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Y2,"")}static parseTrackName(t){let n=Q2.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);tx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Ph;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uy=new Float32Array(1);var Ru=new We,Uo=class{constructor(t,n,i=0,s=1/0){this.ray=new Eo(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new Ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Ru.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ru),this}intersectObject(t,n=!0,i=[]){return Lh(t,this,i,n),i.sort(Iu),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Lh(t[s],this,i,n);return i.sort(Iu),i}};function Iu(e,t){return e.distance-t.distance}function Lh(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Lh(r[a],t,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ko=new Q;function ui(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ko.copy(t),ko[i]=0,ko.normalize();let c=.5*a/(a+o),f=1-ko.angleTo(e)/l;return Math.sign(ko[n])===1?f*c:o/(a+o)+c+c*(1-f)}var il=class extends ci{constructor(t=1,n=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,n/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new Q,l=new Q,c=new Q(t,n,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,p=f.length/6,m=new Q,y=.5/s;for(let g=0,d=0;g<f.length;g+=3,d+=2)switch(o.fromArray(f,g),l.copy(o),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),f[g+0]=c.x*Math.sign(o.x)+l.x*r,f[g+1]=c.y*Math.sign(o.y)+l.y*r,f[g+2]=c.z*Math.sign(o.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/p)){case 0:m.set(1,0,0),u[d+0]=ui(m,l,"z","y",r,i),u[d+1]=1-ui(m,l,"y","z",r,n);break;case 1:m.set(-1,0,0),u[d+0]=1-ui(m,l,"z","y",r,i),u[d+1]=1-ui(m,l,"y","z",r,n);break;case 2:m.set(0,1,0),u[d+0]=1-ui(m,l,"x","z",r,t),u[d+1]=ui(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),u[d+0]=1-ui(m,l,"x","z",r,t),u[d+1]=1-ui(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),u[d+0]=1-ui(m,l,"x","y",r,t),u[d+1]=1-ui(m,l,"y","x",r,n);break;case 5:m.set(0,0,-1),u[d+0]=ui(m,l,"x","y",r,t),u[d+1]=1-ui(m,l,"y","x",r,n);break}}};function ed(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new hn,c=0;for(let f=0;f<e.length;++f){let h=e[f],u=0;if(n!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(t){let p;if(n)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(n){let f=0,h=[];for(let u=0;u<e.length;++u){let p=e[u].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+f);f+=e[u].attributes.position.count}l.setIndex(h)}for(let f in r){let h=td(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(let f in a){let h=a[f][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<h;++u){let p=[];for(let y=0;y<a[f].length;++y)p.push(a[f][y][u]);let m=td(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(m)}}return l}function td(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let f=e[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*n}let a=new t(r),o=new Xn(a,n,i),l=0;for(let c=0;c<e.length;++c){let f=e[c];if(f.isInterleavedBufferAttribute){let h=l/n;for(let u=0,p=f.count;u<p;u++)for(let m=0;m<n;m++){let y=f.getComponent(u,m);o.setComponent(u+h,m,y)}}else a.set(f.array,l);l+=f.count*n}return s!==void 0&&(o.gpuType=s),o}var sl={sites:{wd:["Dragon Rider","RIDE A DRAGON",-99,105,36],wk:["Witch\u2019s Kitchen","MIX THREE",-137,105,0],we:["Creature Hatchery","HATCH MY MAGICAL PET",-176,105,7],ww:["Sky Whale","RIDE THE WHALE",-213,105,58],wg:["Mutation Lab","MUTATE!",-251,105,0],wb:["Magic Battle","JOIN MAGIC BATTLE",-288,105,90],wp:["Mystery Portal","SURPRISE ME!",-325,105,0],wt:["Fortune Wheel","SPIN FREE",-99,136,0],w0:["Broomstick Boutique","FLYING TOOLS",-137,136,0],w1:["Witch & Wizard Fashion","TRY ON",-176,136,0],wmc:["Magic Carpet","ALL ABOARD",-213,136,72],w3:["Mystical Accessories","ACCESSORIES & PETS",-251,136,0],w2:["Magic Wand Shop","CHOOSE WAND",-288,136,0],wcl:["Clone Factory","MAKE MINI ME",-325,136,0]},pets:["Baby Fire Dragon","Baby Ice Dragon","Rainbow Dragon","Phoenix","Unicorn","Flying Cat","Three-Eyed Monster","Mini Ghost","Crystal Fox","Magical Owl","Tiny Witch","Flying Mushroom","Golden Griffin","Celestial Rabbit","Shadow Wolf","Star Spirit"],goods:[["Golden Broomstick","Crystal Broomstick","Rainbow Broomstick","Flaming Broomstick","Ice Broomstick","Flying Vacuum Cleaner","Flying Sofa","Flying Carpet","Flying Bathtub","Giant Flying Banana"],["Witch Hat","Wizard Robe","Magical Cape","Galaxy Dress","Dark Wizard Costume","Golden Sorcerer Outfit","Crystal Crown","Moonlight Fashion","Fantasy Boots"],["Crystal Wand","Fire Wand","Rainbow Wand","Golden Wand","Giant Lollipop Wand","Moon Wand","Dragon Wand","Star Wand"],["Magical Wings","Floating Crown","Crystal Halo","Galaxy Aura","Mini Ghost","Flying Cat","Magical Butterflies","Floating Stars","Mansion Jewel","Witching Hour Halo"],["Sunburst Wings","Aurora Wings","Flame Crown","Ice Queen Tiara","Saturn Rings","Orbiting Moons","Rainbow Cape","Cherry Blossom Cape","Giant Rabbit Hood","Black Cat Ears","Royal Peacock Tail","Fiery Nine Tails","Double Rainbow","Galaxy Halo","Floating Hearts","Golden Stars","Twin Thunderbolts","Crystal Antlers","Butterfly Wings","Lunar Portal","Rose Festival Fan","Flying Lanterns","Comet Train","Emerald Dragon Tail"]],forms:["Silver Wolf","Long Dachshund","Round Corgi","Cool Black Cat","Pink Bunny","Gorilla in a Suit","Giant Goose","Capybara","Giraffe","Mini T-Rex","Running Toilet","Pearl Tea","Walking Fridge","Roast Chicken","Banana in Heels","Salmon Sushi","Sleepy Bed","Flying Potato","Office Chair","Runaway Suitcase","Nine-Tailed Fox","Solar Phoenix","Cerberus","Unicorn","Midnight Pegasus","Crystal Dragon","Six-Winged Angel","Galaxy Beast"],dest:[["Our Office",0,0],["Fun Park",-67,0],["Zoo",59,0],["Chinatown",136,8],["Riverside",0,35],["Shopping District",-136,0],["The Playground",-241.5,25.5],["Little Japan",0,118.5],["Little Taiwan",91.5,103.5]]};var Qt=e=>document.getElementById(e),ue=Qt("world"),jt=Qt("view"),we=new Io,he=new Is(-18.7,18.7,12.1,-12.1,.1,130),Qo=new Ro({preserveDrawingBuffer:!1,alpha:!0,antialias:!0});Qo.setPixelRatio(1);ue.prepend(Qo.domElement);he.position.set(4,23,65);he.lookAt(0,9.8,0);we.add(new Do(16774884,11904409,2.1));var hl=new No(16773079,2.05);hl.position.set(-12,24,14);we.add(hl);var Sn={},Xo={},At=3155509,re=12880476,xt=16773074,En=2647639;function Dt(e,t,n,i){let s=new bs;return e.add(s),s.position.set(t,n,i),s}function at(e,t,n,i,s,r,a,o,l=.04){let c=[s,r,a,l].join(),f=Xo[c]??=l?new il(s,r,a,1,l):new ci(s,r,a),h=Sn[o]??=new ii({color:o,roughness:.58}),u=new ze(f,h);return e.add(u),u.position.set(t,n,i),u}function ta(e,t,n){at(e,t,.32,n,.65,.64,.65,14120529,.1);for(let i=-2;i<=2;i++)at(e,t+i*.14,1.15-Math.abs(i)*.1,n,.23,1.22,.29,i%2?4356945:7577429,.1).rotation.z=-i*.34}var Je=[],ix=[4624781,15962950,12934755,6522046,13539515,15054148,5535587],sx=[3744546,2104868,8275244,5518379];function rx(e,t){let n=zs[t].special,i=3-Math.floor(t/7),s=t%7,r=-11.7+s*3.86,a=i*4.32,o=Dt(we,r,a,1.48),l=Dt(o,0,0,0),c=zs[t].look??t,f=n?6496412:ix[c%7],h=16775149,u=n?4661333:sx[c%4],p=zs[Je.length],m=[],y=[];for(let _ of[-1,1]){let v=Dt(l,_*.17,.6,0);m.push(v),at(v,0,-.23,0,.3,.48,.36,n?14101828:3360605),at(v,0,-.49,.04,.32,.2,.46,n?14101828:At);let k=Dt(l,_*.41,1.12,0);y.push(k),at(k,0,-.18,0,.22,.46,.32,f,.09),at(k,0,-.46,.04,.23,.24,.27,h,.1)}if(at(l,0,.88,0,.69,.68,.46,f,.1),at(l,0,1.04,.245,.15,.18,.05,n?16766036:xt),at(l,0,1.57,0,.91,.78,.77,h,.18),at(l,0,1.93,-.03,1,.35,.87,u,.16),!n&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&Je.length%2===0:c%4===2)&&at(l,0,2.18,-.14,.45,.39,.45,u,.18),!n&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&Je.length%2===1:c%4===3))for(let _ of[-1,1])at(l,_*.43,1.53,0,.2,.84,.66,u,.1);at(l,-.27,1.81,.34,.44,.2,.18,u,.09).rotation.z=.24,((p?p.hair?p.hair!=="short":p.gender==="F":c%3===1)||n)&&at(l,0,1.51,-.33,1,.88,.32,u,.15);let g=Dt(l,0,0,0);if(g.name="expression",n)for(let _ of[-1,1])at(l,_*.51,1.81,-.13,.33,.72,.41,16764197,.16).rotation.z=_*.34;if(n&&(at(l,0,.61,0,.9,.23,.65,7808153),at(l,.5,1.93,-.23,.35,.7,.36,u),at(l,0,1.8,.42,.14,.14,.05,16759861).rotation.z=.785),e==="Ikawa, Hanako"&&ox(l),e==="Lee, Jina"){l.userData.rabbit=!0;for(let _ of[-1,1]){let v=Dt(l,_*.23,1.98,-.06);v.rotation.z=-_*(_<0?.29:.16);let k=_<0?1.39:1.56;at(v,0,k/2,0,.44,k,.27,16775407,.13),at(v,0,k/2+.04,.135,.24,k-.29,.052,16748709,.025),at(v,0,k-.02,0,.32,.21,.235,16775407,.095)}}let d=document.createElement("button");d.className=p.manager?"tag manager":"tag",d.title=e,d.textContent=e,ue.append(d);let x={root:o,body:l,legs:m,arms:y,tag:d,name:e,x:r,y:a,i:t,hero:n};x.styleIndex=c,fd(x,""),Je.push(x),d.onclick=()=>gl(x)}function fd(e,t){if(e.mood===t)return;e.mood=t;let n=e.body.getObjectByName("expression");if(n.clear(),e.name==="Ikawa, Hanako"&&(n.position.z=.031,!t)){for(let r of[-1,1]){let a=(o,l,c,f,h,u)=>{let p=new ze(Xo.moonSphere,Sn[u]??=new ii({color:u}));p.position.set(o,l,c),p.scale.set(f,h,.021),n.add(p)};a(r*.172,1.59,.399,.079,.113,At),a(r*.172,1.57,.407,.059,.082,1472393),a(r*.172-.016,1.626,.427,.025,.031,xt),a(r*.172,1.695,.392,.086,.016,At)}for(let r of[-1,1])at(n,r*.033,1.44,.387,.078,.021,.023,9845598).rotation.z=r*.3;delete e.tag.dataset.mood;return}let i=(r,a,o,l,c=At,f=0,h=.402)=>{let u=at(n,r,a,h,o,l,.022,c,.009);u.rotation.z=f};for(let r of[-1,1]){let a=.176*r;if(t==="laugh"||t==="cry"){for(let o of[-1,1])i(a+o*.039,1.57,.104,.039,At,-o*.73);t==="cry"?(i(a,1.445,.067,.161,4430554,0,.41),i(a-.012,1.47,.019,.098,10152703,0,.425)):i(r*.273,1.467,.105,.039,16095885)}else if(t==="sleep")for(let o of[-1,1])i(a+o*.041,1.549,.094,.034,At,o*.29);else{let o=t==="wow";i(a,1.567,o?.111:.074,o?.134:.104),(o||t==="smirk")&&i(a-.012,1.59,.026,.028,xt,0,.422),t==="smirk"&&i(a,1.66,.179,.046,At,r*.41,.427),o&&i(a,1.68,.12,.027,At,r*.14)}!e.hero&&e.styleIndex%5===1&&i(a,1.58,.25,.026,At,0,.43)}if(t==="laugh")i(0,1.418,.277,.093),i(0,1.368,.195,.058),i(0,1.447,.23,.031,xt,0,.423),i(0,1.37,.134,.037,15692412,0,.423);else if(t==="cry")i(0,1.407,.14,.104),i(0,1.365,.2,.052),i(0,1.37,.12,.043,15235193,0,.425);else if(t==="smirk")i(.012,1.4,.205,.041,At,.12),i(.136,1.438,.12,.04,At,.54);else if(t==="sleep"){i(0,1.403,.084,.062);for(let r=0;r<2;r++){let a=.31+r*.092,o=1.4+r*.127;for(let l of[-1,1])i(a,o+l*.036,.086,.021,5399460,0,.45);i(a,o,.097,.023,5399460,.78,.45)}}else t==="wow"?(i(0,1.405,.134,.14),i(0,1.405,.072,.078,9977424,0,.423)):i(0,1.4,.15,.038);let s={laugh:"\u{1F604}",cry:"\u{1F62D}",smirk:"\u{1F60F}",sleep:"\u{1F634}",wow:"\u{1F632}"}[t];s?e.tag.dataset.mood=s:delete e.tag.dataset.mood}function ox(e){let o=(h,u,p,m,y,g,d,x)=>{let _=new ze(Xo.moonSphere??=new jr(1,24,16),Sn[x]??=new ii({color:x}));return _.position.set(u,p,m),_.scale.set(y,g,d),h.add(_),_};for(let h of e.children.slice(4))h.name!=="expression"&&(h.visible=!1);for(let h of[-1,1]){let u=e.children[h<0?0:2],p=e.children[h<0?1:3];u.children[0].visible=!1,u.children[1].visible=!1,o(u,0,-.17,0,.104,.25,.104,16771033);let m=Dt(u,0,0,0);m.name="moonBoot",o(u,0,-.356,0,.115,.219,.118,12851784).name="moonShaft",o(u,0,-.174,0,.12,.03,.12,xt).name="moonTrim",o(m,0,-.518,.046,.119,.086,.18,12851784),p.children.forEach(y=>y.visible=!1),o(p,0,-.16,0,.084,.23,.09,16771033),o(p,0,-.38,0,.09,.185,.089,16775925),o(p,0,-.288,0,.099,.035,.1,12851784).name="moonCuff",o(p,0,-.516,0,.085,.093,.089,xt),o(p,0,-.036,0,.136,.117,.155,16775925)}o(e,0,.946,0,.303,.38,.219,16775925),o(e,0,1.27,0,.12,.18,.12,16771033),o(e,0,.788,0,.314,.069,.235,16775925);let l=Dt(e,0,.76,0);l.name="moonSkirt";for(let h=0;h<16;h++){let u=Dt(l,0,0,0);u.rotation.y=h*Math.PI/8,o(u,0,-.15,.315,.11,.235,.067,h%2?3299504:2111881).rotation.x=-.58,o(u,0,-.31,.421,.096,.026,.056,3299504)}let c=Dt(e,0,0,0);c.name="moonBow";for(let h of[-1,1])o(c,h*.18,1.173,.147,.234,.065,.09,2111881).rotation.z=h*.46,o(c,h*.166,1.06,.224,.18,.126,.063,12851784).rotation.z=h*.31,o(c,h*.108,.939,.226,.058,.15,.037,12851784).rotation.z=h*.48,o(c,h*.232,.788,-.244,.248,.134,.093,12851784).rotation.z=h*.4;o(c,0,1.06,.286,.095,.095,.046,16763442),o(c,0,1.06,.328,.06,.06,.024,16463970);let f=Dt(e,0,0,0);f.name="moonPony",o(f,0,1.762,-.063,.535,.546,.479,16763442),o(e,0,1.636,.04,.461,.457,.407,16771033);for(let h of[-1,1]){o(f,h*.426,2.167,-.067,.205,.205,.21,16763442),o(f,h*.45,2.183,.087,.147,.147,.073,16775925),o(f,h*.45,2.183,.122,.12,.12,.065,12851784),o(f,h*.425,2.23,.183,.036,.036,.016,xt);let u=[[.46,2.15,-.18],[.59,1.89,-.29],[.65,1.26,-.32],[.831,.61,-.31],[.82,.32,-.21],[.684,.263,-.157],[.625,.368,-.143]];for(let p of[0,1]){let m=new Ni(u.map(([y,g,d])=>new Q(y*h,g,d+p*.074)));f.add(new ze(new Lo(m,32,p?.022:.083,10,!1),Sn[p?xt:16763442]))}o(f,h*.418,1.774,.16,.1,.32,.132,16763442).rotation.z=h*.17,o(e,h*.45,1.366,.173,.043,.084,.044,16763442),o(f,h*.222,1.996,.28,.26,.142,.136,16763442).rotation.z=-h*.56,o(f,h*.11,2.021,.316,.084,.175,.109,16763442).rotation.z=h*.54,o(f,h*.15,1.817,.391,.167,.025,.022,16763442).rotation.z=h*.32,o(e,h*.284,1.483,.354,.063,.03,.022,16621985)}o(f,0,1.784,.425,.046,.059,.025,12851784)}var af=[["Reception",0,17],["Member Services",-14,0],["Coffee corner",-22,-16],["Meeting room",21,-15],["Lounge",-20,14],["Garden",21,14],["Event space",12,1],["Games",-3,-15],["Studio",24,0]],lf=[["bar",-23,-18],["table",-23,-11],["table",21,-14],["table",24,0],["sofa",-21,11],["sofa",-21,17],["low",-21,14],["bar",0,17],["sofa",21,13],["game",-4,-15],["low",11,2],...[-17,-10,-3].flatMap(e=>[-4,4].map(t=>["desk",e,t])),...[[-27,-18],[-17,-18],[5,-18],[14,-18],[27,-18],[-27,4],[-26,11],[-16,17],[16,16],[26,17],[25,10],[18,11],[27,-5],[8,18],[-7,18]].map(([e,t])=>["plant",e,t])],zt=(...e)=>at(we,...e),ud=[],fr=7830629,Oe=8465213;he.far=300;he.position.set(0,136,180);he.lookAt(0,1,0);Object.assign(he,{left:-34,right:34,top:16,bottom:-18});he.updateProjectionMatrix();he.updateMatrixWorld();function mi(e,t,n){let i=new Q(e,t,n).project(he);return[(i.x+1)*50,(1-i.y)*50]}function An(e,t,n,i){let[s,r]=mi(t,n,i);e.style.left=s+"%",e.style.top=r+"%"}function Se(e,t,n,i){ud.push([e,t,n/2,i/2])}zt(0,-.5,4,68,1,56,re);for(let e=0;e<48;e++)zt(0,0,e-23.5,60,.05,.995,[15058337,15322025,14860183][e%3],0);var fl=+new Intl.DateTimeFormat("en-GB",{hour:"2-digit",timeZone:"Asia/Bangkok"}).format(new Date),al=fl>=19||fl<6;zt(0,2,-22,68,5,.5,5652531);for(let e=-32.5;e<34;e+=5){zt(e,2.45,-21.65,4.8,4.3,.15,al?3422538:fl>16?15907988:12048860);for(let t=-3;t<4;t++){let n=.8+Math.abs(Math.sin(e*t+3))*1.7;zt(e+t*.67,.35+n/2,-21.52,.62,n,.1,al?1646647:8625052),al&&zt(e+t*.67,.96,-21.44,.23,.14,.03,16768645)}zt(e,2.4,-21.3,.09,4.35,.12,xt)}for(let[e,t,n,i,s]of[[-21,14,13,10,11959653],[21,14,14,11,10396808],[21,-14,14,11,12036759],[11,2,10,9,13547677],[-4,-15,11,9,10989210],[0,17,12,6,12021090]])zt(e,.04,t,n,.06,i,s);for(let[e,t,n,i]of[[14,-15,.3,11],[23,-8,10,.3],[19,0,.3,7],[-16,-17,.3,7],[21,5,4,.3]]){Se(e,t,n,i),zt(e,.4,t,n,.8,i,8675661),zt(e,.85,t,n+.15,.12,i+.15,xt);for(let s=-4;s<=4;s+=2)zt(e+(n>i?s:0),1.15,t+(n<i?s:0),.65,.58,.6,fr,.19)}for(let[e,t,n]of lf){if(e==="plant"){ta(we,t,n),Se(t,n,1.6,1);continue}if(e==="sofa"){Se(t,n,7,1.5),zt(t,.45,n,7,.85,1.5,fr,.18),zt(t,1,n-.65,7,1,.4,5398343,.18);for(let a of[-2.25,0,2.25])zt(t+a,.89,n,2.18,.2,1.1,11317913,.09);continue}let i={desk:4,bar:8,game:5,low:4,table:6}[e],s=e==="low"?.55:1.1,r=e==="desk"?1.5:2.4;if(Se(t,n,i,r),zt(t,s/2,n,i-.4,s,r-.4,9856843),zt(t,s,n,i,.19,r,e==="game"?4354916:xt,.1),e==="bar"){zt(t,.6,n+1.04,i-.6,.78,.09,Oe);for(let a of[-2.5,2.5])zt(t+a,1.6,n,.85,1,.7,At)}if(e==="desk")for(let a of[-1,1])zt(t+a,1.6,n-.3,1.1,.83,.15,At),zt(t+a,1.6,n-.2,.94,.66,.05,7377561),zt(t+a,1.23,n+.35,.84,.06,.35,7624518);if(e==="game"&&zt(t,1.36,n,.08,.5,r,xt),e==="table")for(let a of[-2,0,2])for(let o of[-1,1])zt(t+a,.44,n+o*1.9,1,.85,1,fr,.13),Se(t+a,n+o*1.9,1,1)}for(let[e,t,n]of af){let i=add(ue,"span",e,"zone");An(i,t,.15,n+2.2)}for(let[e,t,n]of lf){if(e==="bar"){for(let i of[-1.1,-.55,0,.55,1.1])zt(t+i,1.36,n+.42,.33,.36,.33,i===0?Oe:14996933,.08);for(let i of[-2.5,2.5])zt(t+i,1.78,n+.38,.65,.1,.08,13545340),zt(t+i,1.47,n+.38,.42,.23,.07,11451066)}if(e==="table"||e==="low"){let i=e==="low"?.55:1.1;zt(t,i+.32,n,.58,.54,.58,12547666,.12);for(let s of[-1,0,1])zt(t+s*.27,i+.71,n,.34,.53,.35,6846289,.13)}if(e==="sofa")for(let i of[-3,3])zt(t+i,1.15,n,.49,.54,1.42,5594951,.13),zt(t+i*.76,1.29,n-.2,.8,.75,.39,i>0?Oe:xt,.13).rotation.z=i*.08;if(e==="game"){for(let i of[-1,1])zt(t+i*1.7,1.24,n+.4,.58,.09,.47,i>0?Oe:xt,.04);zt(t+.87,1.29,n-.41,.21,.21,.21,xt,.1)}}for(let e of[-27,-11,8,27])zt(e,3.22,-21,.13,2.9,.13,At),zt(e,1.88,-21,.98,.58,.98,12422231,.14),zt(e,1.53,-21,.58,.19,.58,16768660);for(let e of[17,21,25])for(let t of[16,18])zt(e,.072,t,2.65,.01,1.15,14010285,0);function lo(e){e.updateWorldMatrix(!0,!0);let t=new Map,n=[];e.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrixWorld),t.has(i.material)||t.set(i.material,[]),t.get(i.material).push(s),n.push(i)}),n.forEach(i=>i.removeFromParent()),t.forEach((i,s)=>{e.add(new ze(ed(i),s)),i.forEach(r=>r.dispose())})}lo(we);function ax(){let e=document.createElement("canvas");e.width=2048,e.height=1536;let t=e.getContext("2d");t.fillStyle="#957153",t.fillRect(0,0,e.width,e.height);let n=99,i=()=>(n=n*16807%2147483647)/2147483647;t.translate(1024,768),t.rotate(Math.PI/4);function s(o,l,c){t.save(),t.translate(o,l),c&&t.rotate(Math.PI/2),t.fillStyle=["#cb9f76","#c89c73","#d1aa82","#cfa47c","#c19770","#d2a67d"][Math.floor(i()*6)],t.fillRect(0,0,95.4,23.4);for(let f=0;f<6;f++)t.fillStyle="rgba(98,61,31,.07)",t.fillRect(i()*35,i()*23,35+i()*26,.8);t.restore()}for(let o=-72;o<72;o++)for(let l=-20;l<=20;l++){let c=o*24+l*96,f=o*24-l*96;s(c,f,!1),s(c+120,f-72,!0)}let r=new Wr(e);r.colorSpace=Ln;let a=new ze(new Rs(68,56),new ii({map:r,roughness:.92}));a.rotation.x=-Math.PI/2,a.position.z=4,a.position.y=.03,we.add(a)}ax();function qo(e,t,n,i,s,r,a,o){let l=new ze(new ci(i,s,r),new Bn({color:a,transparent:!0,opacity:o,depthWrite:!1}));return l.position.set(e,t,n),we.add(l),l}for(let e of[14,19]){let t=e===14?-15:0,n=e===14?11:7;qo(e,2,t,.11,2.52,n,13035496,.32),zt(e,3.24,t,.13,.13,n,At);for(let i of[-.5,0,.5])zt(e,2,t+n*i,.12,2.52,.1,At)}for(let e of[18,23,28])zt(e,1.9,-8,.11,2.25,.12,At);zt(23,3,-8,10,.12,.1,At);qo(23,2,-8,10,2,.12,13166055,.24);for(let e of[-27.6,-18,-12.8,14.8,27.5])for(let t of[10,17])if(!(Math.abs(e)<16&&t===10)){zt(e,.61,t,1.25,1.2,1.25,9132352,.23),Se(e,t,1.45,1.45);for(let n=-3;n<=3;n++)zt(e+.25*n,1.9+.66*Math.cos(n*.6),t+.32*Math.sin(n),.48,1.8,.46,[4678980,6849624,3692088][(n+3)%3],.2).rotation.z=-n*.34}for(let e of[-11,9]){zt(e,1.45,-20,5.7,2.9,.7,5780774),Se(e,-20,5.7,.7);for(let t=0;t<3;t++){zt(e,t*.87+.24,-19.55,5.7,.13,.68,re);for(let n=0;n<16;n++)n%6!==0&&zt(e-2.4+n*.32,.62+t*.87,-19.5,.27,.56+.16*Math.sin(n+t),.4,[xt,Oe,fr,9661772][(n+t)%4])}}for(let e of[8,14])zt(e,.52,5,1.8,.96,1.7,Oe,.19),zt(e,1,4.38,1.8,1.45,.46,Oe,.19),Se(e,5,1.8,1.8);zt(0,1.35,14,7.7,2.65,.4,6702385);Se(0,14,7.7,.4);for(let e=-18;e<=18;e++)zt(e*.2,1.35,14.23,.11,2.64,.09,9857868);zt(0,.69,17,8.2,1.3,2.42,14997695,.11);var lx=add(ue,"span","ODD.","mark");An(lx,0,1.9,14.4);for(let e of[-1,1])zt(e*.38,1.33,17,.02,.05,2.32,12034188);for(let e=0;e<5;e++)zt(-25+e*.43,1.34,-18.5,.37,.25,.35,12416576,.12);zt(-23,1.35,11,1.16,.66,.81,13533501,.24);zt(-22.38,1.51,11,.69,.59,.59,15115105,.16);for(let e of[-1,1])zt(-22.38+e*.22,1.85,11,.17,.22,.2,14190916),zt(-22.38+e*.14,1.54,11.31,.12,.03,.02,At);var cx=()=>{let e=new Date(Date.now()+252e5);return e.getUTCHours()*60+e.getUTCMinutes()},dd=[];for(let e=-27.5;e<30;e+=5){let t=qo(e,.087,-15.5,4.6,.008,11,16768938,.19);t.geometry.applyMatrix4(new We().makeShear(0,0,0,0,.29,0)),dd.push(t);for(let n of[-2,0,2])qo(e+n,.094,-15.5,.075,.008,11,5652012,.16).geometry.applyMatrix4(new We().makeShear(0,0,0,0,.29,0))}function pd(){let e=cx(),t=e<360||e>=1320?4:e<660?0:e<960?1:e<1110?2:3;hl.color.set([16770238,16774367,16759425,16762249,12176127][t]),hl.intensity=[1.87,1.95,2.1,1.33,1.03][t],Sn[al?3422538:fl>16?15907988:12048860].color.set([14735817,11655135,15904633,4341842,1647678][t]),dd.forEach(n=>n.material.opacity=[.22,.15,.29,.025,0][t])}pd();setInterval(pd,6e4);var eo=Dt(we,-36,1.65,-21.05);for(let e=0;e<3;e++){let t=e*4.7;at(eo,t,0,0,4.55,1,.4,xt,.12),at(eo,t,-.28,.22,4.48,.14,.06,Oe);for(let n=-2;n<=2;n++)at(eo,t+n*.81,.15,.23,.64,.41,.08,2504e3)}var gi=0,hx=Array.from({length:4},()=>qo(-23,2,-18,.14,.18,.14,16777215,.55));function fx(e){gi+=e,eo.position.x=-39+gi%42*3.8,eo.visible=eo.position.x<35,hx.forEach((t,n)=>{let i=(gi*.55+n/4)%1;t.position.set(-23+.17*Math.sin(i*7),1.57+i*1.38,-17.6),t.material.opacity=.64*(1-i)})}var md=[-25.5,-19.5,-13.5].map(e=>({x:e,z:24.5,kind:"sleep"}));zt(-19.5,.05,24.5,19,.07,7.7,10201491);for(let{x:e,z:t}of md)zt(e,.48,t,3.4,.8,5,7820096,.16),zt(e,.98,t,3.28,.43,4.9,16642520,.18),zt(e,1.15,t-2.4,3.5,1.9,.35,6965561,.1),zt(e,1.27,t-1.5,2.55,.32,1.05,xt,.15),zt(e,1.24,t+.8,3.42,.25,3,6522493,.12),zt(e,1.39,t+1.8,3.43,.09,.25,xt),Se(e,t,3.4,5);zt(19,.05,24.5,19,.07,8.4,Oe);for(let e=-3;e<=3;e++)for(let t=0;t<3;t++)zt(19+e*1.85,.1,22+t*2,1.8,.04,1.95,[11826536,9656160,14001011][(e+t+3)%3]);for(let e of[11,27]){zt(e,1.29,22,1.7,2.48,1.2,At,.14),Se(e,22,1.7,1.2);for(let t of[.78,1.85])zt(e,t,22.63,1,.9,.14,12953461,.4),zt(e,t,22.73,.56,.54,.13,At,.22)}for(let e of[-30,30])for(let t of[-16,-6,16,25])ta(we,e,t),Se(e,t,1.6,1.5);for(let e of[-5,5])zt(e,.56,25,7,1.08,1.85,re),zt(e,1.14,25,7.2,.16,2,xt),Se(e,25,7.2,2);var gd=[["Nap room",-19.5,24.5],["Music lounge",19,24.5]];for(let[e,t,n]of gd)An(add(ue,"span",e,"zone"),t,.15,28.2);af.push(...gd);var pn=null,Yn=null,ul=e=>Math.round(e/68),Zn=Dt(we,0,0,0),K=(...e)=>at(Zn,...e),kt=14918461,De=12142661,Ei=3573386,cf=9940601,ux=5023929,co=[...ue.querySelectorAll(".zone,.mark")].map(e=>({node:e,x:parseFloat(e.style.left)*.68-34,y:1+(16-parseFloat(e.style.top)*.34)/.8,z:0})),ea=[],Hi=[],ke=Math.PI*2;function ye(e,t,n,i=.3,s){let r=add(ue,s?"button":"span",e,s?"gate":"zone");s&&(r.onclick=s),co.push({node:r,x:t,z:n,y:i,zone:ul(t)})}function mn(e,t,n,i,s){let r=n.clone().sub(t);at(e,...t.clone().lerp(n,.5).toArray(),i,r.length(),i,s,0).quaternion.setFromUnitVectors(new Q(0,1,0),r.normalize())}function on(e,t,n=3){K(e,n*.45,t,.57,n,.57,8409142),K(e,n,t,2.55,2.2,2.48,5339221,.4),K(e-.28,n+1,t,1.87,1.7,1.8,7575127,.3),Se(e,t,1.8,1.8)}function dx(e,t,n,i){K(e,.075,t,n+.8,.18,i+.8,xt),K(e,.18,t,n,.13,i,ux),Se(e,t,n,i)}function mr(e,t,n,i,s=.55){ea.push({kind:e,g:t,x:n,z:i,h:s})}for(let e of[-1,1]){let t=e*68;K(t,-.5,3,68,1,56,e<0?11452039:cf),K(t,.03,0,68,.09,5.4,15521453),K(t,.03,3,5.6,.1,54,15521453);for(let n=-31;n<33;n+=3)K(t+n,.09,0,2.85,.04,4.25,16113594);for(let n of e>0?[-20,-13,-7]:[-20,-13,-7,7,14,22])on(t+e*29,n,2.8+Math.cos(n));for(let n of e>0?[-16,-10]:[-16,-10,10,18,24])on(t-e*29,n);for(let n of[-24,-10,10,24])K(t+n,1.6,-2.8,.16,3.2,.16,At),K(t+n,3.35,-2.8,.67,.86,.67,16768907,.17),K(t+n,3.86,-2.8,.89,.17,.89,At)}ye("\u2190 Fun Park",-30,1,4.8,()=>Tn(-1));ye("Zoo \u2192",30,1,4.8,()=>Tn(1));ye("Office \u2192",-38,1,4.8,()=>Tn(0));ye("\u2190 Office",38,1,4.8,()=>Tn(0));var oe=(...e)=>new Q(...e),ss=Dt(we,-84,12,-5);for(let e of[-1,1])mn(Zn,oe(-84+e*6,0,-7),oe(-84,12,-6),.56,Ei),mn(ss,oe(0,0,-.6),oe(e*5,-9,-.6),.24,kt),at(ss,e*5.85,-8.85,0,2.4,1.67,2.8,Oe).rotation.z=e*.56,at(ss,e*6.7,-7.25,0,.18,2.2,.19,re),at(ss,e*6.7+.67,-6.5,0,1.38,.83,.11,De);at(ss,0,-9.64,0,11,1.42,3,8864563);at(ss,0,-9.24,1.51,11,.22,.12,kt);for(let e=-2;e<=2;e++)at(ss,e*2,-9.77,1.55,.64,.64,.12,At,.22),mr("ship",Dt(ss,e*2,-8.91,.7),-84+e*2,1.5,.1);Hi.push(e=>ss.rotation.z=.89*Math.sin(e*.89));Se(-84,-6,23,7);ye("Pirate Ship",-84,2);for(let e of[-95,-90,-85,-80,-75,-70])on(e,-17,2.2);var dl=e=>oe(-52+11*Math.cos(e),1.55+(1-Math.sin(e))*(2.1+1.4*Math.cos(e*3)),-8+6*Math.sin(e));for(let e=0;e<100;e++){let t=dl(e*ke/100),n=dl((e+1)*ke/100);mn(Zn,t,n,.45,De),e%5===0&&(mn(Zn,oe(t.x,0,t.z),t,.32,Ei),Se(t.x,t.z,.65,.65))}Se(-52,-8,22,11);K(-52,.04,-8,22,.08,11,8231527);for(let e=0;e<4;e++){let t=Dt(we,0,0,0);at(t,0,.65,0,1.82,.96,1.88,e%2?kt:De),at(t,0,1.12,-.63,1.82,.67,.34,xt),Hi.push(n=>{let i=1.6+n*.48-e*.265,s=dl(i);t.position.copy(s),t.lookAt(dl(i+.03))}),(e%2===0||e===3)&&mr("coaster",t,-51+e*2,1.5,1.27)}ye("Roller coaster",-51,2);for(let e of[-58,-52,-46])on(e,-9,2),on(e+1.5,-6,1.6);for(let e=0;e<12;e++){let t=-28+e*5;for(let n of[-68,68]){K(t+n,.42,-21,4.97,.84,1,6916181);for(let i=-1;i<2;i++)K(t+n+i,.97,-21,.42,.42,.45,[xt,De,kt][(e+i+3)%3])}}K(-83,.01,16,23,.16,19,14267273);dx(-83,16,18,13);for(let e of[-88,-83,-78])K(e,.27,16,.11,.04,12,15918778);for(let e=0;e<3;e++){let t=Dt(we,0,0,0);for(let n of[-1,1])at(t,n*.91,0,0,.53,.05,.12,13102830);Hi.push(n=>t.position.set(-89+e*6,.32,16+4.8*Math.sin(n*.54+e))),mr("pool",t,-90+e*6,7.5,.08)}for(let e of[-92,-85,-78])K(e,1.62,25,.19,3.2,.19,xt),K(e,3.19,25,4,.45,3.6,De),K(e,3.56,25,2.6,.37,2.2,xt),K(e,3.9,25,1.35,.34,1.2,De),K(e+2,.36,25,1.7,.45,3.6,xt),K(e+2,.9,23.61,1.7,.32,1.75,Ei).rotation.x=.74,K(e+2,.63,25.5,1.55,.12,2.3,Ei),Se(e+1,25,3,3);ye("Swimming Pool",-84,23);K(-53,.17,15,20,.34,14,7572625);Se(-53,15,20,14);for(let e=0;e<10;e++)for(let t of[-1,1])K(-62+e*2,.51,15+t*7,1.98,.68,.65,e%2?De:xt);for(let e=0;e<5;e++){let t=Dt(we,0,0,0),n=[De,Ei,kt,Oe,En][e];at(t,0,.24,0,3.48,.53,2.64,At,.24),at(t,0,.66,0,3.12,.69,2.38,n,.28),at(t,0,1,-.8,1.73,.87,.38,xt),at(t,0,1.16,.75,1,.18,.39,At),Hi.push(i=>{let s=i*.48+e*ke/5;t.position.set(-53+7*Math.cos(s),.37,15+4*Math.sin(s)+.45*Math.cos(s*4)),t.rotation.y=.48*Math.sin(s)}),mr("cars",t,-60+e*3,6,1)}ye("Bumper Cars",-53,23);for(let e of[-65,-40,-62,-45])on(e,24);for(let e of[46,56,68,78,90]){on(e,-19,3.4),on(e+1.5,-16,2.4);for(let t of[-3,6])if(!(e===68&&t===6)){K(e,.71,t,5,1.2,1.14,9526072),K(e,1.45,t-.61,5,.92,.25,8474935),Se(e,t,5,1.2);for(let n of[-1.4,1.4])ea.push({kind:"bench",x:e+n,z:t+2,bench:[e+n,t+.35]})}}for(let[e,t,n,i,s]of[[52,-11,18,11,12241032],[78,-11,17,10,13155718],[54,17,19,12,8693095],[84,17,21,12,7384496]]){Se(e,t,n,i);for(let r=-i/2;r<=i/2;r++){let a=n*Math.sqrt(1-(r/(i*.58))**2);K(e,.09,t+r,a,.17,1.1,s,0);for(let o of[-1,1])K(e+o*a/2,.27,t+r,1,.5+.24*Math.cos(r),1.2,r%3?7636823:11314315,.18)}for(let r of[-1,1])on(e+r*n*.42,t-4,3),ta(Zn,e+r*4,t+5)}for(let e=0;e<28;e++){let t=40+e*2;K(t,.065,8.8+.73*Math.sin(e*.5),2.3,.09,2.5,15125660),K(t,.065,25+.8*Math.sin(e*.5),2.3,.09,2.6,15125660)}for(let e of[43,63,74,96])for(let t of[11,23])on(e,t,2.35);for(let e=0;e<9;e++)K(84,.28,13+e,3,.32,.94,re);for(let e of[82.5,85.5])K(e,1,17,.16,.15,9,xt);function hf(e,t,n,i){Se(e,t,5,3),K(e,.62,t,5,1.25,2.8,re);for(let s of[-2,2])K(e+s,2,t,.18,3,.18,xt);for(let s=-3;s<=3;s++)K(e+s*.82,3.42,t,.83,.4,3.55,s%2?i:xt).rotation.x=.18;for(let s=-2;s<=2;s++)K(e+s*.66,1.6,t,.52,.69,.48,s%2?kt:xt);ye(n,e,t+1.6)}hf(54,14,"Pet caf\xE9",Ei);hf(-62,26,"Popcorn",De);hf(-42,20,"Gelato",Ei);K(-51,.32,-.7,10,.62,1.65,re);for(let e of[-1,1])K(-92+e*.74,.68,10,.11,1.3,.14,xt);for(let e=0;e<16;e++)K(-91+e%5*3.8,.27,11+e*7%11,1.13,.04,.13,10410976);function xi(e,t,n,i,s){let r=Dt(we,e,0,t),a=n==="giraffe",o=n==="cat",l=n==="dog",c=n==="elephant",f=a?3.5:c?2.6:1.35;r.scale.setScalar(s);let h=(...x)=>at(r,...x),u=[],p=n==="zebra",m=n==="rabbit";if(p)for(let x=-2;x<=2;x++)for(let _ of[-1,1])h(x*.54,f,_*.78,.2,1.5,.06,At).rotation.z=x*.1;h(0,f,0,2.9,1.62,1.54,i,.22);for(let x of[-1,1])for(let _ of[-1,1]){let v=Dt(r,x*.97,f,_*.48);u.push([v,x*_]),at(v,0,-f/2,0,c?.78:.42,f,c?.72:.42,i)}let y=a?f+4:f+1;if(a){h(1.04,f+2,0,.91,4,.93,i);for(let x=0;x<5;x++)h(1.04,f+.75*x,.48,.48,.39,.07,9520423);for(let x of[-1,0,1])h(x*.78,f,.8,.52,.68,.08,9851682)}h(1.32,y,0,1.73,1.54,1.68,i,.16),h(2.1,y-.32,.14,.8,.68,1.19,c?i:xt);for(let x of[-1,1])h(1.69,y+.16,x*.851,.21,.24,.07,At),h(1.02,y+(m?1.4:o?.99:l?.06:c?0:.89),x*.72,c?1.2:.55,c?1.65:m?1.9:l?1.36:.65,.46,l?5453867:i),a&&h(1.4,y+1,x*.4,.16,.65,.17,8799526);let g;c?g=h(2.4,y-1.12,0,.49,2.33,.65,i,.14):h(2.54,y-.18,0,.16,.23,.34,At);let d=h(-1.69,f+.45,0,.32,1.72,.33,i);d.rotation.z=.65,Hi.push(x=>{let _=x*.21+e,v=Math.cos(_),k=Math.abs(v);if(r.position.x=e+Math.sin(_)*1.68,r.position.z=t+.7*Math.cos(_),r.position.y=.18+k*Math.abs(Math.sin(x*3))*(m?.22:.035),r.rotation.y=-Math.atan2(-.7*Math.sin(_),1.68*v),l){let P=x*.027,F=Math.cos(P);r.position.set(96*Math.sin(P),.14,1.07*Math.sin(6*P)),r.position.y=pi(r.position.x,r.position.z)+.06,r.rotation.y=F>0?0:Math.PI,k=Math.abs(F)}d.rotation.x=.62*Math.sin(x*3+e),g&&(g.rotation.z=.22*Math.sin(x*1.7));for(let[P,F]of u)P.rotation.z=F*k*.29*Math.sin(x*3+e)})}xi(49,-10,"giraffe",14984774,.65);xi(55,-10,"giraffe",16039012,.48);xi(76,-11,"elephant",8885395,.74);xi(82,-9,"zebra",xt,.57);xi(0,0,"dog",12287046,.155);xi(55,19,"cat",15575632,.15);xi(59,17,"rabbit",xt,.108);for(let e=0;e<7;e++){let t=Dt(we,0,.18,0),n=e<3,i=n?15044227:xt,s=n?1.4:.41;if(at(t,0,s*.46,0,.78,.4,.47,i),at(t,.28,s*.71,0,.14,s*.6,.16,i),at(t,.29,s,0,.34,.31,.34,i),at(t,.54,s,0,.25,.12,.21,n?At:kt),n)for(let r of[-1,1])at(t,r*.14,.29,0,.05,.58,.05,De);Hi.push(r=>{t.position.x=(n?79:89)+1.6*Math.sin(r*.35+e),t.position.z=14+e%4*2+Math.cos(r*.35+e),t.rotation.y=r*.35+e})}xi(57,-13,"zebra",xt,.41);xi(78,-8,"elephant",10398381,.39);xi(51,20,"rabbit",13152412,.14);xi(58,20,"cat",6840664,.16);xi(51,-8,"giraffe",16039522,.36);ye("Giraffes",52,-5);ye("Savanna",78,-5);ye("Flamingo pond",84,23);function px(e){return 2.12*Math.sin((e-41)*.116)+.64*Math.sin((e-51)*.218)}function Os(e){return 45+px(e)}function fs(e){return Os(e)-6.2}for(let e=0;e<544;e++){let t=-101.75+e*.5,n=Os(t);K(t,.095,n,.51,.16,12.5,4751237),K(t,.187,n-.45,.52,.025,8.5,4224638),K(t,.21,n-6.34,.52,.44,.46,12424808),K(t,.095,n-7.65,.52,.17,2.28,14928545),K(t,.14,n+6.23,.52,.32,.4,14992792);for(let i of[-4.8,4.85])K(t,.206,n+i,.51,.02,.14,6789018);if(e%3===0){let i=e*7.21%10-5;K(t,.221,n+i,1.15,.025,.1,9615795).rotation.y=-.16*Math.cos(t*.116)}}for(let e=-101;e<130;e+=1.5)Math.abs(e-13.5)>3.2&&Se(e,fs(e)+9,1.55,18);for(let e of[-76,-34,0,35,73,116]){let t=fs(e);K(e,.18,(t+29)/2,2.4,.12,t-29,14599067),K(e,.37,t+1,4.3,.49,3.36,re);for(let n of[-1.75,1.75])K(e+n,.93,t+2.35,.33,1.47,.33,At),K(e+n,1.69,t+2.35,.38,.19,.38,xt)}for(let e of[-94,-63,-43,-18,-6,6,22,44,63,86,97]){let t=fs(e)-.48;K(e,1.55,t,.16,3,.16,At),K(e,3.07,t,.64,.79,.64,16766871,.16),K(e,3.53,t,.9,.19,.9,At),Se(e,t,.2,.2)}for(let e=0;e<5;e++){let t=Dt(we,0,0,0);at(t,0,.51,0,7.4,.72,1.92,9519404),at(t,0,.9,0,7.55,.14,1.97,kt);for(let n of[-1,1])at(t,n*4,.89,0,1.44,.45,1.6,re).rotation.z=.41*n,at(t,n*2.4,1.84,-.66,.12,2,.12,xt);at(t,0,2.99,-.68,5.75,.2,1.45,e?De:Ei);for(let n of[-1,1])at(t,-5.3,.11,n*1.24,3,.06,.13,12900812).rotation.y=n*.24;Hi.push(n=>{let i=n*.076+1.15+e*Math.PI,s=e===4?116+11*Math.sin(i):(e-1.5)*48+20*Math.sin(i),r=Os(s)+2.38*Math.cos(i);t.position.set(s,.17+.08*Math.cos(n*2),r),t.rotation.y=-Math.atan2((Os(s+.1)-Os(s-.1))*5*20*Math.cos(i)-2.38*Math.sin(i),20*Math.cos(i))});for(let n of[-1,1])mr("boat",Dt(t,n*1.26,1,.52),[-76,-34,0,73,116][e]+n*1.5,fs([-76,-34,0,73,116][e])-1.7,.21)}ye("Chao Phraya",0,39);ye("\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32",-10,46,.6);function mx(e,t,n){let i=n?19:19.35;if(K(e,.56,t,6.5,1.12,4.4,14010805),Se(e,t,6.5,4.4),n){K(e,9.6,t,3.28,18.4,3.2,4217961);for(let s=0;s<26;s++){let r=1+s*.68;for(let a=0;a<4;a++)for(let o=0;o<8;o++){let l=(o+8*a-s*1.56+64)%32,c=l<5+s%3||l>30,f=a*Math.PI/2,h=(o-3.5)*.56,u=c?1.64:2.18,p=c?s%3===0?11716813:4810617:[8232102,7573656,9547187,10598332][(o+Math.floor(s/6))%4],m=K(e+h*Math.cos(f)+u*Math.sin(f),r,t+u*Math.cos(f)-h*Math.sin(f),.548,.65,.38,p,0);m.rotation.y=f,c&&s%2===0&&K(m.position.x,r-.29,m.position.z,.69,.08,.68,xt,0)}}K(e,18.68,t,4.52,.46,4.49,13226956),K(e-.78,19.35,t-.44,2.79,.93,2.92,7441302)}}mx(19,71,!0);ye("King Power Mahanakhon",19,74,1.5);K(0,-.6,51,204,1.18,48,9611126);K(0,.02,32,204,.06,4,14863007);for(let e=-99;e<100;e+=5)Math.abs(e%17)>4&&Math.abs(e-13.5)>4&&on(e,57+Math.sin(e)*2,2+Math.cos(e)),Math.abs(e%12)>4&&Math.abs(Math.abs(e)-34)>5&&on(e,29,2);for(let e of[-90,-74,-55,-36,36,56,75,91])for(let t=-2;t<=2;t++){let n=3+Math.abs(Math.sin(e+t))*6,i=e+t*3.2;K(i,n/2,68,3,n,5,t%2?10713697:13416084);for(let s=1;s<n;s++)K(i,s,70.55,2.44,.44,.12,s%3?5335664:14728580)}for(let e=0;e<6;e++)K(-14+e*.28,1+e*1.22,65,20-e*1.4,1.22,8,5536130),K(-14+e*.28,1.57+e*1.22,65,21-e*1.4,.24,8.6,xt);ye("ICONSIAM",-14,71);for(let e of[-35,-33]){mn(Zn,oe(e,.2,34),oe(e,.2,56),.75,re),mn(Zn,oe(e,0,54),oe(-34,15,54),.47,xt);for(let t=0;t<8;t++)mn(Zn,oe(-34,15-t*.5,54),oe(e,.55,35+2*t),.092,kt)}ye("Rama VIII Bridge",-34,56);function Zh(e,t,n){let i=0;for(let s=0;s<17;s++){let r=(s<4?6.2-s*.48:4.6*Math.pow((17-s)/13,.8))*n,a=(s<4?.67:.84)*n,o=K(e,i+a/2,t,r,a,r,s%4===1?14722390:16773327);if(o.rotation.y=Math.PI/4,K(e,i+a,t,r*.84,.16*n,r*.84,s%3?16044954:9855554),s<12)for(let l of[-1,1])K(e+l*r*.28,i+a*.5,t+r*.42,.26*n,.44*n,.29*n,s%2?4691854:10765362);i+=a}K(e,i+1.25*n,t,.21*n,3*n,.21*n,kt)}K(0,.28,68,22,.66,9,xt);Zh(0,67,1.12);for(let e of[-1,1])Zh(e*5.7,68,.6),Zh(e*9,68,.38);ye("Wat Arun \xB7 \u0E27\u0E31\u0E14\u0E2D\u0E23\u0E38\u0E13",0,73,1.8);K(136,-.55,25,68,1.1,100,11241584);K(136,.025,0,68,.06,7.6,4408909);for(let e=-3;e<=3;e++)K(136,.085,e,3.8,.05,.52,xt);for(let e=103;e<170;e+=2){for(let t of[-1,1])K(e,.11,t*3.84,2,.21,.35,e%4===1?De:xt),K(e,.074,t*4.48,1.92,.09,.8,14404014);e%4===1&&K(e,.07,0,2,.04,.12,16761684)}function vl(e,t,n){K(e,t,n,.78,1,.77,15021856,.24);for(let i of[-1,1])K(e,t+i*.5,n,.43,.13,.4,kt);K(e,t-.76,n,.11,.45,.11,kt)}function dn(e,t,n,i,s,r,a,o,l){let c=document.createElement("canvas");c.width=Math.ceil(s*70),c.height=Math.ceil(r*70);let f=c.getContext("2d"),h=c.width,u=c.height;f.fillStyle=o,f.fillRect(0,0,h,u),f.strokeStyle=l,f.lineWidth=4,f.strokeRect(6,6,h-12,u-12),f.textAlign="center",f.textBaseline="middle",f.fillStyle=f.shadowColor=l,f.shadowBlur=5,a.forEach((y,g)=>{f.font="bold "+Math.min(u/a.length*.77,h*.75)+'px "Leelawadee UI","Microsoft JhengHei",sans-serif',f.fillText(y,h/2,u*(g+.54)/a.length,h*.92)});let p=new Wr(c);p.colorSpace=Ln;let m=new ze(new Rs(s,r),new Bn({map:p,side:ei}));return m.position.set(t,n,i),m.rotation.x=-.38,e.add(m),m}var gx=[["\u0E19\u0E49\u0E33\u0E0A\u0E32","\u8336\u838A","\u8336\u8449\u884C","#096353","#faffbb"],["\u0E2B\u0E49\u0E32\u0E07\u0E17\u0E2D\u0E07","\u91D1\u884C","\u91D1\u9280\u6A13","#a41217","#ffe269"],["\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32","\u85E5\u623F","\u4E2D\u85E5\u884C","#15504f","#83ffe4"],["Wacoal","\u83EF\u6B4C\u723E\u5167\u8863\u5C08\u8CE3\u5E97","\u83EF\u6B4C\u723E","#9b254e","#fff1ee"],["\u0E15\u0E34\u0E48\u0E21\u0E0B\u0E33","\u9EDE\u5FC3","\u5927\u9152\u6A13","#b62316","#ffebb0"],["\u0E01\u0E4B\u0E27\u0E22\u0E08\u0E31\u0E4A\u0E1A","\u7CBF\u6C41","\u8001\u5B57\u865F","#163661","#ffe698"],["\u0E01\u0E32\u0E41\u0E1F","\u5496\u5561","\u5496\u5561\u5E97","#7b1717","#ffe994"]];for(let[e,[t,n,i,s,r]]of gx.entries()){let a=109+e*9,o=[10,14,11,12,14,10,13][e],l=[10373181,2517344,12024903,10768488][e%4];K(a,o/2,-17,8.94,o,8,[14600101,13142889,9809827,15191480][e%4]),Se(a,-16,9,10);for(let h=6.4;h<o-.6;h+=3.25){for(let u of[-2.7,0,2.7])if(K(a+u,h,-12.91,2.18,2.4,.22,4470838),K(a+u,h,-12.75,1.9,2,.1,e+u>3?16763508:4677736),K(a+u,h,-12.61,.11,2.2,.15,xt),u&&e%2===0)for(let p of[-1,1])K(a+u+p*.95,h,-12.57,.43,2.22,.22,l);K(a,h-1.19,-12.48,9,.22,1.5,xt);for(let u=-4;u<=4;u++)K(a+u,h-.7,-11.8,.08,.96,.1,At);K(a,h-.24,-11.8,8.6,.09,.1,At)}K(a,o,-17,9.05,.38,8.6,xt);for(let h of[-3,-1,1,3]){K(a+h,2,-12.85,1.91,3.9,.43,h===1?At:16757585),K(a+h,3.76,-11.4,2.04,.25,2.7,h===1||h===-3?l:xt).rotation.x=.26;for(let u=0;u<3;u++)K(a+h,.65+u*.62,-12.52,1.89,.12,.3,re)}for(let h of[-4,4])K(a+h,2,-10.32,.36,4,.41,xt);dn(we,a,4.88,-10.2,8.45,1.93,[t+"  "+n],s,r);let c=a-3.16,f=8.8+e%3*.66;K(c,f,-10.56,1.65,6,.42,l),dn(we,c,f,-9.26,1.7,6,[...i],s,r);for(let h of[-3,3])vl(a+h,3,-9.7)}for(let e of[106,125,147,167])if(K(e,3.4,-6,.23,6.8,.25,At),K(e,6.75,-5,.22,.17,2.3,At),K(e,6.65,-4,.78,.2,.69,16767628),e<167)for(let t of[0,.3,.51])for(let n=0;n<8;n++){let i=s=>oe(e+s*(e===125?22:20),6+t-.75*Math.sin(s*Math.PI),-6);mn(Zn,i(n/8),i((n+1)/8),.055,At)}for(let[e,t]of[113,129,145,161].entries()){let n=-6.5;Se(t,n,3.8,1.6),K(t,.84,n,3.8,1.23,1.52,11054250);for(let i of[-1,1])K(t+i*1.37,.42,n+.73,.83,.83,.24,At,.32),K(t+i*1.37,.42,n+.88,.46,.46,.08,xt,.17),K(t+i*1.74,2,n,.09,2.8,.09,At);K(t,3.26,n,4.23,.2,2,e%2?1476480:11612707),K(t,3.1,n+.85,3.25,.13,.12,16772521);for(let i=-2;i<=2;i++)K(t+i*.61,1.61,n,.53,.36,.74,xt,.12),K(t+i*.61,1.84,n,.42,.18,.5,i%2?kt:De,.08);dn(we,t,1.02,n+.82,3.52,.9,[["\u0E02\u0E49\u0E32\u0E27\u0E21\u0E31\u0E19\u0E44\u0E01\u0E48","\u0E2B\u0E21\u0E39\u0E1B\u0E34\u0E49\u0E07","\u0E1C\u0E31\u0E14\u0E44\u0E17\u0E22","\u0E1A\u0E31\u0E27\u0E25\u0E2D\u0E22"][e]],"#8d1e20","#fff5b5")}for(let e of[115,157])for(let t of[12,19]){K(e,1,t,3,.25,2,12698555),K(e,.5,t,.22,1,.22,At);for(let n of[-1,1])K(e+n*2,.44,t,.88,.84,.85,12922920),K(e+n*.7,1.23,t,.65,.24,.62,xt,.1);Se(e,t,4.8,2)}for(let e of[108,122,150,164]){on(e,21,3),on(e,8,2);for(let t of[-1,1])K(e+t*3.4,2,14,.25,4,.25,re);for(let t=-3;t<=3;t++)K(e+t,4,14,1,.4,4,t%2?xt:De);K(e,.7,15,7,1.4,2,re),Se(e,14,7,4);for(let t=-3;t<=3;t++)K(e+t*.8,1.64,15,.67,.56,.71,[De,kt,cf][t+3>>1]||xt,.2)}for(let e of[129,143])K(e,4,18,.94,8,1,De),K(e,.6,18,1.8,1.2,1.8,xt),Se(e,18,1.5,1.5);for(let e=0;e<3;e++){K(136,6+e*1.2,18,19-e*3,.51,4-e*.7,2253916),K(136,5.7+e*1.2,18,19-e*3,.18,4-e*.7,kt);for(let t of[-1,1])K(136+t*(9-e*1.5),6.42+e*1.2,18,2,.55,4-e*.7,2253916).rotation.z=.44*t}dn(we,136,5.15,20,10,2,["\u0E40\u0E22\u0E32\u0E27\u0E23\u0E32\u0E0A  \u2022  \u8000\u83EF\u529B\u8DEF"],"#942320","#ffdb83");for(let e=108;e<=164;e+=4)mn(Zn,oe(e,5.7+Math.cos(e*.21),24),oe(e+4,5.7+Math.cos((e+4)*.21),24),.065,At);for(let e=108;e<=164;e+=4)vl(e,5+Math.cos(e*.21),24);var Kr=new Map;function xx(e,t){let n=e+":"+t;if(Kr.has(n))return Kr.get(n);let i=(Math.imul(e,2654435761)^Math.imul(t+1,2246822519))>>>0;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i>.5*4294967296}let r=s(),a=s(),o=s()?-335:-283,l=[[150,1.65],[136,1.65],...r?[[68,0],[68,31.5]]:[[136,31.5]],[0,31.5],[-68,31.5],...a?[[-68,0],[-135.75,0],[-135.75,31.5]]:[],[-138,31.5],[-149,25.5],[-170,25.5],[-184,26.9],[o,26.9],[o-2.2,25.4],[o,23.75],[-184,23.75],[-170,25.5],[-149,25.5],[-138,31.5],...a?[]:[[-135.75,31.5],[-135.75,0],[-68,0],[-68,31.5]],[0,31.5],...r?[[136,31.5]]:[[68,31.5],[68,0],[127,0]],[136,-1.65],[162,-1.65],[164,0],[162,1.65],[150,1.65]],c=new ja,f=u=>oe(u[0],0,u[1]),h=f(l[0]);for(let u=1;u<l.length-1;u++){let p=f(l[u-1]),m=f(l[u]),y=f(l[u+1]),g=Math.min(3.1,m.distanceTo(p)*.42,m.distanceTo(y)*.42),d=m.clone().lerp(p,g/m.distanceTo(p)),x=m.clone().lerp(y,g/m.distanceTo(y));c.add(new Xr(h,d)),c.add(new qr(d,m,x)),h=x}return c.add(new Xr(h,f(l.at(-1)))),c.getLength(),Kr.size>8&&Kr.delete(Kr.keys().next().value),Kr.set(n,c),c}function xd(e,t,n){let i=t/174+n/3,s=Math.floor(i),r=i-s,a=xx(s,n),o=a.getPoint(r),l=a.getPoint(Math.min(.99999999,r+42e-5)),c=Math.atan2(o.z-l.z,l.x-o.x),f=Math.cos(c)*2,h=-Math.sin(c)*2;o.x>-135&&o.x<99&&o.z>30&&(o.z+=1.24*Math.cos(c)*Math.min(1,(o.x+135)/6,(99-o.x)/6,(o.z-30)/1.5));let u=pi(o.x+f,o.z+h),p=pi(o.x-f,o.z-h);e.position.set(o.x,Math.max(pi(o.x,o.z),(u+p)*.5)+.055,o.z),e.rotation.set(0,c,Math.atan2(u-p,4),"YXZ")}var rl=14477284,yx=1333165;for(let e=0;e<3;e++){let a=function(o,l,c,f,h,u){let p=new ze(new Ps(f,f,h,16),Sn[u]??=new ii({color:u}));return p.rotation.x=Math.PI/2,p.position.set(o,l,c),t.add(p),p},t=Dt(we,0,0,0),n=Dt(t,0,0,0),i=[yx,1472088,12398904][e],s=(...o)=>at(t,...o),r=(o,l,c=.09,f=rl)=>mn(t,oe(...o),oe(...l),c,f);for(let[o,l]of[[-1.65,-1.07],[-1.65,1.07],[2.47,0]]){a(o,.58,l,.59,.45,1645607),a(o,.58,l+.24,.35,.04,rl),a(o,.58,l+.27,.19,.06,i);for(let c=0;c<7;c++){let f=.1+c*.48;s(o+.68*Math.cos(f),.58+.68*Math.sin(f),l,.36,.1,.62,i).rotation.z=f-Math.PI/2}}s(-.53,.67,0,4.19,.2,2.36,rl),s(-1.56,1.11,0,2.24,.76,2.55,i,.15);for(let o of[-1,1]){for(let l=0;l<3;l++)s(-1.57,1.16+.13*l,o*1.29,2.1,.104,.07,[De,xt,kt][l]);r([-2.6,.75,o*1.22],[-2.6,3.55,o*1.18]),r([1.96,1.65,o*.85],[1.38,3.5,o*1.12],.13),r([-2.58,1.67,o*1.22],[-.52,1.67,o*1.22]),r([-.52,1.67,o*1.22],[-.52,.7,o*1.22]),s(-2.62,1.19,o*1.06,.2,.38,.25,16728869)}s(-2.39,1.89,0,.42,1.17,2.28,12464429,.16),s(-1.64,1.48,0,1.6,.24,2.22,16039223),s(.48,1.12,0,1.01,.91,1.1,At),s(.48,1.64,0,1.18,.21,1.23,11417904),s(1.77,1.58,0,.97,1.24,1.86,i,.22).rotation.z=.26,s(2.24,1.78,0,.26,.31,1.78,kt);for(let o of[-1,1])s(2.34,1.75,o*.67,.23,.34,.38,16774591,.11);a(2.02,1.77,.97,.25,.08,16772500),r([2.47,.55,.25],[1.58,2.28,.25],.13),r([1.62,2.22,-.74],[1.62,2.22,.74],.12,At);for(let o of[-1,1])r([1.68,2,o*.78],[1.94,2.55,o*1.18]);a(1.94,2.58,1.18,.17,.1,rl);for(let o=-3;o<=3;o++){let l=3.95-.05*o*o;at(n,-.58,l,o*.37-.37,4.49,.18,.44,1587056,.08),s(1.68,l,o*.37-.37,.09,.2,.43,kt)}for(let o=0;o<3;o++)at(n,-.58,3.42+o*.097,.93,4.56,.097,.1,[De,xt,kt][o]);s(.84,4.21,-.12,1.12,.47,.55,16760878),dn(t,.84,4.22,.18,1.13,.47,["TAXI"],"#ffca32","#27190d"),Hi.push(o=>{xd(t,o,e),n.scale.z=_n.some(l=>l.ride?.g?.parent===t&&l.owner?.action==="tuk")?.48:1,n.position.z=(t.rotation.y>1.57||t.rotation.y<-1.57?1:-1)*(1-n.scale.z)*1.65}),mr("tuk",Dt(t,-1.48,1.59,.42),115+e*20,5,.04)}ye("Tuk-tuk",136,4);var Vo=Dt(we,0,0,0);{let e=Dt(Vo,0,4,0),t=1476727,n=5356689,i=16769957,s=16741952,r=(u,p,m,y,g,d,x,_,v=.12)=>at(u,p,m,y,g,d,x,_,v);r(e,0,0,0,5,3.65,3.1,t,.48),r(e,.55,-1.15,0,3.94,1.65,2.92,i,.4),r(e,1.84,1.53,0,2.38,3.9,2.42,n,.38).rotation.z=.25,r(e,2.75,1.42,0,.77,3,2.12,i,.29).rotation.z=.25;let a=Dt(e,2.35,3.43,0);r(a,0,.17,0,3.29,2.88,3.45,t,.43),r(a,1.81,-.05,0,2.55,1.57,3.17,n,.3),r(a,1.39,-1.05,0,3.2,.59,2.95,At),r(a,1.28,-1.49,0,3.36,.62,3.04,i,.23);let o=[],l=[];for(let u of[-1,1]){r(a,.56,.58,1.71*u,1.17,1.22,.23,xt,.11),r(a,.74,.57,1.85*u,.63,.83,.12,At),r(a,.89,.79,1.93*u,.21,.23,.06,16777215),r(a,.4,1.29,1.69*u,1.41,.26,.39,n).rotation.z=-.14,r(a,2.7,.66,u,.44,.27,.4,En),r(a,-.62,-.3,u*1.73,.61,.29,.12,16749925);for(let y=0;y<4;y++)r(a,.67+y*.67,-.91,u*1.47,.33,.43,.25,xt,.05);let p=Dt(e,-.7,-.47,u*1.39);o.push(p),r(p,0,-.49,0,1.87,2.5,1.08,t,.29),r(p,-.32,-2,0,1.1,1.97,.92,n),r(p,.23,-3.02,0,2.37,.86,1.21,t);for(let y=-1;y<=1;y++)r(p,1.48,-3.12,y*.4,.52,.44,.31,i);let m=Dt(e,1.94,.14,u*1.45);l.push(m),r(m,.21,-.44,0,.62,1.34,.58,t),r(m,.82,-.84,0,1.21,.51,.6,n);for(let y=0;y<2;y++)r(m,1.46,-.8,.31*y-.15,.34,.33,.22,i);for(let y=0;y<3;y++)r(e,-1.72+y*.84,.81,u*1.56,.49,.59,.1,n)}for(let u=0;u<3;u++)r(a,-1.25+u*.77,1.57,0,.76,.79,.6,u===1?kt:s).rotation.z=.78;let c=Dt(e,-2,.16,0);for(let u=0;u<6;u++){let p=2.4-u*.37,m=-.46*u+.088*u*u;r(c,-u*.88,m,0,1.2,p,p,t),r(c,-u*.88,m+p*.5,0,.71,.71,.54,u%2?s:kt).rotation.z=.78}r(e,-.71,1.85,0,3.24,.4,3.4,kt),r(e,-.71,2.1,0,3.13,.36,3.21,9973319);for(let u of[-1,1])r(e,-.74,1.46,u*1.66,2.58,.97,.18,9973319),r(e,-.74,1.4,u*1.78,.56,.56,.15,kt).rotation.z=.785,mr("dino",Dt(e,-.69+u*.91,1.57,u*.42),136+u*2,0,0);ye("Dino Express",136,0);let f=co.at(-1),h=[];for(let u=0;u<3;u++){let p=Dt(we,0,0,0),m=new Bn({color:[16762419,16729723,5764863][u]});for(let y=0;y<24;y++){let g=r(p,0,0,0,.145,.44,.15,xt,0);g.material=m,g.rotation.z=y*ke/24}h.push(p)}Hi.push(u=>{xd(Vo,u*.54+23,4);let p=u*4.25,m=Math.sin(p);e.position.y=4+.13*Math.abs(m),a.rotation.z=.065*Math.sin(p*.5),c.rotation.y=.26*m,o.forEach((_,v)=>{let k=v?1:-1;_.rotation.z=k*.38*m,_.position.y=-.47+.46*Math.max(0,k*Math.cos(p)),l[v].rotation.z=-k*.27*m});let{x:y,y:g,z:d}=Vo.position;f.x=y,f.y=g-.73,f.z=d+1.1,window.positionRide?.(f);let x=_n.filter(_=>_.kind==="dino"&&_.owner?.action==="dino");h.forEach((_,v)=>{if(_.visible=x.length>0,!_.visible)return;let k=(u/1.95+v/3)%1;x[v%x.length].ride.g.getWorldPosition(_.position),_.position.y+=3.4+Math.min(1,k*4)*2.85,_.position.x+=(v-1)*2.38*Math.min(1,k*4);let F=Math.max(0,(k-.25)/.75);_.scale.setScalar(1-F*F),_.children.forEach((B,b)=>{B.visible=F>0||b===0;let S=(b%2?2.55:1.65)*Math.sqrt(F);B.position.set(-Math.sin(B.rotation.z)*S,Math.cos(B.rotation.z)*S-1.55*F*F,0)})})})}function yd(e){let t=ue.getBoundingClientRect(),n=new Uo;return n.setFromCamera({x:2*(e.clientX-t.left)/t.width-1,y:1-2*(e.clientY-t.top)/t.height},he),n.intersectObject(Vo,!0).length>0}var na=[-34,34,102],ar=(e,t)=>Math.max(0,1-(e/t)**2);function pi(e,t){if(e<=-55&&e>=-70&&Math.abs(t-118.5)<4)return .4+2*Math.sin(Math.PI*(-55-e)/15);if(e>=51&&e<=70&&Math.abs(t-106.5)<2.5&&window.twSite?.("ali"))return .59+4.3*ar(e-58,7);if(Math.abs(e-13.5)<3&&Math.abs(t-46.5)<13.5)return .14+1.95*ar(t-46.5,13.5);if(Math.abs(e-135)<3.2&&Math.abs(t-45)<12)return .14+1.95*ar(t-45,12);if(Math.abs(e+169.5)<5.5&&Math.abs(t-25.5)<2.7)return .17+.97*ar(e+169.5,5.5);for(let n of[-102,...na])if(Math.abs(e-n)<5.5&&(Math.abs(t)<2.7||Math.abs(t-31.5)<2.7||Math.abs(t+25.5)<2.7))return .17+.97*ar(e-n,5.5);return .09}function ks(e,t,n,i,s){let r=(o,l,c)=>n?oe(e+c,l,t+o):oe(e+o,l,t+c),a=o=>n?.14+1.95*ar(o,i):.17+.97*ar(o,i);for(let o=-i;o<i;o+=.5){let l=a(o+.25);K(...r(o+.25,l-.13,0).toArray(),n?5.6:.485,.24,n?.485:5.6,Math.round(o*2)%2?12683356:14131822,0);for(let c of[-1,1]){let f=c*2.62;for(let h of[.18,1])mn(Zn,r(o,a(o)+h,f),r(o+.5,a(o+.5)+h,f),h===1?.15:.23,s);Math.round((o+i)*2)%3===0&&(K(...r(o,a(o)+.57,f).toArray(),.18,1.22,.18,s),K(...r(o,a(o)+1.21,f).toArray(),.26,.16,.26,kt))}}for(let o of[-1,1])for(let l of[-1,1]){let c=r(o*(i-1),a(i-1),l*2.65);K(c.x,c.y+1.1,c.z,.28,2.3,.28,s),K(c.x,c.y+2.34,c.z,.66,.86,.66,n?16737080:16767625,.14),K(c.x,c.y+2.83,c.z,.81,.16,.81,s),K(c.x,c.y+3,c.z,.24,.21,.24,kt)}}for(let e of na){K(e,.095,5,5.65,.16,59,4224638,0);for(let t of[-1,1])K(e+t*2.92,.16,5,.28,.35,59,14728847,0);for(let t=0;t<50;t++){let n=t*1.16-23,i=e+1.76*Math.sin(t*4.8);K(i,.189,n,.84,.016,.09,8632497,0),t%4===0&&Math.abs(n)>5&&n<27&&(K(i,.205,n,.74,.045,.63,7574618,.17),K(i,.29,n,.32,.13,.32,t%8?xt:16755637,.06))}ks(e,0,!1,5.5,e===102?Oe:e>0?2712146:8930865),ks(e,31.5,!1,5.5,7491898)}ks(135,45,!0,12,10628134);K(136,.013,31.5,67,.065,5,15451793);K(136,.02,64,67,.08,22,10253145);for(let e=0;e<34;e++)K(103+e*2,.06,64,1.95,.05,22,e%2?12291429:12555372,0);for(let e of[109,118,126,144,152,161]){let t=[12071466,1665113,13732647][e%3];for(let n of[29,60]){Se(e,n,5.5,3),K(e,.72,n,5.4,1.44,2.6,re);for(let i of[-1,1])K(e+i*2.42,2,n,.18,4,.18,At);for(let i=-3;i<=3;i++){K(e+i*.82,3.56,n,.84,.25,3.38,i%2?t:xt).rotation.x=.17,K(e+i*.82,3.1,n+1.62,.82,.49,.14,i%2?t:xt);for(let s of[-1,1])K(e+i*.64,1.66,n+s*.46,.55,.51,.68,[16366147,14439734,8629334,xt][(e+i+s)%4],.14)}vl(e-2,2.52,n+1.45),n===60&&dn(we,e,1,n+1.48,4.56,.98,[["\u0E42\u0E23\u0E15\u0E35","\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E2B\u0E21\u0E39\u0E2A\u0E30\u0E40\u0E15\u0E4A\u0E30","\u0E1B\u0E32\u0E17\u0E48\u0E2D\u0E07\u0E42\u0E01\u0E4B","\u0E02\u0E19\u0E21\u0E44\u0E17\u0E22","\u0E19\u0E49\u0E33\u0E25\u0E33\u0E44\u0E22"][[109,118,126,144,152,161].indexOf(e)]],"#752023","#ffe792")}}for(let e of[109,121,149,161]){on(e+4,72,2.5),on(e+3,55,2.4),K(e,1,68,4,.22,2,xt),K(e,.52,68,.3,1,.3,At),Se(e,68,4,2);for(let t of[-1,1])K(e+t*1.1,.43,69.6,1,.8,1,De),ea.push({kind:"bench",x:e+t*1.1,z:71,bench:[e+t*1.1,69.6]})}for(let e=0;e<12;e++){let t=105+e*5,n=i=>oe(i,5.8+Math.cos(i*.31),66);mn(Zn,n(t),n(t+5),.063,At),vl(t,n(t).y-.64,66)}for(let e=0;e<16;e++){let t=143+e*1.55,n=Os(t)+Math.sin(e*2.7)*3.6;K(t,.28,n,1,.1,.84,4351827,.12);for(let i=0;i<5;i++)K(t+.29*Math.cos(i*ke/5),.41,n+.28*Math.sin(i*ke/5),.34,.26,.32,e%2?15762294:15974228,.1);K(t,.67,n,.15,.38,.15,16773289),K(t,.24,n+.91,.17,.025,.56,14986849)}for(let e of[111,121,149,159])for(let t of[-1,1]){let n=e+t*3;K(n,.7,35,4,.48,1.3,re),K(n,1.26,34.46,4,.84,.17,9195831),Se(n,35,4,1.4)}for(let e of[127,143]){on(e,70,3);for(let t=0;t<5;t++)ta(Zn,e+1.2*t-2.4,72)}dn(we,135,3.6,62,9,2,["\u0E15\u0E25\u0E32\u0E14\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19","\u591C \u5E02"],"#77202a","#ffda8b");for(let e of[-1,1])K(135+e*4.5,2.4,62,.19,4.8,.19,De);ye("Night Market \u2193",135,27,.45,()=>Tn(4));ye("\u2191 Chinatown",135,53,.5,()=>Tn(3));K(-136,-.52,25,68,1,100,13284249);K(-136,.025,0,68,.06,6,15654082);for(let e=0;e<9;e++){let t=e<5,n=t?-162+e*13:-158+(e-5)*15+(e<7?-1.5:1.5),i=t?-13:17,s=[Oe,3302497,8673603,5061475,11826754,3626601,11890283,6637137,2565681][e],r=t?11.6:13,a=e===8?8:5.5+e%3*.55;Se(n,i,r,8),K(n,a/2,i,r,a,8,s);for(let o of[-1,1])K(n+o*r*.31,2.2,i+4,r*.31,3.9,.3,e===8?6705460:16767386),K(n+o*r*.31,.53,i+4.5,r*.29,.73,1,xt),K(n+o*r*.31,1.72,i+4.56,1.05,1.44,.62,o===1?s:kt),K(n+o*r*.31,2.93,i+4.57,.87,.91,.72,xt,.2),K(n+o*r*.46,2.4,i+4.23,.26,4.8,.55,kt);K(n,2,i+4.1,2.35,4,.28,At),K(n,2,i+4.3,.12,4,.1,kt);for(let o=-4;o<=4;o++)K(n+o*r/9,4.46,i+4.8,r/9,.22,1.83,o%2?s:xt).rotation.x=.2;K(n,a,i,r+.38,.29,8.35,e===8?kt:xt);for(let o=-3;o<=3;o++)K(n+o*r/8,a+.2,i,r/8-.09,.19,6.9,e===8?5190437:s,0);for(let o of[-1,1]){for(let l=-1;l<=1;l++)K(n+o*(r*.5-.55),a+.38,i+l*1.85,.82,.54,1.82,fr,.14);K(n+o*1.36,2.17,i+4.33,.15,4.34,.15,xt)}if(e===8)for(let o=-2;o<=2;o++)K(n+o*.85,a+.84,i,1,.66,1,kt).rotation.y=.785;else{let o=["01  /  ATELIER","02  /  DENIM","03  /  SOLES","04  /  MASKS","05  /  OBJECTS","06  /  TECH","07  /  HAIR","08  /  COSTUME"][e],l=dn(we,n,a+.39,i,7.8,2.4,[o],"#29221d","#f4dcac");l.rotation.x=-Math.PI/2}ye(window.shopNames[e],n,i+4.46,5.65,()=>window.club.storeView(e)),co.at(-1).node.classList.add("boutique")}for(let e of[-159,-145,-127,-112])on(e,6),K(e,.54,9,5,.95,1.19,re),Se(e,9,5,1.2),ea.push({kind:"bench",x:e,z:10.5,bench:[e,9]});for(let e=-164;e<-106;e+=4)K(e,.082,0,2.7,.035,2.7,13676168).rotation.y=.785;K(-102,.04,2,5,.13,49,4685699);ks(-102,0,!1,5.5,Oe);ye("Shopping \u2190",-98,0,4,()=>Tn(5));ye("Fun Park \u2192",-106,0,4,()=>Tn(-1));K(-136,.02,45,68,.08,30,cf);for(let e=-165;e<-106;e+=6)Math.abs(e+135)>3&&on(e,35,2.6);Se(-136,39,20,1);K(-136,2.8,39,20,5.6,1,re);K(-136,2.9,39.6,19,5,.3,xt);for(let e=-6;e<=6;e++)K(-136+e*1.34,2.4+Math.sin(e),39.85,1.1,1.4,.13,[Oe,kt,Ei][(e+6)%3]).rotation.z=Math.sin(e)*.23;ye("Appreciation Wall",-136,40,5.3,()=>window.club.wall());ye("Wall \u2193",-136,26,.3,()=>je(-136,-23,58));ye("Event Room \u2197",-136,4,.32,()=>document.getElementById("room").click());var nd=-169.5;function _x(){function i(a,o,l,c){K(a,.073,o,l,.08,c,15255965,0);for(let f of[-1,1])K(a,.121,o+f*(c/2-.19),l,.035,.21,12026196,0)}function s(a,o){K(a,1.26,o,.18,2.52,.18,At),K(a,2.64,o,.64,.87,.64,16768390,.09),K(a,3.14,o,.89,.17,.89,Oe),K(a,3.3,o,.28,.22,.28,kt)}function r(a,o,l,c){K(a,.154,o,c,.064,l,4224638,0);for(let f of[-1,1])K(a+f*c/2,.18,o,.38,.27,l,14003579);for(let f=1;f<l;f+=2.4)K(a+Math.sin(f)*c*.24,.195,o-l/2+f,1.12,.018,.13,8830656,0)}for(let a of[-136,-68,0,68,136]){K(a,-.62,-33,68,1.18,22,8623723,0),i(a,-25.5,68,4.5);for(let o of[-1,1]){let l=a+o*15;K(l,.015,-35.6,26,.15,10,6651736);let c=a===0||a===136||a===-136&&o===1;if(c){K(l,.12,-35.6,23,.1,7,a===136?10967101:11517816);for(let f of[-1,1]){K(l+f*6,.36,-35,8,.5,2.9,4417613,.24);for(let h=-3;h<=3;h++)K(l+f*6+h,.69,-35+.5*Math.sin(h),.76,.38,.78,[16767382,16752261,xt][(h+3)%3],.11)}for(let f=-2;f<=2;f++)K(l,.24,-35+f*1.65,2.45,.13,1.4,15390894)}else K(l,.12,-35.6,23,.1,7,4224638);for(let f=-3;f<=3;f++){let h=l+f*3.3;c||K(h,.19,-35+Math.sin(f+l)*1.8,1.8,.026,.16,9615795),f%2===0&&(on(h,-41,2.6+.64*Math.sin(h)),on(h,-30,2.35+.5*Math.cos(h))),!c&&f%3===0&&(K(h,.22,-34,1.2,.12,1,8431210,.12),K(h,.38,-34,.46,.26,.46,16759964))}for(let f of[-1,1])s(l+f*8,-28.2)}for(let o=-1;o<=1;o++)K(a+o*1.9,.14,-25.5,1.23,.07,1.23,12026196).rotation.y=.785}for(let a of[...na,-102])r(a,-33,22,5.65),ks(a,-25.5,!1,5.5,4743762);r(-102,49,58,5.6),ks(-102,31.5,!1,5.5,Oe),r(nd,17,122,5.4),ks(nd,25.5,!1,5.5,3495003),K(136,.042,17.8,5.6,.08,26.4,6707022);for(let a of[133.3,138.7])K(a,.092,17.8,.15,.06,26.4,15780756);for(let a=7;a<30;a+=3)K(136,.096,a,.13,.04,1.46,15980446);for(let a of[-68,0,68,136])i(a,31.5,59,5.2);i(-130,31.5,47,5.2),i(-155.5,25.5,19,5.2);for(let a=0;a<=11;a++){let o=-149+a,l=25.5+6*a/11;K(o,.088,l,1.1,.09,5.7,15255965,0);for(let c of[-1,1])K(o,.15,l+c*2.65,1.18,.046,.19,12026196).rotation.y=-.499}for(let a of[-135.75])K(a,.073,13,3.6,.08,26,15255965),K(a,.08,28.5,3.6,.08,7,15255965);K(-135.75,.088,34,3.6,.1,6,15255965);for(let a of[-161,-153,-135,-124,-113,-91,-72,-49,-23,21,49,77,94,115,155])s(a,a<-145?28.5:34.25);for(let a of[-158,-120,-85,-58,52,86,119,151]){let o=a<-145?25.5:31.5;for(let l of[-1,1]){let c=K(a,.157,o+l*.54,1.67,.06,.25,9259312,0);c.rotation.y=-l*.68}}for(let a of[-161,-110])K(a,.12,36,3.4,.14,12,15255965);for(let a of[-329,-306,-285,-242,-202,-190,-177]){K(a,.083,21.5,3.3,.11,6,15255965);for(let o of[-1,1])K(a+o*1.7,.16,21.5,.17,.23,6,kt)}for(let a of[-308,-222])K(a,.09,30,4,.12,7,15255965);ye("\u2190 Playground",-162,25.5,2.6,()=>je(-186,-12,57)),ye("Riverwalk \u2192",-114,31.5,2.6,()=>je(-80,-18,74)),ye("\u2190 Shops",-92,31.5,2.6,()=>je(-128,-14,72)),ye("Shopping \u2192",-181,25.5,2.6,()=>Tn(5))}_x();var Ai={ramen:["Magical Ramen Shop","ORDER RAMEN!",-35,91,5],fortune:["Lucky Shrine","DRAW YOUR FORTUNE",0,91,3],onsen:["Japanese Onsen","SOAK & RELAX",35,91,6],sushi:["Sushi Express","LET\u2019S EAT SUSHI!",-35,111,5],picnic:["Sakura Garden","RELAX UNDER THE SAKURA",0,111,6],taiko:["Taiko Festival","LET\u2019S PLAY TAIKO!",35,111,4],capsule:["Gachapon Station","TURN & SURPRISE!",-35,131,3],bullet:["Shinkansen Express","BOARD SHINKANSEN!",0,131,8],dohyo:["Sumo Championship","JOIN SUMO!",35,131,2]};{ks(13.5,46.5,!0,13.5,11938336),ye("Little Japan \u2193",13.5,34,1,()=>Tn(12)),ye("Office \u2191",13.5,60,.6,()=>Tn(0)),K(13.5,.036,69,5.6,.12,18,14005900);for(let[e,[,,t,n]]of Object.entries(Ai))e!=="bullet"&&Se(t,n-3,22,10)}var qn=Dt(we,0,0,0),is=[],Jh=[],Ho=[],_d=[],$h=!1,Kh=!1,id=0,vd,pl=0;function vx(){if($h)return;$h=!0;let e=Dt(qn,0,0,0),t=(...w)=>at(e,...w),n=12006696,i=2373200,s=8865582,r=16773070,a=7905892,o=12937280,l=new Bn({color:16760423}),c=(w,R,W)=>{t(w,R,W,.76,1.12,.76,n,.22).material=l;for(let V of[-1,1])t(w,R+V*.55,W,.66,.12,.66,At)},f=(w,R,W,V,it,ot,wt="#882922")=>dn(e,w,R,W,V,it,[ot],wt,"#fff2c4"),h=(w,R,W,V)=>mn(e,oe(...w),oe(...R),W,V);function u(w,R,W,V,it,ot,wt,Nt=24,Ht=it){let le="jp"+[it,ot,Nt,Ht],me=new ze(Xo[le]??=new Ps(Ht,it,ot,Nt),Sn[wt]??=new ii({color:wt}));return w.add(me),me.position.set(R,W,V),me}let p=(...w)=>u(e,...w);t(0,-.6,109.5,116,1.18,69,9479800);for(let w of[-1,1]){t(w*60,-.25,109.5,4,.33,69,4226700),t(w*64,-.44,109.5,4,.85,69,5535574),t(w*17.5,.04,109,7,.12,68,14861973);for(let R=0;R<28;R++)t(60*w+Math.sin(R),.03,76+R*2.41,1.36,.06,.16,9948609)}for(let w of[78,98,118,138]){t(0,.07,w,110,.11,5.2,14139043);for(let R=-54;R<=54;R+=2)t(R,.135,w,1.93,.035,4.6,15191978,0);for(let R of[-50,-14,14,50])t(R,1.64,w-2,.15,3.2,.15,At),c(R,3.47,w-2),t(R,4.09,w-2,1.02,.17,1.02,i)}function m(w,R,W=5){t(w,W*.46,R,.6,W,.6,s);for(let V=0;V<9;V++){let it=w+2.15*Math.cos(V*2.4),ot=R+1.85*Math.sin(V*2.4),wt=W+Math.sin(V*4);h([w,W*.52,R],[it,wt,ot],.24,s),t(it,wt,ot,2.86,1.98,2.71,[16756671,15499931,16766933][V%3],.5),t(it,.21,ot,.35,.046,.24,16760528)}t(w,W+1.74,R,3.83,2.1,3.6,16759242,.46)}for(let w of[-1,1]){for(let R of[86,106,126])m(48*w,R);for(let R of[85,106,129])m(13*w,R,4)}function y(w,R,W,V){for(let it=0;it<5;it++)t(w,R+it*.43,W,V-it*1.2,.5,7-it*1.28,it===0?s:i);for(let it of[-1,1])for(let ot=0;ot<3;ot++)t(w+it*(V/2+ot*.44-.7),R+.39+ot*.19,W,1.2,.4,6.8,i)}function g(w,R,W,V){t(w,.28,R,21,.47,8,s),t(w,2.9,R-2.85,20,5.7,1,re);for(let it=-4;it<=4;it++){t(w+it*2.15,3,R-2.2,1.9,4.4,.19,r).material=l;for(let ot of[2,3,4])t(w+it*2.15,ot,R-2,2.1,.1,.18,s);t(w+it*2.15,5,R+3,2.08,1.7,.24,V)}for(let it of[-1,1])t(w+9.67*it,3,R+2,.55,6,.55,s),c(w+8.6*it,4,R+3.4);y(w,6,R,21),w!==0&&f(w,6.6,R+3.73,10,2,W,V===i?"#253450":"#9d2926")}for(let w=0;w<11;w++)p(-25,w*1.13+.51,68,10.8-w*.84,1.3,w>6?r:5601697,12,10-w*.84);for(let w=0;w<10;w++)t(-36+w*2.5,1.3,80,3,2+Math.sin(w),3,4549972,.6);function d(w,R,W,V){for(let it of[-1,1])t(w+it*W*.38,V/2,R,.68,V,.68,n),t(w+it*W*.38,.69,R,.92,1.35,.92,At),c(w+it*W*.3,V-1.83,R);t(w,V-1,R,W,.45,.54,n),t(w,V,R,W+1,.59,.81,n),t(w,V+.4,R,W+1.7,.36,1,At)}d(15,80,15,5.7),f(16,5.35,81.6,11.4,1.69,"Welcome to Japan"),t(23,5.65,80,.13,11.3,.13,At);let x=Dt(qn,23,9.4,80);for(let w=0;w<21;w++){let R=w/21,W=Dt(x,w*.25,0,0);at(W,0,0,0,.265,3.5,.05,16777215,0),Math.abs(w-10)<=4&&at(W,0,0,.04,.26,2.09*Math.sqrt(1-((w-10)/4.25)**2),.05,12320813,0),is.push(V=>{W.position.z=.43*R*Math.sin(7*R-V*3),W.position.y=.23*R*Math.cos(7*R-V*3)})}g(-35,86,"\u9B54\u6CD5\u3089\u30FC\u3081\u3093",n),g(-35,106,"\u56DE\u8EE2\u5BFF\u53F8",i),g(-35,126,"\u30AC\u30C1\u30E3\u30DD\u30F3",i);function _(w,R,W,V,it){u(w,R,W,V,it*.61,it*.77,r,18,it),u(w,R,W+it*.28,V,it,.14,n),u(w,R,W+it*.41,V,it*.91,.085,14653500);for(let ot of[-1,1])u(w,R+ot*it*.36,W+it*.5,V,it*.24,.115,xt),u(w,R+ot*it*.36,W+it*.57,V,it*.12,.112,kt);at(w,R,W+it*.72,V-it*.52,it*.6,it*.81,.14,En).rotation.z=.35}_(e,-35,9.68,86,3.65);for(let w of[-1,1])h([-34+w*.6,11,86],[-31+w*.65,15,86],.2,re);function v(w,R,W,V){for(let it=0;it<V;it++){let ot=at(qn,0,0,0,.53,.58,.51,r,.21);is.push(wt=>{let Nt=(it/V+wt*.41)%1;ot.position.set(w+Math.sin(it*4)*V*.28+Math.sin(wt+it)*.52,R+Nt*3,W+Math.cos(it)),ot.scale.setScalar(.12+Math.sin(Nt*Math.PI)*.92)})}}v(-35,11.2,86,6),t(-35,1,92,20,1.9,1.6,re);for(let w=-2;w<=2;w++)p(-35+w*3.6,.78,90,.76,1.56,n),_(e,-35+w*3.6,2.18,92,.51);t(-35,1,112,21,1.6,3,s),t(-35,1.85,112,21.4,.19,2.96,At);let k=[16749394,14430794,16763968,16750198,En,10014266,8365158];for(let w=0;w<14;w++){let R=Dt(qn,0,2.12,0);u(R,0,0,0,.79,.19,k[(w+3)%7]),at(R,0,.25,0,1,.38,.61,r,.16),at(R,0,.51,0,1.22,.23,.71,k[w%7]),Jh.push(R),is.push(W=>{let V=(W*.06+w/14)%1;R.position.x=-35+9.6*(1-4*Math.abs(V-.5)),R.position.z=112+(V>.5?-.81:.81)})}for(let w=0;w<4;w++)t(0,.19+w*.29,87,18-w,.45,10-w,10789015);g(0,85,"\u958B\u904B\u795E\u793E",n),d(0,90,16,4.6),y(0,8,84,11),f(0,7.6,89,8,2,"\u958B\u904B\u795E\u793E");for(let w of[-1,1])t(w*9,1.24,91,1.2,2.5,1.2,P()),c(w*9,2.83,91),t(w*9,3.6,91,2,.42,2,i);function P(){return 9012864}p(35,.06,89,8,.21,5749183,30);for(let w=0;w<23;w++){let R=w*ke/23;t(35+9*Math.sin(R),.47,89+6*Math.cos(R),2.7,1.52+.6*Math.sin(5*R),2.2,9015442,.47)}t(35,.36,89,17,.36,11,7852747,.17),v(35,1.6,89,20);for(let w=0;w<5;w++)t(33+w,2,82,1.4,4.6,3,6842205),t(33+w,2.2,83.7,.96,4.2,.63,10152156);y(43,4,84,6),t(43,2,84,6,4,5,s),f(43,3,86.8,4,2,"\u3086 \u2668"),m(-7,105,7),m(6,105,6),p(0,.13,105,5.5,.31,4431290);for(let w=-6;w<=6;w++){let R=1.5-w*w*.033;t(w,R,105,.98,.3,3,re);for(let W of[-1,1])t(w,R+.67,105+1.4*W,1.08,.23,.21,n)}for(let w=-2;w<=2;w++)t(w*3,.23,111,2.96,.13,5,w%2?r:15237746);for(let w of[-1,1])t(w*9,.6,111,3,.4,1,re),t(w*9,1,110.5,3,1,.22,s);t(35,.47,109,22,.93,10,s),y(35,6,104,22);for(let w of[-1,1])t(35+w*10,3,104,.6,6,.6,n);for(let w=-5;w<=5;w++)c(35+w*1.82,4.93,106);f(35,7,108,11,2,"\u592A\u9F13\u796D\u308A");for(let w=0;w<4;w++){let R=Dt(qn,35+(w-1.5)*4,2.2,111);_d.push(R),u(R,0,0,0,1.44,1.97,n),u(R,0,1,0,1.49,.18,r);for(let W=0;W<12;W++)at(R,1.39*Math.cos(W*ke/12),1.1,1.39*Math.sin(W*ke/12),.14,.13,.14,At)}p(35,.27,129,9,.58,s,40),p(35,.61,129,8,.17,xt,40),p(35,.74,129,7.53,.15,14791793,40);for(let w of[-1,1]){for(let R=0;R<3;R++)t(35+w*(9+R),1+R*.55,129,1,1+R,11,i);f(35+w*9,4,126,2,5,"\u52DD","#9b2924")}for(let w=0;w<5;w++){let R=-43+w*4;t(R,2,129,3.6,4,2,k[w]),t(R,2.8,130,3.2,2,.16,i);for(let W=-1;W<=1;W++)p(R+W,2.6+.52*Math.cos(W+w),130.1,.47,.83,k[(W+w+4)%7],8);t(R,1.18,130.21,1.45,.38,.47,r),t(R,.46,130,1.88,.51,.25,At)}f(0,5,129,16,2.5,"\u65B0\u5E79\u7DDA \u2022 EXPRESS","#20355b");for(let w of[-1,1])t(w*7,2.5,129,.35,5,.36,i);t(0,.35,133,25,.61,7,10331306);let F=new Ni([[0,136],[39,136],[50,134],[54,126],[54,89],[51,81],[42,79],[0,79],[-42,79],[-51,81],[-54,89],[-54,126],[-50,134],[-39,136]].map(([w,R])=>oe(w,0,R)),!0);for(let w=0;w<240;w++){let R=F.getPointAt(w/240),W=F.getPointAt((w+1)/240),V=W.clone().sub(R).normalize(),it=R.z<83?4.8:Math.max(.47,4.8-Math.max(0,R.z-83)*.14);t(R.x,it,R.z,1.61,.31,3.52,At,0).rotation.y=Math.atan2(-V.z,V.x),w%5===0&&it>1&&Math.abs(R.x-13.5)>3&&t(R.x,it/2,R.z,.58,it,.76,i);for(let ot of[-1,1])t(R.x+ot*V.z,it+.2,R.z-ot*V.x,1.61,.14,.14,11712955,0).rotation.y=Math.atan2(-V.z,V.x)}for(let w=0;w<4;w++){let R=Dt(qn,0,0,0);Ho.push(R),at(R,0,.73,0,6.48,1.19,3.24,16055292,.34),at(R,0,.61,1.62,6.42,.3,.07,1857431),at(R,0,1.82,-1.36,6.4,1.84,.4,13888500);for(let W of[-1,1])at(R,W*1.55,1.9,-1.16,2.5,1.25,.08,i).material=l;if(!w)for(let W=0;W<6;W++)at(R,3.5+W*.57,1.21-W*.122,0,.87,2.1-W*.28,3.2-.32*W,W===1?i:16252927,.24)}vd=w=>Ho.forEach((R,W)=>{let V=(1+w+(1.5-W)*6.68/F.getLength())%1,it=F.getPointAt(V),ot=F.getTangentAt(V);R.position.set(it.x,Math.max(.47,4.8-Math.max(0,it.z-83)*.14)+.28,it.z),R.rotation.y=Math.atan2(-ot.z,ot.x)});let B=Ho.slice(0,3).map(w=>{let R=w.clone();qn.add(R),at(R,0,1.43,0,6.42,.21,3.21,2521750);for(let W=-2;W<=2;W++)at(R,W*1.17,1.55,0,.84,.12,1.95,2705250);return R}),b=new Ni([[0,140],[41,140],[53,138],[58,127],[58,88],[54,77],[42,75],[0,75],[-42,75],[-54,77],[-58,88],[-58,127],[-53,138],[-41,140]].map(([w,R])=>oe(w,0,R)),!0),S=w=>Math.max(.47,4.8-Math.max(0,w-83)*.14),N=b.getLength();for(let w=0;w<216;w++){let R=b.getPointAt(w/216),W=b.getTangentAt(w/216),V=S(R.z);t(R.x,V,R.z,N/216+.12,.29,3.15,3687510,0).rotation.y=Math.atan2(-W.z,W.x);for(let it of[-1,1])t(R.x+it*W.z,V+.18,R.z-it*W.x,N/216+.12,.11,.11,12110024,0).rotation.y=Math.atan2(-W.z,W.x);w%6===0&&V>1&&Math.abs(R.x-13.5)>3&&t(R.x,V/2,R.z,.52,V,.7,i)}is.push(()=>B.forEach((w,R)=>{let W=(1-Be()%46e3/46e3+R*6.68/N)%1,V=b.getPointAt(W),it=b.getTangentAt(W);w.position.set(V.x,S(V.z)+.28,V.z),w.rotation.y=Math.atan2(it.z,-it.x)}));for(let w of[-1,1]){let R=w*7.8;p(R,.17,107.5,3.25,.34,3771029,24);for(let W=0;W<9;W++)t(R+3.17*Math.sin(W*ke/9),.37,107.5+3.1*Math.cos(W*ke/9),1.24,.51,1.25,8886151,.22);for(let W=0;W<3;W++){let V=Dt(qn,0,0,0);at(V,0,0,0,1.06,.24,.48,r,.1),at(V,.18,.12,0,.43,.13,.41,W===2?kt:n),at(V,-.61,0,0,.36,.14,.63,n,.06);let it=at(qn,0,0,0,.18,.14,.18,kt);is.push(ot=>{let wt=(Be()-Math.max(0,...(qe.picnic.room?.seats||[]).map(le=>le.feed||0)))/1e3,Nt=ot*.8+W*2.1,Ht=wt<5?1.9-1.3*Math.sin(wt*Math.PI/5):1.9;V.position.set(R+Math.sin(Nt)*Ht,.48,107.5+Math.cos(Nt)*Ht),V.rotation.y=Nt,it.visible=wt<4,it.position.set(R+W*.42-.45,.64+Math.max(0,2-wt*3),107.4)})}t(w*5,.47,111,2.3,.62,1.57,re);for(let W=-1;W<=1;W++)p(w*5+W*.62,.92,111,.3,.37,[8558436,r,15238040][W+1])}let et=[];for(let w=0;w<100;w++)et.push(at(qn,0,0,0,.32,.14,.22,w%2?16746421:16769007));is.push(w=>{let R=Be()<pl;et.forEach((W,V)=>{if(W.visible=V<(R?ro==="Low"?40:100:14),!W.visible)return;let it=(V*.341+w*.24)%1;W.position.set(-12+(V*7.24+it*(R?16:5))%24,9*(1-it),104+V%10),W.rotation.z=7*it+V}),l.color.setHex(Kh?16757051:16768926)});for(let[w,R]of[[-35,86],[-35,106],[-35,126],[0,85],[35,104]]){for(let W=-4;W<=4;W++)if(Math.abs(W)>2){let V=w+W*2.09;t(V,4.42,R+3.9,.84,1.59,.85,n,.28),t(V,4.42,R+4.36,.19,1.1,.07,r);for(let it of[-1,1])t(V,4.42+it*.77,R+3.9,.72,.15,.74,At)}for(let W=-9;W<=9;W++)t(w+W,6.26,R+3.25,.16,.23,.6,5398907)}t(-35,8.72,106,7.2,1.85,3.4,r,.65),t(-35,9.93,106,8.7,.92,3.9,15558216,.38);for(let w=-3;w<=3;w++)t(-35+w,10.43,106,.25,.08,3.89,16759946).rotation.y=.21;t(-35,9.45,106,1.51,2.3,4.03,1980722);for(let w=-1;w<=1;w++)p(-35+3*w,8.94,126,1.52,1.7,k[w+2],12,1.65),p(-35+3*w,10.13,126,1.64,1,r,12,.92),p(-35+3*w,9.69,126,1.72,.2,i);for(let w of[-1,1]){t(35+w*6,3.5,123,.16,7,.16,s),t(35+w*6,6,123,3.32,2.2,.12,r),p(35+w*6,6,123.12,.77,.18,n).rotation.x=Math.PI/2;for(let R=0;R<5;R++)t(35+w*10,2.15,125+R*2,1.1,.3,1.35,R%2?n:r);for(let R=0;R<3;R++){let W=35+w*(4+R*1.1);t(W,1.26,83,.81,2.5+Math.sin(R*5),.88,En)}for(let R of[93,113,133])for(let W of[13,22,48]){t(W*w,.44,R,2,.8,1.61,5604949,.3);for(let V=-1;V<=1;V++)t(W*w+V*.61,1,R+.3*Math.sin(V),.58,.52,.61,V?16759980:r,.18)}}for(let w=0;w<4;w++){let R=new ze(Xo.jpRipple??=new sr(1,.046,4,24),Sn[r]);qn.add(R),R.rotation.x=Math.PI/2,R.position.set(30+w*3,.61,87+w%2*4),is.push(W=>R.scale.setScalar(.45+1.28*((W*.46+w*.34)%1)))}for(let w of[30,40]){let R=Dt(qn,w,8,110);for(let W=0;W<18;W++){let V=W*ke/18;at(R,Math.sin(V)*3,Math.cos(V)*3,0,.2,.62,.22,[kt,r,16736377][W%3]).rotation.z=-V}is.push(W=>{let V=qe.taiko.room?.seats.find(it=>it.beats>=8)?.until;R.visible=!!V&&Be()<V,R.visible&&(R.scale.setScalar(Ke?1:.14+(W+w*.015)%1),R.rotation.z=W*.3)})}lo(e)}lo(Zn);function gr(){for(let e of co)window.positionRide?.(e)||An(e.node,e.x,e.y,e.z)}function Tn(e){if(window.changeZone?.(e),e===12)return Ze<.95?je(0,-64,33,!0):je(0,-62,Math.max(104,Ze*51),!0);if(e>=6)return je(...{6:[-136,-32,68],7:[-307,7,78],8:[-222,-29,98],9:[-242,7,78],10:[-308,-28,68],11:[-190,5,65]}[e]);if(e===5)return je(-136,-3.8,Math.max(83,Ze*33),!document.body.classList.contains("mobileWorld"));if(e===4)return je(135,-30,68);je(e===3?136:e===2?0:e*68,e===2?-30:-1,e===2?86:68)}function Md(){for(let e of Hi)e(window.parkTime?.()??gi);for(let e of _n)if(e.ride?.g){let t=e.ride.g.getWorldPosition(new Q);e.x=t.x,e.z=t.z,e.height=t.y+e.ride.h}window.drawLanding?.()}gr();var vn=[],zi=(e,t)=>e+","+t,Bi=new Map,Ns=e=>e[Math.floor(Math.random()*e.length)],Un=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);for(let e=-168;e<=168;e+=1.5)for(let t=-25.5;t<=(Math.abs(e)<=55.5?141:72);t+=1.5){let i=Math.abs(e-13.5)<=1.5&&t>=33&&t<=60||t>=58.5&&t<76.5&&Math.abs(e-13.5)<=1.5||t>=76.5&&Math.abs(e)<=55.5;if(e<-101&&t>42||Math.abs(e+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let s=Math.abs(e-135)<=1.5&&t>=33&&t<=57;if(e>101&&Math.abs(t)<3.5&&Math.abs(e-136)>2&&e>107||e>=-101&&t>fs(e)-1&&!i&&!s&&!(e>=106&&t>=Math.max(55.5,Os(e)+7.5))||t<76.5&&[...na,-102].some(a=>Math.abs(e-a)<3.7)&&Math.abs(t)>1.5&&Math.abs(t-31.5)>1.5&&Math.abs(t+25.5)>1.5||ud.some(([a,o,l,c])=>Math.abs(e-a)<l+.87&&Math.abs(t-o)<c+.87))continue;let r={x:e,z:t};vn.push(r),Bi.set(zi(e,t),r)}for(let e=-340.5;e<-168;e+=1.5)for(let t of[22.5,24,25.5,27]){if(Math.abs(e+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let n={x:e,z:t};vn.push(n),Bi.set(zi(e,t),n)}for(let[e,t]of[[-328.5,19.5],[-306,19.5],[-285,19.5],[-241.5,19.5],[-202.5,19.5],[-190.5,19.5],[-177,19.5],[-307.5,31.5],[-222,31.5]])for(let n=-1;n<=1;n++)for(let i=t;i<22.5||i>27;i+=i<22.5?1.5:-1.5){let s={x:e+n*1.5,z:i};vn.push(s),Bi.set(zi(s.x,i),s)}for(let e=-25.5;e<22.5;e+=1.5){let t={x:-210,z:e};vn.push(t),Bi.set(zi(t.x,t.z),t)}for(let e=-208.5;e<=-174;e+=1.5){let t={x:e,z:-3};vn.push(t),Bi.set(zi(t.x,t.z),t)}for(let e of vn)e.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([t,n])=>Bi.get(zi(e.x+t,e.z+n))).filter(Boolean);function Mx(e){return e.x===13.5&&e.z>=33&&e.z<105||(e.z===126||e.z===94.5||Math.abs(Math.abs(e.x)-35)<1&&e.z>94)&&Math.abs(e.x)<56}function ff(e,t){if(!t||e===t)return[];let n=new Map([[e,null]]),i=new Map([[e,0]]),s=[{c:e,f:0}],r=new Set,a=t.x>e.x;for(;s.length;){let l=0;for(let f=1;f<s.length;f++)s[f].f<s[l].f&&(l=f);let c=s[l].c;if(s[l]=s.at(-1),s.pop(),c===t)break;if(!r.has(c)){r.add(c);for(let f of c.links){if(r.has(f)||f.owner||f.station?.owner&&f!==t)continue;let h=Math.abs(f.x)>32,u=Math.abs(f.z)<=1.5,p=f.z>28&&(Math.abs(f.z-fs(f.x)+1.6)<1.4||[51,62,84,93].some(g=>Math.abs(f.x-g)<1.1&&f.z>=0)),m=Mx(f)||Math.abs(f.x+135.75)<1&&f.z>0||Math.abs(f.z-31.5)<=1.5||Math.abs(f.z+25.5)<=1.5||f.x<-145&&Math.abs(f.z-25.5)<=1.5||u||p||h&&Math.abs(Math.abs(f.x)-68)<2,y=i.get(c)+(m?1:h?1.7:1.24);u&&f.x!==c.x&&f.z!==(a?1.5:-1.5)&&(y+=.22),n.get(c)&&n.get(c).x!==f.x&&n.get(c).z!==f.z&&(y+=.41),f.station&&f!==t&&(y+=2),!(y>=(i.get(f)??1/0))&&(i.set(f,y),n.set(f,c),s.push({c:f,f:y+(Math.abs(f.x-t.x)+Math.abs(f.z-t.z))/1.5}))}}}let o=[];if(n.has(t))for(let l=t;l!==e;l=n.get(l))o.unshift(l);return o}var bx=af.map(([e,t,n])=>({title:e,cells:vn.filter(i=>Un(i,{x:t,z:n})<6)})),_n=[];function no(e,t,n,i,s,r=.65,a=0){let o=vn.filter(c=>!c.station).sort((c,f)=>Un(c,{x:i,z:s})-Un(f,{x:i,z:s}))[0];if(!o||Un(o,{x:i,z:s})>2)return;let l={x:e,z:t,kind:n,gate:o,height:r,angle:a};o.station=l,_n.push(l)}for(let e of md)no(e.x,e.z+1,"sleep",e.x+3,e.z,1.54);for(let[e,t]of[[15,22.5],[21,22.5],[18,25.5],[24,25.5]])no(e,t,e===21||e===24?"sing":"dance",e,t,.13);for(let[e,t,n]of lf){if(e==="sofa")for(let i of[-2,0,2])no(t+i,n+.54,"sit",t+i,n+1.8,.74);if(e==="table")for(let i of[-2,0,2])for(let s of[-1,1])no(t+i,n+s*1.9,"sit",t+i,n+s*3.65,.61,s>0?Math.PI:0);if(e==="desk")for(let i of[-1,1]){let s=t+i;zt(s,.36,n+1.55,.96,.7,.92,fr,.12),no(s,n+1.55,"sit",s,n+2.7,.53,Math.PI)}}for(let e of[-7.5,-4.5,-1.5,1.5,4.5,7.5])zt(e,.4,26.8,1,.8,.9,fr),no(e,26.8,"sit",e,27,.57,Math.PI);for(let e of ea){let t=vn.filter(i=>!i.station&&ul(i.x)===ul(e.x)).sort((i,s)=>Un(i,e)-Un(s,e))[0],n={kind:e.kind,ride:e,gate:t,x:e.bench?.[0]??e.x,z:e.bench?.[1]??e.z,height:1,angle:0};_n.push(n),t.station=n}Md();function uf(e,t){e.seat=t,t.owner=e}function as(e){e.boarded=!1,e.seat&&(e.seat.owner=null,e.seat=null)}function Ml(e){e.manual&&!pn&&ls(e.name+" \xB7 Arrived"),e.action=e.seat?.kind||(e.cell.x>11&&e.cell.x<27&&e.cell.z>=21&&e.cell.z<28?Ns(["dance","sing"]):"idle"),e.wait=e.manual?300:(e.action==="sit"?90:30)+Math.random()*65,e.manual=null,e.angle=e.seat?.angle??Math.random()-.5,e.goal=null}var Sx=()=>Je.filter(e=>e.next||e.path.length).length;function wx(e){if(Sx()>=7){e.wait=2+Math.random()*6;return}let t=_n.filter(o=>!o.ride?.g&&!o.owner&&!o.gate.owner),n=t.filter(o=>o.kind!=="sit"),i=Ns(Math.random()<.6&&n.length?n:t),s=Math.random()<.53,r=Ns([0,1,2,3,5,4,6]),a=s?Ns(vn.filter(o=>bd(o,r))):i?i.gate:Ns(Ns(bx).cells);if(a){if(e.path=ff(e.cell,a),!e.path.length){e.wait=2+Math.random()*7;return}i&&!s&&uf(e,i),e.goal=a}}function Yo(e,t){let n=e.root.position,i=e.phase+gi*(e.i%3*.34+2.9),s=e.seat,r=e.action,a=r==="pool",o=r==="sleep",l=r==="dance",c=r==="sing",f=r==="sit"||r!=="idle"&&!!s?.ride;(r==="tuk"||r==="dino")&&s?.ride?.g&&(e.angle=Math.PI/2+(r==="dino"?Vo:s.ride.g.parent).rotation.y);let h=e.body,u=s?.ride?1:Math.min(1,t*4),p=e.next?(h.userData.shoe===19?.19:.49)*Math.sin(e.phase):0;r==="idle"&&!e.leaving&&(n.y=pi(n.x,n.z)),s&&r!=="idle"&&!e.next&&!e.path.length&&n.lerp(new Q(s.x,s.height,s.z),u),h.rotation.x+=((a?1.24*Math.cos(gi*.54+e.i):o?-Math.PI/2:0)-h.rotation.x)*u,h.rotation.y+=Math.atan2(Math.sin(e.angle-h.rotation.y),Math.cos(e.angle-h.rotation.y))*u,h.rotation.z=l?.24*Math.sin(i):c?.08*Math.sin(i):0,e.poseY=h.position.y=l?.32*Math.abs(Math.sin(i)):o?.025*Math.sin(i):Math.abs(p)*.12;for(let y=0;y<2;y++){let g=y?1:-1;e.legs[y].rotation.x=a?.28*g*Math.sin(i*3):f?-1.46:l?.48*Math.sin(i)*g:p*g,e.arms[y].rotation.x=a?i*2+y*Math.PI:c&&y?-1.96:f?-.54+.14*Math.sin(i):l?-.72:-p*g,e.arms[y].rotation.z=l?g*(1.44+.97*Math.sin(i+g)):0}e.wave>performance.now()&&(e.arms[1].rotation.z=2.3+.42*Math.sin(performance.now()/90));let m=o?"Z\u1DBB \u1DBB":c?"\u266B":l?"\u266A":"";e.icon.textContent!==m&&(e.icon.textContent=m),m&&An(e.icon,n.x+1.15,n.y+(o?1:1.96)+.22*Math.sin(i),n.z)}function Tx(e,t){e.manual&&e.cell.witch&&(t*=2.3);let n=e.root.position;if(pn===e){e.seat?.ride&&Yo(e,t);return}if(e.wait-=t,e.leaving)e.seat?.ride&&n.set(e.cell.x,.09,e.cell.z),n.lerp(new Q(e.cell.x,.09,e.cell.z),Math.min(1,t*4)),Un(n,e.cell)<.05&&(e.leaving=!1,as(e),e.wait=e.manual?0:4+Math.random()*14);else if(e.wait<=0)if(e.action!=="idle")e.action="idle",e.leaving=!0;else{if(!e.next&&!e.path.length&&(e.manual?Pd(e):wx(e)),!e.next&&e.path.length){let i=e.path.shift();i.owner||i.station?.owner&&i.station.owner!==e?(e.path=ff(e.cell,e.goal),e.path.length||(as(e),e.wait=e.manual?1:4+Math.random()*10)):(e.next=i,i.owner=e)}if(e.next){let i=e.next,s=Un(i,n),r=Math.min(1,t*(e.manual?6.5:e.speed)/Math.max(s,.001));e.angle=Math.atan2(i.x-n.x,i.z-n.z),n.x+=(i.x-n.x)*r,n.z+=(i.z-n.z)*r,e.phase+=t*e.speed*4,r===1&&(e.cell.owner=null,e.cell=i,e.next=null,e.path.length||(e.manual&&!e.goal?e.wait=0:Ml(e)))}}Yo(e,t)}var zs=window.hubData.profiles.length?window.hubData.profiles:Array.from({length:54},(e,t)=>({name:"",look:t})),lr=_n.filter((e,t)=>e.ride?e.kind==="bench"?t%3===0:!1:e.kind==="sit"?t%3===0:t%2===0);function bd(e,t){return e.witch||e.station||e.owner||na.some(n=>Math.abs(e.x-n)<5)||Math.abs(e.x-135)<3&&e.z>32&&e.z<58?!1:[Math.abs(e.x)<29&&e.z<26,e.x<-39&&e.x>-99&&e.z<27,e.x>39&&e.x<99&&e.z<27,e.x>105&&Math.abs(e.z)>4&&e.z<30,e.z>=31&&Math.abs(e.x)<91,e.x>106&&e.z>57,e.x<-107&&e.x>=-168&&e.z<26][t]}for(let e=lr.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[lr[e],lr[t]]=[lr[t],lr[e]]}for(let[e,t]of zs.entries())Sd(e,t);function Sd(e,t){let n=vn.filter(o=>bd(o,[0,3,2,4,1,5,2,6][e%8])),i=Ns(n);if(!i)return;for(let o=0;o<26;o++){let l=Ns(n);if(Je.every(c=>Math.hypot(c.cell.x-l.x,(c.cell.z-l.z)*.7)>3)){i=l;break}}let s=e>=8&&e<8+lr.length?lr[e-8]:null;s&&(i=s.gate),rx(t.name||"",e);let r=Je.at(-1);r.body.scale.setScalar(t.manager?1.78:1.5),r.root.position.set(i.x,.09,i.z),i.owner=r,Object.assign(r,{cell:i,home:i,wait:e<6?e*2:12+Math.random()*95,path:[],speed:.88+Math.random()*.88,angle:Math.random()-.5,phase:Math.random()*6,profile:t}),r.action="idle",r.icon=add(ue,"span","","activity"),s&&(uf(r,s),Ml(r),r.wait=s.kind==="sit"?40+Math.random()*135:22+Math.random()*70,Yo(r,1)),r.tag.tabIndex=-1;let a=r.hit=add(ue,"button","","hit"+(t.scale>1?" big":""));a.setAttribute("aria-label",t.name||"Office character"),a.onclick=r.tag.onclick=()=>Rx(r),a.onfocus=a.onpointerenter=()=>{t.name&&r.tag.classList.add("active")},a.onblur=a.onpointerleave=()=>r.tag.classList.remove("active")}var On=matchMedia("(prefers-reduced-motion: reduce)").matches,ho=!0,Gh=0;function Qe(e){window.clearCarry?.(),fx(e),window.rideLens?.(e),window.animateZone?.(e),e&&hs(e),window.japanTick?.(e),window.twTick?.(e),window.witchFrame?.(e),Md();for(let t of Je){t.liveGate?t.root.position.set(t.liveGate.x,.15,t.liveGate.z):t.sharedSeat?Yo(t,e):e&&!t.play&&!t.parked&&Tx(t,e),window.animatePlayer?.(t,e),window.dressTick&&window.dressTick(t),window.jpPose?.(t),window.twPose?.(t),window.witchPose?.(t,e);let{x:n,y:i,z:s}=t.root.position,[r,a]=mi(n,i,s),o=!t.root.visible||r<0||r>100||a<0||a>105;t.hit.hidden=t.tag.hidden=t.icon.hidden=o,!o&&(An(t.hit,n,i,s),An(t.tag,n,i+(t.action==="sleep"&&!t.play?1.85:(t.body.userData.rabbit?3.97:2.58)*t.body.scale.x+t.body.position.y),s))}pn?(Fs.visible=!0,Fs.position.copy(pn.root.position),Fs.position.y+=.12):Fs.visible=!1,window.paintCarry?.(),ue.route&&ue.route(),Td(),Qo.render(we,he),window.newYearFrame?.(e)}function wd(e){requestAnimationFrame(wd),!(!ho||On||document.hidden||e-Gh<(window.frameMS||50))&&(Qe(Math.min(.12,(e-Gh)/1e3)),Gh=e)}new IntersectionObserver(([e])=>ho=e.isIntersecting).observe(jt);Qo.setSize(innerWidth<700?1536:2048,innerWidth<700?768:1024,!1);var Ex=new Za(.63,18),Ax=new Bn({color:4666142,transparent:!0,opacity:.19,depthWrite:!1});for(let e of Je){let t=new ze(Ex,Ax);t.rotation.x=-Math.PI/2,t.position.y=.018,t.scale.setScalar(e.body.scale.x*.92),e.root.add(t)}var Fs=new ze(new $a(.89,1.19,36),new Bn({color:16764967,side:ei,depthTest:!1,transparent:!0,opacity:.95}));Fs.rotation.x=-Math.PI/2;Fs.renderOrder=100;we.add(Fs);ue.classList.add("labels");var ml=0;function Td(){if(!ue.classList.contains("labels")||performance.now()-ml<110)return;ml=performance.now();let e=ue.clientWidth,t=ue.clientHeight,n=[],i=Je.filter(s=>!s.tag.hidden).map(s=>({a:s,x:parseFloat(s.tag.style.left)*e/100,y:parseFloat(s.tag.style.top)*t/100,w:s.tag.offsetWidth,h:s.tag.offsetHeight}));for(let{a:s,x:r,y:a,w:o,h:l}of i.sort((c,f)=>c.y-f.y)){let c=Math.max(1,Math.min(e-o-1,r-o/2)),f=Math.max(1,a-l),h=1/0;for(let u of[0,-1,1,-2,2,-3,3,-4,4])for(let p of[0,-.52,.52,-1,1]){let m=Math.max(1,Math.min(e-o-1,r-o/2+p*o)),y=Math.max(1,Math.min(t-l-1,a-l+u*(l+2))),g=Math.abs(m+o/2-r)+Math.abs(y+l-a)*1.4;g>=h||(n.some(d=>m<d.r+1&&m+o>d.l-1&&y<d.b+1&&y+l>d.t-1)&&(g+=3e3),i.some(d=>d.x>m-e*.008&&d.x<m+o+e*.008&&d.y+e*.008>y&&d.y+e*.008<y+l)&&(g+=80),g<h&&(c=m,f=y,h=g))}n.push({l:c,t:f,r:c+o,b:f+l}),s.tag.style.transform="translate("+(c-r)+"px,"+(f-a)+"px)"}}Qe(0);requestAnimationFrame(wd);var bn=Qt("stage"),Hs=Qt("dept");if(!zs.some(e=>e.name))for(let e of["find","names","dept"])Qt(e).hidden=!0;var Ie=0,Xe=-1,ce=1,Ze=2,rn=null,si=!0,jo=0,Wh=(e,t)=>Math.max(-Math.max(0,t),Math.min(Math.max(0,t),e)),Ed={left:-342,right:170,top:26,bottom:-86.8};function df(){let{left:e,right:t,top:n,bottom:i}=Ed;return 68/Math.min(t-e,(n-i)*Ze)}function Cn(e=!0){ce=Math.max(df(),ce);let t=68/ce,n=t/Ze,{left:i,right:s,top:r,bottom:a}=Ed;Ie=Math.max(i+t/2,Math.min(s-t/2,Ie));let o=a-27*Math.min(1,Math.max(0,(Ie-52)/17));Xe=Math.max(o+n/2,Math.min(r-n/2,Xe)),window.loadZones?.(Ie,t),Object.assign(he,{left:Ie-t/2,right:Ie+t/2,top:Xe+n/2,bottom:Xe-n/2}),he.updateProjectionMatrix(),gr(),ml=-200,ue.style.setProperty("--unit",jt.clientWidth/t+"px"),ue.classList.toggle("far",t>108);let l=Math.abs(Ie)<59&&Xe<-44?12:Ie<-170?Xe<-15?Ie<-274?10:8:Ie<-274?7:Ie<-209?9:11:Ie<-102&&Xe<-21?6:Xe<-19?Ie>102?4:2:Ie>102?3:Ie<-102?5:ul(Ie);for(let c of document.querySelectorAll("[data-zone]"))c.setAttribute("aria-pressed",t<150&&+c.dataset.zone===l);e&&Qe(0)}function an(){window.unhookRide?.(),jo++,rn=null}function je(e,t,n,i=!1){an();let s=jo,r=performance.now(),a=Ie,o=Xe,l=ce,c=68/(i?n:document.body.classList.contains("mobileWorld")?Math.min(n,24):Math.min(n,Math.max(24,Ze*39)));function f(h){if(s!==jo)return;let u=Math.min(1,(h-r)/Math.min(1900,500+Math.hypot(e-a,t-o)*10)),p=On?1:u*u*(3-2*u);Ie=a+(e-a)*p,Xe=o+(t-o)*p,ce=l+(c-l)*p,Cn(),p<1&&requestAnimationFrame(f)}f(r)}function Ad(){an(),ce=df(),Cn()}function us(){let e=innerHeight-(bn.querySelector(".expRail")?.offsetHeight||0)-(document.body.classList.contains("mobileWorld")?55:0)-Qt("arcade").offsetHeight-[".districts",".tools",".caption"].reduce((r,a)=>r+bn.querySelector(a).offsetHeight,4),t=jt.clientWidth,n=document.fullscreenElement||bn.classList.contains("expanded")?e:t<760?Math.min(e,innerHeight*.58):Math.max(330,Math.min(t/2,innerHeight-295));jt.style.height=Math.max(170,n)+"px",n=jt.clientHeight;let i=Math.abs(Ie)>=69&&!rn&&Xe-34/(ce*Ze)<=-113.7;Ze=t/n,i&&(Xe=-113.8+34/(ce*Ze));let s=Math.min(window.detailRatio||1.55,1900/t,1100/n);Qo.setSize(Math.round(t*s),Math.round(n*s),!1),ue.style.width||(ue.style.width=ue.style.height="100%",ce=Math.max(1,68/(35*Ze))),typeof window.reframeJapan=="function"&&window.reframeJapan(),Cn()}new ResizeObserver(us).observe(jt);new ResizeObserver(us).observe(Qt("arcade"));window.addEventListener("resize",us);us();function bl(e,t=jt.clientWidth/2,n=jt.clientHeight/2){an();let i=ce;ce=Math.min(5,Math.max(df(),e));let s=68/i-68/ce;Ie+=s*(t/jt.clientWidth-.5),Xe-=s*(n/jt.clientHeight-.5)/Ze,Cn()}jt.addEventListener("wheel",e=>{e.preventDefault();let t=jt.getBoundingClientRect();bl(ce*Math.exp(-e.deltaY*.0016),e.clientX-t.left,e.clientY-t.top)},{passive:!1});Qt("fit").onclick=Ad;Qt("plus").onclick=()=>bl(ce*1.35);Qt("minus").onclick=()=>bl(ce/1.35);Qt("names").onclick=()=>Qt("names").setAttribute("aria-pressed",ue.classList.toggle("labels"));Qt("names").addEventListener("click",()=>{ml=-200;for(let e of Je)e.tag.style.transform="";Td()});function Cd(){Qt("pause").textContent=On?"Play":"Pause"}Cd();Qt("pause").onclick=()=>{On=!On,Cd()};Qt("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():bn.requestFullscreen?await bn.requestFullscreen():(bn.classList.toggle("expanded"),Qt("full").textContent=bn.classList.contains("expanded")?"Exit":"Fullscreen"),us()};document.onfullscreenchange=()=>{us(),Qt("full").textContent=document.fullscreenElement?"Exit":"Fullscreen"};var rs=new Map,Fi=!1;jt.onpointerdown=e=>{if(e.target.closest(".twExplore,.jpRow,.jpTitle,.boutique,.rideStrip")){Fi=!1;return}if(e.target.closest("#findMeNow,#quitRide")){Fi=!1;return}Fi=rs.size>0,Fi&&(Yn=null),rs.set(e.pointerId,e),e.target.setPointerCapture(e.pointerId)};jt.onpointermove=e=>{let t=rs.get(e.pointerId);if(!t)return;let n=e.clientX-t.clientX,i=e.clientY-t.clientY;if(!Fi&&Math.hypot(n,i)<4)return;if(Fi=!0,Yn&&rs.size===1){an();let r=ue.getBoundingClientRect();cr.hidden=!1,cr.style.left=e.clientX-r.left+"px",cr.style.top=e.clientY-r.top+"px",cr.textContent=Yn.name;return}let s=[...rs.values()].find(r=>r!==t);if(s){let r=o=>Math.hypot(o.clientX-s.clientX,o.clientY-s.clientY),a=jt.getBoundingClientRect();bl(ce*r(e)/Math.max(1,r(t)),(e.clientX+s.clientX)/2-a.left,(e.clientY+s.clientY)/2-a.top)}else an(),Ie-=n*68/ce/jt.clientWidth,Xe+=i*68/ce/jt.clientWidth,Cn();rs.set(e.pointerId,e)};jt.onpointerup=jt.onpointercancel=e=>rs.delete(e.pointerId);jt.addEventListener("click",e=>{Fi&&e.detail&&e.stopPropagation()},!0);function Rd(e){let t=e.root.position;Ld(e),je(t.x,-.6*t.z,43),e.hit.focus({preventScroll:!0}),e===ne()&&(e.wave=performance.now()+3200)}function gl(e){window.club.profile(e)}function Id(){openPanel(),add(content,"h2","Find a colleague");let e=add(content,"input");e.placeholder="Search by name";let t=add(content,"div");t.id="results",e.oninput=()=>{t.replaceChildren();for(let n of Je.filter(i=>i.name&&(!Hs.value||i.profile.department===Hs.value)&&i.name.toLowerCase().includes(e.value.toLowerCase()))){let i=add(t,"button",n.name);i.onclick=()=>{dialog.close(),Rd(n)}}t.children.length||add(t,"p","No matching published profiles.")},e.oninput(),e.focus()}Hs.append(new Option("All departments",""));for(let e of hubData.departments)Hs.append(new Option(e,e));Hs.onchange=()=>Hs.value?Id():Ad();Qt("find").onclick=Id;var ur=bn.querySelector(".caption span"),ia="Double-tap to walk \xB7 Drag to teleport \xB7 Drop on a ride to play",Qh;function ls(e){clearTimeout(Qh),ur.textContent=e,Qh=setTimeout(()=>ur.textContent=pn?pn.name+" \xB7 Select a destination":ia,7500)}ur.textContent=ia;function Pd(e){let t=e.manual,n=t.ride,i=_n.filter(s=>!s.owner&&(!s.gate.owner||s.gate===e.cell)&&(n?s.kind===n:s.ride?!1:Un(t,s)<(s.kind==="sleep"&&t.z>21&&t.z<28?14:3.4))).sort((s,r)=>Un(t,s)-Un(t,r));for(let s of[...i.map(r=>r.gate),...vn.filter(r=>!r.owner&&!r.station?.owner).sort((r,a)=>Un(t,r)-Un(t,a)).slice(0,24)]){let r=On?[s]:ff(e.cell,s);if(!(!r.length&&s!==e.cell)){t.z>21&&t.z<28&&t.x<-10&&t.x>-30&&!i.includes(s.station)&&ls("Beds are busy. Resting nearby."),n&&!i.includes(s.station)&&ls("No free seat \xB7 heading to the nearest path"),i.includes(s.station)&&uf(e,s.station),e.path=r,e.goal=s,r.length||Ml(e);return}}e.manual=null,e.wait=5,ls("No clear route. Choose another spot.")}function sa(e,t){if(!e||e!==ne())return;let n=ue.getBoundingClientRect(),i=(t.clientX-n.left)/n.width,s=(t.clientY-n.top)/n.height;if(!t.ride&&!t.dest&&(i<0||i>1||s<0||s>1))return;let r=mi(0,0,0)[1],a=mi(0,0,1)[1];if(t.dest){Ti(),ve("jump","",t.dest);return}let o={x:he.left+i*(he.right-he.left),z:(s*100-r)/(a-r)};if(t.walk){On&&Qt("pause").click(),Ti(),ve("move","",o);return}e.manual=o;let{x:l,z:c}=e.manual;if(!t.ride&&window.dropPlay?.(e,l,c,t)){e.manual=null;return}Math.abs(l+84)<12&&Math.abs(c+6)<5?e.manual.ride="ship":Math.abs(l+52)<12&&Math.abs(c+8)<7?e.manual.ride="coaster":Math.abs(l+83)<9.5&&Math.abs(c-16)<7?e.manual.ride="pool":Math.abs(l+53)<10.5&&Math.abs(c-15)<7.5&&(e.manual.ride="cars"),l>107&&Math.abs(c)<3&&(e.manual.ride="tuk"),Math.abs(l-13.5)>3&&Math.abs(l-135)>3&&c>fs(l)&&c<Os(l)+6&&(e.manual.ride="boat");let f=_n.filter(m=>m.ride?.g).map(m=>{let[y,g]=mi(m.x,m.height+.6,m.z);return{s:m,d:Math.hypot(y/100-i,(g/100-s)/Ze)*68/ce}}).sort((m,y)=>m.d-y.d)[0];f&&f.d<(["boat","tuk"].includes(f.s.kind)?3.5:2.2)&&(e.manual.ride=f.s.kind,e.manual.preferred=f.s),t.ride&&(e.manual.ride=t.ride),e.manual.ride==="boat"&&!e.manual.preferred&&(e.manual.preferred=_n.filter(m=>m.kind==="boat").sort((m,y)=>Math.abs(m.x-l)-Math.abs(y.x-l))[0]);let h=e.manual.ride,u=e.manual.preferred;if(e.manual=null,Ti(),h)return Jn(h,u?_n.filter(m=>m.kind===h&&m.ride?.g).indexOf(u):void 0);an();let p=e.pendingDrop={x:l,z:c};ve("jump","",p).finally(()=>{e.pendingDrop===p&&(e.pendingDrop=null)})}function Cx(e,t){e.parked=!1,e.manual=t;let n=e.manual.ride;e.wait=0,e.path=[],e.goal=null,e.action==="idle"&&!e.leaving&&as(e),e===ne()&&(pn=null,an(),fo=e,si&&(rn=e)),On&&(e.next&&(e.next.owner=null,e.next=null),as(e),e.action="idle",e.leaving=!1,Pd(e),e.goal&&(e.cell.owner=null,e.cell=e.goal,e.cell.owner=e,e.path=[],e.root.position.set(e.cell.x,.09,e.cell.z),Ml(e)),Yo(e,1),rn&&hs(1),Qe(0)),ur.textContent===ia&&ls(e.name+" \xB7 "+(n?cs[n]:"Destination selected")+(On?"":" \xB7 On the way")),Qe(0)}document.addEventListener("keydown",e=>{e.key==="Escape"&&(pn=null,jt.classList.remove("choosing"),ur.textContent=ia)});var cr=add(ue,"span","","destination"),sd=0,ll=null;function Ti(){pn=null,Fs.visible=!1,jt.classList.remove("choosing"),ur.textContent=ia,Qe(0)}function Rx(e){if(dialog.open)return;if(e!==ne()){Ti(),gl(e);return}let t=performance.now();if(ll===e&&t-sd<570){ll=null,Ti(),gl(e);return}ll=e,sd=t,Ld(e),window.focusPlayerGame?.(e)}function Ld(e){e===ne()&&(an(),clearTimeout(Qh),pn=e,jt.classList.add("choosing"),ur.textContent=e.name+" \xB7 Select a destination or press Esc",Qe(0))}jt.addEventListener("pointerdown",e=>{Yn=rs.size===1?Je.find(t=>t===ne()&&(t.hit===e.target||t.tag===e.target)):null,rs.size>1&&(cr.hidden=!0)});jt.addEventListener("pointerup",e=>{if(cr.hidden=!0,Yn&&Fi){if(yd(e)){Yn=null,Jn("dino");return}let t=Ix(e);if(t!=null){Yn=null,Jn("boat",t);return}let n=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-play]");if(n){window.joinPlay(Yn,n.dataset.play),Yn=null;return}let i=document.elementFromPoint(e.clientX,e.clientY)?.closest(".ride"),s=i&&Object.keys(cs).find(r=>i.textContent.startsWith(cs[r]));s?Dd(Yn,s):sa(Yn,e)}Yn=null});jt.addEventListener("click",e=>{if(!e.target.closest("button")&&!Fi){if(window.pickSushi?.(e))return;yd(e)?Jn("dino"):ey(e)}});jt.addEventListener("pointercancel",()=>{Yn=null,cr.hidden=!0,pf()});var tf=_n.filter(e=>e.kind==="boat"),Zo=tf.filter((e,t)=>t%2===0).map((e,t)=>{let n=add(ue,"span","Board \u2193","boardHere");return n.hidden=!0,n});function pf(){for(let e of Zo)e.hidden=!0}function Ix(e){let t=1/0,n;for(let i=0;i<Zo.length;i++){let s=Zo[i];if(s.hidden)continue;let r=s.getBoundingClientRect(),a=Math.hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2);a<t&&a<Math.max(43,jt.clientWidth*3.8*ce/68)&&(t=a,n=i*2)}return n}window.drawLanding=()=>{if(!Yn||!Fi){pf();return}for(let e=0;e<Zo.length;e++){let t=tf[2*e],n=tf[2*e+1],i=Zo[e];i.hidden=!1,An(i,(t.x+n.x)/2,t.height+.5,(t.z+n.z)/2)}};jt.addEventListener("pointermove",()=>window.drawLanding());jt.addEventListener("pointerup",pf);document.querySelectorAll("[data-zone]").forEach(e=>e.onclick=()=>Tn(+e.dataset.zone));document.addEventListener("keydown",e=>{e.key==="Escape"&&Ti()});jt.addEventListener("dblclick",e=>{let t=Je.find(n=>n.hit===e.target||n.tag===e.target);t&&!dialog.open&&(Ti(),gl(t))});var cs={dino:"Dino Express",tuk:"Tuk-tuk",ship:"Pirate Ship",coaster:"Roller coaster",pool:"Swimming Pool",cars:"Bumper Cars",boat:"River boat"};function Dd(e,t){e===ne()&&Sl(t)}function Sl(e){Jn(e)}for(let e of co){let t=e.node.textContent==="Chao Phraya"?"boat":Object.keys(cs).find(i=>cs[i]===e.node.textContent);if(!t)continue;let n=e.node;e.node=add(ue,"button",cs[t]+" \u2197","gate ride"),n.remove(),e.node.dataset.ride=t,e.node.onclick=()=>Sl(t),t==="boat"&&(e.x=0,e.z=fs(0))}gr();var fo=null,mf=[["Little Japan",0,118.5],["Little Taiwan",91.5,103.5],["The Witching World",-97.5,118.5]];function Nd([e,t,n]){let i=ne();if(!i)return je(t,1-n*.6,46);i.liveRoom&&!confirm("Leave your current activity and go to "+e+"?")||sa(i,{dest:{x:t,z:n}})}var wl=[...mf,["Office",0,0],["Shopping District",-136,0],["Coffee Corner",-22,-15],["Swimming Pool","pool"],["Pirate Ship","ship"],["Roller Coaster","coaster"],["Bumper Cars","cars"],["Zoo",59,0],["Chinatown",136,8],["Night Market",135,66],["Tuk-tuk","tuk"],["Riverside",0,35],["River Boat","boat"],["Music Room",18,25.5],["Nap Room",-19.5,24],["Garden Walk",-190.5,-3],["Riverwalk Bridge",-102,31.5],["Shopping Arcade",-135,25.5],["Playground Bridge",-169.5,25.5],["Games Boulevard",-241.5,25.5],["Dino Express","dino"],["Japan Bridge",13.5,45],["Food Street",-35,97],["Festival",35,118.5]];for(let[e,[t]]of wl.entries())Qt("go").add(new Option(t,e));Qt("go").onchange=e=>{let t=wl[+e.target.value];if(!t)return;let[,n,i]=t;if(e.target.selectedIndex=0,mf.includes(t))return Nd(t);if(pn=ne(),!pn)return ls("Use your personal link to move");typeof n=="string"?Dd(pn,n):sa(pn,{dest:{x:n,z:i}})};Qt("follow").onclick=e=>{si=!si,rn=si?pn||fo:null,e.target.textContent=si?"Follow \u2713":"Follow",e.target.setAttribute("aria-pressed",si),rn&&(jo++,hs(1),Qe(0))};function hs(e){if(!rn)return;let t=rn.root.position,n=Math.min(1,e*6);Ie+=(t.x-Ie)*n,Xe+=(-.6*t.z+.8*t.y-Xe)*n,ce+=(Math.max(ce,1)-ce)*n,Cn(!1)}var to=document.createElementNS("http://www.w3.org/2000/svg","svg");to.innerHTML='<polyline stroke="#ffc635" stroke-width="4" stroke-dasharray="6 6" fill="none"/><circle r="8" stroke="#ffda55" stroke-width="4" fill="#812b3d"/>';ue.append(to);ue.route=()=>{let e=fo;if(to.style.display=e?.manual?"block":"none",!e?.manual)return;let t=[e.root.position,e.next,...e.path,e.goal||e.manual].filter(Boolean).map(n=>{let[i,s]=mi(n.x,n.y||pi(n.x,n.z)+.1,n.z);return[i*ue.clientWidth/100,s*ue.clientHeight/100]});to.firstChild.setAttribute("points",t.join(" ")),to.lastChild.setAttribute("cx",t.at(-1)[0]),to.lastChild.setAttribute("cy",t.at(-1)[1])};function Px(e,t,n,i,s){let r=n<7?[20,8,13,12,15,7,11][n]:n,a={7:.46,8:.32,9:.36,10:.37,11:.42,12:.22,13:.17,14:.3,19:.23,20:.085}[r]??.14;e.userData.lift=a,e.userData.shoe=r;let o=[16135268,16749603,16770650,5561233,3455742,10447094];for(let l of[-1,1]){let m=function(g,d,x,_,v,k,P,F=.03){return at(f,g,d,x,_,v,k,P,F)},y=function(g,d){let x=g.material.clone();return x.emissive.setHex(d),x.emissiveIntensity=.9,g.material=x,s.push(_=>x.emissiveIntensity=.8+.4*Math.cos(4*_)),g},c=e.children[l===1?2:0];c.children[1].visible=!1;let f=t(c);f.position.x=l*.055;let h=-.6-a,u=r===8?.382:r===11?.5:r===15?.53:.44,p=r===15?.95:r===20?.73:.84;if(r<=10){let g=r===7?.235:.068,d=r===7?.24:.075;if(m(0,-.46,-.11,u,.26,.32,i,.09),m(0,h+(-.48-h)/2,-.17,g,-.48-h,.103,r===9?kt:At),m(0,h+.03,-.17,g+.038,.06,.14,kt),m(0,h+d/2,.34,u+.032,d,.43,r===7?At:i),m(0,h+d+.075,.32,u,.17,.44,i,.08),m(0,(h+d-.48)/2,.075,u,.125,.51,i).rotation.x=.56,m(0,-.29,-.015,.375,.075,.43,i),r>=9)for(let x=-1;x<=1;x++)y(m(x*.12,h+.28,.41,.107,.129,.13,r===9?kt:12450815,0),r===9?16762186:10349823).rotation.z=.78}else{let g=r===11?.35:r===14?.23:r===19?.09:.105,d=h+g;if(m(0,h+g/2,.13,u,g,p,r===17?o[4]:r===18?xt:At,.05),m(0,d+(-.34-d)/2,.11,u,-.34-d,p-.03,i,.09),[11,12,14,19].includes(r)){let x=r===12?.94:r===19?.43:.71;m(0,-.46+x/2,0,.382,x,.446,i),m(0,-.46+x,0,.402,.1,.48,r===12?At:kt)}if(r===14||r===13)for(let x=0;x<2;x++)y(m(0,d+x*.15,.13,u+.024,.055,p+.02,x?16730621:4653055),x?16720623:64255);if(r===17)for(let x=0;x<6;x++)m(0,d+.045+x*.053,.13,u+.02,.055,p+.02,o[x]);if(r===15||r===16||r>20){m(0,-.32,.405,u,.355,.39,i,.13);for(let x of[-1,1])m(.103*x,-.31,.607,.065,.086,.05,At),r!==15&&m(x*.17,-.146,.39,.145,r===21?.42:.16,.14,r===21?i:At,.065);if(m(0,-.425,.65,r===15?.38:.13,.096,.16,r===15?16740892:At),r===22)for(let x=-1;x<=1;x++)m(.12*x,-.134,.39,.045,.042,.19,At)}if(r===18)for(let x=0;x<5;x++)m(Math.sin(x*2)*.148,-.39,.11+x*.18-.31,.37,.36,.36,16121855,.17);if(r===19){f.children.forEach(x=>x.position.y+=.14);for(let x of[-1,1])for(let _ of[-1,1])m(x*.18,h+.108,.12+_*.245,.13,.216,.216,kt,.06)}if([13,19,20].includes(r))for(let x=0;x<3;x++)m(0,-.332,.035+x*.096,.29,.035,.032,r===20?11503702:xt);r===20&&m(0,-.495,.45,.405,.19,.09,2955028,.05)}}}window.cast=Je;var Bt=window.club;function Lx(e){e.userData.lift=0,e.userData.shoe=-1;for(let n of[0,2])e.children[n].children[1].visible=!e.children[n].getObjectByName("moonBoot");let t=[];e.traverse(n=>{n.name==="garment"&&t.push(n)});for(let n of t)n.removeFromParent()}function Ud(e,t,n){if(Lx(e),e.getObjectByName("moonSkirt")){let u=Object.values(t).filter(Boolean).map(p=>Number((p.base||p.id).slice(1).split("-")[0]));e.getObjectByName("moonBow").visible=!u.includes(0)&&!u.includes(7),e.getObjectByName("moonSkirt").visible=!u.includes(1)&&!u.includes(7),e.getObjectByName("moonPony").visible=!u.includes(6);for(let p of[0,2]){let m=e.children[p];m.getObjectByName("moonBoot").visible=!u.includes(2);for(let y of["moonShaft","moonTrim"])m.getObjectByName(y).visible=!u.includes(2)&&!u.includes(1)&&!u.includes(7);e.children[p+1].getObjectByName("moonCuff").visible=e.getObjectByName("moonBow").visible}}let i=u=>{let p=Dt(u,0,0,0);return p.name="garment",p},s=i(e),r=(...u)=>at(s,...u),a=[],o=e.children.slice(0,4),l=u=>{for(let p of[-1,1]){let m=Dt(s,p*.32,1.1,-.39);for(let y=0;y<6;y++)at(m,p*(.27+y*.14),.04+y*.115,0,.2,1.14-y*.075,.14,y%2?u:16771766).rotation.z=-p*.48;a.push(y=>m.rotation.y=p*(.24+Math.sin(y*4)*.45))}};function c(u){r(0,2.16,0,1.13,.24,.93,u);for(let p=-2;p<=2;p++)r(p*.22,2.34,.38,.14,p%2?.25:.46,.13,u);r(0,2.26,.5,.18,.18,.12,8645119).rotation.z=.78}function f(u,p){for(let m=0;m<4;m++)r(0,.68-p*m/4,0,.82+m*.12,p/4+.04,.64+.09*m,m===3?kt:u)}function h(u){r(0,.69,-.53,1.2,1.5,.12,u).rotation.x=.19,r(0,1.26,-.35,1.21,.24,.44,kt)}for(let u of Object.values(t)){if(!u)continue;let[p,m]=(u.base||u.id).slice(1).split("-").map(Number),y=parseInt(u.color.slice(1),16),g=2367530;if(p===0||p===7){r(0,.91,0,.75,.7,.53,y);for(let d of[-1,1])at(i(o[d<0?1:3]),0,-.14,0,.25,m===5?.25:.5,.36,y);if([0,1,4,7].includes(m)||p===7){for(let d of[-1,1])r(d*.12,1.08,.3,.13,.36,.05,m===1?At:xt).rotation.z=.47*d;r(0,.94,.345,.075,.33,.06,Oe),r(0,1.13,.36,.12,.11,.06,kt).rotation.z=.785;for(let d=0;d<3;d++)r(.12,.68+d*.11,.29,.043,.043,.04,kt)}if(p===0){if(m===1&&r(0,.47,-.32,.8,.71,.12,y),[3,9,10,11].includes(m)&&f(y,m===11?.36:.65),m===4&&r(-.21,1.05,.31,.19,.07,.05,kt),(m===2||m===5)&&r(.17,.94,.3,.2,.18,.05,xt),m===6||m===8)for(let d=-2;d<=2;d++)r(.13*d,.9,.3,.064,.62,.05,xt).rotation.z=m===8?.35:0;m>=9&&r(0,.8,.33,.83,.15,.09,15974253)}else{if([0,1,7,10].includes(m)&&h(m===7?Oe:y),m<2&&c(kt),[1,3,9,10].includes(m)&&f(y,.62),m===2&&(r(0,2.11,0,1.47,.23,1,At),r(0,2.29,0,.84,.33,.72,At),r(.19,1.58,.45,.28,.25,.1,At)),m===3)for(let d=0;d<6;d++)r(0,2.14+.13*d,0,1.27-d*.2,.15,1.18-d*.19,y);if(m===4){r(0,2,0,1.15,.5,1.1,En);for(let d=0;d<5;d++)r(0,.7+d*.32,-.49,.26,.32,.46,kt).rotation.x=.6;r(0,1.78,.55,1,.23,.33,En)}if([5,8].includes(m)&&(r(0,1.7,0,1.17,1.08,1,xt),r(0,1.68,.52,1.04,.63,.15,m===5?3438746:At),r(0,1.77,.61,.79,.08,.02,9169151)),m===6&&(l(xt),r(0,2.48,0,.86,.08,.65,kt)),m===9&&r(0,1.59,.47,1,.2,.1,kt),m===11){for(let d=0;d<6;d++)r(.026*d*d,2+d*.14,0,1-d*.15,.2,.85-d*.1,kt);r(0,.53,0,1,.84,.78,kt)}}}else if(p===2)Px(e,i,m,y,a);else if(p===1)if(p===1&&(m===4||m===6))f(y,m===4?.56:.29);else for(let d of[0,2]){let x=i(o[d]),_=p===1&&m>=3?.41:.337;p===1?(at(x,0,m===2?-.1:-.22,0,_,m===2?.29:.51,.41,y),m===5&&at(x,0,-.39,.03,.46,.19,.48,y),m===1&&at(x,0,-.25,.225,.26,.04,.02,xt)):(at(x,0,-.49,.06,.36,.23,.51,y),at(x,0,-.58,.06,.37,m===5?.19:.063,.52,m===2?xt:At),m===1&&at(x,0,-.65,-.1,.16,.21,.13,y),m===3&&at(x,0,-.31,0,.37,.46,.42,y),m>=2&&at(x,0,-.43,.23,.33,.085,.21,m===6?kt:xt))}else if(p===3){for(let d of[-1,1])r(d*.23,1.58,.457,.49,.31,.1,y).rotation.z=d*(m%3)*.22,r(.18*d,1.58,.53,.135,.105,.04,At),[1,2,6].includes(m)&&(r(d*.48,2.09,.1,.32,m===1?.32:.65,.25,y,.12).rotation.z=-d*.34),(m===6||m===0)&&(r(d*.56,1.74,.45,.2,.55,.1,kt).rotation.z=-d*.62);m===3&&r(0,1.96,0,1.17,.61,1,y),m===4&&r(.13,1.39,.47,.34,.22,.09,y)}else if(p===4||p===5){if(u.slot==="head"&&(m===6?c(kt):(r(0,2.07,0,m===8?1.65:1.33,.12,1.17,y),r(0,2.27,0,1,.38,.86,y),r(0,2.2,0,1.03,.11,.91,Oe))),u.slot==="mask"&&r(0,1.59,.47,1,m===5?.4:.22,.16,g),u.slot==="ears")for(let d of[-1,1])r(d*.56,1.49,0,.18,p===5?.46:.18,.3,y);if(u.slot==="neck"&&r(0,1.14,.33,.26,.21,.07,kt),u.slot==="hand"){let d=i(o[3]);if(at(d,.22,-.52,.25,.54,.57,.18,y),p===4&&m===5&&(at(d,.45,.18,0,.06,1.86,.06,re),at(d,.45,1.2,0,1.79,.22,1.38,y)),p===5&&(at(d,.22,-.52,.355,.38,.34,.05,At),m===0&&at(d,.22,-.79,.55,.8,.08,.61,y),m===3&&at(d,.22,-.52,.43,.28,.28,.2,Dx),m===4))for(let x of[-1,1])at(d,.22+x*.31,-.52,.34,.15,.42,.13,De)}u.slot==="back"&&(p===4?l(y):r(0,.87,-.47,.83,1,.5,y))}else if(p===6){if(r(0,1.99,0,1.07,.46,.93,y,.16),[0,1,2,6].includes(m))for(let d of[-1,1])r(d*.49,1.55,0,.24,m===2?1.44:.82,.73,y,.11);m===4&&r(0,1.26,.36,.66,.35,.24,y),m===5&&r(0,2.36,0,.22,.74,.9,y)}else if(p===8){if(m===0&&l(kt),m===1&&c(10939130),m===4&&h(Oe),m===2||m===5){let d=Dt(s,1,.48,0);for(let x=0;x<5;x++)at(d,x*.18,.12*Math.sin(x),0,.32,.36,.4,m===2?kt:xt,.11);at(d,0,.1,.21,.07,.07,.04,At),a.push(x=>d.position.y=.52+.17*Math.sin(x*3))}if(m===3||m===6){m===6&&h(5787053);for(let d=0;d<9;d++){let x=r(0,0,0,.093,.1,.1,kt);a.push(_=>x.position.set(Math.sin(_+d)*.89,(_+d*.32)%2.7,.65*Math.cos(_+d)))}}}}return n&&(r(0,2.32,0,.65,.54,.61,De),r(0,2.71,0,.27,.28,.26,kt),r(.81,1.6,0,.036,2.3,.036,xt),r(.81,2.78,0,.62,.77,.6,Oe,.25)),a}var Dx=12240334,io=new Ro({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});function Fd(){let e=new Io,t=new No(16772564,2.2);return t.position.set(-3,6,7),e.add(t,new Do(16774115,12362390,2.15)),e}function Od(e,t){let n=e.body.clone();n.position.set(0,0,0),n.scale.setScalar(1),n.rotation.set(0,0,0);for(let i=0;i<4;i++)n.children[i].rotation.set(0,0,0);return Ud(n,t,Bt.born(Bt.uid(e))),n.position.y=n.userData.lift,n}window.paintAvatar=(e,t,n,i)=>{let s=Fd(),r=Od(t,n);s.add(r),r.rotation.y=-.43;let a=new Is(-1.82,1.82,1.72,-1.72,.1,50);a.position.set(0,2.4,8),a.lookAt(0,1.32,0),r.userData.rabbit&&(a.zoom=.73,a.position.y=3,a.lookAt(0,1.94,0),a.updateProjectionMatrix()),io.setSize(i*2,i*2,!1),io.render(s,a);let o=add(e,"canvas","","portrait");o.width=o.height=i*2,o.style.width=i+"px",o.setAttribute("aria-label",t.name),o.getContext("2d").drawImage(io.domElement,0,0)};window.partyRoom=(e,t,n)=>{for(let i=0;i<t.length;i+=6){let u=function(p){!a.isConnected||!dialog.open||(l.forEach((m,y)=>{let g=On||Math.sin(p*46e-5+y*4)<.72;m.position.y=g?.46:.03+m.userData.lift,m.children[0].rotation.x=m.children[2].rotation.x=g?-1.47:0,m.children[3].rotation.z=On?0:.3+.31*Math.sin(p*.002+y)}),io.setSize(960,486,!1),io.render(s,c),a.getContext("2d").drawImage(io.domElement,0,0),!On&&dialog.open&&setTimeout(()=>u(performance.now()),230))},s=Fd(),r=add(e,"div","","restaurant"),a=add(r,"canvas"),o=t.slice(i,i+6),l=[];a.width=960,a.height=486;let c=new Is(-7,7,3.7,-3.7,.1,60);c.position.set(0,8,14),c.lookAt(0,1.5,0);let f={Beach:Ei,Birthday:10832744,Garden:En}[n.theme]||Oe;at(s,0,-.18,0,24,.36,18,12817768),at(s,0,3,-3.6,22,7,.2,f),dn(s,0,3.23,-3.3,5.7,1.1,n.id==="china-2027"?["321 \u70E7\u70E4"]:[n.title],"#52121a","#ffde89");for(let p of[-6,-4,4,6]){at(s,p,3.5,-2.9,.85,1.09,.85,De,.3);for(let m of[-1,1])at(s,p,3.5+m*.54,-2.9,.45,.16,.45,kt)}at(s,0,.86,0,6.6,.25,2.14,8860458,.12);for(let p=-3;p<=3;p++){at(s,p,1,0,.89,.09,1.14,xt,.04);for(let m=-1;m<=1;m++)at(s,p+m*.22,1.13,0,.2,.2,.57,[En,De,kt,re][(p+3)%4]),p<0&&at(s,p+m*.22,1.15,.3,.032,.04,.8,re)}o.forEach((p,m)=>{let y=Od(p,Bt.wardrobe(Bt.uid(p))),g=[-2,0,2,-4.25,4.25,0][m],d=m<3?-1.46:m===5?2:0;y.position.set(g,y.userData.lift,d),y.rotation.y=-g*.18,s.add(y),l.push(y),at(s,g,.3,d,.96,.6,.87,At)});let h=add(r,"div","","names");for(let p of o)btn(h,p.name,()=>Bt.profile(p));u(0)}};window.greet=(e,t)=>{Rd(e),e.tag.textContent=e.name+" \xB7 "+t,setTimeout(()=>e.tag.textContent=e.name,2600)};Qt("reset").onclick=()=>{Ti(),Tn(0)};window.dressTick=e=>{if(e.hero){let s=e.body.getObjectByName("moonPony");s&&(s.rotation.z=.014*Math.sin(gi*3))}let t=e.profile.giantBadge&&!e.play&&!e.seat&&!e.jpSuit&&!e.twHide;e.profile.giantBadge&&e.hit.classList.toggle("giantHit",!!t);let n=e.action!=="idle"&&!!e.seat,i=t?4.15:n?e.action==="tuk"?1.02:1.22:e.profile.manager?1.78:1.5;window.magicTick?.(e),e.play&&(e.body.position.y=(e.body.userData.lift||0)*i*(e.play.size??1)*(e.magicScale||1)),e.body.scale.setScalar(i*(e.play?.size??1)*(e.magicScale||1)),e.play||(e.body.position.y=(e.poseY||0)+(n||e.action==="sleep"?0:(e.body.userData.lift||0)*e.body.scale.x)),e.fx?.forEach(s=>s(gi)),e.envelope&&(e.envelope.hidden=e.hit.hidden,An(e.envelope,e.root.position.x+1.4,e.root.position.y+i*2.74,e.root.position.z)),e.bubble&&(e.bubble.hidden=e.hit.hidden||!(e.tag.classList.contains("active")||e===pn),An(e.bubble,e.root.position.x,e.root.position.y+i*2.75+.94,e.root.position.z))};window.updateCast=()=>{for(let e of Bt.all("person").reverse()){let t=Je.find(n=>Bt.uid(n)===e.id);if(!t){let n={...e.data,id:e.id,look:zs.length,scale:1};zs.push(n),Sd(zs.length-1,n),t=Je.at(-1)}Object.assign(t.profile,e.data),t.name=t.tag.title=t.tag.textContent=e.data.name,t.tag.classList.toggle("manager",e.data.manager),t.tag.classList.toggle("giantBadge",!!e.data.giantBadge),t.hit.setAttribute("aria-label",t.name),[...Hs.options].some(n=>n.value===e.data.department)||Hs.add(new Option(e.data.department,e.data.department))}for(let e of Je){let t=Bt.uid(e),n=Bt.wardrobe(t),i=Bt.born(t),s=JSON.stringify([n,i]);fd(e,Bt.one("expression",t)?.mood||""),e.lookKey!==s&&(e.fx=Ud(e.body,n,i),e.lookKey=s),t===Bt.current()&&Bt.unread()?(e.envelope??=add(ue,"button","","letter"),e.envelope.textContent="\u2709 "+Bt.unread(),e.envelope.onclick=()=>document.getElementById("mail").click()):(e.envelope?.remove(),e.envelope=null);let r=Bt.one("profile",t)?.status;r?(e.bubble??=add(ue,"span","","bubble"),e.bubble.textContent=r):e.bubble&&(e.bubble.remove(),e.bubble=null)}Qe(0)};window.updateCast();window.startClub();function Nx(e){let c=(d,x,_,v,k,P,F)=>at(e,d,x,_,v,k,P,F,0),f=(d,x,_,v,k,P=.022)=>c(d,P-.04,x,_,.08,v,k);function h(d,x,_=4,v=5603152){f(d+.38,x+.4,2.75,2.35,6849873,.076),c(d,_*.43,x,.52,_*.86,.56,re),c(d,_*.77,x,2.85,1.75,2.65,v),c(d-.42,_*.77+1.19,x-.16,1.95,.85,1.86,v===3563083?5603152:9154130),c(d+.98,_*.77+.76,x+.55,1.2,.69,1.33,v)}function u(d,x,_,v=!1,k=12801097){c(d,.24,x,v?1.24:_,.42,v?_:1.24,12155220),c(d,.58,x,v?1.12:_-.15,.42,v?_-.15:1.12,3563083);for(let P=.5;P<_;P+=.85){let F=P-_/2;c(d+(v?0:F),.88+.12*Math.cos(P*5),x+(v?F:0),.52,.38,.5,Math.floor(P)%3?k:Ve)}}function p(d,x){for(let _ of[-1,1])c(d+_*1.4,.38,x,.32,.72,1.36,At);for(let _ of[-1,0,1])c(d,.81,x+_*.43,4.25,.18,.37,re);c(d,1.29,x-.58,4.25,.75,.24,10051903)}function m(d,x,_=Ve){c(d,1.67,x,.21,3.28,.21,At),c(d,.27,x,.6,.52,.6,At),c(d,3.28,x,.76,1.04,.76,_),c(d,3.91,x,1,.22,1,At),c(d,4.14,x,.4,.26,.4,kt)}function y(d,x,_){c(d,1,x,6,2,3.45,_),c(d,2.04,x,6.42,.2,3.88,16769452);for(let v of[-1,1])c(d+v*2.67,3.1,x,.24,2.7,.25,re);for(let v=-3;v<=3;v++)c(d+v*.94,4.69,x,.94,.26,4.43,v%2?_:xt).rotation.x=.16,c(d+v*.94,4.06,x+2.12,.94,.59,.28,v%2?_:xt),c(d+v*.65,2.37,x+.83,.42,.53,.43,[12801097,En,Ve][(v+3)%3]);for(let v of[-1,1])ta(e,d+v*3.6,x+1)}function g(d,x,_){for(let v of[-1,1])c(d+v*_/2,3.25,x,.2,6.5,.2,re);for(let v=0;v<_;v++){let k=6.52-1.53*Math.sin(Math.PI*v/_);c(d+v-_/2,k,x,1.1,.1,.1,At).rotation.z=-.22*Math.cos(Math.PI*v/_),v%2&&c(d+v-_/2,k-.38,x,.48,.69,.48,[12801097,Ve,xt,2714224][(v>>1)%4])}}f(-256,-33,171,21.95,9612657);for(let d=0;d<43;d++){let x=-340+d*3.92;h(x,-40+1.2*Math.sin(d*3.4),4.6+1.3*Math.sin(d),d%3?3563083:5603152),d%3!==1&&h(x+1.45,-35+.83*Math.cos(d),3.75,d%2?5603152:3563083)}f(-256,-26,168,4.6,14925458,.064);for(let d=-338;d<-172;d+=12)m(d,-28.8);f(-190,-2,39,43,9612657),f(-190,-2.6,42,5.2,14925458,.07),f(-210,-2,2.6,45,14925458,.08);for(let d of[-202,-190,-177]){for(let x of[-14,9]){f(d,x,11.8,14,16769452,.048),f(d,x,11.22,13.42,x<0?14067582:14858630,.066),f(d,x+8,4,4.3,14925458,.075);for(let _ of[-1,1])u(d+4.17*_,x+7.53,2.9,!1,d===-190?15567513:12801097)}for(let x=0;x<6;x++)f(d-5+x*2,-2.55,1.88,3.8,15980716,.088);u(d,-22.3,10,!1,16033376)}for(let d of[-208.4,-196,-183.5,-171.8]){for(let x of[-22,-8,1,15]){if(x===15||x===-8){u(d,x-1,2.8,!0,16102565);continue}h(d,x,x===1?3.45:4.3,d<-190?3563083:5603152)}m(d,-4.7)}for(let d of[-202,-190,-177])p(d,-.36);for(let d of[-202,-177])y(d,-31,d===-202?12801097:2714224);g(-190,-21,34),f(-242,-2,63,43,9612657),f(-242,15,62,8,14925458,.059);for(let d=0;d<14;d++){let x=-272+d*4.65;h(x,-22+Math.sin(d*2),3.5+Math.sin(d),d%2?3563083:5603152),d%3===1&&h(x,-17,3.1)}for(let d of[-273,-212.2])for(let x=-16;x<=13;x+=4.5)h(d,x,4+Math.sin(x),3563083);for(let d=0;d<7;d++)h(-264+d*3,7+1.3*Math.sin(d),3.2,5603152);for(let d of[-1,1]){let x=-242+d*28;y(x,14,d===1?2714224:12801097),u(x,18,9),m(x-d*4,18);for(let _=0;_<4;_++)c(-242+d*(5+_*3.85),2.5,9.35,.31,5,.31,re);for(let _=0;_<14;_++)c(-242+d*(4.2+_),5.2,9.35,.99,.28,2.4,_%2?2714224:xt).rotation.x=.17}f(-308,-2,67,43,8693610);for(let[d,x]of[[-329,12],[-306,10],[-285,10]]){for(let _ of[-1,1]){let v=d+_*(x-1.15);for(let P of[-17,-11,-5,1])P===1||P===-11?u(v,P,3.5,!0,16028009):h(v,P,3.4+Math.sin(P),P<0?3563083:5603152);for(let P=0;P<3;P++)c(d+_*(4.9+P*1.35),.48,18,1.13,.38,2.32,P%2?xt:2714224);let k=d+_*6.32;c(k,1.65,17,.14,3.1,.14,re);for(let P=-2;P<=2;P++)c(k+P*.79,3.15-.16*Math.abs(P),17,.79,.34,3.14,P%2?xt:d===-306?2714224:12801097);m(d+_*3.1,18.9)}for(let _=-8;_<=8;_++)c(d+_*.93,11.56,-16.4,.9,.47,.53,_%2?xt:2714224),c(d+_*.93,.61,5,.8,.22,.35,xt);for(let _=0;_<12;_++)f(d+(_%2?-1:1)*(3+_%5),7+_*.76,1.17,.13,11071471,.49);g(d,-22,18)}for(let d of[-339,-318,-295,-274,-227,-216,-196,-183])u(d,20.75,5),m(d,20.57);for(let d of[-337,-331,-325,-291,-285,-279]){let x=2.5+1.2*Math.sin(d);c(d,.52,35,4.3,1.04,3,3754099);for(let _=-1;_<=1;_++)c(d+_*.99,1+x*.5,35,.74,x+.66*Math.cos(d+_),.74,_?7827900:7527133).rotation.z=-_*.26}for(let d of[-1,1])for(let x=d<0?3:0;x<7;x++){let _=-308+d*(26+2*Math.sin(x)),v=47+x*4;c(_,.48,v,2.35,.87,2.42,3622258),c(_,1.03,v,1.66,.25,1.72,x%2?8772318:12753919),c(_,1.71,v,1,1.3,1,5852815)}}var sn={},fn=5369838,Bs=7819746,jn=14238835,Ve=16763986,Vn=2236472,ri=[jn,Ve,fn,Bs,8439894,16744773],kd=[["run","Fashion Runway",-152,56,8,16,8],["fans","Front Row",-163,56,3,14,7],["mystery","The Mystery Claw",-134,49,9,9,6],["king","Royal Throne",-114,49,8,9,1],["disco","Disco Plaza",-125,67,18,8,15],["racer","Rainbow Racer",-329,-3,12,22,4],["spiral","Extreme Spiral",-306,-3,10,22,4],["raft","Family Raft",-285,-3,10,22,6],["mega","Mega Roller Coaster",-242,-3,32,22,16],["claw","Human Claw",-202,-14,7,10,4],["cake","Birthday Cake",-190,-14,7,10,5],["keys","Giant Keyboard",-177,9,7,10,6],["cannon","Human Cannon",-202,9,7,10,6],["bounce","Trampoline",-190,9,6,10,4],["sumo","Sumo Arena",-177,-14,5,10,2],["ufo","UFO Invasion",-308,54,33,23,16],["space","Zero Gravity",-222,54,51,23,30]];for(let[e,t,n,i,s,r,a]of kd)sn[e]={id:e,title:t,x:n,z:i,w:s,d:r,cap:a,players:[],t:0,running:!1,mode:0,anim:[],theme:0};var Xh=new Map;function ki(e,t,n,i,s,r,a=1){let o=n+"-"+a;Xh.has(o)||Xh.set(o,new ii({color:n,transparent:a<1,opacity:a,depthWrite:a===1,roughness:.39,side:ei}));let l=new ze(t,Xh.get(o));return e.add(l),l.position.set(i,s,r),l}function dr(e,t,n,i,s,r,a,o=24){return ki(e,new Ps(s,s,r,o),a,t,n,i)}function yn(e,t,n,i,s,r,a=1){return ki(e,new jr(s,16,12),r,t,n,i,a)}function wi(e,t,n,i,s,r,a){return ki(e,new sr(s,r,7,44),a,t,n,i)}function ef(e,t,n,i,s){let r=[];for(let l=0;l<t;l++)r.push(...n.map(c=>(Math.random()-.5)*c));let a=new hn;a.setAttribute("position",new Re(r,3));let o=new Po(a,new Gr({size:s,color:i,transparent:!0,opacity:.87}));return e.add(o),o}function Ux(e,t){let{id:n,x:i,z:s,w:r,d:a}=e,o=e.root=Dt(we,i,0,s),l=Dt(t,i,0,s),c=(...x)=>at(l,...x),f=(...x)=>dr(l,...x),h=(...x)=>yn(l,...x),u=(...x)=>wi(l,...x);function p(x){e.anim.push(x)}function m(x,_,v,k,P,F){return ki(o,new ci(k,P,F),9760511,x,_,v,.135)}function y(x,_,v,k){for(let P=-v;P<=v;P++)c(P*.85,x,_,.29,.29,.27,P%2?k:xt)}if(n==="run"){o.scale.x=l.scale.x=1.28,o.scale.z=l.scale.z=1.18,c(0,.37,0,10,.74,26,At),c(0,.76,0,6,.08,26,Oe),c(0,4,-11,12,8,.6,Vn),dn(o,0,6,-10.4,9.3,2.1,["FASHION WEEK"],"#281623","#ffdeb1");for(let x of[-1,1]){c(x*3,.81,0,.13,.07,26,kt),c(x*5,4,-10,1.2,8,.32,Oe);for(let v=-8;v<=10;v+=3)h(x*4.4,.92,v,.19,Ve);let _=ki(o,new Yr(2.17,9,16),16769952,x*2,5,-2,.13);p(v=>{_.position.z=-7+14*(ae(v%8/3)-ae((v%8-5)/3)),_.rotation.z=x*.35+.24*Math.sin(v)}),c(x*4.4,8,-2,.75,.78,1,At),c(x*4.4,7.6,-2,.68,.16,.85,Ve)}c(0,8,-10,9,.18,.23,At);for(let x of[-1,1]){let _=x*3.9;c(_,1.45,11,.88,1.45,.79,At),c(_,2.54,11,1,1,.9,xt),c(_,3,11,1.13,.42,1,At),c(_,2.48,10.46,1,.67,.36,At);let v=yn(o,_,2.91,10.25,.45,16776429);p(k=>v.visible=e.running&&!Ke&&k%8>4&&k%8<4.18)}}else if(n==="fans")for(let x=-3;x<=3;x++)c(0,.58,x*3,2.8,1.1,2.2,Oe),c(-1.24,1.57,x*3,.4,1.66,2.22,Vn);else if(n==="mystery")Bx(e,o,l);else if(n==="king"){c(0,.15,1,10,.3,10,Oe);for(let x=0;x<3;x++)c(0,.3+x*.31,0,9-x*1.2,.32,7-x,kt);c(0,3.7,-1.7,5,6,1,kt),c(0,3.75,-1.2,4.36,5,.8,Oe),c(0,1.32,0,5,1,3.5,Oe);for(let x of[-1,1])c(x*2.35,1.87,0,.74,1.77,4,kt),h(x*2.35,2.88,1.63,.51,Ve),c(x*4,4,-3,2,8,.4,Oe);for(let x=-2;x<=2;x++){let _=7+Math.abs(x%2)*.44;c(x,_,-1.72,.82,1,.5,Ve).rotation.z=.78,h(x,_+.72,-1.72,.21,De)}ki(o,new Yr(3,10,12),Ve,0,5,0,.095)}else if(n==="disco"){c(0,.23,0,33,.46,12,At);for(let _=-7;_<=7;_++)for(let v=-2;v<=2;v++){let k=at(o,_*2,.49,v*2,1.92,.1,1.92,jn);p(P=>k.material=Sn[ri[(Math.floor(P*2)+_+10+v+e.theme*2)%6]]||k.material)}for(let _ of ri)c(0,.16,0,.1,.1,.1,_);let x=Dt(o,0,6.4,-2);yn(x,0,0,0,1.45,11586797);for(let _=0;_<48;_++){let v=_*ke/12,k=Math.floor(_/12)*.58-.9;at(x,1.46*Math.cos(v)*Math.cos(k),1.45*Math.sin(k),1.46*Math.sin(v)*Math.cos(k),.39,.39,.39,ri[_%6])}p(_=>x.rotation.y=_);for(let _ of[-1,1]){c(_*15,2,-4,2.2,4,2,At);for(let v of[1.1,2.8])u(_*15,v,-2.98,.61,.14,xt)}}else if(n==="claw"){c(0,.7,0,11,1.4,7,jn),c(0,4,-3.46,10,7,.3,4861281);for(let x of[-1,1])c(x*5,4,0,.38,7.4,7,Ve);c(0,8,-3,11,.8,1,jn),y(8,3.52,5,kt),m(0,4,3.31,10,6,.1),e.hook=Dt(o,0,6.5,0),e.wire=at(o,0,7,0,.13,1,.13,xt);for(let x of[-1,1])at(e.hook,x*.53,-.52,0,.19,1.27,.28,xt).rotation.z=x*.55;c(4,.5,4,2.2,1,2,At)}else if(n==="cake"){for(let x=0;x<3;x++){let _=5.66-x*1.62;f(0,1+x*1.63,0,_,1.87,16029596),f(0,1.89+x*1.63,0,_+.1,.34,xt);for(let v=0;v<12;v++)h(_*.94*Math.cos(v*ke/12),2.15+x*1.63,_*.94*Math.sin(v*ke/12),.26,De)}e.flames=[];for(let x=-1;x<=1;x++)c(x,6,0,.34,1.56,.34,ri[x+2]),e.flames.push(yn(o,x,6.98,0,.31,Ve))}else if(n==="keys"){e.keys=[],c(0,.25,0,11.8,.5,10,Vn);for(let x=0;x<12;x++){let _=(x%4-1.5)*2.78,v=(Math.floor(x/4)-1)*3,k=at(o,_,.81,v,2.61,.86,2.79,xt);e.keys.push(k);let P=dn(k,0,.46,0,1.27,1.2,["QWERASDFZXCV"[x]],"#fff0cf","#31284a");P.rotation.x=-1.57}}else if(n==="cannon"){for(let _ of[-1,1]){let v=f(-2,1.45,2+_*1.25,1.4,.4,kt);v.rotation.x=1.57}let x=f(-2,2.63,2,1.51,5,Vn);x.rotation.z=-.58,f(-.62,4.75,2,1.78,.6,De).rotation.z=-.58;for(let _=0;_<3;_++)f(3,.23+_*.09,-2,2.5-_*.68,.14,_%2?xt:De)}else if(n==="bounce"||n==="sumo"){if(f(0,.8,0,5.55,1.4,n==="sumo"?De:Ei),f(0,1.56,0,5.1,.24,n==="sumo"?15381863:Vn),u(0,1.64,0,5.22,.43,n==="sumo"?kt:fn).rotation.x=1.57,u(0,1.7,0,3.55,.08,xt).rotation.x=1.57,n==="bounce")for(let x of[-1,1])f(x*4.8,1.63,-3,1.4,2.54,jn)}else n==="space"?(Fx(e,o,l),o.scale.x=l.scale.x=1.48):Ox(e,o,l);let g=n==="cake"?s-4:n==="ufo"?s+10:n==="mega"?s+22:n==="space"||n==="run"?s+15:n==="fans"?s+10:n==="disco"?s+6:s+a*.73;ye(e.title,i,g,.45,()=>Jn(n));let d=co.at(-1).node;d.dataset.play=n,d.classList.add("playSign"),e.label=d}function Fx(e,t,n){let i=at(t,0,-.28,0,69,.55,48,1052204);i.material=new hi({uniforms:{phase:{value:0}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec2 v;uniform float phase;
 float noise(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.545);}
 void main(){vec2 p=v-.5;float wave=p.y+.54*p.x+.044*sin(p.x*13.+phase);
 float f=exp(-7.*abs(wave))*(.5+.5*noise(floor(v*260.)));
 vec3 c=mix(vec3(.043,.047,.155),vec3(.295,.12,.54),f);
 c+=vec3(.025,.19,.36)*exp(-13.*abs(wave+.12));
 if(noise(floor(v*vec2(310.,190.)))>.993)c+=vec3(.6);
 gl_FragColor=vec4(c,1.);}`}),e.sky=i,yn(t,0,0,0,1,8549605,.066).scale.set(26,10,18);for(let o=0;o<3;o++){let l=wi(t,0,.25,0,25+o*.77,.12,o===0?fn:Bs);l.rotation.x=1.57,l.scale.y=.73}for(let o of[-1,1]){let l=ki(t,new sr(25,.115,8,72,Math.PI),8420044,0,.3,0);l.scale.y=.39,l.rotation.x=o*.56;for(let c=-2;c<=2;c++){let f=c*.41;at(n,o*26*Math.cos(f),.51,18.4*Math.sin(f),1.72,.94,2.7,5132931).rotation.y=-o*f,at(n,o*26*Math.cos(f),1,18.4*Math.sin(f),1.06,.12,2,fn).rotation.y=-o*f}}e.planets=[[-14,3,-5,3.33,7882205],[0,3,3,2.28,1477059],[14,4,-4,3.03,15565649]];for(let[o,l,c,f,h]of e.planets){let u=Dt(t,o,l,c);yn(u,0,0,0,f,h);for(let p=0;p<3;p++)wi(u,0,0,0,f*(1.26+p*.11),.084,p===1?xt:fn).rotation.set(1.22,.32,.17);for(let p=0;p<10;p++)yn(u,Math.cos(p*2.4)*f*.91,Math.sin(p*1.3)*f*.65,.51*f,.12+p%3*.1,xt,.54);e.anim.push(p=>{u.position.y=l+.35*Math.sin(p*.53+o),u.rotation.z=.25*Math.sin(p*.3+o)})}e.hole=Dt(t,-19,2.5,8),yn(e.hole,0,0,0,2.03,393241);for(let o=0;o<6;o++){let l=wi(e.hole,.18*Math.sin(o),0,0,2.19+o*.26,.09,o%2?11170815:5557503);l.rotation.x=.5+o*.16}let r=ef(e.hole,260,[8,7,2],12503807,.12),a=ef(t,innerWidth<700?290:870,[66,13,39],16770046,.081);e.props=[];for(let o=0;o<7;o++){let l=Dt(t,-24+o*8,2,11*(o%2?1:-1)),c=(...h)=>at(l,...h);if(o===0&&(c(0,0,0,1.55,.16,1.5,At),c(0,.8,-.67,1.52,1.57,.18,Bs),c(0,-.45,0,.2,1,.2,xt),c(0,-1,0,1.58,.16,.35,xt)),o===1&&(c(0,0,0,1.82,.12,1.32,xt),c(0,.72,-.6,1.79,1.36,.13,Vn),c(0,.71,-.51,1.59,1.14,.04,fn)),o===2&&(dr(l,0,0,0,.56,1.08,xt),wi(l,.58,0,0,.37,.083,xt),dr(l,0,.55,0,.45,.04,re)),o===3)for(let h=0;h<3;h++)c(h*.5,0,0,1,.05,1.48,xt).rotation.z=h*.47;o===4&&(yn(l,0,0,0,.98,xt),c(0,0,.56,1.68,1.05,.88,Vn,.32)),o===5&&(c(0,0,0,1.28,1.38,.56,jn),c(0,.42,0,2.26,.56,.62,jn)),o===6&&yn(l,0,0,0,1.23,7656391),e.props.push(l);let f=l.position.clone();e.anim.push(h=>{let{fly:u,until:p}=l.userData;if(u?.play?.id==="space"&&h<p&&e.running){let m=u.root.position;l.position.lerp(oe((m.x-e.x+2)/1.48,m.y+1.2,m.z-e.z),.15),l.rotation.y=h;return}l.userData.fly=null,l.position.lerp(f,.14),l.position.y=2.72+1.04*Math.sin(h*.63+o),l.rotation.set(.22*h,.42*Math.sin(h),h*.37+o)})}e.anim.push(o=>{e.hole.rotation.z=o,r.rotation.z=o,a.rotation.y=.085*Math.sin(o*.2),i.material.uniforms.phase.value=o*.17})}var xl=!1;function uo(){if(xl)return;xl=!0;let e=Dt(we,0,0,0);at(e,-256,-.7,26,172,1,104,1974848),at(e,-256,-.13,-12,172,.24,64,15325642),at(e,-256,-.06,25,172,.14,10,4671065);for(let t=0;t<43;t++)at(e,-340+t*4,.05,25,2,.04,.17,xt);for(let t of[20,30])at(e,-256,.06,t,172,.12,.51,Ve);Nx(e),at(e,-136,-.11,58,68,.29,34,5324871),at(e,-136,.06,55,68,.11,29,4601150);for(let t=-168;t<-102;t+=4)at(e,t,.135,42,3.76,.05,.33,kt);for(let t of Object.values(sn))Ux(t,e);lo(e),ye("ADVENTURE WORLD",-307,22,.4),ye("COSMIC WORLD",-265,29,.4),ye("Fashion Plaza \u2193",-158,28,.6,()=>Tn(6)),ye("Shopping \u2191",-164,38,.6,()=>Tn(5)),ye("Zero Gravity \u2193",-230,28,.6,()=>Tn(8)),ye("Adventure \u2191",-245,32,.6,()=>Tn(7)),gr()}var zd=["racer","spiral","raft"];function ol(e,t,n,i,s=1){return ki(e,new Lo(t,144,n,10,t.closed),i,0,0,0,s)}function Ox(e,t,n){let i=(...a)=>at(n,...a),s=(...a)=>dr(n,...a),r=(a,o=!1)=>new Ni(a.map(l=>oe(...l)),o);if(e.id==="mega"){e.track=r([[-15,2,16],[14,2,16],[26,4,12],[28,7,2],[22,13,-13],[11,17,-16],[6,16,-15],[1,3,-13],[-4,2,-12],[-9,7,-11],[-4,12,-10],[1,7,-9],[-4,2,-8],[-21,3,-8],[-27,7,-3],[-24,9,6],[-15,8,8],[-11,6,3],[-16,4,-2],[-23,3,1],[-26,2,11]],!0),ol(n,e.track,.48,Vn),ol(n,e.track,.26,De);for(let a=0;a<112;a++){let o=e.track.getPointAt(a/112),l=e.track.getTangentAt(a/112),c=oe(-l.z,0,l.x).normalize();if(mn(n,o.clone().addScaledVector(c,-1.45),o.clone().addScaledVector(c,1.45),.24,Ve),a%4===0&&mn(n,o,oe(o.x,.01,o.z),.32,3765880),a>=96&&a<=102){let f=wi(n,...o.clone().add(oe(0,1.87,0)).toArray(),3.35,.28,a%2?jn:fn);f.lookAt(f.position.clone().add(l))}}for(let a=0;a<18;a++){let o=a*ke/18,l=10+9*Math.cos(o),c=3+5*Math.sin(o);i(l,1.65,c,.42,3.3,.42,re),yn(n,l,3.7,c,1.44,a%2?En:6657105)}s(10,.1,3,8,.24,6081235),s(10,.3,3,3.2,.3,En);for(let a of[-1,1])i(a*17,2.32,18,.67,4.32,.67,Vn),i(a*17,4.44,18,2,.44,2,Ve);i(0,.48,17,37,1,6,re),dn(t,0,1.3,19.94,14,1.8,["SKYLINE   EXPRESS"],"#32253e","#ffdc9a"),e.cars=Array.from({length:8},(a,o)=>{let l=Dt(t,0,0,0);at(l,0,.62,0,4,.65,3.21,o%2?jn:De,.22),at(l,0,1.19,-1.34,4,1.25,.39,Vn,.12);for(let c of[-1.85,1.85])at(l,c,1.18,0,.32,1.14,3.15,Ve);return l.bar=at(l,0,2.4,1,3.74,.19,.2,At),l})}else if(e.id==="ufo"){s(0,.15,0,22,.4,4274535,48);for(let o of[10,12,19,21])wi(n,0,.43,0,o,.14,o>13?Bs:fn).rotation.x=1.57;for(let o=0;o<12;o++){let l=o*ke/12;i(20*Math.cos(l),1.3,20*Math.sin(l),2.2,2.6,2.2,Vn),i(20*Math.cos(l),2.7,20*Math.sin(l),1.88,.3,1.88,fn)}e.ship=Dt(t,0,10,0),dr(e.ship,0,0,0,16,.8,7896508,64),yn(e.ship,0,.3,0,1,8317695,.32).scale.set(12,6,12);for(let o of[11,15,16])wi(e.ship,0,.6,0,o,.23,fn).rotation.x=1.57;for(let o=0;o<24;o++)yn(e.ship,14*Math.cos(o*ke/24),.6,14*Math.sin(o*ke/24),.5,o%2?Ve:Bs);for(let o=0;o<8;o++){let l=o*ke/8,c=at(e.ship,7*Math.cos(l),1,7*Math.sin(l),2,1,1,Vn);c.rotation.y=-l,at(e.ship,c.position.x,1.6,c.position.z,1.4,.2,.88,fn).rotation.y=-l}e.ray=ki(t,new Ps(5,10,1,32),fn,0,5,0,.2);for(let o=0;o<3;o++)wi(n,-25,5,-6+o,5,.35,o%2?Bs:fn);ef(t,260,[46,19,36],fn,.18)}else{let a=e.id==="racer",o=e.id==="spiral";i(0,.06,0,e.w*2,.1,43,16241049),i(0,.26,12,e.w*2-.4,.42,15,4836309,.18),i(0,11,-14,16,.8,5,16748619);for(let l of[-7,7])for(let c of[-15,-12])i(l,5.5,c,.55,11,.55,Vn);for(let l of[-8,8]){i(l,3,16,.44,5.6,.48,re);for(let c=0;c<6;c++){let f=c*ke/6;mn(n,oe(l,6,16),oe(l+2.5*Math.sin(f),5,16+2.5*Math.cos(f)),.63,En)}}i(-8,3.1,4,2,6,1,8184815);for(let l=0;l<6;l++){let c=at(t,-8,3,4.6,1.95,.18,.16,xt);e.anim.push(f=>c.position.y=6-(f*4+l)%6)}e.paths=Array.from({length:a?4:1},(l,c)=>{let f=(c-1.5)*4.2,h=a?[[f,11,-12],[f,10,-7],[f,5,-2],[f,4,3],[f,1,8],[f,.5,13]]:o?[[0,11,-12],...Array.from({length:30},(p,m)=>[6*Math.sin(m*.43),10-m*.26,-3-6*Math.cos(m*.43)]),[6,2,4],[0,.5,13]]:[[0,11,-12],[-4,9,-7],[4,6,-1],[-4,3,6],[0,.5,13]],u=r(h);ol(o?t:n,u,o?1.95:a?1.43:3.3,o?fn:ri[c],o?.26:1),ol(n,u,.63,6016741);for(let p=0;p<9;p++){let m=yn(t,0,0,0,.19,xt);e.anim.push(y=>{m.position.copy(u.getPointAt((p/9+y*.29)%1)),m.position.y+=o?.68:a?1.45:3.3})}return u}),e.float=wi(t,4,.75,15,a?1.3:3.36,.64,Ve),e.float.rotation.x=1.57}}function kx(e){let t=e.t;if(e.cars){let n=t<11?.24*ae(t/11):.24+.76*ae((t-12)/21);e.cars.forEach((i,s)=>{let r=(1+n+(13-s*3.65)/e.track.getLength())%1,a=e.track.getTangentAt(r);i.position.copy(e.track.getPointAt(r));let o=oe(0,1,0),l=oe().crossVectors(o,a).normalize();i.position.z<-7&&i.position.x<2&&i.position.x>-10&&(l=oe(0,0,1).cross(a).cross(a).normalize().negate()),i.quaternion.setFromRotationMatrix(new We().makeBasis(l,oe().crossVectors(a,l),a)),i.bar.position.y=2.94-1.18*(ae(t)-ae(t-33))})}if(e.ship){let n=ae((t-5)/3)-ae((t-12)/3),i=ae(t/4)-ae((t-15)/4);e.ship.position.set(10*n*Math.sin(t*.65),10+n*5,6*n*Math.cos(t*.65)),e.ship.rotation.y=t*.45,e.ray.visible=e.running&&n<.1,e.ray.scale.y=10,e.ray.rotation.y=t,e.ship.children[0].visible=!e.inside&&(!e.players.length||i>.94),e.ship.children[1].visible=!e.inside,e.lift=i}if(e.id==="raft"){let n=ae(t/6),i=e.paths[0].getPointAt(n);e.float.position.copy(i),e.float.position.y+=3.56-2.5*ae((n-.86)/.14)}}function zx(e,t,n){let i=e.t,s=t.play,r=s.slot,a=(r%4-1.5)*3,o=14+Math.floor(r/4)*2,l=.6,c=0,f=0,h=0,u=.25,p=0;if(e.cars){let m=e.cars[r>>1],y=oe(r%2?1:-1,1.13,0).applyQuaternion(m.quaternion).add(m.position),g=ae(i)-ae(i-34);a=y.x,l=.99+(y.y-.99)*g,o=y.z+3*(1-g),p=1.42*g,u=i>12&&i<30?2.65:.6,t.root.quaternion.copy(m.quaternion),s.size=.8}else if(e.ship){let m=r*2.4,y=2+Math.sqrt(r)*1.85,g=e.lift||0;if(a=y*Math.sin(m+i*.35*g)+e.ship.position.x,o=y*Math.cos(m+i*.35*g)+e.ship.position.z,l=.55+g*(e.ship.position.y+1.6+Math.sin(m+i)),h=g*.45*Math.sin(i+m),f=i*g,u=g*1.91,!s.alien){s.alien=Dt(s.props,0,3.65,0);for(let d of[-1,1])at(s.alien,.34*d,.33,0,.1,.72,.1,En),yn(s.alien,.34*d,.75,0,.22,9633584)}s.alien.visible=!!s.alienMode}else{let m=e.id==="racer",y=e.id==="raft",g=r*ke/6,d=ae(i/(6+(m?r*.12:y?0:r*.6))),x=e.paths[m?r:0].getPointAt(d),_=y?3.64:m?1.44:.72,v=ae((i-(m||y?6.5:8))/1);a=x.x+(y?2.08*Math.cos(g):0),o=x.z+(y?2.08*Math.sin(g):0),l=x.y+_,!m&&!y&&(a+=(r-1.5)*2.4*(1-ae(d*6))),!m&&!y&&(a+=(r-1.5)*2.4*ae((d-.8)*5)),y&&d>.86&&(l-=2.5*ae((d-.86)/.14)),l=.55+(l-.55)*(1-v)*1,o-=v*25,p=1.3*(1-v),u=d>0&&d<1?2.4:.5,d===1&&!s.splashed&&(Gs(e,a,1,o,32,12778239),s.splashed=!0)}return[a,l,o,c,f,h,u,p]}var nf=["Giant Potion","Mini Potion","Dinosaur","Alien","Robot","Ghost","Giant Head","Rainbow","Angel Wings","Mystery Crown","Floating Cloud","Mini UFO","Rainbow Halo","Galaxy Halo","Flower Hat","Dinosaur Pet","Mystery Pet","Giant Balloon","Magic Cape"];function Bx(e,t,n){at(n,0,.1,0,17,.28,15,Vn),at(n,0,2,0,15,3.6,9,jn),at(n,0,6,-4.5,15,10,.55,3744589);for(let i of[-1,1])for(let s of[-4,4])at(n,i*7.2,6,s,.5,11,.54,Ve);ki(t,new ci(14,7,.12),fn,0,7,4,.1),dn(t,0,11,-3.95,14,2,["THE MYSTERY CLAW"],"#3d1438","#ffe8ad"),at(n,5,1.8,4.5,3,2.3,.35,At),e.boxes=[];for(let i=0;i<15;i++){let s=(i%5-2)*2.5,r=(Math.floor(i/5)-1)*2.5,a=ri[i%6],o=Dt(t,s,4.25,r);e.boxes.push(o),i%2?yn(o,0,0,0,.77,a):(at(o,0,0,0,1.44,1.24,1.4,a),at(o,0,0,0,.23,1.36,1.44,Ve),at(o,0,.52,0,1.57,.28,1.56,xt))}e.grip=Dt(t,0,9,0),dr(e.grip,0,0,0,.6,.55,Ve);for(let i of[-1,1])at(e.grip,i*.68,-.64,0,.22,1.46,.28,xt).rotation.z=i*.44;for(let i=-6;i<=6;i++){let s=yn(t,i,3.28,4.54,.18,fn);e.anim.push(r=>s.visible=Math.sin(i+r*6)>-.45)}e.col=e.row=0}function Vx(e){let t=e.t,n=e.boxes[e.col+2+5*(e.row+1)],i=e.col*2.5,s=e.row*2.5,r=ae((t-2.6)/1.5),a=ae((t-4.8)/1.1),o=ae(t/1.35)-ae((t-1.35)/1.25);if(e.grip.position.set(i+(5-i)*(r-a),9-3.45*o,s+(4-s)*(r-a)),t>1.35&&t<5.95?n.position.set(i+(5-i)*r,7.7-3.45*o-6*ae((t-4.1)/.7),s+(5-s)*r):n.position.set(i,4.25,s),t>=4.8&&e.winner){let l=e.winner;e.winner=null,Gs(e,5,2,5,44)}}window.mysteryShelf=(e,t)=>{if(!e||e!==ne())return;let n=Bt.uid(e),i=Bt.member()&&n===Bt.current();openPanel(),add(content,"small",i?"MY MYSTERY COLLECTION":"TEMPORARY \xB7 THIS VISIT"),add(content,"h2",t!=null?"\u2605 "+nf[t]:"Mystery Collection");let s=async r=>{if(i)try{await Bt.save("magic",{id:r})}catch(a){Bt.toast(a.message);return}else e.previewMagic=r;dialog.close(),Qe(0)};for(let r of i?Bt.all("mystery").filter(a=>a.author===n).map(a=>a.data.pick):e.demoPrizes||[])Wt(content,(r<8?"Transform \xB7 ":"Equip \xB7 ")+nf[r],()=>s(r)).className="chip";Wt(content,"Unequip \xB7 Restore Original",()=>{i||delete e.previewMagic,i?s(-1):(dialog.close(),Qe(0))}).className="chip"};window.magicTick=e=>{let t=e.previewMagic??Bt.one("magic",Bt.uid(e))?.pick??-1;if(e.magicScale=t===0?e.seat||["mega","claw","mystery","racer","raft","king","fans"].includes(e.play?.id)?1.14:2:t===1?.5:1,t===e.magicId&&e.magicLook===e.lookKey){e.charm&&(e.charm.position.y=.06*Math.sin(gi*3));return}e.magicId=t,e.magicLook=e.lookKey,e.charm?.removeFromParent(),e.charm=null;for(let[r,a]of e.oldMaterials||[])r.material.dispose(),r.material=a;if(e.oldMaterials=[],t<0)return;[5,7].includes(t)&&e.body.traverse(r=>{r.isMesh&&(e.oldMaterials.push([r,r.material]),r.material=r.material.clone(),t===5?(r.material.transparent=!0,r.material.opacity=.42):r.material.color.setHex(ri[e.oldMaterials.length%6]))});let n=e.charm=Dt(e.body,0,0,0),i=(...r)=>at(n,...r),s=(...r)=>yn(n,...r);if(n.name="garment",[2,3,4,6].includes(t)){let r=t===2?En:t===3?9760625:t===4?8491446:16775149,a=t===6?1.58:1.15;i(0,1.8,0,a,a,a,r,.16);for(let o of[-1,1])i(o*a*.22,1.88,a*.51,.145,t===3?.31:.17,.07,At),t===3&&(i(o*.38,2.57,0,.08,.59,.08,r),s(o*.38,2.9,0,.13,jn));if(t===2){i(0,1.52,.68,.95,.38,.63,r);for(let o=0;o<5;o++)i(0,2.41-o*.39,-.46-o*.14,.27,.29,.32,Ve).rotation.x=.7;i(0,.62,-.8,.44,.42,1.16,r)}t===4&&(i(0,1,0,.84,.7,.71,r),i(0,1,.39,.38,.22,.09,fn))}if(t===8)for(let r of[-1,1])for(let a=0;a<6;a++)i(r*(.52+a*.2),1.1+a*.16,-.39,.28,1.5-a*.14,.23,a%2?xt:Ve).rotation.z=-r*.56;if(t===9)for(let r=-2;r<=2;r++)i(r*.23,2.42,0,.23,r%2?.42:.67,.82,Ve);if(t===10)for(let r=-2;r<=2;r++)s(r*.31,0,0,.43,xt);if(t===11&&(dr(n,0,2.77,0,.77,.18,Bs),s(0,2.85,0,.39,fn)),t===12||t===13||t===14)for(let r=0;r<14;r++)s(.69*Math.sin(r*ke/14),2.64,.69*Math.cos(r*ke/14),t===14?.28:.105,t===13?10984703:ri[r%6]);if(t===15||t===16){i(1,.46,0,.74,.8,.67,t===15?En:jn);for(let r of[-1,1])i(1+.15*r,.58,.35,.09,.12,.08,At);for(let r=0;r<3;r++)i(1,.91-r*.2,-.25*r,.2,.22,.23,Ve)}if(t===17&&(i(.69,2.3,0,.035,3,.035,xt),s(.69,3.85,0,.84,jn)),t===18)for(let r=0;r<7;r++)i(0,1.28-r*.19,-.42-r*.05,.82+r*.12,.24,.13,r===6?Ve:Bs)};var Fe=null,Ke=matchMedia("(prefers-reduced-motion: reduce)").matches,Us,di=!1,ro=innerWidth<750?"Medium":"High",Bo=0,un=Qt("arcade"),sf=e=>Math.max(0,Math.min(1,e)),ae=e=>sf(e)**2*(3-2*sf(e)),Jo=e=>e.x+e.w>he.left&&e.x-e.w<he.right&&-.6*(e.z+e.d)-1<he.top&&-.6*(e.z-e.d)+8>he.bottom;window.loadZones=(e,t)=>{e-t/2<-103&&uo()};function pr(e=440,t=.12){if(!oo||!di||!Us||document.hidden||!ho)return;let n=Us.createOscillator(),i=Us.createGain(),s=Us.currentTime;n.type="sine",n.frequency.value=e,i.gain.setValueAtTime(.047*oo,s),i.gain.exponentialRampToValueAtTime(1e-4,s+t),n.connect(i),i.connect(Us.destination),n.start(),n.stop(s+t)}function Bd(){di=!di,di?(Us??=new AudioContext,Us.resume(),pr()):Us?.suspend()}function Wt(e,t,n){let i=add(e,"button",t);return i.onclick=n,i}function Hx(e){ro=e,window.detailRatio={High:1.65,Medium:1.1,Low:.78}[e],window.frameMS={High:33,Medium:50,Low:67}[e],us()}Qt("settings").onclick=()=>{openPanel(),add(content,"h2","Play settings"),Zx(content);for(let e of["High","Medium","Low"])Wt(content,e,()=>{Hx(e),dialog.close()},"chip").className="chip";Wt(content,"Sound \xB7 "+(di?"On":"Off"),()=>{Bd(),dialog.close()}).className="chip",Wt(content,"Reduce motion \xB7 "+(Ke?"On":"Off"),()=>{Ke=!Ke,dialog.close()}).className="chip"};function $o(e){e.body.rotation.set(0,0,0),e.body.scale.setScalar(e.profile.manager?1.78:1.5);for(let t of[...e.legs,...e.arms])t.rotation.set(0,0,0);e.poseY=0,e.body.position.set(0,0,0)}function gf(e){if(!e.play)return;let t=e.play,n=sn[t.id];if(n.players=n.players.filter(i=>i!==e),t.id!=="space"&&n.x<-170){let i=vn.filter(s=>s.x<-168&&!s.owner).sort((s,r)=>Math.abs(s.x-n.x)-Math.abs(r.x-n.x))[0];i&&(e.cell.owner=null,e.cell=i,i.owner=e)}t.heart?.remove(),t.props.removeFromParent(),e.root.quaternion.identity(),e.play=null,$o(e),e.action="idle",e.wait=22,e.root.position.set(e.cell.x,pi(e.cell.x,e.cell.z),e.cell.z),n.players.length||(n.running=!1,n.t=0,n.selected=null,n.grabTime=null,n.holding=null,Fn===n&&(Fn=null)),n.winner===e&&(n.winner=null),n.holding===e&&(n.holding=null,n.grabTime=null),Fe===n&&Vi()}function Gx(e,t,n=!1){uo();let i=sn[t];if(e.play?.id===t){i.selected=e,ao(t);return}if(!n){ls("Wait for the next round or free a place");return}gf(e),as(e),e.next&&(e.next.owner=null,e.next=null),Object.assign(e,{manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:30}),e.icon.textContent="",$o(e);let s=e.play={id:t,phase:"Entering",transition:0,props:Dt(e.root,0,0,0),from:e.root.position.clone(),velocity:new Q,delay:i.t,rot:0};if((Math.abs(s.from.x-i.x)>i.w+6||Math.abs(s.from.z-i.z)>i.d+6)&&s.from.set(i.x,.2,i.z+Math.min(8,i.d)),t==="sumo"){let r=yn(s.props,0,1.18,0,1.36,15644801);r.scale.y=.89,wi(s.props,0,.85,0,1.27,.19,i.players.length?De:Vn).rotation.x=1.57}if(t==="cannon"){s.chute=Dt(s.props,0,5,0);for(let r=-3;r<=3;r++){let a=r*.38;at(s.chute,Math.sin(a)*2,Math.cos(a)*2,0,.92,.49,2.2,ri[r+3]||De).rotation.z=-a}for(let r of[-1,1])mn(s.chute,oe(r*2,.85,0),oe(r*.48,-3,0),.057,xt)}t==="fans"&&(s.heart=add(ue,"span","\u2665","heart")),i.players.length||(i.t=0,i.changed=0,i.blown=void 0,i.turn=0,i.mode=0,i.grabTime=null,i.hookX=0,i.caught=null),i.players.push(e),i.selected=e,s.slot=Array.from({length:i.cap},(r,a)=>a).find(r=>!i.players.some(a=>a.play.slot===r)),!n&&(pn=null,ll=null,jt.classList.remove("choosing"),an(),ao(t,!Jo(i)),i.running&&ra(i),pr(530),ls(e.name+" \xB7 "+i.title),Qe(0))}window.joinPlay=(e,t)=>{e===ne()&&Jn(t)};function Vd(e,t){if(!(e>-102||!xl))return Object.values(sn).filter(n=>Math.abs(e-n.x)<=n.w+.5&&t>=n.z-n.d-3&&t<=n.z+n.d).sort((n,i)=>Math.hypot(e-n.x,t-n.z)-Math.hypot(e-i.x,t-i.z))[0]}window.dropPlay=(e,t,n,i)=>{if(i.dest)return!1;let s=Vd(t,n);return s?(window.joinPlay(e,s.id),!0):!1};window.inspectPlay=e=>{let t=ue.getBoundingClientRect(),n=he.left+(e.clientX-t.left)/t.width*(he.right-he.left),i=(-.8-he.top+(e.clientY-t.top)/t.height*(he.top-he.bottom))/.6,s=Vd(n,i);s&&Jn(s.id)};var Wx=Qt("go").onchange;for(let e of Object.values(sn))Qt("go").add(new Option(e.title,"play-"+e.id));Qt("go").onchange=e=>{if(!e.target.value.startsWith("play-"))return Wx(e);let t=e.target.value.slice(5);e.target.selectedIndex=0,Jn(t)};var Xx=()=>Je.filter(e=>Bt.born(Bt.uid(e))).map(e=>e.name).join(" & "),Go=[];function Gs(e,t,n,i,s,r){if(!Ke)for(let a=0;a<s/(ro==="High"?1:ro==="Medium"?2:4)&&Go.length<90;a++){let o=at(e.root,t,n,i,.18,.27,.1,r??ri[a%6],0);Go.push({m:o,s:e,v:oe(Math.random()*8-4,3+Math.random()*5,Math.random()*6-3),life:.9})}}function qx(e){let t=e.grabTime==null?-1:e.t-e.grabTime;t>=1&&!e.holding&&t<1.6&&(e.holding=e.players.find((a,o)=>Math.abs(o*2-3-e.hookStart)<.85));let n=ae((t-2)/1.2),i=t<0?e.hookX||0:e.hookStart*(1-n)+4*n,s=4*n,r=6.5-2.08*(ae(t)-ae(t-1))+ae(t-1)-3.25*ae(t-3.2);if(e.hook.position.set(i,r,s),e.wire.position.set(i,(8+r)/2,s),e.wire.scale.y=8-r,t>=4.22){let a=e.holding;e.holding=null,e.grabTime=null,a?Gs(e,4,2,4,18):ls("Try lining up the claw above a colleague")}}window.animateZone=e=>{if(Bo+=e,Yx(e),!!xl){for(let t of Object.values(sn)){if(!Jo(t)&&!t.running&&!t.room?.start)continue;let n=t.t;Xd(t);for(let i of t.anim)i(t.players.length?t.t:Ke?0:Bo);if(t.keys)for(let i of t.keys)i.position.y=.81,i.material=Sn[xt];if(t.flames&&(t.lastCheck==null||Bo-t.lastCheck>10)&&(t.lastBirthday=Xx(),t.lastCheck=Bo,t.label.textContent=t.lastBirthday?"Happy birthday \xB7 "+t.lastBirthday:t.title),t.flames)for(let i of t.flames)i.visible=!(t.t-t.blown<4);t.id==="claw"&&qx(t),Fe===t&&t.running&&["run","disco","space"].includes(t.id)&&Math.floor(n*2)!==Math.floor(t.t*2)&&pr([220,330,440,277,370,330,494,415][Math.floor(t.t*2)%8],.23),jx(t,n)}for(let t=Go.length-1;t>=0;t--){let n=Go[t];if((n.life-=e)<=0||!Jo(n.s)){n.m.removeFromParent(),Go.splice(t,1);continue}n.v.y-=14*e,n.m.position.addScaledVector(n.v,e),n.m.rotation.z+=e*7}}};window.animatePlayer=(e,t)=>{let n=e.play;if(!n)return;let i=sn[n.id],s=i.players.indexOf(e),r=e.body,a=e.root.position;if(n.phase==="Exiting"){let b=ae((n.transition+=t)*2.8);a.copy(n.from),a.z+=b*2,a.y+=Math.sin(b*Math.PI),n.size=1-b,b>=1&&gf(e);return}if(n.heart&&!Jo(i)&&(n.heart.hidden=!0),!Jo(i)&&!i.running&&n.phase!=="Entering")return;let o=i.t,l=o+s*1.47,c=s%2?1:-1,f=i.players.length,h=0,u=0,p=0,m=0,y=0,g=0,d=0,x=.15,_=0,{sin:v,cos:k,abs:P,PI:F}=Math;switch(n.size=1,i.id){case"racer":case"raft":case"spiral":case"mega":case"ufo":[h,u,p,m,y,g,x,d]=zx(i,e,n.slot);break;case"mystery":h=(n.slot-2.5)*2.38,p=6.1,u=.22,x=i.running?1.1:.32;break;case"run":{let b=o-8*(i.running?n.order:s);if(u=.82,p=-7,h=c*3.12,p+=Math.floor(s/2)*3.2,b>=0&&b<8){let N=ae(b/.48)-ae((b-7.52)/.48);h=h*(1-N)+.24*v(b*5),p=p*(1-N)+N*(-7+14*(ae(b/3)-ae((b-5)/3)));let et=b>3&&b<5;y=F*2*ae((b-3)/1.6)+F*ae((b-4.7)/.45)-F*ae((b-7.5)/.5),g=et?.21*v(b*4):.09*v(b*6),d=et?.18:.57*v(b*9),x=et?1.28:.22,u+=.1*P(v(b*9))}let S=ae((o-(i.room?.count||f)*8)/1.3)-ae((o-(i.room?.count||f)*8-3)/1.4);h=h*1.28*(1-S)+(s%4-1.5)*2*S,p=p*1.18*(1-S)+(7-Math.floor(s/4)*3)*S,m=S*.6*v((o-f*8)*2),x+=S;break}case"fans":p=s*3-9,u=1.14,y=1.2,d=1.35,x=1.3,_=.42*v(8*l),n.heart.hidden=v(l*2)<.1,An(n.heart,i.x,5+v(l*2),i.z+p);break;case"king":u=1.8,d=1.32,p=.45,x=.6,_=.52*v(o*4);break;case"disco":h=(s%5-(Math.min(f,5)-1)/2)*5,u=.55+.52*P(v(l*4)),p=Math.floor(s/5)*3.6-3.6,g=.27*v(l*4),y=n.mode===0?v(l*3):.35,x=1.7+v(l*3),d=.6*v(l*5),n.mode===1&&(h+=v(l*3)),n.mode===2&&(_=v(l*4));break;case"claw":h=s*2-3,u=1.4,e===i.holding&&(h=i.hook.position.x,u=i.hook.position.y-3,p=i.hook.position.z,g=.13*v(o*6));break;case"cake":{let b=(o*.48+s)%4,S=1-k(b*F/2);u=2+1.63*S+P(v(b*F))*.56,h=(4.8-S*1.63)*v(l),p=(4.8-S*1.63)*k(l),d=.3*v(o*6),x=1;break}case"keys":{let b=o*1.75+s*2,S=Math.floor(b)%12,N=b%1,et=i.keys[S],w=i.keys[(S+1)%12];h=et.position.x+(w.position.x-et.position.x)*ae(N),p=et.position.z+(w.position.z-et.position.z)*ae(N),u=1.04+2.24*v(N*F),N<.24&&(et.position.y=.62,et.material=Sn[ri[S%6]]||Sn[jn],n.key!==S&&(Fe===i&&i.running&&pr(260*2**(S/12)),n.key=S)),x=1;break}case"cannon":{let b=sf((o-5*(i.running?n.order:s))/5);h=-2+5*ae(b),u=2.7+9*v(b*F)-2.2*b,p=2-4*b,g=b<.5?-2*F*ae(b*2):.12*v(o*5),n.chute.visible=b>.5&&b<.99,x=2.3,i.running&&b>0&&b<.58&&t&&Gs(i,h,u,p,2,ri[Math.floor(o*12)%6]),b===0&&s&&(h=-4+2*(s%4),p=5+Math.floor(s/4)*2,u=.3,x=.25),b===1&&(h=3-s*.94,p=-3,x=.2);break}case"bounce":{let b=i.running?l*.65%1:0,S=v(b*F);h=c*(2+2.8*(1-k(l*.65*F))/2),p=s>1?1.8:-2.6,u=1.72+(P(h)-2)*.46+6*S,m=F*2*ae((b-.17)/.64),x=2*S;break}case"sumo":{let b=o%3;h=c*(f===1?2:1.21+2*P(k(o*F/3))),u=1.72,y=-c*1.47,g=f<2?0:-c*1.39*(ae((b-1.5)*3)-ae((b-2.1)*2)),x=1.35,f>1&&b>1.46&&b<1.55&&i.running&&t&&Gs(i,0,3,0,4,Ve);break}case"space":{s=n.slot,l=o*(.81+.016*s)+s*2.399;let b=l*.39+s*2.31;if(h=((s+3)%6-2.5)*7+3*v(b),p=((Math.floor(s/6)+2)%5-2)*5+2*k(b),u=5+2.6*v(b),g=.54*v(l)+l*.38,m=.33*k(l),x=1.24,y=.48*v(b),(n.mode===1||n.mode===2)&&(h=(s%6-(Math.min(f,6)-1)/2)*4,p=Math.floor(s/6)*5-10,g=m=0,u=.45+(n.mode===1?5*P(v(l*.89)):0),d=.28*v(l*4)),n.mode===3&&(x=1.5+v(l*4),d=.8*k(l*4),g=l*1.64,m=.44*v(l*2)),n.mode===4&&i.running){let S=(o-(i.changed||0)+s)%7,N=18*(1-ae(S/4));h=-19+N*k(S*3),p=8+N*.35*v(S*3),u=3+N*.46*v(S*3)+N*.36,g=S*4,n.size=1-ae(S-3),S>4&&(n.size=ae(S-4),h=19-20*ae((S-4)/3),p=8,u=3+6*v((S-4)*F/3))}if(n.mode===5){let[S,N,et,w]=i.planets[s%3];h=S+(w+3)*k(l),p=et+(w+3)*v(l),u=N+1+2*v(l),g=l}if((n.mode===2||!i.running)&&(h=(s%6-(Math.min(f,6)-1)/2)*4.2,p=Math.floor(s/6)*4-2,u=.6,g=m=y=0),h*=1.48,n.origin){let S=ae((o-i.changed)/1.1);h=h*S+(n.origin.x-i.x)*(1-S),u=u*S+n.origin.y*(1-S),p=p*S+(n.origin.z-i.z)*(1-S),S===1&&(n.origin=null)}if(i.running||(n.drift=null),!Ke&&i.running&&t){let S=oe(h,u,p);n.drift??=S.clone();let N=Math.min(t,.05);n.velocity.addScaledVector(S.sub(n.drift),N*92).multiplyScalar(Math.exp(-14*N)),n.drift.addScaledVector(n.velocity,N),n.mode!==4?(h=n.drift.x,u=n.drift.y,p=n.drift.z):n.drift.set(h,u,p)}else n.drift&&!Ke&&n.mode!==4&&(h=n.drift.x,u=n.drift.y,p=n.drift.z);break}}let B=On||Ke?1:ae((n.transition+=t)*2);n.phase=B<1?"Entering":i.running?"Playing":"Ready",a.set(i.x+h,u,i.z+p),B<1&&(a.lerp(n.from,1-B),a.y+=v(F*B)*1.3),r.position.y=(r.userData.lift||0)*(e.profile.manager?1.78:1.5),r.rotation.set(Ke?0:m,y,Ke?0:g);for(let b=0;b<2;b++){let S=b?-1:1;e.legs[b].rotation.x=d*(i.id==="fans"||i.id==="king"||i.id==="mega"||zd.includes(i.id)?-1:S),e.arms[b].rotation.x=-x+S*d*.36,e.arms[b].rotation.z=S*(.16+_)}};var zo=[];function Yx(e){if(e){for(let t=zo.length-1;t>=0;t--){let n=zo[t];n.scale.multiplyScalar(Math.exp(-3.5*e)),n.scale.x<.09&&(n.removeFromParent(),zo.splice(t,1))}if(!(Ke||ro==="Low"||zo.length>45))for(let t of Je){let n=t.body.userData.shoe;if(![9,10,14,17,19].includes(n)||t.hit.hidden||!t.next&&!(t.play?.id==="run"&&sn.run.running))continue;let i=t.root.position;if(!(t.lastPrint&&t.lastPrint.distanceTo(i)<.39)){t.lastPrint=i.clone();for(let s of[-1,1]){let r=n===17?ri[Math.floor(Bo*7)%6]:n===9?Ve:fn,a=at(we,i.x+s*.28,i.y+.04,i.z,.21,.042,.34,r,0);a.rotation.y=t.body.rotation.y,zo.push(a)}}}}}var oo=.65,Fn=null;function ao(e,t=!1){uo();let n=sn[e];Fe!==n&&(Fn=null),Fe=n,un.hidden=!1,n.running&&t?ra(n):t&&(document.body.classList.contains("mobileWorld")?je(n.x,2-n.z*.6,23):xf(n)),Vi()}function xf(e){je(e.x,(e.id==="mega"?6:3)-e.z*.6,Math.max(e.w*2.18,Ze*(e.d*1.32+10)),!0)}window.focusPlayerGame=e=>{if(e.play){let t=sn[e.play.id];t.selected=e,ao(t.id)}};window.changeZone=e=>{Fn=null,Fe=null,un.hidden=!0,e>=5&&e!==12&&uo()};window.unhookRide=()=>Fn=null;function ra(e){an(),e.view==="Overview"?xf(e):Fn=e}window.rideLens=e=>{if(!Fn?.selected?.play||!e)return;let t=Fn.selected.root.position,n=Ke?1:1-Math.exp(-e*5);Ie+=(t.x-Ie)*n,Xe+=(-.6*t.z+.8*t.y+1-Xe)*n,ce+=(68/Math.max(Fn.view==="Rider View"?11:19,Ze*(Fn.view==="Rider View"?8:13))-ce)*n,Cn(!1)};function jx(e,t){let n=e.t;if(e.id==="mystery"&&Vx(e),(e.ship||e.cars||e.paths)&&kx(e),!!e.running){if(e.id==="cannon"&&Math.floor(n/5)!==Math.floor(t/5)&&e.players[Math.floor(n/5)]&&(e.selected=e.players[Math.floor(n/5)],Fe===e&&Vi()),e.id==="run"){let i=Math.floor(n/8);if(i<e.players.length&&n%8>=3&&t%8<3)for(let s of[-1,1])Gs(e,s*3,2,8,25,Ve);i<e.players.length&&Math.floor(t/8)!==i&&(e.selected=e.players[i],Fe===e&&Vi())}Fe===e&&e.running&&t<.4&&n>=.4&&pr(330,.18),Fe===e&&zd.includes(e.id)&&Math.floor(t)!==Math.floor(n)&&n<=4&&pr(360+n*115)}}var Hd=matchMedia("(max-width: 780px), (max-width: 990px) and (max-height: 550px)"),yl=localStorage.getItem("odd.layout")||"Auto Detect";function Zx(e){let t=add(e,"input");t.type="range",t.min=0,t.max=100,t.value=oo*100,t.setAttribute("aria-label","Volume"),t.oninput=()=>oo=t.value/100,add(e,"h3","Display");for(let n of["Auto Detect","Desktop Mode","Mobile Mode"])Wt(e,(n===yl?"\u2713 ":"")+n,()=>{yl=n,localStorage.setItem("odd.layout",n),dialog.close(),yf()}).className="chip"}function yf(){let e=yl==="Mobile Mode"||yl==="Auto Detect"&&Hd.matches;document.body.classList.toggle("mobileWorld",e),e&&!Fe&&(ce=68/23),us()}function Jx(e){let t=Je.find(i=>Bt.uid(i)===Bt.current());if(!t)return Qt("mine").click();let n=t.root.position;an(),fo=t,je(n.x,-.6*n.z+.8*n.y+1.4,18),e&&(jo++,rn=t,ce=68/18,hs(1),Qe(0))}function Gd(){openPanel(),add(content,"h2","Explore");for(let e of mf)Wt(content,e[0],()=>{dialog.close(),Qt("office").scrollIntoView(),Nd(e)}).className="chip";add(content,"h3","Map views"),Wt(content,"Reset to Office",()=>{dialog.close(),Qt("reset").click(),Qt("office").scrollIntoView()}).className="chip";for(let e of bn.querySelectorAll(".districts button"))Wt(content,e.textContent,()=>{dialog.close(),e.click(),e.dataset.zone!=null&&Qt("office").scrollIntoView()}).className="chip";add(content,"h3","Little Japan");for(let[e,[t,,n,i]]of Object.entries(Ai))Wt(content,t,()=>{dialog.close(),Qt("office").scrollIntoView(),je(n,1-i*.6,27,!0)}).className="chip";for(let[e,t,n]of wl.filter(([,i])=>typeof i=="number").slice(-9))Wt(content,e,()=>{dialog.close();let i=ne();i?sa(i,{dest:{x:t,z:n}}):je(t,-n*.6,52)}).className="chip";Wt(content,"Shops",vf).className="chip",add(content,"h3","Play together");for(let e of Object.keys(cs))Wt(content,cs[e],()=>{dialog.close(),Sl(e)}).className="chip";for(let e of Object.values(sn))Wt(content,e.title,()=>{dialog.close(),Qt("office").scrollIntoView(),Jn(e.id)}).className="chip"}var _f=add(bn,"div","","worldDock"),Tl=add(bn,"div","","worldQuick");bn.prepend(Tl);for(let[e,t]of[["World",Gd],["Profile",()=>Qt("mine").click()],["Backpack",()=>Bt.backpack()],["Chat",()=>Qt("mail").click()],["Feed",()=>Qt("feedBtn").click()]])Wt(_f,e,t);function $x(){an(),Ti(),ce=68/23,Cn()}for(let[e,t]of[["Reset",$x],["Shops",vf],["Follow Me",()=>Jx(!0)],["Find",()=>Qt("find").click()],["Options",()=>Qt("settings").click()]])Wt(Tl,e,t);Hd.onchange=yf;yf();for(let e of[un,_f,Tl]){let t;e.addEventListener("touchstart",n=>{let i=n.touches[0];t=n.touches.length===1&&n.target.closest("button")?{x:i.clientX,y:i.clientY,b:n.target.closest("button")}:null},{passive:!0}),e.addEventListener("touchend",n=>{let i=n.changedTouches[0],s=t;t=null,!(!s||n.touches.length||Math.hypot(s.x-i.clientX,s.y-i.clientY)>9||!s.b.isConnected)&&(n.preventDefault(),s.b.click())},{passive:!1})}var qe=Object.fromEntries(Object.entries(cs).map(([e,t])=>[e,{id:e,title:t,players:[],classic:!0,cap:_n.filter(n=>n.kind===e&&n.ride?.g).length}])),Ue=()=>Bt.current(),os=e=>Je.find(t=>Bt.uid(t)===e),ne=()=>Bt.member()?os(Ue()):null,_l=document.createElement("div");_l.id="invites";bn.before(_l);var Wd=0,rd=-1,od,ad="",ld=!1,Be=()=>Date.now()+Wd;function Xd(e){let t=e.room,n=e.running;e.running=!!t?.start&&Be()>=t.start&&(!t.end||Be()<t.end),e.t=e.running?(Be()-t.start)/1e3:0,!n&&e.running&&(e.id==="claw"&&(e.grabTime=0,e.hookStart=t.hook),e.id==="mystery"&&(e.winner=os(t.owner)),e.id==="cake"&&(e.blown=0,Gs(e,0,6,0,40)),e.id==="fans"&&Gs(e,0,4,1,21),Fe===e&&!e.classic&&(e.saved=[Ie,Xe,68/ce],ra(e),pr(550))),n&&!e.running&&(e.holding=null,e.grabTime=null,Fn===e&&(Fn=null))}function Kx(e){if(e.now<rd)return;rd=e.now,Wd=e.now-Date.now(),window.syncCarry?.(e),window.witchSync?.(e),window.twSync?.(e),window.jpSync?.(e);let t=new Map(e.rooms.map(i=>[i.id,i]));for(let i of Je){let s=Bt.uid(i),r=e.rooms.find(o=>o.seats.some(l=>l.uid===s)),a=e.moves[s];i.liveGate&&!r&&i.root.position.set(i.cell.x,.1,i.cell.z),i.liveGate=null,i.liveRoom=r?.id,i.play&&i.play.id!==r?.id&&gf(i),i.sharedSeat&&(i.sharedSeat.kind!==r?.id||!r.start||r.start>e.now)&&(["tuk","dino"].includes(i.sharedSeat.kind)&&(i.lastCab={x:i.sharedSeat.x,z:i.sharedSeat.z}),as(i),i.sharedSeat=null,$o(i),i.action="idle",i.wait=12,i.root.position.set(i.cell.x,.1,i.cell.z)),(r||i.manual)&&(i.parked=!1),!r&&a&&a.stamp!==i.walkStamp&&(i.walkStamp=a.stamp,a.exit||a.jump?of(i,a):(a.from&&of(i,{ride:a.from}),Cx(i,{...a}))),i.liveState=r?r.start&&r.start<=e.now?"Playing":"Waiting":a?.exit&&e.now-a.stamp<600?"Exiting":e.online.includes(s)?i.manual?"Walking":"Idle":"Offline"}for(let i of[...Object.values(sn),...Object.values(qe)]){let s=t.get(i.id);if(!s&&!i.room)continue;let r=s?.seats||[],a=[];for(let o of r){let l=os(o.uid);if(l)if(a.push(l),i.classic){let c=_n.filter(f=>f.kind===i.id&&f.ride?.g)[o.slot];!s.start||s.start>e.now?c&&(l.next&&(l.next.owner=null),as(l),Object.assign(l,{wait:10,next:null,path:[],manual:null,goal:null,action:"idle",leaving:!1,liveGate:c.gate}),$o(l)):c&&l.sharedSeat!==c&&(as(l),l.next&&(l.next.owner=null),Object.assign(l,{manual:null,next:null,path:[],goal:null,leaving:!1,action:i.id,sharedSeat:c,seat:c,boarded:!0}),c.owner=l)}else l.play||(pn===l&&(pn=null,jt.classList.remove("choosing")),Gx(l,i.id,!0)),Object.assign(l.play,{slot:o.slot,order:o.order,mode:o.mode,alienMode:o.alien}),i.room?.round!==s.round&&(l.play.drift=null,l.play.splashed=!1,l.play.origin=null)}i.room=s,i.players=a,i.selected=a.includes(ne())?ne():a[0],s?.start&&Object.assign(i,{col:s.col,row:s.row,hookX:s.hook}),Xd(i)}ny(),e.win&&od!==e.win.round&&(od=e.win.round,ld&&e.now-e.win.stamp<15e3&&Bt.sync().then(()=>{ne()&&Bt.toast("Mystery Collection \xB7 "+nf[e.win.pick])})),ld=!0,_l.replaceChildren();for(let i of e.invites){let s=add(_l,"div",(os(i.from)?.name||"A colleague")+" invited you to join "+(sn[i.game]||qe[i.game]).title+"! ");Wt(s,"JOIN",async()=>{await ve("accept",i.id)&&qd(i.game)}),Wt(s,"DECLINE",()=>ve("decline",i.id))}let n=JSON.stringify([Ue(),e.rooms,e.pairs]);(n!==ad||e.moves[Ue()]?.stamp===e.now)&&(ad=n,Vi(),Qe(0))}function qd(e){sn[e]?ao(e,!0):Sl(e)}async function ve(e,t="",n={},i=""){let s=Ue();try{let r=await Bt.rpc("arena",{id:t,to:i,data:{action:e,...n}});return s!==Ue()?void 0:(Kx(r),e==="invite"&&Bt.toast("Invitation sent"),(e==="join"||e==="accept"||e==="play")&&Ti(),["start","accept","join","play","move"].includes(e)&&On&&Qt("pause").click(),!0)}catch(r){["pulse","snapshot"].includes(e)?Fe&&(un.dataset.connection="offline"):Bt.toast(r.message)}}window.pullWorld=e=>ve(e&&Bt.member()?"pulse":"snapshot");setInterval(()=>{document.hidden||window.pullWorld(!0)},24e3);document.addEventListener("visibilitychange",()=>{document.hidden||window.pullWorld(!0)});setInterval(()=>{document.hidden||(!Bt.member()||!window.socketReady?.())&&window.pullWorld()},5e3);function Qx(e){openPanel(),add(content,"small",e.title),add(content,"h2","Invite to play");let t=add(content,"input");t.placeholder="Search colleagues";let n=add(content,"div");n.id="results",t.oninput=()=>{n.replaceChildren();for(let i of Je)if(i!==ne()&&i.name.toLowerCase().includes(t.value.toLowerCase())){let s=Wt(n,i.name+(i.liveRoom?" \xB7 Busy":" \xB7 Invite"),()=>{dialog.close(),ve("invite",e.id,{},Bt.uid(i))});s.disabled=!!i.liveRoom}},t.oninput()}function Vi(){let e=Fe;if(!e||un.hidden)return;let t=e.room,n=t?.seats.find(o=>o.uid===Ue()),i=!!n&&t.seats[0]===n,s=(o,l)=>Wt(un,o,l);function r(o,l,c,f){let h=add(un,"select");h.setAttribute("aria-label",o),l.forEach((u,p)=>h.add(new Option(u,p))),h.value=c,h.onchange=()=>f(+h.value)}un.replaceChildren(),e.status=add(un,"strong"),Yd(e);let a=ne()?.liveRoom;if(!Bt.member())add(un,"span","Spectating \xB7 Use your personal link to join");else if(!n)a?s("Back to my ride",()=>qd(a)):s("Play",()=>Jn(e.id));else{if(i&&!t.start){if(["claw","mystery"].includes(e.id))for(let[o,l,c]of[["\u2190",-1,0],["\u2192",1,0],["\u2191",0,-1],["\u2193",0,1]])c&&e.id==="claw"||s(o,()=>{e.col=Wh((e.col||0)+l,2),e.row=Wh((e.row||0)+c,1),e.hookX=Wh((e.hookX||0)+l,4),Qe(0)});s(["claw","mystery"].includes(e.id)?"GRAB!":"Play",()=>ve("start",e.id,{round:t.round,col:e.col,row:e.row,hook:e.hookX})).className="startPlay"}else(!t.start||e.id==="mystery")&&add(un,"span","Queue \xB7 "+(t.seats.indexOf(n)+1));e.players.length<e.cap&&s("Invite",()=>Qx(e)),(e.id==="space"||e.id==="disco")&&r("Movement",e.id==="space"?["Zero Gravity","Moon Gravity","Normal Gravity","Space Dance","Black Hole","Planet Orbit"]:["Twist","Shuffle","Wave"],n.mode,o=>ve("mode",e.id,{mode:o})),e.id==="ufo"&&(s(e.inside?"Exterior":"Interior",()=>{e.inside=!e.inside,Vi(),Qe(0)}),s("Alien "+(n.alien?"\u2713":""),()=>ve("mode",e.id,{mode:0,alien:!n.alien,transfer:n.transfer})),s(n.transfer?"Return to ground":"To Zero Gravity",()=>ve("mode",e.id,{mode:0,alien:n.alien,transfer:!n.transfer}))),e.id==="space"&&s("Catch a prop",()=>{let o=ne(),l=e.props[o.play.slot%e.props.length];l.userData.fly=o,l.userData.until=e.t+3}),e.id==="disco"&&s("Lights",()=>{e.theme=(e.theme+1)%3,Qe(0)}),e.id==="mystery"&&s("Collection",()=>window.mysteryShelf(ne()))}if(!e.classic){let o=["Follow","Overview","Rider View"];r("Camera",o,Math.max(0,o.indexOf(e.view)),l=>{e.view=o[l],ra(e)})}s(di?"Mute":"Sound",()=>{Bd(),Vi()}),s("\xD7",()=>{Fe=null,Fn=null,un.hidden=!0})}function Yd(e){let t=e.room,n=Math.ceil((t?.start-Be())/1e3),i=e.title+" \xB7 "+(n>0?"Starting in "+n:t?.start?"Playing":"Ready")+" \xB7 "+e.players.length+"/"+e.cap;e.status&&e.status.textContent!==i&&(e.status.textContent=i)}setInterval(()=>{Fe&&Yd(Fe);for(let e of Object.values(qe))e.room?.start&&!e.running&&Be()>=e.room.start&&(e.running=!0,window.pullWorld())},300);window.parkTime=()=>Be()/1e3;function vf(){openPanel(),add(content,"h2","Shopping District"),window.shopNames.forEach((e,t)=>Wt(content,e,()=>Bt.storeView(t)).className="chip")}Qt("shops").onclick=vf;document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&bn.contains(dialog)&&document.body.append(dialog)});function rf(){let e=ne();if(!e)return Qt("mine").click();an(),fo=e,rn=e,si=!0;let t=e.root.position;Ie=t.x,Xe=-.6*t.z+.8*t.y+1.35,ce=68/(document.body.classList.contains("mobileWorld")?16:26),Qt("follow").textContent="Follow \u2713",Qt("follow").setAttribute("aria-pressed","true"),Cn(),e.tag.animate?.([{outline:"3px solid #ffce62"},{outline:"3px solid transparent"}],{duration:1100})}var ty=Wt(jt,"Find me",rf);ty.id="findMeNow";var Ko=Wt(jt,"Leave \xB7 \u96E2\u958B",()=>{let e=ne()?.liveRoom;e&&ve("leave",e)});Ko.id="quitRide";Ko.hidden=!0;var Qr,qh=!1;function ey(e){let t={x:e.clientX,y:e.clientY,t:performance.now()};if(Qr&&t.t-Qr.t<440&&Math.hypot(t.x-Qr.x,t.y-Qr.y)<19){Qr=null;let n=ne();n&&sa(n,{walk:!0,clientX:e.clientX,clientY:e.clientY})}else Qr=t}function ny(){let e=ne()?.liveRoom;Ko.hidden=!e||!!Ai[e]||!!(window.twSite?.(e)||window.witchSite?.(e)),gr(),e?Ai[e]||window.twSite?.(e)||window.witchSite?.(e)?(un.hidden=!0,Fe=null,Fn=null):Fe&&Fe.id!==e&&(sn[e]?ao(e):(Fe=qe[e],un.hidden=!1,Vi())):Fe?.mine&&(Fe.mine=!1,Fe=null,un.hidden=!0,Fn=null),e&&Fe&&(Fe.mine=!0)}async function Jn(e,t){let n=ne(),i=sn[e]||qe[e];if(!n)return sn[e]?ao(e,!0):(Fe=i,un.hidden=!1,Vi()),Bt.toast("Open your personal link to play");if(!qh&&!(n.liveRoom&&n.liveRoom!==e&&!confirm("Leave your current activity?"))){qh=!0;try{if(Ti(),an(),sn[e]&&uo(),e==="tuk"&&t==null&&(t=_n.filter(s=>s.kind==="tuk"&&s.ride?.g).map((s,r)=>({i:r,d:Math.hypot(s.x-Ie,s.z+Xe/.6)})).sort((s,r)=>s.d-r.d)[0]?.i),!await ve("play",e,{slot:t}))return;Fe=i,i.mine=!0,un.hidden=!0,gr(),i.classic?(rn=n,ce=68/(document.body.classList.contains("mobileWorld")?21:44),hs(1),Cn()):(xf(i),i.running&&ra(i)),Qe(0)}finally{qh=!1}}}var El={dino:[136,4],ship:[-84,4],cars:[-53,25],pool:[-84,25],coaster:[-51,4],boat:[0,fs(0)-2],tuk:[136,6]};function of(e,t){let n=sn[t.ride],i=t.landing?[92,103]:El[t.ride]||(n?[n.x,Math.min(n.z+n.d+1,n.x<-170?75:73)]:[t.x,t.z]),s=["tuk","dino"].includes(t.ride)&&e.lastCab?{...e.lastCab,z:e.lastCab.z+2.8}:{x:i[0],z:i[1]};n&&uo(),e.next&&(e.next.owner=null),as(e),e.cell.owner=null;let r=vn.filter(o=>!o.owner&&!o.station).sort((o,l)=>Un(o,s)-Un(l,s))[0];r.owner=e,Object.assign(e,{cell:r,manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:300,parked:!0,angle:0}),$o(e),e.root.quaternion.identity();let a=n?s:r;if(e.root.position.set(a.x,pi(a.x,a.z),a.z),e===ne()){if(an(),pn=null,fo=e,t.jump&&e.pendingDrop&&Un(e.pendingDrop,t)<.01){Qe(0);return}Ie=a.x,Xe=1.4-a.z*.6,ce=68/(document.body.classList.contains("mobileWorld")?22:46),Cn(!1),Qe(0)}}var iy={dino:"Ride",pool:"Swim",boat:"Board",tuk:"Ride",mystery:"Grab!",claw:"Grab!",disco:"Dance",run:"Walk",fans:"Cheer",king:"Sit",cannon:"Fire!",bounce:"Jump",space:"Float",cake:"Celebrate",keys:"Play",sumo:"Battle",racer:"Slide",spiral:"Slide",raft:"Slide",ufo:"Fly"};window.positionRide=e=>{let t=e.node.dataset.ride||e.node.dataset.play;if(!t)return!1;if(!e.strip){let r=e.strip=add(ue,"div","","rideStrip");r.dataset.facility=t,r.append(e.node),e.startBtn=Wt(r,iy[t]||"Start Ride",()=>Jn(t)),e.startBtn.className="rideStart",e.more=Wt(r,"\xB7\xB7\xB7",()=>{Fe=sn[t]||qe[t],un.hidden=!un.hidden,Vi()}),e.more.setAttribute("aria-label","Ride options"),e.more.className="rideOptions"}let n=e.strip,i=ne()?.liveRoom===t;e.on!==i&&(e.on=i,n.classList.toggle("inRide",i),e.more.hidden=!i,e.startBtn.hidden=i,i&&(n.insertBefore(Ko,e.more),Ko.hidden=!1));let s=qe[t]||sn[t];if(s){let r=s.players.length+"/"+s.cap;e.count!==r&&(e.count=r,e.node.title=s.title+" \xB7 "+r,e.node.dataset.seats=r)}if(An(n,e.x,e.y,e.z),i){let[r,a]=mi(e.x,e.y,e.z);n.style.left="clamp(min(48%, 144px), "+r+"%, max(52%, 100% - 144px))",n.style.top="clamp(34px, "+a+"%, 100% - 82px)"}return!0};gr();{let c=function(f){if(!s||!r||o&&Ke)return;o=Ke,a+=f,i.clearRect(0,0,s,r),i.lineCap="round";let h=Math.min(76,r*.32,s*.125);for(let u=0;u<2;u++){let p=o?.68:a+(u?1.94:.38),m=Math.floor(p/3.1),y=p%3.1;if(y>2.48)continue;let g=.14+.065*(1+Math.sin(m*4.1+u)),d=s*(u?1-g:g),x=r*(.39+.065*Math.cos(m*3+u)),_=l[(m*3+u)%l.length];if(i.shadowColor="#572323",i.shadowBlur=2,y<.42){let F=y/.42;i.strokeStyle="#fff0a3",i.lineWidth=2,i.beginPath(),i.moveTo(d,x+(1-F)*r*.54),i.lineTo(d,x+(1-F)*r*.54+12),i.stroke();continue}let v=(y-.42)/2.06,k=h*(1-(1-v)**3),P=ro==="Low"?18:32;for(let F=0;F<P;F++){let B=F*Math.PI*2/P+m*.56,b=F%2?1:.68,S=Math.cos(B)*b,N=Math.sin(B)*b,et=d+k*S,w=x+k*N+v*v*h*.62;i.globalAlpha=Math.min(1,(1-v)*1.65),i.strokeStyle=F%3?_:"#fff3bc",i.lineWidth=F%2?2.5:1.7,i.beginPath(),i.moveTo(et,w),i.lineTo(et-S*k*.22,w-N*k*.22-v*4),i.stroke(),i.fillStyle="#fff9d9",i.fillRect(et-1,w-1,2.6,2.6),F%4===0&&v>.18&&(i.globalAlpha*=.6+.4*Math.sin(F+v*19),i.fillRect(et-4,w,9,1.5),i.fillRect(et,w-4,1.5,9))}i.globalAlpha=1}},e=add(jt,"div","","festiveSky"),t=add(e,"canvas");t.setAttribute("aria-hidden","true");let n=add(e,"div","","yearRibbon");n.innerHTML='<i aria-hidden="true">\u2726</i> Happy New Year <b>2027</b> <i aria-hidden="true">\u2726</i>';let i=t.getContext("2d"),s=0,r=0,a=0,o=!1;new ResizeObserver(()=>{s=t.clientWidth,r=t.clientHeight;let f=Math.min(1.6,devicePixelRatio);t.width=Math.round(s*f),t.height=Math.round(r*f),i.setTransform(f,0,0,f,0,0),o=!1,c(0)}).observe(t);let l=["#ffc242","#ff547c","#4dfaea","#ffa041","#b995ff"];window.newYearFrame=c}var jd={},Zd=["Maneki-neko","Sakura crown","Kitsune mask","Indigo yukata","Samurai crest","Matsuri coat","Fuji cap","Daruma","Paper lantern","Petal wings","Firefly halo","Sushi buddy","Ramen hat"],sy=[["\u5927\u5409","Great Blessing","Your kindness will come back to you twice over."],["\u4E2D\u5409","Middle Blessing","A small detour brings a welcome surprise."],["\u5C0F\u5409","Small Blessing","A shared snack will brighten your afternoon."],["\u5409","Blessing","Someone will remember your thoughtful words."],["\u672B\u5409","Future Blessing","Give a good idea one more day to bloom."]],Vs={},cd="",so=!0,Wo="Auto",Yh=!1,Al=add(jt,"div","","jpTitle");add(Al,"strong","LITTLE JAPAN");add(Al,"span","The Land of Surprises");var ry=Wt(Al,"Auto",()=>{Wo={Auto:"Day",Day:"Night",Night:"Auto"}[Wo],ry.textContent=Wo,Qe(0)}),jh=add(jt,"div","","jpTimer");function Mf(){openPanel(),add(content,"small","LITTLE JAPAN \u2022 GACHAPON"),add(content,"h2","Japan Collection");let e=Bt.all("japan").filter(n=>n.author===Ue());add(content,"p",e.length+" / 13 \xB7 Collect all thirteen keepsakes.");let t=add(content,"div","","jpList");Zd.forEach((n,i)=>add(t,"div",(e.some(s=>s.data.pick===i)?"\u{1F381}  ":"\u25CB  ")+n))}window.japanShelf=Mf;function Jd(e,t){if(openPanel(),add(content,"small",e==="fortune"?"\u4ECA\u65E5\u306E\u904B\u52E2  /  BANGKOK TIME":"LITTLE JAPAN \u2022 GACHAPON"),e==="fortune"){let[n,i,s]=sy[t];add(content,"div",n,"jpPaper"),add(content,"h2",i),add(content,"p",s)}else add(content,"div",["\u{1F408}","\u{1F338}","\u{1F98A}","\u{1F458}","\u2694\uFE0F","\u{1F3EE}","\u{1F5FB}","\u{1F38E}","\u{1F3EE}","\u{1FABD}","\u2728","\u{1F363}","\u{1F35C}"][t],"jpPaper"),add(content,"h2",Zd[t]),Wt(content,"Japan Collection",Mf).className="chip";Wt(content,"Back to Japan",()=>dialog.close()).className="chip"}window.jpSync=e=>{Vs=e,pl=(e.storm||0)+12e3;for(let t of["fortune","japanWin"]){let n=e[t];n&&n.at>e.now-7e3&&cd!==n.at&&!dialog.open&&(cd=n.at,Jd(t,n.pick),t==="japanWin"&&Bt.sync())}};function oy(){openPanel(),add(content,"small","\u9B54\u6CD5\u3089\u30FC\u3081\u3093 \u2022 30 SECOND TRANSFORMATIONS"),add(content,"h2","Magical Ramen Shop"),["Tonkotsu","Spicy Miso","Shoyu"].forEach((t,n)=>{let i=Wt(content,"",()=>{dialog.close(),$d("ramen",n)});i.className="jpDish";let s=add(i,"canvas");s.width=160,s.height=128;let r=s.getContext("2d");function a(l,c,f,h,u){r.fillStyle=u,r.beginPath(),r.ellipse(l,c,f,h,0,0,Math.PI*2),r.fill()}a(80,78,62,43,["#294564","#8b3132","#463327"][n]),a(80,59,69,46,"#f9ebd7"),a(80,58,63,40,["#eaba7b","#cb4c21","#9e542c"][n]);for(let l=0;l<8;l++)r.strokeStyle="#ffdc86",r.lineWidth=3,r.beginPath(),r.moveTo(32,44+l*4),r.bezierCurveTo(52,12+l*6,81,90+l*2,127,38+l*5),r.stroke();for(let l=0;l<=n;l++)a(46+24*l,44,17,14,"#f6b3a0"),a(46+24*l,44,11,9,"#ab5847");a(106,68,21,16,"#fff6d9"),a(107,68,11,10,"#ffa229");for(let l=0;l<9;l++)a(42+l*4,70+Math.sin(l)*6,4,3,n===1?"#a71914":"#54813d");let o=add(i,"span");add(o,"strong",t+" Ramen"),add(o,"small",["Creamy broth \xB7 Bouncy mochi","Chilli and miso \xB7 Fiery cheeks","Soy broth \xB7 Sumo swagger"][n])})}async function $d(e,t){let n=ne();if(!n)return Bt.toast("Use your personal link to play.");if(!Yh){if(e==="taiko"&&bf(),e==="fortune"&&Vs.fortune?.day===new Date(Be()+252e5).toISOString().slice(0,10))return Jd(e,Vs.fortune.pick);if(e==="ramen"&&t==null)return oy();if(n.liveRoom!==e){Yh=!0;try{if(n.liveRoom&&(!confirm("Leave your current activity?")||!await ve("leave",n.liveRoom)))return;if(await ve("play",e,{item:t,turn:e==="capsule"?crypto.randomUUID():void 0})){let[,,i,s]=Ai[e];Fe=null,un.hidden=!0,e==="bullet"?(an(),rn=n,si=!0,ce=68/Math.max(30,Ze*20),hs(1),Cn()):je(i,1.6-s*.6,Math.max(30,Ze*20),!0)}}finally{Yh=!1}}}}var ay=["Salmon","Tuna","Tamago","Shrimp","Cucumber","Wasabi","Matcha"],Oi,Ls=0,hd=0,hr;function bf(){!so||!window.AudioContext||(Oi??=new AudioContext,hr||(hr=Oi.createGain(),hr.connect(Oi.destination)),Oi.resume().catch(()=>{}))}function cl(e,t,n,i=!1,s=Oi.currentTime){let r=Oi.createOscillator(),a=Oi.createGain();r.type=i?"sine":"triangle",r.frequency.setValueAtTime(e,s),i&&r.frequency.exponentialRampToValueAtTime(52,s+.16),a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(n,s+.008),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(a),a.connect(hr),r.start(s),r.stop(s+t+.01)}function Kd(){if(!Oi)return;let e=so&&!On&&!document.hidden&&ho&&ne()?.liveRoom==="taiko"&&he.left<46&&he.right>24&&he.bottom<-53&&he.top>-74,t=Oi.currentTime;if(hr.gain.setTargetAtTime(e?oo:0,t,.018),!e){Ls=0,hd=0;return}Ls<t-.1&&(Ls=t+.02);let n=[392,440,523,659,587,523,440,0,392,523,587,784,659,587,523,440];for(;Ls<t+.12;){let i=hd++%16,s=n[i];s&&cl(s,.29,.12,!1,Ls),i%2===0&&(cl(i%4?138:196,.24,.17,!0,Ls),cl(i<8?196:261.63,.4,.07,!1,Ls)),Ls+=.21}}document.addEventListener("visibilitychange",()=>{document.hidden&&hr&&(hr.gain.value=0)});function Ds(e,t){ne()?.liveRoom===e&&(e==="taiko"&&so&&(bf(),Oi&&cl(217,.38,.62,!0)),ve("interact",e,{item:t}))}window.addEventListener("keydown",e=>{e.code==="Space"&&!e.repeat&&!dialog.open&&!e.target.closest("input,textarea,button,select,[contenteditable]")&&["taiko","dohyo"].includes(ne()?.liveRoom)&&(e.preventDefault(),Ds(ne().liveRoom))});for(let[e,[t,n,i,s,r]]of Object.entries(Ai)){qe[e]={id:e,title:t,classic:!0,players:[],cap:r},El[e]=[i,s+5];for(let u=0;u<r;u++)_n.push({kind:e,ride:{g:Dt(qn,i,0,s),h:0},gate:{x:i,z:s},x:i,z:s,height:.1});let a=add(ue,"div","","jpRow");a.dataset.jp=e;let o=add(a,"span"),l=Wt(a,n,()=>$d(e)),c=add(a,"div","","jpTools");l.className="jpStart";let f=Wt(a,"EXIT",()=>ve("leave",e));f.className="jpExit";let h=(u,p)=>Wt(c,u,p);if(e==="picnic"&&(h("Feed koi",()=>Ds(e,1)),h("Tea break",()=>Ds(e,2)),h("SAKURA STORM!",()=>Ds(e))),e==="taiko"){h("BEAT \u2022 Space",()=>Ds(e));let u=h("\u266B Music on",()=>{so=!so,bf(),Kd(),u.textContent=so?"\u266B Music on":"Music off"})}e==="dohyo"&&h("PUSH!",()=>Ds(e)),e==="sushi"&&ay.forEach((u,p)=>h(u,()=>Ds(e,p))),e==="capsule"&&(Wt(a,"Collection",Mf).className="jpShelf"),jd[e]={row:a,caption:o,start:l,tools:c,exit:f,x:i,z:s}}function ly(e){Kd();let t=he.bottom<-35&&he.left<60&&he.right>-60;(t||Object.keys(Ai).includes(ne()?.liveRoom))&&vx(),qn.visible=t,Al.hidden=Ie>58||!t||Xe>-42||!!Ai[ne()?.liveRoom],Kh=Wo==="Night"||Wo==="Auto"&&((new Date(Be()).getUTCHours()+7)%24>=18||(new Date(Be()).getUTCHours()+7)%24<6),jt.classList.toggle("jpNight",Kh&&Ie<58&&t&&Xe<-42);let n=Be(),i=ne(),s=Vs.forms?.[Ue()];if(jh.hidden=!(s?.end>n),jh.hidden||(jh.textContent=["Mochi","Spicy","Sumo"][s.flavour]+" \xB7 "+Math.ceil((s.end-n)/1e3)+"s"),!$h)return;if(t){Ke||(id+=e);for(let a of is)a(id)}let r=qe.bullet.room;(t||r)&&vd(r?Math.max(0,Math.min(1,(n-r.depart)/38e3)):0);for(let[a,o]of Object.entries(jd)){let{row:l,start:c,tools:f,caption:h,exit:u,x:p,z:m}=o,y=qe[a],g=y.room,d=g?.seats.find(B=>B.uid===Ue()),x=!!d,_=p,v=m+1;if(a==="bullet"&&x&&n>g.depart){let B=Ho[Math.floor(d.slot/2)];_=B.position.x,v=B.position.z+5}let[k,P]=mi(_,0,v),F=!t||k<0||k>100||P<0||P>105;if(l.hidden=!x&&(F||68/ce>158),x&&F&&(k=100,P=18),!l.hidden){let B=jt.clientHeight<430&&!x;B&&Xe<-58&&Xe>-66&&68/ce>=98&&(P=30+(m-91)*1.21),l.style.left="clamp(103px,"+k+"%,calc(100% - 103px))",l.style.top="clamp(4px,"+P+"%,calc(100% - "+(x&&a==="sushi"?225:x&&a==="picnic"?202:x?160:B?66:jt.clientWidth<700?156:105)+"px))",c.hidden=x,u.hidden=!x,f.hidden=!x||F,l.classList.toggle("jpActive",x);let b=y.players.length+"/"+y.cap;x&&(n<d.at?b="Arriving":a==="dohyo"?b=g.bell?g.winner?g.winner===d.uid?"Winner!":"Good match":n<g.bell?Math.ceil((g.bell-n)/1e3):"Push! "+g.score:"Waiting for a rival":a==="taiko"?b=(d.beats||0)+"/8 "+(Math.floor(n/420)%2?"\u25CF":"\u25CB"):a==="picnic"?b=pl-12e3>Math.max(d.feed||0,d.tea||0)&&n<pl?"Petal shower":n-d.tea<5e3&&d.tea>(d.feed||0)?"Matcha time":n-d.feed<5e3?"Koi feeding":"Picnic by the pond":a==="bullet"&&(b=n<g.depart?"Leaving in "+Math.ceil((g.depart-n)/1e3)+"s":["Festival","Hot springs","Shrine","Mt Fuji","Food Street","Station"][Math.min(5,Math.floor((n-g.depart)/6500))]+" \xB7 "+Math.max(0,Math.ceil((g.end-n)/1e3))+"s"));let S=y.title+" \xB7 "+b;h.textContent!==S&&(h.textContent=S)}if(g)for(let B of g.seats){let b=_n.find(W=>W.kind===a&&W.owner&&Bt.uid(W.owner)===B.uid)?.ride.g;if(!b)continue;let S=B.slot,N=(S-(y.cap-1)*.5)*3.6,et=0,w=.18;if(a==="ramen"&&(et=-1,w=.91),a==="sushi"&&(et=-1,w=.74),(a==="onsen"||a==="picnic")&&(N=(S%3-1)*4,et=Math.floor(S/3)*3-2,w=a==="onsen"?-.24:.35),a==="taiko"&&(N=(S-1.5)*4,et=-2,w=1,_d[S].rotation.z=n-B.beat<200?.13:0),a==="dohyo"&&(N=(S?1:-1)*2+(g.score||0)*1.58,et=-2,w=.88),a==="bullet"){let V=Ho[Math.floor(S/2)].localToWorld(oe(S%2?1.5:-1.5,.84,0));N=V.x-p,et=V.z-m,w=V.y,Ue()===B.uid&&n>=g.depart&&i.jpDepart!==g.depart&&(i.jpDepart=g.depart,rn=i)}let R=Math.max(0,Math.min(1,1+(n-B.at)/1800));b.position.set(p+N*R,.1+(w-.1)*R,m+5+(et-5)*R)}}}window.japanTick=ly;var cy=new jr(1,16,12);function Ui(e,t,n,i,s,r,a,o){let l=new ze(cy,Sn[o]??=new ii({color:o}));return l.position.set(t,n,i),l.scale.set(s,r,a),e.add(l),l}function hy(e,t){let n=Dt(e.root,0,0,0),i=(...o)=>Ui(n,...o),s=[16774630,15680821,15972235,3439764][t],r=i(0,.82,0,t===3?.55:.85,.75,.66,s);t===3&&(r.scale.z=.44);for(let o of[-1,1])i(o*.27,.18,.05,.225,.19,.27,t===3?2248821:s),i(o*(t===3?.51:.78),.95,.04,.2,.32,.22,s).rotation.z=o*.55,t===3&&(at(n,o*.15,1.16,.36,.1,.62,.09,xt).rotation.z=-o*.54);let a=Dt(n,0,.02,.07);for(let o of e.body.children.slice(4))o.visible&&o.name!=="garment"&&o.name!=="expression"&&o.position.y>1.33&&a.add(o.clone());for(let o of[-1,1])i(o*.17,1.61,.49,.055,t===3?.018:.065,.026,At),i(o*.294,1.5,.47,.096,.046,.023,16746627);if(i(0,1.465,.501,.096,t===1?.088:.039,.022,9647176),t===0&&(i(0,2.13,0,.25,.17,.24,16750373),i(.12,2.3,0,.13,.052,.082,En)),t===1)for(let o of[-1,1])at(n,o*.18,1.74,.49,.2,.043,.06,At).rotation.z=o*.36;return t===2&&(i(0,2.18,0,.27,.21,.26,At),i(0,.52,0,.85,.18,.681,2963803),at(n,0,.43,.652,.41,.53,.081,2963803)),t===3&&(at(n,0,2.18,0,.68,.18,.53,xt,.08),i(0,.79,0,.592,.14,.49,1519180)),n}function fy(e,t){let n=Dt(e.root,0,0,0);if(t==="ramen"){Ui(n,0,0,0,.66,.36,.63,xt),Ui(n,0,.18,0,.63,.14,.6,13930821);for(let i of[-1,1])at(n,.3+i*.092,.64,0,.05,1.26,.05,re).rotation.z=-.39}if(t==="picnic"&&(Ui(n,0,0,0,.32,.28,.32,xt),Ui(n,0,.21,0,.28,.05,.28,6394951)),t==="taiko")for(let i of[-1,1])at(n,i*.54,1.27,.64,.12,.12,1.34,re);if(t==="fortune"&&(at(n,0,1.1,.74,.52,.74,.52,re),at(n,0,1.64,.74,.12,.76,.13,xt)),t==="capsule")for(let i of[-1,1])Ui(n,0,0,0,.63,.36,.63,i<0?xt:15880039);if(t==="sushi"){at(n,0,0,0,.94,.36,.52,xt),at(n,0,.26,0,1.14,.23,.65,16740183);for(let i of[-1,1])Ui(n,i*.31,0,0,.112,.084,.04,16007730),Ui(n,i*.19,-.11,.05,.047,.13,.05,6413050)}return n}window.jpPose=e=>{let t=Be(),n=Bt.uid(e),i=Ai[e.liveRoom]?e.liveRoom:"",s=qe[i]?.room,r=s?.seats.find(h=>h.uid===n),a=Vs.forms?.[n],o=r?(t-r.at)/1e3:0,l=i==="onsen"?3:i==="dohyo"?2:i==="ramen"&&o>4?r.flavour:!i&&a?.end>t&&!e.play&&!e.seat?a.flavour:-1;l!==e.jpKind&&(e.jpSuit&&(e.jpSuit.removeFromParent(),e.jpSuit=null,e.body.visible=!0),e.jpKind=l,l>=0&&(e.jpSuit=hy(e,l),e.body.visible=!1)),e.jpID!==i&&(e.jpProp?.removeFromParent(),e.jpID=i,e.jpProp=i?fy(e,i):null,!i&&e.jpMarked&&(e.icon.textContent="",e.jpMarked=!1));let c="",f=Ke?0:gi;if(e.jpSuit){let h=e.jpSuit,u=e.next?1:.24,p=[5,11,6,2][l],m=Math.sin(f*p);h.scale.setScalar((e.profile.manager?1.64:1.43)*(i==="ramen"?Math.min(1,.65+(o-4)*.25):1)),h.rotation.y=i==="dohyo"?(r.slot?-1:1)*1.2:i?0:e.body.rotation.y,h.rotation.z=m*.14*u,h.position.y=Math.abs(m)*.19*u,l===1&&(c=Math.sin(f*4)>.47?"\u{1F525}":"\u{1F4A8}"),l===2&&e.next&&(c="\u{1F4A5}",h.position.x=.052*Math.sin(f*18)),l===3&&(h.position.y+=.19*Math.sin(f*2),c="\u2668")}if(r){let h=e.jpProp;if(h.visible=o>=0,o<0)e.legs[0].rotation.x=Math.sin(o*11)*.61,e.legs[1].rotation.x=-e.legs[0].rotation.x;else if(i==="ramen")h.position.set(0,1.43+.36*Math.sin(o*6),.83),h.rotation.x=.42*Math.sin(o*6),o<4&&(e.body.scale.x*=1+Math.max(0,o-1)*.14),e.arms[0].rotation.x=e.arms[1].rotation.x=-1.3-.38*Math.sin(o*6),c=o>4?"\u2728":"\u2668";else if(i==="fortune")e.body.rotation.x=.55*Math.abs(Math.sin(o*2)),h.rotation.z=.36*Math.sin(o*14),c="\u{1F38B}";else if(i==="capsule")h.position.set(0,1.14+Math.max(0,2-o*2),.9),h.rotation.y=o*5,h.children.forEach((u,p)=>u.position.y=(p?1:-1)*(.16+Math.max(0,o-2)*.62)),c=o>2?"\u{1F381}":"";else if(i==="sushi"){let u=(t-r.bite)/1e3;if(h.visible=u<1,h.visible&&(h.position.set(0,1.34+.47*u,.86),e.arms[0].rotation.x=-1.45),u<3&&r.food===5)h.visible=!0,h.children.forEach((p,m)=>p.visible=m>1),h.position.set(0,1.59,.56);else for(let[p,m]of h.children.entries())m.visible=p<2;u<3&&(c=r.food===5?"\u{1F975}\u{1F4A8}":r.food===6?"\u{1F3B5}":"\u{1F495}",e.body.rotation.z=Math.sin(o*11)*.19,r.food===6&&(e.body.position.y+=.45*Math.abs(Math.sin(o*8))))}else if(i==="taiko"){let u=Math.max(0,1-(t-(r.beat||0))/320);for(let p=0;p<2;p++)h.children[p].rotation.x=u*1.44-1,e.arms[p].rotation.x=-1.65+u;c=r.beats>=8?"\u{1F386}\u2728":u?"\u266B":""}else i==="dohyo"&&e.jpSuit?(e.jpSuit.rotation.z=s.winner&&s.winner!==n?1.32:t-r.push<240?.3:0,c=s.winner===n?"\u{1F3C6}":s.bell>t?String(Math.ceil((s.bell-t)/1e3)):""):i==="picnic"&&(e.body.rotation.z=.08*Math.sin(o*1.6+r.slot),h.visible=t-r.tea<4900&&r.tea>(r.feed||0),h.position.set(.4,1.23+.25*Math.sin(o*4),.71),(h.visible||t-r.feed<5e3)&&(e.arms[0].rotation.x=-1.41+.31*Math.sin(o*4)),c=h.visible?"\u{1F375}":t-r.feed<5e3?"\u{1F41F}":Math.sin(o*1.3+r.slot)>.68?"\u{1F4AC}":"")}n===Ue()&&Vs.fortune?.pick===0&&t-Vs.fortune.at<3600&&(c="\u{1F31F}\u2728"),(c||e.jpMarked)&&(e.icon.textContent=c,e.jpMarked=!!c,c&&An(e.icon,e.root.position.x+1.45,e.root.position.y+3.2,e.root.position.z))};window.pickSushi=e=>{if(ne()?.liveRoom!=="sushi")return!1;let t=ue.getBoundingClientRect(),n=new Uo;n.setFromCamera({x:2*(e.clientX-t.left)/t.width-1,y:1-2*(e.clientY-t.top)/t.height},he);let i=n.intersectObjects(Jh,!0)[0];return i?(Ds("sushi",Jh.indexOf(i.object.parent)%7),!0):!1};setInterval(()=>{On&&!document.hidden&&ho&&(Object.keys(Vs.forms||{}).length||Je.some(e=>e.jpSuit||e.jpID))&&Qe(0)},700);window.reframeJapan=()=>{let e=ne()?.liveRoom,t=Ai[e];!t||e==="bullet"&&rn||(an(),Ie=t[2],Xe=1.6-t[3]*.6,ce=68/Math.max(30,Ze*20))};{let V=function(X=117,H=97,ht=126){je(X,1-H*.6,ht,!0)},it=function(){dialog.close(),Qt("office").scrollIntoView(),_&&V(...jt.clientWidth<760?[91,102,39]:[117,106,126])},ot=function(){openPanel();let X=add(content,"div","","twBanner");if(add(X,"small","TAIWAN   \u2022   \u53F0 \u7063"),add(X,"h2","LITTLE TAIWAN \u{1F1F9}\u{1F1FC}"),add(X,"p","The Island of Endless Fun"),!_){add(X,"strong","Connecting\u2026"),add(X,"p","Please reopen Little Taiwan once the world is connected.");return}Wt(X,_.private?"PRIVATE PREVIEW \u2014 ENTER TAIWAN":"ENTER TAIWAN",it).className="chip";for(let[H,ht,yt,ct]of[["Night Market",91,102,44],["Taipei City",141,94,48],["Jiufen & Pingxi",139,117,49],["Alishan",138,155,74]])Wt(content,H,()=>{it(),V(ht,yt,jt.clientWidth<760||jt.clientHeight<425?Math.min(40,ct):ct)}).className="chip";Wt(content,"Pingxi \u2022 All wishes",Ft).className="chip",add(content,"h3","Explore Taiwan");for(let[H,,ht,yt]of Object.values(_.sites))Wt(content,H,()=>{it(),V(ht,yt-2,Math.max(26,Ze*20))}).className="chip"},wt=function(){let X=[];for(let H=57;H<=166.5;H+=1.5)for(let ht=79.5;ht<=187.5;ht+=1.5){if(H<69&&Math.abs(ht-106.5)>1.6||Object.values(_.sites).some(([,,ct,Pt])=>Math.abs(H-ct)<8.4&&ht<Pt+1&&ht>Pt-10))continue;let yt={x:H,z:ht,tw:!0};vn.push(yt),X.push(yt),Bi.set(zi(H,ht),yt)}for(let H of[...X,...vn.filter(ht=>ht.x===55.5&&ht.z>100)])H.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([ht,yt])=>Bi.get(zi(H.x+ht,H.z+yt))).filter(Boolean)},Nt=function(X,H,ht){openPanel(),add(content,"small","LITTLE TAIWAN   \u2022   \u53F0\u7063"),add(content,"h2",X),H.forEach((yt,ct)=>Wt(content,yt,()=>{dialog.close(),ht(ct)}).className="chip")},le=function(X,H){qe[X].room?.seats.find(yt=>yt.uid===Ue())&&ve("interact",X,{item:H})},me=function(){wt();for(let[X,[H,ht,yt,ct,Pt]]of Object.entries(_.sites)){qe[X]={id:X,title:H,classic:!0,players:[],cap:Pt},El[X]=[yt,ct+3];for(let st=0;st<Pt;st++)_n.push({kind:X,ride:{g:Dt(i,yt,0,ct),h:0},gate:{x:yt,z:ct},x:yt,z:ct,height:.1});let It=add(ue,"div","","jpRow twSite"),$t=add(It,"span"),G=Wt(It,ht,()=>Ht(X)),L=add(It,"div","","twTools");X==="wish"&&(Wt(It,"All wishes",Ft).className="skyRead"),It.dataset.tw=X,G.className="jpStart";let O=Wt(It,"EXIT",()=>ve("leave",X));O.className="jpExit";let J=(st,mt)=>Wt(L,st,mt);if((X==="sky101"||X==="ali")&&(J("ENJOY THE VIEW",()=>{S=!S,S?V(118,148,Math.max(106,Ze*40)):(an(),rn=ne(),ce=68/Math.max(26,Ze*22),hs(1),Cn())}),X==="sky101"&&J("SKY ADVENTURE",()=>{rn=ne(),S=!1,ce=68/Math.max(29,Ze*23),le(X,1)})),X==="lion"){let st=J("\u266B On",()=>{b=!b,b&&A(),st.textContent=b?"\u266B On":"Muted"})}a[X]={row:It,name:$t,go:G,tools:L,exit:O,x:yt,z:ct}}},ee=function(){let X=Dt(i,0,0,0),H=Dt(X,0,0,0),ht=[],yt=[],ct=2306652,Pt=16775149,It=1644326;X.scale.setScalar(2.25),N(H,0,.89,0,.7,.68,.48,ct,.07),N(H,0,1.07,.25,.23,.29,.04,Pt),N(H,0,1.07,.29,.09,.23,.04,l),N(H,0,1.57,0,.91,.78,.77,Pt,.15),N(H,0,1.93,-.03,1,.35,.87,6830375,.14),N(H,.22,1.8,.35,.51,.19,.19,6830375,.06).rotation.z=-.22;let $t=N(H,0,1.37,.4,.14,.1,.05,8857146,.02);for(let G of[-1,1]){let L=Dt(H,G*.17,.6,0);ht.push(L),N(L,0,-.23,0,.3,.48,.36,ct),N(L,0,-.49,.04,.32,.2,.46,It),N(H,G*.18,1.55,.39,.08,.12,.04,It),N(H,G*.16,1.05,.27,.09,.33,.04,c).rotation.z=-G*.42,N(H,G*.44,.99,G>0?.22:0,.23,.47,.32,ct,.08).rotation.x=G>0?-1.45:0,N(H,G*.43,G>0?1.06:.7,G>0?.49:0,.23,.23,.25,Pt,.08);let O=Dt(X,G*.72,2,0);yt.push(O),N(O,0,0,0,.21,.16,.1,h,.04),N(O,.075,.15,0,.06,.34,.08,h),N(O,.14,.3,0,.17,.08,.08,h)}N(H,.32,1.17,.54,.085,.5,.09,It).rotation.z=.65,et(H,.17,1.35,.54,.12,.12,.12,h),ge=G=>{let L=Math.sin(G*7),O=Math.sin(G*.13);X.position.set(105+29*O,.56+Math.abs(L)*.12,99.5),An(pe,X.position.x,X.position.y+5.45,X.position.z),X.rotation.y=.85*Math.tanh(5*Math.cos(G*.13)),ht[0].rotation.x=L*.5,ht[1].rotation.x=-L*.5,$t.scale.y=1+.65*Math.sin(G*12),yt.forEach((J,st)=>{J.position.y=1.8+(G+st*.7)%1.4,J.rotation.z=.23*Math.sin(G*4+st)})}},Ee=function(){ee(),k=!0;let X=Dt(i,0,0,0),H=(...L)=>N(X,...L),ht=(...L)=>et(X,...L),yt=(L,O,J,st=.14)=>mn(X,oe(...L),oe(...O),st,J);function ct(L,O,J){H(L,O,J,.84,1.2,.84,l,.24),H(L,O-.68,J,.34,.54,.35,h),H(L,O+.63,J,.53,.18,.55,h)}function Pt(L,O,J,st,mt){for(let pt=0;pt<5;pt++){H(L,O+pt*.38,J,st-pt*1.25,.48,6-pt*1.07,mt);for(let Kt of[-1,1])H(L+Kt*(st/2+pt*.32-.4),O+pt*.28,J,1,.45,5-pt*.88,mt)}H(L,O+1.9,J,st-3,.24,.53,h)}function It(L,O,J){H(L,J*.33,O,.56,J*.68,.56,m);for(let st=0;st<3;st++)H(L,J*(.55+st*.19),O,3.1-st*.71,1.78,3.1-st*.71,[2381641,3437148,5477740][st],.37)}function $t(L,O,J){H(L,J+2,O,5.2,4,4,m);for(let st=-1;st<=1;st++)H(L+st*1.44,J+2.4,O+2,1.1,1.85,.12,st?h:l);H(L,J+4.34,O,5.9,.69,4.7,c),ct(L+2,J+3.26,O+2.47)}H(118,-.52,110,104,1,66,7575153),H(91,.04,100,46,.14,42,4538968),H(141,.04,90,53,.16,21,7902362),H(140,.05,113,52,.16,24,12290920);for(let L of[100,121])H(117,.16,L,99,.25,4.2,14599318);for(let L of[91,115,140])H(L,.18,101,3.9,.28,42,14334607);for(let L=0;L<=19;L++){let O=51+L,J=.32+4.3*Math.max(0,1-((L-7)/7)**2);H(O,J,106.5,1.02,.39,4.8,m);for(let st of[-1,1])H(O,J+.9,106.5+2.18*st,1.1,.18,.21,l),H(O,J+.4,106.5+2.18*st,.14,.85,.14,l)}for(let L=0;L<22;L++)H(69+L*2,.23,100,1.38,.06,.16,f),L%3===0&&ct(69+L*2,5.35+Math.cos(L*.31),99);for(let L=0;L<4;L++)for(let O=0;O<2;O++)$t(118+L*5.5,106+O*3.1,2.85-O*1.42);for(let L=0;L<10;L++)H(115,.41+L*.45,114-L,3,.55,1,f),ct(113,2+L*.45,114-L);for(let[L,O]of["pearl","tofu","cutlet"].entries()){let[,,J,st]=R(O),mt=[9915529,13586729,13580593][L];H(J,2.6,st-6,16,5,2,c);for(let pt of[-1,1])H(J+pt*7.6,3,st-2,.47,6,.5,m),ct(J+pt*6.9,4,st-1.9);for(let pt=-6;pt<=6;pt++)H(J+pt*1.27,5.7,st-4,1.29,.45,6,pt%2?mt:f),H(J+pt*1.27,5.26,st-1,1.29,1,.54,pt%2?mt:f,.17);if(H(J,1.05,st-2,15.7,1.9,1.72,mt),H(J,2,st-2,16,.3,2,f),w(X,J,6.54,st-1.3,12,2.12,["\u73CD\u73E0\u5976\u8336","\u9165\u70B8\u81ED\u8C46\u8150","\u8D85\u5927\u96DE\u6392"][L],["#7c3265","#ac4422","#ab3026"][L]),L===0){H(J,8.2,st-4,3.74,4.76,3.74,14788709,.54),H(J,10.62,st-4,4.22,.46,4.2,f),H(J+.58,11.9,st-4,.46,2.8,.46,l).rotation.z=-.29;for(let pt=-2;pt<3;pt++)ht(J+pt*.69,8.3+.37*Math.cos(pt*4),st-2.11,.32,.33,.33,3745083),H(J+pt*1.9,2.77,st-2,.89,1.25,.84,y[(pt+2)%4],.2)}else if(L===1){for(let pt=-2;pt<3;pt++)H(J+pt*1.49,2.63,st-2,1.37,.93,1.1,15772497,.14),H(J+pt*1.49,3.13,st-2,.41,.17,.53,p);for(let pt=-1;pt<=1;pt++)H(J+pt*2,7.6,st-4,1.93,2.51,2.58,h,.22).rotation.z=pt*.3}else for(let pt=0;pt<3;pt++)ht(J+pt-1,8+pt*.59,st-4,2.4,1.45,.86,15830052).rotation.z=pt*.52}for(let L=0;L<8;L++){let O=3+L*3.31;for(let J=0;J<4;J++){let st=6.9+J*.57;H(128,O+J*.77,92,st,.81,st,2653051),H(128,O+J*.77+.35,92,st+.2,.16,st+.2,9492685)}for(let J of[-1,1])H(128+4.36*J,O+2.43,96,.71,.83,.71,h)}H(128,1.53,92,12,3,10,c),H(128,30,92,3,5,3,o),H(128,35,92,.4,7,.4,f),H(128,28.19,94,11,.49,10,f),w(X,128,26.72,98,6,2,"TAIPEI 101","#215652"),He=Dt(i,128,0,98),N(He,0,0,0,9,.45,3,h);for(let L of[121,135])for(let O=0;O<4;O++)H(L,2+O*1.35,90,3,1.24,4,O%2?o:c);for(let L=0;L<4;L++)H(152,.38+L*.34,115,18-L,.48,8-L,9866113);for(let L=-2;L<=2;L++)H(152+L*3,4,115,.71,6,.72,l),ct(152+L*3,5,117);Pt(152,6.5,113,17,p),Pt(152,9.1,113,11,l),w(X,152,7.6,117,8,2,"\u7948 \u798F \u5BAE","#572834");for(let L of[143,161])ht(L,1.3,117,1,1.37,.9,10724762),ht(L,2.53,117,1,1,1,12567471);for(let L=0;L<15;L++){let O=Dt(i,0,0,0);N(O,0,0,0,1,1.52,1,y[L%4],.18),N(O,0,-.75,0,.76,.25,.7,h),Rt.push(O)}for(let L=0;L<14;L++){let O=Dt(i,0,0,0);if(et(O,0,0,0,1.11,1.02,1.02,L%2?h:l),N(O,0,.91,0,.6,.41,.77,h),!L){N(O,0,0,0,2.89,2.11,2.29,l,.49);for(let J of[-1,1])et(O,J*.77,.55,1.18,.43,.46,.24,f),et(O,J*.77,.6,1.4,.18,.22,.12,c),N(O,J*.94,1.23,0,.34,1.4,.38,h).rotation.z=-J*.48;N(O,0,-.52,1.19,1.89,.42,.37,f)}St.push(O)}for(let L=0;L<42;L++)Vt.push(N(i,0,0,0,.27,.63,.29,L%2?h:l));for(let L=0;L<9;L++)ct(92+L*3,5,126),H(92+L*3,2.5,126,.12,5,.15,m);function G(L,O,J,st=0){let mt=new Ni(L.map(([Ne,be,Pe])=>oe(Ne,Pe||.42,be)),!0),pt=mt.getLength(),Kt=Math.ceil(pt/.93);for(let Ne=0;Ne<Kt;Ne++){let be=Ne/Kt,Pe=mt.getPointAt(be),tn=mt.getTangentAt(be),kn=Math.atan2(-tn.z,tn.x);if(H(Pe.x,Pe.y,Pe.z,1.15,.25,O,J).rotation.y=kn,st){for(let oi of[-1,1])H(Pe.x+tn.z*oi,Pe.y+.19,Pe.z-tn.x*oi,1.2,.16,.16,11183512).rotation.y=kn;Ne%4===0&&H(Pe.x,Pe.y*.5,Pe.z,1.25,Pe.y,1.5,m)}else Ne%3===0&&(H(Pe.x,Pe.y+.14,Pe.z,1.29,.06,.21,h).rotation.y=kn)}return mt}H(118,-.74,166,104,1.42,48,5801322),H(80,.21,112,20,.34,18,6391395);for(let L=0;L<4;L++)for(let O=0;O<5;O++)H(75+2.5*L,.5+L*.24,106+O*2,2.27,.93,1.65,O%2?8760657:6330168,.25);for(let L=0;L<5;L++)It(72+L*3,117,4+L%3);w(X,80,3.6,115,10,1.88,"\u963F\u91CC\u5C71\u8336\u5712","#245541");for(let L=0;L<20;L++){let O=70+4.98*L,J=4.1+Math.cos(L*2)*2.2+Math.sin(L)*1.36;for(let st=0;st<5;st++)H(O,J*(st/5),184,9.3-1.68*st,J*.34,9.7-1.7*st,[3298893,4286808,5669985,7445106,11321736][st],.42);It(O,178+L%2,4+L%4)}for(let L=0;L<3;L++)for(let O=0;O<8;O++)It(75+O*3.6,147+L*4.2,4+Math.sin(O)*1.6+L),It(130+O*3.5,158+L*3.55,5.4+L+Math.cos(O));for(let L=0;L<6;L++)for(let O=0;O<10;O++)H(97+O*2.84,.44+.19*L,161+L*1.74+.88*Math.sin(O*.6),2.74,1.13,1.48,L%2?10271048:6923077,.25);for(let L=0;L<8;L++)H(112+Math.sin(L*.65)*1.4,.13,143+L*2.15,4,.23,2.33,7650744);for(let L of[119,124,129])$t(L,146,0),It(L,151,4);for(let L=0;L<4;L++)H(144,1.8,147,15,3.6,4.3,11619894),H(139+L*3.3,2,149.2,2.15,2.4,.23,f);Pt(144,3.91,147,16,c),w(X,144,5.1,150,13,2,"\u963F\u91CC\u5C71 \u2022 ALISHAN","#763332"),ie=G([[153,96],[141,100],[117,100],[91,100],[73,100],[69.5,109],[69.5,139],[70,166],[76,175],[103,175],[141,175],[161,174],[167,165],[166,129],[166,102],[164,89],[154,85],[144,88],[145,94]],4.35,4277586),Zt=G([[149,153],[158,151],[161,137,2],[155,127,3],[126,125,2],[99,123,3],[78,124,4],[75,134,4],[83,140,3],[98,141,1],[104,149],[94,157,1],[80,159,2],[76,165,3],[89,170,2],[124,170],[155,169],[158,163],[150,158]],3.32,4863536,1);for(let L=0;L<6;L++){let O=145+L*2.86;H(O,.74,91,2.57,.73,1.28,c);for(let J of[-1,1])ht(O+J*.83,.46,91,.46,.46,.42,At);H(O+.73,1.4,91,.54,1.24,1.14,y[L%4])}w(X,153,3.87,91,12,1.82,"\u74B0\u5CF6 \u2022 SCOOTERS","#165448");for(let L=0;L<4;L++){let O=Dt(i,0,0,0);vt.push(O),N(O,0,.68,0,6.3,1.31,3.5,l,.16),N(O,0,1.27,0,6.34,.28,3.56,f),N(O,0,1.94,-1.55,6.22,1.88,.29,l);for(let J of[-1,1]){N(O,J*1.51,2,-1.34,2.45,1.17,.24,16763508);for(let st of[-1,1])et(O,J*1.91,.26,st*1.61,.55,.55,.28,c)}L||(N(O,2.31,2,0,1.9,2.33,3.46,l),N(O,2.38,3.31,0,2.19,.34,3.73,c),et(O,3.32,1.59,0,.23,.48,.48,f))}for(let L=0;L<12;L++)It(70+L*1.66,129+L%3*2,4+L%4),It(121+L*1.72,128+L%2*2,4+L%5);for(let L=0;L<5;L++)for(let O=0;O<6;O++)H(93+L*2,.56,128+O*1.39,1.79,.92,1.2,O%2?5275971:8956237,.29);for(let L of[-1,1])H(80,4,138+2.7*L,5,7,1.65,c);H(80,8,138,6,2,7,4677975,.48),fe=et(i,140,5,164,4,4,1,16758098),tt=new Bn({color:16758360,transparent:!0,opacity:.35}),fe.material=tt;for(let L=0;L<6;L++){let O=Dt(i,0,0,0),J=[o,u,l,c,h,m][L];lt.push(O),N(O,0,.94,0,2.7,.97,1.09,J,.3),N(O,.9,1.53,0,.51,1.6,1.02,J),N(O,.88,2.19,0,.32,.27,1.9,c),et(O,1.24,1.83,0,.26,.35,.38,f);for(let st of[-1,1])et(O,st*1.04,.46,0,.54,.54,.52,c)}for(let L=0;L<6;L++){let O=Dt(i,0,0,0);rt.push(O),N(O,0,0,0,1.64,2.38,1.64,l,.36),N(O,0,-1.22,0,1.2,.37,1.16,h)}for(let L=0;L<6;L++){let O=144+L*3.72;H(O,2,80,3.57,3.9,3.4,L%2?p:c),H(O,4.16,80,3.82,.42,3.81,m);for(let J=0;J<3;J++)H(O+(J-1)*.92,2.46,81.78,.64,1.35,.2,h)}for(let L=0;L<8;L++)It(117+L*1.54,135+L%2*1.2,3.1+L%4);for(let L=0;L<12;L++){let O=70+L%6*7.2,J=L<6?79:102;H(O,1.56,J,.18,3,.18,m),ct(O,3.29,J)}for(let[L,O,J,st]of[[69.5,92,"\u5976 \u8336","#722662"],[112,92,"\u8C46 \u8150","#ac3026"],[69.5,113,"\u591C \u5E02","#225652"],[112,113,"\u96DE \u6392","#8f2520"]])H(L,2.5,O,.27,5,.27,m),w(X,L,4.7,O,3.66,1.8,J,st);for(let L=0;L<3;L++){let O=124+L*5;H(O,.35,116,3.1,.48,1.7,m),H(O,.95,116,2.1,1.1,1.4,l);for(let J of[-1,1])H(O+J*.84,1.7,116,.23,2.6,.23,m);H(O,3.02,116,3.26,.35,2,h),ct(O,2.21,117)}for(let L of[-1,1])H(150+L*6,.81,135,.38,1.78,.38,m),H(150+L*6,1.6,135,1.11,.35,1.24,h);for(let L=0;L<7;L++){let O=71+L*3.2,J=3+Math.sin(L*2)*2;for(let st=0;st<4;st++)H(O,J*st*.32,121.2,5.6-st,.98,3.7-st*.7,[3237464,4683621,6655344,9152121][st],.32)}lo(X)},A=function(){window.AudioContext&&(Yt??=new AudioContext,Yt.resume().catch(()=>{}))},ut=function(X){if(!b||!Yt||document.hidden||!ho||X-z<.32)return;z=X;let H=Yt.createOscillator(),ht=Yt.createGain(),yt=Yt.currentTime;H.frequency.value=Math.floor(X*3)%2?193:290,H.frequency.exponentialRampToValueAtTime(60,yt+.2),ht.gain.value=Math.max(.001,oo*.4),ht.gain.exponentialRampToValueAtTime(.001,yt+.29),H.connect(ht),ht.connect(Yt.destination),H.start(),H.stop(yt+.3)},Ct=function(X,H,ht,yt=0){ht=(ht%1+1)%1;let ct=H.getTangentAt(ht);X.position.copy(H.getPointAt(ht)),X.position.x+=ct.z*yt,X.position.z-=ct.x*yt,X.rotation.y=Math.atan2(-ct.z,ct.x)},Ft=function(){openPanel(),add(content,"h2","Pingxi \u2022 \u5929\u71C8\u5FC3\u9858");let X=(_?.lanterns||[]).filter(H=>H.end>Be()).reverse();X.length||add(content,"p","The sky is waiting for its first wish.");for(let H of X){let ht=add(content,"p",H.text,"skyLine");ht.dataset.until=H.end,add(ht,"small",new Date(H.at).toLocaleString("en-GB",{timeZone:"Asia/Bangkok"})+" \xB7 Bangkok")}},Xt=function(X){let H=_.lanterns;if(!H?.length)return;let[ht,yt]=mi(129,0,121),ct=jt.clientWidth,Pt=jt.clientHeight;if(ht<0||ht>100||yt<0||yt>110)return;let It=Math.min(H.length,ct<680?1:ct<1100?2:3),$t=Math.floor(X/8500)*It;for(let G=0;G<It;G++){let L=H[($t+G)%H.length],O=n[G];L.end<=X||(O.hidden=!1,O.textContent!==L.text&&(O.textContent=L.text),O.style.setProperty("--glow",["#a83329","#905000","#11645e","#983758"][L.color]),O.style.left=Math.max(92*It/2,Math.min(ct-92*It/2,ht*ct/100))+(G-(It-1)/2)*184+"px",O.style.top=Math.max(43,Math.min(Pt-145,yt*Pt/100-157))+(Ke?0:Math.sin(B+G)*6)+"px")}},Me=function(X,H){let ht=(...ct)=>et(X,...ct),yt=(...ct)=>N(X,...ct);if([0,1,11].includes(H)){let ct=Dt(X,1.93,.7,.19);X.pet=ct,N(ct,0,0,0,1.26,1.24,1.04,H===0?h:H===1?2368310:l,.3);for(let Pt of[-1,1])et(ct,Pt*.24,.09,.52,.097,.1,.067,f),H===1&&et(ct,Pt*.46,.61,0,.21,.22,.21,c),H===11&&et(ct,Pt*.46,-.51,.53,.26,.26,.12,c);if(H===1)for(let Pt of[-1,1])N(ct,Pt*.15,-.31,.54,.39,.11,.11,f).rotation.z=Pt*.5;if(!H){N(ct,0,.87,0,.13,.87,.16,l);for(let Pt=-1;Pt<=1;Pt++)ht(1.93+Pt*.24,.36,.72,.1,.1,.1,m)}H===11&&N(ct,0,.56,0,1.7,.29,1.15,f)}else if(H===2)yt(0,3.56,0,1.78,.69,1.38,h,.15),yt(0,3.94,0,.89,.13,.8,m);else if(H===3)ht(0,1.89,-.72,1.27,1.49,.46,h).rotation.z=.42;else if(H===4){yt(0,1.64,0,1.48,1.25,1.01,l);for(let ct=0;ct<9;ct++)ht((ct%3-1)*.47,1.31+Math.floor(ct/3)*.36,.53,.18,.14,.07,ct%2?u:f)}else if(H===5)for(let ct of[-1,1])yt(ct*.42,.19,.22,.81,.42,1.28,f),yt(ct*.42,.42,.41,.81,.14,.54,3239105);else if(H===6)ht(0,3.06,0,1.12,.76,1,l),yt(0,3,.81,1.9,.28,.59,h);else if(H===7){for(let ct=0;ct<5;ct++)yt(0,3.42+ct*.28,0,1-ct*.07,.23,1-ct*.07,o);yt(0,4.83,0,.13,.46,.13,c)}else if(H===10)for(let ct of[-1,1])for(let Pt=0;Pt<6;Pt++)ht(ct*(1+Pt*.29),1.5+Pt*.28,-.33,.26,.96,.22,h).rotation.z=-ct*.61;else for(let ct=0;ct<12;ct++)yt(Math.cos(ct*ke/12)*1.47,H===8?4.06:.31,Math.sin(ct*ke/12)*1.47,.32,H===8?.59:.27,.32,H===8?l:y[ct%4])},e=Qt("taiwanGate"),t=Wt(ue,"LITTLE TAIWAN \u{1F1F9}\u{1F1FC} \xB7 Connecting\u2026",ot);t.className="jpRow twGate";let n=Array.from({length:6},()=>{let X=add(ue,"div","","twWish");return X.hidden=!0,X}),i=Dt(we,0,0,0),s=[],r={},a={},o=5880233,l=14036537,c=2507612,f=16772036,h=16759364,u=16090267,p=3635300,m=9916473,y=[l,h,o,u],g=["Bubble Tea Pet","Formosan Black Bear Pet","Pineapple Cake Hat","Giant Fried Chicken Backpack","Taiwanese Floral Outfit","Blue & White Slippers","Retro Scooter Helmet","Mini Taipei 101 Hat","Sky Lantern Halo","Night Market Neon Aura","Golden Dragon Wings","Mini Forest Train Pet"],d=["Write my own wish","May we all be happy and healthy.","Good luck to our team!","More adventures together.","May our dreams take flight."],x=["Good things are coming your way.","May your day be filled with happiness.","New opportunities are waiting for you.","Wishing you peace, friendship, and good fortune."],_,v=!1,k=!1,P=0,F=!1,B=0,b=!0,S=!1,N=(X,...H)=>at(X,...H),et=(X,H,ht,yt,ct,Pt,It,$t)=>Ui(X,H,ht,yt,ct,Pt,It,$t),w=(X,H,ht,yt,ct,Pt,It,$t="#87263a")=>dn(X,H,ht,yt,ct,Pt,[It],$t,"#fff2cb"),R=X=>_?.sites?.[X],W=()=>ne()?.liveRoom;window.exploreTW=()=>_?.sites,window.twSite=R,e.onclick=ot,window.taiwanBag=X=>{if(!_)return;let H=add(X,"details");add(H,"summary","Taiwan Collection \xB7 "+_.bag.length+" / 12");for(let[ht,yt]of g.entries()){if(!_.bag.includes(ht)){add(H,"p","\u25C7 "+yt);continue}let ct=_.gear[Ue()]===ht;Wt(H,(ct?"Remove \u2022 ":"Equip \u2022 ")+yt,async()=>{await ve("twWear","",{item:ct?-1:ht})&&(Bt.backpack(),content.querySelector("details").open=!0,Qe(0))}).className="chip"}};async function Ht(X,H,ht=0){if(!R(X)||F)return;let yt=ne(),[ct,,Pt,It]=R(X);if(!yt)return Bt.toast("Open your personal link to play.");if(H==null){if(X==="pearl")return Nt(ct,["Classic Pearl Milk Tea","Brown Sugar Bubble Tea","Taro Bubble Tea"],$t=>Ht(X,$t));if(X==="wish"){openPanel(),add(content,"h2","Pingxi \u2022 Make a wish");let $t=add(content,"select");d.forEach((L,O)=>$t.add(new Option(L,O)));let G=add(content,"textarea");G.maxLength=120,G.placeholder="Write your wish\u2026  \u5BEB\u4E0B\u4F60\u7684\u9858\u671B",G.rows=3,$t.onchange=()=>{G.value=d[$t.selectedIndex]&&$t.selectedIndex?d[$t.selectedIndex]:""},add(content,"p","Anyone, including visitors, can read your wish for 24 hours. Choose a colour to publish. \u9078\u8272\u5373\u516C\u958B 24 \u5C0F\u6642\uFF0C\u8ACB\u52FF\u586B\u5BEB\u79C1\u4EBA\u8CC7\u6599\u3002"),["Vermilion","Golden","Jade","Rose"].forEach((L,O)=>Wt(content,L,()=>{if(!G.value.trim()){G.focus();return}dialog.close(),Ht(X,O,G.value.trim())}).className="chip");return}}F=!0;try{if(yt.liveRoom&&(!confirm("Leave your current activity?")||!await ve("leave",yt.liveRoom))||(X==="lion"&&b&&A(),!await ve("play",X,{item:H||0,message:ht,publish:X==="wish"})))return;S=!1,an(),rn=yt,si=!0,ce=68/Math.max(26,Ze*21),hs(1),Cn()}finally{F=!1}}window.twSync=X=>{if(_=X.tw,!_){t.textContent="LITTLE TAIWAN \u{1F1F9}\u{1F1FC} \xB7 Connecting\u2026",i.visible=!1;for(let ht of Object.values(a))ht.row.hidden=!0;return}v||(v=!0,me(),t.textContent="\u{1F1F9}\u{1F1FC} ENTER LITTLE TAIWAN");let H=_.news;H&&H.at!==P&&X.now-H.at<5e3&&(P=H.at,Bt.toast(H.id==="temple"?x[H.pick]:"Alishan \u2022 "+g[H.pick]+" \xB7 Backpack"))};let vt=[],nt=[],lt=[],rt=[],St=[],Rt=[],Vt=[],Zt,ie,fe,tt,He,pe=add(ue,"div","\u4E03\u91CC\u9999","twSingerName");pe.hidden=!0;let ge,Yt,z=0,bt=X=>Math.max(0,Math.min(1,X)),_t=add(jt,"div","","twDawn");_t.hidden=!0,_t.innerHTML="<i></i><b></b><em></em><small>\u963F \u91CC \u5C71\u3000 \u2022\u3000 FIRST LIGHT</small>";let Jt=Wt(jt,"TAIWAN \u2022 EXPLORE",ot);Jt.className="jpTitle twExplore",Jt.hidden=!0,setInterval(()=>{if(dialog.open)for(let X of content.querySelectorAll(".skyLine"))+X.dataset.until<=Be()&&X.remove()},1e3),window.twTick=X=>{let H=Be(),ht=W(),yt=R(ht),ct=!!_&&he.right>51&&he.left<171&&he.bottom<-42,[Pt,It]=mi(60,5,106.5);t.hidden=Pt<0||Pt>100||It<0||It>100||68/ce>155,t.hidden||(t.style.left=Pt+"%",t.style.top=It+"%"),Jt.hidden=!ct||Ie<59||Xe>-41||!!yt,_t.hidden=!(ct&&ht==="ali"&&qe.ali.room&&H-qe.ali.room.start>34700),pe.hidden=!ct;for(let mt of n)mt.hidden=!0;if(!_)return;if(i.visible=ct,!ct&&!yt){for(let mt of Object.values(a))mt.row.hidden=!0;return}k||Ee(),ct&&Xt(H),Ke||(B+=X),ge(B);let $t=qe.ali.room,G=$t?(H-$t.start)/48e3:H%48e3/48e3;vt.forEach((mt,pt)=>Ct(mt,Zt,G+(1.5-pt)*6.61/Zt.getLength()));let L=bt((G-.74)*4);_t.hidden||_t.style.setProperty("--rise",L.toFixed(2)),fe.position.y=4+L*7,tt.opacity=.44+L*.56,tt.color.setHex(L>.4?16766585:15041883),Rt.forEach((mt,pt)=>{mt.position.set(118+pt*1.45+Math.sin(B+pt),3+(B*1.2+pt*5.1)%13,107+pt%3),mt.rotation.z=.13*Math.sin(pt+B)});let O=qe.lion.room,J=O?(H-O.start)/18e3:0;function st(mt){let pt=J*ke-mt*.124;return[103+13*Math.sin(pt),132+4*Math.cos(pt)]}St.forEach((mt,pt)=>{let[Kt,Ne]=st(pt);mt.visible=pt<(O?.seats.length===1?3:14),mt.position.set(Kt,5+Math.sin(B*6-pt*.65),Ne),mt.rotation.y=1.54-J*ke+pt*.124}),ht==="lion"&&ut(B),Vt.forEach((mt,pt)=>{if(mt.visible=J>.81,mt.visible){let Kt=(J-.81)*38;mt.position.set(103+Math.cos(pt*2)*Kt+(pt%3-1)*9,9+Math.sin(pt*2)*Kt,131+pt%3),mt.rotation.z=pt*2}}),lt.forEach((mt,pt)=>{mt.visible=!1}),rt.forEach(mt=>mt.visible=!1),He.position.y=.3;for(let[mt,pt]of Object.entries(a)){let{row:Kt,name:Ne,go:be,tools:Pe,exit:tn,x:kn,z:oi}=pt,Rn=qe[mt],Ci=Rn.room,Ri=Ci?.seats.find(Z=>Z.uid===Ue()),Hn=!!Ri;for(let Z of Ci?.seats||[]){let gt=os(Z.uid),dt=gt?.sharedSeat?.ride.g;if(!dt||gt.liveRoom!==mt)continue;let M=Z.slot,I=(H-Z.at)/1e3;if(dt.position.set(kn+(M-(Rn.cap-1)/2)*2.45,.42,oi),mt==="ali"){let Y=vt[M>>1];dt.position.copy(Y.localToWorld(oe(M%2?1.12:-1.42,1.4,0)))}if(mt==="scoot"){let Y=lt[M];Y.visible=!0,Ct(Y,ie,I/62+M*.009,(M%3-1)*.67),Y.children[0].material=Sn[[o,u,l,c,h,m][Z.item]],Y.scale.setScalar(Z.item===2?1.55:1),dt.position.copy(Y.position),dt.position.y+=Y.scale.x*1.19,dt.rotation.y=Y.rotation.y}if(mt==="lion"){let[Y,j]=st(M*1.45);dt.position.set(Y,.48,j)}if(mt==="wish"){let Y=rt[M];Y.visible=!0,Y.children[0].material=Sn[y[Z.item]],Y.position.set(dt.position.x+Math.sin(I),3.6+I*1.32,oi-I*.43)}if(mt==="sky101"){let Y=Z.glide?bt((H-Z.glide)/9200):0,j=28*bt(I/3)*(1-Y);He.position.y=Math.max(He.position.y,j),dt.position.set(kn+(M-2.5)*1.47-36*Y+Math.sin(Y*ke)*7,.63+j,98+5*Y)}}let[T,C]=mi(kn,0,oi+2),U=jt.clientWidth<760||jt.clientHeight<425;if(Kt.hidden=!Hn&&(!ct||T<0||T>100||C<0||C>100||68/ce>(U?52:128)),Kt.hidden)continue;Kt.classList.toggle("jpActive",Hn),be.hidden=Hn,Pe.hidden=tn.hidden=!Hn,Kt.style.left=Hn?"50%":"clamp(80px,"+T+"%,calc(100% - 80px))",Kt.style.top=Hn?"auto":"clamp(8px,"+C+"%,calc(100% - 82px))",!Hn&&U&&mt==="ali"&&(Kt.style.top="clamp(10px,"+C+"%,calc(100% - 132px))"),Kt.style.bottom=Hn?U?"60px":"14px":"auto";let D=Rn.players.length+"/"+Rn.cap;if(Hn){let Z=(H-Ri.at)/1e3;mt==="sky101"?(Pe.hidden=Z<3||!!Ri.glide,D=Ri.glide?"Gliding":Z<3?"Ascending":"Observation deck"):mt==="wish"?D="Wish released \u2022 24h":mt==="ali"?D=G>.74?"Sunrise":G>.48?"Tea terraces":"Forest line":mt==="lion"?D=Ci.seats.length===1?"Lion dance":"Dragon dance":mt==="scoot"?D="Island tour \xB7 "+Math.max(0,Math.ceil((Ri.until-H)/1e3))+"s":D="Enjoy!"}let E=Rn.title+" \xB7 "+D;Ne.textContent!==E&&(Ne.textContent=E)}},window.twPose=X=>{let H=Bt.uid(X),ht=R(X.liveRoom)?X.liveRoom:"",yt=qe[ht]?.room?.seats.find(J=>J.uid===H),ct=Be(),Pt=_?.effects[H],It=Pt?.end>ct&&!X.play&&!X.seat?Pt.id:"",$t=_?.gear[H],G=yt?(ct-yt.at)/1e3:B;X.twGear!==$t&&(X.twObj?.removeFromParent(),X.twGear=$t,X.twObj=null,$t!=null&&(X.twObj=Dt(X.root,0,0,0),Me(X.twObj,$t))),X.twObj?.pet&&(X.twObj.pet.position.y=.85+.19*Math.sin(B*4));let L=ht+It+(It?Pt.item:"")+(yt?.glide?"glide":"");if(L!==X.twKey&&(X.twKey==="tofu0"&&!X.play&&(X.arms[0].rotation.x=0),X.twKey==="cutlet0"&&!X.play&&(X.body.position.y=0),X.twHide&&!X.jpSuit&&(X.body.visible=!0),X.twHide=!1,X.twKey=L,X.tw?.removeFromParent(),X.tw=null,L)){let J=X.tw=Dt(X.root,0,0,0),st=(...pt)=>et(J,...pt),mt=(...pt)=>N(J,...pt);if(It==="pearl"){X.twHide=!0,X.body.visible=!1;let pt=[4531768,13333807,11239638][Pt.item];st(0,1.46,0,1.46,1.45,1.33,pt);for(let Kt of[-1,1])st(Kt*.54,.25,.2,.47,.28,.48,pt),st(Kt*1.37,1.44,0,.32,.45,.32,pt),st(Kt*.45,1.77,1.26,.19,.26,.12,f),st(Kt*.45,1.77,1.35,.12,.18,.08,c),st(Kt*.81,1.37,1.09,.21,.12,.12,u);if(st(0,1.27,1.32,.32,.12,.1,l),Pt.item||(mt(0,2.89,0,1.74,.23,1.91,f),mt(.27,3.24,0,.22,.98,.22,l).rotation.z=.32),Pt.item===1){st(0,2.56,0,1.2,.44,1.09,m);for(let Kt=-1;Kt<=1;Kt++)st(Kt*.66,2.47,1,.19,.54,.21,m)}if(Pt.item===2)for(let Kt of[-1,1])st(Kt*.72,2.97,0,.41,.81,.39,pt).rotation.z=-Kt*.32}if(It==="tofu"||It==="pearl"){J.bits=[];for(let pt=0;pt<8;pt++)J.bits.push(st(0,0,0,.18,.18,.18,It==="tofu"?10075752:[m,h,14522362][Pt.item]))}if(It==="cutlet"){J.plumes=[];for(let pt=0;pt<8;pt++)J.plumes.push(st(0,0,0,.1,.33,.12,f))}if(It==="cutlet")for(let pt of[-1,1])for(let Kt=0;Kt<6;Kt++)st(pt*(1+Kt*.33),1.85+Kt*.26,-.26,.36,1,.24,f).rotation.z=-pt*.66;if(ht==="pearl"&&(mt(.55,1.89,.91,1,.99,.83,[m,h,10516151][yt.item]),mt(.52,2.6,.83,.12,.59,.14,f)),ht==="tofu"&&mt(.24,1.87,.95,1.1,.91,.95,h),ht==="cutlet"&&(st(.79,1.91,1.12,1.71,2.24,.58,h).rotation.z=.5),ht==="temple")for(let pt of[-1,1])st(pt*.48,.4,1.26,.32,.18,.69,l).rotation.z=pt*.87;if(ht==="scoot"){if(Me(J,6),yt.item===5)for(let pt of[-1,1])st(pt*.73,3.66,0,.39,.38,.33,m);if(yt.item===4)for(let pt=-1;pt<2;pt++)mt(pt*.47,3.8,0,.25,.64,.27,h);yt.item===3&&mt(0,2.92,.91,1.99,.34,.34,o)}if(yt?.glide)for(let pt=-3;pt<=3;pt++)st(pt*.88,6.1-.14*pt*pt,0,.81,.87,1.83,y[(pt+3)%4]),Math.abs(pt)===3&&(mt(pt*.55,3.52,0,.06,3.66,.08,f).rotation.z=-pt*.19)}let O=X.tw;if(O){if(It==="tofu"&&(X.arms[0].rotation.x=-.5+.25*Math.sin(G*6)),It==="pearl"&&(O.position.y=Math.abs(Math.sin(G*(Pt.item===0?6:3)))*.68,O.rotation.z=Math.sin(G*5)*(Pt.item===2?.37:.1)),O.bits&&O.bits.forEach((J,st)=>{let mt=G+st*ke/8;if(J.position.set(1.87*Math.sin(mt),It==="tofu"?(G*2+st)%4:.55+Math.sin(mt*3)*.31,1.85*Math.cos(mt)),It==="pearl"&&Pt.item===1){let pt=(G+st*.25)%2;J.position.z=-pt*1.7,J.position.y=.24,J.position.x=Math.sin(st)*.78}J.scale.setScalar(It==="tofu"?.22+.14*Math.sin(mt):.17)}),It==="cutlet"){O.plumes.forEach((st,mt)=>{st.position.set((mt%2?1:-1)*(1.1+(mt+G)%2),2-(mt*.65+G*1.7)%3,.6),st.rotation.z=mt+G});let J=1.89+Math.sin(G*3);O.position.y=J,X.body.position.y=J,O.rotation.z=.16*Math.sin(G*8)}ht==="temple"&&(O.position.y=Math.abs(Math.sin(G*4))*1.31,O.rotation.x=G*4,X.body.rotation.x=.39*Math.abs(Math.sin(G*3))),["cutlet","pearl","tofu"].includes(ht)&&(O.position.y=.43*Math.sin(G*7),X.arms[0].rotation.x=-1.32,ht==="tofu"&&(X.body.rotation.z=.24*Math.sin(G*13))),ht==="lion"&&(X.arms[0].rotation.x=X.arms[1].rotation.x=-2.46),ht==="scoot"&&(X.arms[0].rotation.x=X.arms[1].rotation.x=-1.3,X.body.rotation.y=O.rotation.y=lt[yt.slot].rotation.y+Math.PI/2)}}}{let nt=function(T,C,U,D,E,Z,gt){let dt=Ht(T,C,U,D,le,gt);return dt.scale.set(E,Z,E),dt},lt=function(T,C,U,D,E,Z,gt){let dt=Ht(T,C,U,D,me,gt);return dt.scale.set(E,Z,E),dt},rt=function(T,C,U,D,E,Z,gt=!1){let dt=Ht(T,C,U,D,vt,Z);return dt.scale.setScalar(E),gt&&(dt.rotation.x=o/2),dt},St=function(T,C,U=1){let D=[];for(let E of[-1,1])for(let Z=0;Z<U;Z++){let gt=r(T,E*.46,.62,-.23);gt.rotation.z=E*(.58-Z*.56),D.push(gt);for(let dt=0;dt<3;dt++)s(gt,E*(.58-dt*.1),.28-dt*.21,0,1.24-dt*.26,.23,.17,dt===0?h:C,.08)}return D},Rt=function(T,C){a(T,0,.48,0,.32,.61,.32,g),a(T,0,1,0,.94,.48,.94,C);for(let U=0;U<6;U++)a(T,.64*c(U*1.047),1.31,.64*f(U*1.047),.14,.08,.14,g)},Vt=function(T,C,U=2){s(T,0,.62,0,1.13,1.02,.94,C,.21);for(let D=0;D<U;D++){let E=(D-(U-1)/2)*.62/(U-1);s(T,E,.65,.48,.135,.22,.08,x),s(T,E,.707,.53,.056,.065,.03,g)}s(T,0,.42,.49,.18,.06,.045,m)},Zt=function(T,C){let U=k[C],D=[-1,1];if(Vt(T,U,C===6?3:2),[0,1,2,3,5,9,12].includes(C)&&(T.flap=St(T,C===2?p:U)),C<=2||C===12){s(T,0,.4,.61,.7,.32,.51,g,.1);for(let E=0;E<4;E++)lt(T,0,1.21-E*.2,-E*.33,.2,.32,C===2?v[E]:h)}if([0,1,2,4,5,8,9,13,14].includes(C))for(let E of D)nt(T,E*.35,C===13?1.53:1.19,0,.21,C===13?1.16:.61,C<3?h:U).rotation.z=-E*.24;if(C===4&&nt(T,0,1.42,.26,.15,.85,h),(C===8||C===14)&&(lt(T,.66,.42,-.33,.27,.72,U).rotation.z=-.7),[3,9,12].includes(C)&&lt(T,0,.47,.58,.2,.17,h),C===10&&(nt(T,0,1.52,0,.66,1.22,x),s(T,0,1.1,0,1.54,.11,1.45,y)),C===11&&Rt(r(T,0,.17,0),_),C===15&&(rt(T,0,.6,0,.94,h),lt(T,0,1.4,0,.2,.48,g)),C===7||C===6)for(let E=-1;E<=1;E++)a(T,E*.36,.1,0,.21,.27,.34,U);if(C===9)for(let E of D)rt(T,E*.31,.67,.54,.24,h);for(let E of D)s(T,E*.33,.08,.19,.24,.21,.32,C===13?u:h)},ie=function(T,C){Zt(T,C%3);let U=[_,p,u,h,m,16755762][C];s(T,0,.17,-1.25,1.32,1.08,2.14,U,.29);for(let E=0;E<7;E++)lt(T,0,.1+E*.09,-2-E*.36,.52-E*.06,.65-E*.06,C===2?v[E]:U);let D=r(T,0,.1,-1.4);D.scale.set(2.35,2.3,2),T.flap=St(D,U,C===3?2:1),T.flap.forEach((E,Z)=>E.userData.side=Z<T.flap.length/2?-1:1);for(let E=0;E<5;E++)s(T,0,.34,-.34-E*.36,1.24,.91,.68,U,.19);for(let E of[-1,1])nt(T,E*.49,1.4,0,.17,.72+C*.1,C===4?u:h);for(let E=0;E<5;E++)lt(T,c(E)*.22,.35,.97+E*.29,.2,.27,C===2?v[E]:U)},fe=function(T,C,U,D){let E=[];for(let dt=0;dt<C;dt++)E.push((Math.random()-.5)*U,Math.random()*D,(Math.random()-.5)*U);let Z=new hn;Z.setAttribute("position",new Re(E,3));let gt=new Po(Z,new Gr({color:16768918,size:.19,transparent:!0,opacity:.85}));return T.add(gt),gt},tt=function(T,C,U,D,E){s(T,C,D/2,U,4.1,D,4.1,E,.32);for(let Z=3;Z<D;Z+=3)for(let gt of[-1,1])s(T,C+gt*.78,Z,U+2.08,.56,1.5,.13,Z%2?h:p,.06);s(T,C,D,U,4.65,.61,4.65,h),nt(T,C,D+3.3,U,3.7,7.1,m),nt(T,C,D+5,U,2.25,4.97,y),lt(T,C,D+7.8,U,.49,1.37,h)},He=function(){let T=document.createElement("canvas");T.width=2048,T.height=1024;let C=T.getContext("2d");C.scale(2048/272,1024/66),C.translate(340,-79);let U=(M,I,Y,j)=>{let $=C.createRadialGradient(M,I,0,M,I,Y);$.addColorStop(0,j),$.addColorStop(1,"transparent"),C.fillStyle=$,C.fillRect(M-Y,I-Y,Y*2,Y*2)},D=319,E=()=>(D=D*16807%2147483647)/2147483647;C.fillStyle="#171537",C.fillRect(-340,79,272,66);for(let M=0;M<83;M++)U(-340+E()*272,79+E()*66,6+E()*27,["#64388f88","#219ba666","#385fc590"][M%3]);for(let M=0;M<2100;M++){C.fillStyle=M%5?"#d8cdff88":"#ffed98";let I=-340+E()*272,Y=79+E()*66;C.fillRect(I,Y,.18,.18),M%17===0&&(C.fillRect(I-.35,Y,.9,.12),C.fillRect(I,Y-.35,.12,.9))}function Z(M,I,Y,j){C.save(),C.beginPath(),C.rect(M,I,Y,j),C.clip(),C.fillStyle="#282052",C.fillRect(M,I,Y,j);for(let $=0;$<j;$+=1.25)for(let q=-($%2.5);q<Y;q+=2.5)C.fillStyle=["#4c4476","#514577","#463e6a","#554978"][Math.floor(E()*4)],C.fillRect(M+q,I+$,2.42,1.17);C.strokeStyle="#c59962",C.lineWidth=.38,C.strokeRect(M,I,Y,j),C.restore()}for(let M of[-306,-269,-232,-194,-156,-117,-78])Z(M-2,79,4,66);for(let M of[117,143])Z(-340,M-3,272,6);for(let[M,[,,I,Y]]of Object.values(e).entries()){U(I,Y-7,18,["#935eff","#db478d","#327bd6","#08a593"][M%4]),C.strokeStyle="#edcd7c",C.lineWidth=.13;for(let j of[11,12,12.5])C.beginPath(),C.arc(I,Y-7,j,0,l),C.stroke();for(let j=0;j<24;j++)C.save(),C.translate(I,Y-7),C.rotate(j*l/24),C.fillStyle="#fddf91",C.font=".9px serif",C.fillText(j%3?"\u2727":"\u25C6",-.36,12),C.restore()}let gt=new Wr(T);gt.colorSpace=Ln;let dt=new ze(new Rs(272,66),new Bn({map:gt}));dt.rotation.x=-o/2,dt.position.set(-204,.12,112),i.add(dt)},pe=function(){He();let T=r(i,0,0,0);for(let E=0;E<62;E++){let Z=-336+E*41%261,gt=[84,113,142][E%3];for(let dt=0;dt<3;dt++)lt(T,Z+dt*.67,.75,gt+.27*dt,.34,1.22-dt*.23,dt%2?p:y).rotation.z=.41-dt*.38}for(let E of[-274,-251,-233,-213,-194,-172,-155,-132,-111,-86,-72])for(let Z of[114,143])s(T,E,1.42,Z,.24,2.8,.24,m),s(T,E,.3,Z,.87,.5,.87,h),s(T,E,3,Z,.77,1.06,.77,h),nt(T,E,3.91,Z,.78,.89,y);for(let[E,[,,Z,gt]]of Object.entries(e)){let dt=r(T,Z,0,gt-7);if(et(E)){for(let M of[-1,1])for(let I=0;I<3;I++)s(dt,M*(2+I*1.56),3.2,4.77,.21,4,.22,h),lt(dt,M*(2.78+I*1.49),3.5,4.91,.46,.82,v[(+E[1]+I)%7]);for(let M=0;M<3;M++)s(dt,0,.71-M*.22,5.3+M*.76,8+M,.4,.8,M===1?h:y)}if(E==="we"){for(let M of[-1,1])tt(dt,M*8,-3,5,4281246),mn(dt,oe(M*8,7,-3),oe(0,12,-3),.31,h);rt(dt,0,7,-3,6.7,p),lt(dt,0,12,-3,1,2,u)}if(E==="wp"){a(dt,0,7,-.45,8,8,.35,1051688);for(let M=0;M<16;M++){let I=8.92;lt(dt,c(M*o/8)*I,7+f(M*o/8)*I,0,.62,.94,M%2?p:h)}}}lo(T);let C=r(i,-165,21,106);Zt(C,10),X(C,3),C.scale.setScalar(3);let U=fe(r(i,-147,10,100),150,36,21),D=rt(i,-147,1,98,16,h,!0);B.push((E,Z)=>{C.visible=U.visible=D.visible=Z,Z&&(C.position.x=-167+c(E*.36)*74,C.position.y=22+c(E)*4,U.rotation.y=E,D.scale.setScalar(10+6*c(E*2)))})},ge=function(T,C,U,D){let E=r(T,C,U,D);for(let Z=0;Z<17;Z++){let gt=Z*l/17;lt(E,c(gt)*4,f(gt)*4,.2*c(3*gt),.19,.47,v[Z%7]).rotation.z=-gt}return E},ee=function(){let T=s(i,-204,.154,112,271,.02,65,x,0);T.material=new Bn({transparent:!0,opacity:0,color:590617,depthWrite:!1});let C=r(i,-146,16,99);for(let Z=0;Z<4;Z++)mn(C,oe(Z%2,8-Z*3,0),oe((Z+1)%2,5-Z*3,0),.4,p);let U=[-210,-154,-96].map((Z,gt)=>ge(i,Z,14+gt*3,118)),D=r(i,-165,0,103);X(D,1);let E=r(i,-63,1,118.5);for(let Z=0;Z<8;Z++){let gt=a(E,c(Z)*6,2,f(Z)*2,1.75,.52,1.16,p);gt.material=Sn.fogW??=new Bn({color:10786559,transparent:!0,opacity:.18,depthWrite:!1})}B.push((Z,gt)=>{D.position.set(-160+c(Z*.28)*28,8+c(Z),110),E.position.y=.3*c(Z),T.material.opacity=gt?.34:0,C.visible=gt&&!Ke&&c(Z*1.7)>.92,U.forEach((dt,M)=>{dt.visible=gt,dt.scale.setScalar(.24+(Z+M*.6)%2),dt.rotation.z=Z*.42})});for(let[Z,gt]of Object.entries(S)){if(et(Z)){let dt=+Z[1];if(dn(gt,0,5.88,6.6,14.8,1.68,[["SKY MOTORS","MOON ATELIER","STAR WANDS","FAMILIARS"][dt]],"#251538","#ffdf92"),dt===1)for(let M of[-1,1])tt(gt,M*7,-2,5,m);if(dt===2)for(let M=0;M<7;M++){let I=r(gt,0,6,-1);I.rotation.z=(M-3)*.31,s(I,0,4,0,.33,8,.33,h),lt(I,0,8.2,0,.62,1.5,v[M])}if(dt===3)for(let M of[-1,1])nt(gt,6*M,8,0,2,4,u)}if(Z==="wk"){let dt=s(gt,3,7,-.7,1,1,6,y);B.push(M=>dt.rotation.y=.45*c(M*3))}if(Z==="wb")for(let dt=0;dt<8;dt++){let M=c(dt*o/4)*10,I=f(dt*o/4)*10;s(gt,M,1.35,I,.56,3,.56,m),lt(gt,M,3.7,I,.68,1.21,dt%2?u:p)}}},z=function(T,C){if(T==="wt"){let U=r(C,0,8,0);for(let D=0;D<24;D++){let E=r(U,0,0,0);E.rotation.z=l*D/24,s(E,0,4,.2,1,7.7,.55,v[D%6]),lt(E,0,7.52,.61,.4,.68,g)}rt(C,0,8,0,8.33,h),a(C,0,8,1,2,2,.61,m),lt(C,0,8,1.67,1,1.65,h),nt(C,0,16,1,1,2.7,_).rotation.z=o;for(let D of[-1,1])s(C,D*5,3,0,.97,8,1,h).rotation.z=-D*.45;B.push(D=>{let E=V.spin,Z=E?N((Be()-E.at)/3e3):0;U.rotation.z=E?(l*6-l*E.i/24)*(1-(1-Z)**3):D*.27})}if(T==="wg"||T==="wcl"){let U=T==="wcl";for(let D=-1;D<=1;D++){let E=r(C,D*6,0,0),Z=U?p:v[2*D+3];for(let gt of[1,10])s(E,0,gt,0,5.45,1.5,5.45,m),rt(E,0,gt+.34,0,2.98,h,!0);for(let gt of[-1,1])s(E,2.5*gt,5.4,0,.39,9,.46,Z);if(s(E,0,5.42,-1.5,4.89,8,1,2629703),U){let gt=r(E,0,3,0);Zt(gt,5),gt.scale.setScalar(2.54),B.push(dt=>{gt.position.y=3.9+c(dt*2+D),gt.rotation.y=dt})}else{let gt=r(E,0,2,0);for(let dt=0;dt<10;dt++){let M=r(gt,0,dt*.76,0);M.rotation.y=dt*.54,s(M,0,0,0,2.84,.14,.12,g);for(let I of[-1,1])a(M,I*1.42,0,0,.34,.34,.34,I<0?u:d)}B.push(dt=>gt.rotation.y=dt*1.7+D)}}dn(C,0,11.9,2.5,18,2.16,[U?"MINI \u2022 ME":"GENE LAB"],"#351a48","#ffd572")}if(T==="ww"||T==="wmc"){for(let D of[-1,1])s(C,D*7,3,0,.7,6,.7,re),lt(C,D*7,6.8,0,.84,1.6,p);for(let D=0;D<8;D++)s(C,0,.37+D*.1,6-D,15,.4,.94,D%2?10056281:re);dn(C,0,5.8,0,14,2,[T==="ww"?"STAR WHALE":"SKY EXPRESS"],"#202445","#ffe7a0");let U=Ee[T]=r(we,0,0,0);if(T==="ww"){a(U,0,0,0,14,5.85,7,5656760),a(U,-1,-1.86,1,12.6,4.58,6.45,9561589),a(U,-4,.78,0,10,5.13,7.12,5260477);for(let E of[-1,1])a(U,-9,.17,5.86*E,1.04,1.17,.61,At),a(U,-9.32,.58,6.32*E,.36,.4,.22,g),a(U,-1,-2,6.74*E,4.7,1.16,2.2,8484078).rotation.z=-.46;let D=U.tail=r(U,10,0,0);a(D,4,1,0,6.1,2.8,3.1,4802986);for(let E of[-1,1])a(D,10,2.89,3*E,3,.98,4.95,7433181).rotation.y=-E*.53;for(let E=0;E<26;E++)lt(U,-9+E*.71,1.5+c(E*.64),5.91-E*.015,.12,.34,E%3?p:h);a(U,0,5.33,0,8,.89,4.6,d);for(let E of[-1,1])s(U,E*6,7,-2,.4,2.7,.4,re),a(U,E*6,8.47,-2,1.88,1.76,1.72,u);for(let E=0;E<5;E++)rt(U,-9,6.1,0,2.85-E*.31,v[E]);U.spray=fe(r(U,-9,5,0),42,5,6)}else{s(U,0,0,0,13,.29,9,11347270);for(let D=0;D<3;D++)s(U,0,.18+D*.06,0,12-D,.11,8-D,[h,m,9778774][D]);for(let D of[-1,1])for(let E=-4;E<=4;E++)s(U,D*6.75,.16,E,.97,.25,.27,h);for(let D=-2;D<=2;D++)s(U,D*2,.37,0,1.34,.11,1.34,h).rotation.y=o/4;fe(U,52,13,2)}}},A=function(T,C){let U=Ee[T];if(!U)return;let D=qe[T].room,E=T==="ww",Z=(D?Math.max(0,C-D.start)/1e3/e[T][4]:C/58e3)%1;if(U.visible=!!D||i.visible,!!U.visible)if(E)U.position.set(-210+88*c(l*Z),10+6*c(o*Z)+1.5*f(l*Z*4),98+19*c(l*Z*2)),U.tail.rotation.z=.21*c(4*l*Z),U.spray.rotation.y=l*Z*7;else{let gt=D?Yt.getPointAt(Z):oe(-213,0,130);U.position.set(gt.x,D?12+5*c(o*Z)+1.3*c(l*Z*5):3+.43*c(W),gt.z),U.rotation.z=D?.13*c(l*Z*8):0}},ut=function(T,C,U,D,E){let Z=Ee[C];if(!Z)return;let gt=U.slot,dt=C==="ww",M=oe((gt%4-1.5)*2.45,dt?6.2:.49,(Math.floor(gt/4)-1)*2);D.copy(Z.localToWorld(M)),T.body.rotation.z=Z.rotation.z;for(let I of T.legs)I.rotation.x=-1.25},bt=function(){let T=r(i,-174,0,115);for(let C=-2;C<=2;C++)s(T,C*2,.36,0,1.94,.65,3.5,re);s(T,0,1.8,0,4,3,3.5,12546896),nt(T,0,4.2,0,3.87,3.64,y),s(T,0,1.46,1.8,1.68,2.57,.13,m),lt(T,0,3,1.95,.4,.62,h),dn(T,0,4,2.4,5,1.1,["PET HOUSE"],"#211531","#ffecd5")},_t=function(T,C){let U=(...j)=>s(T,...j),D=(...j)=>a(T,...j),Z=[7964578,11228971,15440199,2696249,u,4274508,g,10051901,16759621,d,g,12747871,p,13529907,h,_,9071562,13600839,m,u,g,h,4470860,g,m,p,g,y][C],gt=T.feet=[],dt=T.tails=[],M=[-1,1];function I(j,$,q,ft){for(let Et of M)s(T,j+Et*ft,$,q,.18,.24,.11,x,.04),s(T,j+Et*ft+.03,$+.06,q+.06,.065,.065,.025,g)}function Y(j,$,q,ft=2){for(let Et of M)for(let Mt=0;Mt<ft;Mt++){let Tt=r(T,j*Et,q,(Mt*2-ft+1)*$);gt.push(Tt),s(Tt,0,-q*.43,0,.32,q,.37,C===14?u:Z),s(Tt,0,-q+.14,.1,.4,.27,.57,C===14?_:x)}}if(C<10||C>=20){let j=C===1,$=C===8,q=C===27,ft=j?2.15:1.13;if(D(0,1.29,0,1.14,.91,ft,Z),Y(.64,ft*.6,.85),$){U(0,2.8,.2,.72,3.6,.85,Z);for(let Mt=0;Mt<4;Mt++)U(.17*c(Mt*3),1.55+Mt*.72,.64,.37,.39,.04,re)}let Et=$?4.72:C===6?3.2:2.12;C===6&&U(0,2.17,.53,.62,2,.67,g);for(let Mt of C===22?[-1,0,1]:[0]){let Tt=Mt*1.27,Gt=ft*.83,Lt=Et-.33*Math.abs(Mt);U(Tt,Lt,Gt,1.56,1.35,1.34,Z,.32),I(Tt,Lt+.09,Gt+.67,.37),U(Tt,Lt-.26,Gt+.84,C===9?1.21:.86,.46,.55,[6,21,26].includes(C)?h:[3,22].includes(C)?7889015:g,.15),[6,21,26].includes(C)||U(Tt,Lt-.1,Gt+1.12,.31,.19,.13,x);for(let te of M)[1,7].includes(C)?D(Tt+.76*te,Lt-.16,Gt,.3,.69,.32,re):C===4?(D(Tt+.4*te,Lt+1.34,Gt,.27,1.13,.24,u).rotation.z=-te*.2,D(Tt+.4*te,Lt+1.34,Gt+.19,.15,.82,.1,g).rotation.z=-te*.2):[6,21,26].includes(C)||(nt(T,Tt+te*.51,Lt+.76,Gt,.34,.86,C===8?re:Z).rotation.z=-te*.28),C===3&&(U(Tt+te*.4,Lt+.13,Gt+.78,.72,.49,.16,At),U(Tt+te*.4,Lt+.27,Gt+.88,.36,.05,.04,p)),C===5&&(U(te*.77,1.27,1,.39,1.5,.46,x),U(te*.42,1.34,1.03,.28,.83,.18,g).rotation.z=-te*.35)}if(C===5&&U(0,1.38,1.2,.27,.69,.1,_),C===2&&D(0,.99,1.02,.67,.6,.4,g),C===23&&nt(T,0,3.33,1.19,.23,1.36,h),C===26&&rt(T,0,3.33,1,.88,h,!0),[21,24,25,26,27].includes(C)){let Mt=r(T,0,.42,0);Mt.scale.setScalar(1.91),T.flap=St(Mt,C===21?_:C===26?h:Z,C===26?3:1)}if(C===25||C===9)for(let Mt=0;Mt<6;Mt++)lt(T,0,2-Mt*.14,-Mt*.43,.3,.62-Mt*.045,C===25?g:d);if(q&&rt(T,0,1.86,0,2.45,p,!0),[0,1,2,3,4,20,21,24].includes(C))for(let Mt=0;Mt<(C===20?9:1);Mt++){let Tt=r(T,0,1,-ft*.73);dt.push(Tt),Tt.rotation.z=C===20?(Mt-4)*.38:.43;let Gt=C===20?2.77:1.36;a(Tt,0,Gt*.5,0,.33,Gt*.57,.44,C===20?u:Z),lt(Tt,0,Gt,0,.33,.57,g)}C===7&&D(0,2.98,1,.34,.3,.31,16748544);return}if(Y(.65,0,.81,1),C===10&&(U(0,2,-.61,2,2.7,.64,g),D(0,1.1,.43,1.14,.73,1.29,g),D(0,1.72,.57,.85,.14,.96,p),U(0,3.41,-.62,2.17,.15,.72,p),I(0,2.66,-.26,.43)),C===11){U(0,1.81,0,2,2.54,1.64,Z,.2),U(0,3.12,0,2.24,.25,1.92,g),U(.24,3.67,0,.28,1.34,.3,u).rotation.z=-.3;for(let j=0;j<9;j++)D((j%5-2)*.37,.91+Math.floor(j/5)*.37,.83,.17,.17,.17,x);I(0,2.33,.86,.46)}if(C===12&&(U(0,2.45,0,2.21,3.66,1.8,Z,.19),U(0,2.87,0,2.22,.12,1.86,x),U(.8,1.97,.92,.14,1.13,.17,g),I(0,3.62,.92,.42)),C===13||C===17){D(0,1.76,0,1.34,1.28,1,Z);for(let $ of M)C===13&&(D($*1.2,1.17,.67,.51,.88,.61,re),U($*1.3,1.96,.7,.31,.83,.31,g));I(0,2,1,.43);let j=r(T,0,.56,-.45);j.scale.setScalar(2),T.flap=St(j,g)}if(C===14){for(let j=-4;j<=4;j++)D(j*.39,1.3+.12*j*j,0,.55,.62,.55,Math.abs(j)===4?re:h);I(0,1.42,.56,.42)}if(C===15){U(0,1.25,0,3,1.26,1.9,g,.32),U(0,2,0,3.56,.56,2.14,16742749,.22);for(let j=-2;j<=2;j++)U(.65*j,2.3,0,.18,.05,2,g).rotation.y=.36;I(0,1.29,.97,.52)}if(C===16&&(U(0,1,0,3.6,.53,2.24,re),U(0,1.36,0,3.48,.48,2.17,g),U(.63,1.7,0,2.23,.4,2.29,y),D(-1,1.76,0,.6,.26,.9,u),I(.63,1.69,1.16,.45)),C===18){U(0,1.31,0,2.1,.5,1.8,p),U(0,2.37,-.7,2.1,2.42,.41,p);for(let j of M)U(1.08*j,1.64,0,.28,.71,1.78,x);I(0,2.73,-.48,.38)}if(C===19){U(0,2,0,2.44,2.6,1.12,u,.27);for(let j of M)U(.82*j,2,.57,.21,2.52,.12,h),U(.48*j,3.8,0,.13,1.4,.18,g);U(0,4.5,0,1.21,.23,.36,x),I(0,2.29,.62,.42)}},Jt=function(T,C){let gt=[-1,1],dt=[],M=(...q)=>s(T,...q),I=(...q)=>a(T,...q);function Y(q,ft,Et=.4){for(let Mt of gt)I(Mt*Et,q,ft,.24,.29,.14,g),I(Mt*Et,q,ft+.11,.12,.17,.07,x),I(Mt*Et-.04,q+.07,ft+.17,.04,.05,.03,g)}function j(q,ft,Et){for(let Mt of gt){let Tt=r(T,ft*Mt,q,0);dt.push(Tt),Et(Tt,Mt)}}let $=()=>{};if(C<=10){let q=C===10,ft=C===9,Et=q?p:ft?6313886:9462082,Mt=q?1.98:2.8;j(.64,.37,(Tt,Gt)=>{s(Tt,0,-.19,0,.51,.59,.62,q?16763030:m),s(Tt,0,-.49,.12,.63,.29,.93,q?u:re)}),M(0,q?.92:1.42,0,1.54,q?.84:1.64,1.18,Et,.18),I(0,Mt,0,q?1.4:1.12,q?1.21:1.08,1.01,16763030),Y(Mt,1);for(let Tt of gt)I(Tt*.72,Mt-.28,.77,.22,.13,.13,16749693);if(q)I(0,.66,.23,.91,.46,.73,g),rt(T,0,Mt+1.34,0,.24,h),I(0,Mt-.48,1.04,.43,.32,.15,u),rt(T,0,Mt-.62,1.24,.22,p),j(.98,1,(Tt,Gt)=>{a(Tt,0,0,.6,.31,.33,.49,16763030),Gt>0&&(s(Tt,.38,.3,.6,.14,1,.14,h),a(Tt,.38,.93,.6,.43,.43,.43,_))});else{for(let Tt of gt)M(.94*Tt,1.42,0,.42,1.14,.67,Et);if(ft){for(let Tt=-3;Tt<=3;Tt++)I(.31*Tt,Mt+.93-.06*Tt*Tt,0,.44,.55,.79,g);for(let Tt of gt)rt(T,Tt*.42,Mt,1.18,.4,x),I(Tt*.27,Mt-.43,1,.36,.14,.2,g);M(0,Mt,1.2,.23,.07,.1,x),M(1.32,1,.53,.17,2,.17,re),I(1.25,2,.53,.35,.19,.19,h)}else M(0,Mt+.73,0,2.77,.21,2.35,re),M(0,Mt+1,0,1.89,.64,1.59,3784569,.16),M(.36,1.34,.62,.49,.58,.1,16745021).rotation.z=.22,M(-1.34,2,-.45,.17,4.26,.17,re).rotation.z=.14,I(-1.85,3.51,-.5,.81,.85,.75,_),I(.83,1.24,1.04,.78,.38,.62,9546440),I(.83,1.52,1.04,.65,.07,.55,x),lt(T,.83,1.69,1.05,.2,.27,h)}$=Tt=>dt.forEach((Gt,Lt)=>Gt.rotation.x=.44*c(Tt*(ft?3:7)+Lt*o))}else if(C===11){for(let q=0;q<14;q++){let ft=.69-q*.035;dt.push(I(0,ft,-q*.38,ft,ft,ft,q%3?3784569:h))}I(0,1.65,0,.67,1.48,.64,3784569),I(0,2.2,-.31,1.25,1.33,.43,d),I(0,2.93,.42,1.07,.81,.87,3784569),Y(3,1.2);for(let q of gt)M(q*.14,2.51,1.65,.09,.09,1,u).rotation.y=q*.23;$=q=>dt.forEach((ft,Et)=>ft.position.x=.85*c(q*4-Et*.63)*Et/13)}else if(C===12){I(0,2,0,1.51,1.61,1.35,y),Y(2.26,1.28,.54),rt(T,0,1.63,1.35,.3,u);for(let q=0;q<8;q++){let ft=r(T,0,.9,0);ft.rotation.y=q*o/4;let Et=r(ft,.83,0,0);dt.push(Et),a(Et,.66,0,0,1,.44,.4,u),a(Et,1.53,.25,0,.38,.54,.34,y)}$=q=>dt.forEach((ft,Et)=>ft.rotation.z=.43*c(q*5+Et))}else if(C===13)I(0,1.15,0,1.68,.88,1,_),Y(2.04,.48,.64),j(1.55,1.86,(q,ft)=>{a(q,0,0,0,.63,.68,.53,16745021);for(let Et of gt)nt(q,Et*.34,.68,0,.34,1,_).rotation.z=-Et*.32;for(let Et=0;Et<3;Et++)s(T,ft*(1.12+Et*.41),.53,.68-Et*.6,.23,1.37,.28,_).rotation.z=.62*ft}),$=q=>dt.forEach((ft,Et)=>ft.rotation.z=.55*c(q*6+Et*o));else if(C===14){I(0,.51,0,1,.51,1.95,d),I(0,1.75,-.43,1.47,1.48,1.32,16745021);for(let q of gt){for(let ft=0;ft<15;ft++)I(q*1.39,1.78+ft*.057*c(ft*.58),-.43+ft*.057*f(ft*.58),.15,.16,.16,h);M(q*.44,1.68,1.45,.12,1.55,.15,3784569)}I(0,1.13,1.42,.88,.76,.61,d),Y(2.51,1.53,.44),$=q=>T.scale.z=1+.13*c(q*4)}else if(C===15){M(0,1.56,0,1.98,1.84,1.2,9546440,.16),M(0,3,0,2.35,1.43,1.6,x,.18),M(0,3,.83,1.97,.41,.12,p),M(0,3.99,0,.14,.65,.14,g),I(0,4.4,0,.29,.29,.29,_),j(2.04,1.52,q=>{s(q,0,-.44,0,.74,1.4,.9,m),s(q,0,-1.17,0,.99,.71,1.12,16745021)});for(let q of gt)M(q*.59,.39,0,.96,.76,1.53,x);$=q=>dt.forEach((ft,Et)=>ft.rotation.x=-1.1+c(q*4+Et*o))}else if(C===16){M(0,.52,0,1.86,1,1.53,16745021,.15),I(0,2.3,0,.91,2,.85,3784569),Y(2.85,.78),j(1.71,.54,(q,ft)=>{s(q,.54*ft,0,0,1.3,.51,.54,3784569),a(q,ft*1.13,.56,0,.36,.98,.39,3784569)});for(let q=0;q<6;q++)I(.35*c(q*o/3),4.2+.35*f(q*o/3),0,.27,.26,.25,u);$=q=>dt.forEach((ft,Et)=>ft.rotation.z=.47*c(q*5+Et))}else{I(0,2.3,0,1.23,1.38,1.22,d),Y(2.64,1.13,.51),I(0,1.63,0,2.46,.61,2.46,9546440);let q=r(T,0,1.62,0);for(let ft=0;ft<12;ft++)a(q,2.36*c(ft*o/6),0,2.36*f(ft*o/6),.22,.22,.22,v[ft%6]);nt(T,0,.69,0,.87,1.56,p),$=ft=>q.rotation.y=ft*3}T.animate=q=>{T.position.y=(C===17?.43:.13)*Math.abs(c(q*3)),T.rotation.z=.055*c(q*4),$(q)}},Ft=function(T,C,U){if(U>=8)return Jt(T,U);let D=C.body.clone();if(D.visible=!0,D.position.set(0,0,0),D.rotation.set(0,0,0),D.scale.setScalar(1.55),T.add(D),(U===0||U===5)&&(D.children.slice().forEach((E,Z)=>{Z<6?E.visible=U!==5:(E.scale.multiplyScalar(2.46),E.position.y=(E.position.y-1.55)*2.46+(U===5?1.32:2.62))}),U===5&&(D.visible=!1),U===5)){let E=r(T,0,0,0);Vt(E,g),E.scale.setScalar(3.4),s(E,0,1.17,0,1.22,.33,1,re)}if(U===1){D.position.y=2;for(let E of[-1,1])s(T,E*.32,1.3,0,.43,2.6,.5,m)}if(U===2)for(let E of[2,3])D.children[E].scale.y=3.6,D.children[E].rotation.x=-.4;if(U===3&&(D.scale.z=.12,D.scale.x=3),U===4)for(let E of[-1,1])a(T,1.27*E,1.6,0,.81,.82,.68,_);if(U===6)for(let E=0;E<8;E++){let Z=r(T,0,1.2,0);Z.rotation.y=l*E/8,s(Z,1,0,0,2,.22,.24,y),s(Z,2,-.55,0,.24,1.55,.24,x).rotation.z=.34}if(U===7){D.position.y=2;for(let E=0;E<7;E++)rt(T,0,.26+E*.3,0,.79,v[E],!0)}},Xt=function(T,C){let U=Math.floor(C/2),D=[h,p,_,10353407,y,g,u,d,g,x,p,_,h,y,u,h,p,d,u,y,_,h,p,d][C];if(U===0||C===18){let E=r(T,0,.18,-.56);E.scale.setScalar(2.3),St(E,D,3)}if(U===1||U===8){rt(T,0,3.23,0,1.04,D,!0);for(let E of[-1,1])for(let Z=0;Z<4;Z++)lt(T,E*(.39+Z*.24),3.6+(U===8?Z*.51:0),0,.22,.56+Z*.14,D).rotation.z=E*(U===8?-.56:.12)}if(U===2||U===6||C===19){for(let E=0;E<(C===12?6:2);E++)rt(T,0,2.36+E*.085,-.82,2.25+E*.16,C===12?v[E]:D,U===2).rotation.z=E*.22;for(let E=0;E<7;E++)a(T,2.42*c(E*.9),2.42+2.42*f(E*.9),-.8,.22,.22,.22,C===5?g:v[E])}if(U===3){s(T,0,1.6,-.9,3.1,3,.22,D);for(let E=-3;E<=3;E++)s(T,E*.42,1.6,-.75,.32,2.84,.13,C===6?v[E+3]:g)}if(U===4)for(let E of[-1,1])nt(T,1*E,3.94,0,.6,C===8?2.8:1.46,D).rotation.z=-E*.37,lt(T,E,3.89,.23,.27,.84,u);if(U===5||C===20)for(let E=-4;E<=4;E++){let Z=r(T,0,.67,-.89);Z.rotation.z=.41*E,a(Z,0,2.1,0,.4,2.12,.36,D),lt(Z,0,4,0,.34,.54,C===10?d:h)}if(U===7||C===21)for(let E=0;E<7;E++){let Z=r(T,2.6*c(E*.9),2.7+1.62*f(E*.9),.5*c(E));C===14?(a(Z,-.17,0,0,.26,.28,.22,D),a(Z,.17,0,0,.26,.28,.22,D),lt(Z,0,-.2,0,.4,.36,D)):C===21?(s(Z,0,0,0,.6,.8,.6,_),s(Z,0,-.52,0,.12,.47,.12,D)):lt(Z,0,0,0,.38,.65,D)}if(C===16)for(let E of[-1,1])for(let Z=0;Z<3;Z++)s(T,E*(1.94+Z*.24),1+Z,.1,.44,1.53,.32,D).rotation.z=Z%2?.55:-.55;if(U===11)for(let E=0;E<10;E++)lt(T,c(E*.54),1+.47*c(E),-1-E*.48,.63-E*.043,1-E*.063,C===22?v[E%7]:D)},Me=function(){R=!0,s(i,-204,-.7,112,272,1.3,66,2367559);for(let D=0;D<15;D++){let E=-55-D,Z=pi(E,118.5);s(i,E,Z-.44,118.5,.93,.75,6.2,D%2?6838178:8549306);for(let gt of[-1,1])s(i,E,Z,118.5+gt*3,.98,.25,.3,h),D%3===1&&lt(i,E,Z+.88,118.5+gt*3,.54,1.24,D%2?p:u)}let T=rt(i,-69,3,118.5,6.2,h);T.rotation.y=.9;for(let D of[-1,1]){let E=r(i,-71,.32,118.5+D*5.4);E.scale.setScalar(2.8),Zt(E,9)}fe(r(i,-64,1,118.5),70,12,8);let C=a(i,-259,14,94,7,7,3,h);a(i,-256,15,96,5.9,5.9,3,x);let U=fe(r(i,-176,.7,135),660,180,17);B.push((D,E)=>{C.scale.setScalar(E?9:7),U.position.y=c(D),U.material.size=E?.48:.18});for(let D=0;D<46;D++){let E=-336+D*47%261,Z=[83,112,142][D%3],gt=r(i,E,.1,Z);gt.scale.setScalar(1+D%4*.42),D%3?(s(gt,0,1,0,.45,2,.45,m),nt(gt,0,2,0,1.56,3,1402213),nt(gt,0,3.3,0,1.13,2.6,2525572),lt(gt,0,4.65,0,.23,.47,p)):(lt(gt,0,1,0,.69,1.84,v[D%7]),rt(gt,0,1,0,1.2,h,!0))}for(let D=0;D<8;D++){let E=r(i,-91-D*24,6,87);nt(E,0,0,0,4,5,5391999).rotation.x=o,a(E,0,2.5,0,4.1,.7,4,d),lt(E,0,4.7,0,1.4,3,v[D%7]),B.push(Z=>E.position.y=6+c(Z+D))}for(let[D,[E,Z,gt,dt]]of Object.entries(e)){let M=S[D]=r(i,gt,0,dt-7);if(z(D,M),rt(M,0,.19,0,10.1,h,!0),a(M,0,0,0,10,.32,10,4733040),D==="wk"){let I=r(M,0,2,-2);Zt(I,10),I.scale.setScalar(6),nt(M,0,4,-2,6,9,y),a(M,0,3,4,5,3,4,x),a(M,0,5,4,4.4,.85,3.5,d),rt(M,0,5,4,4.6,h,!0);let Y=s(M,2,7,4,.46,7,.46,h);B.push(j=>{Y.position.x=2*c(j*3),Y.rotation.z=.52*c(j*3),I.rotation.y=c(j)*.4}),fe(r(M,0,5,4),60,6,6)}else if(D==="wd"){let I=r(M,0,7,0);ie(I,0),I.scale.setScalar(4),B.push((Y,j)=>{I.position.set(j?-45+c(Y*.5)*38:0,8+2*c(Y)+(j?14:0),0),I.flap.forEach(($,q)=>$.rotation.z=(q?1:-1)*(.5+c(Y*3)*.56))})}else if(D==="we"){for(let I=-1;I<=1;I++){let Y=I*5;s(M,Y,1.2,0,4.8,2,5,m),rt(M,Y,2.24,0,2.45,h,!0);let j=a(M,Y,5,0,2.2,3,2.2,v[2*I+3]);B.push($=>j.position.y=6+c($*2+I)),lt(M,Y,10,0,.5,1,h)}fe(M,85,16,11)}else if(et(D)){let I=+D[1],Y=v[I+1];s(M,0,3,0,15,6,9,m),s(M,0,3,4.6,13,4,.2,Y),s(M,0,2.1,4.85,3,4,.3,x);for(let j=-4;j<=4;j++)s(M,j*1.7,6,5,1.7,.65,3,j%2?g:Y).rotation.x=.3;if(I===0&&X(r(M,0,9,0),0).scale.setScalar(2.4),I===1&&nt(M,0,10,0,6,9,y),I===2&&lt(M,0,10,0,3,5,p),I===3){let j=r(M,0,7,0);Zt(j,5),j.scale.setScalar(4)}}else if(D==="wp"||D==="wb"){for(let I=0;I<4;I++){let Y=rt(M,0,D==="wb"?1+I*.52:7,I*.48,9-I*1.55,v[I],D==="wb");D!=="wb"&&B.push(j=>Y.rotation.y=j*.64+I)}if(D==="wb"){let I=M.dummy=r(M,0,2,0);Zt(I,6),I.scale.setScalar(3)}}}pe(),ee(),bt()},X=function(T,C){let U=r(T,0,0,0),D=[h,p,u,_,g,d,u,y,g,h][C];if(C<5){s(U,0,0,0,4.7,.16,.19,D);for(let E=-2;E<=2;E++)s(U,-2,-.05,E*.17,1.22,.32,.16,C===2?v[E+2]:E%2?h:D).rotation.y=.15*E}if(C===5&&(s(U,0,0,0,2,.68,1,d),s(U,1.3,.44,0,.18,1.5,.18,g).rotation.z=-.6,s(U,-1.3,0,0,1,.3,1.64,x)),C===6||C===8){s(U,0,0,0,3.2,.6,1.6,D,.27),s(U,0,.55,-.74,3.2,1.4,.26,D);for(let E of[-1,1])s(U,E*1.48,.4,0,.34,1,1.6,D);C===8&&a(U,0,.35,0,1.38,.18,.65,p)}if(C===7)for(let E=-4;E<=4;E++)s(U,E*.47,Math.abs(E)**2*.03,0,.48,.17,2,E%3?D:h);if(C===9)for(let E=-4;E<=4;E++)a(U,E*.42,E*E*.069,0,.44,.42,.54,Math.abs(E)===4?x:D);for(let E=0;E<7;E++)lt(U,-2.3-E*.41,.16*c(E),.37*f(E),.1,.19,v[C===2?E:5]);return U},H=function(T,C,U){let D=v[(U+2)%7];if(C===1)if(U===0)nt(T,0,3.9,0,.94,1.65,m),s(T,0,3.18,0,2.36,.15,2.3,y);else if(U===6)for(let E=0;E<6;E++)lt(T,.63*c(E),3.35,.63*f(E),.23,.56,p);else if(U===8)for(let E of[-1,1])s(T,E*.29,.39,.15,.54,.72,.83,m);else s(T,0,1,-.58,1.6,2,.2,U===5?h:D),U!==2&&nt(T,0,.93,0,U===3?1.18:.87,1.9,U===4?x:U===5?h:D),lt(T,0,1.58,.49,.16,.21,h);else if(C===2)s(T,.9,1.65,.49,.1,2,.1,h).rotation.z=-.26,U===4?a(T,1.2,2.8,.49,.5,.5,.18,u):U===5?rt(T,1.2,2.8,.49,.39,h):lt(T,1.2,2.8,.49,.32,.63,[p,_,u,h,g,g,d,h][U]),fe(r(T,1.2,2.56,.5),12,1,1);else if(C===3)if(U===0||U===6){let E=r(T,0,1,-.58);E.scale.setScalar(1.5),St(E,U?u:p,2)}else if(U===4||U===5)Zt(r(T,-2,1,0),U===4?7:5);else{rt(T,0,U===3?.1:3.8,0,1.14,U===9?h:D,!0);for(let E=0;E<8;E++)lt(T,c(E*o/4),U===3?.24:3.96,f(E*o/4),.14,U===1?.49:.23,h)}},yt=function(T){openPanel(),add(content,"small","THE WITCHING WORLD   \u2726   Where Magic Has No Limits."),add(content,"h2",T)},ct=function(T){dialog.close(),Qt("office").scrollIntoView();let[,,C,U]=e[T];je(C,(T==="wc"?9:5)-U*.6,w()?Math.max(32,Ze*22):T==="wc"?83:62,!0)},Pt=function(){yt("The Witching World"),add(content,"p","One magical companion, for life. Visit the Creature Hatchery to choose an egg."),ht(content,"Cross the bridge",()=>{dialog.close(),Qt("office").scrollIntoView(),je(-63,-67,36,!0)}),ht(content,"Overview",()=>{dialog.close(),je(-204,-65,272,!0)}),ht(content,di?"Sound on":"Sound off",()=>{di=!di,di&&(wt??=new AudioContext,wt.resume(),G()),Pt()});for(let[T,[C]]of Object.entries(e))ht(content,C,()=>ct(T))},G=function(){if(di){wt??=new AudioContext,wt.state==="suspended"&&wt.resume();for(let T=0;T<4;T++){let C=wt.currentTime+T*.13,U=wt.createOscillator(),D=wt.createGain();U.frequency.value=[392,494,587,784][T],D.gain.setValueAtTime(.046,C),D.gain.exponentialRampToValueAtTime(1e-4,C+.55),U.connect(D),D.connect(wt.destination),U.start(C),U.stop(C+.6)}}},L=function(T,C){let U=async(D,E)=>{await ve("petCare","",{item:D,hat:E})&&(dialog.close(),D===6&&ct("we"),(D===5||D===6)&&(rn=ne(),si=!0,Cn()))};["Feed","Pet \u2665","Dance","Nap","Dress up","Giant ride","Pet house","Stop"].forEach((D,E)=>ht(T,D,()=>E===4?tn("Dress up",["Bare","Crown","Wizard hat","Blossom"],Z=>U(E,Z)):U(E))),C.evolved?add(T,"p","\u2726 Evolved"):C.at+864e5<=Be()?ht(T,"Evolve \u2726",()=>U(8)):add(T,"p","Evolution opens 24 hours after hatching.")},O=function(T){yt("\u2726 "+t[4][T.i]),add(content,"p","Saved to Backpack \xB7 Magic Collection. Next spin at midnight in Bangkok."),ht(content,"Wear now",async()=>{await ve("equipMagic","w4",{slot:4,item:T.i})&&dialog.close()}),ht(content,"Close",()=>dialog.close())},pt=function(T){let C=Ue(),U=V.fx[C],D=V.pets[C]?.act;if(!C||ne()?.liveRoom){J.hidden=!0;return}let E=U?.end>T?U:D?.i===5&&D.end>T?D:null;if(J.hidden=!E,!E)return;J.style.top=$t.hidden?"99px":"150px",st.hidden=E.kind!=="wcl";let Z=(E.kind==="wk"?sl.forms[E.type]:E.kind==="wg"?Ct[E.type]:E.kind==="wcl"?"Mini Me":"Dismount")+" \xB7 "+Math.ceil((E.end-T)/1e3)+"s \xD7 Restore";mt.textContent!==Z&&(mt.textContent=Z)},Kt=function(T,C,U,D,E){let Z=C.act?.end>Be()?C.act.i:-1,gt=[C.hat,C.evolved,Z].join("/");if(T.look!==gt){T.look=gt,T.acc?.removeFromParent();let dt=T.acc=r(T,0,0,0);if(C.hat===1)for(let M=-1;M<=1;M++)nt(dt,M*.4,1.56,0,.36,1,h);if(C.hat===2&&(s(dt,0,1.3,0,2,.15,1.6,m),nt(dt,0,1.95,0,.88,1.54,y)),C.hat===3)for(let M=0;M<6;M++)a(dt,.4+.35*c(M*o/3),1.62+.35*f(M*o/3),.5,.27,.27,.24,u);if(C.evolved&&St(dt,h,1.35),Z===0&&(a(dt,0,.25,1.2,.5,.5,.5,_),lt(dt,0,.83,1.2,.12,.27,d)),Z===1){for(let M of[-1,1])a(dt,M*.25,2.4,0,.34,.34,.28,u);nt(dt,0,2.04,0,.54,.8,u).rotation.z=o}Z===3&&dn(dt,0,2,.4,2,.9,["Zzz"],"#221942","#fffaff")}T.scale.setScalar(E?2.72:C.evolved?1.18:.91),E&&T.position.set(D.x,D.y-3,D.z+.2),Z===2&&(T.rotation.y=U*6,T.position.y+=.31*Math.abs(c(U*6))),Z===3&&(T.rotation.z=1.46),T.acc&&(T.acc.position.y=Z===0?.45*c(U*6):Z===1?.28*c(U*3):0)},Ne=function(T,C,U,D,E){T.minis||(T.path=[],T.minis=Array.from({length:U.type},()=>{let gt=C.clone();return gt.visible=!0,gt.scale.setScalar(.8),T.group.add(gt),gt}));let Z=T.path;(!Z.length||Z[0].distanceTo(E)>.45)&&(Z.unshift(E.clone()),Z.length=Math.min(Z.length,48)),T.minis.forEach((gt,dt)=>{let M=D*.84+l*dt/U.type,I=(dt+1)*1.65,Y=.2*c(D*6+dt),j=Z[Math.min(Z.length-1,dt*3+3)];if(gt.position.set(0,Y,I),gt.rotation.set(0,C.rotation.y,0),!U.mode&&Z.length>dt*3+3&&gt.position.copy(j).sub(E),U.mode===1&&gt.position.set(4*c(M),Y,4*f(M)),U.mode>=2&&gt.position.set((dt%5-2)*1.7,U.mode===2?Math.abs(c(D*6+dt)):0,2+2*Math.floor(dt/5)),U.mode===2&&(gt.rotation.z=.6*c(D*5+dt)),U.mode===3)for(let $ of[0,1])gt.children[$].rotation.x=-1.48;U.mode===4&&(gt.position.z+=Math.abs(dt%5-2)+Y)})},be=function(T,C=!1){yt(C?"Magic Collection":e["w"+T][0]),t.forEach((U,D)=>U.forEach((E,Z)=>{let gt=V.bag.includes(D+":"+Z),dt=V.gear[Ue()]?.[D]===Z;(C?!gt:D!==T||D===3&&Z>=8)||ht(content,(dt?"Remove \xB7 ":gt?"Equip \xB7 ":"Wear free \xB7 ")+E,async()=>{await ve("equipMagic","w"+D,{slot:D,item:dt?-1:Z})&&(Bt.toast(dt?"Removed":E+" \xB7 Backpack"),dialog.close())})})),ht(content,"LEAVE",()=>dialog.close())},Pe=function(){yt("Your Magical Companion"),window.petInfo(content,Ue(),!0),ht(content,"LEAVE HATCHERY",()=>dialog.close())},tn=function(T,C,U){yt(T),C.forEach((D,E)=>ht(content,D,()=>{dialog.close(),U(E)})),ht(content,"Cancel",()=>dialog.close())},Ci=function(T,C){if(C===0&&(Vt(T,h),s(T,0,.37,.63,.61,.2,.32,_),T.scale.setScalar(2)),C===1||C===3){let U=a(T,0,1.5,0,2,2,2,u);C===1&&(U.material=Sn.bubbleW??=new ii({color:p,transparent:!0,opacity:.42}))}if(C===2)for(let U=0;U<7;U++)s(T,c(U*3)*2,U*.91,f(U),.8,.28,.27,h,.12).rotation.z=U;if(C===4)for(let U=0;U<7;U++)rt(T,0,U*.65,0,.5+U*.33,v[U],!0);if(C===6){let U=r(T,0,2,0);Vt(U,g),U.scale.setScalar(3)}C===8&&X(T,6)},Ri=function(T,C,U,D,E){if(C==="wd"){let Z=T.mount=r(T,0,-1.1,2.45);ie(Z,U),Z.scale.setScalar(1.95)}if(C==="we"){T.egg=r(T,0,0,1.3);for(let Z of[-1,1])a(T.egg,Z*.42,1.4,0,.77,1.52,1,v[1+E.egg*2]);lt(T.egg,0,1.6,1,.15,.71,g),fe(T,66,5,5)}C==="wb"&&(U>=0&&Ci(T,U),E.dummy?.until>Be()&&Ci(r(T,3,0,0),E.dummy.i))},Hn=function(T,C,U,D){if(!C)return;let E=Ke?0:gi,Z=C.type,gt=T.root.position;if(!T.familiar){let Y=T.familiar=r(we,gt.x,gt.y,gt.z);Zt(Y,Z),Y.scale.setScalar(.91),lt(Y,0,1.82,0,.1,.22,k[Z])}let dt=T.familiar;if(dt.visible=!D&&T.root.visible,!dt.visible)return;let M=oe(gt.x+1.97,gt.y+.8+.32*c(E*(2+Z*.1)+Z),gt.z+.41),I=dt.position.distanceTo(M);dt.position.lerp(M,I>9||!U?1:Math.min(1,U*(4+I))),dt.rotation.y=.37*c(E+Z),dt.rotation.z=.11*c(E*3+Z),dt.flap?.forEach((Y,j)=>Y.rotation.z=(j?1:-1)*(.53+.51*c(E*6)))},{sites:e,goods:t,pets:n}=sl,i=Dt(we,0,0,0),s=at,r=Dt,a=Ui,o=Math.PI,l=2*o,c=Math.sin,f=Math.cos,h=16764517,u=16735657,p=5696250,m=3155025,y=8473820,g=16773594,d=3464365,x=1577778,_=15684942,v=[_,p,y,d,u,h,g],k=[_,p,u,16749111,g,12945919,d,13430271,8900351,13472630,y,_,h,16762843,7627692,16772497],P=["Fire","Ice","Rainbow","Thunder","Shadow","Golden"],F=["Duck","Bubble","Banana Rain","Ball","Tornado","Tiny","Big Head","Dance","Flying Chair"],B=[],b={},S={},N=T=>Math.min(1,Math.max(0,T)),et=T=>/^w[0-3]$/.test(T),w=()=>jt.clientWidth<760||jt.clientHeight<430,R=!1,W=0,V={pets:{},gear:{},bag:[],fx:{}},it=!1,ot=!1,wt,Nt=-1,Ht=(T,C,U,D,E,Z)=>{let gt=new ze(E,Sn[Z]??=new ii({color:Z}));return T.add(gt),gt.position.set(C,U,D),gt},le=new Yr(1,1,8),me=new Ja(1),vt=new sr(1,.055,6,32),Ee={},Yt=new Ni([[-213,136],[-297,112],[-245,25],[-136,0],[-60,0],[0,0],[62,0],[136,8],[108,44],[94,105],[0,118],[-98,114]].map(([T,C])=>oe(T,0,C)),!0),Ct=["Mega Head","Stilts","Gorilla Arms","Paper Cutout","Muscle Mania","Rolling Head","Spider Legs","Slinky","Wandering Beggar","Grandpa","Giant Baby","King Cobra","Disco Octopus","Mega Crab","Turbo Snail","Boxing Robot","Dancing Cactus","Alien Saucer"],ht=(T,C,U)=>{let D=Wt(T,C,U);return D.className="chip",D};Qt("witchGate").onclick=Pt;let It=Wt(jt,"\u2726 Witching World",Pt);It.className="jpTitle witchAtlas",It.hidden=!0;let $t=Wt(jt,"",async()=>{Be()%9e5>=6e4||await ve("hour")&&Bt.toast("Witching Hour Halo \xB7 Backpack")});$t.className="jpTitle witchHour",$t.hidden=!0;let J=add(jt,"div","","magicTools");J.style.cssText="position:absolute;top:99px;right:6px;z-index:19;max-width:62%;text-align:right;pointer-events:auto";let st=ht(J,"Formation",()=>tn("Mini Me",["Follow","Circle","Dance","Sit","Army"],T=>ve("cloneMode","",{item:T}))),mt=ht(J,"Restore",()=>V.fx[Ue()]?.end>Be()?ve("restoreW",""):ve("petCare","",{item:7}));window.petInfo=(T,C,U)=>{let D=V.pets[C];if(D?.at&&(add(T,"h3","\u2726 "+(D.name||n[D.type])),add(T,"p",n[D.type]+" \xB7 "+new Date(D.at).toLocaleDateString("en-GB",{timeZone:"Asia/Bangkok"})),U)){L(T,D);let E=add(T,"input");E.maxLength=24,E.placeholder="Companion name",E.value=D.name,ht(T,"Save pet name",async()=>{E.value.trim()&&await ve("namePet","",{name:E.value.trim()})&&(Bt.toast("Companion name saved"),dialog.close())})}},window.witchBag=T=>{window.petInfo(T,Ue(),!0),ht(T,"\u2726 Magic Collection \xB7 "+V.bag.length,()=>be(0,!0))},window.showPet=()=>{if(!ne())return Qt("mine").click();V.pets[Ue()]?Pe():ct("we")},window.witchBagPage=()=>{yt("Magic & Pet"),window.witchBag(content),ht(content,"Backpack",()=>Bt.backpack())},window.magicInventory=()=>V.bag.map(T=>{let[C,U]=T.split(":").map(Number);return{magic:!0,id:"magic:"+T,name:t[C]?.[U],slot:"Magic",k:C,i:U,worn:V.gear[Ue()]?.[C]===U}}).filter(T=>T.name),window.toggleMagic=T=>ve("equipMagic","w"+T.k,{slot:T.k,item:T.worn?-1:T.i});async function kn(T,C){let U=ne();if(!U)return Bt.toast("Use your personal link to play");if(!it){if(T==="we"&&V.pets[Ue()])return Pe();if(!C){if(di&&(wt??=new AudioContext,wt.resume()),U.liveRoom&&(!confirm("Leave your current game?")||!await ve("leave",U.liveRoom)))return;if(et(T)){let[,,D,E]=e[T];await ve("jump","",{x:D,z:E+2})&&be(+T[1]);return}if(T==="wt"&&V.spin?.day===Math.floor((Be()+252e5)/864e5))return O(V.spin);if(T==="we")return tn("One egg, one permanent companion",["Rose Quartz","Jade","Sunstone"],D=>kn(T,{item:D}));if(T==="wd")return tn("Choose a dragon",P,D=>kn(T,{item:D}));if(T==="wb"&&!confirm("Join the arena? Other participants can cast temporary spells on you until you leave."))return;if(T==="wk"){yt("Choose three ingredients");let D=new Set;for(let[E,Z]of["Dragon Tears","Moon Dust","Frog Slime","Rainbow Mushrooms","Ghost Candy","Golden Feathers","Monster Hair","Crystal Powder"].entries()){let gt=ht(content,Z,()=>{D.has(E)?D.delete(E):D.size<3&&D.add(E),gt.textContent=(D.has(E)?"\u2713 ":"")+Z,D.size===3&&(dialog.close(),kn(T,{recipe:[...D]}))})}ht(content,"Cancel",()=>dialog.close());return}}it=!0;try{if(await ve("play",T,C||{consent:T==="wb"})){if(T==="wt"){G();let D=V.spin;setTimeout(()=>{D&&!dialog.open&&O(D)},3050);return}T==="wp"&&Bt.toast("Welcome \xB7 "+V.destination),an(),rn=U,si=!0,ce=68/(w()?24:46),hs(1),Cn(),G()}}finally{it=!1}}}window.witchSite=T=>e[T];let oi;window.witchSync=T=>{if(!T.magic)return;V=T.magic,clearTimeout(oi);let C=Object.values(V.fx).map(U=>U.end).filter(U=>U>T.now);C.length&&(oi=setTimeout(()=>{Qe(0),window.pullWorld()},Math.max(0,Math.min(...C)-Be()+50)))};for(let[T,[C,U,D,E]]of Object.entries(e)){if(!et(T)){qe[T]={id:T,title:C,classic:!0,players:[],cap:12},El[T]=[D,E+3];for(let $=0;$<12;$++)_n.push({kind:T,ride:{g:r(i,D,0,E)},gate:{x:D,z:E},x:D,z:E,height:1})}let Z=add(ue,"div","","jpRow witchRow"),gt=add(Z,"span",C),dt=Wt(Z,U,()=>kn(T)),M=add(Z,"div","","twTools"),I=Wt(Z,"EXIT",()=>ve("leave",T));Z.hidden=!0,Z.dataset.magic=T,dt.className="jpStart",I.className="jpExit";let Y=$=>ve("interact",T,{item:$});if(T==="wb"&&Wt(M,"Cast spell",()=>tn(C,F,Y)),T==="wd")for(let[$,q]of[[-1,"\u25C0"],[0,"Boost"],[1,"\u25B6"]])Wt(M,q,()=>Y($));let j=Wt(ue,C,()=>ct(T));j.className="jpRow witchPin",j.hidden=!0,b[T]={row:Z,name:gt,go:dt,tools:M,exit:I,pin:j}}let Rn=[];for(let T=-339;T<=-57;T+=1.5)for(let C=82.5;C<=144;C+=1.5){if(T>-69&&Math.abs(C-118.5)>1.5)continue;let U={x:T,z:C,witch:!0};vn.push(U),Rn.push(U),Bi.set(zi(T,C),U)}for(let T of[...Rn,...vn.filter(C=>C.x===-55.5&&Math.abs(C.z-118.5)<3)])T.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([C,U])=>Bi.get(zi(T.x+C,T.z+U))).filter(Boolean);window.witchFrame=T=>{let C=Be(),U=ne()?.liveRoom,D=e[U],E=he.left<-54&&he.right>-340&&he.bottom<-43;i.visible=E,It.hidden=!E||Ie>-54||!!D;let Z=C%9e5,gt=Z<6e4;if($t.hidden=It.hidden||!gt&&Z<89e4,$t.hidden||($t.textContent=gt?"\u2726 THE WITCHING HOUR \xB7 JOIN":"Witching Hour \xB7 "+Math.ceil((9e5-Z)/1e3)),(E||D||qe.ww.room||qe.wmc.room)&&!R&&Me(),A("ww",C),A("wmc",C),pt(C),!(!E&&!D&&!ot)){ot=E||!!D,E&&(R||Me(),Ke||(W+=T),gt&&Nt!==Math.floor(C/9e5)&&(G(),Nt=Math.floor(C/9e5)),B.forEach(dt=>dt(W,gt)));for(let[dt,{row:M,name:I,go:Y,tools:j,exit:$,pin:q}]of Object.entries(b)){let[ft,Et,Mt,Tt]=e[dt],Gt=qe[dt]?.room,Lt=U===dt,[te,de]=mi(Mt,0,Tt+1),Ae=ne()?.root.position;!Lt&&Ae&&Math.abs(Ae.x-Mt)<6&&Math.abs(Ae.z-Tt)<8&&(de-=Math.min(23,12500/jt.clientHeight)),M.hidden=!Lt&&(!E||te<0||te>100||de<0||de>100||68/ce>(w()?56:158)),q.hidden=!M.hidden||!E||!!D||te<0||te>100||de<0||de>100||jt.clientWidth*ce/68<4.6;let ln=te*jt.clientWidth<18400;if(q.hidden||(q.style.left="clamp(58px,"+te+"%,calc(100% - 58px))",q.style.top="clamp(12px,"+de+"%,calc(100% - "+(ln?106:52)+"px))"),M.hidden)continue;M.classList.toggle("jpActive",Lt),Y.hidden=Lt,j.hidden=$.hidden=!Lt,M.style.left=Lt?"50%":"clamp(95px,"+te+"%,calc(100% - 95px))",M.style.top=Lt?"auto":"clamp(20px,"+de+"%,calc(100% - "+(ln?150:112)+"px))",M.style.bottom=Lt?w()?"63px":"15px":"auto",dt==="we"&&!V.pets[Ue()]&&(Y.textContent=Et),dt==="we"&&V.pets[Ue()]&&(Y.textContent="YOUR MAGICAL COMPANION");let Ut=ft+(Gt?" \xB7 "+Gt.seats.length+"/12":"");if(Lt&&Gt){let en=Gt.seats.find(Te=>Te.uid===Ue());if(en){let Te={wd:P,we:en.until-C<3500?n:[]}[dt]?.[en.type];Ut=(en.found?"Mansion Jewel \xB7 Backpack":Te||ft)+" \xB7 "+Math.max(0,Math.ceil((en.until-C)/1e3))+"s"}}I.textContent!==Ut&&(I.textContent=Ut)}}},window.witchPose=(T,C)=>{let U=Bt.uid(T),D=e[T.liveRoom]?T.liveRoom:"",E=qe[D]?.room?.seats.find(qt=>qt.uid===U),Z=T.root.position,gt=Be(),dt=T.body,M=V.gear[U],I=V.pets[U],Y=V.fx[U],j=Z.x<=-58&&Z.z>=81&&(!T.liveRoom||D),$=!!E||j;if(!$&&!I&&!M&&!T.witchData&&!Y)return;let q=T.witchData??={};q.hidden&&(!T.jpSuit&&!T.twHide&&(dt.visible=!0),q.hidden=!1),q.inverted&&!D&&(dt.rotation.z=0,q.inverted=!1);let ft=E?Math.max(0,(gt-E.at)/1e3):0,Et=E?N(ft/e[D][4]):0,Mt=Ke?0:gi,Tt=E?.type??0;D==="wb"&&(Tt=E.spell?.until>gt?E.spell.i:-1);let Gt=!T.liveRoom&&!T.play&&!T.seat,Lt=Y?.end>gt&&Gt,te=Gt&&I?.act?.i===5&&I.act.end>gt,de=Lt&&Y.kind!=="wcl"?Y.type:-1;if(E){let[,,qt,Ut]=e[D],en=E.slot,Te=(en%4-1.5)*2,$n=c(o*Et),Gi=E.boost&&gt-E.boost<1800;if(Z.set(qt+(en===0?0:Te),1.1+Math.floor(en/4)*.7,Ut-1+Math.floor(en/4)*2),dt.rotation.set(0,0,0),D==="wd"){let wn=Et-.25*c(l*Et)/l+(Gi?.022*c(o*(gt-E.boost)/1800):0),Wi=[qt-103*(1-f(l*wn))*.5,2+$n*(22+c(ft*.8)*4),Ut+16*c(o*wn)**2+c(l*wn)*11];Z.set(Wi[0]+(E.lane||0)*2+en%4*1.5,Wi[1]+(Gi?3:0)+Math.floor(en/4)*2,Wi[2]),dt.rotation.z=.23*c(ft*1.5)}(D==="ww"||D==="wmc")&&ut(T,D,E,Z,gt),D==="wb"&&(Z.y+=Tt===3||Tt===8?Math.abs(c(ft*4))*4:0,Tt===5&&dt.scale.multiplyScalar(.4),Tt===7&&(dt.rotation.z=.45*c(ft*8))),q.inverted=!0}let Ae=de<0&&!te&&$&&!D;if(Ae&&!D){let qt=N((-Z.x-56)/11);Z.y=pi(Z.x,Z.z)+qt*(3.5+.37*c(Mt*2.6+T.i));for(let Ut of T.legs)Ut.rotation.x=-1.1}if(!Ae&&q.wasFlying&&!T.liveRoom&&!T.seat){Z.y=pi(Z.x,Z.z);for(let qt of T.legs)qt.rotation.x=0}te&&(Z.y=pi(Z.x,Z.z)+3.7+.16*c(Mt*3)),q.wasFlying=Ae||te;let ln=[D,Tt,de,Ae,Lt,Y?.at,M?.[4],E?.at,E?.tap,E?.dummy?.until>gt,M?.[0],M?.[1],M?.[2],M?.[3]].join("/");if(q.sig!==ln){q.sig=ln;for(let qt of[q.group?.set,q.group])qt&&(qt.traverse(Ut=>{Ut.isPoints&&(Ut.geometry.dispose(),Ut.material.dispose())}),qt.removeFromParent());if(q.group=r(T.root,0,0,0),q.broom=null,q.form=null,q.minis=null,Ae&&(q.broom=X(q.group,M?.[0]??0)),E&&Ri(q.group,D,Tt,T,E),de>=0&&(q.form=r(q.group,0,0,0),Y.kind==="wk"?_t(q.form,de):Ft(q.form,T,de)),M&&de<0&&!(D==="wb"&&[0,3].includes(Tt)))for(let qt=1;qt<=4;qt++)M[qt]!=null&&M[qt]>=0&&(qt===4?Xt(q.group,M[qt]):H(q.group,qt,M[qt]))}if((de>=0||D==="wb"&&[0,3].includes(Tt))&&(dt.visible=!1,q.hidden=!0),Lt&&Y.kind==="wcl"&&Ne(q,dt,Y,Mt,Z),q.form&&(q.form.rotation.y=dt.rotation.y,q.form.flap?.forEach((qt,Ut)=>qt.rotation.z=(Ut<q.form.flap.length/2?-1:1)*(.5+.26*c(Mt*5)-.53*(Ut%(q.form.flap.length/2)))),q.form.feet?.forEach((qt,Ut)=>qt.rotation.x=.55*c(Mt*7+Ut*o)),q.form.tails?.forEach((qt,Ut)=>qt.rotation.y=.23*c(Mt*3+Ut)),q.form.position.y=.53*Math.abs(c(Mt*(2+de*.25))),q.form.rotation.z=.17*c(Mt*4),q.form.animate?.(Mt)),q.broom&&(q.broom.position.y=.52+.12*c(Mt*(2+(M?.[0]||0)*.33)),q.broom.rotation.z=.09*c(Mt*3),q.broom.rotation.y=dt.rotation.y,D==="wr"&&q.broom.scale.setScalar(1+Math.max(0,c(ft*2))*.42)),q.group.set?.tick?.(ft),q.group.mount&&q.group.mount.flap.forEach((qt,Ut)=>qt.rotation.z=qt.userData.side*(.51+c(ft*(3+Tt*.35))*.48)),q.group.finish&&(q.group.finish.visible=Et>.91,q.group.finish.scale.setScalar(Math.max(.1,(Et-.91)*22))),q.group.egg){let qt=q.group.egg;qt.visible=ft<4,qt.rotation.z=.16*c(ft*14);for(let Ut=0;Ut<2;Ut++)qt.children[Ut].position.x=(Ut?1:-1)*(.42+N(ft-2.7)*2)}D==="wk"&&(T.arms[1].rotation.x=-Math.min(ft,2.5),q.group.position.y=N(ft/2)*.85),D==="we"&&q.group.egg&&(q.group.egg.position.y=.3*Math.sin(ft*4)),q.group.mount&&(q.group.mount.rotation.z=.11*c(ft*(Tt+1)),q.group.mount.position.y=-1.1+.21*c(ft*3)),D==="wb"&&Tt===2&&(q.group.position.y=2-ft*5%6),D==="wb"&&Tt===4&&(q.group.rotation.y=ft*8),D==="we"&&ft>=3.6&&!q.hatched&&(q.hatched=!0,T===ne()&&(G(),Bt.toast("Welcome \xB7 "+n[Tt]))),D!=="we"&&(q.hatched=!1),Hn(T,I,C,!!T.liveRoom&&(!E||D==="we"&&ft<3.5)),I&&T.familiar?.visible&&Kt(T.familiar,I,Mt,Z,te)}}{let n=function(nt){try{let lt=JSON.parse(localStorage.getItem(t(nt)));return Array.isArray(lt)?lt:[]}catch{return[]}},i=function(nt,lt){try{localStorage.setItem(t(nt),JSON.stringify(lt))}catch{Bt.toast("Device storage unavailable")}},r=function(){let nt=[...s];for(let[lt,rt,St]of wl.slice(5))nt.some(Rt=>Rt[0]===lt)||nt.push([lt,rt,St,"\u2197",typeof rt=="string"?"Ride":"Destination"]);for(let[lt,,rt,St]of[...Object.values(Ai),...Object.values(sl.sites),...Object.values(window.exploreTW?.()||{})])nt.push([lt,rt,St+2,"\u2726",rt<-58?"Magic":rt>58?"Taiwan":"Japan"]);for(let[lt,rt]of window.shopNames.entries())nt.push([rt,()=>Bt.storeView(lt),0,"\u25C7","Shopping District"]);for(let[lt,rt,St,Rt]of kd)nt.push([rt,()=>ne()?Jn(lt):je(St,1-Rt*.6,40),0,"\u25B6","Playground \xB7 Play"]);return nt},a=function(nt){let[lt,rt,St]=nt;if(dialog.close(),Qt("office").scrollIntoView({block:"start"}),typeof rt=="function")rt();else if(typeof rt=="string")Jn(rt);else if(ne()){if(ne().liveRoom&&!confirm("Leave your current activity and go to "+lt+"?"))return;ve("jump","",{x:rt,z:St})}else je(rt,1-St*.6,44);i("recent",[lt,...n("recent").filter(Rt=>Rt!==lt)].slice(0,5))},l=function(){openPanel(),dialog.className="wide explorer",add(content,"small","ODD.   /   BANGKOK"),add(content,"h2","World Explorer");let nt=add(content,"input");nt.placeholder="Search worlds, rides & shops",nt.type="search";let lt=e(content,"expNav"),rt=e(content,"expGrid"),St=r(),Rt="Worlds";for(let Zt of["Worlds","Favorites","Recent","All"])Wt(lt,Zt,()=>{Rt=Zt,nt.value="",Vt()});Wt(lt,"Surprise me!",()=>a(s[Math.floor(Math.random()*s.length)]));function Vt(){rt.replaceChildren();let Zt=nt.value.trim().toLowerCase().replace("\u62C9\u9EB5","ramen").replace("\u62C9\u9762","ramen").replace("\u6EAB\u6CC9","onsen").replace("\u65B0\u5E79\u7DDA","shinkansen"),ie=n("stars");for(let tt of lt.children)tt.setAttribute("aria-pressed",tt.textContent===Rt&&!Zt);let fe=Zt?St.filter(tt=>(tt[0]+" "+tt[4]+" "+(o[tt[0]]||"")).toLowerCase().includes(Zt)):Rt==="Worlds"?s:Rt==="All"?St:n(Rt==="Recent"?"recent":"stars").map(tt=>St.find(He=>He[0]===tt)).filter(Boolean);fe.length||add(rt,"p",Zt?"No matches":Rt==="Favorites"?"Tap \u2606 to save a destination on this device.":"Your last five destinations appear here.");for(let tt of fe){let[He,,,pe,ge]=tt,ee=e(rt,"expTile"),Ee=Wt(ee,"",()=>a(tt));add(Ee,"span",pe),add(Ee,"strong",He),add(Ee,"small",ge);let Yt=ie.includes(He);Wt(ee,Yt?"\u2605":"\u2606",()=>{i("stars",Yt?ie.filter(A=>A!==He):[He,...ie]),Vt()}).setAttribute("aria-label",(Yt?"Unsave ":"Save ")+He)}}nt.oninput=Vt,Vt()},g=function(nt){if(nt!=="Explore"&&!ne())return Qt("mine").click();m=nt,an(),si=nt!=="Explore",si?(rf(),nt==="Play"&&(ce=68/(Ze<1?13:19),Cn())):(Qt("follow").textContent="Follow",Qt("follow").setAttribute("aria-pressed","false"))},S=function(){if(F.hidden)return;b.clearRect(0,0,560,246),b.save(),b.translate(366,34),b.fillStyle="#9ed1d0",b.fillRect(-342,73,510,9),b.fillRect(-69,116,16,5),b.fillRect(55,116,14,5);let nt=[[-342,-25,170,98,"PLAY","#635681"],[-170,-25,70,98,"SHOP","#905361"],[-100,-25,65,55,"PARK","#a76d40"],[-35,-25,70,55,"OFFICE","#745039"],[35,-25,64,55,"ZOO","#437259"],[99,-25,69,98,"CHINA","#a44b40"],[-100,30,199,43,"RIVER","#396785"],[-340,81,271,64,"MAGIC","#61459a"],[-55,81,110,64,"JAPAN","#995973"],[69,81,99,106,"TAIWAN","#407b70"]];b.textAlign="center",b.font="bold 16px Arial";for(let[rt,St,Rt,Vt,Zt,ie]of nt){b.fillStyle=ie,b.fillRect(rt+1,St+1,Rt-2,Vt-2),b.fillStyle="#ffffff16";for(let fe=6;fe<Rt-6;fe+=12)b.fillRect(rt+fe,St+5,7,6),b.fillRect(rt+fe,St+Vt-11,7,6);b.fillStyle="white",b.fillText(Zt,rt+Rt/2,St+Vt/2+5,Rt-5)}b.strokeStyle="#fff",b.lineWidth=2,b.strokeRect(he.left,-he.top/.6,he.right-he.left,(he.top-he.bottom)/.6);let lt=ne();if(lt){let rt=lt.root.position;b.fillStyle="#ffd566",b.beginPath(),b.arc(rt.x,rt.z,7,0,Math.PI*2),b.fill(),b.stroke()}b.restore()},ot=function(nt){let lt=N.getBoundingClientRect(),rt=nt.clientX-lt.left-lt.width/2,St=nt.clientY-lt.top-lt.height/2,Rt=Math.max(28,Math.hypot(rt,St));W=rt/Rt,V=St/Rt,et.style.transform="translate("+W*27+"px,"+V*27+"px)"},wt=function(){R=null,W=V=0,et.style.transform=""},me=function(){if(document.hidden)return;let nt=ne();le!==nt&&(le?.tag.classList.remove("myName"),nt?.tag.classList.add("myName"),le=nt);let lt=ue.classList.contains("labels");d.textContent=lt?"Hide names":"Show names",N.hidden=!y||!nt||!!nt.liveRoom||!F.hidden&&jt.clientHeight<320,N.hidden&&wt(),Fn?m="Play":!nt||rn!==nt?m="Explore":m=ce>=68/(Ze<1?14:20)?"Play":"Follow Me";for(let Rt of[...h.children].slice(0,3))Rt.setAttribute("aria-pressed",Rt.textContent===m);S();let rt=Bt.pinned(),St=JSON.stringify([Ue(),rt,Bt.wardrobe(Ue())]);St!==Ht&&(Ht=St,p.replaceChildren(),p.hidden=!nt,rt.forEach((Rt,Vt)=>{let Zt=Wt(p,Vt+1+" "+(Rt?.name||"\uFF0B"),async()=>{if(!Rt)return Bt.editPins(Vt);Zt.disabled=!0;try{await Bt.togglePin(Rt)}catch(ie){Bt.toast(ie.message)}finally{Zt.disabled=!1}});Zt.title=Rt?.name||"Assign shortcut",Zt.setAttribute("aria-pressed",!!Rt&&Bt.isOn(Rt))}),Wt(p,"Edit",()=>Bt.editPins(0)))},e=(nt,lt)=>add(nt,"div","",lt),t=nt=>"odd.nav."+(Ue()||"guest")+"."+nt,s=[["Little Japan",0,118.5,"\u{1F338}","Ramen \xB7 shrine \xB7 bullet train"],["Little Taiwan",91.5,103.5,"\u{1F3EE}","Night market \xB7 Alishan"],["The Witching World",-97.5,118.5,"\u{1F52E}","Dragons \xB7 potions \xB7 pets"],["Our Office",0,0,"\u2615","Lounge \xB7 studio \xB7 coffee"],["Fun Park",-67,0,"\u{1F3A1}","Pirate ship \xB7 pool \xB7 cars"],["Zoo",59,0,"\u{1F992}","Animals \xB7 garden paths"],["Chinatown",136,8,"\u{1F6FA}","Tuk-tuk \xB7 night market"],["Riverside",0,35,"\u26F5","River boat \xB7 bridges"],["Shopping District",-136,0,"\u{1F6CD}\uFE0F","Fashion Plaza \xB7 boutiques"],["The Playground",-241.5,25.5,"\u{1F3A2}","Water park \xB7 zero gravity"]],o={"Mutation Lab":"dna \u57FA\u56E0 \u5BE6\u9A57\u5BA4","Witch\u2019s Kitchen":"potion \u8B8A\u8EAB \u5973\u5DEB \u5EDA\u623F","Magic Carpet":"\u98DB\u6BEF","Sky Whale":"\u5DE8\u9BE8","Fortune Wheel":"\u8F49\u76E4","Little Japan":"\u65E5\u672C \u6771\u4EAC","Little Taiwan":"\u53F0\u7063 \u53F0\u6E7E","The Witching World":"\u9B54\u6CD5\u4E16\u754C","Shopping District":"\u5546\u5E97\u8857","The Shoe Store":"\u978B\u5B50 \u9AD8\u8DDF\u978B","Our Office":"\u8FA6\u516C\u5BA4 \u529E\u516C\u5BA4","The Playground":"\u904A\u6A02\u5834 \u6E38\u4E50\u573A","Mega Roller Coaster":"\u96F2\u9704\u98DB\u8ECA \u8FC7\u5C71\u8F66","River Boat":"\u8239 \u904A\u8239 \u6E38\u8239","Bumper Cars":"\u78B0\u78B0\u8ECA \u78B0\u78B0\u8F66","Swimming Pool":"\u6CF3\u6C60 \u6E38\u6CF3"},c=Wt(bn.querySelector(".tools"),"\u2726 Explore",l);c.id="exploreWorld",bn.querySelector(".tools").prepend(c),_f.firstElementChild.onclick=l;let f=e(bn,"expRail");Qt("split").after(f);let h=e(f,"expCams"),u=e(f,"expShort"),p=e(f,"expSlots"),m="Explore",y=!1;for(let nt of["Explore","Follow Me","Play"])Wt(h,nt,()=>g(nt));let d=Wt(h,"Hide names",()=>{Qt("names").click(),me()}),x=()=>Bt.backpack(),_=[],v=[],k,P=Wt(jt,"",()=>ve("drop"));P.className="xpDrop",P.hidden=!0;for(let nt of["pointerdown","pointerup","click","dblclick"])P.addEventListener(nt,lt=>lt.stopPropagation());window.syncCarry=nt=>{let lt=_;_=nt.pairs||[],lt.some(rt=>!_.some(St=>St.guest===rt.guest))&&window.clearCarry?.();for(let rt of lt){if(_.some(ie=>ie.guest===rt.guest)||nt.rooms.some(ie=>ie.seats.some(fe=>fe.uid===rt.guest)))continue;let St=os(rt.host),Rt=os(rt.guest);if(!St||!Rt||Rt.liveRoom||nt.moves[rt.guest]?.stamp>Rt.walkStamp)continue;let{x:Vt,z:Zt}=St.root.position;Number.isFinite(Vt)&&Number.isFinite(Zt)&&of(Rt,{x:Vt,z:Zt})}k=_.find(rt=>rt.host===Ue()||rt.guest===Ue()),P.hidden=!k,k&&(P.textContent=k.host===Ue()?"Put down \xB7 \u653E\u4E0B":"Get down \xB7 \u4E0B\u4F86")},window.offerCarry=(nt,lt)=>{let rt=Wt(nt,"Piggyback \xB7 \u80CC\u8D77\u4F86",async()=>{rt.disabled=!0;try{await ve("carry","",{},lt)&&(dialog.close(),rf())}finally{rt.disabled=!1}});rt.className="primary"},window.clearCarry=()=>{for(let[nt,lt,rt,St]of v)nt.root.position.copy(lt),nt.body.rotation.z=rt,nt.legs.forEach((Rt,Vt)=>Rt.rotation.x=St[Vt]);v=[]},window.paintCarry=()=>{for(let{host:nt,guest:lt}of _){let rt=os(nt),St=os(lt);if(!rt||!St||rt.liveRoom||St.liveRoom)continue;let Rt=rt.root.position,Vt=rt.body.scale.x*1.49;v.push([St,St.root.position.clone(),St.body.rotation.z,St.legs.map(Zt=>Zt.rotation.x)]),St.root.position.set(Rt.x+.52,Rt.y+Vt,Rt.z-.69),St.body.rotation.z=-.17;for(let Zt of St.legs)Zt.rotation.x=-1.2;St.tag.hidden=St.hit.hidden=rt.hit.hidden,rt.hit.hidden||(An(St.hit,Rt.x+.52,Rt.y+Vt,Rt.z-.69),An(St.tag,Rt.x+.52,Rt.y+Vt+St.body.scale.x*2.9,Rt.z-.69),An(rt.tag,Rt.x-1.2,Rt.y+1,Rt.z+.55))}};for(let[nt,lt]of[["Bag",x],["Outfit",()=>Bt.storeView(-1)],["Faces",()=>Bt.faces()],["Magic",()=>Qt("witchGate").click()],["Pet",()=>window.showPet()],["Mail",()=>Qt("mail").click()]])Wt(u,nt,lt);let F=add(jt,"canvas","","xpMini");F.width=560,F.height=246,F.setAttribute("aria-label","Move camera \xB7 world map");let B=Wt(jt,"Map",()=>{F.hidden=!F.hidden,B.textContent=F.hidden?"Map":"Close map",me()});B.className="xpToggle",F.hidden=document.body.classList.contains("mobileWorld"),B.textContent=F.hidden?"Map":"Close map";let b=F.getContext("2d");F.onclick=nt=>{let lt=F.getBoundingClientRect(),rt=(nt.clientX-lt.left)*560/lt.width-366,St=(nt.clientY-lt.top)*246/lt.height-34;g("Explore"),je(rt,-St*.6,Math.min(68/ce,54),!0),jt.clientWidth<700&&B.click()};let N=e(jt,"xpStick"),et=e(N,"xpNub");N.hidden=!0;let w=Wt(h,"Joystick",()=>{y=!y,w.setAttribute("aria-pressed",y),me()}),R=null,W=0,V=0,it=!1;async function Nt(){let nt=ne();if(R===null||it||Math.hypot(W,V)<.22||!nt||nt.liveRoom||document.hidden||dialog.open)return;let lt=nt.root.position,rt=lt.x+W*3.3,St=lt.z+V*3.3,Rt=5,Vt;for(let Zt of vn){let ie=(Zt.x-rt)**2+(Zt.z-St)**2;ie<Rt&&(Rt=ie,Vt=Zt)}if(Vt){it=!0;try{await ve("move","",{x:Vt.x,z:Vt.z})}finally{it=!1}}}N.onpointerdown=nt=>{R===null&&(R=nt.pointerId,N.setPointerCapture(R),ot(nt),rn!==ne()&&g("Follow Me"),Nt())},N.onpointermove=nt=>{R===nt.pointerId&&ot(nt)},N.onlostpointercapture=wt,N.onpointercancel=wt,N.onpointerup=wt,window.addEventListener("blur",wt);for(let nt of[N,F,B])for(let lt of["pointerdown","pointerup","pointermove","click","dblclick","touchstart","touchend","wheel"])nt.addEventListener(lt,rt=>rt.stopPropagation());setInterval(Nt,360);let Ht="",le;Wt(Tl,"More",Gd);let vt=us;new ResizeObserver(()=>{(document.fullscreenElement||bn.classList.contains("expanded"))&&vt()}).observe(f),setInterval(me,250),me()}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
