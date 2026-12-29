(()=>{var Jd=0,vf=1,$d=2;var Au=1,Kd=2,Yi=3,Ms=0,Hn=1,ti=2,_s=0,Ir=1,Mf=2,bf=3,wf=4,Qd=5,js=100,tp=101,ep=102,np=103,ip=104,sp=200,rp=201,op=202,ap=203,rc=204,oc=205,lp=206,cp=207,hp=208,fp=209,up=210,dp=211,pp=212,mp=213,gp=214,ac=0,lc=1,cc=2,Ur=3,hc=4,fc=5,uc=6,dc=7,Cu=0,xp=1,yp=2,vs=0,_p=1,vp=2,Mp=3,bp=4,wp=5,Sp=6,Tp=7;var Ru=300,Nr=301,Fr=302,pc=303,mc=304,tl=306,gc=1e3,$s=1001,xc=1002,Mi=1003,Ep=1004;var oa=1005;var Ri=1006,Tl=1007;var Ks=1008;var Ki=1009,Iu=1010,Pu=1011,So=1012,Ih=1013,Qs=1014,Zi=1015,No=1016,Ph=1017,Lh=1018,Or=1020,Lu=35902,Du=1021,Uu=1022,vi=1023,Nu=1024,Fu=1025,Pr=1026,zr=1027,Ou=1028,Dh=1029,zu=1030,Uh=1031;var Nh=1033,Pa=33776,La=33777,Da=33778,Ua=33779,yc=35840,_c=35841,vc=35842,Mc=35843,bc=36196,wc=37492,Sc=37496,Tc=37808,Ec=37809,Ac=37810,Cc=37811,Rc=37812,Ic=37813,Pc=37814,Lc=37815,Dc=37816,Uc=37817,Nc=37818,Fc=37819,Oc=37820,zc=37821,Na=36492,kc=36494,Bc=36495,ku=36283,Vc=36284,Hc=36285,Gc=36286;var Fa=2300,Wc=2301,El=2302,Sf=2400,Tf=2401,Ef=2402;var Ap=3200,Cp=3201;var Bu=0,Rp=1,xs="",Rn="srgb",jr="srgb-linear",el="linear",Xe="srgb";var mr=7680;var Af=519,Ip=512,Pp=513,Lp=514,Vu=515,Dp=516,Up=517,Np=518,Fp=519,Cf=35044;var Rf="300 es",Ji=2e3,Oa=2001,bs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Al=Math.PI/180,Xc=180/Math.PI;function Fo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function In(n,t,e){return Math.max(t,Math.min(e,n))}function Op(n,t){return(n%t+t)%t}function Cl(n,t,e){return(1-e)*n+e*t}function po(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Vn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var te=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(In(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ye=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],m=i[8],y=s[0],g=s[3],d=s[6],x=s[1],v=s[4],_=s[7],F=s[2],I=s[5],U=s[8];return r[0]=a*y+o*x+l*F,r[3]=a*g+o*v+l*I,r[6]=a*d+o*_+l*U,r[1]=c*y+h*x+f*F,r[4]=c*g+h*v+f*I,r[7]=c*d+h*_+f*U,r[2]=u*y+p*x+m*F,r[5]=u*g+p*v+m*I,r[8]=u*d+p*_+m*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,m=e*f+i*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=f*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new ye;function Hu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zp(){let n=za("canvas");return n.style.display="block",n}var If={};function _o(n){n in If||(If[n]=!0,console.warn(n))}function kp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Bp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ie={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Xe&&(n.r=$i(n.r),n.g=$i(n.g),n.b=$i(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Xe&&(n.r=Lr(n.r),n.g=Lr(n.g),n.b=Lr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===xs?el:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Pf=[.64,.33,.3,.6,.15,.06],Lf=[.2126,.7152,.0722],Df=[.3127,.329],Uf=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nf=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ie.define({[jr]:{primaries:Pf,whitePoint:Df,transfer:el,toXYZ:Uf,fromXYZ:Nf,luminanceCoefficients:Lf,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:Pf,whitePoint:Df,transfer:Xe,toXYZ:Uf,fromXYZ:Nf,luminanceCoefficients:Lf,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}});var gr,qc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gr===void 0&&(gr=za("canvas")),gr.width=t.width,gr.height=t.height;let i=gr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=gr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=za("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($i(e[i]/255)*255):e[i]=$i(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hp=0,ka=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Fo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Il(s[a].image)):r.push(Il(s[a]))}else r=Il(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Il(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gp=0,ei=class n extends bs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=$s,s=$s,r=Ri,a=Ks,o=vi,l=Ki,c=n.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Fo(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gc:t.x=t.x-Math.floor(t.x);break;case $s:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gc:t.y=t.y-Math.floor(t.y);break;case $s:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=Ru;ei.DEFAULT_ANISOTROPY=1;var rn=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],y=l[2],g=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(p+1)/2,F=(d+1)/2,I=(h+u)/4,U=(f+y)/4,H=(m+g)/4;return v>_&&v>F?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=I/i,r=U/i):_>F?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=I/s,r=H/s):F<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),i=U/r,s=H/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(f-y)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yc=class extends bs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new rn(0,0,t,e),this.scissorTest=!1,this.viewport=new rn(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ei(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ka(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qi=class extends Yc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ba=class extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jc=class extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=m,t[e+3]=y;return}if(f!==y||l!==u||c!==p||h!==m){let g=1-o,d=l*u+c*p+h*m+f*y,x=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let F=Math.sqrt(v),I=Math.atan2(F,d*x);g=Math.sin(g*I)/F,o=Math.sin(o*I)/F}let _=o*x;if(l=l*g+u*_,c=c*g+p*_,h=h*g+m*_,f=f*g+y*_,g===1-o){let F=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=F,c*=F,h*=F,f*=F}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*p-c*u,t[e+1]=l*m+h*u+c*f-o*p,t[e+2]=c*m+h*p+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(In(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ff.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ff.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Pl.copy(this).projectOnVector(t),this.sub(Pl)}reflect(t){return this.sub(Pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(In(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new Y,Ff=new ws,tr=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),aa.copy(i.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),la.subVectors(this.max,mo),xr.subVectors(t.a,mo),yr.subVectors(t.b,mo),_r.subVectors(t.c,mo),fs.subVectors(yr,xr),us.subVectors(_r,yr),Vs.subVectors(xr,_r);let e=[0,-fs.z,fs.y,0,-us.z,us.y,0,-Vs.z,Vs.y,fs.z,0,-fs.x,us.z,0,-us.x,Vs.z,0,-Vs.x,-fs.y,fs.x,0,-us.y,us.x,0,-Vs.y,Vs.x,0];return!Ll(e,xr,yr,_r,la)||(e=[1,0,0,0,1,0,0,0,1],!Ll(e,xr,yr,_r,la))?!1:(ca.crossVectors(fs,us),e=[ca.x,ca.y,ca.z],Ll(e,xr,yr,_r,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],xi=new Y,aa=new tr,xr=new Y,yr=new Y,_r=new Y,fs=new Y,us=new Y,Vs=new Y,mo=new Y,la=new Y,ca=new Y,Hs=new Y;function Ll(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Hs.fromArray(n,r);let o=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),l=t.dot(Hs),c=e.dot(Hs),h=i.dot(Hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Wp=new tr,go=new Y,Dl=new Y,kr=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Wp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(go,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(Dl)),this.expandByPoint(go.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gi=new Y,Ul=new Y,ha=new Y,ds=new Y,Nl=new Y,fa=new Y,Fl=new Y,To=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ul.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),ds.copy(this.origin).sub(Ul);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ha),o=ds.dot(this.direction),l=-ds.dot(ha),c=ds.lengthSq(),h=Math.abs(1-a*a),f,u,p,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let y=1/h;f*=y,u*=y,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ul).addScaledVector(ha,u),p}intersectSphere(t,e){Gi.subVectors(t.center,this.origin);let i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,i,s,r){Nl.subVectors(e,t),fa.subVectors(i,t),Fl.crossVectors(Nl,fa);let a=this.direction.dot(Fl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ds.subVectors(this.origin,t);let l=o*this.direction.dot(fa.crossVectors(ds,fa));if(l<0)return null;let c=o*this.direction.dot(Nl.cross(ds));if(c<0||l+c>a)return null;let h=-o*ds.dot(Fl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class n{constructor(t,e,i,s,r,a,o,l,c,h,f,u,p,m,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,u,p,m,y,g)}set(t,e,i,s,r,a,o,l,c,h,f,u,p,m,y,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=y,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),a=1/vr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,m=o*h,y=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,m=c*h,y=c*f;e[0]=u+y*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,m=c*h,y=c*f;e[0]=u-y*o,e[4]=-a*f,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,m=o*h,y=o*f;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=y-u*f,e[8]=m*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+m,e[10]=u-y*f}else if(t.order==="XZY"){let u=a*l,p=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=a*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=o*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xp,t,qp)}lookAt(t,e,i){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),ps.crossVectors(i,$n),ps.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),ps.crossVectors(i,$n)),ps.normalize(),ua.crossVectors($n,ps),s[0]=ps.x,s[4]=ua.x,s[8]=$n.x,s[1]=ps.y,s[5]=ua.y,s[9]=$n.y,s[2]=ps.z,s[6]=ua.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],m=i[2],y=i[6],g=i[10],d=i[14],x=i[3],v=i[7],_=i[11],F=i[15],I=s[0],U=s[4],H=s[8],b=s[12],M=s[1],L=s[5],j=s[9],w=s[13],A=s[2],B=s[6],G=s[10],et=s[14],rt=s[3],wt=s[7],Tt=s[11],kt=s[15];return r[0]=a*I+o*M+l*A+c*rt,r[4]=a*U+o*L+l*B+c*wt,r[8]=a*H+o*j+l*G+c*Tt,r[12]=a*b+o*w+l*et+c*kt,r[1]=h*I+f*M+u*A+p*rt,r[5]=h*U+f*L+u*B+p*wt,r[9]=h*H+f*j+u*G+p*Tt,r[13]=h*b+f*w+u*et+p*kt,r[2]=m*I+y*M+g*A+d*rt,r[6]=m*U+y*L+g*B+d*wt,r[10]=m*H+y*j+g*G+d*Tt,r[14]=m*b+y*w+g*et+d*kt,r[3]=x*I+v*M+_*A+F*rt,r[7]=x*U+v*L+_*B+F*wt,r[11]=x*H+v*j+_*G+F*Tt,r[15]=x*b+v*w+_*et+F*kt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],y=t[7],g=t[11],d=t[15];return m*(+r*l*f-s*c*f-r*o*u+i*c*u+s*o*p-i*l*p)+y*(+e*l*p-e*c*u+r*a*u-s*a*p+s*c*h-r*l*h)+g*(+e*c*f-e*o*p-r*a*f+i*a*p+r*o*h-i*c*h)+d*(-s*o*h-e*l*f+e*o*u+s*a*f-i*a*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],y=t[13],g=t[14],d=t[15],x=f*g*c-y*u*c+y*l*p-o*g*p-f*l*d+o*u*d,v=m*u*c-h*g*c-m*l*p+a*g*p+h*l*d-a*u*d,_=h*y*c-m*f*c+m*o*p-a*y*p-h*o*d+a*f*d,F=m*f*l-h*y*l-m*o*u+a*y*u+h*o*g-a*f*g,I=e*x+i*v+s*_+r*F;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return t[0]=x*U,t[1]=(y*u*r-f*g*r-y*s*p+i*g*p+f*s*d-i*u*d)*U,t[2]=(o*g*r-y*l*r+y*s*c-i*g*c-o*s*d+i*l*d)*U,t[3]=(f*l*r-o*u*r-f*s*c+i*u*c+o*s*p-i*l*p)*U,t[4]=v*U,t[5]=(h*g*r-m*u*r+m*s*p-e*g*p-h*s*d+e*u*d)*U,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*d-e*l*d)*U,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*p+e*l*p)*U,t[8]=_*U,t[9]=(m*f*r-h*y*r-m*i*p+e*y*p+h*i*d-e*f*d)*U,t[10]=(a*y*r-m*o*r+m*i*c-e*y*c-a*i*d+e*o*d)*U,t[11]=(h*o*r-a*f*r-h*i*c+e*f*c+a*i*p-e*o*p)*U,t[12]=F*U,t[13]=(h*y*s-m*f*s+m*i*u-e*y*u-h*i*g+e*f*g)*U,t[14]=(m*o*s-a*y*s-m*i*l+e*y*l+a*i*g-e*o*g)*U,t[15]=(a*f*s-h*o*s+h*i*l-e*f*l-a*i*u+e*o*u)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,m=r*f,y=a*h,g=a*f,d=o*f,x=l*c,v=l*h,_=l*f,F=i.x,I=i.y,U=i.z;return s[0]=(1-(y+d))*F,s[1]=(p+_)*F,s[2]=(m-v)*F,s[3]=0,s[4]=(p-_)*I,s[5]=(1-(u+d))*I,s[6]=(g+x)*I,s[7]=0,s[8]=(m+v)*U,s[9]=(g-x)*U,s[10]=(1-(u+y))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),o=vr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yi.copy(this);let c=1/r,h=1/a,f=1/o;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,e.setFromRotationMatrix(yi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Ji){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),p,m;if(o===Ji)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Oa)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ji){let l=this.elements,c=1/(e-t),h=1/(i-s),f=1/(a-r),u=(e+t)*c,p=(i+s)*h,m,y;if(o===Ji)m=(a+r)*f,y=-2*f;else if(o===Oa)m=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},vr=new Y,yi=new qe,Xp=new Y(0,0,0),qp=new Y(1,1,1),ps=new Y,ua=new Y,$n=new Y,Of=new qe,zf=new ws,Ii=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(In(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-In(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(In(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-In(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(In(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-In(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Of,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zf.setFromEuler(this),this.setFromQuaternion(zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yp=0,kf=new Y,Mr=new ws,Wi=new qe,da=new Y,xo=new Y,jp=new Y,Zp=new ws,Bf=new Y(1,0,0),Vf=new Y(0,1,0),Hf=new Y(0,0,1),Gf={type:"added"},Jp={type:"removed"},br={type:"childadded",child:null},Ol={type:"childremoved",child:null},Pn=class n extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Y,e=new Ii,i=new ws,s=new Y(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new ye}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(Bf,t)}rotateY(t){return this.rotateOnAxis(Vf,t)}rotateZ(t){return this.rotateOnAxis(Hf,t)}translateOnAxis(t,e){return kf.copy(t).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bf,t)}translateY(t){return this.translateOnAxis(Vf,t)}translateZ(t){return this.translateOnAxis(Hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?da.copy(t):da.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(xo,da,this.up):Wi.lookAt(da,xo,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Wi),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gf),br.child=t,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jp),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gf),br.child=t,this.dispatchEvent(br),br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Pn.DEFAULT_UP=new Y(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new Y,Xi=new Y,zl=new Y,qi=new Y,wr=new Y,Sr=new Y,Wf=new Y,kl=new Y,Bl=new Y,Vl=new Y,Hl=new rn,Gl=new rn,Wl=new rn,Zs=class n{constructor(t=new Y,e=new Y,i=new Y){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_i.subVectors(s,e),Xi.subVectors(i,e),zl.subVectors(t,e);let a=_i.dot(_i),o=_i.dot(Xi),l=_i.dot(zl),c=Xi.dot(Xi),h=Xi.dot(zl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Hl.setScalar(0),Gl.setScalar(0),Wl.setScalar(0),Hl.fromBufferAttribute(t,e),Gl.fromBufferAttribute(t,i),Wl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hl,r.x),a.addScaledVector(Gl,r.y),a.addScaledVector(Wl,r.z),a}static isFrontFacing(t,e,i,s){return _i.subVectors(i,e),Xi.subVectors(t,e),_i.cross(Xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),_i.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;wr.subVectors(s,i),Sr.subVectors(r,i),kl.subVectors(t,i);let l=wr.dot(kl),c=Sr.dot(kl);if(l<=0&&c<=0)return e.copy(i);Bl.subVectors(t,s);let h=wr.dot(Bl),f=Sr.dot(Bl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(wr,a);Vl.subVectors(t,r);let p=wr.dot(Vl),m=Sr.dot(Vl);if(m>=0&&p<=m)return e.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Sr,o);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return Wf.subVectors(r,s),o=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(Wf,o);let d=1/(g+y+u);return a=y*d,o=u*d,e.copy(i).addScaledVector(wr,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Xl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ie.workingColorSpace){if(t=Op(t,1),e=In(e,0,1),i=In(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Xl(a,r,t+1/3),this.g=Xl(a,r,t),this.b=Xl(a,r,t-1/3)}return Ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let i=Gu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return Ie.fromWorkingColorSpace(Cn.copy(this),t),Math.round(In(Cn.r*255,0,255))*65536+Math.round(In(Cn.g*255,0,255))*256+Math.round(In(Cn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.fromWorkingColorSpace(Cn.copy(this),e);let i=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.fromWorkingColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Rn){Ie.fromWorkingColorSpace(Cn.copy(this),t);let e=Cn.r,i=Cn.g,s=Cn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ms),this.setHSL(ms.h+t,ms.s+e,ms.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ms),t.getHSL(pa);let i=Cl(ms.h,pa.h,e),s=Cl(ms.s,pa.s,e),r=Cl(ms.l,pa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ae;Ae.NAMES=Gu;var $p=0,Ss=class extends bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Fo(),this.name="",this.blending=Ir,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=oc,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(i.blending=this.blending),this.side!==Ms&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rc&&(i.blendSrc=this.blendSrc),this.blendDst!==oc&&(i.blendDst=this.blendDst),this.blendEquation!==js&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Af&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fn=class extends Ss{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var hn=new Y,ma=new te,Gn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cf,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=po(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Vn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=po(e,this.array)),e}setX(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=po(e,this.array)),e}setY(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=po(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=po(e,this.array)),e}setW(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array),s=Vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array),s=Vn(s,this.array),r=Vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cf&&(t.usage=this.usage),t}};var Va=class extends Gn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ha=class extends Gn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Re=class extends Gn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kp=0,oi=new qe,ql=new Pn,Tr=new Y,Kn=new tr,yo=new tr,bn=new Y,fn=class n extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?Ha:Va)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ye().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return ql.lookAt(t),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];yo.setFromBufferAttribute(o),this.morphTargetsRelative?(bn.addVectors(Kn.min,yo.min),Kn.expandByPoint(bn),bn.addVectors(Kn.max,yo.max),Kn.expandByPoint(bn)):(Kn.expandByPoint(yo.min),Kn.expandByPoint(yo.max))}Kn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(bn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bn.fromBufferAttribute(o,c),l&&(Tr.fromBufferAttribute(t,c),bn.add(Tr)),s=Math.max(s,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let H=0;H<i.count;H++)o[H]=new Y,l[H]=new Y;let c=new Y,h=new Y,f=new Y,u=new te,p=new te,m=new te,y=new Y,g=new Y;function d(H,b,M){c.fromBufferAttribute(i,H),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,M),u.fromBufferAttribute(r,H),p.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(c),f.sub(c),p.sub(u),m.sub(u);let L=1/(p.x*m.y-m.x*p.y);isFinite(L)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(L),o[H].add(y),o[b].add(y),o[M].add(y),l[H].add(g),l[b].add(g),l[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let H=0,b=x.length;H<b;++H){let M=x[H],L=M.start,j=M.count;for(let w=L,A=L+j;w<A;w+=3)d(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let v=new Y,_=new Y,F=new Y,I=new Y;function U(H){F.fromBufferAttribute(s,H),I.copy(F);let b=o[H];v.copy(b),v.sub(F.multiplyScalar(F.dot(b))).normalize(),_.crossVectors(I,b);let L=_.dot(l[H])<0?-1:1;a.setXYZW(H,v.x,v.y,v.z,L)}for(let H=0,b=x.length;H<b;++H){let M=x[H],L=M.start,j=M.count;for(let w=L,A=L+j;w<A;w+=3)U(t.getX(w+0)),U(t.getX(w+1)),U(t.getX(w+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,f=new Y;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let d=0;d<h;d++)u[m++]=c[p++]}return new Gn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xf=new qe,Gs=new To,ga=new kr,qf=new Y,xa=new Y,ya=new Y,_a=new Y,Yl=new Y,va=new Y,Yf=new Y,Ma=new Y,Ge=class extends Pn{constructor(t=new fn,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Yl.fromBufferAttribute(f,t),a?va.addScaledVector(Yl,h):va.addScaledVector(Yl.sub(e),h))}e.add(va)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(r),Gs.copy(t.ray).recast(t.near),!(ga.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(ga,qf)===null||Gs.origin.distanceToSquared(qf)>(t.far-t.near)**2))&&(Xf.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(Xf),!(i.boundingBox!==null&&Gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=x,F=v;_<F;_+=3){let I=o.getX(_),U=o.getX(_+1),H=o.getX(_+2);s=ba(this,d,t,i,c,h,f,I,U,H),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=m,d=y;g<d;g+=3){let x=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);s=ba(this,a,t,i,c,h,f,x,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=x,F=v;_<F;_+=3){let I=_,U=_+1,H=_+2;s=ba(this,d,t,i,c,h,f,I,U,H),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,d=y;g<d;g+=3){let x=g,v=g+1,_=g+2;s=ba(this,a,t,i,c,h,f,x,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Qp(n,t,e,i,s,r,a,o){let l;if(t.side===Hn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ms,o),l===null)return null;Ma.copy(o),Ma.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ma);return c<e.near||c>e.far?null:{distance:c,point:Ma.clone(),object:n}}function ba(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,xa),n.getVertexPosition(l,ya),n.getVertexPosition(c,_a);let h=Qp(n,t,e,i,xa,ya,_a,Yf);if(h){let f=new Y;Zs.getBarycoord(Yf,xa,ya,_a,f),s&&(h.uv=Zs.getInterpolatedAttribute(s,o,l,c,f,new te)),r&&(h.uv1=Zs.getInterpolatedAttribute(r,o,l,c,f,new te)),a&&(h.normal=Zs.getInterpolatedAttribute(a,o,l,c,f,new Y),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Y,materialIndex:0};Zs.getNormal(xa,ya,_a,u.normal),h.face=u,h.barycoord=f}return h}var ai=class n extends fn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(f,2));function m(y,g,d,x,v,_,F,I,U,H,b){let M=_/U,L=F/H,j=_/2,w=F/2,A=I/2,B=U+1,G=H+1,et=0,rt=0,wt=new Y;for(let Tt=0;Tt<G;Tt++){let kt=Tt*L-w;for(let le=0;le<B;le++){let ce=le*M-j;wt[y]=ce*x,wt[g]=kt*v,wt[d]=A,c.push(wt.x,wt.y,wt.z),wt[y]=0,wt[g]=0,wt[d]=I>0?1:-1,h.push(wt.x,wt.y,wt.z),f.push(le/U),f.push(1-Tt/H),et+=1}}for(let Tt=0;Tt<H;Tt++)for(let kt=0;kt<U;kt++){let le=u+kt+B*Tt,ce=u+kt+B*(Tt+1),xt=u+(kt+1)+B*(Tt+1),Et=u+(kt+1)+B*Tt;l.push(le,ce,Et),l.push(ce,xt,Et),rt+=6}o.addGroup(p,rt,b),p+=rt,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Br(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Nn(n){let t={};for(let e=0;e<n.length;e++){let i=Br(n[e]);for(let s in i)t[s]=i[s]}return t}function tm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Wu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var em={clone:Br,merge:Nn},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends Ss{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ga=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Ji}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new Y,jf=new te,Zf=new te,Qn=class extends Ga{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xc*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,jf,Zf),e.subVectors(Zf,jf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Al*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Er=-90,Ar=1,Zc=class extends Pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(Er,Ar,t,e);s.layers=this.layers,this.add(s);let r=new Qn(Er,Ar,t,e);r.layers=this.layers,this.add(r);let a=new Qn(Er,Ar,t,e);a.layers=this.layers,this.add(a);let o=new Qn(Er,Ar,t,e);o.layers=this.layers,this.add(o);let l=new Qn(Er,Ar,t,e);l.layers=this.layers,this.add(l);let c=new Qn(Er,Ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ji)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wa=class extends ei{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Nr,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jc=class extends Qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ri}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:_s});r.uniforms.tEquirect.value=e;let a=new Ge(s,r),o=e.minFilter;return e.minFilter===Ks&&(e.minFilter=Ri),new Zc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},jl=new Y,sm=new Y,rm=new ye,ji=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=jl.subVectors(i,e).cross(sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(jl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||rm.getNormalMatrix(t),s=this.coplanarPoint(jl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ws=new kr,wa=new Y,Ao=class{constructor(t=new ji,e=new ji,i=new ji,s=new ji,r=new ji,a=new ji){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ji){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],p=s[8],m=s[9],y=s[10],g=s[11],d=s[12],x=s[13],v=s[14],_=s[15];if(i[0].setComponents(l-r,u-c,g-p,_-d).normalize(),i[1].setComponents(l+r,u+c,g+p,_+d).normalize(),i[2].setComponents(l+a,u+h,g+m,_+x).normalize(),i[3].setComponents(l-a,u-h,g-m,_-x).normalize(),i[4].setComponents(l-o,u-f,g-y,_-v).normalize(),e===Ji)i[5].setComponents(l+o,u+f,g+y,_+v).normalize();else if(e===Oa)i[5].setComponents(o,f,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){return Ws.center.set(0,0,0),Ws.radius=.7071067811865476,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function om(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){let m=f[u],y=f[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,f[u]=y)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){let y=f[p];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ts=class n extends fn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],m=[],y=[],g=[];for(let d=0;d<h;d++){let x=d*u-a;for(let v=0;v<c;v++){let _=v*f-r;m.push(_,-x,0),y.push(0,0,1),g.push(v/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){let v=x+c*d,_=x+c*(d+1),F=x+1+c*(d+1),I=x+1+c*d;p.push(v,_,I),p.push(_,F,I)}this.setIndex(p),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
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
#endif`,cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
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
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Im=`#define PI 3.141592653589793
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
} // validated`,Pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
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
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Km=`uniform bool receiveShadow;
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
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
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
#endif`,r0=`struct PhysicalMaterial {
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
}`,o0=`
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,x0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R0=`#ifdef USE_NORMALMAP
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
#endif`,I0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X0=`float getShadowMask() {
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
}`,q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,J0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a1=`uniform sampler2D t2D;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`#include <common>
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
}`,d1=`#if DEPTH_PACKING == 3200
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
}`,p1=`#define DISTANCE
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
}`,m1=`#define DISTANCE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`uniform float scale;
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
}`,_1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,M1=`uniform vec3 diffuse;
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
}`,b1=`#define LAMBERT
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
}`,w1=`#define LAMBERT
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
}`,S1=`#define MATCAP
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
}`,T1=`#define MATCAP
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
}`,E1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,C1=`#define PHONG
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
}`,R1=`#define PHONG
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
}`,I1=`#define STANDARD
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
}`,P1=`#define STANDARD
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
}`,L1=`#define TOON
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
}`,D1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,N1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,O1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:am,alphahash_pars_fragment:lm,alphamap_fragment:cm,alphamap_pars_fragment:hm,alphatest_fragment:fm,alphatest_pars_fragment:um,aomap_fragment:dm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:xm,beginnormal_vertex:ym,bsdfs:_m,iridescence_fragment:vm,bumpmap_pars_fragment:Mm,clipping_planes_fragment:bm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:Tm,color_fragment:Em,color_pars_fragment:Am,color_pars_vertex:Cm,color_vertex:Rm,common:Im,cube_uv_reflection_fragment:Pm,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Um,emissivemap_fragment:Nm,emissivemap_pars_fragment:Fm,colorspace_fragment:Om,colorspace_pars_fragment:zm,envmap_fragment:km,envmap_common_pars_fragment:Bm,envmap_pars_fragment:Vm,envmap_pars_vertex:Hm,envmap_physical_pars_fragment:Qm,envmap_vertex:Gm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:qm,fog_pars_fragment:Ym,gradientmap_pars_fragment:jm,lightmap_pars_fragment:Zm,lights_lambert_fragment:Jm,lights_lambert_pars_fragment:$m,lights_pars_begin:Km,lights_toon_fragment:t0,lights_toon_pars_fragment:e0,lights_phong_fragment:n0,lights_phong_pars_fragment:i0,lights_physical_fragment:s0,lights_physical_pars_fragment:r0,lights_fragment_begin:o0,lights_fragment_maps:a0,lights_fragment_end:l0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:u0,map_fragment:d0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:x0,metalnessmap_pars_fragment:y0,morphinstance_vertex:_0,morphcolor_vertex:v0,morphnormal_vertex:M0,morphtarget_pars_vertex:b0,morphtarget_vertex:w0,normal_fragment_begin:S0,normal_fragment_maps:T0,normal_pars_fragment:E0,normal_pars_vertex:A0,normal_vertex:C0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:I0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:D0,opaque_fragment:U0,packing:N0,premultiplied_alpha_fragment:F0,project_vertex:O0,dithering_fragment:z0,dithering_pars_fragment:k0,roughnessmap_fragment:B0,roughnessmap_pars_fragment:V0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:G0,shadowmap_vertex:W0,shadowmask_pars_fragment:X0,skinbase_vertex:q0,skinning_pars_vertex:Y0,skinning_vertex:j0,skinnormal_vertex:Z0,specularmap_fragment:J0,specularmap_pars_fragment:$0,tonemapping_fragment:K0,tonemapping_pars_fragment:Q0,transmission_fragment:t1,transmission_pars_fragment:e1,uv_pars_fragment:n1,uv_pars_vertex:i1,uv_vertex:s1,worldpos_vertex:r1,background_vert:o1,background_frag:a1,backgroundCube_vert:l1,backgroundCube_frag:c1,cube_vert:h1,cube_frag:f1,depth_vert:u1,depth_frag:d1,distanceRGBA_vert:p1,distanceRGBA_frag:m1,equirect_vert:g1,equirect_frag:x1,linedashed_vert:y1,linedashed_frag:_1,meshbasic_vert:v1,meshbasic_frag:M1,meshlambert_vert:b1,meshlambert_frag:w1,meshmatcap_vert:S1,meshmatcap_frag:T1,meshnormal_vert:E1,meshnormal_frag:A1,meshphong_vert:C1,meshphong_frag:R1,meshphysical_vert:I1,meshphysical_frag:P1,meshtoon_vert:L1,meshtoon_frag:D1,points_vert:U1,points_frag:N1,shadow_vert:F1,shadow_frag:O1,sprite_vert:z1,sprite_frag:k1},Ft={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Ci={basic:{uniforms:Nn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Nn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Nn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Nn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Nn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Nn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Nn([Ft.points,Ft.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Nn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Nn([Ft.common,Ft.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Nn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Nn([Ft.sprite,Ft.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:Nn([Ft.common,Ft.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:Nn([Ft.lights,Ft.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Ci.physical={uniforms:Nn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var Sa={r:0,b:0,g:0},Xs=new Ii,B1=new qe;function V1(n,t,e,i,s,r,a){let o=new Ae(0),l=r===!0?0:1,c,h,f=null,u=0,p=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function y(x){let v=!1,_=m(x);_===null?d(o,l):_&&_.isColor&&(d(_,1),v=!0);let F=n.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===tl)?(h===void 0&&(h=new Ge(new ai(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Br(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xs.copy(v.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(Xs)),h.material.toneMapped=Ie.getTransfer(_.colorSpace)!==Xe,(f!==_||u!==_.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,p=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ge(new Ts(2,2),new li({name:"BackgroundMaterial",uniforms:Br(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(_.colorSpace)!==Xe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,v){x.getRGB(Sa,Wu(n)),i.buffers.color.setClear(Sa.r,Sa.g,Sa.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(o,l)},render:y,addToRenderList:g}}function H1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(M,L,j,w,A){let B=!1,G=f(w,j,L);r!==G&&(r=G,c(r.object)),B=p(M,w,j,A),B&&m(M,w,j,A),A!==null&&t.update(A,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(M,L,j,w),A!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,L,j){let w=j.wireframe===!0,A=i[M.id];A===void 0&&(A={},i[M.id]=A);let B=A[L.id];B===void 0&&(B={},A[L.id]=B);let G=B[w];return G===void 0&&(G=u(l()),B[w]=G),G}function u(M){let L=[],j=[],w=[];for(let A=0;A<e;A++)L[A]=0,j[A]=0,w[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:j,attributeDivisors:w,object:M,attributes:{},index:null}}function p(M,L,j,w){let A=r.attributes,B=L.attributes,G=0,et=j.getAttributes();for(let rt in et)if(et[rt].location>=0){let Tt=A[rt],kt=B[rt];if(kt===void 0&&(rt==="instanceMatrix"&&M.instanceMatrix&&(kt=M.instanceMatrix),rt==="instanceColor"&&M.instanceColor&&(kt=M.instanceColor)),Tt===void 0||Tt.attribute!==kt||kt&&Tt.data!==kt.data)return!0;G++}return r.attributesNum!==G||r.index!==w}function m(M,L,j,w){let A={},B=L.attributes,G=0,et=j.getAttributes();for(let rt in et)if(et[rt].location>=0){let Tt=B[rt];Tt===void 0&&(rt==="instanceMatrix"&&M.instanceMatrix&&(Tt=M.instanceMatrix),rt==="instanceColor"&&M.instanceColor&&(Tt=M.instanceColor));let kt={};kt.attribute=Tt,Tt&&Tt.data&&(kt.data=Tt.data),A[rt]=kt,G++}r.attributes=A,r.attributesNum=G,r.index=w}function y(){let M=r.newAttributes;for(let L=0,j=M.length;L<j;L++)M[L]=0}function g(M){d(M,0)}function d(M,L){let j=r.newAttributes,w=r.enabledAttributes,A=r.attributeDivisors;j[M]=1,w[M]===0&&(n.enableVertexAttribArray(M),w[M]=1),A[M]!==L&&(n.vertexAttribDivisor(M,L),A[M]=L)}function x(){let M=r.newAttributes,L=r.enabledAttributes;for(let j=0,w=L.length;j<w;j++)L[j]!==M[j]&&(n.disableVertexAttribArray(j),L[j]=0)}function v(M,L,j,w,A,B,G){G===!0?n.vertexAttribIPointer(M,L,j,A,B):n.vertexAttribPointer(M,L,j,w,A,B)}function _(M,L,j,w){y();let A=w.attributes,B=j.getAttributes(),G=L.defaultAttributeValues;for(let et in B){let rt=B[et];if(rt.location>=0){let wt=A[et];if(wt===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor)),wt!==void 0){let Tt=wt.normalized,kt=wt.itemSize,le=t.get(wt);if(le===void 0)continue;let ce=le.buffer,xt=le.type,Et=le.bytesPerElement,Gt=xt===n.INT||xt===n.UNSIGNED_INT||wt.gpuType===Ih;if(wt.isInterleavedBufferAttribute){let Dt=wt.data,ee=Dt.stride,Wt=wt.offset;if(Dt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<rt.locationSize;Lt++)d(rt.location+Lt,Dt.meshPerAttribute);M.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let Lt=0;Lt<rt.locationSize;Lt++)g(rt.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let Lt=0;Lt<rt.locationSize;Lt++)v(rt.location+Lt,kt/rt.locationSize,xt,Tt,ee*Et,(Wt+kt/rt.locationSize*Lt)*Et,Gt)}else{if(wt.isInstancedBufferAttribute){for(let Dt=0;Dt<rt.locationSize;Dt++)d(rt.location+Dt,wt.meshPerAttribute);M.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Dt=0;Dt<rt.locationSize;Dt++)g(rt.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let Dt=0;Dt<rt.locationSize;Dt++)v(rt.location+Dt,kt/rt.locationSize,xt,Tt,kt*Et,kt/rt.locationSize*Dt*Et,Gt)}}else if(G!==void 0){let Tt=G[et];if(Tt!==void 0)switch(Tt.length){case 2:n.vertexAttrib2fv(rt.location,Tt);break;case 3:n.vertexAttrib3fv(rt.location,Tt);break;case 4:n.vertexAttrib4fv(rt.location,Tt);break;default:n.vertexAttrib1fv(rt.location,Tt)}}}}x()}function F(){H();for(let M in i){let L=i[M];for(let j in L){let w=L[j];for(let A in w)h(w[A].object),delete w[A];delete L[j]}delete i[M]}}function I(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let j in L){let w=L[j];for(let A in w)h(w[A].object),delete w[A];delete L[j]}delete i[M.id]}function U(M){for(let L in i){let j=i[L];if(j[M.id]===void 0)continue;let w=j[M.id];for(let A in w)h(w[A].object),delete w[A];delete j[M.id]}}function H(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:b,dispose:F,releaseStatesOfGeometry:I,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function G1(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let m=0;m<f;m++)p+=h[m];e.update(p,i,1)}function l(c,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let y=0;y<f;y++)m+=h[y]*u[y];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function W1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==vi&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let H=U===No&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Ki&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Zi&&!H)}function l(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),F=m>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:F,maxSamples:I}}function X1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ji,o=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,d=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,v=x*4,_=d.clippingState||null;l.value=_,_=h(m,u,v,p);for(let F=0;F!==v;++F)_[F]=e[F];d.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let d=p+y*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let v=0,_=p;v!==y;++v,_+=4)a.copy(f[v]).applyMatrix4(x,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function q1(n){let t=new WeakMap;function e(a,o){return o===pc?a.mapping=Nr:o===mc&&(a.mapping=Fr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===pc||o===mc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Jc(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Es=class extends Ga{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rr=4,Jf=[.125,.215,.35,.446,.526,.582],Js=20,Zl=new Es,$f=new Ae,Jl=null,$l=0,Kl=0,Ql=!1,Ys=(1+Math.sqrt(5))/2,Cr=1/Ys,Kf=[new Y(-Ys,Cr,0),new Y(Ys,Cr,0),new Y(-Cr,0,Ys),new Y(Cr,0,Ys),new Y(0,Ys,-Cr),new Y(0,Ys,Cr),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],Xa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Jl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jl,$l,Kl),this._renderer.xr.enabled=Ql,t.scissorTest=!1,Ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Nr||t.mapping===Fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:No,format:vi,colorSpace:jr,depthBuffer:!1},s=Qf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Y1(r)),this._blurMaterial=j1(r,t,e)}return s}_compileMaterial(t){let e=new Ge(this._lodPlanes[0],t);this._renderer.compile(e,Zl)}_sceneToCubeUV(t,e,i,s){let o=new Qn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor($f),h.toneMapping=vs,h.autoClear=!1;let p=new Fn({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),m=new Ge(new ai,p),y=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,y=!0):(p.color.copy($f),y=!0);for(let d=0;d<6;d++){let x=d%3;x===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):x===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let v=this._cubeSize;Ta(s,x*v,d>2?v:0,v,v),h.setRenderTarget(s),y&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Nr||t.mapping===Fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ta(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Zl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Kf[(s-r-1)%Kf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ge(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Js-1),y=r/m,g=isFinite(r)?1+Math.floor(h*y):Js;g>Js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Js}`);let d=[],x=0;for(let U=0;U<Js;++U){let H=U/y,b=Math.exp(-H*H/2);d.push(b),U===0?x+=b:U<g&&(x+=2*b)}for(let U=0;U<d.length;U++)d[U]=d[U]/x;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-i;let _=this._sizeLods[s],F=3*_*(s>v-Rr?s-v+Rr:0),I=4*(this._cubeSize-_);Ta(e,F,I,3*_,2*_),l.setRenderTarget(e),l.render(f,Zl)}};function Y1(n){let t=[],e=[],i=[],s=n,r=n-Rr+1+Jf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Rr?l=Jf[a-n+Rr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,m=6,y=3,g=2,d=1,x=new Float32Array(y*m*p),v=new Float32Array(g*m*p),_=new Float32Array(d*m*p);for(let I=0;I<p;I++){let U=I%3*2/3-1,H=I>2?0:-1,b=[U,H,0,U+2/3,H,0,U+2/3,H+1,0,U,H,0,U+2/3,H+1,0,U,H+1,0];x.set(b,y*m*I),v.set(u,g*m*I);let M=[I,I,I,I,I,I];_.set(M,d*m*I)}let F=new fn;F.setAttribute("position",new Gn(x,y)),F.setAttribute("uv",new Gn(v,g)),F.setAttribute("faceIndex",new Gn(_,d)),t.push(F),s>Rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Qf(n,t,e){let i=new Qi(n,t,e);return i.texture.mapping=tl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ta(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function j1(n,t,e){let i=new Float32Array(Js),s=new Y(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function tu(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function eu(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Fh(){return`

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
	`}function Z1(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===pc||l===mc,h=l===Nr||l===Fr;if(c||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Xa(n)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Xa(n)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function J1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&_o("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $1(n,t,e,i){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let y=u.morphAttributes[m];for(let g=0,d=y.length;g<d;g++)t.remove(y[g])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)t.update(u[m],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let m in p){let y=p[m];for(let g=0,d=y.length;g<d;g++)t.update(y[g],n.ARRAY_BUFFER)}}function c(f){let u=[],p=f.index,m=f.attributes.position,y=0;if(p!==null){let x=p.array;y=p.version;for(let v=0,_=x.length;v<_;v+=3){let F=x[v+0],I=x[v+1],U=x[v+2];u.push(F,I,I,U,U,F)}}else if(m!==void 0){let x=m.array;y=m.version;for(let v=0,_=x.length/3-1;v<_;v+=3){let F=v+0,I=v+1,U=v+2;u.push(F,I,I,U,U,F)}}else return;let g=new(Hu(u)?Ha:Va)(u,1);g.version=y;let d=r.get(f);d&&t.remove(d),r.set(f,g)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function K1(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*a),e.update(p,i,1)}function c(u,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,u*a,m),e.update(p,i,m))}function h(u,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];e.update(g,i,1)}function f(u,p,m,y){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)c(u[d]/a,p[d],y[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,y,0,m);let d=0;for(let x=0;x<m;x++)d+=p[x]*y[x];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Q1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function tg(n,t,e){let i=new WeakMap,s=new rn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let b=function(){U.dispose(),i.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;p===!0&&(v=1),m===!0&&(v=2),y===!0&&(v=3);let _=o.attributes.position.count*v,F=1;_>t.maxTextureSize&&(F=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let I=new Float32Array(_*F*4*f),U=new Ba(I,_,F,f);U.type=Zi,U.needsUpdate=!0;let H=v*4;for(let M=0;M<f;M++){let L=g[M],j=d[M],w=x[M],A=_*F*4*M;for(let B=0;B<L.count;B++){let G=B*H;p===!0&&(s.fromBufferAttribute(L,B),I[A+G+0]=s.x,I[A+G+1]=s.y,I[A+G+2]=s.z,I[A+G+3]=0),m===!0&&(s.fromBufferAttribute(j,B),I[A+G+4]=s.x,I[A+G+5]=s.y,I[A+G+6]=s.z,I[A+G+7]=0),y===!0&&(s.fromBufferAttribute(w,B),I[A+G+8]=s.x,I[A+G+9]=s.y,I[A+G+10]=s.z,I[A+G+11]=w.itemSize===4?s.w:1)}}u={count:f,texture:U,size:new te(_,F)},i.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function eg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var qa=class extends ei{constructor(t,e,i,s,r,a,o,l,c,h=Pr){if(h!==Pr&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Pr&&(i=Qs),i===void 0&&h===zr&&(i=Or),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Mi,this.minFilter=l!==void 0?l:Mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qu=new ei,nu=new qa(1,1),Yu=new Ba,ju=new jc,Zu=new Wa,iu=[],su=[],ru=new Float32Array(16),ou=new Float32Array(9),au=new Float32Array(4);function Zr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=iu[s];if(r===void 0&&(r=new Float32Array(s),iu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function yn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function nl(n,t){let e=su[t];e===void 0&&(e=new Int32Array(t),su[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2fv(this.addr,t),_n(e,t)}}function sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;n.uniform3fv(this.addr,t),_n(e,t)}}function rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4fv(this.addr,t),_n(e,t)}}function og(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,i))return;au.set(i),n.uniformMatrix2fv(this.addr,!1,au),_n(e,i)}}function ag(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,i))return;ou.set(i),n.uniformMatrix3fv(this.addr,!1,ou),_n(e,i)}}function lg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,i))return;ru.set(i),n.uniformMatrix4fv(this.addr,!1,ru),_n(e,i)}}function cg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2iv(this.addr,t),_n(e,t)}}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3iv(this.addr,t),_n(e,t)}}function ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4iv(this.addr,t),_n(e,t)}}function dg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2uiv(this.addr,t),_n(e,t)}}function mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3uiv(this.addr,t),_n(e,t)}}function gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4uiv(this.addr,t),_n(e,t)}}function xg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(nu.compareFunction=Vu,r=nu):r=qu,e.setTexture2D(t||r,s)}function yg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ju,s)}function _g(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Zu,s)}function vg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Yu,s)}function Mg(n){switch(n){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return og;case 35675:return ag;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return fg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}function bg(n,t){n.uniform1fv(this.addr,t)}function wg(n,t){let e=Zr(t,this.size,2);n.uniform2fv(this.addr,e)}function Sg(n,t){let e=Zr(t,this.size,3);n.uniform3fv(this.addr,e)}function Tg(n,t){let e=Zr(t,this.size,4);n.uniform4fv(this.addr,e)}function Eg(n,t){let e=Zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ag(n,t){let e=Zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Cg(n,t){let e=Zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Rg(n,t){n.uniform1iv(this.addr,t)}function Ig(n,t){n.uniform2iv(this.addr,t)}function Pg(n,t){n.uniform3iv(this.addr,t)}function Lg(n,t){n.uniform4iv(this.addr,t)}function Dg(n,t){n.uniform1uiv(this.addr,t)}function Ug(n,t){n.uniform2uiv(this.addr,t)}function Ng(n,t){n.uniform3uiv(this.addr,t)}function Fg(n,t){n.uniform4uiv(this.addr,t)}function Og(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||qu,r[a])}function zg(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ju,r[a])}function kg(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Zu,r[a])}function Bg(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yu,r[a])}function Vg(n){switch(n){case 5126:return bg;case 35664:return wg;case 35665:return Sg;case 35666:return Tg;case 35674:return Eg;case 35675:return Ag;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Ig;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ug;case 36295:return Ng;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Bg}}var $c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Mg(e.type)}},Kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vg(e.type)}},Qc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},tc=/(\w+)(\])?(\[|\.)?/g;function lu(n,t){n.seq.push(t),n.map[t.id]=t}function Hg(n,t,e){let i=n.name,s=i.length;for(tc.lastIndex=0;;){let r=tc.exec(i),a=tc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lu(e,c===void 0?new $c(o,n,t):new Kc(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Qc(o),lu(e,f)),e=f}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Hg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function cu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Gg=37297,Wg=0;function Xg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var hu=new ye;function qg(n){Ie._getMatrix(hu,Ie.workingColorSpace,n);let t=`mat3( ${hu.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(n)){case el:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function fu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Xg(n.getShaderSource(t),a)}else return s}function Yg(n,t){let e=qg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jg(n,t){let e;switch(t){case _p:e="Linear";break;case vp:e="Reinhard";break;case Mp:e="Cineon";break;case bp:e="ACESFilmic";break;case Sp:e="AgX";break;case Tp:e="Neutral";break;case wp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ea=new Y;function Zg(){Ie.getLuminanceCoefficients(Ea);let n=Ea.x.toFixed(4),t=Ea.y.toFixed(4),e=Ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function $g(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function vo(n){return n!==""}function uu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function du(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(n){return n.replace(Qg,ex)}var tx=new Map;function ex(n,t){let e=Me[t];if(e===void 0){let i=tx.get(t);if(i!==void 0)e=Me[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return th(e)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(n){return n.replace(nx,ix)}function ix(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function sx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yi&&(t="SHADOWMAP_TYPE_VSM"),t}function rx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Nr:case Fr:t="ENVMAP_TYPE_CUBE";break;case tl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ox(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Fr&&(t="ENVMAP_MODE_REFRACTION"),t}function ax(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Cu:t="ENVMAP_BLENDING_MULTIPLY";break;case xp:t="ENVMAP_BLENDING_MIX";break;case yp:t="ENVMAP_BLENDING_ADD";break}return t}function lx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function cx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sx(e),c=rx(e),h=ox(e),f=ax(e),u=lx(e),p=Jg(e),m=$g(r),y=s.createProgram(),g,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vo).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vo).join(`
`),d.length>0&&(d+=`
`)):(g=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),d=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vs?"#define TONE_MAPPING":"",e.toneMapping!==vs?Me.tonemapping_pars_fragment:"",e.toneMapping!==vs?jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),Zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),a=th(a),a=uu(a,e),a=du(a,e),o=th(o),o=uu(o,e),o=du(o,e),a=pu(a),o=pu(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=x+g+a,_=x+d+o,F=cu(s,s.VERTEX_SHADER,v),I=cu(s,s.FRAGMENT_SHADER,_);s.attachShader(y,F),s.attachShader(y,I),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function U(L){if(n.debug.checkShaderErrors){let j=s.getProgramInfoLog(y).trim(),w=s.getShaderInfoLog(F).trim(),A=s.getShaderInfoLog(I).trim(),B=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,F,I);else{let et=fu(s,F,"vertex"),rt=fu(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+j+`
`+et+`
`+rt)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(w===""||A==="")&&(G=!1);G&&(L.diagnostics={runnable:B,programLog:j,vertexShader:{log:w,prefix:g},fragmentShader:{log:A,prefix:d}})}s.deleteShader(F),s.deleteShader(I),H=new Dr(s,y),b=Kg(s,y)}let H;this.getUniforms=function(){return H===void 0&&U(this),H};let b;this.getAttributes=function(){return b===void 0&&U(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,Gg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=I,this}var hx=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nh(t),e.set(t,i)),i}},nh=class{constructor(t){this.id=hx++,this.code=t,this.usedTimes=0}};function fx(n,t,e,i,s,r,a){let o=new Eo,l=new eh,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,L,j,w){let A=j.fog,B=w.geometry,G=b.isMeshStandardMaterial?j.environment:null,et=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),rt=et&&et.mapping===tl?et.image.height:null,wt=m[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let Tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,kt=Tt!==void 0?Tt.length:0,le=0;B.morphAttributes.position!==void 0&&(le=1),B.morphAttributes.normal!==void 0&&(le=2),B.morphAttributes.color!==void 0&&(le=3);let ce,xt,Et,Gt;if(wt){let D=Ci[wt];ce=D.vertexShader,xt=D.fragmentShader}else ce=b.vertexShader,xt=b.fragmentShader,l.update(b),Et=l.getVertexShaderID(b),Gt=l.getFragmentShaderID(b);let Dt=n.getRenderTarget(),ee=n.state.buffers.depth.getReversed(),Wt=w.isInstancedMesh===!0,Lt=w.isBatchedMesh===!0,ue=!!b.map,me=!!b.matcap,Ne=!!et,K=!!b.aoMap,Le=!!b.lightMap,xe=!!b.bumpMap,ae=!!b.normalMap,Kt=!!b.displacementMap,He=!!b.emissiveMap,Xt=!!b.metalnessMap,N=!!b.roughnessMap,S=b.anisotropy>0,at=b.clearcoat>0,yt=b.dispersion>0,_t=b.iridescence>0,mt=b.sheen>0,Bt=b.transmission>0,Ut=S&&!!b.anisotropyMap,Pt=at&&!!b.clearcoatMap,ge=at&&!!b.clearcoatNormalMap,V=at&&!!b.clearcoatRoughnessMap,O=_t&&!!b.iridescenceMap,ft=_t&&!!b.iridescenceThicknessMap,gt=mt&&!!b.sheenColorMap,st=mt&&!!b.sheenRoughnessMap,St=!!b.specularMap,Mt=!!b.specularColorMap,Yt=!!b.specularIntensityMap,z=Bt&&!!b.transmissionMap,C=Bt&&!!b.thicknessMap,P=!!b.gradientMap,W=!!b.alphaMap,Q=b.alphaTest>0,ct=!!b.alphaHash,lt=!!b.extensions,qt=vs;b.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(qt=n.toneMapping);let E={shaderID:wt,shaderType:b.type,shaderName:b.name,vertexShader:ce,fragmentShader:xt,defines:b.defines,customVertexShaderID:Et,customFragmentShaderID:Gt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Lt,batchingColor:Lt&&w._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&w.instanceColor!==null,instancingMorph:Wt&&w.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:jr,alphaToCoverage:!!b.alphaToCoverage,map:ue,matcap:me,envMap:Ne,envMapMode:Ne&&et.mapping,envMapCubeUVHeight:rt,aoMap:K,lightMap:Le,bumpMap:xe,normalMap:ae,displacementMap:u&&Kt,emissiveMap:He,normalMapObjectSpace:ae&&b.normalMapType===Rp,normalMapTangentSpace:ae&&b.normalMapType===Bu,metalnessMap:Xt,roughnessMap:N,anisotropy:S,anisotropyMap:Ut,clearcoat:at,clearcoatMap:Pt,clearcoatNormalMap:ge,clearcoatRoughnessMap:V,dispersion:yt,iridescence:_t,iridescenceMap:O,iridescenceThicknessMap:ft,sheen:mt,sheenColorMap:gt,sheenRoughnessMap:st,specularMap:St,specularColorMap:Mt,specularIntensityMap:Yt,transmission:Bt,transmissionMap:z,thicknessMap:C,gradientMap:P,opaque:b.transparent===!1&&b.blending===Ir&&b.alphaToCoverage===!1,alphaMap:W,alphaTest:Q,alphaHash:ct,combine:b.combine,mapUv:ue&&y(b.map.channel),aoMapUv:K&&y(b.aoMap.channel),lightMapUv:Le&&y(b.lightMap.channel),bumpMapUv:xe&&y(b.bumpMap.channel),normalMapUv:ae&&y(b.normalMap.channel),displacementMapUv:Kt&&y(b.displacementMap.channel),emissiveMapUv:He&&y(b.emissiveMap.channel),metalnessMapUv:Xt&&y(b.metalnessMap.channel),roughnessMapUv:N&&y(b.roughnessMap.channel),anisotropyMapUv:Ut&&y(b.anisotropyMap.channel),clearcoatMapUv:Pt&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:ge&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:O&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:st&&y(b.sheenRoughnessMap.channel),specularMapUv:St&&y(b.specularMap.channel),specularColorMapUv:Mt&&y(b.specularColorMap.channel),specularIntensityMapUv:Yt&&y(b.specularIntensityMap.channel),transmissionMapUv:z&&y(b.transmissionMap.channel),thicknessMapUv:C&&y(b.thicknessMap.channel),alphaMapUv:W&&y(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ae||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!B.attributes.uv&&(ue||W),fog:!!A,useFog:b.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ee,skinning:w.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:ue&&b.map.isVideoTexture===!0&&Ie.getTransfer(b.map.colorSpace)===Xe,decodeVideoTextureEmissive:He&&b.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(b.emissiveMap.colorSpace)===Xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ti,flipSided:b.side===Hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:lt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&b.extensions.multiDraw===!0||Lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return E.vertexUv1s=c.has(1),E.vertexUv2s=c.has(2),E.vertexUv3s=c.has(3),c.clear(),E}function d(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(x(M,b),v(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let M=m[b.type],L;if(M){let j=Ci[M];L=em.clone(j.uniforms)}else L=b.uniforms;return L}function F(b,M){let L;for(let j=0,w=h.length;j<w;j++){let A=h[j];if(A.cacheKey===M){L=A,++L.usedTimes;break}}return L===void 0&&(L=new cx(n,M,b,r),h.push(L)),L}function I(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function U(b){l.remove(b)}function H(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:_,acquireProgram:F,releaseProgram:I,releaseShaderCache:U,programs:h,dispose:H}}function ux(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function dx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function gu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function xu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,u,p,m,y,g){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:m,renderOrder:f.renderOrder,z:y,group:g},n[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=m,d.renderOrder=f.renderOrder,d.z=y,d.group=g),t++,d}function o(f,u,p,m,y,g){let d=a(f,u,p,m,y,g);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(f,u,p,m,y,g){let d=a(f,u,p,m,y,g);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,u){e.length>1&&e.sort(f||dx),i.length>1&&i.sort(u||gu),s.length>1&&s.sort(u||gu)}function h(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function px(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new xu,n.set(i,[a])):s>=r.length?(a=new xu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function mx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new Ae};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":e={color:new Ae,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[t.id]=e,e}}}function gx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var xx=0;function yx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _x(n){let t=new mx,e=gx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Y);let s=new Y,r=new qe,a=new qe;function o(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,m=0,y=0,g=0,d=0,x=0,v=0,_=0,F=0,I=0,U=0;c.sort(yx);for(let b=0,M=c.length;b<M;b++){let L=c[b],j=L.color,w=L.intensity,A=L.distance,B=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=j.r*w,f+=j.g*w,u+=j.b*w;else if(L.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(L.sh.coefficients[G],w);U++}else if(L.isDirectionalLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let et=L.shadow,rt=e.get(L);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,i.directionalShadow[p]=rt,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=L.shadow.matrix,x++}i.directional[p]=G,p++}else if(L.isSpotLight){let G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(j).multiplyScalar(w),G.distance=A,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,i.spot[y]=G;let et=L.shadow;if(L.map&&(i.spotLightMap[F]=L.map,F++,et.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[y]=et.matrix,L.castShadow){let rt=e.get(L);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,i.spotShadow[y]=rt,i.spotShadowMap[y]=B,_++}y++}else if(L.isRectAreaLight){let G=t.get(L);G.color.copy(j).multiplyScalar(w),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=G,g++}else if(L.isPointLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let et=L.shadow,rt=e.get(L);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,rt.shadowCameraNear=et.camera.near,rt.shadowCameraFar=et.camera.far,i.pointShadow[m]=rt,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=L.shadow.matrix,v++}i.point[m]=G,m++}else if(L.isHemisphereLight){let G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(w),G.groundColor.copy(L.groundColor).multiplyScalar(w),i.hemi[d]=G,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let H=i.hash;(H.directionalLength!==p||H.pointLength!==m||H.spotLength!==y||H.rectAreaLength!==g||H.hemiLength!==d||H.numDirectionalShadows!==x||H.numPointShadows!==v||H.numSpotShadows!==_||H.numSpotMaps!==F||H.numLightProbes!==U)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+F-I,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=U,H.directionalLength=p,H.pointLength=m,H.spotLength=y,H.rectAreaLength=g,H.hemiLength=d,H.numDirectionalShadows=x,H.numPointShadows=v,H.numSpotShadows=_,H.numSpotMaps=F,H.numLightProbes=U,i.version=xx++)}function l(c,h){let f=0,u=0,p=0,m=0,y=0,g=h.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){let v=c[d];if(v.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(v.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let _=i.hemi[y];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:i}}function yu(n){let t=new _x(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function vx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new yu(n),t.set(s,[o])):r>=a.length?(o=new yu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ih=class extends Ss{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sh=class extends Ss{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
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
}`;function wx(n,t,e){let i=new Ao,s=new te,r=new te,a=new rn,o=new ih({depthPacking:Cp}),l=new sh,c={},h=e.maxTextureSize,f={[Ms]:Hn,[Hn]:Ms,[ti]:ti},u=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:Mx,fragmentShader:bx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new fn;m.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ge(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let d=this.type;this.render=function(I,U,H){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),j=n.state;j.setBlending(_s),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let w=d!==Yi&&this.type===Yi,A=d===Yi&&this.type!==Yi;for(let B=0,G=I.length;B<G;B++){let et=I[B],rt=et.shadow;if(rt===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let wt=rt.getFrameExtents();if(s.multiply(wt),r.copy(rt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/wt.x),s.x=r.x*wt.x,rt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/wt.y),s.y=r.y*wt.y,rt.mapSize.y=r.y)),rt.map===null||w===!0||A===!0){let kt=this.type!==Yi?{minFilter:Mi,magFilter:Mi}:{};rt.map!==null&&rt.map.dispose(),rt.map=new Qi(s.x,s.y,kt),rt.map.texture.name=et.name+".shadowMap",rt.camera.updateProjectionMatrix()}n.setRenderTarget(rt.map),n.clear();let Tt=rt.getViewportCount();for(let kt=0;kt<Tt;kt++){let le=rt.getViewport(kt);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),j.viewport(a),rt.updateMatrices(et,kt),i=rt.getFrustum(),_(U,H,rt.camera,et,this.type)}rt.isPointLightShadow!==!0&&this.type===Yi&&x(rt,H),rt.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(b,M,L)};function x(I,U){let H=t.update(y);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Qi(s.x,s.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(U,null,H,u,y,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(U,null,H,p,y,null)}function v(I,U,H,b){let M=null,L=H.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(L!==void 0)M=L;else if(M=H.isPointLight===!0?l:o,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let j=M.uuid,w=U.uuid,A=c[j];A===void 0&&(A={},c[j]=A);let B=A[w];B===void 0&&(B=M.clone(),A[w]=B,U.addEventListener("dispose",F)),M=B}if(M.visible=U.visible,M.wireframe=U.wireframe,b===Yi?M.side=U.shadowSide!==null?U.shadowSide:U.side:M.side=U.shadowSide!==null?U.shadowSide:f[U.side],M.alphaMap=U.alphaMap,M.alphaTest=U.alphaTest,M.map=U.map,M.clipShadows=U.clipShadows,M.clippingPlanes=U.clippingPlanes,M.clipIntersection=U.clipIntersection,M.displacementMap=U.displacementMap,M.displacementScale=U.displacementScale,M.displacementBias=U.displacementBias,M.wireframeLinewidth=U.wireframeLinewidth,M.linewidth=U.linewidth,H.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let j=n.properties.get(M);j.light=H}return M}function _(I,U,H,b,M){if(I.visible===!1)return;if(I.layers.test(U.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===Yi)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,I.matrixWorld);let w=t.update(I),A=I.material;if(Array.isArray(A)){let B=w.groups;for(let G=0,et=B.length;G<et;G++){let rt=B[G],wt=A[rt.materialIndex];if(wt&&wt.visible){let Tt=v(I,wt,b,M);I.onBeforeShadow(n,I,U,H,w,Tt,rt),n.renderBufferDirect(H,null,w,Tt,I,rt),I.onAfterShadow(n,I,U,H,w,Tt,rt)}}}else if(A.visible){let B=v(I,A,b,M);I.onBeforeShadow(n,I,U,H,w,B,null),n.renderBufferDirect(H,null,w,B,I,null),I.onAfterShadow(n,I,U,H,w,B,null)}}let j=I.children;for(let w=0,A=j.length;w<A;w++)_(j[w],U,H,b,M)}function F(I){I.target.removeEventListener("dispose",F);for(let H in c){let b=c[H],M=I.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Sx={[ac]:lc,[cc]:uc,[hc]:dc,[Ur]:fc,[lc]:ac,[uc]:cc,[dc]:hc,[fc]:Ur};function Tx(n,t){function e(){let z=!1,C=new rn,P=null,W=new rn(0,0,0,0);return{setMask:function(Q){P!==Q&&!z&&(n.colorMask(Q,Q,Q,Q),P=Q)},setLocked:function(Q){z=Q},setClear:function(Q,ct,lt,qt,E){E===!0&&(Q*=qt,ct*=qt,lt*=qt),C.set(Q,ct,lt,qt),W.equals(C)===!1&&(n.clearColor(Q,ct,lt,qt),W.copy(C))},reset:function(){z=!1,P=null,W.set(-1,0,0,0)}}}function i(){let z=!1,C=!1,P=null,W=null,Q=null;return{setReversed:function(ct){if(C!==ct){let lt=t.get("EXT_clip_control");C?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT);let qt=Q;Q=null,this.setClear(qt)}C=ct},getReversed:function(){return C},setTest:function(ct){ct?Dt(n.DEPTH_TEST):ee(n.DEPTH_TEST)},setMask:function(ct){P!==ct&&!z&&(n.depthMask(ct),P=ct)},setFunc:function(ct){if(C&&(ct=Sx[ct]),W!==ct){switch(ct){case ac:n.depthFunc(n.NEVER);break;case lc:n.depthFunc(n.ALWAYS);break;case cc:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case hc:n.depthFunc(n.EQUAL);break;case fc:n.depthFunc(n.GEQUAL);break;case uc:n.depthFunc(n.GREATER);break;case dc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}W=ct}},setLocked:function(ct){z=ct},setClear:function(ct){Q!==ct&&(C&&(ct=1-ct),n.clearDepth(ct),Q=ct)},reset:function(){z=!1,P=null,W=null,Q=null,C=!1}}}function s(){let z=!1,C=null,P=null,W=null,Q=null,ct=null,lt=null,qt=null,E=null;return{setTest:function(D){z||(D?Dt(n.STENCIL_TEST):ee(n.STENCIL_TEST))},setMask:function(D){C!==D&&!z&&(n.stencilMask(D),C=D)},setFunc:function(D,X,R){(P!==D||W!==X||Q!==R)&&(n.stencilFunc(D,X,R),P=D,W=X,Q=R)},setOp:function(D,X,R){(ct!==D||lt!==X||qt!==R)&&(n.stencilOp(D,X,R),ct=D,lt=X,qt=R)},setLocked:function(D){z=D},setClear:function(D){E!==D&&(n.clearStencil(D),E=D)},reset:function(){z=!1,C=null,P=null,W=null,Q=null,ct=null,lt=null,qt=null,E=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,p=[],m=null,y=!1,g=null,d=null,x=null,v=null,_=null,F=null,I=null,U=new Ae(0,0,0),H=0,b=!1,M=null,L=null,j=null,w=null,A=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,et=0,rt=n.getParameter(n.VERSION);rt.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(rt)[1]),G=et>=1):rt.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),G=et>=2);let wt=null,Tt={},kt=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),ce=new rn().fromArray(kt),xt=new rn().fromArray(le);function Et(z,C,P,W){let Q=new Uint8Array(4),ct=n.createTexture();n.bindTexture(z,ct),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<P;lt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(C,0,n.RGBA,1,1,W,0,n.RGBA,n.UNSIGNED_BYTE,Q):n.texImage2D(C+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Q);return ct}let Gt={};Gt[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Gt[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Gt[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Dt(n.DEPTH_TEST),a.setFunc(Ur),xe(!1),ae(vf),Dt(n.CULL_FACE),K(_s);function Dt(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function ee(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Wt(z,C){return f[z]!==C?(n.bindFramebuffer(z,C),f[z]=C,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=C),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=C),!0):!1}function Lt(z,C){let P=p,W=!1;if(z){P=u.get(C),P===void 0&&(P=[],u.set(C,P));let Q=z.textures;if(P.length!==Q.length||P[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,lt=Q.length;ct<lt;ct++)P[ct]=n.COLOR_ATTACHMENT0+ct;P.length=Q.length,W=!0}}else P[0]!==n.BACK&&(P[0]=n.BACK,W=!0);W&&n.drawBuffers(P)}function ue(z){return m!==z?(n.useProgram(z),m=z,!0):!1}let me={[js]:n.FUNC_ADD,[tp]:n.FUNC_SUBTRACT,[ep]:n.FUNC_REVERSE_SUBTRACT};me[np]=n.MIN,me[ip]=n.MAX;let Ne={[sp]:n.ZERO,[rp]:n.ONE,[op]:n.SRC_COLOR,[rc]:n.SRC_ALPHA,[up]:n.SRC_ALPHA_SATURATE,[hp]:n.DST_COLOR,[lp]:n.DST_ALPHA,[ap]:n.ONE_MINUS_SRC_COLOR,[oc]:n.ONE_MINUS_SRC_ALPHA,[fp]:n.ONE_MINUS_DST_COLOR,[cp]:n.ONE_MINUS_DST_ALPHA,[dp]:n.CONSTANT_COLOR,[pp]:n.ONE_MINUS_CONSTANT_COLOR,[mp]:n.CONSTANT_ALPHA,[gp]:n.ONE_MINUS_CONSTANT_ALPHA};function K(z,C,P,W,Q,ct,lt,qt,E,D){if(z===_s){y===!0&&(ee(n.BLEND),y=!1);return}if(y===!1&&(Dt(n.BLEND),y=!0),z!==Qd){if(z!==g||D!==b){if((d!==js||_!==js)&&(n.blendEquation(n.FUNC_ADD),d=js,_=js),D)switch(z){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mf:n.blendFunc(n.ONE,n.ONE);break;case bf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mf:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case bf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,v=null,F=null,I=null,U.set(0,0,0),H=0,g=z,b=D}return}Q=Q||C,ct=ct||P,lt=lt||W,(C!==d||Q!==_)&&(n.blendEquationSeparate(me[C],me[Q]),d=C,_=Q),(P!==x||W!==v||ct!==F||lt!==I)&&(n.blendFuncSeparate(Ne[P],Ne[W],Ne[ct],Ne[lt]),x=P,v=W,F=ct,I=lt),(qt.equals(U)===!1||E!==H)&&(n.blendColor(qt.r,qt.g,qt.b,E),U.copy(qt),H=E),g=z,b=!1}function Le(z,C){z.side===ti?ee(n.CULL_FACE):Dt(n.CULL_FACE);let P=z.side===Hn;C&&(P=!P),xe(P),z.blending===Ir&&z.transparent===!1?K(_s):K(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let W=z.stencilWrite;o.setTest(W),W&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),He(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Dt(n.SAMPLE_ALPHA_TO_COVERAGE):ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(z){M!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),M=z)}function ae(z){z!==Jd?(Dt(n.CULL_FACE),z!==L&&(z===vf?n.cullFace(n.BACK):z===$d?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ee(n.CULL_FACE),L=z}function Kt(z){z!==j&&(G&&n.lineWidth(z),j=z)}function He(z,C,P){z?(Dt(n.POLYGON_OFFSET_FILL),(w!==C||A!==P)&&(n.polygonOffset(C,P),w=C,A=P)):ee(n.POLYGON_OFFSET_FILL)}function Xt(z){z?Dt(n.SCISSOR_TEST):ee(n.SCISSOR_TEST)}function N(z){z===void 0&&(z=n.TEXTURE0+B-1),wt!==z&&(n.activeTexture(z),wt=z)}function S(z,C,P){P===void 0&&(wt===null?P=n.TEXTURE0+B-1:P=wt);let W=Tt[P];W===void 0&&(W={type:void 0,texture:void 0},Tt[P]=W),(W.type!==z||W.texture!==C)&&(wt!==P&&(n.activeTexture(P),wt=P),n.bindTexture(z,C||Gt[z]),W.type=z,W.texture=C)}function at(){let z=Tt[wt];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function yt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function O(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(z){ce.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),ce.copy(z))}function st(z){xt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),xt.copy(z))}function St(z,C){let P=c.get(C);P===void 0&&(P=new WeakMap,c.set(C,P));let W=P.get(z);W===void 0&&(W=n.getUniformBlockIndex(C,z.name),P.set(z,W))}function Mt(z,C){let W=c.get(C).get(z);l.get(C)!==W&&(n.uniformBlockBinding(C,W,z.__bindingPointIndex),l.set(C,W))}function Yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},wt=null,Tt={},f={},u=new WeakMap,p=[],m=null,y=!1,g=null,d=null,x=null,v=null,_=null,F=null,I=null,U=new Ae(0,0,0),H=0,b=!1,M=null,L=null,j=null,w=null,A=null,ce.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Dt,disable:ee,bindFramebuffer:Wt,drawBuffers:Lt,useProgram:ue,setBlending:K,setMaterial:Le,setFlipSided:xe,setCullFace:ae,setLineWidth:Kt,setPolygonOffset:He,setScissorTest:Xt,activeTexture:N,bindTexture:S,unbindTexture:at,compressedTexImage2D:yt,compressedTexImage3D:_t,texImage2D:O,texImage3D:ft,updateUBOMapping:St,uniformBlockBinding:Mt,texStorage2D:ge,texStorage3D:V,texSubImage2D:mt,texSubImage3D:Bt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Pt,scissor:gt,viewport:st,reset:Yt}}function _u(n,t,e,i){let s=Ex(i);switch(e){case Du:return n*t;case Nu:return n*t;case Fu:return n*t*2;case Ou:return n*t/s.components*s.byteLength;case Dh:return n*t/s.components*s.byteLength;case zu:return n*t*2/s.components*s.byteLength;case Uh:return n*t*2/s.components*s.byteLength;case Uu:return n*t*3/s.components*s.byteLength;case vi:return n*t*4/s.components*s.byteLength;case Nh:return n*t*4/s.components*s.byteLength;case Pa:case La:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Da:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _c:case Mc:return Math.max(n,16)*Math.max(t,8)/4;case yc:case vc:return Math.max(n,8)*Math.max(t,8)/2;case bc:case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Na:case kc:case Bc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ku:case Vc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Hc:case Gc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ex(n){switch(n){case Ki:case Iu:return{byteLength:1,components:1};case So:case Pu:case No:return{byteLength:2,components:1};case Ph:case Lh:return{byteLength:2,components:4};case Qs:case Ih:case Zi:return{byteLength:4,components:1};case Lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ax(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,S){return p?new OffscreenCanvas(N,S):za("canvas")}function y(N,S,at){let yt=1,_t=Xt(N);if((_t.width>at||_t.height>at)&&(yt=at/Math.max(_t.width,_t.height)),yt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let mt=Math.floor(yt*_t.width),Bt=Math.floor(yt*_t.height);f===void 0&&(f=m(mt,Bt));let Ut=S?m(mt,Bt):f;return Ut.width=mt,Ut.height=Bt,Ut.getContext("2d").drawImage(N,0,0,mt,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+mt+"x"+Bt+")."),Ut}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),N;return N}function g(N){return N.generateMipmaps}function d(N){n.generateMipmap(N)}function x(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(N,S,at,yt,_t=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let mt=S;if(S===n.RED&&(at===n.FLOAT&&(mt=n.R32F),at===n.HALF_FLOAT&&(mt=n.R16F),at===n.UNSIGNED_BYTE&&(mt=n.R8)),S===n.RED_INTEGER&&(at===n.UNSIGNED_BYTE&&(mt=n.R8UI),at===n.UNSIGNED_SHORT&&(mt=n.R16UI),at===n.UNSIGNED_INT&&(mt=n.R32UI),at===n.BYTE&&(mt=n.R8I),at===n.SHORT&&(mt=n.R16I),at===n.INT&&(mt=n.R32I)),S===n.RG&&(at===n.FLOAT&&(mt=n.RG32F),at===n.HALF_FLOAT&&(mt=n.RG16F),at===n.UNSIGNED_BYTE&&(mt=n.RG8)),S===n.RG_INTEGER&&(at===n.UNSIGNED_BYTE&&(mt=n.RG8UI),at===n.UNSIGNED_SHORT&&(mt=n.RG16UI),at===n.UNSIGNED_INT&&(mt=n.RG32UI),at===n.BYTE&&(mt=n.RG8I),at===n.SHORT&&(mt=n.RG16I),at===n.INT&&(mt=n.RG32I)),S===n.RGB_INTEGER&&(at===n.UNSIGNED_BYTE&&(mt=n.RGB8UI),at===n.UNSIGNED_SHORT&&(mt=n.RGB16UI),at===n.UNSIGNED_INT&&(mt=n.RGB32UI),at===n.BYTE&&(mt=n.RGB8I),at===n.SHORT&&(mt=n.RGB16I),at===n.INT&&(mt=n.RGB32I)),S===n.RGBA_INTEGER&&(at===n.UNSIGNED_BYTE&&(mt=n.RGBA8UI),at===n.UNSIGNED_SHORT&&(mt=n.RGBA16UI),at===n.UNSIGNED_INT&&(mt=n.RGBA32UI),at===n.BYTE&&(mt=n.RGBA8I),at===n.SHORT&&(mt=n.RGBA16I),at===n.INT&&(mt=n.RGBA32I)),S===n.RGB&&at===n.UNSIGNED_INT_5_9_9_9_REV&&(mt=n.RGB9_E5),S===n.RGBA){let Bt=_t?el:Ie.getTransfer(yt);at===n.FLOAT&&(mt=n.RGBA32F),at===n.HALF_FLOAT&&(mt=n.RGBA16F),at===n.UNSIGNED_BYTE&&(mt=Bt===Xe?n.SRGB8_ALPHA8:n.RGBA8),at===n.UNSIGNED_SHORT_4_4_4_4&&(mt=n.RGBA4),at===n.UNSIGNED_SHORT_5_5_5_1&&(mt=n.RGB5_A1)}return(mt===n.R16F||mt===n.R32F||mt===n.RG16F||mt===n.RG32F||mt===n.RGBA16F||mt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function _(N,S){let at;return N?S===null||S===Qs||S===Or?at=n.DEPTH24_STENCIL8:S===Zi?at=n.DEPTH32F_STENCIL8:S===So&&(at=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qs||S===Or?at=n.DEPTH_COMPONENT24:S===Zi?at=n.DEPTH_COMPONENT32F:S===So&&(at=n.DEPTH_COMPONENT16),at}function F(N,S){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Mi&&N.minFilter!==Ri?Math.log2(Math.max(S.width,S.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?S.mipmaps.length:1}function I(N){let S=N.target;S.removeEventListener("dispose",I),H(S),S.isVideoTexture&&h.delete(S)}function U(N){let S=N.target;S.removeEventListener("dispose",U),M(S)}function H(N){let S=i.get(N);if(S.__webglInit===void 0)return;let at=N.source,yt=u.get(at);if(yt){let _t=yt[S.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&b(N),Object.keys(yt).length===0&&u.delete(at)}i.remove(N)}function b(N){let S=i.get(N);n.deleteTexture(S.__webglTexture);let at=N.source,yt=u.get(at);delete yt[S.__cacheKey],a.memory.textures--}function M(N){let S=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(S.__webglFramebuffer[yt]))for(let _t=0;_t<S.__webglFramebuffer[yt].length;_t++)n.deleteFramebuffer(S.__webglFramebuffer[yt][_t]);else n.deleteFramebuffer(S.__webglFramebuffer[yt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[yt])}else{if(Array.isArray(S.__webglFramebuffer))for(let yt=0;yt<S.__webglFramebuffer.length;yt++)n.deleteFramebuffer(S.__webglFramebuffer[yt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let yt=0;yt<S.__webglColorRenderbuffer.length;yt++)S.__webglColorRenderbuffer[yt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[yt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let at=N.textures;for(let yt=0,_t=at.length;yt<_t;yt++){let mt=i.get(at[yt]);mt.__webglTexture&&(n.deleteTexture(mt.__webglTexture),a.memory.textures--),i.remove(at[yt])}i.remove(N)}let L=0;function j(){L=0}function w(){let N=L;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),L+=1,N}function A(N){let S=[];return S.push(N.wrapS),S.push(N.wrapT),S.push(N.wrapR||0),S.push(N.magFilter),S.push(N.minFilter),S.push(N.anisotropy),S.push(N.internalFormat),S.push(N.format),S.push(N.type),S.push(N.generateMipmaps),S.push(N.premultiplyAlpha),S.push(N.flipY),S.push(N.unpackAlignment),S.push(N.colorSpace),S.join()}function B(N,S){let at=i.get(N);if(N.isVideoTexture&&Kt(N),N.isRenderTargetTexture===!1&&N.version>0&&at.__version!==N.version){let yt=N.image;if(yt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(at,N,S);return}}e.bindTexture(n.TEXTURE_2D,at.__webglTexture,n.TEXTURE0+S)}function G(N,S){let at=i.get(N);if(N.version>0&&at.__version!==N.version){xt(at,N,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,at.__webglTexture,n.TEXTURE0+S)}function et(N,S){let at=i.get(N);if(N.version>0&&at.__version!==N.version){xt(at,N,S);return}e.bindTexture(n.TEXTURE_3D,at.__webglTexture,n.TEXTURE0+S)}function rt(N,S){let at=i.get(N);if(N.version>0&&at.__version!==N.version){Et(at,N,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture,n.TEXTURE0+S)}let wt={[gc]:n.REPEAT,[$s]:n.CLAMP_TO_EDGE,[xc]:n.MIRRORED_REPEAT},Tt={[Mi]:n.NEAREST,[Ep]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[Ri]:n.LINEAR,[Tl]:n.LINEAR_MIPMAP_NEAREST,[Ks]:n.LINEAR_MIPMAP_LINEAR},kt={[Ip]:n.NEVER,[Fp]:n.ALWAYS,[Pp]:n.LESS,[Vu]:n.LEQUAL,[Lp]:n.EQUAL,[Np]:n.GEQUAL,[Dp]:n.GREATER,[Up]:n.NOTEQUAL};function le(N,S){if(S.type===Zi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ri||S.magFilter===Tl||S.magFilter===oa||S.magFilter===Ks||S.minFilter===Ri||S.minFilter===Tl||S.minFilter===oa||S.minFilter===Ks)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,wt[S.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,wt[S.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,wt[S.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Tt[S.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Tt[S.minFilter]),S.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,kt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Mi||S.minFilter!==oa&&S.minFilter!==Ks||S.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ce(N,S){let at=!1;N.__webglInit===void 0&&(N.__webglInit=!0,S.addEventListener("dispose",I));let yt=S.source,_t=u.get(yt);_t===void 0&&(_t={},u.set(yt,_t));let mt=A(S);if(mt!==N.__cacheKey){_t[mt]===void 0&&(_t[mt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,at=!0),_t[mt].usedTimes++;let Bt=_t[N.__cacheKey];Bt!==void 0&&(_t[N.__cacheKey].usedTimes--,Bt.usedTimes===0&&b(S)),N.__cacheKey=mt,N.__webglTexture=_t[mt].texture}return at}function xt(N,S,at){let yt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(yt=n.TEXTURE_3D);let _t=ce(N,S),mt=S.source;e.bindTexture(yt,N.__webglTexture,n.TEXTURE0+at);let Bt=i.get(mt);if(mt.version!==Bt.__version||_t===!0){e.activeTexture(n.TEXTURE0+at);let Ut=Ie.getPrimaries(Ie.workingColorSpace),Pt=S.colorSpace===xs?null:Ie.getPrimaries(S.colorSpace),ge=S.colorSpace===xs||Ut===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let V=y(S.image,!1,s.maxTextureSize);V=He(S,V);let O=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),gt=v(S.internalFormat,O,ft,S.colorSpace,S.isVideoTexture);le(yt,S);let st,St=S.mipmaps,Mt=S.isVideoTexture!==!0,Yt=Bt.__version===void 0||_t===!0,z=mt.dataReady,C=F(S,V);if(S.isDepthTexture)gt=_(S.format===zr,S.type),Yt&&(Mt?e.texStorage2D(n.TEXTURE_2D,1,gt,V.width,V.height):e.texImage2D(n.TEXTURE_2D,0,gt,V.width,V.height,0,O,ft,null));else if(S.isDataTexture)if(St.length>0){Mt&&Yt&&e.texStorage2D(n.TEXTURE_2D,C,gt,St[0].width,St[0].height);for(let P=0,W=St.length;P<W;P++)st=St[P],Mt?z&&e.texSubImage2D(n.TEXTURE_2D,P,0,0,st.width,st.height,O,ft,st.data):e.texImage2D(n.TEXTURE_2D,P,gt,st.width,st.height,0,O,ft,st.data);S.generateMipmaps=!1}else Mt?(Yt&&e.texStorage2D(n.TEXTURE_2D,C,gt,V.width,V.height),z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,V.width,V.height,O,ft,V.data)):e.texImage2D(n.TEXTURE_2D,0,gt,V.width,V.height,0,O,ft,V.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Mt&&Yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,C,gt,St[0].width,St[0].height,V.depth);for(let P=0,W=St.length;P<W;P++)if(st=St[P],S.format!==vi)if(O!==null)if(Mt){if(z)if(S.layerUpdates.size>0){let Q=_u(st.width,st.height,S.format,S.type);for(let ct of S.layerUpdates){let lt=st.data.subarray(ct*Q/st.data.BYTES_PER_ELEMENT,(ct+1)*Q/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,P,0,0,ct,st.width,st.height,1,O,lt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,P,0,0,0,st.width,st.height,V.depth,O,st.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,P,gt,st.width,st.height,V.depth,0,st.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,P,0,0,0,st.width,st.height,V.depth,O,ft,st.data):e.texImage3D(n.TEXTURE_2D_ARRAY,P,gt,st.width,st.height,V.depth,0,O,ft,st.data)}else{Mt&&Yt&&e.texStorage2D(n.TEXTURE_2D,C,gt,St[0].width,St[0].height);for(let P=0,W=St.length;P<W;P++)st=St[P],S.format!==vi?O!==null?Mt?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,P,0,0,st.width,st.height,O,st.data):e.compressedTexImage2D(n.TEXTURE_2D,P,gt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?z&&e.texSubImage2D(n.TEXTURE_2D,P,0,0,st.width,st.height,O,ft,st.data):e.texImage2D(n.TEXTURE_2D,P,gt,st.width,st.height,0,O,ft,st.data)}else if(S.isDataArrayTexture)if(Mt){if(Yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,C,gt,V.width,V.height,V.depth),z)if(S.layerUpdates.size>0){let P=_u(V.width,V.height,S.format,S.type);for(let W of S.layerUpdates){let Q=V.data.subarray(W*P/V.data.BYTES_PER_ELEMENT,(W+1)*P/V.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,W,V.width,V.height,1,O,ft,Q)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,O,ft,V.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,gt,V.width,V.height,V.depth,0,O,ft,V.data);else if(S.isData3DTexture)Mt?(Yt&&e.texStorage3D(n.TEXTURE_3D,C,gt,V.width,V.height,V.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,O,ft,V.data)):e.texImage3D(n.TEXTURE_3D,0,gt,V.width,V.height,V.depth,0,O,ft,V.data);else if(S.isFramebufferTexture){if(Yt)if(Mt)e.texStorage2D(n.TEXTURE_2D,C,gt,V.width,V.height);else{let P=V.width,W=V.height;for(let Q=0;Q<C;Q++)e.texImage2D(n.TEXTURE_2D,Q,gt,P,W,0,O,ft,null),P>>=1,W>>=1}}else if(St.length>0){if(Mt&&Yt){let P=Xt(St[0]);e.texStorage2D(n.TEXTURE_2D,C,gt,P.width,P.height)}for(let P=0,W=St.length;P<W;P++)st=St[P],Mt?z&&e.texSubImage2D(n.TEXTURE_2D,P,0,0,O,ft,st):e.texImage2D(n.TEXTURE_2D,P,gt,O,ft,st);S.generateMipmaps=!1}else if(Mt){if(Yt){let P=Xt(V);e.texStorage2D(n.TEXTURE_2D,C,gt,P.width,P.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,O,ft,V)}else e.texImage2D(n.TEXTURE_2D,0,gt,O,ft,V);g(S)&&d(yt),Bt.__version=mt.version,S.onUpdate&&S.onUpdate(S)}N.__version=S.version}function Et(N,S,at){if(S.image.length!==6)return;let yt=ce(N,S),_t=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+at);let mt=i.get(_t);if(_t.version!==mt.__version||yt===!0){e.activeTexture(n.TEXTURE0+at);let Bt=Ie.getPrimaries(Ie.workingColorSpace),Ut=S.colorSpace===xs?null:Ie.getPrimaries(S.colorSpace),Pt=S.colorSpace===xs||Bt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let ge=S.isCompressedTexture||S.image[0].isCompressedTexture,V=S.image[0]&&S.image[0].isDataTexture,O=[];for(let W=0;W<6;W++)!ge&&!V?O[W]=y(S.image[W],!0,s.maxCubemapSize):O[W]=V?S.image[W].image:S.image[W],O[W]=He(S,O[W]);let ft=O[0],gt=r.convert(S.format,S.colorSpace),st=r.convert(S.type),St=v(S.internalFormat,gt,st,S.colorSpace),Mt=S.isVideoTexture!==!0,Yt=mt.__version===void 0||yt===!0,z=_t.dataReady,C=F(S,ft);le(n.TEXTURE_CUBE_MAP,S);let P;if(ge){Mt&&Yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,C,St,ft.width,ft.height);for(let W=0;W<6;W++){P=O[W].mipmaps;for(let Q=0;Q<P.length;Q++){let ct=P[Q];S.format!==vi?gt!==null?Mt?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q,0,0,ct.width,ct.height,gt,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q,St,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q,0,0,ct.width,ct.height,gt,st,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q,St,ct.width,ct.height,0,gt,st,ct.data)}}}else{if(P=S.mipmaps,Mt&&Yt){P.length>0&&C++;let W=Xt(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,C,St,W.width,W.height)}for(let W=0;W<6;W++)if(V){Mt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,O[W].width,O[W].height,gt,st,O[W].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,St,O[W].width,O[W].height,0,gt,st,O[W].data);for(let Q=0;Q<P.length;Q++){let lt=P[Q].image[W].image;Mt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q+1,0,0,lt.width,lt.height,gt,st,lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q+1,St,lt.width,lt.height,0,gt,st,lt.data)}}else{Mt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,gt,st,O[W]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,St,gt,st,O[W]);for(let Q=0;Q<P.length;Q++){let ct=P[Q];Mt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q+1,0,0,gt,st,ct.image[W]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q+1,St,gt,st,ct.image[W])}}}g(S)&&d(n.TEXTURE_CUBE_MAP),mt.__version=_t.version,S.onUpdate&&S.onUpdate(S)}N.__version=S.version}function Gt(N,S,at,yt,_t,mt){let Bt=r.convert(at.format,at.colorSpace),Ut=r.convert(at.type),Pt=v(at.internalFormat,Bt,Ut,at.colorSpace),ge=i.get(S),V=i.get(at);if(V.__renderTarget=S,!ge.__hasExternalTextures){let O=Math.max(1,S.width>>mt),ft=Math.max(1,S.height>>mt);_t===n.TEXTURE_3D||_t===n.TEXTURE_2D_ARRAY?e.texImage3D(_t,mt,Pt,O,ft,S.depth,0,Bt,Ut,null):e.texImage2D(_t,mt,Pt,O,ft,0,Bt,Ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),ae(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,_t,V.__webglTexture,0,xe(S)):(_t===n.TEXTURE_2D||_t>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,_t,V.__webglTexture,mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(N,S,at){if(n.bindRenderbuffer(n.RENDERBUFFER,N),S.depthBuffer){let yt=S.depthTexture,_t=yt&&yt.isDepthTexture?yt.type:null,mt=_(S.stencilBuffer,_t),Bt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=xe(S);ae(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,mt,S.width,S.height):at?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,mt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,mt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,N)}else{let yt=S.textures;for(let _t=0;_t<yt.length;_t++){let mt=yt[_t],Bt=r.convert(mt.format,mt.colorSpace),Ut=r.convert(mt.type),Pt=v(mt.internalFormat,Bt,Ut,mt.colorSpace),ge=xe(S);at&&ae(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,Pt,S.width,S.height):ae(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,Pt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ee(N,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let yt=i.get(S.depthTexture);yt.__renderTarget=S,(!yt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let _t=yt.__webglTexture,mt=xe(S);if(S.depthTexture.format===Pr)ae(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,_t,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,_t,0);else if(S.depthTexture.format===zr)ae(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,_t,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function Wt(N){let S=i.get(N),at=N.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==N.depthTexture){let yt=N.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),yt){let _t=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,yt.removeEventListener("dispose",_t)};yt.addEventListener("dispose",_t),S.__depthDisposeCallback=_t}S.__boundDepthTexture=yt}if(N.depthTexture&&!S.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");ee(S.__webglFramebuffer,N)}else if(at){S.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[yt]),S.__webglDepthbuffer[yt]===void 0)S.__webglDepthbuffer[yt]=n.createRenderbuffer(),Dt(S.__webglDepthbuffer[yt],N,!1);else{let _t=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,mt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Dt(S.__webglDepthbuffer,N,!1);else{let yt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,_t)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(N,S,at){let yt=i.get(N);S!==void 0&&Gt(yt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),at!==void 0&&Wt(N)}function ue(N){let S=N.texture,at=i.get(N),yt=i.get(S);N.addEventListener("dispose",U);let _t=N.textures,mt=N.isWebGLCubeRenderTarget===!0,Bt=_t.length>1;if(Bt||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=S.version,a.memory.textures++),mt){at.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(S.mipmaps&&S.mipmaps.length>0){at.__webglFramebuffer[Ut]=[];for(let Pt=0;Pt<S.mipmaps.length;Pt++)at.__webglFramebuffer[Ut][Pt]=n.createFramebuffer()}else at.__webglFramebuffer[Ut]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){at.__webglFramebuffer=[];for(let Ut=0;Ut<S.mipmaps.length;Ut++)at.__webglFramebuffer[Ut]=n.createFramebuffer()}else at.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let Ut=0,Pt=_t.length;Ut<Pt;Ut++){let ge=i.get(_t[Ut]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&ae(N)===!1){at.__webglMultisampledFramebuffer=n.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Ut=0;Ut<_t.length;Ut++){let Pt=_t[Ut];at.__webglColorRenderbuffer[Ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,at.__webglColorRenderbuffer[Ut]);let ge=r.convert(Pt.format,Pt.colorSpace),V=r.convert(Pt.type),O=v(Pt.internalFormat,ge,V,Pt.colorSpace,N.isXRRenderTarget===!0),ft=xe(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,O,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,at.__webglColorRenderbuffer[Ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(at.__webglDepthRenderbuffer=n.createRenderbuffer(),Dt(at.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(mt){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),le(n.TEXTURE_CUBE_MAP,S);for(let Ut=0;Ut<6;Ut++)if(S.mipmaps&&S.mipmaps.length>0)for(let Pt=0;Pt<S.mipmaps.length;Pt++)Gt(at.__webglFramebuffer[Ut][Pt],N,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Pt);else Gt(at.__webglFramebuffer[Ut],N,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);g(S)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let Ut=0,Pt=_t.length;Ut<Pt;Ut++){let ge=_t[Ut],V=i.get(ge);e.bindTexture(n.TEXTURE_2D,V.__webglTexture),le(n.TEXTURE_2D,ge),Gt(at.__webglFramebuffer,N,ge,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,0),g(ge)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let Ut=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ut=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ut,yt.__webglTexture),le(Ut,S),S.mipmaps&&S.mipmaps.length>0)for(let Pt=0;Pt<S.mipmaps.length;Pt++)Gt(at.__webglFramebuffer[Pt],N,S,n.COLOR_ATTACHMENT0,Ut,Pt);else Gt(at.__webglFramebuffer,N,S,n.COLOR_ATTACHMENT0,Ut,0);g(S)&&d(Ut),e.unbindTexture()}N.depthBuffer&&Wt(N)}function me(N){let S=N.textures;for(let at=0,yt=S.length;at<yt;at++){let _t=S[at];if(g(_t)){let mt=x(N),Bt=i.get(_t).__webglTexture;e.bindTexture(mt,Bt),d(mt),e.unbindTexture()}}}let Ne=[],K=[];function Le(N){if(N.samples>0){if(ae(N)===!1){let S=N.textures,at=N.width,yt=N.height,_t=n.COLOR_BUFFER_BIT,mt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(N),Ut=S.length>1;if(Ut)for(let Pt=0;Pt<S.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Pt=0;Pt<S.length;Pt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(_t|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(_t|=n.STENCIL_BUFFER_BIT)),Ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Pt]);let ge=i.get(S[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ge,0)}n.blitFramebuffer(0,0,at,yt,0,0,at,yt,_t,n.NEAREST),l===!0&&(Ne.length=0,K.length=0,Ne.push(n.COLOR_ATTACHMENT0+Pt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ne.push(mt),K.push(mt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ut)for(let Pt=0;Pt<S.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Pt]);let ge=i.get(S[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,ge,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let S=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function xe(N){return Math.min(s.maxSamples,N.samples)}function ae(N){let S=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Kt(N){let S=a.render.frame;h.get(N)!==S&&(h.set(N,S),N.update())}function He(N,S){let at=N.colorSpace,yt=N.format,_t=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||at!==jr&&at!==xs&&(Ie.getTransfer(at)===Xe?(yt!==vi||_t!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),S}function Xt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=w,this.resetTextureUnits=j,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=et,this.setTextureCube=rt,this.rebindTextures=Lt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=ae}function Cx(n,t){function e(i,s=xs){let r,a=Ie.getTransfer(s);if(i===Ki)return n.UNSIGNED_BYTE;if(i===Ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Iu)return n.BYTE;if(i===Pu)return n.SHORT;if(i===So)return n.UNSIGNED_SHORT;if(i===Ih)return n.INT;if(i===Qs)return n.UNSIGNED_INT;if(i===Zi)return n.FLOAT;if(i===No)return n.HALF_FLOAT;if(i===Du)return n.ALPHA;if(i===Uu)return n.RGB;if(i===vi)return n.RGBA;if(i===Nu)return n.LUMINANCE;if(i===Fu)return n.LUMINANCE_ALPHA;if(i===Pr)return n.DEPTH_COMPONENT;if(i===zr)return n.DEPTH_STENCIL;if(i===Ou)return n.RED;if(i===Dh)return n.RED_INTEGER;if(i===zu)return n.RG;if(i===Uh)return n.RG_INTEGER;if(i===Nh)return n.RGBA_INTEGER;if(i===Pa||i===La||i===Da||i===Ua)if(a===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yc||i===_c||i===vc||i===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===wc||i===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bc||i===wc)return a===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tc||i===Ec||i===Ac||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ic)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Na||i===kc||i===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Na)return a===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ku||i===Vc||i===Hc||i===Gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var rh=class extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ys=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rx={type:"move"},Mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ys,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ys,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ys,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),d=this._getHandJoint(c,y);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ys;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new ei,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new li({vertexShader:Ix,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new Ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends bs{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,y=new oh,g=e.getContextAttributes(),d=null,x=null,v=[],_=[],F=new te,I=null,U=new Qn;U.viewport=new rn;let H=new Qn;H.viewport=new rn;let b=[U,H],M=new rh,L=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xt){let Et=v[xt];return Et===void 0&&(Et=new Mo,v[xt]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(xt){let Et=v[xt];return Et===void 0&&(Et=new Mo,v[xt]=Et),Et.getGripSpace()},this.getHand=function(xt){let Et=v[xt];return Et===void 0&&(Et=new Mo,v[xt]=Et),Et.getHandSpace()};function w(xt){let Et=_.indexOf(xt.inputSource);if(Et===-1)return;let Gt=v[Et];Gt!==void 0&&(Gt.update(xt.inputSource,xt.frame,c||a),Gt.dispatchEvent({type:xt.type,data:xt.inputSource}))}function A(){s.removeEventListener("select",w),s.removeEventListener("selectstart",w),s.removeEventListener("selectend",w),s.removeEventListener("squeeze",w),s.removeEventListener("squeezestart",w),s.removeEventListener("squeezeend",w),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",B);for(let xt=0;xt<v.length;xt++){let Et=_[xt];Et!==null&&(_[xt]=null,v[xt].disconnect(Et))}L=null,j=null,y.reset(),t.setRenderTarget(d),p=null,u=null,f=null,s=null,x=null,ce.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xt){r=xt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xt){o=xt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(xt){c=xt},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(xt){if(s=xt,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",w),s.addEventListener("selectstart",w),s.addEventListener("selectend",w),s.addEventListener("squeeze",w),s.addEventListener("squeezestart",w),s.addEventListener("squeezeend",w),s.addEventListener("end",A),s.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){let Et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Qi(p.framebufferWidth,p.framebufferHeight,{format:vi,type:Ki,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Et=null,Gt=null,Dt=null;g.depth&&(Dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=g.stencil?zr:Pr,Gt=g.stencil?Or:Qs);let ee={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(ee),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Qi(u.textureWidth,u.textureHeight,{format:vi,type:Ki,depthTexture:new qa(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function B(xt){for(let Et=0;Et<xt.removed.length;Et++){let Gt=xt.removed[Et],Dt=_.indexOf(Gt);Dt>=0&&(_[Dt]=null,v[Dt].disconnect(Gt))}for(let Et=0;Et<xt.added.length;Et++){let Gt=xt.added[Et],Dt=_.indexOf(Gt);if(Dt===-1){for(let Wt=0;Wt<v.length;Wt++)if(Wt>=_.length){_.push(Gt),Dt=Wt;break}else if(_[Wt]===null){_[Wt]=Gt,Dt=Wt;break}if(Dt===-1)break}let ee=v[Dt];ee&&ee.connect(Gt)}}let G=new Y,et=new Y;function rt(xt,Et,Gt){G.setFromMatrixPosition(Et.matrixWorld),et.setFromMatrixPosition(Gt.matrixWorld);let Dt=G.distanceTo(et),ee=Et.projectionMatrix.elements,Wt=Gt.projectionMatrix.elements,Lt=ee[14]/(ee[10]-1),ue=ee[14]/(ee[10]+1),me=(ee[9]+1)/ee[5],Ne=(ee[9]-1)/ee[5],K=(ee[8]-1)/ee[0],Le=(Wt[8]+1)/Wt[0],xe=Lt*K,ae=Lt*Le,Kt=Dt/(-K+Le),He=Kt*-K;if(Et.matrixWorld.decompose(xt.position,xt.quaternion,xt.scale),xt.translateX(He),xt.translateZ(Kt),xt.matrixWorld.compose(xt.position,xt.quaternion,xt.scale),xt.matrixWorldInverse.copy(xt.matrixWorld).invert(),ee[10]===-1)xt.projectionMatrix.copy(Et.projectionMatrix),xt.projectionMatrixInverse.copy(Et.projectionMatrixInverse);else{let Xt=Lt+Kt,N=ue+Kt,S=xe-He,at=ae+(Dt-He),yt=me*ue/N*Xt,_t=Ne*ue/N*Xt;xt.projectionMatrix.makePerspective(S,at,yt,_t,Xt,N),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert()}}function wt(xt,Et){Et===null?xt.matrixWorld.copy(xt.matrix):xt.matrixWorld.multiplyMatrices(Et.matrixWorld,xt.matrix),xt.matrixWorldInverse.copy(xt.matrixWorld).invert()}this.updateCamera=function(xt){if(s===null)return;let Et=xt.near,Gt=xt.far;y.texture!==null&&(y.depthNear>0&&(Et=y.depthNear),y.depthFar>0&&(Gt=y.depthFar)),M.near=H.near=U.near=Et,M.far=H.far=U.far=Gt,(L!==M.near||j!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,j=M.far),U.layers.mask=xt.layers.mask|2,H.layers.mask=xt.layers.mask|4,M.layers.mask=U.layers.mask|H.layers.mask;let Dt=xt.parent,ee=M.cameras;wt(M,Dt);for(let Wt=0;Wt<ee.length;Wt++)wt(ee[Wt],Dt);ee.length===2?rt(M,U,H):M.projectionMatrix.copy(U.projectionMatrix),Tt(xt,M,Dt)};function Tt(xt,Et,Gt){Gt===null?xt.matrix.copy(Et.matrixWorld):(xt.matrix.copy(Gt.matrixWorld),xt.matrix.invert(),xt.matrix.multiply(Et.matrixWorld)),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.updateMatrixWorld(!0),xt.projectionMatrix.copy(Et.projectionMatrix),xt.projectionMatrixInverse.copy(Et.projectionMatrixInverse),xt.isPerspectiveCamera&&(xt.fov=Xc*2*Math.atan(1/xt.projectionMatrix.elements[5]),xt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(xt){l=xt,u!==null&&(u.fixedFoveation=xt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=xt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let kt=null;function le(xt,Et){if(h=Et.getViewerPose(c||a),m=Et,h!==null){let Gt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Dt=!1;Gt.length!==M.cameras.length&&(M.cameras.length=0,Dt=!0);for(let Wt=0;Wt<Gt.length;Wt++){let Lt=Gt[Wt],ue=null;if(p!==null)ue=p.getViewport(Lt);else{let Ne=f.getViewSubImage(u,Lt);ue=Ne.viewport,Wt===0&&(t.setRenderTargetTextures(x,Ne.colorTexture,u.ignoreDepthValues?void 0:Ne.depthStencilTexture),t.setRenderTarget(x))}let me=b[Wt];me===void 0&&(me=new Qn,me.layers.enable(Wt),me.viewport=new rn,b[Wt]=me),me.matrix.fromArray(Lt.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Lt.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(ue.x,ue.y,ue.width,ue.height),Wt===0&&(M.matrix.copy(me.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Dt===!0&&M.cameras.push(me)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")){let Wt=f.getDepthInformation(Gt[0]);Wt&&Wt.isValid&&Wt.texture&&y.init(t,Wt,s.renderState)}}for(let Gt=0;Gt<v.length;Gt++){let Dt=_[Gt],ee=v[Gt];Dt!==null&&ee!==void 0&&ee.update(Dt,Et,c||a)}kt&&kt(xt,Et),Et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Et}),m=null}let ce=new Xu;ce.setAnimationLoop(le),this.setAnimationLoop=function(xt){kt=xt},this.dispose=function(){}}},qs=new Ii,Lx=new qe;function Dx(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Wu(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,_)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),y(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,x,v):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Hn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Hn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=t.get(d),v=x.envMap,_=x.envMapRotation;v&&(g.envMap.value=v,qs.copy(_),qs.x*=-1,qs.y*=-1,qs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),g.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(qs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,x,v){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=v*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,x){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Hn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function y(g,d){let x=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ux(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let _=v.program;i.uniformBlockBinding(x,_)}function c(x,v){let _=s[x.id];_===void 0&&(m(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",g));let F=v.program;i.updateUBOMapping(x,F);let I=t.render.frame;r[x.id]!==I&&(u(x),r[x.id]=I)}function h(x){let v=f();x.__bindingPointIndex=v;let _=n.createBuffer(),F=x.__size,I=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,F,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function f(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let v=s[x.id],_=x.uniforms,F=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let I=0,U=_.length;I<U;I++){let H=Array.isArray(_[I])?_[I]:[_[I]];for(let b=0,M=H.length;b<M;b++){let L=H[b];if(p(L,I,b,F)===!0){let j=L.__offset,w=Array.isArray(L.value)?L.value:[L.value],A=0;for(let B=0;B<w.length;B++){let G=w[B],et=y(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,j+A,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,A),A+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,j,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,v,_,F){let I=x.value,U=v+"_"+_;if(F[U]===void 0)return typeof I=="number"||typeof I=="boolean"?F[U]=I:F[U]=I.clone(),!0;{let H=F[U];if(typeof I=="number"||typeof I=="boolean"){if(H!==I)return F[U]=I,!0}else if(H.equals(I)===!1)return H.copy(I),!0}return!1}function m(x){let v=x.uniforms,_=0,F=16;for(let U=0,H=v.length;U<H;U++){let b=Array.isArray(v[U])?v[U]:[v[U]];for(let M=0,L=b.length;M<L;M++){let j=b[M],w=Array.isArray(j.value)?j.value:[j.value];for(let A=0,B=w.length;A<B;A++){let G=w[A],et=y(G),rt=_%F,wt=rt%et.boundary,Tt=rt+wt;_+=wt,Tt!==0&&F-Tt<et.storage&&(_+=F-Tt),j.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=_,_+=et.storage}}}let I=_%F;return I>0&&(_+=F-I),x.__size=_,x.__cache={},this}function y(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function g(x){let v=x.target;v.removeEventListener("dispose",g);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Co=class{constructor(t={}){let{canvas:e=zp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),y=new Int32Array(4),g=null,d=null,x=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this.toneMapping=vs,this.toneMappingExposure=1;let _=this,F=!1,I=0,U=0,H=null,b=-1,M=null,L=new rn,j=new rn,w=null,A=new Ae(0),B=0,G=e.width,et=e.height,rt=1,wt=null,Tt=null,kt=new rn(0,0,G,et),le=new rn(0,0,G,et),ce=!1,xt=new Ao,Et=!1,Gt=!1,Dt=new qe,ee=new qe,Wt=new Y,Lt=new rn,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Ne(){return H===null?rt:1}let K=i;function Le(T,J){return e.getContext(T,J)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",W,!1),e.addEventListener("webglcontextrestored",Q,!1),e.addEventListener("webglcontextcreationerror",ct,!1),K===null){let J="webgl2";if(K=Le(J,T),K===null)throw Le(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let xe,ae,Kt,He,Xt,N,S,at,yt,_t,mt,Bt,Ut,Pt,ge,V,O,ft,gt,st,St,Mt,Yt,z;function C(){xe=new J1(K),xe.init(),Mt=new Cx(K,xe),ae=new W1(K,xe,t,Mt),Kt=new Tx(K,xe),ae.reverseDepthBuffer&&u&&Kt.buffers.depth.setReversed(!0),He=new Q1(K),Xt=new ux,N=new Ax(K,xe,Kt,Xt,ae,Mt,He),S=new q1(_),at=new Z1(_),yt=new om(K),Yt=new H1(K,yt),_t=new $1(K,yt,He,Yt),mt=new eg(K,_t,yt,He),gt=new tg(K,ae,N),V=new X1(Xt),Bt=new fx(_,S,at,xe,ae,Yt,V),Ut=new Dx(_,Xt),Pt=new px,ge=new vx(xe),ft=new V1(_,S,at,Kt,mt,p,l),O=new wx(_,mt,ae),z=new Ux(K,He,ae,Kt),st=new G1(K,xe,He),St=new K1(K,xe,He),He.programs=Bt.programs,_.capabilities=ae,_.extensions=xe,_.properties=Xt,_.renderLists=Pt,_.shadowMap=O,_.state=Kt,_.info=He}C();let P=new ah(_,K);this.xr=P,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let T=xe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=xe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(T){T!==void 0&&(rt=T,this.setSize(G,et,!1))},this.getSize=function(T){return T.set(G,et)},this.setSize=function(T,J,nt=!0){if(P.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,et=J,e.width=Math.floor(T*rt),e.height=Math.floor(J*rt),nt===!0&&(e.style.width=T+"px",e.style.height=J+"px"),this.setViewport(0,0,T,J)},this.getDrawingBufferSize=function(T){return T.set(G*rt,et*rt).floor()},this.setDrawingBufferSize=function(T,J,nt){G=T,et=J,rt=nt,e.width=Math.floor(T*nt),e.height=Math.floor(J*nt),this.setViewport(0,0,T,J)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(kt)},this.setViewport=function(T,J,nt,tt){T.isVector4?kt.set(T.x,T.y,T.z,T.w):kt.set(T,J,nt,tt),Kt.viewport(L.copy(kt).multiplyScalar(rt).round())},this.getScissor=function(T){return T.copy(le)},this.setScissor=function(T,J,nt,tt){T.isVector4?le.set(T.x,T.y,T.z,T.w):le.set(T,J,nt,tt),Kt.scissor(j.copy(le).multiplyScalar(rt).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(T){Kt.setScissorTest(ce=T)},this.setOpaqueSort=function(T){wt=T},this.setTransparentSort=function(T){Tt=T},this.getClearColor=function(T){return T.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(T=!0,J=!0,nt=!0){let tt=0;if(T){let $=!1;if(H!==null){let bt=H.texture.format;$=bt===Nh||bt===Uh||bt===Dh}if($){let bt=H.texture.type,Nt=bt===Ki||bt===Qs||bt===So||bt===Or||bt===Ph||bt===Lh,Vt=ft.getClearColor(),Ht=ft.getClearAlpha(),oe=Vt.r,he=Vt.g,jt=Vt.b;Nt?(m[0]=oe,m[1]=he,m[2]=jt,m[3]=Ht,K.clearBufferuiv(K.COLOR,0,m)):(y[0]=oe,y[1]=he,y[2]=jt,y[3]=Ht,K.clearBufferiv(K.COLOR,0,y))}else tt|=K.COLOR_BUFFER_BIT}J&&(tt|=K.DEPTH_BUFFER_BIT),nt&&(tt|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",W,!1),e.removeEventListener("webglcontextrestored",Q,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Pt.dispose(),ge.dispose(),Xt.dispose(),S.dispose(),at.dispose(),mt.dispose(),Yt.dispose(),z.dispose(),Bt.dispose(),P.dispose(),P.removeEventListener("sessionstart",k),P.removeEventListener("sessionend",Z),dt.stop()};function W(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Q(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let T=He.autoReset,J=O.enabled,nt=O.autoUpdate,tt=O.needsUpdate,$=O.type;C(),He.autoReset=T,O.enabled=J,O.autoUpdate=nt,O.needsUpdate=tt,O.type=$}function ct(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function lt(T){let J=T.target;J.removeEventListener("dispose",lt),qt(J)}function qt(T){E(T),Xt.remove(T)}function E(T){let J=Xt.get(T).programs;J!==void 0&&(J.forEach(function(nt){Bt.releaseProgram(nt)}),T.isShaderMaterial&&Bt.releaseShaderCache(T))}this.renderBufferDirect=function(T,J,nt,tt,$,bt){J===null&&(J=ue);let Nt=$.isMesh&&$.matrixWorld.determinant()<0,Vt=De(T,J,nt,tt,$);Kt.setMaterial(tt,Nt);let Ht=nt.index,oe=1;if(tt.wireframe===!0){if(Ht=_t.getWireframeAttribute(nt),Ht===void 0)return;oe=2}let he=nt.drawRange,jt=nt.attributes.position,Ue=he.start*oe,je=(he.start+he.count)*oe;bt!==null&&(Ue=Math.max(Ue,bt.start*oe),je=Math.min(je,(bt.start+bt.count)*oe)),Ht!==null?(Ue=Math.max(Ue,0),je=Math.min(je,Ht.count)):jt!=null&&(Ue=Math.max(Ue,0),je=Math.min(je,jt.count));let Ze=je-Ue;if(Ze<0||Ze===1/0)return;Yt.setup($,tt,Vt,nt,Ht);let Bn,Fe=st;if(Ht!==null&&(Bn=yt.get(Ht),Fe=St,Fe.setIndex(Bn)),$.isMesh)tt.wireframe===!0?(Kt.setLineWidth(tt.wireframeLinewidth*Ne()),Fe.setMode(K.LINES)):Fe.setMode(K.TRIANGLES);else if($.isLine){let Jt=tt.linewidth;Jt===void 0&&(Jt=1),Kt.setLineWidth(Jt*Ne()),$.isLineSegments?Fe.setMode(K.LINES):$.isLineLoop?Fe.setMode(K.LINE_LOOP):Fe.setMode(K.LINE_STRIP)}else $.isPoints?Fe.setMode(K.POINTS):$.isSprite&&Fe.setMode(K.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Fe.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))Fe.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Jt=$._multiDrawStarts,Vi=$._multiDrawCounts,Oe=$._multiDrawCount,gi=Ht?yt.get(Ht).bytesPerElement:1,pr=Xt.get(tt).currentProgram.getUniforms();for(let Jn=0;Jn<Oe;Jn++)pr.setValue(K,"_gl_DrawID",Jn),Fe.render(Jt[Jn]/gi,Vi[Jn])}else if($.isInstancedMesh)Fe.renderInstances(Ue,Ze,$.count);else if(nt.isInstancedBufferGeometry){let Jt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Vi=Math.min(nt.instanceCount,Jt);Fe.renderInstances(Ue,Ze,Vi)}else Fe.render(Ue,Ze)};function D(T,J,nt){T.transparent===!0&&T.side===ti&&T.forceSinglePass===!1?(T.side=Hn,T.needsUpdate=!0,ne(T,J,nt),T.side=Ms,T.needsUpdate=!0,ne(T,J,nt),T.side=ti):ne(T,J,nt)}this.compile=function(T,J,nt=null){nt===null&&(nt=T),d=ge.get(nt),d.init(J),v.push(d),nt.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),T!==nt&&T.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),d.setupLights();let tt=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let bt=$.material;if(bt)if(Array.isArray(bt))for(let Nt=0;Nt<bt.length;Nt++){let Vt=bt[Nt];D(Vt,nt,$),tt.add(Vt)}else D(bt,nt,$),tt.add(bt)}),v.pop(),d=null,tt},this.compileAsync=function(T,J,nt=null){let tt=this.compile(T,J,nt);return new Promise($=>{function bt(){if(tt.forEach(function(Nt){Xt.get(Nt).currentProgram.isReady()&&tt.delete(Nt)}),tt.size===0){$(T);return}setTimeout(bt,10)}xe.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let X=null;function R(T){X&&X(T)}function k(){dt.stop()}function Z(){dt.start()}let dt=new Xu;dt.setAnimationLoop(R),typeof self<"u"&&dt.setContext(self),this.setAnimationLoop=function(T){X=T,P.setAnimationLoop(T),T===null?dt.stop():dt.start()},P.addEventListener("sessionstart",k),P.addEventListener("sessionend",Z),this.render=function(T,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),P.enabled===!0&&P.isPresenting===!0&&(P.cameraAutoUpdate===!0&&P.updateCamera(J),J=P.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,J,H),d=ge.get(T,v.length),d.init(J),v.push(d),ee.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),xt.setFromProjectionMatrix(ee),Gt=this.localClippingEnabled,Et=V.init(this.clippingPlanes,Gt),g=Pt.get(T,x.length),g.init(),x.push(g),P.enabled===!0&&P.isPresenting===!0){let bt=_.xr.getDepthSensingMesh();bt!==null&&ht(bt,J,-1/0,_.sortObjects)}ht(T,J,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(wt,Tt),me=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,me&&ft.addToRenderList(g,T),this.info.render.frame++,Et===!0&&V.beginShadows();let nt=d.state.shadowsArray;O.render(nt,T,J),Et===!0&&V.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=g.opaque,$=g.transmissive;if(d.setupLights(),J.isArrayCamera){let bt=J.cameras;if($.length>0)for(let Nt=0,Vt=bt.length;Nt<Vt;Nt++){let Ht=bt[Nt];pt(tt,$,T,Ht)}me&&ft.render(T);for(let Nt=0,Vt=bt.length;Nt<Vt;Nt++){let Ht=bt[Nt];ot(g,T,Ht,Ht.viewport)}}else $.length>0&&pt(tt,$,T,J),me&&ft.render(T),ot(g,T,J);H!==null&&(N.updateMultisampleRenderTarget(H),N.updateRenderTargetMipmap(H)),T.isScene===!0&&T.onAfterRender(_,T,J),Yt.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(d=v[v.length-1],Et===!0&&V.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function ht(T,J,nt,tt){if(T.visible===!1)return;if(T.layers.test(J.layers)){if(T.isGroup)nt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(J);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||xt.intersectsSprite(T)){tt&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ee);let Nt=mt.update(T),Vt=T.material;Vt.visible&&g.push(T,Nt,Vt,nt,Lt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||xt.intersectsObject(T))){let Nt=mt.update(T),Vt=T.material;if(tt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Lt.copy(Nt.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(ee)),Array.isArray(Vt)){let Ht=Nt.groups;for(let oe=0,he=Ht.length;oe<he;oe++){let jt=Ht[oe],Ue=Vt[jt.materialIndex];Ue&&Ue.visible&&g.push(T,Nt,Ue,nt,Lt.z,jt)}}else Vt.visible&&g.push(T,Nt,Vt,nt,Lt.z,null)}}let bt=T.children;for(let Nt=0,Vt=bt.length;Nt<Vt;Nt++)ht(bt[Nt],J,nt,tt)}function ot(T,J,nt,tt){let $=T.opaque,bt=T.transmissive,Nt=T.transparent;d.setupLightsView(nt),Et===!0&&V.setGlobalState(_.clippingPlanes,nt),tt&&Kt.viewport(L.copy(tt)),$.length>0&&At($,J,nt),bt.length>0&&At(bt,J,nt),Nt.length>0&&At(Nt,J,nt),Kt.buffers.depth.setTest(!0),Kt.buffers.depth.setMask(!0),Kt.buffers.color.setMask(!0),Kt.setPolygonOffset(!1)}function pt(T,J,nt,tt){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[tt.id]===void 0&&(d.state.transmissionRenderTarget[tt.id]=new Qi(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?No:Ki,minFilter:Ks,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));let bt=d.state.transmissionRenderTarget[tt.id],Nt=tt.viewport||L;bt.setSize(Nt.z,Nt.w);let Vt=_.getRenderTarget();_.setRenderTarget(bt),_.getClearColor(A),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),me&&ft.render(nt);let Ht=_.toneMapping;_.toneMapping=vs;let oe=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),d.setupLightsView(tt),Et===!0&&V.setGlobalState(_.clippingPlanes,tt),At(T,nt,tt),N.updateMultisampleRenderTarget(bt),N.updateRenderTargetMipmap(bt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let jt=0,Ue=J.length;jt<Ue;jt++){let je=J[jt],Ze=je.object,Bn=je.geometry,Fe=je.material,Jt=je.group;if(Fe.side===ti&&Ze.layers.test(tt.layers)){let Vi=Fe.side;Fe.side=Hn,Fe.needsUpdate=!0,It(Ze,nt,tt,Bn,Fe,Jt),Fe.side=Vi,Fe.needsUpdate=!0,he=!0}}he===!0&&(N.updateMultisampleRenderTarget(bt),N.updateRenderTargetMipmap(bt))}_.setRenderTarget(Vt),_.setClearColor(A,B),oe!==void 0&&(tt.viewport=oe),_.toneMapping=Ht}function At(T,J,nt){let tt=J.isScene===!0?J.overrideMaterial:null;for(let $=0,bt=T.length;$<bt;$++){let Nt=T[$],Vt=Nt.object,Ht=Nt.geometry,oe=tt===null?Nt.material:tt,he=Nt.group;Vt.layers.test(nt.layers)&&It(Vt,J,nt,Ht,oe,he)}}function It(T,J,nt,tt,$,bt){T.onBeforeRender(_,J,nt,tt,$,bt),T.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(_,J,nt,tt,T,bt),$.transparent===!0&&$.side===ti&&$.forceSinglePass===!1?($.side=Hn,$.needsUpdate=!0,_.renderBufferDirect(nt,J,tt,$,T,bt),$.side=Ms,$.needsUpdate=!0,_.renderBufferDirect(nt,J,tt,$,T,bt),$.side=ti):_.renderBufferDirect(nt,J,tt,$,T,bt),T.onAfterRender(_,J,nt,tt,$,bt)}function ne(T,J,nt){J.isScene!==!0&&(J=ue);let tt=Xt.get(T),$=d.state.lights,bt=d.state.shadowsArray,Nt=$.state.version,Vt=Bt.getParameters(T,$.state,bt,J,nt),Ht=Bt.getProgramCacheKey(Vt),oe=tt.programs;tt.environment=T.isMeshStandardMaterial?J.environment:null,tt.fog=J.fog,tt.envMap=(T.isMeshStandardMaterial?at:S).get(T.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&T.envMap===null?J.environmentRotation:T.envMapRotation,oe===void 0&&(T.addEventListener("dispose",lt),oe=new Map,tt.programs=oe);let he=oe.get(Ht);if(he!==void 0){if(tt.currentProgram===he&&tt.lightsStateVersion===Nt)return Se(T,Vt),he}else Vt.uniforms=Bt.getUniforms(T),T.onBeforeCompile(Vt,_),he=Bt.acquireProgram(Vt,Ht),oe.set(Ht,he),tt.uniforms=Vt.uniforms;let jt=tt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(jt.clippingPlanes=V.uniform),Se(T,Vt),tt.needsLights=we(T),tt.lightsStateVersion=Nt,tt.needsLights&&(jt.ambientLightColor.value=$.state.ambient,jt.lightProbe.value=$.state.probe,jt.directionalLights.value=$.state.directional,jt.directionalLightShadows.value=$.state.directionalShadow,jt.spotLights.value=$.state.spot,jt.spotLightShadows.value=$.state.spotShadow,jt.rectAreaLights.value=$.state.rectArea,jt.ltc_1.value=$.state.rectAreaLTC1,jt.ltc_2.value=$.state.rectAreaLTC2,jt.pointLights.value=$.state.point,jt.pointLightShadows.value=$.state.pointShadow,jt.hemisphereLights.value=$.state.hemi,jt.directionalShadowMap.value=$.state.directionalShadowMap,jt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,jt.spotShadowMap.value=$.state.spotShadowMap,jt.spotLightMatrix.value=$.state.spotLightMatrix,jt.spotLightMap.value=$.state.spotLightMap,jt.pointShadowMap.value=$.state.pointShadowMap,jt.pointShadowMatrix.value=$.state.pointShadowMatrix),tt.currentProgram=he,tt.uniformsList=null,he}function Ct(T){if(T.uniformsList===null){let J=T.currentProgram.getUniforms();T.uniformsList=Dr.seqWithValue(J.seq,T.uniforms)}return T.uniformsList}function Se(T,J){let nt=Xt.get(T);nt.outputColorSpace=J.outputColorSpace,nt.batching=J.batching,nt.batchingColor=J.batchingColor,nt.instancing=J.instancing,nt.instancingColor=J.instancingColor,nt.instancingMorph=J.instancingMorph,nt.skinning=J.skinning,nt.morphTargets=J.morphTargets,nt.morphNormals=J.morphNormals,nt.morphColors=J.morphColors,nt.morphTargetsCount=J.morphTargetsCount,nt.numClippingPlanes=J.numClippingPlanes,nt.numIntersection=J.numClipIntersection,nt.vertexAlphas=J.vertexAlphas,nt.vertexTangents=J.vertexTangents,nt.toneMapping=J.toneMapping}function De(T,J,nt,tt,$){J.isScene!==!0&&(J=ue),N.resetTextureUnits();let bt=J.fog,Nt=tt.isMeshStandardMaterial?J.environment:null,Vt=H===null?_.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:jr,Ht=(tt.isMeshStandardMaterial?at:S).get(tt.envMap||Nt),oe=tt.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,he=!!nt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),jt=!!nt.morphAttributes.position,Ue=!!nt.morphAttributes.normal,je=!!nt.morphAttributes.color,Ze=vs;tt.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ze=_.toneMapping);let Bn=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Fe=Bn!==void 0?Bn.length:0,Jt=Xt.get(tt),Vi=d.state.lights;if(Et===!0&&(Gt===!0||T!==M)){let ri=T===M&&tt.id===b;V.setState(tt,T,ri)}let Oe=!1;tt.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Vi.state.version||Jt.outputColorSpace!==Vt||$.isBatchedMesh&&Jt.batching===!1||!$.isBatchedMesh&&Jt.batching===!0||$.isBatchedMesh&&Jt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Jt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Jt.instancing===!1||!$.isInstancedMesh&&Jt.instancing===!0||$.isSkinnedMesh&&Jt.skinning===!1||!$.isSkinnedMesh&&Jt.skinning===!0||$.isInstancedMesh&&Jt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Jt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Jt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Jt.instancingMorph===!1&&$.morphTexture!==null||Jt.envMap!==Ht||tt.fog===!0&&Jt.fog!==bt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==V.numPlanes||Jt.numIntersection!==V.numIntersection)||Jt.vertexAlphas!==oe||Jt.vertexTangents!==he||Jt.morphTargets!==jt||Jt.morphNormals!==Ue||Jt.morphColors!==je||Jt.toneMapping!==Ze||Jt.morphTargetsCount!==Fe)&&(Oe=!0):(Oe=!0,Jt.__version=tt.version);let gi=Jt.currentProgram;Oe===!0&&(gi=ne(tt,J,$));let pr=!1,Jn=!1,fo=!1,Je=gi.getUniforms(),Ai=Jt.uniforms;if(Kt.useProgram(gi.program)&&(pr=!0,Jn=!0,fo=!0),tt.id!==b&&(b=tt.id,Jn=!0),pr||M!==T){Kt.buffers.depth.getReversed()?(Dt.copy(T.projectionMatrix),Bp(Dt),Vp(Dt),Je.setValue(K,"projectionMatrix",Dt)):Je.setValue(K,"projectionMatrix",T.projectionMatrix),Je.setValue(K,"viewMatrix",T.matrixWorldInverse);let cs=Je.map.cameraPosition;cs!==void 0&&cs.setValue(K,Wt.setFromMatrixPosition(T.matrixWorld)),ae.logarithmicDepthBuffer&&Je.setValue(K,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Je.setValue(K,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Jn=!0,fo=!0)}if($.isSkinnedMesh){Je.setOptional(K,$,"bindMatrix"),Je.setOptional(K,$,"bindMatrixInverse");let ri=$.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),Je.setValue(K,"boneTexture",ri.boneTexture,N))}$.isBatchedMesh&&(Je.setOptional(K,$,"batchingTexture"),Je.setValue(K,"batchingTexture",$._matricesTexture,N),Je.setOptional(K,$,"batchingIdTexture"),Je.setValue(K,"batchingIdTexture",$._indirectTexture,N),Je.setOptional(K,$,"batchingColorTexture"),$._colorsTexture!==null&&Je.setValue(K,"batchingColorTexture",$._colorsTexture,N));let uo=nt.morphAttributes;if((uo.position!==void 0||uo.normal!==void 0||uo.color!==void 0)&&gt.update($,nt,gi),(Jn||Jt.receiveShadow!==$.receiveShadow)&&(Jt.receiveShadow=$.receiveShadow,Je.setValue(K,"receiveShadow",$.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Ai.envMap.value=Ht,Ai.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&J.environment!==null&&(Ai.envMapIntensity.value=J.environmentIntensity),Jn&&(Je.setValue(K,"toneMappingExposure",_.toneMappingExposure),Jt.needsLights&&si(Ai,fo),bt&&tt.fog===!0&&Ut.refreshFogUniforms(Ai,bt),Ut.refreshMaterialUniforms(Ai,tt,rt,et,d.state.transmissionRenderTarget[T.id]),Dr.upload(K,Ct(Jt),Ai,N)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Dr.upload(K,Ct(Jt),Ai,N),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Je.setValue(K,"center",$.center),Je.setValue(K,"modelViewMatrix",$.modelViewMatrix),Je.setValue(K,"normalMatrix",$.normalMatrix),Je.setValue(K,"modelMatrix",$.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let ri=tt.uniformsGroups;for(let cs=0,hs=ri.length;cs<hs;cs++){let _f=ri[cs];z.update(_f,gi),z.bind(_f,gi)}}return gi}function si(T,J){T.ambientLightColor.needsUpdate=J,T.lightProbe.needsUpdate=J,T.directionalLights.needsUpdate=J,T.directionalLightShadows.needsUpdate=J,T.pointLights.needsUpdate=J,T.pointLightShadows.needsUpdate=J,T.spotLights.needsUpdate=J,T.spotLightShadows.needsUpdate=J,T.rectAreaLights.needsUpdate=J,T.hemisphereLights.needsUpdate=J}function we(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,J,nt){Xt.get(T.texture).__webglTexture=J,Xt.get(T.depthTexture).__webglTexture=nt;let tt=Xt.get(T);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=nt===void 0,tt.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,J){let nt=Xt.get(T);nt.__webglFramebuffer=J,nt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(T,J=0,nt=0){H=T,I=J,U=nt;let tt=!0,$=null,bt=!1,Nt=!1;if(T){let Ht=Xt.get(T);if(Ht.__useDefaultFramebuffer!==void 0)Kt.bindFramebuffer(K.FRAMEBUFFER,null),tt=!1;else if(Ht.__webglFramebuffer===void 0)N.setupRenderTarget(T);else if(Ht.__hasExternalTextures)N.rebindTextures(T,Xt.get(T.texture).__webglTexture,Xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if(Ht.__boundDepthTexture!==jt){if(jt!==null&&Xt.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(T)}}let oe=T.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Nt=!0);let he=Xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(he[J])?$=he[J][nt]:$=he[J],bt=!0):T.samples>0&&N.useMultisampledRTT(T)===!1?$=Xt.get(T).__webglMultisampledFramebuffer:Array.isArray(he)?$=he[nt]:$=he,L.copy(T.viewport),j.copy(T.scissor),w=T.scissorTest}else L.copy(kt).multiplyScalar(rt).floor(),j.copy(le).multiplyScalar(rt).floor(),w=ce;if(Kt.bindFramebuffer(K.FRAMEBUFFER,$)&&tt&&Kt.drawBuffers(T,$),Kt.viewport(L),Kt.scissor(j),Kt.setScissorTest(w),bt){let Ht=Xt.get(T.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ht.__webglTexture,nt)}else if(Nt){let Ht=Xt.get(T.texture),oe=J||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ht.__webglTexture,nt||0,oe)}b=-1},this.readRenderTargetPixels=function(T,J,nt,tt,$,bt,Nt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Vt=Vt[Nt]),Vt){Kt.bindFramebuffer(K.FRAMEBUFFER,Vt);try{let Ht=T.texture,oe=Ht.format,he=Ht.type;if(!ae.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=T.width-tt&&nt>=0&&nt<=T.height-$&&K.readPixels(J,nt,tt,$,Mt.convert(oe),Mt.convert(he),bt)}finally{let Ht=H!==null?Xt.get(H).__webglFramebuffer:null;Kt.bindFramebuffer(K.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,J,nt,tt,$,bt,Nt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Vt=Vt[Nt]),Vt){let Ht=T.texture,oe=Ht.format,he=Ht.type;if(!ae.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=T.width-tt&&nt>=0&&nt<=T.height-$){Kt.bindFramebuffer(K.FRAMEBUFFER,Vt);let jt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,jt),K.bufferData(K.PIXEL_PACK_BUFFER,bt.byteLength,K.STREAM_READ),K.readPixels(J,nt,tt,$,Mt.convert(oe),Mt.convert(he),0);let Ue=H!==null?Xt.get(H).__webglFramebuffer:null;Kt.bindFramebuffer(K.FRAMEBUFFER,Ue);let je=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await kp(K,je,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,jt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,bt),K.deleteBuffer(jt),K.deleteSync(je),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,J=null,nt=0){T.isTexture!==!0&&(_o("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,T=arguments[1]);let tt=Math.pow(2,-nt),$=Math.floor(T.image.width*tt),bt=Math.floor(T.image.height*tt),Nt=J!==null?J.x:0,Vt=J!==null?J.y:0;N.setTexture2D(T,0),K.copyTexSubImage2D(K.TEXTURE_2D,nt,0,0,Nt,Vt,$,bt),Kt.unbindTexture()},this.copyTextureToTexture=function(T,J,nt=null,tt=null,$=0){T.isTexture!==!0&&(_o("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,T=arguments[1],J=arguments[2],$=arguments[3]||0,nt=null);let bt,Nt,Vt,Ht,oe,he,jt,Ue,je,Ze=T.isCompressedTexture?T.mipmaps[$]:T.image;nt!==null?(bt=nt.max.x-nt.min.x,Nt=nt.max.y-nt.min.y,Vt=nt.isBox3?nt.max.z-nt.min.z:1,Ht=nt.min.x,oe=nt.min.y,he=nt.isBox3?nt.min.z:0):(bt=Ze.width,Nt=Ze.height,Vt=Ze.depth||1,Ht=0,oe=0,he=0),tt!==null?(jt=tt.x,Ue=tt.y,je=tt.z):(jt=0,Ue=0,je=0);let Bn=Mt.convert(J.format),Fe=Mt.convert(J.type),Jt;J.isData3DTexture?(N.setTexture3D(J,0),Jt=K.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(N.setTexture2DArray(J,0),Jt=K.TEXTURE_2D_ARRAY):(N.setTexture2D(J,0),Jt=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,J.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,J.unpackAlignment);let Vi=K.getParameter(K.UNPACK_ROW_LENGTH),Oe=K.getParameter(K.UNPACK_IMAGE_HEIGHT),gi=K.getParameter(K.UNPACK_SKIP_PIXELS),pr=K.getParameter(K.UNPACK_SKIP_ROWS),Jn=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,Ze.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ze.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Ht),K.pixelStorei(K.UNPACK_SKIP_ROWS,oe),K.pixelStorei(K.UNPACK_SKIP_IMAGES,he);let fo=T.isDataArrayTexture||T.isData3DTexture,Je=J.isDataArrayTexture||J.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Ai=Xt.get(T),uo=Xt.get(J),ri=Xt.get(Ai.__renderTarget),cs=Xt.get(uo.__renderTarget);Kt.bindFramebuffer(K.READ_FRAMEBUFFER,ri.__webglFramebuffer),Kt.bindFramebuffer(K.DRAW_FRAMEBUFFER,cs.__webglFramebuffer);for(let hs=0;hs<Vt;hs++)fo&&K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Xt.get(T).__webglTexture,$,he+hs),T.isDepthTexture?(Je&&K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Xt.get(J).__webglTexture,$,je+hs),K.blitFramebuffer(Ht,oe,bt,Nt,jt,Ue,bt,Nt,K.DEPTH_BUFFER_BIT,K.NEAREST)):Je?K.copyTexSubImage3D(Jt,$,jt,Ue,je+hs,Ht,oe,bt,Nt):K.copyTexSubImage2D(Jt,$,jt,Ue,je+hs,Ht,oe,bt,Nt);Kt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Kt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Je?T.isDataTexture||T.isData3DTexture?K.texSubImage3D(Jt,$,jt,Ue,je,bt,Nt,Vt,Bn,Fe,Ze.data):J.isCompressedArrayTexture?K.compressedTexSubImage3D(Jt,$,jt,Ue,je,bt,Nt,Vt,Bn,Ze.data):K.texSubImage3D(Jt,$,jt,Ue,je,bt,Nt,Vt,Bn,Fe,Ze):T.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,$,jt,Ue,bt,Nt,Bn,Fe,Ze.data):T.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,$,jt,Ue,Ze.width,Ze.height,Bn,Ze.data):K.texSubImage2D(K.TEXTURE_2D,$,jt,Ue,bt,Nt,Bn,Fe,Ze);K.pixelStorei(K.UNPACK_ROW_LENGTH,Vi),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Oe),K.pixelStorei(K.UNPACK_SKIP_PIXELS,gi),K.pixelStorei(K.UNPACK_SKIP_ROWS,pr),K.pixelStorei(K.UNPACK_SKIP_IMAGES,Jn),$===0&&J.generateMipmaps&&K.generateMipmap(Jt),Kt.unbindTexture()},this.copyTextureToTexture3D=function(T,J,nt=null,tt=null,$=0){return T.isTexture!==!0&&(_o("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,tt=arguments[1]||null,T=arguments[2],J=arguments[3],$=arguments[4]||0),_o('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,J,nt,tt,$)},this.initRenderTarget=function(T){Xt.get(T).__webglFramebuffer===void 0&&N.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?N.setTextureCube(T,0):T.isData3DTexture?N.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?N.setTexture2DArray(T,0):N.setTexture2D(T,0),Kt.unbindTexture()},this.resetState=function(){I=0,U=0,H=null,Kt.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var Ro=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Vr=class extends Ss{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vu=new qe,lh=new To,Aa=new kr,Ca=new Y,Io=class extends Pn{constructor(t=new fn,e=new Vr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;vu.copy(s).invert(),lh.copy(t.ray).applyMatrix4(vu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=u,y=p;m<y;m++){let g=c.getX(m);Ca.fromBufferAttribute(f,g),Mu(Ca,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=u,y=p;m<y;m++)Ca.fromBufferAttribute(f,m),Mu(Ca,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mu(n,t,e,i,s,r,a){let o=lh.distanceSqToPoint(n);if(o<e){let l=new Y;lh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Hr=class extends ei{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new te:new Y);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new Y,s=[],r=[],a=[],o=new Y,l=new qe;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new Y)}r[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(In(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(In(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ya=class extends ci{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new te){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ch=class extends Ya{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ra=new Y,ec=new Oh,nc=new Oh,ic=new Oh,ts=class extends ci{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new Y){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ra.subVectors(s[0],s[1]).add(s[0]),c=Ra);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),ec.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,y,g),nc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,y,g),ic.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),nc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ic.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(ec.calc(l),nc.calc(l),ic.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Nx(n,t){let e=1-n;return e*e*t}function Fx(n,t){return 2*(1-n)*n*t}function Ox(n,t){return n*n*t}function bo(n,t,e,i){return Nx(n,t)+Fx(n,e)+Ox(n,i)}function zx(n,t){let e=1-n;return e*e*e*t}function kx(n,t){let e=1-n;return 3*e*e*n*t}function Bx(n,t){return 3*(1-n)*n*n*t}function Vx(n,t){return n*n*n*t}function wo(n,t,e,i,s){return zx(n,t)+kx(n,e)+Bx(n,i)+Vx(n,s)}var hh=class extends ci{constructor(t=new te,e=new te,i=new te,s=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new te){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wo(t,s.x,r.x,a.x,o.x),wo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fh=class extends ci{constructor(t=new Y,e=new Y,i=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Y){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wo(t,s.x,r.x,a.x,o.x),wo(t,s.y,r.y,a.y,o.y),wo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uh=class extends ci{constructor(t=new te,e=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new te){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new te){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends ci{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dh=class extends ci{constructor(t=new te,e=new te,i=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new te){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(bo(t,s.x,r.x,a.x),bo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends ci{constructor(t=new Y,e=new Y,i=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Y){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(bo(t,s.x,r.x,a.x),bo(t,s.y,r.y,a.y),bo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ph=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new te){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(bu(o,l.x,c.x,h.x,f.x),bu(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new te().fromArray(s))}return this}},mh=Object.freeze({__proto__:null,ArcCurve:ch,CatmullRomCurve3:ts,CubicBezierCurve:hh,CubicBezierCurve3:fh,EllipseCurve:Ya,LineCurve:uh,LineCurve3:Gr,QuadraticBezierCurve:dh,QuadraticBezierCurve3:Wr,SplineCurve:ph}),ja=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new mh[s.type]().fromJSON(s))}return this}};var Za=class n extends fn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new Y,h=new te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=i+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},As=class n extends fn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],m=0,y=[],g=i/2,d=0;x(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(p,2));function x(){let _=new Y,F=new Y,I=0,U=(e-t)/i;for(let H=0;H<=r;H++){let b=[],M=H/r,L=M*(e-t)+t;for(let j=0;j<=s;j++){let w=j/s,A=w*l+o,B=Math.sin(A),G=Math.cos(A);F.x=L*B,F.y=-M*i+g,F.z=L*G,f.push(F.x,F.y,F.z),_.set(B,U,G).normalize(),u.push(_.x,_.y,_.z),p.push(w,1-M),b.push(m++)}y.push(b)}for(let H=0;H<s;H++)for(let b=0;b<r;b++){let M=y[b][H],L=y[b+1][H],j=y[b+1][H+1],w=y[b][H+1];(t>0||b!==0)&&(h.push(M,L,w),I+=3),(e>0||b!==r-1)&&(h.push(L,j,w),I+=3)}c.addGroup(d,I,0),d+=I}function v(_){let F=m,I=new te,U=new Y,H=0,b=_===!0?t:e,M=_===!0?1:-1;for(let j=1;j<=s;j++)f.push(0,g*M,0),u.push(0,M,0),p.push(.5,.5),m++;let L=m;for(let j=0;j<=s;j++){let A=j/s*l+o,B=Math.cos(A),G=Math.sin(A);U.x=b*G,U.y=g*M,U.z=b*B,f.push(U.x,U.y,U.z),u.push(0,M,0),I.x=B*.5+.5,I.y=G*.5*M+.5,p.push(I.x,I.y),m++}for(let j=0;j<s;j++){let w=F+j,A=L+j;_===!0?h.push(A,A+1,w):h.push(A+1,A,w),H+=3}c.addGroup(d,H,_===!0?1:2),d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xr=class n extends As{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gh=class n extends fn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let v=new Y,_=new Y,F=new Y;for(let I=0;I<e.length;I+=3)p(e[I+0],v),p(e[I+1],_),p(e[I+2],F),l(v,_,F,x)}function l(x,v,_,F){let I=F+1,U=[];for(let H=0;H<=I;H++){U[H]=[];let b=x.clone().lerp(_,H/I),M=v.clone().lerp(_,H/I),L=I-H;for(let j=0;j<=L;j++)j===0&&H===I?U[H][j]=b:U[H][j]=b.clone().lerp(M,j/L)}for(let H=0;H<I;H++)for(let b=0;b<2*(I-H)-1;b++){let M=Math.floor(b/2);b%2===0?(u(U[H][M+1]),u(U[H+1][M]),u(U[H][M])):(u(U[H][M+1]),u(U[H+1][M+1]),u(U[H+1][M]))}}function c(x){let v=new Y;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(x),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let x=new Y;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let _=g(x)/2/Math.PI+.5,F=d(x)/Math.PI+.5;a.push(_,1-F)}m(),f()}function f(){for(let x=0;x<a.length;x+=6){let v=a[x+0],_=a[x+2],F=a[x+4],I=Math.max(v,_,F),U=Math.min(v,_,F);I>.9&&U<.1&&(v<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),F<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function p(x,v){let _=x*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){let x=new Y,v=new Y,_=new Y,F=new Y,I=new te,U=new te,H=new te;for(let b=0,M=0;b<r.length;b+=9,M+=6){x.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),I.set(a[M+0],a[M+1]),U.set(a[M+2],a[M+3]),H.set(a[M+4],a[M+5]),F.copy(x).add(v).add(_).divideScalar(3);let L=g(F);y(I,M+0,x,L),y(U,M+2,v,L),y(H,M+4,_,L)}}function y(x,v,_,F){F<0&&x.x===1&&(a[v]=x.x-1),_.x===0&&_.z===0&&(a[v]=F/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Ja=class n extends gh{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},$a=class n extends fn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,p=new Y,m=new te;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let d=r+g/i*a;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let y=0;y<s;y++){let g=y*(i+1);for(let d=0;d<i;d++){let x=d+g,v=x,_=x+i+1,F=x+i+2,I=x+1;o.push(v,_,I),o.push(_,F,I)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var qr=class n extends fn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new Y,u=new Y,p=[],m=[],y=[],g=[];for(let d=0;d<=i;d++){let x=[],v=d/i,_=0;d===0&&a===0?_=.5/e:d===i&&l===Math.PI&&(_=-.5/e);for(let F=0;F<=e;F++){let I=F/e;f.x=-t*Math.cos(s+I*r)*Math.sin(a+v*o),f.y=t*Math.cos(a+v*o),f.z=t*Math.sin(s+I*r)*Math.sin(a+v*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),g.push(I+_,1-v),x.push(c++)}h.push(x)}for(let d=0;d<i;d++)for(let x=0;x<e;x++){let v=h[d][x+1],_=h[d][x],F=h[d+1][x],I=h[d+1][x+1];(d!==0||a>0)&&p.push(v,_,I),(d!==i-1||l<Math.PI)&&p.push(_,F,I)}this.setIndex(p),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var er=class n extends fn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new Y,f=new Y,u=new Y;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){let y=m/s*r,g=p/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let y=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,d=(s+1)*(p-1)+m,x=(s+1)*p+m;a.push(y,g,x),a.push(g,d,x)}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Po=class n extends fn{constructor(t=new Wr(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Y,l=new Y,c=new te,h=new Y,f=[],u=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(p,2));function y(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),x(),d()}function g(v){h=t.getPointAt(v/e,h);let _=a.normals[v],F=a.binormals[v];for(let I=0;I<=s;I++){let U=I/s*Math.PI*2,H=Math.sin(U),b=-Math.cos(U);l.x=b*_.x+H*F.x,l.y=b*_.y+H*F.y,l.z=b*_.z+H*F.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function d(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let F=(s+1)*(v-1)+(_-1),I=(s+1)*v+(_-1),U=(s+1)*v+_,H=(s+1)*(v-1)+_;m.push(F,I,H),m.push(I,U,H)}}function x(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)c.x=v/e,c.y=_/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new mh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Wn=class extends Ss{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bu,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ia(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Hx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Yr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xh=class extends Yr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sf,endingEnd:Sf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tf:r=t,o=2*e-i;break;case Ef:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Tf:a=t,l=2*i-e;break;case Ef:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),y=m*m,g=y*m,d=-u*g+2*u*y-u*m,x=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,v=(-1-p)*g+(1.5+p)*y+.5*m,_=p*g-p*y;for(let F=0;F!==o;++F)r[F]=d*a[h+F]+x*a[c+F]+v*a[l+F]+_*a[f+F];return r}},yh=class extends Yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},_h=class extends Yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ia(e,this.TimeBufferType),this.values=Ia(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ia(t.times,Array),values:Ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case Wc:e=this.InterpolantFactoryMethodLinear;break;case El:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return El}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Hx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===El,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,p=f+i;for(let m=0;m!==i;++m){let y=e[f+m];if(y!==e[u+m]||y!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=Wc;var nr=class extends bi{constructor(t,e,i){super(t,e,i)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Fa;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var vh=class extends bi{};vh.prototype.ValueTypeName="color";var Mh=class extends bi{};Mh.prototype.ValueTypeName="number";var bh=class extends Yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ws.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ka=class extends bi{InterpolantFactoryMethodLinear(t){return new bh(this.times,this.values,this.getValueSize(),t)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends bi{constructor(t,e,i){super(t,e,i)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Fa;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends bi{};wh.prototype.ValueTypeName="vector";var Sh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},Gx=new Sh,Th=class{constructor(t){this.manager=t!==void 0?t:Gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Th.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qa=class extends Pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Lo=class extends Qa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sc=new qe,wu=new Y,Su=new Y,Eh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ao,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Su),e.updateMatrixWorld(),sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ah=class extends Eh{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends Qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new Ah}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zh="\\[\\]\\.:\\/",Wx=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",Xx="[^"+zh.replace("\\.","")+"]",qx=/((?:WC+[\/:])*)/.source.replace("WC",kh),Yx=/(WCOD+)?/.source.replace("WCOD",Xx),jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),Jx=new RegExp("^"+qx+Yx+jx+Zx+"$"),$x=["material","materials","bones","map"],Ch=class{constructor(t,e,i){let s=i||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wx,"")}static parseTrackName(t){let e=Jx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$x.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Ch;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uy=new Float32Array(1);var Tu=new qe,Uo=class{constructor(t,e,i=0,s=1/0){this.ray=new To(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(t,e=!0,i=[]){return Rh(t,this,i,e),i.sort(Eu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Rh(t[s],this,i,e);return i.sort(Eu),i}};function Eu(n,t){return n.distance-t.distance}function Rh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Rh(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Oo=new Y;function hi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Oo.copy(t),Oo[i]=0,Oo.normalize();let c=.5*a/(a+o),h=1-Oo.angleTo(n)/l;return Math.sign(Oo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var il=class extends ai{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new Y,l=new Y,c=new Y(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,m=new Y,y=.5/s;for(let g=0,d=0;g<h.length;g+=3,d+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:m.set(1,0,0),u[d+0]=hi(m,l,"z","y",r,i),u[d+1]=1-hi(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[d+0]=1-hi(m,l,"z","y",r,i),u[d+1]=1-hi(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[d+0]=1-hi(m,l,"x","z",r,t),u[d+1]=hi(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),u[d+0]=1-hi(m,l,"x","z",r,t),u[d+1]=1-hi(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),u[d+0]=1-hi(m,l,"x","y",r,t),u[d+1]=1-hi(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[d+0]=hi(m,l,"x","y",r,t),u[d+1]=1-hi(m,l,"y","x",r,e);break}}};function $u(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new fn,c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Ju(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let y=0;y<a[h].length;++y)p.push(a[h][y][u]);let m=Ju(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Ju(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Gn(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<e;m++){let y=h.getComponent(u,m);o.setComponent(u+f,m,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Ku={sites:{wc:["Grand Magic Castle","ENTER THE CASTLE",-147,105,45],wk:["Witch\u2019s Kitchen","BREW A POTION",-185,106,6],wd:["Dragon Rider","RIDE A DRAGON",-103,104,36],wm:["Hungry Monster","FEED ME!",-225,106,18],wr:["Broomstick Madness","LET\u2019S FLY!",-224,139,30],wb:["Magic Battle","JOIN MAGIC BATTLE",-184,139,90],wf:["Mushroom Madness","ENTER THE MAGIC FOREST",-143,139,30],wh:["Haunted Mansion","BECOME A GHOST",-226,174,60],we:["Creature Hatchery","HATCH MY MAGICAL PET",-98,139,7],wp:["Mystery Portal","ENTER THE UNKNOWN",-190,174,26],ws:["Forbidden Spellbook","CAST A MYSTERY SPELL",-264,139,25],w0:["Broomstick Boutique","FLYING TOOLS",-151,174,0],w1:["Witch & Wizard Fashion","TRY ON",-120,174,0],w2:["Magic Wand Shop","CHOOSE WAND",-90,174,0],w3:["Mystical Accessories","ACCESSORIES & PETS",-263,174,0]},pets:["Baby Fire Dragon","Baby Ice Dragon","Rainbow Dragon","Phoenix","Unicorn","Flying Cat","Three-Eyed Monster","Mini Ghost","Crystal Fox","Magical Owl","Tiny Witch","Flying Mushroom","Golden Griffin","Celestial Rabbit","Shadow Wolf","Star Spirit"],goods:[["Golden Broomstick","Crystal Broomstick","Rainbow Broomstick","Flaming Broomstick","Ice Broomstick","Flying Vacuum Cleaner","Flying Sofa","Flying Carpet","Flying Bathtub","Giant Flying Banana"],["Witch Hat","Wizard Robe","Magical Cape","Galaxy Dress","Dark Wizard Costume","Golden Sorcerer Outfit","Crystal Crown","Moonlight Fashion","Fantasy Boots"],["Crystal Wand","Fire Wand","Rainbow Wand","Golden Wand","Giant Lollipop Wand","Moon Wand","Dragon Wand","Star Wand"],["Magical Wings","Floating Crown","Crystal Halo","Galaxy Aura","Mini Ghost","Flying Cat","Magical Butterflies","Floating Stars","Mansion Jewel","Witching Hour Halo"]]};var se=n=>document.getElementById(n),pe=se("world"),$t=se("view"),Ee=new Ro,be=new Es(-18.7,18.7,12.1,-12.1,.1,130),Qo=new Co({preserveDrawingBuffer:!1,alpha:!0,antialias:!0});Qo.setPixelRatio(1);pe.prepend(Qo.domElement);be.position.set(4,23,65);be.lookAt(0,9.8,0);Ee.add(new Lo(16774884,11904409,2.1));var cl=new Do(16773079,2.05);cl.position.set(-12,24,14);Ee.add(cl);var pn={},Wo={},vt=3155509,_e=12880476,ut=16773074,En=2647639;function Rt(n,t,e,i){let s=new ys;return n.add(s),s.position.set(t,e,i),s}function it(n,t,e,i,s,r,a,o,l=.04){let c=[s,r,a,l].join(),h=Wo[c]??=l?new il(s,r,a,1,l):new ai(s,r,a),f=pn[o]??=new Wn({color:o,roughness:.58}),u=new Ge(h,f);return n.add(u),u.position.set(t,e,i),u}function ta(n,t,e){it(n,t,.32,e,.65,.64,.65,14120529,.1);for(let i=-2;i<=2;i++)it(n,t+i*.14,1.15-Math.abs(i)*.1,e,.23,1.22,.29,i%2?4356945:7577429,.1).rotation.z=-i*.34}var $e=[],t2=[4624781,15962950,12934755,6522046,13539515,15054148,5535587],e2=[3744546,2104868,8275244,5518379];function n2(n,t){let e=Ns[t].special,i=3-Math.floor(t/7),s=t%7,r=-11.7+s*3.86,a=i*4.32,o=Rt(Ee,r,a,1.48),l=Rt(o,0,0,0),c=Ns[t].look??t,h=e?6496412:t2[c%7],f=16775149,u=e?4661333:e2[c%4],p=Ns[$e.length],m=[],y=[];for(let v of[-1,1]){let _=Rt(l,v*.17,.6,0);m.push(_),it(_,0,-.23,0,.3,.48,.36,e?14101828:3360605),it(_,0,-.49,.04,.32,.2,.46,e?14101828:vt);let F=Rt(l,v*.41,1.12,0);y.push(F),it(F,0,-.18,0,.22,.46,.32,h,.09),it(F,0,-.46,.04,.23,.24,.27,f,.1)}if(it(l,0,.88,0,.69,.68,.46,h,.1),it(l,0,1.04,.245,.15,.18,.05,e?16766036:ut),it(l,0,1.57,0,.91,.78,.77,f,.18),it(l,0,1.93,-.03,1,.35,.87,u,.16),!e&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&$e.length%2===0:c%4===2)&&it(l,0,2.18,-.14,.45,.39,.45,u,.18),!e&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&$e.length%2===1:c%4===3))for(let v of[-1,1])it(l,v*.43,1.53,0,.2,.84,.66,u,.1);it(l,-.27,1.81,.34,.44,.2,.18,u,.09).rotation.z=.24,((p?p.hair?p.hair!=="short":p.gender==="F":c%3===1)||e)&&it(l,0,1.51,-.33,1,.88,.32,u,.15);let g=Rt(l,0,0,0);if(g.name="expression",e)for(let v of[-1,1])it(l,v*.51,1.81,-.13,.33,.72,.41,16764197,.16).rotation.z=v*.34;if(e&&(it(l,0,.61,0,.9,.23,.65,7808153),it(l,.5,1.93,-.23,.35,.7,.36,u),it(l,0,1.8,.42,.14,.14,.05,16759861).rotation.z=.785),n==="Ikawa, Hanako"&&i2(l),n==="Lee, Jina"){l.userData.rabbit=!0;for(let v of[-1,1]){let _=Rt(l,v*.23,1.98,-.06);_.rotation.z=-v*(v<0?.29:.16);let F=v<0?1.39:1.56;it(_,0,F/2,0,.44,F,.27,16775407,.13),it(_,0,F/2+.04,.135,.24,F-.29,.052,16748709,.025),it(_,0,F-.02,0,.32,.21,.235,16775407,.095)}}let d=document.createElement("button");d.className=p.manager?"tag manager":"tag",d.title=n,d.textContent=n,pe.append(d);let x={root:o,body:l,legs:m,arms:y,tag:d,name:n,x:r,y:a,i:t,hero:e};x.styleIndex=c,cd(x,""),$e.push(x),d.onclick=()=>ml(x)}function cd(n,t){if(n.mood===t)return;n.mood=t;let e=n.body.getObjectByName("expression");if(e.clear(),n.name==="Ikawa, Hanako"&&(e.position.z=.031,!t)){for(let r of[-1,1]){let a=(o,l,c,h,f,u)=>{let p=new Ge(Wo.moonSphere,pn[u]??=new Wn({color:u}));p.position.set(o,l,c),p.scale.set(h,f,.021),e.add(p)};a(r*.172,1.59,.399,.079,.113,vt),a(r*.172,1.57,.407,.059,.082,1472393),a(r*.172-.016,1.626,.427,.025,.031,ut),a(r*.172,1.695,.392,.086,.016,vt)}for(let r of[-1,1])it(e,r*.033,1.44,.387,.078,.021,.023,9845598).rotation.z=r*.3;delete n.tag.dataset.mood;return}let i=(r,a,o,l,c=vt,h=0,f=.402)=>{let u=it(e,r,a,f,o,l,.022,c,.009);u.rotation.z=h};for(let r of[-1,1]){let a=.176*r;if(t==="laugh"||t==="cry"){for(let o of[-1,1])i(a+o*.039,1.57,.104,.039,vt,-o*.73);t==="cry"?(i(a,1.445,.067,.161,4430554,0,.41),i(a-.012,1.47,.019,.098,10152703,0,.425)):i(r*.273,1.467,.105,.039,16095885)}else if(t==="sleep")for(let o of[-1,1])i(a+o*.041,1.549,.094,.034,vt,o*.29);else{let o=t==="wow";i(a,1.567,o?.111:.074,o?.134:.104),(o||t==="smirk")&&i(a-.012,1.59,.026,.028,ut,0,.422),t==="smirk"&&i(a,1.66,.179,.046,vt,r*.41,.427),o&&i(a,1.68,.12,.027,vt,r*.14)}!n.hero&&n.styleIndex%5===1&&i(a,1.58,.25,.026,vt,0,.43)}if(t==="laugh")i(0,1.418,.277,.093),i(0,1.368,.195,.058),i(0,1.447,.23,.031,ut,0,.423),i(0,1.37,.134,.037,15692412,0,.423);else if(t==="cry")i(0,1.407,.14,.104),i(0,1.365,.2,.052),i(0,1.37,.12,.043,15235193,0,.425);else if(t==="smirk")i(.012,1.4,.205,.041,vt,.12),i(.136,1.438,.12,.04,vt,.54);else if(t==="sleep"){i(0,1.403,.084,.062);for(let r=0;r<2;r++){let a=.31+r*.092,o=1.4+r*.127;for(let l of[-1,1])i(a,o+l*.036,.086,.021,5399460,0,.45);i(a,o,.097,.023,5399460,.78,.45)}}else t==="wow"?(i(0,1.405,.134,.14),i(0,1.405,.072,.078,9977424,0,.423)):i(0,1.4,.15,.038);let s={laugh:"\u{1F604}",cry:"\u{1F62D}",smirk:"\u{1F60F}",sleep:"\u{1F634}",wow:"\u{1F632}"}[t];s?n.tag.dataset.mood=s:delete n.tag.dataset.mood}function i2(n){let o=(f,u,p,m,y,g,d,x)=>{let v=new Ge(Wo.moonSphere??=new qr(1,24,16),pn[x]??=new Wn({color:x}));return v.position.set(u,p,m),v.scale.set(y,g,d),f.add(v),v};for(let f of n.children.slice(4))f.name!=="expression"&&(f.visible=!1);for(let f of[-1,1]){let u=n.children[f<0?0:2],p=n.children[f<0?1:3];u.children[0].visible=!1,u.children[1].visible=!1,o(u,0,-.17,0,.104,.25,.104,16771033);let m=Rt(u,0,0,0);m.name="moonBoot",o(u,0,-.356,0,.115,.219,.118,12851784).name="moonShaft",o(u,0,-.174,0,.12,.03,.12,ut).name="moonTrim",o(m,0,-.518,.046,.119,.086,.18,12851784),p.children.forEach(y=>y.visible=!1),o(p,0,-.16,0,.084,.23,.09,16771033),o(p,0,-.38,0,.09,.185,.089,16775925),o(p,0,-.288,0,.099,.035,.1,12851784).name="moonCuff",o(p,0,-.516,0,.085,.093,.089,ut),o(p,0,-.036,0,.136,.117,.155,16775925)}o(n,0,.946,0,.303,.38,.219,16775925),o(n,0,1.27,0,.12,.18,.12,16771033),o(n,0,.788,0,.314,.069,.235,16775925);let l=Rt(n,0,.76,0);l.name="moonSkirt";for(let f=0;f<16;f++){let u=Rt(l,0,0,0);u.rotation.y=f*Math.PI/8,o(u,0,-.15,.315,.11,.235,.067,f%2?3299504:2111881).rotation.x=-.58,o(u,0,-.31,.421,.096,.026,.056,3299504)}let c=Rt(n,0,0,0);c.name="moonBow";for(let f of[-1,1])o(c,f*.18,1.173,.147,.234,.065,.09,2111881).rotation.z=f*.46,o(c,f*.166,1.06,.224,.18,.126,.063,12851784).rotation.z=f*.31,o(c,f*.108,.939,.226,.058,.15,.037,12851784).rotation.z=f*.48,o(c,f*.232,.788,-.244,.248,.134,.093,12851784).rotation.z=f*.4;o(c,0,1.06,.286,.095,.095,.046,16763442),o(c,0,1.06,.328,.06,.06,.024,16463970);let h=Rt(n,0,0,0);h.name="moonPony",o(h,0,1.762,-.063,.535,.546,.479,16763442),o(n,0,1.636,.04,.461,.457,.407,16771033);for(let f of[-1,1]){o(h,f*.426,2.167,-.067,.205,.205,.21,16763442),o(h,f*.45,2.183,.087,.147,.147,.073,16775925),o(h,f*.45,2.183,.122,.12,.12,.065,12851784),o(h,f*.425,2.23,.183,.036,.036,.016,ut);let u=[[.46,2.15,-.18],[.59,1.89,-.29],[.65,1.26,-.32],[.831,.61,-.31],[.82,.32,-.21],[.684,.263,-.157],[.625,.368,-.143]];for(let p of[0,1]){let m=new ts(u.map(([y,g,d])=>new Y(y*f,g,d+p*.074)));h.add(new Ge(new Po(m,32,p?.022:.083,10,!1),pn[p?ut:16763442]))}o(h,f*.418,1.774,.16,.1,.32,.132,16763442).rotation.z=f*.17,o(n,f*.45,1.366,.173,.043,.084,.044,16763442),o(h,f*.222,1.996,.28,.26,.142,.136,16763442).rotation.z=-f*.56,o(h,f*.11,2.021,.316,.084,.175,.109,16763442).rotation.z=f*.54,o(h,f*.15,1.817,.391,.167,.025,.022,16763442).rotation.z=f*.32,o(n,f*.284,1.483,.354,.063,.03,.022,16621985)}o(h,0,1.784,.425,.046,.059,.025,12851784)}var ef=[["Reception",0,17],["Member Services",-14,0],["Coffee corner",-22,-16],["Meeting room",21,-15],["Lounge",-20,14],["Garden",21,14],["Event space",12,1],["Games",-3,-15],["Studio",24,0]],nf=[["bar",-23,-18],["table",-23,-11],["table",21,-14],["table",24,0],["sofa",-21,11],["sofa",-21,17],["low",-21,14],["bar",0,17],["sofa",21,13],["game",-4,-15],["low",11,2],...[-17,-10,-3].flatMap(n=>[-4,4].map(t=>["desk",n,t])),...[[-27,-18],[-17,-18],[5,-18],[14,-18],[27,-18],[-27,4],[-26,11],[-16,17],[16,16],[26,17],[25,10],[18,11],[27,-5],[8,18],[-7,18]].map(([n,t])=>["plant",n,t])],zt=(...n)=>it(Ee,...n),hd=[],lr=7830629,Be=8465213;be.far=300;be.position.set(0,136,180);be.lookAt(0,1,0);Object.assign(be,{left:-34,right:34,top:16,bottom:-18});be.updateProjectionMatrix();be.updateMatrixWorld();function ui(n,t,e){let i=new Y(n,t,e).project(be);return[(i.x+1)*50,(1-i.y)*50]}function Zn(n,t,e,i){let[s,r]=ui(t,e,i);n.style.left=s+"%",n.style.top=r+"%"}function Te(n,t,e,i){hd.push([n,t,e/2,i/2])}zt(0,-.5,4,68,1,56,_e);for(let n=0;n<48;n++)zt(0,0,n-23.5,60,.05,.995,[15058337,15322025,14860183][n%3],0);var hl=+new Intl.DateTimeFormat("en-GB",{hour:"2-digit",timeZone:"Asia/Bangkok"}).format(new Date),ol=hl>=19||hl<6;zt(0,2,-22,68,5,.5,5652531);for(let n=-32.5;n<34;n+=5){zt(n,2.45,-21.65,4.8,4.3,.15,ol?3422538:hl>16?15907988:12048860);for(let t=-3;t<4;t++){let e=.8+Math.abs(Math.sin(n*t+3))*1.7;zt(n+t*.67,.35+e/2,-21.52,.62,e,.1,ol?1646647:8625052),ol&&zt(n+t*.67,.96,-21.44,.23,.14,.03,16768645)}zt(n,2.4,-21.3,.09,4.35,.12,ut)}for(let[n,t,e,i,s]of[[-21,14,13,10,11959653],[21,14,14,11,10396808],[21,-14,14,11,12036759],[11,2,10,9,13547677],[-4,-15,11,9,10989210],[0,17,12,6,12021090]])zt(n,.04,t,e,.06,i,s);for(let[n,t,e,i]of[[14,-15,.3,11],[23,-8,10,.3],[19,0,.3,7],[-16,-17,.3,7],[21,5,4,.3]]){Te(n,t,e,i),zt(n,.4,t,e,.8,i,8675661),zt(n,.85,t,e+.15,.12,i+.15,ut);for(let s=-4;s<=4;s+=2)zt(n+(e>i?s:0),1.15,t+(e<i?s:0),.65,.58,.6,lr,.19)}for(let[n,t,e]of nf){if(n==="plant"){ta(Ee,t,e),Te(t,e,1.6,1);continue}if(n==="sofa"){Te(t,e,7,1.5),zt(t,.45,e,7,.85,1.5,lr,.18),zt(t,1,e-.65,7,1,.4,5398343,.18);for(let a of[-2.25,0,2.25])zt(t+a,.89,e,2.18,.2,1.1,11317913,.09);continue}let i={desk:4,bar:8,game:5,low:4,table:6}[n],s=n==="low"?.55:1.1,r=n==="desk"?1.5:2.4;if(Te(t,e,i,r),zt(t,s/2,e,i-.4,s,r-.4,9856843),zt(t,s,e,i,.19,r,n==="game"?4354916:ut,.1),n==="bar"){zt(t,.6,e+1.04,i-.6,.78,.09,Be);for(let a of[-2.5,2.5])zt(t+a,1.6,e,.85,1,.7,vt)}if(n==="desk")for(let a of[-1,1])zt(t+a,1.6,e-.3,1.1,.83,.15,vt),zt(t+a,1.6,e-.2,.94,.66,.05,7377561),zt(t+a,1.23,e+.35,.84,.06,.35,7624518);if(n==="game"&&zt(t,1.36,e,.08,.5,r,ut),n==="table")for(let a of[-2,0,2])for(let o of[-1,1])zt(t+a,.44,e+o*1.9,1,.85,1,lr,.13),Te(t+a,e+o*1.9,1,1)}for(let[n,t,e]of ef){let i=add(pe,"span",n,"zone");Zn(i,t,.15,e+2.2)}for(let[n,t,e]of nf){if(n==="bar"){for(let i of[-1.1,-.55,0,.55,1.1])zt(t+i,1.36,e+.42,.33,.36,.33,i===0?Be:14996933,.08);for(let i of[-2.5,2.5])zt(t+i,1.78,e+.38,.65,.1,.08,13545340),zt(t+i,1.47,e+.38,.42,.23,.07,11451066)}if(n==="table"||n==="low"){let i=n==="low"?.55:1.1;zt(t,i+.32,e,.58,.54,.58,12547666,.12);for(let s of[-1,0,1])zt(t+s*.27,i+.71,e,.34,.53,.35,6846289,.13)}if(n==="sofa")for(let i of[-3,3])zt(t+i,1.15,e,.49,.54,1.42,5594951,.13),zt(t+i*.76,1.29,e-.2,.8,.75,.39,i>0?Be:ut,.13).rotation.z=i*.08;if(n==="game"){for(let i of[-1,1])zt(t+i*1.7,1.24,e+.4,.58,.09,.47,i>0?Be:ut,.04);zt(t+.87,1.29,e-.41,.21,.21,.21,ut,.1)}}for(let n of[-27,-11,8,27])zt(n,3.22,-21,.13,2.9,.13,vt),zt(n,1.88,-21,.98,.58,.98,12422231,.14),zt(n,1.53,-21,.58,.19,.58,16768660);for(let n of[17,21,25])for(let t of[16,18])zt(n,.072,t,2.65,.01,1.15,14010285,0);function oo(n){n.updateWorldMatrix(!0,!0);let t=new Map,e=[];n.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrixWorld),t.has(i.material)||t.set(i.material,[]),t.get(i.material).push(s),e.push(i)}),e.forEach(i=>i.removeFromParent()),t.forEach((i,s)=>{n.add(new Ge($u(i),s)),i.forEach(r=>r.dispose())})}oo(Ee);function s2(){let n=document.createElement("canvas");n.width=2048,n.height=1536;let t=n.getContext("2d");t.fillStyle="#957153",t.fillRect(0,0,n.width,n.height);let e=99,i=()=>(e=e*16807%2147483647)/2147483647;t.translate(1024,768),t.rotate(Math.PI/4);function s(o,l,c){t.save(),t.translate(o,l),c&&t.rotate(Math.PI/2),t.fillStyle=["#cb9f76","#c89c73","#d1aa82","#cfa47c","#c19770","#d2a67d"][Math.floor(i()*6)],t.fillRect(0,0,95.4,23.4);for(let h=0;h<6;h++)t.fillStyle="rgba(98,61,31,.07)",t.fillRect(i()*35,i()*23,35+i()*26,.8);t.restore()}for(let o=-72;o<72;o++)for(let l=-20;l<=20;l++){let c=o*24+l*96,h=o*24-l*96;s(c,h,!1),s(c+120,h-72,!0)}let r=new Hr(n);r.colorSpace=Rn;let a=new Ge(new Ts(68,56),new Wn({map:r,roughness:.92}));a.rotation.x=-Math.PI/2,a.position.z=4,a.position.y=.03,Ee.add(a)}s2();function Xo(n,t,e,i,s,r,a,o){let l=new Ge(new ai(i,s,r),new Fn({color:a,transparent:!0,opacity:o,depthWrite:!1}));return l.position.set(n,t,e),Ee.add(l),l}for(let n of[14,19]){let t=n===14?-15:0,e=n===14?11:7;Xo(n,2,t,.11,2.52,e,13035496,.32),zt(n,3.24,t,.13,.13,e,vt);for(let i of[-.5,0,.5])zt(n,2,t+e*i,.12,2.52,.1,vt)}for(let n of[18,23,28])zt(n,1.9,-8,.11,2.25,.12,vt);zt(23,3,-8,10,.12,.1,vt);Xo(23,2,-8,10,2,.12,13166055,.24);for(let n of[-27.6,-18,-12.8,14.8,27.5])for(let t of[10,17])if(!(Math.abs(n)<16&&t===10)){zt(n,.61,t,1.25,1.2,1.25,9132352,.23),Te(n,t,1.45,1.45);for(let e=-3;e<=3;e++)zt(n+.25*e,1.9+.66*Math.cos(e*.6),t+.32*Math.sin(e),.48,1.8,.46,[4678980,6849624,3692088][(e+3)%3],.2).rotation.z=-e*.34}for(let n of[-11,9]){zt(n,1.45,-20,5.7,2.9,.7,5780774),Te(n,-20,5.7,.7);for(let t=0;t<3;t++){zt(n,t*.87+.24,-19.55,5.7,.13,.68,_e);for(let e=0;e<16;e++)e%6!==0&&zt(n-2.4+e*.32,.62+t*.87,-19.5,.27,.56+.16*Math.sin(e+t),.4,[ut,Be,lr,9661772][(e+t)%4])}}for(let n of[8,14])zt(n,.52,5,1.8,.96,1.7,Be,.19),zt(n,1,4.38,1.8,1.45,.46,Be,.19),Te(n,5,1.8,1.8);zt(0,1.35,14,7.7,2.65,.4,6702385);Te(0,14,7.7,.4);for(let n=-18;n<=18;n++)zt(n*.2,1.35,14.23,.11,2.64,.09,9857868);zt(0,.69,17,8.2,1.3,2.42,14997695,.11);var r2=add(pe,"span","ODD.","mark");Zn(r2,0,1.9,14.4);for(let n of[-1,1])zt(n*.38,1.33,17,.02,.05,2.32,12034188);for(let n=0;n<5;n++)zt(-25+n*.43,1.34,-18.5,.37,.25,.35,12416576,.12);zt(-23,1.35,11,1.16,.66,.81,13533501,.24);zt(-22.38,1.51,11,.69,.59,.59,15115105,.16);for(let n of[-1,1])zt(-22.38+n*.22,1.85,11,.17,.22,.2,14190916),zt(-22.38+n*.14,1.54,11.31,.12,.03,.02,vt);var o2=()=>{let n=new Date(Date.now()+252e5);return n.getUTCHours()*60+n.getUTCMinutes()},fd=[];for(let n=-27.5;n<30;n+=5){let t=Xo(n,.087,-15.5,4.6,.008,11,16768938,.19);t.geometry.applyMatrix4(new qe().makeShear(0,0,0,0,.29,0)),fd.push(t);for(let e of[-2,0,2])Xo(n+e,.094,-15.5,.075,.008,11,5652012,.16).geometry.applyMatrix4(new qe().makeShear(0,0,0,0,.29,0))}function ud(){let n=o2(),t=n<360||n>=1320?4:n<660?0:n<960?1:n<1110?2:3;cl.color.set([16770238,16774367,16759425,16762249,12176127][t]),cl.intensity=[1.87,1.95,2.1,1.33,1.03][t],pn[ol?3422538:hl>16?15907988:12048860].color.set([14735817,11655135,15904633,4341842,1647678][t]),fd.forEach(e=>e.material.opacity=[.22,.15,.29,.025,0][t])}ud();setInterval(ud,6e4);var Qr=Rt(Ee,-36,1.65,-21.05);for(let n=0;n<3;n++){let t=n*4.7;it(Qr,t,0,0,4.55,1,.4,ut,.12),it(Qr,t,-.28,.22,4.48,.14,.06,Be);for(let e=-2;e<=2;e++)it(Qr,t+e*.81,.15,.23,.64,.41,.08,2504e3)}var di=0,a2=Array.from({length:4},()=>Xo(-23,2,-18,.14,.18,.14,16777215,.55));function l2(n){di+=n,Qr.position.x=-39+di%42*3.8,Qr.visible=Qr.position.x<35,a2.forEach((t,e)=>{let i=(di*.55+e/4)%1;t.position.set(-23+.17*Math.sin(i*7),1.57+i*1.38,-17.6),t.material.opacity=.64*(1-i)})}var dd=[-25.5,-19.5,-13.5].map(n=>({x:n,z:24.5,kind:"sleep"}));zt(-19.5,.05,24.5,19,.07,7.7,10201491);for(let{x:n,z:t}of dd)zt(n,.48,t,3.4,.8,5,7820096,.16),zt(n,.98,t,3.28,.43,4.9,16642520,.18),zt(n,1.15,t-2.4,3.5,1.9,.35,6965561,.1),zt(n,1.27,t-1.5,2.55,.32,1.05,ut,.15),zt(n,1.24,t+.8,3.42,.25,3,6522493,.12),zt(n,1.39,t+1.8,3.43,.09,.25,ut),Te(n,t,3.4,5);zt(19,.05,24.5,19,.07,8.4,Be);for(let n=-3;n<=3;n++)for(let t=0;t<3;t++)zt(19+n*1.85,.1,22+t*2,1.8,.04,1.95,[11826536,9656160,14001011][(n+t+3)%3]);for(let n of[11,27]){zt(n,1.29,22,1.7,2.48,1.2,vt,.14),Te(n,22,1.7,1.2);for(let t of[.78,1.85])zt(n,t,22.63,1,.9,.14,12953461,.4),zt(n,t,22.73,.56,.54,.13,vt,.22)}for(let n of[-30,30])for(let t of[-16,-6,16,25])ta(Ee,n,t),Te(n,t,1.6,1.5);for(let n of[-5,5])zt(n,.56,25,7,1.08,1.85,_e),zt(n,1.14,25,7.2,.16,2,ut),Te(n,25,7.2,2);var pd=[["Nap room",-19.5,24.5],["Music lounge",19,24.5]];for(let[n,t,e]of pd)Zn(add(pe,"span",n,"zone"),t,.15,28.2);ef.push(...pd);var mn=null,qn=null,fl=n=>Math.round(n/68),jn=Rt(Ee,0,0,0),q=(...n)=>it(jn,...n),Ot=14918461,Pe=12142661,Ei=3573386,sf=9940601,c2=5023929,ao=[...pe.querySelectorAll(".zone,.mark")].map(n=>({node:n,x:parseFloat(n.style.left)*.68-34,y:1+(16-parseFloat(n.style.top)*.34)/.8,z:0})),ea=[],Bi=[],Ve=Math.PI*2;function ve(n,t,e,i=.3,s){let r=add(pe,s?"button":"span",n,s?"gate":"zone");s&&(r.onclick=s),ao.push({node:r,x:t,z:e,y:i,zone:fl(t)})}function gn(n,t,e,i,s){let r=e.clone().sub(t);it(n,...t.clone().lerp(e,.5).toArray(),i,r.length(),i,s,0).quaternion.setFromUnitVectors(new Y(0,1,0),r.normalize())}function cn(n,t,e=3){q(n,e*.45,t,.57,e,.57,8409142),q(n,e,t,2.55,2.2,2.48,5339221,.4),q(n-.28,e+1,t,1.87,1.7,1.8,7575127,.3),Te(n,t,1.8,1.8)}function h2(n,t,e,i){q(n,.075,t,e+.8,.18,i+.8,ut),q(n,.18,t,e,.13,i,c2),Te(n,t,e,i)}function ur(n,t,e,i,s=.55){ea.push({kind:n,g:t,x:e,z:i,h:s})}for(let n of[-1,1]){let t=n*68;q(t,-.5,3,68,1,56,n<0?11452039:sf),q(t,.03,0,68,.09,5.4,15521453),q(t,.03,3,5.6,.1,54,15521453);for(let e=-31;e<33;e+=3)q(t+e,.09,0,2.85,.04,4.25,16113594);for(let e of n>0?[-20,-13,-7]:[-20,-13,-7,7,14,22])cn(t+n*29,e,2.8+Math.cos(e));for(let e of n>0?[-16,-10]:[-16,-10,10,18,24])cn(t-n*29,e);for(let e of[-24,-10,10,24])q(t+e,1.6,-2.8,.16,3.2,.16,vt),q(t+e,3.35,-2.8,.67,.86,.67,16768907,.17),q(t+e,3.86,-2.8,.89,.17,.89,vt)}ve("\u2190 Fun Park",-30,1,4.8,()=>Tn(-1));ve("Zoo \u2192",30,1,4.8,()=>Tn(1));ve("Office \u2192",-38,1,4.8,()=>Tn(0));ve("\u2190 Office",38,1,4.8,()=>Tn(0));var re=(...n)=>new Y(...n),ns=Rt(Ee,-84,12,-5);for(let n of[-1,1])gn(jn,re(-84+n*6,0,-7),re(-84,12,-6),.56,Ei),gn(ns,re(0,0,-.6),re(n*5,-9,-.6),.24,Ot),it(ns,n*5.85,-8.85,0,2.4,1.67,2.8,Be).rotation.z=n*.56,it(ns,n*6.7,-7.25,0,.18,2.2,.19,_e),it(ns,n*6.7+.67,-6.5,0,1.38,.83,.11,Pe);it(ns,0,-9.64,0,11,1.42,3,8864563);it(ns,0,-9.24,1.51,11,.22,.12,Ot);for(let n=-2;n<=2;n++)it(ns,n*2,-9.77,1.55,.64,.64,.12,vt,.22),ur("ship",Rt(ns,n*2,-8.91,.7),-84+n*2,1.5,.1);Bi.push(n=>ns.rotation.z=.89*Math.sin(n*.89));Te(-84,-6,23,7);ve("Pirate Ship",-84,2);for(let n of[-95,-90,-85,-80,-75,-70])cn(n,-17,2.2);var ul=n=>re(-52+11*Math.cos(n),1.55+(1-Math.sin(n))*(2.1+1.4*Math.cos(n*3)),-8+6*Math.sin(n));for(let n=0;n<100;n++){let t=ul(n*Ve/100),e=ul((n+1)*Ve/100);gn(jn,t,e,.45,Pe),n%5===0&&(gn(jn,re(t.x,0,t.z),t,.32,Ei),Te(t.x,t.z,.65,.65))}Te(-52,-8,22,11);q(-52,.04,-8,22,.08,11,8231527);for(let n=0;n<4;n++){let t=Rt(Ee,0,0,0);it(t,0,.65,0,1.82,.96,1.88,n%2?Ot:Pe),it(t,0,1.12,-.63,1.82,.67,.34,ut),Bi.push(e=>{let i=1.6+e*.48-n*.265,s=ul(i);t.position.copy(s),t.lookAt(ul(i+.03))}),(n%2===0||n===3)&&ur("coaster",t,-51+n*2,1.5,1.27)}ve("Roller coaster",-51,2);for(let n of[-58,-52,-46])cn(n,-9,2),cn(n+1.5,-6,1.6);for(let n=0;n<12;n++){let t=-28+n*5;for(let e of[-68,68]){q(t+e,.42,-21,4.97,.84,1,6916181);for(let i=-1;i<2;i++)q(t+e+i,.97,-21,.42,.42,.45,[ut,Pe,Ot][(n+i+3)%3])}}q(-83,.01,16,23,.16,19,14267273);h2(-83,16,18,13);for(let n of[-88,-83,-78])q(n,.27,16,.11,.04,12,15918778);for(let n=0;n<3;n++){let t=Rt(Ee,0,0,0);for(let e of[-1,1])it(t,e*.91,0,0,.53,.05,.12,13102830);Bi.push(e=>t.position.set(-89+n*6,.32,16+4.8*Math.sin(e*.54+n))),ur("pool",t,-90+n*6,7.5,.08)}for(let n of[-92,-85,-78])q(n,1.62,25,.19,3.2,.19,ut),q(n,3.19,25,4,.45,3.6,Pe),q(n,3.56,25,2.6,.37,2.2,ut),q(n,3.9,25,1.35,.34,1.2,Pe),q(n+2,.36,25,1.7,.45,3.6,ut),q(n+2,.9,23.61,1.7,.32,1.75,Ei).rotation.x=.74,q(n+2,.63,25.5,1.55,.12,2.3,Ei),Te(n+1,25,3,3);ve("Swimming Pool",-84,23);q(-53,.17,15,20,.34,14,7572625);Te(-53,15,20,14);for(let n=0;n<10;n++)for(let t of[-1,1])q(-62+n*2,.51,15+t*7,1.98,.68,.65,n%2?Pe:ut);for(let n=0;n<5;n++){let t=Rt(Ee,0,0,0),e=[Pe,Ei,Ot,Be,En][n];it(t,0,.24,0,3.48,.53,2.64,vt,.24),it(t,0,.66,0,3.12,.69,2.38,e,.28),it(t,0,1,-.8,1.73,.87,.38,ut),it(t,0,1.16,.75,1,.18,.39,vt),Bi.push(i=>{let s=i*.48+n*Ve/5;t.position.set(-53+7*Math.cos(s),.37,15+4*Math.sin(s)+.45*Math.cos(s*4)),t.rotation.y=.48*Math.sin(s)}),ur("cars",t,-60+n*3,6,1)}ve("Bumper Cars",-53,23);for(let n of[-65,-40,-62,-45])cn(n,24);for(let n of[46,56,68,78,90]){cn(n,-19,3.4),cn(n+1.5,-16,2.4);for(let t of[-3,6])if(!(n===68&&t===6)){q(n,.71,t,5,1.2,1.14,9526072),q(n,1.45,t-.61,5,.92,.25,8474935),Te(n,t,5,1.2);for(let e of[-1.4,1.4])ea.push({kind:"bench",x:n+e,z:t+2,bench:[n+e,t+.35]})}}for(let[n,t,e,i,s]of[[52,-11,18,11,12241032],[78,-11,17,10,13155718],[54,17,19,12,8693095],[84,17,21,12,7384496]]){Te(n,t,e,i);for(let r=-i/2;r<=i/2;r++){let a=e*Math.sqrt(1-(r/(i*.58))**2);q(n,.09,t+r,a,.17,1.1,s,0);for(let o of[-1,1])q(n+o*a/2,.27,t+r,1,.5+.24*Math.cos(r),1.2,r%3?7636823:11314315,.18)}for(let r of[-1,1])cn(n+r*e*.42,t-4,3),ta(jn,n+r*4,t+5)}for(let n=0;n<28;n++){let t=40+n*2;q(t,.065,8.8+.73*Math.sin(n*.5),2.3,.09,2.5,15125660),q(t,.065,25+.8*Math.sin(n*.5),2.3,.09,2.6,15125660)}for(let n of[43,63,74,96])for(let t of[11,23])cn(n,t,2.35);for(let n=0;n<9;n++)q(84,.28,13+n,3,.32,.94,_e);for(let n of[82.5,85.5])q(n,1,17,.16,.15,9,ut);function rf(n,t,e,i){Te(n,t,5,3),q(n,.62,t,5,1.25,2.8,_e);for(let s of[-2,2])q(n+s,2,t,.18,3,.18,ut);for(let s=-3;s<=3;s++)q(n+s*.82,3.42,t,.83,.4,3.55,s%2?i:ut).rotation.x=.18;for(let s=-2;s<=2;s++)q(n+s*.66,1.6,t,.52,.69,.48,s%2?Ot:ut);ve(e,n,t+1.6)}rf(54,14,"Pet caf\xE9",Ei);rf(-62,26,"Popcorn",Pe);rf(-42,20,"Gelato",Ei);q(-51,.32,-.7,10,.62,1.65,_e);for(let n of[-1,1])q(-92+n*.74,.68,10,.11,1.3,.14,ut);for(let n=0;n<16;n++)q(-91+n%5*3.8,.27,11+n*7%11,1.13,.04,.13,10410976);function mi(n,t,e,i,s){let r=Rt(Ee,n,0,t),a=e==="giraffe",o=e==="cat",l=e==="dog",c=e==="elephant",h=a?3.5:c?2.6:1.35;r.scale.setScalar(s);let f=(...x)=>it(r,...x),u=[],p=e==="zebra",m=e==="rabbit";if(p)for(let x=-2;x<=2;x++)for(let v of[-1,1])f(x*.54,h,v*.78,.2,1.5,.06,vt).rotation.z=x*.1;f(0,h,0,2.9,1.62,1.54,i,.22);for(let x of[-1,1])for(let v of[-1,1]){let _=Rt(r,x*.97,h,v*.48);u.push([_,x*v]),it(_,0,-h/2,0,c?.78:.42,h,c?.72:.42,i)}let y=a?h+4:h+1;if(a){f(1.04,h+2,0,.91,4,.93,i);for(let x=0;x<5;x++)f(1.04,h+.75*x,.48,.48,.39,.07,9520423);for(let x of[-1,0,1])f(x*.78,h,.8,.52,.68,.08,9851682)}f(1.32,y,0,1.73,1.54,1.68,i,.16),f(2.1,y-.32,.14,.8,.68,1.19,c?i:ut);for(let x of[-1,1])f(1.69,y+.16,x*.851,.21,.24,.07,vt),f(1.02,y+(m?1.4:o?.99:l?.06:c?0:.89),x*.72,c?1.2:.55,c?1.65:m?1.9:l?1.36:.65,.46,l?5453867:i),a&&f(1.4,y+1,x*.4,.16,.65,.17,8799526);let g;c?g=f(2.4,y-1.12,0,.49,2.33,.65,i,.14):f(2.54,y-.18,0,.16,.23,.34,vt);let d=f(-1.69,h+.45,0,.32,1.72,.33,i);d.rotation.z=.65,Bi.push(x=>{let v=x*.21+n,_=Math.cos(v),F=Math.abs(_);if(r.position.x=n+Math.sin(v)*1.68,r.position.z=t+.7*Math.cos(v),r.position.y=.18+F*Math.abs(Math.sin(x*3))*(m?.22:.035),r.rotation.y=-Math.atan2(-.7*Math.sin(v),1.68*_),l){let I=x*.027,U=Math.cos(I);r.position.set(96*Math.sin(I),.14,1.07*Math.sin(6*I)),r.position.y=Si(r.position.x,r.position.z)+.06,r.rotation.y=U>0?0:Math.PI,F=Math.abs(U)}d.rotation.x=.62*Math.sin(x*3+n),g&&(g.rotation.z=.22*Math.sin(x*1.7));for(let[I,U]of u)I.rotation.z=U*F*.29*Math.sin(x*3+n)})}mi(49,-10,"giraffe",14984774,.65);mi(55,-10,"giraffe",16039012,.48);mi(76,-11,"elephant",8885395,.74);mi(82,-9,"zebra",ut,.57);mi(0,0,"dog",12287046,.155);mi(55,19,"cat",15575632,.15);mi(59,17,"rabbit",ut,.108);for(let n=0;n<7;n++){let t=Rt(Ee,0,.18,0),e=n<3,i=e?15044227:ut,s=e?1.4:.41;if(it(t,0,s*.46,0,.78,.4,.47,i),it(t,.28,s*.71,0,.14,s*.6,.16,i),it(t,.29,s,0,.34,.31,.34,i),it(t,.54,s,0,.25,.12,.21,e?vt:Ot),e)for(let r of[-1,1])it(t,r*.14,.29,0,.05,.58,.05,Pe);Bi.push(r=>{t.position.x=(e?79:89)+1.6*Math.sin(r*.35+n),t.position.z=14+n%4*2+Math.cos(r*.35+n),t.rotation.y=r*.35+n})}mi(57,-13,"zebra",ut,.41);mi(78,-8,"elephant",10398381,.39);mi(51,20,"rabbit",13152412,.14);mi(58,20,"cat",6840664,.16);mi(51,-8,"giraffe",16039522,.36);ve("Giraffes",52,-5);ve("Savanna",78,-5);ve("Flamingo pond",84,23);function f2(n){return 2.12*Math.sin((n-41)*.116)+.64*Math.sin((n-51)*.218)}function Ds(n){return 45+f2(n)}function ls(n){return Ds(n)-6.2}for(let n=0;n<544;n++){let t=-101.75+n*.5,e=Ds(t);q(t,.095,e,.51,.16,12.5,4751237),q(t,.187,e-.45,.52,.025,8.5,4224638),q(t,.21,e-6.34,.52,.44,.46,12424808),q(t,.095,e-7.65,.52,.17,2.28,14928545),q(t,.14,e+6.23,.52,.32,.4,14992792);for(let i of[-4.8,4.85])q(t,.206,e+i,.51,.02,.14,6789018);if(n%3===0){let i=n*7.21%10-5;q(t,.221,e+i,1.15,.025,.1,9615795).rotation.y=-.16*Math.cos(t*.116)}}for(let n=-101;n<130;n+=1.5)Math.abs(n-13.5)>3.2&&Te(n,ls(n)+9,1.55,18);for(let n of[-76,-34,0,35,73,116]){let t=ls(n);q(n,.18,(t+29)/2,2.4,.12,t-29,14599067),q(n,.37,t+1,4.3,.49,3.36,_e);for(let e of[-1.75,1.75])q(n+e,.93,t+2.35,.33,1.47,.33,vt),q(n+e,1.69,t+2.35,.38,.19,.38,ut)}for(let n of[-94,-63,-43,-18,-6,6,22,44,63,86,97]){let t=ls(n)-.48;q(n,1.55,t,.16,3,.16,vt),q(n,3.07,t,.64,.79,.64,16766871,.16),q(n,3.53,t,.9,.19,.9,vt),Te(n,t,.2,.2)}for(let n=0;n<5;n++){let t=Rt(Ee,0,0,0);it(t,0,.51,0,7.4,.72,1.92,9519404),it(t,0,.9,0,7.55,.14,1.97,Ot);for(let e of[-1,1])it(t,e*4,.89,0,1.44,.45,1.6,_e).rotation.z=.41*e,it(t,e*2.4,1.84,-.66,.12,2,.12,ut);it(t,0,2.99,-.68,5.75,.2,1.45,n?Pe:Ei);for(let e of[-1,1])it(t,-5.3,.11,e*1.24,3,.06,.13,12900812).rotation.y=e*.24;Bi.push(e=>{let i=e*.076+1.15+n*Math.PI,s=n===4?116+11*Math.sin(i):(n-1.5)*48+20*Math.sin(i),r=Ds(s)+2.38*Math.cos(i);t.position.set(s,.17+.08*Math.cos(e*2),r),t.rotation.y=-Math.atan2((Ds(s+.1)-Ds(s-.1))*5*20*Math.cos(i)-2.38*Math.sin(i),20*Math.cos(i))});for(let e of[-1,1])ur("boat",Rt(t,e*1.26,1,.52),[-76,-34,0,73,116][n]+e*1.5,ls([-76,-34,0,73,116][n])-1.7,.21)}ve("Chao Phraya",0,39);ve("\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32",-10,46,.6);function u2(n,t,e){let i=e?19:19.35;if(q(n,.56,t,6.5,1.12,4.4,14010805),Te(n,t,6.5,4.4),e){q(n,9.6,t,3.28,18.4,3.2,4217961);for(let s=0;s<26;s++){let r=1+s*.68;for(let a=0;a<4;a++)for(let o=0;o<8;o++){let l=(o+8*a-s*1.56+64)%32,c=l<5+s%3||l>30,h=a*Math.PI/2,f=(o-3.5)*.56,u=c?1.64:2.18,p=c?s%3===0?11716813:4810617:[8232102,7573656,9547187,10598332][(o+Math.floor(s/6))%4],m=q(n+f*Math.cos(h)+u*Math.sin(h),r,t+u*Math.cos(h)-f*Math.sin(h),.548,.65,.38,p,0);m.rotation.y=h,c&&s%2===0&&q(m.position.x,r-.29,m.position.z,.69,.08,.68,ut,0)}}q(n,18.68,t,4.52,.46,4.49,13226956),q(n-.78,19.35,t-.44,2.79,.93,2.92,7441302)}}u2(19,71,!0);ve("King Power Mahanakhon",19,74,1.5);q(0,-.6,51,204,1.18,48,9611126);q(0,.02,32,204,.06,4,14863007);for(let n=-99;n<100;n+=5)Math.abs(n%17)>4&&Math.abs(n-13.5)>4&&cn(n,57+Math.sin(n)*2,2+Math.cos(n)),Math.abs(n%12)>4&&Math.abs(Math.abs(n)-34)>5&&cn(n,29,2);for(let n of[-90,-74,-55,-36,36,56,75,91])for(let t=-2;t<=2;t++){let e=3+Math.abs(Math.sin(n+t))*6,i=n+t*3.2;q(i,e/2,68,3,e,5,t%2?10713697:13416084);for(let s=1;s<e;s++)q(i,s,70.55,2.44,.44,.12,s%3?5335664:14728580)}for(let n=0;n<6;n++)q(-14+n*.28,1+n*1.22,65,20-n*1.4,1.22,8,5536130),q(-14+n*.28,1.57+n*1.22,65,21-n*1.4,.24,8.6,ut);ve("ICONSIAM",-14,71);for(let n of[-35,-33]){gn(jn,re(n,.2,34),re(n,.2,56),.75,_e),gn(jn,re(n,0,54),re(-34,15,54),.47,ut);for(let t=0;t<8;t++)gn(jn,re(-34,15-t*.5,54),re(n,.55,35+2*t),.092,Ot)}ve("Rama VIII Bridge",-34,56);function qh(n,t,e){let i=0;for(let s=0;s<17;s++){let r=(s<4?6.2-s*.48:4.6*Math.pow((17-s)/13,.8))*e,a=(s<4?.67:.84)*e,o=q(n,i+a/2,t,r,a,r,s%4===1?14722390:16773327);if(o.rotation.y=Math.PI/4,q(n,i+a,t,r*.84,.16*e,r*.84,s%3?16044954:9855554),s<12)for(let l of[-1,1])q(n+l*r*.28,i+a*.5,t+r*.42,.26*e,.44*e,.29*e,s%2?4691854:10765362);i+=a}q(n,i+1.25*e,t,.21*e,3*e,.21*e,Ot)}q(0,.28,68,22,.66,9,ut);qh(0,67,1.12);for(let n of[-1,1])qh(n*5.7,68,.6),qh(n*9,68,.38);ve("Wat Arun \xB7 \u0E27\u0E31\u0E14\u0E2D\u0E23\u0E38\u0E13",0,73,1.8);q(136,-.55,25,68,1.1,100,11241584);q(136,.025,0,68,.06,7.6,4408909);for(let n=-3;n<=3;n++)q(136,.085,n,3.8,.05,.52,ut);for(let n=103;n<170;n+=2){for(let t of[-1,1])q(n,.11,t*3.84,2,.21,.35,n%4===1?Pe:ut),q(n,.074,t*4.48,1.92,.09,.8,14404014);n%4===1&&q(n,.07,0,2,.04,.12,16761684)}function _l(n,t,e){q(n,t,e,.78,1,.77,15021856,.24);for(let i of[-1,1])q(n,t+i*.5,e,.43,.13,.4,Ot);q(n,t-.76,e,.11,.45,.11,Ot)}function Un(n,t,e,i,s,r,a,o,l){let c=document.createElement("canvas");c.width=Math.ceil(s*70),c.height=Math.ceil(r*70);let h=c.getContext("2d"),f=c.width,u=c.height;h.fillStyle=o,h.fillRect(0,0,f,u),h.strokeStyle=l,h.lineWidth=4,h.strokeRect(6,6,f-12,u-12),h.textAlign="center",h.textBaseline="middle",h.fillStyle=h.shadowColor=l,h.shadowBlur=5,a.forEach((y,g)=>{h.font="bold "+Math.min(u/a.length*.77,f*.75)+'px "Leelawadee UI","Microsoft JhengHei",sans-serif',h.fillText(y,f/2,u*(g+.54)/a.length,f*.92)});let p=new Hr(c);p.colorSpace=Rn;let m=new Ge(new Ts(s,r),new Fn({map:p,side:ti}));return m.position.set(t,e,i),m.rotation.x=-.38,n.add(m),m}var d2=[["\u0E19\u0E49\u0E33\u0E0A\u0E32","\u8336\u838A","\u8336\u8449\u884C","#096353","#faffbb"],["\u0E2B\u0E49\u0E32\u0E07\u0E17\u0E2D\u0E07","\u91D1\u884C","\u91D1\u9280\u6A13","#a41217","#ffe269"],["\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32","\u85E5\u623F","\u4E2D\u85E5\u884C","#15504f","#83ffe4"],["Wacoal","\u83EF\u6B4C\u723E\u5167\u8863\u5C08\u8CE3\u5E97","\u83EF\u6B4C\u723E","#9b254e","#fff1ee"],["\u0E15\u0E34\u0E48\u0E21\u0E0B\u0E33","\u9EDE\u5FC3","\u5927\u9152\u6A13","#b62316","#ffebb0"],["\u0E01\u0E4B\u0E27\u0E22\u0E08\u0E31\u0E4A\u0E1A","\u7CBF\u6C41","\u8001\u5B57\u865F","#163661","#ffe698"],["\u0E01\u0E32\u0E41\u0E1F","\u5496\u5561","\u5496\u5561\u5E97","#7b1717","#ffe994"]];for(let[n,[t,e,i,s,r]]of d2.entries()){let a=109+n*9,o=[10,14,11,12,14,10,13][n],l=[10373181,2517344,12024903,10768488][n%4];q(a,o/2,-17,8.94,o,8,[14600101,13142889,9809827,15191480][n%4]),Te(a,-16,9,10);for(let f=6.4;f<o-.6;f+=3.25){for(let u of[-2.7,0,2.7])if(q(a+u,f,-12.91,2.18,2.4,.22,4470838),q(a+u,f,-12.75,1.9,2,.1,n+u>3?16763508:4677736),q(a+u,f,-12.61,.11,2.2,.15,ut),u&&n%2===0)for(let p of[-1,1])q(a+u+p*.95,f,-12.57,.43,2.22,.22,l);q(a,f-1.19,-12.48,9,.22,1.5,ut);for(let u=-4;u<=4;u++)q(a+u,f-.7,-11.8,.08,.96,.1,vt);q(a,f-.24,-11.8,8.6,.09,.1,vt)}q(a,o,-17,9.05,.38,8.6,ut);for(let f of[-3,-1,1,3]){q(a+f,2,-12.85,1.91,3.9,.43,f===1?vt:16757585),q(a+f,3.76,-11.4,2.04,.25,2.7,f===1||f===-3?l:ut).rotation.x=.26;for(let u=0;u<3;u++)q(a+f,.65+u*.62,-12.52,1.89,.12,.3,_e)}for(let f of[-4,4])q(a+f,2,-10.32,.36,4,.41,ut);Un(Ee,a,4.88,-10.2,8.45,1.93,[t+"  "+e],s,r);let c=a-3.16,h=8.8+n%3*.66;q(c,h,-10.56,1.65,6,.42,l),Un(Ee,c,h,-9.26,1.7,6,[...i],s,r);for(let f of[-3,3])_l(a+f,3,-9.7)}for(let n of[106,125,147,167])if(q(n,3.4,-6,.23,6.8,.25,vt),q(n,6.75,-5,.22,.17,2.3,vt),q(n,6.65,-4,.78,.2,.69,16767628),n<167)for(let t of[0,.3,.51])for(let e=0;e<8;e++){let i=s=>re(n+s*(n===125?22:20),6+t-.75*Math.sin(s*Math.PI),-6);gn(jn,i(e/8),i((e+1)/8),.055,vt)}for(let[n,t]of[113,129,145,161].entries()){let e=-6.5;Te(t,e,3.8,1.6),q(t,.84,e,3.8,1.23,1.52,11054250);for(let i of[-1,1])q(t+i*1.37,.42,e+.73,.83,.83,.24,vt,.32),q(t+i*1.37,.42,e+.88,.46,.46,.08,ut,.17),q(t+i*1.74,2,e,.09,2.8,.09,vt);q(t,3.26,e,4.23,.2,2,n%2?1476480:11612707),q(t,3.1,e+.85,3.25,.13,.12,16772521);for(let i=-2;i<=2;i++)q(t+i*.61,1.61,e,.53,.36,.74,ut,.12),q(t+i*.61,1.84,e,.42,.18,.5,i%2?Ot:Pe,.08);Un(Ee,t,1.02,e+.82,3.52,.9,[["\u0E02\u0E49\u0E32\u0E27\u0E21\u0E31\u0E19\u0E44\u0E01\u0E48","\u0E2B\u0E21\u0E39\u0E1B\u0E34\u0E49\u0E07","\u0E1C\u0E31\u0E14\u0E44\u0E17\u0E22","\u0E1A\u0E31\u0E27\u0E25\u0E2D\u0E22"][n]],"#8d1e20","#fff5b5")}for(let n of[115,157])for(let t of[12,19]){q(n,1,t,3,.25,2,12698555),q(n,.5,t,.22,1,.22,vt);for(let e of[-1,1])q(n+e*2,.44,t,.88,.84,.85,12922920),q(n+e*.7,1.23,t,.65,.24,.62,ut,.1);Te(n,t,4.8,2)}for(let n of[108,122,150,164]){cn(n,21,3),cn(n,8,2);for(let t of[-1,1])q(n+t*3.4,2,14,.25,4,.25,_e);for(let t=-3;t<=3;t++)q(n+t,4,14,1,.4,4,t%2?ut:Pe);q(n,.7,15,7,1.4,2,_e),Te(n,14,7,4);for(let t=-3;t<=3;t++)q(n+t*.8,1.64,15,.67,.56,.71,[Pe,Ot,sf][t+3>>1]||ut,.2)}for(let n of[129,143])q(n,4,18,.94,8,1,Pe),q(n,.6,18,1.8,1.2,1.8,ut),Te(n,18,1.5,1.5);for(let n=0;n<3;n++){q(136,6+n*1.2,18,19-n*3,.51,4-n*.7,2253916),q(136,5.7+n*1.2,18,19-n*3,.18,4-n*.7,Ot);for(let t of[-1,1])q(136+t*(9-n*1.5),6.42+n*1.2,18,2,.55,4-n*.7,2253916).rotation.z=.44*t}Un(Ee,136,5.15,20,10,2,["\u0E40\u0E22\u0E32\u0E27\u0E23\u0E32\u0E0A  \u2022  \u8000\u83EF\u529B\u8DEF"],"#942320","#ffdb83");for(let n=108;n<=164;n+=4)gn(jn,re(n,5.7+Math.cos(n*.21),24),re(n+4,5.7+Math.cos((n+4)*.21),24),.065,vt);for(let n=108;n<=164;n+=4)_l(n,5+Math.cos(n*.21),24);var Jr=new Map;function p2(n,t){let e=n+":"+t;if(Jr.has(e))return Jr.get(e);let i=(Math.imul(n,2654435761)^Math.imul(t+1,2246822519))>>>0;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i>.5*4294967296}let r=s(),a=s(),o=s()?-335:-283,l=[[150,1.65],[136,1.65],...r?[[68,0],[68,31.5]]:[[136,31.5]],[0,31.5],[-68,31.5],...a?[[-68,0],[-135.75,0],[-135.75,31.5]]:[],[-138,31.5],[-149,25.5],[-170,25.5],[-184,26.9],[o,26.9],[o-2.2,25.4],[o,23.75],[-184,23.75],[-170,25.5],[-149,25.5],[-138,31.5],...a?[]:[[-135.75,31.5],[-135.75,0],[-68,0],[-68,31.5]],[0,31.5],...r?[[136,31.5]]:[[68,31.5],[68,0],[127,0]],[136,-1.65],[162,-1.65],[164,0],[162,1.65],[150,1.65]],c=new ja,h=u=>re(u[0],0,u[1]),f=h(l[0]);for(let u=1;u<l.length-1;u++){let p=h(l[u-1]),m=h(l[u]),y=h(l[u+1]),g=Math.min(3.1,m.distanceTo(p)*.42,m.distanceTo(y)*.42),d=m.clone().lerp(p,g/m.distanceTo(p)),x=m.clone().lerp(y,g/m.distanceTo(y));c.add(new Gr(f,d)),c.add(new Wr(d,m,x)),f=x}return c.add(new Gr(f,h(l.at(-1)))),c.getLength(),Jr.size>8&&Jr.delete(Jr.keys().next().value),Jr.set(e,c),c}function md(n,t,e){let i=t/174+e/3,s=Math.floor(i),r=i-s,a=p2(s,e),o=a.getPoint(r),l=a.getPoint(Math.min(.99999999,r+42e-5)),c=Math.atan2(o.z-l.z,l.x-o.x),h=Math.cos(c)*2,f=-Math.sin(c)*2;o.x>-135&&o.x<99&&o.z>30&&(o.z+=1.24*Math.cos(c)*Math.min(1,(o.x+135)/6,(99-o.x)/6,(o.z-30)/1.5));let u=Si(o.x+h,o.z+f),p=Si(o.x-h,o.z-f);n.position.set(o.x,Math.max(Si(o.x,o.z),(u+p)*.5)+.055,o.z),n.rotation.set(0,c,Math.atan2(u-p,4),"YXZ")}var sl=14477284,m2=1333165;for(let n=0;n<3;n++){let a=function(o,l,c,h,f,u){let p=new Ge(new As(h,h,f,16),pn[u]??=new Wn({color:u}));return p.rotation.x=Math.PI/2,p.position.set(o,l,c),t.add(p),p},t=Rt(Ee,0,0,0),e=Rt(t,0,0,0),i=[m2,1472088,12398904][n],s=(...o)=>it(t,...o),r=(o,l,c=.09,h=sl)=>gn(t,re(...o),re(...l),c,h);for(let[o,l]of[[-1.65,-1.07],[-1.65,1.07],[2.47,0]]){a(o,.58,l,.59,.45,1645607),a(o,.58,l+.24,.35,.04,sl),a(o,.58,l+.27,.19,.06,i);for(let c=0;c<7;c++){let h=.1+c*.48;s(o+.68*Math.cos(h),.58+.68*Math.sin(h),l,.36,.1,.62,i).rotation.z=h-Math.PI/2}}s(-.53,.67,0,4.19,.2,2.36,sl),s(-1.56,1.11,0,2.24,.76,2.55,i,.15);for(let o of[-1,1]){for(let l=0;l<3;l++)s(-1.57,1.16+.13*l,o*1.29,2.1,.104,.07,[Pe,ut,Ot][l]);r([-2.6,.75,o*1.22],[-2.6,3.55,o*1.18]),r([1.96,1.65,o*.85],[1.38,3.5,o*1.12],.13),r([-2.58,1.67,o*1.22],[-.52,1.67,o*1.22]),r([-.52,1.67,o*1.22],[-.52,.7,o*1.22]),s(-2.62,1.19,o*1.06,.2,.38,.25,16728869)}s(-2.39,1.89,0,.42,1.17,2.28,12464429,.16),s(-1.64,1.48,0,1.6,.24,2.22,16039223),s(.48,1.12,0,1.01,.91,1.1,vt),s(.48,1.64,0,1.18,.21,1.23,11417904),s(1.77,1.58,0,.97,1.24,1.86,i,.22).rotation.z=.26,s(2.24,1.78,0,.26,.31,1.78,Ot);for(let o of[-1,1])s(2.34,1.75,o*.67,.23,.34,.38,16774591,.11);a(2.02,1.77,.97,.25,.08,16772500),r([2.47,.55,.25],[1.58,2.28,.25],.13),r([1.62,2.22,-.74],[1.62,2.22,.74],.12,vt);for(let o of[-1,1])r([1.68,2,o*.78],[1.94,2.55,o*1.18]);a(1.94,2.58,1.18,.17,.1,sl);for(let o=-3;o<=3;o++){let l=3.95-.05*o*o;it(e,-.58,l,o*.37-.37,4.49,.18,.44,1587056,.08),s(1.68,l,o*.37-.37,.09,.2,.43,Ot)}for(let o=0;o<3;o++)it(e,-.58,3.42+o*.097,.93,4.56,.097,.1,[Pe,ut,Ot][o]);s(.84,4.21,-.12,1.12,.47,.55,16760878),Un(t,.84,4.22,.18,1.13,.47,["TAXI"],"#ffca32","#27190d"),Bi.push(o=>{md(t,o,n),e.scale.z=Mn.some(l=>l.ride?.g?.parent===t&&l.owner?.action==="tuk")?.48:1,e.position.z=(t.rotation.y>1.57||t.rotation.y<-1.57?1:-1)*(1-e.scale.z)*1.65}),ur("tuk",Rt(t,-1.48,1.59,.42),115+n*20,5,.04)}ve("Tuk-tuk",136,4);var Bo=Rt(Ee,0,0,0);{let n=Rt(Bo,0,4,0),t=1476727,e=5356689,i=16769957,s=16741952,r=(u,p,m,y,g,d,x,v,_=.12)=>it(u,p,m,y,g,d,x,v,_);r(n,0,0,0,5,3.65,3.1,t,.48),r(n,.55,-1.15,0,3.94,1.65,2.92,i,.4),r(n,1.84,1.53,0,2.38,3.9,2.42,e,.38).rotation.z=.25,r(n,2.75,1.42,0,.77,3,2.12,i,.29).rotation.z=.25;let a=Rt(n,2.35,3.43,0);r(a,0,.17,0,3.29,2.88,3.45,t,.43),r(a,1.81,-.05,0,2.55,1.57,3.17,e,.3),r(a,1.39,-1.05,0,3.2,.59,2.95,vt),r(a,1.28,-1.49,0,3.36,.62,3.04,i,.23);let o=[],l=[];for(let u of[-1,1]){r(a,.56,.58,1.71*u,1.17,1.22,.23,ut,.11),r(a,.74,.57,1.85*u,.63,.83,.12,vt),r(a,.89,.79,1.93*u,.21,.23,.06,16777215),r(a,.4,1.29,1.69*u,1.41,.26,.39,e).rotation.z=-.14,r(a,2.7,.66,u,.44,.27,.4,En),r(a,-.62,-.3,u*1.73,.61,.29,.12,16749925);for(let y=0;y<4;y++)r(a,.67+y*.67,-.91,u*1.47,.33,.43,.25,ut,.05);let p=Rt(n,-.7,-.47,u*1.39);o.push(p),r(p,0,-.49,0,1.87,2.5,1.08,t,.29),r(p,-.32,-2,0,1.1,1.97,.92,e),r(p,.23,-3.02,0,2.37,.86,1.21,t);for(let y=-1;y<=1;y++)r(p,1.48,-3.12,y*.4,.52,.44,.31,i);let m=Rt(n,1.94,.14,u*1.45);l.push(m),r(m,.21,-.44,0,.62,1.34,.58,t),r(m,.82,-.84,0,1.21,.51,.6,e);for(let y=0;y<2;y++)r(m,1.46,-.8,.31*y-.15,.34,.33,.22,i);for(let y=0;y<3;y++)r(n,-1.72+y*.84,.81,u*1.56,.49,.59,.1,e)}for(let u=0;u<3;u++)r(a,-1.25+u*.77,1.57,0,.76,.79,.6,u===1?Ot:s).rotation.z=.78;let c=Rt(n,-2,.16,0);for(let u=0;u<6;u++){let p=2.4-u*.37,m=-.46*u+.088*u*u;r(c,-u*.88,m,0,1.2,p,p,t),r(c,-u*.88,m+p*.5,0,.71,.71,.54,u%2?s:Ot).rotation.z=.78}r(n,-.71,1.85,0,3.24,.4,3.4,Ot),r(n,-.71,2.1,0,3.13,.36,3.21,9973319);for(let u of[-1,1])r(n,-.74,1.46,u*1.66,2.58,.97,.18,9973319),r(n,-.74,1.4,u*1.78,.56,.56,.15,Ot).rotation.z=.785,ur("dino",Rt(n,-.69+u*.91,1.57,u*.42),136+u*2,0,0);ve("Dino Express",136,0);let h=ao.at(-1),f=[];for(let u=0;u<3;u++){let p=Rt(Ee,0,0,0),m=new Fn({color:[16762419,16729723,5764863][u]});for(let y=0;y<24;y++){let g=r(p,0,0,0,.145,.44,.15,ut,0);g.material=m,g.rotation.z=y*Ve/24}f.push(p)}Bi.push(u=>{md(Bo,u*.54+23,4);let p=u*4.25,m=Math.sin(p);n.position.y=4+.13*Math.abs(m),a.rotation.z=.065*Math.sin(p*.5),c.rotation.y=.26*m,o.forEach((v,_)=>{let F=_?1:-1;v.rotation.z=F*.38*m,v.position.y=-.47+.46*Math.max(0,F*Math.cos(p)),l[_].rotation.z=-F*.27*m});let{x:y,y:g,z:d}=Bo.position;h.x=y,h.y=g-.73,h.z=d+1.1,window.positionRide?.(h);let x=Mn.filter(v=>v.kind==="dino"&&v.owner?.action==="dino");f.forEach((v,_)=>{if(v.visible=x.length>0,!v.visible)return;let F=(u/1.95+_/3)%1;x[_%x.length].ride.g.getWorldPosition(v.position),v.position.y+=3.4+Math.min(1,F*4)*2.85,v.position.x+=(_-1)*2.38*Math.min(1,F*4);let U=Math.max(0,(F-.25)/.75);v.scale.setScalar(1-U*U),v.children.forEach((H,b)=>{H.visible=U>0||b===0;let M=(b%2?2.55:1.65)*Math.sqrt(U);H.position.set(-Math.sin(H.rotation.z)*M,Math.cos(H.rotation.z)*M-1.55*U*U,0)})})})}function gd(n){let t=pe.getBoundingClientRect(),e=new Uo;return e.setFromCamera({x:2*(n.clientX-t.left)/t.width-1,y:1-2*(n.clientY-t.top)/t.height},be),e.intersectObject(Bo,!0).length>0}var na=[-34,34,102],sr=(n,t)=>Math.max(0,1-(n/t)**2);function Si(n,t){if(n<=-55&&n>=-70&&Math.abs(t-118.5)<4)return .4+2*Math.sin(Math.PI*(-55-n)/15);if(n>=51&&n<=70&&Math.abs(t-106.5)<2.5&&window.twSite?.("ali"))return .59+4.3*sr(n-58,7);if(Math.abs(n-13.5)<3&&Math.abs(t-46.5)<13.5)return .14+1.95*sr(t-46.5,13.5);if(Math.abs(n-135)<3.2&&Math.abs(t-45)<12)return .14+1.95*sr(t-45,12);if(Math.abs(n+169.5)<5.5&&Math.abs(t-25.5)<2.7)return .17+.97*sr(n+169.5,5.5);for(let e of[-102,...na])if(Math.abs(n-e)<5.5&&(Math.abs(t)<2.7||Math.abs(t-31.5)<2.7||Math.abs(t+25.5)<2.7))return .17+.97*sr(n-e,5.5);return .09}function Us(n,t,e,i,s){let r=(o,l,c)=>e?re(n+c,l,t+o):re(n+o,l,t+c),a=o=>e?.14+1.95*sr(o,i):.17+.97*sr(o,i);for(let o=-i;o<i;o+=.5){let l=a(o+.25);q(...r(o+.25,l-.13,0).toArray(),e?5.6:.485,.24,e?.485:5.6,Math.round(o*2)%2?12683356:14131822,0);for(let c of[-1,1]){let h=c*2.62;for(let f of[.18,1])gn(jn,r(o,a(o)+f,h),r(o+.5,a(o+.5)+f,h),f===1?.15:.23,s);Math.round((o+i)*2)%3===0&&(q(...r(o,a(o)+.57,h).toArray(),.18,1.22,.18,s),q(...r(o,a(o)+1.21,h).toArray(),.26,.16,.26,Ot))}}for(let o of[-1,1])for(let l of[-1,1]){let c=r(o*(i-1),a(i-1),l*2.65);q(c.x,c.y+1.1,c.z,.28,2.3,.28,s),q(c.x,c.y+2.34,c.z,.66,.86,.66,e?16737080:16767625,.14),q(c.x,c.y+2.83,c.z,.81,.16,.81,s),q(c.x,c.y+3,c.z,.24,.21,.24,Ot)}}for(let n of na){q(n,.095,5,5.65,.16,59,4224638,0);for(let t of[-1,1])q(n+t*2.92,.16,5,.28,.35,59,14728847,0);for(let t=0;t<50;t++){let e=t*1.16-23,i=n+1.76*Math.sin(t*4.8);q(i,.189,e,.84,.016,.09,8632497,0),t%4===0&&Math.abs(e)>5&&e<27&&(q(i,.205,e,.74,.045,.63,7574618,.17),q(i,.29,e,.32,.13,.32,t%8?ut:16755637,.06))}Us(n,0,!1,5.5,n===102?Be:n>0?2712146:8930865),Us(n,31.5,!1,5.5,7491898)}Us(135,45,!0,12,10628134);q(136,.013,31.5,67,.065,5,15451793);q(136,.02,64,67,.08,22,10253145);for(let n=0;n<34;n++)q(103+n*2,.06,64,1.95,.05,22,n%2?12291429:12555372,0);for(let n of[109,118,126,144,152,161]){let t=[12071466,1665113,13732647][n%3];for(let e of[29,60]){Te(n,e,5.5,3),q(n,.72,e,5.4,1.44,2.6,_e);for(let i of[-1,1])q(n+i*2.42,2,e,.18,4,.18,vt);for(let i=-3;i<=3;i++){q(n+i*.82,3.56,e,.84,.25,3.38,i%2?t:ut).rotation.x=.17,q(n+i*.82,3.1,e+1.62,.82,.49,.14,i%2?t:ut);for(let s of[-1,1])q(n+i*.64,1.66,e+s*.46,.55,.51,.68,[16366147,14439734,8629334,ut][(n+i+s)%4],.14)}_l(n-2,2.52,e+1.45),e===60&&Un(Ee,n,1,e+1.48,4.56,.98,[["\u0E42\u0E23\u0E15\u0E35","\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E2B\u0E21\u0E39\u0E2A\u0E30\u0E40\u0E15\u0E4A\u0E30","\u0E1B\u0E32\u0E17\u0E48\u0E2D\u0E07\u0E42\u0E01\u0E4B","\u0E02\u0E19\u0E21\u0E44\u0E17\u0E22","\u0E19\u0E49\u0E33\u0E25\u0E33\u0E44\u0E22"][[109,118,126,144,152,161].indexOf(n)]],"#752023","#ffe792")}}for(let n of[109,121,149,161]){cn(n+4,72,2.5),cn(n+3,55,2.4),q(n,1,68,4,.22,2,ut),q(n,.52,68,.3,1,.3,vt),Te(n,68,4,2);for(let t of[-1,1])q(n+t*1.1,.43,69.6,1,.8,1,Pe),ea.push({kind:"bench",x:n+t*1.1,z:71,bench:[n+t*1.1,69.6]})}for(let n=0;n<12;n++){let t=105+n*5,e=i=>re(i,5.8+Math.cos(i*.31),66);gn(jn,e(t),e(t+5),.063,vt),_l(t,e(t).y-.64,66)}for(let n=0;n<16;n++){let t=143+n*1.55,e=Ds(t)+Math.sin(n*2.7)*3.6;q(t,.28,e,1,.1,.84,4351827,.12);for(let i=0;i<5;i++)q(t+.29*Math.cos(i*Ve/5),.41,e+.28*Math.sin(i*Ve/5),.34,.26,.32,n%2?15762294:15974228,.1);q(t,.67,e,.15,.38,.15,16773289),q(t,.24,e+.91,.17,.025,.56,14986849)}for(let n of[111,121,149,159])for(let t of[-1,1]){let e=n+t*3;q(e,.7,35,4,.48,1.3,_e),q(e,1.26,34.46,4,.84,.17,9195831),Te(e,35,4,1.4)}for(let n of[127,143]){cn(n,70,3);for(let t=0;t<5;t++)ta(jn,n+1.2*t-2.4,72)}Un(Ee,135,3.6,62,9,2,["\u0E15\u0E25\u0E32\u0E14\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19","\u591C \u5E02"],"#77202a","#ffda8b");for(let n of[-1,1])q(135+n*4.5,2.4,62,.19,4.8,.19,Pe);ve("Night Market \u2193",135,27,.45,()=>Tn(4));ve("\u2191 Chinatown",135,53,.5,()=>Tn(3));q(-136,-.52,25,68,1,100,13284249);q(-136,.025,0,68,.06,6,15654082);for(let n=0;n<9;n++){let t=n<5,e=t?-162+n*13:-158+(n-5)*15+(n<7?-1.5:1.5),i=t?-13:17,s=[Be,3302497,8673603,5061475,11826754,3626601,11890283,6637137,2565681][n],r=t?11.6:13,a=n===8?8:5.5+n%3*.55;Te(e,i,r,8),q(e,a/2,i,r,a,8,s);for(let o of[-1,1])q(e+o*r*.31,2.2,i+4,r*.31,3.9,.3,n===8?6705460:16767386),q(e+o*r*.31,.53,i+4.5,r*.29,.73,1,ut),q(e+o*r*.31,1.72,i+4.56,1.05,1.44,.62,o===1?s:Ot),q(e+o*r*.31,2.93,i+4.57,.87,.91,.72,ut,.2),q(e+o*r*.46,2.4,i+4.23,.26,4.8,.55,Ot);q(e,2,i+4.1,2.35,4,.28,vt),q(e,2,i+4.3,.12,4,.1,Ot);for(let o=-4;o<=4;o++)q(e+o*r/9,4.46,i+4.8,r/9,.22,1.83,o%2?s:ut).rotation.x=.2;q(e,a,i,r+.38,.29,8.35,n===8?Ot:ut);for(let o=-3;o<=3;o++)q(e+o*r/8,a+.2,i,r/8-.09,.19,6.9,n===8?5190437:s,0);for(let o of[-1,1]){for(let l=-1;l<=1;l++)q(e+o*(r*.5-.55),a+.38,i+l*1.85,.82,.54,1.82,lr,.14);q(e+o*1.36,2.17,i+4.33,.15,4.34,.15,ut)}if(n===8)for(let o=-2;o<=2;o++)q(e+o*.85,a+.84,i,1,.66,1,Ot).rotation.y=.785;else{let o=["01  /  ATELIER","02  /  DENIM","03  /  SOLES","04  /  MASKS","05  /  OBJECTS","06  /  TECH","07  /  HAIR","08  /  COSTUME"][n],l=Un(Ee,e,a+.39,i,7.8,2.4,[o],"#29221d","#f4dcac");l.rotation.x=-Math.PI/2}ve(window.shopNames[n],e,i+4.46,5.65,()=>window.club.storeView(n)),ao.at(-1).node.classList.add("boutique")}for(let n of[-159,-145,-127,-112])cn(n,6),q(n,.54,9,5,.95,1.19,_e),Te(n,9,5,1.2),ea.push({kind:"bench",x:n,z:10.5,bench:[n,9]});for(let n=-164;n<-106;n+=4)q(n,.082,0,2.7,.035,2.7,13676168).rotation.y=.785;q(-102,.04,2,5,.13,49,4685699);Us(-102,0,!1,5.5,Be);ve("Shopping \u2190",-98,0,4,()=>Tn(5));ve("Fun Park \u2192",-106,0,4,()=>Tn(-1));q(-136,.02,45,68,.08,30,sf);for(let n=-165;n<-106;n+=6)Math.abs(n+135)>3&&cn(n,35,2.6);Te(-136,39,20,1);q(-136,2.8,39,20,5.6,1,_e);q(-136,2.9,39.6,19,5,.3,ut);for(let n=-6;n<=6;n++)q(-136+n*1.34,2.4+Math.sin(n),39.85,1.1,1.4,.13,[Be,Ot,Ei][(n+6)%3]).rotation.z=Math.sin(n)*.23;ve("Appreciation Wall",-136,40,5.3,()=>window.club.wall());ve("Wall \u2193",-136,26,.3,()=>on(-136,-23,58));ve("Event Room \u2197",-136,4,.32,()=>document.getElementById("room").click());var Qu=-169.5;function g2(){function i(a,o,l,c){q(a,.073,o,l,.08,c,15255965,0);for(let h of[-1,1])q(a,.121,o+h*(c/2-.19),l,.035,.21,12026196,0)}function s(a,o){q(a,1.26,o,.18,2.52,.18,vt),q(a,2.64,o,.64,.87,.64,16768390,.09),q(a,3.14,o,.89,.17,.89,Be),q(a,3.3,o,.28,.22,.28,Ot)}function r(a,o,l,c){q(a,.154,o,c,.064,l,4224638,0);for(let h of[-1,1])q(a+h*c/2,.18,o,.38,.27,l,14003579);for(let h=1;h<l;h+=2.4)q(a+Math.sin(h)*c*.24,.195,o-l/2+h,1.12,.018,.13,8830656,0)}for(let a of[-136,-68,0,68,136]){q(a,-.62,-33,68,1.18,22,8623723,0),i(a,-25.5,68,4.5);for(let o of[-1,1]){let l=a+o*15;q(l,.015,-35.6,26,.15,10,6651736);let c=a===0||a===136||a===-136&&o===1;if(c){q(l,.12,-35.6,23,.1,7,a===136?10967101:11517816);for(let h of[-1,1]){q(l+h*6,.36,-35,8,.5,2.9,4417613,.24);for(let f=-3;f<=3;f++)q(l+h*6+f,.69,-35+.5*Math.sin(f),.76,.38,.78,[16767382,16752261,ut][(f+3)%3],.11)}for(let h=-2;h<=2;h++)q(l,.24,-35+h*1.65,2.45,.13,1.4,15390894)}else q(l,.12,-35.6,23,.1,7,4224638);for(let h=-3;h<=3;h++){let f=l+h*3.3;c||q(f,.19,-35+Math.sin(h+l)*1.8,1.8,.026,.16,9615795),h%2===0&&(cn(f,-41,2.6+.64*Math.sin(f)),cn(f,-30,2.35+.5*Math.cos(f))),!c&&h%3===0&&(q(f,.22,-34,1.2,.12,1,8431210,.12),q(f,.38,-34,.46,.26,.46,16759964))}for(let h of[-1,1])s(l+h*8,-28.2)}for(let o=-1;o<=1;o++)q(a+o*1.9,.14,-25.5,1.23,.07,1.23,12026196).rotation.y=.785}for(let a of[...na,-102])r(a,-33,22,5.65),Us(a,-25.5,!1,5.5,4743762);r(-102,49,58,5.6),Us(-102,31.5,!1,5.5,Be),r(Qu,17,122,5.4),Us(Qu,25.5,!1,5.5,3495003),q(136,.042,17.8,5.6,.08,26.4,6707022);for(let a of[133.3,138.7])q(a,.092,17.8,.15,.06,26.4,15780756);for(let a=7;a<30;a+=3)q(136,.096,a,.13,.04,1.46,15980446);for(let a of[-68,0,68,136])i(a,31.5,59,5.2);i(-130,31.5,47,5.2),i(-155.5,25.5,19,5.2);for(let a=0;a<=11;a++){let o=-149+a,l=25.5+6*a/11;q(o,.088,l,1.1,.09,5.7,15255965,0);for(let c of[-1,1])q(o,.15,l+c*2.65,1.18,.046,.19,12026196).rotation.y=-.499}for(let a of[-135.75])q(a,.073,13,3.6,.08,26,15255965),q(a,.08,28.5,3.6,.08,7,15255965);q(-135.75,.088,34,3.6,.1,6,15255965);for(let a of[-161,-153,-135,-124,-113,-91,-72,-49,-23,21,49,77,94,115,155])s(a,a<-145?28.5:34.25);for(let a of[-158,-120,-85,-58,52,86,119,151]){let o=a<-145?25.5:31.5;for(let l of[-1,1]){let c=q(a,.157,o+l*.54,1.67,.06,.25,9259312,0);c.rotation.y=-l*.68}}for(let a of[-161,-110])q(a,.12,36,3.4,.14,12,15255965);for(let a of[-329,-306,-285,-242,-202,-190,-177]){q(a,.083,21.5,3.3,.11,6,15255965);for(let o of[-1,1])q(a+o*1.7,.16,21.5,.17,.23,6,Ot)}for(let a of[-308,-222])q(a,.09,30,4,.12,7,15255965);ve("\u2190 Playground",-162,25.5,2.6,()=>on(-186,-12,57)),ve("Riverwalk \u2192",-114,31.5,2.6,()=>on(-80,-18,74)),ve("\u2190 Shops",-92,31.5,2.6,()=>on(-128,-14,72)),ve("Shopping \u2192",-181,25.5,2.6,()=>Tn(5))}g2();var Fi={ramen:["Magical Ramen Shop","ORDER RAMEN!",-35,91,5],fortune:["Lucky Shrine","DRAW YOUR FORTUNE",0,91,3],onsen:["Japanese Onsen","SOAK & RELAX",35,91,6],sushi:["Sushi Express","LET\u2019S EAT SUSHI!",-35,111,5],picnic:["Sakura Garden","RELAX UNDER THE SAKURA",0,111,6],taiko:["Taiko Festival","LET\u2019S PLAY TAIKO!",35,111,4],capsule:["Gachapon Station","TURN & SURPRISE!",-35,131,3],bullet:["Shinkansen Express","BOARD SHINKANSEN!",0,131,8],dohyo:["Sumo Championship","JOIN SUMO!",35,131,2]};{Us(13.5,46.5,!0,13.5,11938336),ve("Little Japan \u2193",13.5,34,1,()=>Tn(12)),ve("Office \u2191",13.5,60,.6,()=>Tn(0)),q(13.5,.036,69,5.6,.12,18,14005900);for(let[n,[,,t,e]]of Object.entries(Fi))n!=="bullet"&&Te(t,e-3,22,10)}var Xn=Rt(Ee,0,0,0),es=[],Yh=[],Vo=[],xd=[],jh=!1,Zh=!1,td=0,yd,dl=0;function x2(){if(jh)return;jh=!0;let n=Rt(Xn,0,0,0),t=(...w)=>it(n,...w),e=12006696,i=2373200,s=8865582,r=16773070,a=7905892,o=12937280,l=new Fn({color:16760423}),c=(w,A,B)=>{t(w,A,B,.76,1.12,.76,e,.22).material=l;for(let G of[-1,1])t(w,A+G*.55,B,.66,.12,.66,vt)},h=(w,A,B,G,et,rt,wt="#882922")=>Un(n,w,A,B,G,et,[rt],wt,"#fff2c4"),f=(w,A,B,G)=>gn(n,re(...w),re(...A),B,G);function u(w,A,B,G,et,rt,wt,Tt=24,kt=et){let le="jp"+[et,rt,Tt,kt],ce=new Ge(Wo[le]??=new As(kt,et,rt,Tt),pn[wt]??=new Wn({color:wt}));return w.add(ce),ce.position.set(A,B,G),ce}let p=(...w)=>u(n,...w);t(0,-.6,109.5,116,1.18,69,9479800);for(let w of[-1,1]){t(w*60,-.25,109.5,4,.33,69,4226700),t(w*64,-.44,109.5,4,.85,69,5535574),t(w*17.5,.04,109,7,.12,68,14861973);for(let A=0;A<28;A++)t(60*w+Math.sin(A),.03,76+A*2.41,1.36,.06,.16,9948609)}for(let w of[78,98,118,138]){t(0,.07,w,110,.11,5.2,14139043);for(let A=-54;A<=54;A+=2)t(A,.135,w,1.93,.035,4.6,15191978,0);for(let A of[-50,-14,14,50])t(A,1.64,w-2,.15,3.2,.15,vt),c(A,3.47,w-2),t(A,4.09,w-2,1.02,.17,1.02,i)}function m(w,A,B=5){t(w,B*.46,A,.6,B,.6,s);for(let G=0;G<9;G++){let et=w+2.15*Math.cos(G*2.4),rt=A+1.85*Math.sin(G*2.4),wt=B+Math.sin(G*4);f([w,B*.52,A],[et,wt,rt],.24,s),t(et,wt,rt,2.86,1.98,2.71,[16756671,15499931,16766933][G%3],.5),t(et,.21,rt,.35,.046,.24,16760528)}t(w,B+1.74,A,3.83,2.1,3.6,16759242,.46)}for(let w of[-1,1]){for(let A of[86,106,126])m(48*w,A);for(let A of[85,106,129])m(13*w,A,4)}function y(w,A,B,G){for(let et=0;et<5;et++)t(w,A+et*.43,B,G-et*1.2,.5,7-et*1.28,et===0?s:i);for(let et of[-1,1])for(let rt=0;rt<3;rt++)t(w+et*(G/2+rt*.44-.7),A+.39+rt*.19,B,1.2,.4,6.8,i)}function g(w,A,B,G){t(w,.28,A,21,.47,8,s),t(w,2.9,A-2.85,20,5.7,1,_e);for(let et=-4;et<=4;et++){t(w+et*2.15,3,A-2.2,1.9,4.4,.19,r).material=l;for(let rt of[2,3,4])t(w+et*2.15,rt,A-2,2.1,.1,.18,s);t(w+et*2.15,5,A+3,2.08,1.7,.24,G)}for(let et of[-1,1])t(w+9.67*et,3,A+2,.55,6,.55,s),c(w+8.6*et,4,A+3.4);y(w,6,A,21),w!==0&&h(w,6.6,A+3.73,10,2,B,G===i?"#253450":"#9d2926")}for(let w=0;w<11;w++)p(-25,w*1.13+.51,68,10.8-w*.84,1.3,w>6?r:5601697,12,10-w*.84);for(let w=0;w<10;w++)t(-36+w*2.5,1.3,80,3,2+Math.sin(w),3,4549972,.6);function d(w,A,B,G){for(let et of[-1,1])t(w+et*B*.38,G/2,A,.68,G,.68,e),t(w+et*B*.38,.69,A,.92,1.35,.92,vt),c(w+et*B*.3,G-1.83,A);t(w,G-1,A,B,.45,.54,e),t(w,G,A,B+1,.59,.81,e),t(w,G+.4,A,B+1.7,.36,1,vt)}d(15,80,15,5.7),h(16,5.35,81.6,11.4,1.69,"Welcome to Japan"),t(23,5.65,80,.13,11.3,.13,vt);let x=Rt(Xn,23,9.4,80);for(let w=0;w<21;w++){let A=w/21,B=Rt(x,w*.25,0,0);it(B,0,0,0,.265,3.5,.05,16777215,0),Math.abs(w-10)<=4&&it(B,0,0,.04,.26,2.09*Math.sqrt(1-((w-10)/4.25)**2),.05,12320813,0),es.push(G=>{B.position.z=.43*A*Math.sin(7*A-G*3),B.position.y=.23*A*Math.cos(7*A-G*3)})}g(-35,86,"\u9B54\u6CD5\u3089\u30FC\u3081\u3093",e),g(-35,106,"\u56DE\u8EE2\u5BFF\u53F8",i),g(-35,126,"\u30AC\u30C1\u30E3\u30DD\u30F3",i);function v(w,A,B,G,et){u(w,A,B,G,et*.61,et*.77,r,18,et),u(w,A,B+et*.28,G,et,.14,e),u(w,A,B+et*.41,G,et*.91,.085,14653500);for(let rt of[-1,1])u(w,A+rt*et*.36,B+et*.5,G,et*.24,.115,ut),u(w,A+rt*et*.36,B+et*.57,G,et*.12,.112,Ot);it(w,A,B+et*.72,G-et*.52,et*.6,et*.81,.14,En).rotation.z=.35}v(n,-35,9.68,86,3.65);for(let w of[-1,1])f([-34+w*.6,11,86],[-31+w*.65,15,86],.2,_e);function _(w,A,B,G){for(let et=0;et<G;et++){let rt=it(Xn,0,0,0,.53,.58,.51,r,.21);es.push(wt=>{let Tt=(et/G+wt*.41)%1;rt.position.set(w+Math.sin(et*4)*G*.28+Math.sin(wt+et)*.52,A+Tt*3,B+Math.cos(et)),rt.scale.setScalar(.12+Math.sin(Tt*Math.PI)*.92)})}}_(-35,11.2,86,6),t(-35,1,92,20,1.9,1.6,_e);for(let w=-2;w<=2;w++)p(-35+w*3.6,.78,90,.76,1.56,e),v(n,-35+w*3.6,2.18,92,.51);t(-35,1,112,21,1.6,3,s),t(-35,1.85,112,21.4,.19,2.96,vt);let F=[16749394,14430794,16763968,16750198,En,10014266,8365158];for(let w=0;w<14;w++){let A=Rt(Xn,0,2.12,0);u(A,0,0,0,.79,.19,F[(w+3)%7]),it(A,0,.25,0,1,.38,.61,r,.16),it(A,0,.51,0,1.22,.23,.71,F[w%7]),Yh.push(A),es.push(B=>{let G=(B*.06+w/14)%1;A.position.x=-35+9.6*(1-4*Math.abs(G-.5)),A.position.z=112+(G>.5?-.81:.81)})}for(let w=0;w<4;w++)t(0,.19+w*.29,87,18-w,.45,10-w,10789015);g(0,85,"\u958B\u904B\u795E\u793E",e),d(0,90,16,4.6),y(0,8,84,11),h(0,7.6,89,8,2,"\u958B\u904B\u795E\u793E");for(let w of[-1,1])t(w*9,1.24,91,1.2,2.5,1.2,I()),c(w*9,2.83,91),t(w*9,3.6,91,2,.42,2,i);function I(){return 9012864}p(35,.06,89,8,.21,5749183,30);for(let w=0;w<23;w++){let A=w*Ve/23;t(35+9*Math.sin(A),.47,89+6*Math.cos(A),2.7,1.52+.6*Math.sin(5*A),2.2,9015442,.47)}t(35,.36,89,17,.36,11,7852747,.17),_(35,1.6,89,20);for(let w=0;w<5;w++)t(33+w,2,82,1.4,4.6,3,6842205),t(33+w,2.2,83.7,.96,4.2,.63,10152156);y(43,4,84,6),t(43,2,84,6,4,5,s),h(43,3,86.8,4,2,"\u3086 \u2668"),m(-7,105,7),m(6,105,6),p(0,.13,105,5.5,.31,4431290);for(let w=-6;w<=6;w++){let A=1.5-w*w*.033;t(w,A,105,.98,.3,3,_e);for(let B of[-1,1])t(w,A+.67,105+1.4*B,1.08,.23,.21,e)}for(let w=-2;w<=2;w++)t(w*3,.23,111,2.96,.13,5,w%2?r:15237746);for(let w of[-1,1])t(w*9,.6,111,3,.4,1,_e),t(w*9,1,110.5,3,1,.22,s);t(35,.47,109,22,.93,10,s),y(35,6,104,22);for(let w of[-1,1])t(35+w*10,3,104,.6,6,.6,e);for(let w=-5;w<=5;w++)c(35+w*1.82,4.93,106);h(35,7,108,11,2,"\u592A\u9F13\u796D\u308A");for(let w=0;w<4;w++){let A=Rt(Xn,35+(w-1.5)*4,2.2,111);xd.push(A),u(A,0,0,0,1.44,1.97,e),u(A,0,1,0,1.49,.18,r);for(let B=0;B<12;B++)it(A,1.39*Math.cos(B*Ve/12),1.1,1.39*Math.sin(B*Ve/12),.14,.13,.14,vt)}p(35,.27,129,9,.58,s,40),p(35,.61,129,8,.17,ut,40),p(35,.74,129,7.53,.15,14791793,40);for(let w of[-1,1]){for(let A=0;A<3;A++)t(35+w*(9+A),1+A*.55,129,1,1+A,11,i);h(35+w*9,4,126,2,5,"\u52DD","#9b2924")}for(let w=0;w<5;w++){let A=-43+w*4;t(A,2,129,3.6,4,2,F[w]),t(A,2.8,130,3.2,2,.16,i);for(let B=-1;B<=1;B++)p(A+B,2.6+.52*Math.cos(B+w),130.1,.47,.83,F[(B+w+4)%7],8);t(A,1.18,130.21,1.45,.38,.47,r),t(A,.46,130,1.88,.51,.25,vt)}h(0,5,129,16,2.5,"\u65B0\u5E79\u7DDA \u2022 EXPRESS","#20355b");for(let w of[-1,1])t(w*7,2.5,129,.35,5,.36,i);t(0,.35,133,25,.61,7,10331306);let U=new ts([[0,136],[39,136],[50,134],[54,126],[54,89],[51,81],[42,79],[0,79],[-42,79],[-51,81],[-54,89],[-54,126],[-50,134],[-39,136]].map(([w,A])=>re(w,0,A)),!0);for(let w=0;w<240;w++){let A=U.getPointAt(w/240),B=U.getPointAt((w+1)/240),G=B.clone().sub(A).normalize(),et=A.z<83?4.8:Math.max(.47,4.8-Math.max(0,A.z-83)*.14);t(A.x,et,A.z,1.61,.31,3.52,vt,0).rotation.y=Math.atan2(-G.z,G.x),w%5===0&&et>1&&Math.abs(A.x-13.5)>3&&t(A.x,et/2,A.z,.58,et,.76,i);for(let rt of[-1,1])t(A.x+rt*G.z,et+.2,A.z-rt*G.x,1.61,.14,.14,11712955,0).rotation.y=Math.atan2(-G.z,G.x)}for(let w=0;w<4;w++){let A=Rt(Xn,0,0,0);Vo.push(A),it(A,0,.73,0,6.48,1.19,3.24,16055292,.34),it(A,0,.61,1.62,6.42,.3,.07,1857431),it(A,0,1.82,-1.36,6.4,1.84,.4,13888500);for(let B of[-1,1])it(A,B*1.55,1.9,-1.16,2.5,1.25,.08,i).material=l;if(!w)for(let B=0;B<6;B++)it(A,3.5+B*.57,1.21-B*.122,0,.87,2.1-B*.28,3.2-.32*B,B===1?i:16252927,.24)}yd=w=>Vo.forEach((A,B)=>{let G=(1+w+(1.5-B)*6.68/U.getLength())%1,et=U.getPointAt(G),rt=U.getTangentAt(G);A.position.set(et.x,Math.max(.47,4.8-Math.max(0,et.z-83)*.14)+.28,et.z),A.rotation.y=Math.atan2(-rt.z,rt.x)});let H=Vo.slice(0,3).map(w=>{let A=w.clone();Xn.add(A),it(A,0,1.43,0,6.42,.21,3.21,2521750);for(let B=-2;B<=2;B++)it(A,B*1.17,1.55,0,.84,.12,1.95,2705250);return A}),b=new ts([[0,140],[41,140],[53,138],[58,127],[58,88],[54,77],[42,75],[0,75],[-42,75],[-54,77],[-58,88],[-58,127],[-53,138],[-41,140]].map(([w,A])=>re(w,0,A)),!0),M=w=>Math.max(.47,4.8-Math.max(0,w-83)*.14),L=b.getLength();for(let w=0;w<216;w++){let A=b.getPointAt(w/216),B=b.getTangentAt(w/216),G=M(A.z);t(A.x,G,A.z,L/216+.12,.29,3.15,3687510,0).rotation.y=Math.atan2(-B.z,B.x);for(let et of[-1,1])t(A.x+et*B.z,G+.18,A.z-et*B.x,L/216+.12,.11,.11,12110024,0).rotation.y=Math.atan2(-B.z,B.x);w%6===0&&G>1&&Math.abs(A.x-13.5)>3&&t(A.x,G/2,A.z,.52,G,.7,i)}es.push(()=>H.forEach((w,A)=>{let B=(1-en()%46e3/46e3+A*6.68/L)%1,G=b.getPointAt(B),et=b.getTangentAt(B);w.position.set(G.x,M(G.z)+.28,G.z),w.rotation.y=Math.atan2(et.z,-et.x)}));for(let w of[-1,1]){let A=w*7.8;p(A,.17,107.5,3.25,.34,3771029,24);for(let B=0;B<9;B++)t(A+3.17*Math.sin(B*Ve/9),.37,107.5+3.1*Math.cos(B*Ve/9),1.24,.51,1.25,8886151,.22);for(let B=0;B<3;B++){let G=Rt(Xn,0,0,0);it(G,0,0,0,1.06,.24,.48,r,.1),it(G,.18,.12,0,.43,.13,.41,B===2?Ot:e),it(G,-.61,0,0,.36,.14,.63,e,.06);let et=it(Xn,0,0,0,.18,.14,.18,Ot);es.push(rt=>{let wt=(en()-Math.max(0,...(Qe.picnic.room?.seats||[]).map(le=>le.feed||0)))/1e3,Tt=rt*.8+B*2.1,kt=wt<5?1.9-1.3*Math.sin(wt*Math.PI/5):1.9;G.position.set(A+Math.sin(Tt)*kt,.48,107.5+Math.cos(Tt)*kt),G.rotation.y=Tt,et.visible=wt<4,et.position.set(A+B*.42-.45,.64+Math.max(0,2-wt*3),107.4)})}t(w*5,.47,111,2.3,.62,1.57,_e);for(let B=-1;B<=1;B++)p(w*5+B*.62,.92,111,.3,.37,[8558436,r,15238040][B+1])}let j=[];for(let w=0;w<100;w++)j.push(it(Xn,0,0,0,.32,.14,.22,w%2?16746421:16769007));es.push(w=>{let A=en()<dl;j.forEach((B,G)=>{if(B.visible=G<(A?io==="Low"?40:100:14),!B.visible)return;let et=(G*.341+w*.24)%1;B.position.set(-12+(G*7.24+et*(A?16:5))%24,9*(1-et),104+G%10),B.rotation.z=7*et+G}),l.color.setHex(Zh?16757051:16768926)});for(let[w,A]of[[-35,86],[-35,106],[-35,126],[0,85],[35,104]]){for(let B=-4;B<=4;B++)if(Math.abs(B)>2){let G=w+B*2.09;t(G,4.42,A+3.9,.84,1.59,.85,e,.28),t(G,4.42,A+4.36,.19,1.1,.07,r);for(let et of[-1,1])t(G,4.42+et*.77,A+3.9,.72,.15,.74,vt)}for(let B=-9;B<=9;B++)t(w+B,6.26,A+3.25,.16,.23,.6,5398907)}t(-35,8.72,106,7.2,1.85,3.4,r,.65),t(-35,9.93,106,8.7,.92,3.9,15558216,.38);for(let w=-3;w<=3;w++)t(-35+w,10.43,106,.25,.08,3.89,16759946).rotation.y=.21;t(-35,9.45,106,1.51,2.3,4.03,1980722);for(let w=-1;w<=1;w++)p(-35+3*w,8.94,126,1.52,1.7,F[w+2],12,1.65),p(-35+3*w,10.13,126,1.64,1,r,12,.92),p(-35+3*w,9.69,126,1.72,.2,i);for(let w of[-1,1]){t(35+w*6,3.5,123,.16,7,.16,s),t(35+w*6,6,123,3.32,2.2,.12,r),p(35+w*6,6,123.12,.77,.18,e).rotation.x=Math.PI/2;for(let A=0;A<5;A++)t(35+w*10,2.15,125+A*2,1.1,.3,1.35,A%2?e:r);for(let A=0;A<3;A++){let B=35+w*(4+A*1.1);t(B,1.26,83,.81,2.5+Math.sin(A*5),.88,En)}for(let A of[93,113,133])for(let B of[13,22,48]){t(B*w,.44,A,2,.8,1.61,5604949,.3);for(let G=-1;G<=1;G++)t(B*w+G*.61,1,A+.3*Math.sin(G),.58,.52,.61,G?16759980:r,.18)}}for(let w=0;w<4;w++){let A=new Ge(Wo.jpRipple??=new er(1,.046,4,24),pn[r]);Xn.add(A),A.rotation.x=Math.PI/2,A.position.set(30+w*3,.61,87+w%2*4),es.push(B=>A.scale.setScalar(.45+1.28*((B*.46+w*.34)%1)))}for(let w of[30,40]){let A=Rt(Xn,w,8,110);for(let B=0;B<18;B++){let G=B*Ve/18;it(A,Math.sin(G)*3,Math.cos(G)*3,0,.2,.62,.22,[Ot,r,16736377][B%3]).rotation.z=-G}es.push(B=>{let G=Qe.taiko.room?.seats.find(et=>et.beats>=8)?.until;A.visible=!!G&&en()<G,A.visible&&(A.scale.setScalar(tn?1:.14+(B+w*.015)%1),A.rotation.z=B*.3)})}oo(n)}oo(jn);function dr(){for(let n of ao)window.positionRide?.(n)||Zn(n.node,n.x,n.y,n.z)}function Tn(n){if(window.changeZone?.(n),n===12)return sn<.95?on(0,-64,33,!0):on(0,-62,Math.max(104,sn*51),!0);if(n>=6)return on(...{6:[-136,-32,68],7:[-307,7,78],8:[-222,-29,98],9:[-242,7,78],10:[-308,-28,68],11:[-190,5,65]}[n]);if(n===5)return on(-136,-3.8,Math.max(83,sn*33),!document.body.classList.contains("mobileWorld"));if(n===4)return on(135,-30,68);on(n===3?136:n===2?0:n*68,n===2?-30:-1,n===2?86:68)}function _d(){for(let n of Bi)n(window.parkTime?.()??di);for(let n of Mn)if(n.ride?.g){let t=n.ride.g.getWorldPosition(new Y);n.x=t.x,n.z=t.z,n.height=t.y+n.ride.h}window.drawLanding?.()}dr();var Sn=[],Oi=(n,t)=>n+","+t,zi=new Map,Is=n=>n[Math.floor(Math.random()*n.length)],Ln=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);for(let n=-168;n<=168;n+=1.5)for(let t=-25.5;t<=(Math.abs(n)<=55.5?141:72);t+=1.5){let i=Math.abs(n-13.5)<=1.5&&t>=33&&t<=60||t>=58.5&&t<76.5&&Math.abs(n-13.5)<=1.5||t>=76.5&&Math.abs(n)<=55.5;if(n<-101&&t>42||Math.abs(n+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let s=Math.abs(n-135)<=1.5&&t>=33&&t<=57;if(n>101&&Math.abs(t)<3.5&&Math.abs(n-136)>2&&n>107||n>=-101&&t>ls(n)-1&&!i&&!s&&!(n>=106&&t>=Math.max(55.5,Ds(n)+7.5))||t<76.5&&[...na,-102].some(a=>Math.abs(n-a)<3.7)&&Math.abs(t)>1.5&&Math.abs(t-31.5)>1.5&&Math.abs(t+25.5)>1.5||hd.some(([a,o,l,c])=>Math.abs(n-a)<l+.87&&Math.abs(t-o)<c+.87))continue;let r={x:n,z:t};Sn.push(r),zi.set(Oi(n,t),r)}for(let n=-340.5;n<-168;n+=1.5)for(let t of[22.5,24,25.5,27]){if(Math.abs(n+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let e={x:n,z:t};Sn.push(e),zi.set(Oi(n,t),e)}for(let[n,t]of[[-328.5,19.5],[-306,19.5],[-285,19.5],[-241.5,19.5],[-202.5,19.5],[-190.5,19.5],[-177,19.5],[-307.5,31.5],[-222,31.5]])for(let e=-1;e<=1;e++)for(let i=t;i<22.5||i>27;i+=i<22.5?1.5:-1.5){let s={x:n+e*1.5,z:i};Sn.push(s),zi.set(Oi(s.x,i),s)}for(let n=-25.5;n<22.5;n+=1.5){let t={x:-210,z:n};Sn.push(t),zi.set(Oi(t.x,t.z),t)}for(let n=-208.5;n<=-174;n+=1.5){let t={x:n,z:-3};Sn.push(t),zi.set(Oi(t.x,t.z),t)}for(let n of Sn)n.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([t,e])=>zi.get(Oi(n.x+t,n.z+e))).filter(Boolean);function y2(n){return n.x===13.5&&n.z>=33&&n.z<105||(n.z===126||n.z===94.5||Math.abs(Math.abs(n.x)-35)<1&&n.z>94)&&Math.abs(n.x)<56}function of(n,t){if(!t||n===t)return[];let e=new Map([[n,null]]),i=new Map([[n,0]]),s=[{c:n,f:0}],r=new Set,a=t.x>n.x;for(;s.length;){let l=0;for(let h=1;h<s.length;h++)s[h].f<s[l].f&&(l=h);let c=s[l].c;if(s[l]=s.at(-1),s.pop(),c===t)break;if(!r.has(c)){r.add(c);for(let h of c.links){if(r.has(h)||h.owner||h.station?.owner&&h!==t)continue;let f=Math.abs(h.x)>32,u=Math.abs(h.z)<=1.5,p=h.z>28&&(Math.abs(h.z-ls(h.x)+1.6)<1.4||[51,62,84,93].some(g=>Math.abs(h.x-g)<1.1&&h.z>=0)),m=y2(h)||Math.abs(h.x+135.75)<1&&h.z>0||Math.abs(h.z-31.5)<=1.5||Math.abs(h.z+25.5)<=1.5||h.x<-145&&Math.abs(h.z-25.5)<=1.5||u||p||f&&Math.abs(Math.abs(h.x)-68)<2,y=i.get(c)+(m?1:f?1.7:1.24);u&&h.x!==c.x&&h.z!==(a?1.5:-1.5)&&(y+=.22),e.get(c)&&e.get(c).x!==h.x&&e.get(c).z!==h.z&&(y+=.41),h.station&&h!==t&&(y+=2),!(y>=(i.get(h)??1/0))&&(i.set(h,y),e.set(h,c),s.push({c:h,f:y+(Math.abs(h.x-t.x)+Math.abs(h.z-t.z))/1.5}))}}}let o=[];if(e.has(t))for(let l=t;l!==n;l=e.get(l))o.unshift(l);return o}var _2=ef.map(([n,t,e])=>({title:n,cells:Sn.filter(i=>Ln(i,{x:t,z:e})<6)})),Mn=[];function to(n,t,e,i,s,r=.65,a=0){let o=Sn.filter(c=>!c.station).sort((c,h)=>Ln(c,{x:i,z:s})-Ln(h,{x:i,z:s}))[0];if(!o||Ln(o,{x:i,z:s})>2)return;let l={x:n,z:t,kind:e,gate:o,height:r,angle:a};o.station=l,Mn.push(l)}for(let n of dd)to(n.x,n.z+1,"sleep",n.x+3,n.z,1.54);for(let[n,t]of[[15,22.5],[21,22.5],[18,25.5],[24,25.5]])to(n,t,n===21||n===24?"sing":"dance",n,t,.13);for(let[n,t,e]of nf){if(n==="sofa")for(let i of[-2,0,2])to(t+i,e+.54,"sit",t+i,e+1.8,.74);if(n==="table")for(let i of[-2,0,2])for(let s of[-1,1])to(t+i,e+s*1.9,"sit",t+i,e+s*3.65,.61,s>0?Math.PI:0);if(n==="desk")for(let i of[-1,1]){let s=t+i;zt(s,.36,e+1.55,.96,.7,.92,lr,.12),to(s,e+1.55,"sit",s,e+2.7,.53,Math.PI)}}for(let n of[-7.5,-4.5,-1.5,1.5,4.5,7.5])zt(n,.4,26.8,1,.8,.9,lr),to(n,26.8,"sit",n,27,.57,Math.PI);for(let n of ea){let t=Sn.filter(i=>!i.station&&fl(i.x)===fl(n.x)).sort((i,s)=>Ln(i,n)-Ln(s,n))[0],e={kind:n.kind,ride:n,gate:t,x:n.bench?.[0]??n.x,z:n.bench?.[1]??n.z,height:1,angle:0};Mn.push(e),t.station=e}_d();function af(n,t){n.seat=t,t.owner=n}function ss(n){n.boarded=!1,n.seat&&(n.seat.owner=null,n.seat=null)}function vl(n){n.manual&&!mn&&rs(n.name+" \xB7 Arrived"),n.action=n.seat?.kind||(n.cell.x>11&&n.cell.x<27&&n.cell.z>=21&&n.cell.z<28?Is(["dance","sing"]):"idle"),n.wait=n.manual?300:(n.action==="sit"?90:30)+Math.random()*65,n.manual=null,n.angle=n.seat?.angle??Math.random()-.5,n.goal=null}var v2=()=>$e.filter(n=>n.next||n.path.length).length;function M2(n){if(v2()>=7){n.wait=2+Math.random()*6;return}let t=Mn.filter(o=>!o.ride?.g&&!o.owner&&!o.gate.owner),e=t.filter(o=>o.kind!=="sit"),i=Is(Math.random()<.6&&e.length?e:t),s=Math.random()<.53,r=Is([0,1,2,3,5,4,6]),a=s?Is(Sn.filter(o=>vd(o,r))):i?i.gate:Is(Is(_2).cells);if(a){if(n.path=of(n.cell,a),!n.path.length){n.wait=2+Math.random()*7;return}i&&!s&&af(n,i),n.goal=a}}function qo(n,t){let e=n.root.position,i=n.phase+di*(n.i%3*.34+2.9),s=n.seat,r=n.action,a=r==="pool",o=r==="sleep",l=r==="dance",c=r==="sing",h=r==="sit"||r!=="idle"&&!!s?.ride;(r==="tuk"||r==="dino")&&s?.ride?.g&&(n.angle=Math.PI/2+(r==="dino"?Bo:s.ride.g.parent).rotation.y);let f=n.body,u=s?.ride?1:Math.min(1,t*4),p=n.next?(f.userData.shoe===19?.19:.49)*Math.sin(n.phase):0;r==="idle"&&!n.leaving&&(e.y=Si(e.x,e.z)),s&&r!=="idle"&&!n.next&&!n.path.length&&e.lerp(new Y(s.x,s.height,s.z),u),f.rotation.x+=((a?1.24*Math.cos(di*.54+n.i):o?-Math.PI/2:0)-f.rotation.x)*u,f.rotation.y+=Math.atan2(Math.sin(n.angle-f.rotation.y),Math.cos(n.angle-f.rotation.y))*u,f.rotation.z=l?.24*Math.sin(i):c?.08*Math.sin(i):0,n.poseY=f.position.y=l?.32*Math.abs(Math.sin(i)):o?.025*Math.sin(i):Math.abs(p)*.12;for(let y=0;y<2;y++){let g=y?1:-1;n.legs[y].rotation.x=a?.28*g*Math.sin(i*3):h?-1.46:l?.48*Math.sin(i)*g:p*g,n.arms[y].rotation.x=a?i*2+y*Math.PI:c&&y?-1.96:h?-.54+.14*Math.sin(i):l?-.72:-p*g,n.arms[y].rotation.z=l?g*(1.44+.97*Math.sin(i+g)):0}n.wave>performance.now()&&(n.arms[1].rotation.z=2.3+.42*Math.sin(performance.now()/90));let m=o?"Z\u1DBB \u1DBB":c?"\u266B":l?"\u266A":"";n.icon.textContent!==m&&(n.icon.textContent=m),m&&Zn(n.icon,e.x+1.15,e.y+(o?1:1.96)+.22*Math.sin(i),e.z)}function b2(n,t){n.manual&&n.cell.witch&&(t*=2.3);let e=n.root.position;if(mn===n){n.seat?.ride&&qo(n,t);return}if(n.wait-=t,n.leaving)n.seat?.ride&&e.set(n.cell.x,.09,n.cell.z),e.lerp(new Y(n.cell.x,.09,n.cell.z),Math.min(1,t*4)),Ln(e,n.cell)<.05&&(n.leaving=!1,ss(n),n.wait=n.manual?0:4+Math.random()*14);else if(n.wait<=0)if(n.action!=="idle")n.action="idle",n.leaving=!0;else{if(!n.next&&!n.path.length&&(n.manual?Rd(n):M2(n)),!n.next&&n.path.length){let i=n.path.shift();i.owner||i.station?.owner&&i.station.owner!==n?(n.path=of(n.cell,n.goal),n.path.length||(ss(n),n.wait=n.manual?1:4+Math.random()*10)):(n.next=i,i.owner=n)}if(n.next){let i=n.next,s=Ln(i,e),r=Math.min(1,t*(n.manual?6.5:n.speed)/Math.max(s,.001));n.angle=Math.atan2(i.x-e.x,i.z-e.z),e.x+=(i.x-e.x)*r,e.z+=(i.z-e.z)*r,n.phase+=t*n.speed*4,r===1&&(n.cell.owner=null,n.cell=i,n.next=null,n.path.length||(n.manual&&!n.goal?n.wait=0:vl(n)))}}qo(n,t)}var Ns=window.hubData.profiles.length?window.hubData.profiles:Array.from({length:54},(n,t)=>({name:"",look:t})),rr=Mn.filter((n,t)=>n.ride?n.kind==="bench"?t%3===0:!1:n.kind==="sit"?t%3===0:t%2===0);function vd(n,t){return n.witch||n.station||n.owner||na.some(e=>Math.abs(n.x-e)<5)||Math.abs(n.x-135)<3&&n.z>32&&n.z<58?!1:[Math.abs(n.x)<29&&n.z<26,n.x<-39&&n.x>-99&&n.z<27,n.x>39&&n.x<99&&n.z<27,n.x>105&&Math.abs(n.z)>4&&n.z<30,n.z>=31&&Math.abs(n.x)<91,n.x>106&&n.z>57,n.x<-107&&n.x>=-168&&n.z<26][t]}for(let n=rr.length-1;n>0;n--){let t=Math.floor(Math.random()*(n+1));[rr[n],rr[t]]=[rr[t],rr[n]]}for(let[n,t]of Ns.entries())Md(n,t);function Md(n,t){let e=Sn.filter(o=>vd(o,[0,3,2,4,1,5,2,6][n%8])),i=Is(e);if(!i)return;for(let o=0;o<26;o++){let l=Is(e);if($e.every(c=>Math.hypot(c.cell.x-l.x,(c.cell.z-l.z)*.7)>3)){i=l;break}}let s=n>=8&&n<8+rr.length?rr[n-8]:null;s&&(i=s.gate),n2(t.name||"",n);let r=$e.at(-1);r.body.scale.setScalar(t.manager?1.78:1.5),r.root.position.set(i.x,.09,i.z),i.owner=r,Object.assign(r,{cell:i,home:i,wait:n<6?n*2:12+Math.random()*95,path:[],speed:.88+Math.random()*.88,angle:Math.random()-.5,phase:Math.random()*6,profile:t}),r.action="idle",r.icon=add(pe,"span","","activity"),s&&(af(r,s),vl(r),r.wait=s.kind==="sit"?40+Math.random()*135:22+Math.random()*70,qo(r,1)),r.tag.tabIndex=-1;let a=r.hit=add(pe,"button","","hit"+(t.scale>1?" big":""));a.setAttribute("aria-label",t.name||"Office character"),a.onclick=r.tag.onclick=()=>E2(r),a.onfocus=a.onpointerenter=()=>{t.name&&r.tag.classList.add("active")},a.onblur=a.onpointerleave=()=>r.tag.classList.remove("active")}var Dn=matchMedia("(prefers-reduced-motion: reduce)").matches,lo=!0,Bh=0;function nn(n){l2(n),window.rideLens?.(n),window.animateZone?.(n),n&&as(n),window.japanTick?.(n),window.twTick?.(n),window.witchFrame?.(n),_d();for(let t of $e){t.liveGate?t.root.position.set(t.liveGate.x,.15,t.liveGate.z):t.sharedSeat?qo(t,n):n&&!t.play&&!t.parked&&b2(t,n),window.animatePlayer?.(t,n),window.dressTick&&window.dressTick(t),window.jpPose?.(t),window.twPose?.(t),window.witchPose?.(t,n);let{x:e,y:i,z:s}=t.root.position,[r,a]=ui(e,i,s),o=!t.root.visible||r<0||r>100||a<0||a>105;t.hit.hidden=t.tag.hidden=t.icon.hidden=o,!o&&(Zn(t.hit,e,i,s),Zn(t.tag,e,i+(t.action==="sleep"&&!t.play?1.85:(t.body.userData.rabbit?3.97:2.58)*t.body.scale.x+t.body.position.y),s))}mn?(Ls.visible=!0,Ls.position.copy(mn.root.position),Ls.position.y+=.12):Ls.visible=!1,pe.route&&pe.route(),wd(),Qo.render(Ee,be),window.newYearFrame?.(n)}function bd(n){requestAnimationFrame(bd),!(!lo||Dn||document.hidden||n-Bh<(window.frameMS||50))&&(nn(Math.min(.12,(n-Bh)/1e3)),Bh=n)}new IntersectionObserver(([n])=>lo=n.isIntersecting).observe($t);Qo.setSize(innerWidth<700?1536:2048,innerWidth<700?768:1024,!1);var w2=new Za(.63,18),S2=new Fn({color:4666142,transparent:!0,opacity:.19,depthWrite:!1});for(let n of $e){let t=new Ge(w2,S2);t.rotation.x=-Math.PI/2,t.position.y=.018,t.scale.setScalar(n.body.scale.x*.92),n.root.add(t)}var Ls=new Ge(new $a(.89,1.19,36),new Fn({color:16764967,side:ti,depthTest:!1,transparent:!0,opacity:.95}));Ls.rotation.x=-Math.PI/2;Ls.renderOrder=100;Ee.add(Ls);pe.classList.add("labels");var pl=0;function wd(){if(!pe.classList.contains("labels")||performance.now()-pl<110)return;pl=performance.now();let n=pe.clientWidth,t=pe.clientHeight,e=[],i=$e.filter(s=>!s.tag.hidden).map(s=>({a:s,x:parseFloat(s.tag.style.left)*n/100,y:parseFloat(s.tag.style.top)*t/100,w:s.tag.offsetWidth,h:s.tag.offsetHeight}));for(let{a:s,x:r,y:a,w:o,h:l}of i.sort((c,h)=>c.y-h.y)){let c=Math.max(1,Math.min(n-o-1,r-o/2)),h=Math.max(1,a-l),f=1/0;for(let u of[0,-1,1,-2,2,-3,3,-4,4])for(let p of[0,-.52,.52,-1,1]){let m=Math.max(1,Math.min(n-o-1,r-o/2+p*o)),y=Math.max(1,Math.min(t-l-1,a-l+u*(l+2))),g=Math.abs(m+o/2-r)+Math.abs(y+l-a)*1.4;g>=f||(e.some(d=>m<d.r+1&&m+o>d.l-1&&y<d.b+1&&y+l>d.t-1)&&(g+=3e3),i.some(d=>d.x>m-n*.008&&d.x<m+o+n*.008&&d.y+n*.008>y&&d.y+n*.008<y+l)&&(g+=80),g<f&&(c=m,h=y,f=g))}e.push({l:c,t:h,r:c+o,b:h+l}),s.tag.style.transform="translate("+(c-r)+"px,"+(h-a)+"px)"}}nn(0);requestAnimationFrame(bd);var ni=se("stage"),zs=se("dept");if(!Ns.some(n=>n.name))for(let n of["find","names","dept"])se(n).hidden=!0;var Ce=0,Ye=-1,de=1,sn=2,wn=null,Li=!0,Yo=0,Vh=(n,t)=>Math.max(-Math.max(0,t),Math.min(Math.max(0,t),n)),Sd={left:-342,right:170,top:26,bottom:-86.8};function lf(){let{left:n,right:t,top:e,bottom:i}=Sd;return 68/Math.min(t-n,(e-i)*sn)}function kn(n=!0){de=Math.max(lf(),de);let t=68/de,e=t/sn,{left:i,right:s,top:r,bottom:a}=Sd;Ce=Math.max(i+t/2,Math.min(s-t/2,Ce));let o=a-27*Math.min(1,Math.max(0,(Math.abs(Ce)-52)/17),Math.max(0,(Ce+305)/23));Ye=Math.max(o+e/2,Math.min(r-e/2,Ye)),window.loadZones?.(Ce,t),Object.assign(be,{left:Ce-t/2,right:Ce+t/2,top:Ye+e/2,bottom:Ye-e/2}),be.updateProjectionMatrix(),dr(),pl=-200,pe.style.setProperty("--unit",$t.clientWidth/t+"px"),pe.classList.toggle("far",t>108);let l=Math.abs(Ce)<59&&Ye<-44?12:Ce<-170?Ye<-15?Ce<-274?10:8:Ce<-274?7:Ce<-209?9:11:Ce<-102&&Ye<-21?6:Ye<-19?Ce>102?4:2:Ce>102?3:Ce<-102?5:fl(Ce);for(let c of document.querySelectorAll("[data-zone]"))c.setAttribute("aria-pressed",t<150&&+c.dataset.zone===l);n&&nn(0)}function xn(){window.unhookRide?.(),Yo++,wn=null}function on(n,t,e,i=!1){xn();let s=Yo,r=performance.now(),a=Ce,o=Ye,l=de,c=68/(i?e:document.body.classList.contains("mobileWorld")?Math.min(e,24):Math.min(e,Math.max(24,sn*39)));function h(f){if(s!==Yo)return;let u=Math.min(1,(f-r)/Math.min(1900,500+Math.hypot(n-a,t-o)*10)),p=Dn?1:u*u*(3-2*u);Ce=a+(n-a)*p,Ye=o+(t-o)*p,de=l+(c-l)*p,kn(),p<1&&requestAnimationFrame(h)}h(r)}function Td(){xn(),de=lf(),kn()}function Bs(){let n=innerHeight-(document.body.classList.contains("mobileWorld")?55:0)-se("arcade").offsetHeight-[".districts",".tools",".caption"].reduce((r,a)=>r+ni.querySelector(a).offsetHeight,4),t=$t.clientWidth,e=document.fullscreenElement||ni.classList.contains("expanded")?n:t<760?Math.min(n,innerHeight*.58):t/2;$t.style.height=Math.max(170,e)+"px",e=$t.clientHeight;let i=Math.abs(Ce)>=69&&!wn&&Ye-34/(de*sn)<=-113.7;sn=t/e,i&&(Ye=-113.8+34/(de*sn));let s=Math.min(window.detailRatio||1.55,1900/t,1100/e);Qo.setSize(Math.round(t*s),Math.round(e*s),!1),pe.style.width||(pe.style.width=pe.style.height="100%",de=Math.max(1,68/(35*sn))),typeof window.reframeJapan=="function"&&window.reframeJapan(),kn()}new ResizeObserver(Bs).observe($t);new ResizeObserver(Bs).observe(se("arcade"));window.addEventListener("resize",Bs);Bs();function Ml(n,t=$t.clientWidth/2,e=$t.clientHeight/2){xn();let i=de;de=Math.min(5,Math.max(lf(),n));let s=68/i-68/de;Ce+=s*(t/$t.clientWidth-.5),Ye-=s*(e/$t.clientHeight-.5)/sn,kn()}$t.addEventListener("wheel",n=>{n.preventDefault();let t=$t.getBoundingClientRect();Ml(de*Math.exp(-n.deltaY*.0016),n.clientX-t.left,n.clientY-t.top)},{passive:!1});se("fit").onclick=Td;se("plus").onclick=()=>Ml(de*1.35);se("minus").onclick=()=>Ml(de/1.35);se("names").onclick=()=>se("names").setAttribute("aria-pressed",pe.classList.toggle("labels"));se("names").addEventListener("click",()=>{pl=-200;for(let n of $e)n.tag.style.transform="";wd()});function Ed(){se("pause").textContent=Dn?"Play":"Pause"}Ed();se("pause").onclick=()=>{Dn=!Dn,Ed()};se("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():ni.requestFullscreen?await ni.requestFullscreen():(ni.classList.toggle("expanded"),se("full").textContent=ni.classList.contains("expanded")?"Exit":"Fullscreen"),Bs()};document.onfullscreenchange=()=>{Bs(),se("full").textContent=document.fullscreenElement?"Exit":"Fullscreen"};var is=new Map,Di=!1;$t.onpointerdown=n=>{if(n.target.closest(".twExplore,.jpRow,.jpTitle,.boutique,.rideStrip")){Di=!1;return}if(n.target.closest("#findMeNow,#quitRide")){Di=!1;return}Di=is.size>0,Di&&(qn=null),is.set(n.pointerId,n),n.target.setPointerCapture(n.pointerId)};$t.onpointermove=n=>{let t=is.get(n.pointerId);if(!t)return;let e=n.clientX-t.clientX,i=n.clientY-t.clientY;if(!Di&&Math.hypot(e,i)<4)return;if(Di=!0,qn&&is.size===1){xn();let r=pe.getBoundingClientRect();or.hidden=!1,or.style.left=n.clientX-r.left+"px",or.style.top=n.clientY-r.top+"px",or.textContent=qn.name;return}let s=[...is.values()].find(r=>r!==t);if(s){let r=o=>Math.hypot(o.clientX-s.clientX,o.clientY-s.clientY),a=$t.getBoundingClientRect();Ml(de*r(n)/Math.max(1,r(t)),(n.clientX+s.clientX)/2-a.left,(n.clientY+s.clientY)/2-a.top)}else xn(),Ce-=e*68/de/$t.clientWidth,Ye+=i*68/de/$t.clientWidth,kn();is.set(n.pointerId,n)};$t.onpointerup=$t.onpointercancel=n=>is.delete(n.pointerId);$t.addEventListener("click",n=>{Di&&n.detail&&n.stopPropagation()},!0);function Ad(n){let t=n.root.position;Id(n),on(t.x,-.6*t.z,43),n.hit.focus({preventScroll:!0}),n===fe()&&(n.wave=performance.now()+3200)}function ml(n){window.club.profile(n)}function Cd(){openPanel(),add(content,"h2","Find a colleague");let n=add(content,"input");n.placeholder="Search by name";let t=add(content,"div");t.id="results",n.oninput=()=>{t.replaceChildren();for(let e of $e.filter(i=>i.name&&(!zs.value||i.profile.department===zs.value)&&i.name.toLowerCase().includes(n.value.toLowerCase()))){let i=add(t,"button",e.name);i.onclick=()=>{dialog.close(),Ad(e)}}t.children.length||add(t,"p","No matching published profiles.")},n.oninput(),n.focus()}zs.append(new Option("All departments",""));for(let n of hubData.departments)zs.append(new Option(n,n));zs.onchange=()=>zs.value?Cd():Td();se("find").onclick=Cd;var cr=ni.querySelector(".caption span"),ia="Double-tap to walk \xB7 Drag to teleport \xB7 Drop on a ride to play",Jh;function rs(n){clearTimeout(Jh),cr.textContent=n,Jh=setTimeout(()=>cr.textContent=mn?mn.name+" \xB7 Select a destination":ia,7500)}cr.textContent=ia;function Rd(n){let t=n.manual,e=t.ride,i=Mn.filter(s=>!s.owner&&(!s.gate.owner||s.gate===n.cell)&&(e?s.kind===e:s.ride?!1:Ln(t,s)<(s.kind==="sleep"&&t.z>21&&t.z<28?14:3.4))).sort((s,r)=>Ln(t,s)-Ln(t,r));for(let s of[...i.map(r=>r.gate),...Sn.filter(r=>!r.owner&&!r.station?.owner).sort((r,a)=>Ln(t,r)-Ln(t,a)).slice(0,24)]){let r=Dn?[s]:of(n.cell,s);if(!(!r.length&&s!==n.cell)){t.z>21&&t.z<28&&t.x<-10&&t.x>-30&&!i.includes(s.station)&&rs("Beds are busy. Resting nearby."),e&&!i.includes(s.station)&&rs("No free seat \xB7 heading to the nearest path"),i.includes(s.station)&&af(n,s.station),n.path=r,n.goal=s,r.length||vl(n);return}}n.manual=null,n.wait=5,rs("No clear route. Choose another spot.")}function sa(n,t){if(!n||n!==fe())return;let e=pe.getBoundingClientRect(),i=(t.clientX-e.left)/e.width,s=(t.clientY-e.top)/e.height;if(!t.ride&&!t.dest&&(i<0||i>1||s<0||s>1))return;let r=ui(0,0,0)[1],a=ui(0,0,1)[1];if(t.dest){Ti(),ke("jump","",t.dest);return}let o={x:be.left+i*(be.right-be.left),z:(s*100-r)/(a-r)};if(t.walk){Dn&&se("pause").click(),Ti(),ke("move","",o);return}n.manual=o;let{x:l,z:c}=n.manual;if(!t.ride&&window.dropPlay?.(n,l,c,t)){n.manual=null;return}Math.abs(l+84)<12&&Math.abs(c+6)<5?n.manual.ride="ship":Math.abs(l+52)<12&&Math.abs(c+8)<7?n.manual.ride="coaster":Math.abs(l+83)<9.5&&Math.abs(c-16)<7?n.manual.ride="pool":Math.abs(l+53)<10.5&&Math.abs(c-15)<7.5&&(n.manual.ride="cars"),l>107&&Math.abs(c)<3&&(n.manual.ride="tuk"),Math.abs(l-13.5)>3&&Math.abs(l-135)>3&&c>ls(l)&&c<Ds(l)+6&&(n.manual.ride="boat");let h=Mn.filter(m=>m.ride?.g).map(m=>{let[y,g]=ui(m.x,m.height+.6,m.z);return{s:m,d:Math.hypot(y/100-i,(g/100-s)/sn)*68/de}}).sort((m,y)=>m.d-y.d)[0];h&&h.d<(["boat","tuk"].includes(h.s.kind)?3.5:2.2)&&(n.manual.ride=h.s.kind,n.manual.preferred=h.s),t.ride&&(n.manual.ride=t.ride),n.manual.ride==="boat"&&!n.manual.preferred&&(n.manual.preferred=Mn.filter(m=>m.kind==="boat").sort((m,y)=>Math.abs(m.x-l)-Math.abs(y.x-l))[0]);let f=n.manual.ride,u=n.manual.preferred;if(n.manual=null,Ti(),f)return pi(f,u?Mn.filter(m=>m.kind===f&&m.ride?.g).indexOf(u):void 0);xn();let p=n.pendingDrop={x:l,z:c};ke("jump","",p).finally(()=>{n.pendingDrop===p&&(n.pendingDrop=null)})}function T2(n,t){n.parked=!1,n.manual=t;let e=n.manual.ride;n.wait=0,n.path=[],n.goal=null,n.action==="idle"&&!n.leaving&&ss(n),n===fe()&&(mn=null,xn(),co=n,Li&&(wn=n)),Dn&&(n.next&&(n.next.owner=null,n.next=null),ss(n),n.action="idle",n.leaving=!1,Rd(n),n.goal&&(n.cell.owner=null,n.cell=n.goal,n.cell.owner=n,n.path=[],n.root.position.set(n.cell.x,.09,n.cell.z),vl(n)),qo(n,1),wn&&as(1),nn(0)),cr.textContent===ia&&rs(n.name+" \xB7 "+(e?os[e]:"Destination selected")+(Dn?"":" \xB7 On the way")),nn(0)}document.addEventListener("keydown",n=>{n.key==="Escape"&&(mn=null,$t.classList.remove("choosing"),cr.textContent=ia)});var or=add(pe,"span","","destination"),ed=0,al=null;function Ti(){mn=null,Ls.visible=!1,$t.classList.remove("choosing"),cr.textContent=ia,nn(0)}function E2(n){if(dialog.open)return;if(n!==fe()){Ti(),ml(n);return}let t=performance.now();if(al===n&&t-ed<570){al=null,Ti(),ml(n);return}al=n,ed=t,Id(n),window.focusPlayerGame?.(n)}function Id(n){n===fe()&&(xn(),clearTimeout(Jh),mn=n,$t.classList.add("choosing"),cr.textContent=n.name+" \xB7 Select a destination or press Esc",nn(0))}$t.addEventListener("pointerdown",n=>{qn=is.size===1?$e.find(t=>t===fe()&&(t.hit===n.target||t.tag===n.target)):null,is.size>1&&(or.hidden=!0)});$t.addEventListener("pointerup",n=>{if(or.hidden=!0,qn&&Di){if(gd(n)){qn=null,pi("dino");return}let t=A2(n);if(t!=null){qn=null,pi("boat",t);return}let e=document.elementFromPoint(n.clientX,n.clientY)?.closest("[data-play]");if(e){window.joinPlay(qn,e.dataset.play),qn=null;return}let i=document.elementFromPoint(n.clientX,n.clientY)?.closest(".ride"),s=i&&Object.keys(os).find(r=>i.textContent.startsWith(os[r]));s?Pd(qn,s):sa(qn,n)}qn=null});$t.addEventListener("click",n=>{if(!n.target.closest("button")&&!Di){if(window.pickSushi?.(n))return;gd(n)?pi("dino"):ey(n)}});$t.addEventListener("pointercancel",()=>{qn=null,or.hidden=!0,cf()});var $h=Mn.filter(n=>n.kind==="boat"),jo=$h.filter((n,t)=>t%2===0).map((n,t)=>{let e=add(pe,"span","Board \u2193","boardHere");return e.hidden=!0,e});function cf(){for(let n of jo)n.hidden=!0}function A2(n){let t=1/0,e;for(let i=0;i<jo.length;i++){let s=jo[i];if(s.hidden)continue;let r=s.getBoundingClientRect(),a=Math.hypot(n.clientX-r.x-r.width/2,n.clientY-r.y-r.height/2);a<t&&a<Math.max(43,$t.clientWidth*3.8*de/68)&&(t=a,e=i*2)}return e}window.drawLanding=()=>{if(!qn||!Di){cf();return}for(let n=0;n<jo.length;n++){let t=$h[2*n],e=$h[2*n+1],i=jo[n];i.hidden=!1,Zn(i,(t.x+e.x)/2,t.height+.5,(t.z+e.z)/2)}};$t.addEventListener("pointermove",()=>window.drawLanding());$t.addEventListener("pointerup",cf);document.querySelectorAll("[data-zone]").forEach(n=>n.onclick=()=>Tn(+n.dataset.zone));document.addEventListener("keydown",n=>{n.key==="Escape"&&Ti()});$t.addEventListener("dblclick",n=>{let t=$e.find(e=>e.hit===n.target||e.tag===n.target);t&&!dialog.open&&(Ti(),ml(t))});var os={dino:"Dino Express",tuk:"Tuk-tuk",ship:"Pirate Ship",coaster:"Roller coaster",pool:"Swimming Pool",cars:"Bumper Cars",boat:"River boat"};function Pd(n,t){n===fe()&&bl(t)}function bl(n){pi(n)}for(let n of ao){let t=n.node.textContent==="Chao Phraya"?"boat":Object.keys(os).find(i=>os[i]===n.node.textContent);if(!t)continue;let e=n.node;n.node=add(pe,"button",os[t]+" \u2197","gate ride"),e.remove(),n.node.dataset.ride=t,n.node.onclick=()=>bl(t),t==="boat"&&(n.x=0,n.z=ls(0))}dr();var co=null,hf=[["Little Japan",0,118.5],["Little Taiwan",91.5,103.5],["The Witching World",-97.5,118.5]];function Ld([n,t,e]){let i=fe();if(!i)return on(t,1-e*.6,46);i.liveRoom&&!confirm("Leave your current activity and go to "+n+"?")||sa(i,{dest:{x:t,z:e}})}var ff=[...hf,["Office",0,0],["Shopping District",-136,0],["Coffee Corner",-22,-15],["Swimming Pool","pool"],["Pirate Ship","ship"],["Roller Coaster","coaster"],["Bumper Cars","cars"],["Zoo",59,0],["Chinatown",136,8],["Night Market",135,66],["Tuk-tuk","tuk"],["Riverside",0,35],["River Boat","boat"],["Music Room",18,25.5],["Nap Room",-19.5,24],["Garden Walk",-190.5,-3],["Riverwalk Bridge",-102,31.5],["Shopping Arcade",-135,25.5],["Playground Bridge",-169.5,25.5],["Games Boulevard",-241.5,25.5],["Dino Express","dino"],["Japan Bridge",13.5,45],["Food Street",-35,97],["Festival",35,118.5]];for(let[n,[t]]of ff.entries())se("go").add(new Option(t,n));se("go").onchange=n=>{let t=ff[+n.target.value];if(!t)return;let[,e,i]=t;if(n.target.selectedIndex=0,hf.includes(t))return Ld(t);if(mn=fe(),!mn)return rs("Use your personal link to move");typeof e=="string"?Pd(mn,e):sa(mn,{dest:{x:e,z:i}})};se("follow").onclick=n=>{Li=!Li,wn=Li?mn||co:null,n.target.textContent=Li?"Follow \u2713":"Follow",n.target.setAttribute("aria-pressed",Li),wn&&(Yo++,as(1),nn(0))};function as(n){if(!wn)return;let t=wn.root.position,e=Math.min(1,n*6);Ce+=(t.x-Ce)*e,Ye+=(-.6*t.z+.8*t.y-Ye)*e,de+=(Math.max(de,1)-de)*e,kn(!1)}var Kr=document.createElementNS("http://www.w3.org/2000/svg","svg");Kr.innerHTML='<polyline stroke="#ffc635" stroke-width="4" stroke-dasharray="6 6" fill="none"/><circle r="8" stroke="#ffda55" stroke-width="4" fill="#812b3d"/>';pe.append(Kr);pe.route=()=>{let n=co;if(Kr.style.display=n?.manual?"block":"none",!n?.manual)return;let t=[n.root.position,n.next,...n.path,n.goal||n.manual].filter(Boolean).map(e=>{let[i,s]=ui(e.x,e.y||Si(e.x,e.z)+.1,e.z);return[i*pe.clientWidth/100,s*pe.clientHeight/100]});Kr.firstChild.setAttribute("points",t.join(" ")),Kr.lastChild.setAttribute("cx",t.at(-1)[0]),Kr.lastChild.setAttribute("cy",t.at(-1)[1])};function C2(n,t,e,i,s){let r=e<7?[20,8,13,12,15,7,11][e]:e,a={7:.46,8:.32,9:.36,10:.37,11:.42,12:.22,13:.17,14:.3,19:.23,20:.085}[r]??.14;n.userData.lift=a,n.userData.shoe=r;let o=[16135268,16749603,16770650,5561233,3455742,10447094];for(let l of[-1,1]){let m=function(g,d,x,v,_,F,I,U=.03){return it(h,g,d,x,v,_,F,I,U)},y=function(g,d){let x=g.material.clone();return x.emissive.setHex(d),x.emissiveIntensity=.9,g.material=x,s.push(v=>x.emissiveIntensity=.8+.4*Math.cos(4*v)),g},c=n.children[l===1?2:0];c.children[1].visible=!1;let h=t(c);h.position.x=l*.055;let f=-.6-a,u=r===8?.382:r===11?.5:r===15?.53:.44,p=r===15?.95:r===20?.73:.84;if(r<=10){let g=r===7?.235:.068,d=r===7?.24:.075;if(m(0,-.46,-.11,u,.26,.32,i,.09),m(0,f+(-.48-f)/2,-.17,g,-.48-f,.103,r===9?Ot:vt),m(0,f+.03,-.17,g+.038,.06,.14,Ot),m(0,f+d/2,.34,u+.032,d,.43,r===7?vt:i),m(0,f+d+.075,.32,u,.17,.44,i,.08),m(0,(f+d-.48)/2,.075,u,.125,.51,i).rotation.x=.56,m(0,-.29,-.015,.375,.075,.43,i),r>=9)for(let x=-1;x<=1;x++)y(m(x*.12,f+.28,.41,.107,.129,.13,r===9?Ot:12450815,0),r===9?16762186:10349823).rotation.z=.78}else{let g=r===11?.35:r===14?.23:r===19?.09:.105,d=f+g;if(m(0,f+g/2,.13,u,g,p,r===17?o[4]:r===18?ut:vt,.05),m(0,d+(-.34-d)/2,.11,u,-.34-d,p-.03,i,.09),[11,12,14,19].includes(r)){let x=r===12?.94:r===19?.43:.71;m(0,-.46+x/2,0,.382,x,.446,i),m(0,-.46+x,0,.402,.1,.48,r===12?vt:Ot)}if(r===14||r===13)for(let x=0;x<2;x++)y(m(0,d+x*.15,.13,u+.024,.055,p+.02,x?16730621:4653055),x?16720623:64255);if(r===17)for(let x=0;x<6;x++)m(0,d+.045+x*.053,.13,u+.02,.055,p+.02,o[x]);if(r===15||r===16||r>20){m(0,-.32,.405,u,.355,.39,i,.13);for(let x of[-1,1])m(.103*x,-.31,.607,.065,.086,.05,vt),r!==15&&m(x*.17,-.146,.39,.145,r===21?.42:.16,.14,r===21?i:vt,.065);if(m(0,-.425,.65,r===15?.38:.13,.096,.16,r===15?16740892:vt),r===22)for(let x=-1;x<=1;x++)m(.12*x,-.134,.39,.045,.042,.19,vt)}if(r===18)for(let x=0;x<5;x++)m(Math.sin(x*2)*.148,-.39,.11+x*.18-.31,.37,.36,.36,16121855,.17);if(r===19){h.children.forEach(x=>x.position.y+=.14);for(let x of[-1,1])for(let v of[-1,1])m(x*.18,f+.108,.12+v*.245,.13,.216,.216,Ot,.06)}if([13,19,20].includes(r))for(let x=0;x<3;x++)m(0,-.332,.035+x*.096,.29,.035,.032,r===20?11503702:ut);r===20&&m(0,-.495,.45,.405,.19,.09,2955028,.05)}}}window.cast=$e;var Zt=window.club;function R2(n){n.userData.lift=0,n.userData.shoe=-1;for(let e of[0,2])n.children[e].children[1].visible=!n.children[e].getObjectByName("moonBoot");let t=[];n.traverse(e=>{e.name==="garment"&&t.push(e)});for(let e of t)e.removeFromParent()}function Dd(n,t,e){if(R2(n),n.getObjectByName("moonSkirt")){let u=Object.values(t).filter(Boolean).map(p=>Number((p.base||p.id).slice(1).split("-")[0]));n.getObjectByName("moonBow").visible=!u.includes(0)&&!u.includes(7),n.getObjectByName("moonSkirt").visible=!u.includes(1)&&!u.includes(7),n.getObjectByName("moonPony").visible=!u.includes(6);for(let p of[0,2]){let m=n.children[p];m.getObjectByName("moonBoot").visible=!u.includes(2);for(let y of["moonShaft","moonTrim"])m.getObjectByName(y).visible=!u.includes(2)&&!u.includes(1)&&!u.includes(7);n.children[p+1].getObjectByName("moonCuff").visible=n.getObjectByName("moonBow").visible}}let i=u=>{let p=Rt(u,0,0,0);return p.name="garment",p},s=i(n),r=(...u)=>it(s,...u),a=[],o=n.children.slice(0,4),l=u=>{for(let p of[-1,1]){let m=Rt(s,p*.32,1.1,-.39);for(let y=0;y<6;y++)it(m,p*(.27+y*.14),.04+y*.115,0,.2,1.14-y*.075,.14,y%2?u:16771766).rotation.z=-p*.48;a.push(y=>m.rotation.y=p*(.24+Math.sin(y*4)*.45))}};function c(u){r(0,2.16,0,1.13,.24,.93,u);for(let p=-2;p<=2;p++)r(p*.22,2.34,.38,.14,p%2?.25:.46,.13,u);r(0,2.26,.5,.18,.18,.12,8645119).rotation.z=.78}function h(u,p){for(let m=0;m<4;m++)r(0,.68-p*m/4,0,.82+m*.12,p/4+.04,.64+.09*m,m===3?Ot:u)}function f(u){r(0,.69,-.53,1.2,1.5,.12,u).rotation.x=.19,r(0,1.26,-.35,1.21,.24,.44,Ot)}for(let u of Object.values(t)){if(!u)continue;let[p,m]=(u.base||u.id).slice(1).split("-").map(Number),y=parseInt(u.color.slice(1),16),g=2367530;if(p===0||p===7){r(0,.91,0,.75,.7,.53,y);for(let d of[-1,1])it(i(o[d<0?1:3]),0,-.14,0,.25,m===5?.25:.5,.36,y);if([0,1,4,7].includes(m)||p===7){for(let d of[-1,1])r(d*.12,1.08,.3,.13,.36,.05,m===1?vt:ut).rotation.z=.47*d;r(0,.94,.345,.075,.33,.06,Be),r(0,1.13,.36,.12,.11,.06,Ot).rotation.z=.785;for(let d=0;d<3;d++)r(.12,.68+d*.11,.29,.043,.043,.04,Ot)}if(p===0){if(m===1&&r(0,.47,-.32,.8,.71,.12,y),[3,9,10,11].includes(m)&&h(y,m===11?.36:.65),m===4&&r(-.21,1.05,.31,.19,.07,.05,Ot),(m===2||m===5)&&r(.17,.94,.3,.2,.18,.05,ut),m===6||m===8)for(let d=-2;d<=2;d++)r(.13*d,.9,.3,.064,.62,.05,ut).rotation.z=m===8?.35:0;m>=9&&r(0,.8,.33,.83,.15,.09,15974253)}else{if([0,1,7,10].includes(m)&&f(m===7?Be:y),m<2&&c(Ot),[1,3,9,10].includes(m)&&h(y,.62),m===2&&(r(0,2.11,0,1.47,.23,1,vt),r(0,2.29,0,.84,.33,.72,vt),r(.19,1.58,.45,.28,.25,.1,vt)),m===3)for(let d=0;d<6;d++)r(0,2.14+.13*d,0,1.27-d*.2,.15,1.18-d*.19,y);if(m===4){r(0,2,0,1.15,.5,1.1,En);for(let d=0;d<5;d++)r(0,.7+d*.32,-.49,.26,.32,.46,Ot).rotation.x=.6;r(0,1.78,.55,1,.23,.33,En)}if([5,8].includes(m)&&(r(0,1.7,0,1.17,1.08,1,ut),r(0,1.68,.52,1.04,.63,.15,m===5?3438746:vt),r(0,1.77,.61,.79,.08,.02,9169151)),m===6&&(l(ut),r(0,2.48,0,.86,.08,.65,Ot)),m===9&&r(0,1.59,.47,1,.2,.1,Ot),m===11){for(let d=0;d<6;d++)r(.026*d*d,2+d*.14,0,1-d*.15,.2,.85-d*.1,Ot);r(0,.53,0,1,.84,.78,Ot)}}}else if(p===2)C2(n,i,m,y,a);else if(p===1)if(p===1&&(m===4||m===6))h(y,m===4?.56:.29);else for(let d of[0,2]){let x=i(o[d]),v=p===1&&m>=3?.41:.337;p===1?(it(x,0,m===2?-.1:-.22,0,v,m===2?.29:.51,.41,y),m===5&&it(x,0,-.39,.03,.46,.19,.48,y),m===1&&it(x,0,-.25,.225,.26,.04,.02,ut)):(it(x,0,-.49,.06,.36,.23,.51,y),it(x,0,-.58,.06,.37,m===5?.19:.063,.52,m===2?ut:vt),m===1&&it(x,0,-.65,-.1,.16,.21,.13,y),m===3&&it(x,0,-.31,0,.37,.46,.42,y),m>=2&&it(x,0,-.43,.23,.33,.085,.21,m===6?Ot:ut))}else if(p===3){for(let d of[-1,1])r(d*.23,1.58,.457,.49,.31,.1,y).rotation.z=d*(m%3)*.22,r(.18*d,1.58,.53,.135,.105,.04,vt),[1,2,6].includes(m)&&(r(d*.48,2.09,.1,.32,m===1?.32:.65,.25,y,.12).rotation.z=-d*.34),(m===6||m===0)&&(r(d*.56,1.74,.45,.2,.55,.1,Ot).rotation.z=-d*.62);m===3&&r(0,1.96,0,1.17,.61,1,y),m===4&&r(.13,1.39,.47,.34,.22,.09,y)}else if(p===4||p===5){if(u.slot==="head"&&(m===6?c(Ot):(r(0,2.07,0,m===8?1.65:1.33,.12,1.17,y),r(0,2.27,0,1,.38,.86,y),r(0,2.2,0,1.03,.11,.91,Be))),u.slot==="mask"&&r(0,1.59,.47,1,m===5?.4:.22,.16,g),u.slot==="ears")for(let d of[-1,1])r(d*.56,1.49,0,.18,p===5?.46:.18,.3,y);if(u.slot==="neck"&&r(0,1.14,.33,.26,.21,.07,Ot),u.slot==="hand"){let d=i(o[3]);if(it(d,.22,-.52,.25,.54,.57,.18,y),p===4&&m===5&&(it(d,.45,.18,0,.06,1.86,.06,_e),it(d,.45,1.2,0,1.79,.22,1.38,y)),p===5&&(it(d,.22,-.52,.355,.38,.34,.05,vt),m===0&&it(d,.22,-.79,.55,.8,.08,.61,y),m===3&&it(d,.22,-.52,.43,.28,.28,.2,I2),m===4))for(let x of[-1,1])it(d,.22+x*.31,-.52,.34,.15,.42,.13,Pe)}u.slot==="back"&&(p===4?l(y):r(0,.87,-.47,.83,1,.5,y))}else if(p===6){if(r(0,1.99,0,1.07,.46,.93,y,.16),[0,1,2,6].includes(m))for(let d of[-1,1])r(d*.49,1.55,0,.24,m===2?1.44:.82,.73,y,.11);m===4&&r(0,1.26,.36,.66,.35,.24,y),m===5&&r(0,2.36,0,.22,.74,.9,y)}else if(p===8){if(m===0&&l(Ot),m===1&&c(10939130),m===4&&f(Be),m===2||m===5){let d=Rt(s,1,.48,0);for(let x=0;x<5;x++)it(d,x*.18,.12*Math.sin(x),0,.32,.36,.4,m===2?Ot:ut,.11);it(d,0,.1,.21,.07,.07,.04,vt),a.push(x=>d.position.y=.52+.17*Math.sin(x*3))}if(m===3||m===6){m===6&&f(5787053);for(let d=0;d<9;d++){let x=r(0,0,0,.093,.1,.1,Ot);a.push(v=>x.position.set(Math.sin(v+d)*.89,(v+d*.32)%2.7,.65*Math.cos(v+d)))}}}}return e&&(r(0,2.32,0,.65,.54,.61,Pe),r(0,2.71,0,.27,.28,.26,Ot),r(.81,1.6,0,.036,2.3,.036,ut),r(.81,2.78,0,.62,.77,.6,Be,.25)),a}var I2=12240334,eo=new Co({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});function Ud(){let n=new Ro,t=new Do(16772564,2.2);return t.position.set(-3,6,7),n.add(t,new Lo(16774115,12362390,2.15)),n}function Nd(n,t){let e=n.body.clone();e.position.set(0,0,0),e.scale.setScalar(1),e.rotation.set(0,0,0);for(let i=0;i<4;i++)e.children[i].rotation.set(0,0,0);return Dd(e,t,Zt.born(Zt.uid(n))),e.position.y=e.userData.lift,e}window.paintAvatar=(n,t,e,i)=>{let s=Ud(),r=Nd(t,e);s.add(r),r.rotation.y=-.43;let a=new Es(-1.82,1.82,1.72,-1.72,.1,50);a.position.set(0,2.4,8),a.lookAt(0,1.32,0),r.userData.rabbit&&(a.zoom=.73,a.position.y=3,a.lookAt(0,1.94,0),a.updateProjectionMatrix()),eo.setSize(i*2,i*2,!1),eo.render(s,a);let o=add(n,"canvas","","portrait");o.width=o.height=i*2,o.style.width=i+"px",o.setAttribute("aria-label",t.name),o.getContext("2d").drawImage(eo.domElement,0,0)};window.partyRoom=(n,t,e)=>{for(let i=0;i<t.length;i+=6){let u=function(p){!a.isConnected||!dialog.open||(l.forEach((m,y)=>{let g=Dn||Math.sin(p*46e-5+y*4)<.72;m.position.y=g?.46:.03+m.userData.lift,m.children[0].rotation.x=m.children[2].rotation.x=g?-1.47:0,m.children[3].rotation.z=Dn?0:.3+.31*Math.sin(p*.002+y)}),eo.setSize(960,486,!1),eo.render(s,c),a.getContext("2d").drawImage(eo.domElement,0,0),!Dn&&dialog.open&&setTimeout(()=>u(performance.now()),230))},s=Ud(),r=add(n,"div","","restaurant"),a=add(r,"canvas"),o=t.slice(i,i+6),l=[];a.width=960,a.height=486;let c=new Es(-7,7,3.7,-3.7,.1,60);c.position.set(0,8,14),c.lookAt(0,1.5,0);let h={Beach:Ei,Birthday:10832744,Garden:En}[e.theme]||Be;it(s,0,-.18,0,24,.36,18,12817768),it(s,0,3,-3.6,22,7,.2,h),Un(s,0,3.23,-3.3,5.7,1.1,e.id==="china-2027"?["321 \u70E7\u70E4"]:[e.title],"#52121a","#ffde89");for(let p of[-6,-4,4,6]){it(s,p,3.5,-2.9,.85,1.09,.85,Pe,.3);for(let m of[-1,1])it(s,p,3.5+m*.54,-2.9,.45,.16,.45,Ot)}it(s,0,.86,0,6.6,.25,2.14,8860458,.12);for(let p=-3;p<=3;p++){it(s,p,1,0,.89,.09,1.14,ut,.04);for(let m=-1;m<=1;m++)it(s,p+m*.22,1.13,0,.2,.2,.57,[En,Pe,Ot,_e][(p+3)%4]),p<0&&it(s,p+m*.22,1.15,.3,.032,.04,.8,_e)}o.forEach((p,m)=>{let y=Nd(p,Zt.wardrobe(Zt.uid(p))),g=[-2,0,2,-4.25,4.25,0][m],d=m<3?-1.46:m===5?2:0;y.position.set(g,y.userData.lift,d),y.rotation.y=-g*.18,s.add(y),l.push(y),it(s,g,.3,d,.96,.6,.87,vt)});let f=add(r,"div","","names");for(let p of o)btn(f,p.name,()=>Zt.profile(p));u(0)}};window.greet=(n,t)=>{Ad(n),n.tag.textContent=n.name+" \xB7 "+t,setTimeout(()=>n.tag.textContent=n.name,2600)};se("reset").onclick=()=>{Ti(),Tn(0)};window.dressTick=n=>{if(n.hero){let s=n.body.getObjectByName("moonPony");s&&(s.rotation.z=.014*Math.sin(di*3))}let t=n.profile.giantBadge&&!n.play&&!n.seat&&!n.jpSuit&&!n.twHide;n.profile.giantBadge&&n.hit.classList.toggle("giantHit",!!t);let e=n.action!=="idle"&&!!n.seat,i=t?4.15:e?n.action==="tuk"?1.02:1.22:n.profile.manager?1.78:1.5;window.magicTick?.(n),n.play&&(n.body.position.y=(n.body.userData.lift||0)*i*(n.play.size??1)*(n.magicScale||1)),n.body.scale.setScalar(i*(n.play?.size??1)*(n.magicScale||1)),n.play||(n.body.position.y=(n.poseY||0)+(e||n.action==="sleep"?0:(n.body.userData.lift||0)*n.body.scale.x)),n.fx?.forEach(s=>s(di)),n.envelope&&(n.envelope.hidden=n.hit.hidden,Zn(n.envelope,n.root.position.x+1.4,n.root.position.y+i*2.74,n.root.position.z)),n.bubble&&(n.bubble.hidden=n.hit.hidden||!(n.tag.classList.contains("active")||n===mn),Zn(n.bubble,n.root.position.x,n.root.position.y+i*2.75+.94,n.root.position.z))};window.updateCast=()=>{for(let n of Zt.all("person").reverse()){let t=$e.find(e=>Zt.uid(e)===n.id);if(!t){let e={...n.data,id:n.id,look:Ns.length,scale:1};Ns.push(e),Md(Ns.length-1,e),t=$e.at(-1)}Object.assign(t.profile,n.data),t.name=t.tag.title=t.tag.textContent=n.data.name,t.tag.classList.toggle("manager",n.data.manager),t.tag.classList.toggle("giantBadge",!!n.data.giantBadge),t.hit.setAttribute("aria-label",t.name),[...zs.options].some(e=>e.value===n.data.department)||zs.add(new Option(n.data.department,n.data.department))}for(let n of $e){let t=Zt.uid(n),e=Zt.wardrobe(t),i=Zt.born(t),s=JSON.stringify([e,i]);cd(n,Zt.one("expression",t)?.mood||""),n.lookKey!==s&&(n.fx=Dd(n.body,e,i),n.lookKey=s),t===Zt.current()&&Zt.unread()?(n.envelope??=add(pe,"button","","letter"),n.envelope.textContent="\u2709 "+Zt.unread(),n.envelope.onclick=()=>document.getElementById("mail").click()):(n.envelope?.remove(),n.envelope=null);let r=Zt.one("profile",t)?.status;r?(n.bubble??=add(pe,"span","","bubble"),n.bubble.textContent=r):n.bubble&&(n.bubble.remove(),n.bubble=null)}nn(0)};window.updateCast();window.startClub();function P2(n){let c=(d,x,v,_,F,I,U)=>it(n,d,x,v,_,F,I,U,0),h=(d,x,v,_,F,I=.022)=>c(d,I-.04,x,v,.08,_,F);function f(d,x,v=4,_=5603152){h(d+.38,x+.4,2.75,2.35,6849873,.076),c(d,v*.43,x,.52,v*.86,.56,_e),c(d,v*.77,x,2.85,1.75,2.65,_),c(d-.42,v*.77+1.19,x-.16,1.95,.85,1.86,_===3563083?5603152:9154130),c(d+.98,v*.77+.76,x+.55,1.2,.69,1.33,_)}function u(d,x,v,_=!1,F=12801097){c(d,.24,x,_?1.24:v,.42,_?v:1.24,12155220),c(d,.58,x,_?1.12:v-.15,.42,_?v-.15:1.12,3563083);for(let I=.5;I<v;I+=.85){let U=I-v/2;c(d+(_?0:U),.88+.12*Math.cos(I*5),x+(_?U:0),.52,.38,.5,Math.floor(I)%3?F:We)}}function p(d,x){for(let v of[-1,1])c(d+v*1.4,.38,x,.32,.72,1.36,vt);for(let v of[-1,0,1])c(d,.81,x+v*.43,4.25,.18,.37,_e);c(d,1.29,x-.58,4.25,.75,.24,10051903)}function m(d,x,v=We){c(d,1.67,x,.21,3.28,.21,vt),c(d,.27,x,.6,.52,.6,vt),c(d,3.28,x,.76,1.04,.76,v),c(d,3.91,x,1,.22,1,vt),c(d,4.14,x,.4,.26,.4,Ot)}function y(d,x,v){c(d,1,x,6,2,3.45,v),c(d,2.04,x,6.42,.2,3.88,16769452);for(let _ of[-1,1])c(d+_*2.67,3.1,x,.24,2.7,.25,_e);for(let _=-3;_<=3;_++)c(d+_*.94,4.69,x,.94,.26,4.43,_%2?v:ut).rotation.x=.16,c(d+_*.94,4.06,x+2.12,.94,.59,.28,_%2?v:ut),c(d+_*.65,2.37,x+.83,.42,.53,.43,[12801097,En,We][(_+3)%3]);for(let _ of[-1,1])ta(n,d+_*3.6,x+1)}function g(d,x,v){for(let _ of[-1,1])c(d+_*v/2,3.25,x,.2,6.5,.2,_e);for(let _=0;_<v;_++){let F=6.52-1.53*Math.sin(Math.PI*_/v);c(d+_-v/2,F,x,1.1,.1,.1,vt).rotation.z=-.22*Math.cos(Math.PI*_/v),_%2&&c(d+_-v/2,F-.38,x,.48,.69,.48,[12801097,We,ut,2714224][(_>>1)%4])}}h(-256,-33,171,21.95,9612657);for(let d=0;d<43;d++){let x=-340+d*3.92;f(x,-40+1.2*Math.sin(d*3.4),4.6+1.3*Math.sin(d),d%3?3563083:5603152),d%3!==1&&f(x+1.45,-35+.83*Math.cos(d),3.75,d%2?5603152:3563083)}h(-256,-26,168,4.6,14925458,.064);for(let d=-338;d<-172;d+=12)m(d,-28.8);h(-190,-2,39,43,9612657),h(-190,-2.6,42,5.2,14925458,.07),h(-210,-2,2.6,45,14925458,.08);for(let d of[-202,-190,-177]){for(let x of[-14,9]){h(d,x,11.8,14,16769452,.048),h(d,x,11.22,13.42,x<0?14067582:14858630,.066),h(d,x+8,4,4.3,14925458,.075);for(let v of[-1,1])u(d+4.17*v,x+7.53,2.9,!1,d===-190?15567513:12801097)}for(let x=0;x<6;x++)h(d-5+x*2,-2.55,1.88,3.8,15980716,.088);u(d,-22.3,10,!1,16033376)}for(let d of[-208.4,-196,-183.5,-171.8]){for(let x of[-22,-8,1,15]){if(x===15||x===-8){u(d,x-1,2.8,!0,16102565);continue}f(d,x,x===1?3.45:4.3,d<-190?3563083:5603152)}m(d,-4.7)}for(let d of[-202,-190,-177])p(d,-.36);for(let d of[-202,-177])y(d,-31,d===-202?12801097:2714224);g(-190,-21,34),h(-242,-2,63,43,9612657),h(-242,15,62,8,14925458,.059);for(let d=0;d<14;d++){let x=-272+d*4.65;f(x,-22+Math.sin(d*2),3.5+Math.sin(d),d%2?3563083:5603152),d%3===1&&f(x,-17,3.1)}for(let d of[-273,-212.2])for(let x=-16;x<=13;x+=4.5)f(d,x,4+Math.sin(x),3563083);for(let d=0;d<7;d++)f(-264+d*3,7+1.3*Math.sin(d),3.2,5603152);for(let d of[-1,1]){let x=-242+d*28;y(x,14,d===1?2714224:12801097),u(x,18,9),m(x-d*4,18);for(let v=0;v<4;v++)c(-242+d*(5+v*3.85),2.5,9.35,.31,5,.31,_e);for(let v=0;v<14;v++)c(-242+d*(4.2+v),5.2,9.35,.99,.28,2.4,v%2?2714224:ut).rotation.x=.17}h(-308,-2,67,43,8693610);for(let[d,x]of[[-329,12],[-306,10],[-285,10]]){for(let v of[-1,1]){let _=d+v*(x-1.15);for(let I of[-17,-11,-5,1])I===1||I===-11?u(_,I,3.5,!0,16028009):f(_,I,3.4+Math.sin(I),I<0?3563083:5603152);for(let I=0;I<3;I++)c(d+v*(4.9+I*1.35),.48,18,1.13,.38,2.32,I%2?ut:2714224);let F=d+v*6.32;c(F,1.65,17,.14,3.1,.14,_e);for(let I=-2;I<=2;I++)c(F+I*.79,3.15-.16*Math.abs(I),17,.79,.34,3.14,I%2?ut:d===-306?2714224:12801097);m(d+v*3.1,18.9)}for(let v=-8;v<=8;v++)c(d+v*.93,11.56,-16.4,.9,.47,.53,v%2?ut:2714224),c(d+v*.93,.61,5,.8,.22,.35,ut);for(let v=0;v<12;v++)h(d+(v%2?-1:1)*(3+v%5),7+v*.76,1.17,.13,11071471,.49);g(d,-22,18)}for(let d of[-339,-318,-295,-274,-227,-216,-196,-183])u(d,20.75,5),m(d,20.57);for(let d of[-337,-331,-325,-291,-285,-279]){let x=2.5+1.2*Math.sin(d);c(d,.52,35,4.3,1.04,3,3754099);for(let v=-1;v<=1;v++)c(d+v*.99,1+x*.5,35,.74,x+.66*Math.cos(d+v),.74,v?7827900:7527133).rotation.z=-v*.26}for(let d of[-1,1])for(let x=d<0?3:0;x<7;x++){let v=-308+d*(26+2*Math.sin(x)),_=47+x*4;c(v,.48,_,2.35,.87,2.42,3622258),c(v,1.03,_,1.66,.25,1.72,x%2?8772318:12753919),c(v,1.71,_,1,1.3,1,5852815)}}var an={},un=5369838,Fs=7819746,Yn=14238835,We=16763986,On=2236472,ii=[Yn,We,un,Fs,8439894,16744773],L2=[["run","Fashion Runway",-152,56,8,16,8],["fans","Front Row",-163,56,3,14,7],["mystery","The Mystery Claw",-134,49,9,9,6],["king","Royal Throne",-114,49,8,9,1],["disco","Disco Plaza",-125,67,18,8,15],["racer","Rainbow Racer",-329,-3,12,22,4],["spiral","Extreme Spiral",-306,-3,10,22,4],["raft","Family Raft",-285,-3,10,22,6],["mega","Mega Roller Coaster",-242,-3,32,22,16],["claw","Human Claw",-202,-14,7,10,4],["cake","Birthday Cake",-190,-14,7,10,5],["keys","Giant Keyboard",-177,9,7,10,6],["cannon","Human Cannon",-202,9,7,10,6],["bounce","Trampoline",-190,9,6,10,4],["sumo","Sumo Arena",-177,-14,5,10,2],["ufo","UFO Invasion",-308,54,33,23,16],["space","Zero Gravity",-222,54,51,23,30]];for(let[n,t,e,i,s,r,a]of L2)an[n]={id:n,title:t,x:e,z:i,w:s,d:r,cap:a,players:[],t:0,running:!1,mode:0,anim:[],theme:0};var Hh=new Map;function Ni(n,t,e,i,s,r,a=1){let o=e+"-"+a;Hh.has(o)||Hh.set(o,new Wn({color:e,transparent:a<1,opacity:a,depthWrite:a===1,roughness:.39,side:ti}));let l=new Ge(t,Hh.get(o));return n.add(l),l.position.set(i,s,r),l}function hr(n,t,e,i,s,r,a,o=24){return Ni(n,new As(s,s,r,o),a,t,e,i)}function vn(n,t,e,i,s,r,a=1){return Ni(n,new qr(s,16,12),r,t,e,i,a)}function wi(n,t,e,i,s,r,a){return Ni(n,new er(s,r,7,44),a,t,e,i)}function Kh(n,t,e,i,s){let r=[];for(let l=0;l<t;l++)r.push(...e.map(c=>(Math.random()-.5)*c));let a=new fn;a.setAttribute("position",new Re(r,3));let o=new Io(a,new Vr({size:s,color:i,transparent:!0,opacity:.87}));return n.add(o),o}function D2(n,t){let{id:e,x:i,z:s,w:r,d:a}=n,o=n.root=Rt(Ee,i,0,s),l=Rt(t,i,0,s),c=(...x)=>it(l,...x),h=(...x)=>hr(l,...x),f=(...x)=>vn(l,...x),u=(...x)=>wi(l,...x);function p(x){n.anim.push(x)}function m(x,v,_,F,I,U){return Ni(o,new ai(F,I,U),9760511,x,v,_,.135)}function y(x,v,_,F){for(let I=-_;I<=_;I++)c(I*.85,x,v,.29,.29,.27,I%2?F:ut)}if(e==="run"){o.scale.x=l.scale.x=1.28,o.scale.z=l.scale.z=1.18,c(0,.37,0,10,.74,26,vt),c(0,.76,0,6,.08,26,Be),c(0,4,-11,12,8,.6,On),Un(o,0,6,-10.4,9.3,2.1,["FASHION WEEK"],"#281623","#ffdeb1");for(let x of[-1,1]){c(x*3,.81,0,.13,.07,26,Ot),c(x*5,4,-10,1.2,8,.32,Be);for(let _=-8;_<=10;_+=3)f(x*4.4,.92,_,.19,We);let v=Ni(o,new Xr(2.17,9,16),16769952,x*2,5,-2,.13);p(_=>{v.position.z=-7+14*(ie(_%8/3)-ie((_%8-5)/3)),v.rotation.z=x*.35+.24*Math.sin(_)}),c(x*4.4,8,-2,.75,.78,1,vt),c(x*4.4,7.6,-2,.68,.16,.85,We)}c(0,8,-10,9,.18,.23,vt);for(let x of[-1,1]){let v=x*3.9;c(v,1.45,11,.88,1.45,.79,vt),c(v,2.54,11,1,1,.9,ut),c(v,3,11,1.13,.42,1,vt),c(v,2.48,10.46,1,.67,.36,vt);let _=vn(o,v,2.91,10.25,.45,16776429);p(F=>_.visible=n.running&&!tn&&F%8>4&&F%8<4.18)}}else if(e==="fans")for(let x=-3;x<=3;x++)c(0,.58,x*3,2.8,1.1,2.2,Be),c(-1.24,1.57,x*3,.4,1.66,2.22,On);else if(e==="mystery")z2(n,o,l);else if(e==="king"){c(0,.15,1,10,.3,10,Be);for(let x=0;x<3;x++)c(0,.3+x*.31,0,9-x*1.2,.32,7-x,Ot);c(0,3.7,-1.7,5,6,1,Ot),c(0,3.75,-1.2,4.36,5,.8,Be),c(0,1.32,0,5,1,3.5,Be);for(let x of[-1,1])c(x*2.35,1.87,0,.74,1.77,4,Ot),f(x*2.35,2.88,1.63,.51,We),c(x*4,4,-3,2,8,.4,Be);for(let x=-2;x<=2;x++){let v=7+Math.abs(x%2)*.44;c(x,v,-1.72,.82,1,.5,We).rotation.z=.78,f(x,v+.72,-1.72,.21,Pe)}Ni(o,new Xr(3,10,12),We,0,5,0,.095)}else if(e==="disco"){c(0,.23,0,33,.46,12,vt);for(let v=-7;v<=7;v++)for(let _=-2;_<=2;_++){let F=it(o,v*2,.49,_*2,1.92,.1,1.92,Yn);p(I=>F.material=pn[ii[(Math.floor(I*2)+v+10+_+n.theme*2)%6]]||F.material)}for(let v of ii)c(0,.16,0,.1,.1,.1,v);let x=Rt(o,0,6.4,-2);vn(x,0,0,0,1.45,11586797);for(let v=0;v<48;v++){let _=v*Ve/12,F=Math.floor(v/12)*.58-.9;it(x,1.46*Math.cos(_)*Math.cos(F),1.45*Math.sin(F),1.46*Math.sin(_)*Math.cos(F),.39,.39,.39,ii[v%6])}p(v=>x.rotation.y=v);for(let v of[-1,1]){c(v*15,2,-4,2.2,4,2,vt);for(let _ of[1.1,2.8])u(v*15,_,-2.98,.61,.14,ut)}}else if(e==="claw"){c(0,.7,0,11,1.4,7,Yn),c(0,4,-3.46,10,7,.3,4861281);for(let x of[-1,1])c(x*5,4,0,.38,7.4,7,We);c(0,8,-3,11,.8,1,Yn),y(8,3.52,5,Ot),m(0,4,3.31,10,6,.1),n.hook=Rt(o,0,6.5,0),n.wire=it(o,0,7,0,.13,1,.13,ut);for(let x of[-1,1])it(n.hook,x*.53,-.52,0,.19,1.27,.28,ut).rotation.z=x*.55;c(4,.5,4,2.2,1,2,vt)}else if(e==="cake"){for(let x=0;x<3;x++){let v=5.66-x*1.62;h(0,1+x*1.63,0,v,1.87,16029596),h(0,1.89+x*1.63,0,v+.1,.34,ut);for(let _=0;_<12;_++)f(v*.94*Math.cos(_*Ve/12),2.15+x*1.63,v*.94*Math.sin(_*Ve/12),.26,Pe)}n.flames=[];for(let x=-1;x<=1;x++)c(x,6,0,.34,1.56,.34,ii[x+2]),n.flames.push(vn(o,x,6.98,0,.31,We))}else if(e==="keys"){n.keys=[],c(0,.25,0,11.8,.5,10,On);for(let x=0;x<12;x++){let v=(x%4-1.5)*2.78,_=(Math.floor(x/4)-1)*3,F=it(o,v,.81,_,2.61,.86,2.79,ut);n.keys.push(F);let I=Un(F,0,.46,0,1.27,1.2,["QWERASDFZXCV"[x]],"#fff0cf","#31284a");I.rotation.x=-1.57}}else if(e==="cannon"){for(let v of[-1,1]){let _=h(-2,1.45,2+v*1.25,1.4,.4,Ot);_.rotation.x=1.57}let x=h(-2,2.63,2,1.51,5,On);x.rotation.z=-.58,h(-.62,4.75,2,1.78,.6,Pe).rotation.z=-.58;for(let v=0;v<3;v++)h(3,.23+v*.09,-2,2.5-v*.68,.14,v%2?ut:Pe)}else if(e==="bounce"||e==="sumo"){if(h(0,.8,0,5.55,1.4,e==="sumo"?Pe:Ei),h(0,1.56,0,5.1,.24,e==="sumo"?15381863:On),u(0,1.64,0,5.22,.43,e==="sumo"?Ot:un).rotation.x=1.57,u(0,1.7,0,3.55,.08,ut).rotation.x=1.57,e==="bounce")for(let x of[-1,1])h(x*4.8,1.63,-3,1.4,2.54,Yn)}else e==="space"?(U2(n,o,l),o.scale.x=l.scale.x=1.48):N2(n,o,l);let g=e==="cake"?s-4:e==="ufo"?s+10:e==="mega"?s+22:e==="space"||e==="run"?s+15:e==="fans"?s+10:e==="disco"?s+6:s+a*.73;ve(n.title,i,g,.45,()=>pi(e));let d=ao.at(-1).node;d.dataset.play=e,d.classList.add("playSign"),n.label=d}function U2(n,t,e){let i=it(t,0,-.28,0,69,.55,48,1052204);i.material=new li({uniforms:{phase:{value:0}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec2 v;uniform float phase;
 float noise(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.545);}
 void main(){vec2 p=v-.5;float wave=p.y+.54*p.x+.044*sin(p.x*13.+phase);
 float f=exp(-7.*abs(wave))*(.5+.5*noise(floor(v*260.)));
 vec3 c=mix(vec3(.043,.047,.155),vec3(.295,.12,.54),f);
 c+=vec3(.025,.19,.36)*exp(-13.*abs(wave+.12));
 if(noise(floor(v*vec2(310.,190.)))>.993)c+=vec3(.6);
 gl_FragColor=vec4(c,1.);}`}),n.sky=i,vn(t,0,0,0,1,8549605,.066).scale.set(26,10,18);for(let o=0;o<3;o++){let l=wi(t,0,.25,0,25+o*.77,.12,o===0?un:Fs);l.rotation.x=1.57,l.scale.y=.73}for(let o of[-1,1]){let l=Ni(t,new er(25,.115,8,72,Math.PI),8420044,0,.3,0);l.scale.y=.39,l.rotation.x=o*.56;for(let c=-2;c<=2;c++){let h=c*.41;it(e,o*26*Math.cos(h),.51,18.4*Math.sin(h),1.72,.94,2.7,5132931).rotation.y=-o*h,it(e,o*26*Math.cos(h),1,18.4*Math.sin(h),1.06,.12,2,un).rotation.y=-o*h}}n.planets=[[-14,3,-5,3.33,7882205],[0,3,3,2.28,1477059],[14,4,-4,3.03,15565649]];for(let[o,l,c,h,f]of n.planets){let u=Rt(t,o,l,c);vn(u,0,0,0,h,f);for(let p=0;p<3;p++)wi(u,0,0,0,h*(1.26+p*.11),.084,p===1?ut:un).rotation.set(1.22,.32,.17);for(let p=0;p<10;p++)vn(u,Math.cos(p*2.4)*h*.91,Math.sin(p*1.3)*h*.65,.51*h,.12+p%3*.1,ut,.54);n.anim.push(p=>{u.position.y=l+.35*Math.sin(p*.53+o),u.rotation.z=.25*Math.sin(p*.3+o)})}n.hole=Rt(t,-19,2.5,8),vn(n.hole,0,0,0,2.03,393241);for(let o=0;o<6;o++){let l=wi(n.hole,.18*Math.sin(o),0,0,2.19+o*.26,.09,o%2?11170815:5557503);l.rotation.x=.5+o*.16}let r=Kh(n.hole,260,[8,7,2],12503807,.12),a=Kh(t,innerWidth<700?290:870,[66,13,39],16770046,.081);n.props=[];for(let o=0;o<7;o++){let l=Rt(t,-24+o*8,2,11*(o%2?1:-1)),c=(...f)=>it(l,...f);if(o===0&&(c(0,0,0,1.55,.16,1.5,vt),c(0,.8,-.67,1.52,1.57,.18,Fs),c(0,-.45,0,.2,1,.2,ut),c(0,-1,0,1.58,.16,.35,ut)),o===1&&(c(0,0,0,1.82,.12,1.32,ut),c(0,.72,-.6,1.79,1.36,.13,On),c(0,.71,-.51,1.59,1.14,.04,un)),o===2&&(hr(l,0,0,0,.56,1.08,ut),wi(l,.58,0,0,.37,.083,ut),hr(l,0,.55,0,.45,.04,_e)),o===3)for(let f=0;f<3;f++)c(f*.5,0,0,1,.05,1.48,ut).rotation.z=f*.47;o===4&&(vn(l,0,0,0,.98,ut),c(0,0,.56,1.68,1.05,.88,On,.32)),o===5&&(c(0,0,0,1.28,1.38,.56,Yn),c(0,.42,0,2.26,.56,.62,Yn)),o===6&&vn(l,0,0,0,1.23,7656391),n.props.push(l);let h=l.position.clone();n.anim.push(f=>{let{fly:u,until:p}=l.userData;if(u?.play?.id==="space"&&f<p&&n.running){let m=u.root.position;l.position.lerp(re((m.x-n.x+2)/1.48,m.y+1.2,m.z-n.z),.15),l.rotation.y=f;return}l.userData.fly=null,l.position.lerp(h,.14),l.position.y=2.72+1.04*Math.sin(f*.63+o),l.rotation.set(.22*f,.42*Math.sin(f),f*.37+o)})}n.anim.push(o=>{n.hole.rotation.z=o,r.rotation.z=o,a.rotation.y=.085*Math.sin(o*.2),i.material.uniforms.phase.value=o*.17})}var gl=!1;function ho(){if(gl)return;gl=!0;let n=Rt(Ee,0,0,0);it(n,-256,-.7,26,172,1,104,1974848),it(n,-256,-.13,-12,172,.24,64,15325642),it(n,-256,-.06,25,172,.14,10,4671065);for(let t=0;t<43;t++)it(n,-340+t*4,.05,25,2,.04,.17,ut);for(let t of[20,30])it(n,-256,.06,t,172,.12,.51,We);P2(n),it(n,-136,-.11,58,68,.29,34,5324871),it(n,-136,.06,55,68,.11,29,4601150);for(let t=-168;t<-102;t+=4)it(n,t,.135,42,3.76,.05,.33,Ot);for(let t of Object.values(an))D2(t,n);oo(n),ve("ADVENTURE WORLD",-307,22,.4),ve("COSMIC WORLD",-265,29,.4),ve("Fashion Plaza \u2193",-158,28,.6,()=>Tn(6)),ve("Shopping \u2191",-164,38,.6,()=>Tn(5)),ve("Zero Gravity \u2193",-230,28,.6,()=>Tn(8)),ve("Adventure \u2191",-245,32,.6,()=>Tn(7)),dr()}var Fd=["racer","spiral","raft"];function rl(n,t,e,i,s=1){return Ni(n,new Po(t,144,e,10,t.closed),i,0,0,0,s)}function N2(n,t,e){let i=(...a)=>it(e,...a),s=(...a)=>hr(e,...a),r=(a,o=!1)=>new ts(a.map(l=>re(...l)),o);if(n.id==="mega"){n.track=r([[-15,2,16],[14,2,16],[26,4,12],[28,7,2],[22,13,-13],[11,17,-16],[6,16,-15],[1,3,-13],[-4,2,-12],[-9,7,-11],[-4,12,-10],[1,7,-9],[-4,2,-8],[-21,3,-8],[-27,7,-3],[-24,9,6],[-15,8,8],[-11,6,3],[-16,4,-2],[-23,3,1],[-26,2,11]],!0),rl(e,n.track,.48,On),rl(e,n.track,.26,Pe);for(let a=0;a<112;a++){let o=n.track.getPointAt(a/112),l=n.track.getTangentAt(a/112),c=re(-l.z,0,l.x).normalize();if(gn(e,o.clone().addScaledVector(c,-1.45),o.clone().addScaledVector(c,1.45),.24,We),a%4===0&&gn(e,o,re(o.x,.01,o.z),.32,3765880),a>=96&&a<=102){let h=wi(e,...o.clone().add(re(0,1.87,0)).toArray(),3.35,.28,a%2?Yn:un);h.lookAt(h.position.clone().add(l))}}for(let a=0;a<18;a++){let o=a*Ve/18,l=10+9*Math.cos(o),c=3+5*Math.sin(o);i(l,1.65,c,.42,3.3,.42,_e),vn(e,l,3.7,c,1.44,a%2?En:6657105)}s(10,.1,3,8,.24,6081235),s(10,.3,3,3.2,.3,En);for(let a of[-1,1])i(a*17,2.32,18,.67,4.32,.67,On),i(a*17,4.44,18,2,.44,2,We);i(0,.48,17,37,1,6,_e),Un(t,0,1.3,19.94,14,1.8,["SKYLINE   EXPRESS"],"#32253e","#ffdc9a"),n.cars=Array.from({length:8},(a,o)=>{let l=Rt(t,0,0,0);it(l,0,.62,0,4,.65,3.21,o%2?Yn:Pe,.22),it(l,0,1.19,-1.34,4,1.25,.39,On,.12);for(let c of[-1.85,1.85])it(l,c,1.18,0,.32,1.14,3.15,We);return l.bar=it(l,0,2.4,1,3.74,.19,.2,vt),l})}else if(n.id==="ufo"){s(0,.15,0,22,.4,4274535,48);for(let o of[10,12,19,21])wi(e,0,.43,0,o,.14,o>13?Fs:un).rotation.x=1.57;for(let o=0;o<12;o++){let l=o*Ve/12;i(20*Math.cos(l),1.3,20*Math.sin(l),2.2,2.6,2.2,On),i(20*Math.cos(l),2.7,20*Math.sin(l),1.88,.3,1.88,un)}n.ship=Rt(t,0,10,0),hr(n.ship,0,0,0,16,.8,7896508,64),vn(n.ship,0,.3,0,1,8317695,.32).scale.set(12,6,12);for(let o of[11,15,16])wi(n.ship,0,.6,0,o,.23,un).rotation.x=1.57;for(let o=0;o<24;o++)vn(n.ship,14*Math.cos(o*Ve/24),.6,14*Math.sin(o*Ve/24),.5,o%2?We:Fs);for(let o=0;o<8;o++){let l=o*Ve/8,c=it(n.ship,7*Math.cos(l),1,7*Math.sin(l),2,1,1,On);c.rotation.y=-l,it(n.ship,c.position.x,1.6,c.position.z,1.4,.2,.88,un).rotation.y=-l}n.ray=Ni(t,new As(5,10,1,32),un,0,5,0,.2);for(let o=0;o<3;o++)wi(e,-25,5,-6+o,5,.35,o%2?Fs:un);Kh(t,260,[46,19,36],un,.18)}else{let a=n.id==="racer",o=n.id==="spiral";i(0,.06,0,n.w*2,.1,43,16241049),i(0,.26,12,n.w*2-.4,.42,15,4836309,.18),i(0,11,-14,16,.8,5,16748619);for(let l of[-7,7])for(let c of[-15,-12])i(l,5.5,c,.55,11,.55,On);for(let l of[-8,8]){i(l,3,16,.44,5.6,.48,_e);for(let c=0;c<6;c++){let h=c*Ve/6;gn(e,re(l,6,16),re(l+2.5*Math.sin(h),5,16+2.5*Math.cos(h)),.63,En)}}i(-8,3.1,4,2,6,1,8184815);for(let l=0;l<6;l++){let c=it(t,-8,3,4.6,1.95,.18,.16,ut);n.anim.push(h=>c.position.y=6-(h*4+l)%6)}n.paths=Array.from({length:a?4:1},(l,c)=>{let h=(c-1.5)*4.2,f=a?[[h,11,-12],[h,10,-7],[h,5,-2],[h,4,3],[h,1,8],[h,.5,13]]:o?[[0,11,-12],...Array.from({length:30},(p,m)=>[6*Math.sin(m*.43),10-m*.26,-3-6*Math.cos(m*.43)]),[6,2,4],[0,.5,13]]:[[0,11,-12],[-4,9,-7],[4,6,-1],[-4,3,6],[0,.5,13]],u=r(f);rl(o?t:e,u,o?1.95:a?1.43:3.3,o?un:ii[c],o?.26:1),rl(e,u,.63,6016741);for(let p=0;p<9;p++){let m=vn(t,0,0,0,.19,ut);n.anim.push(y=>{m.position.copy(u.getPointAt((p/9+y*.29)%1)),m.position.y+=o?.68:a?1.45:3.3})}return u}),n.float=wi(t,4,.75,15,a?1.3:3.36,.64,We),n.float.rotation.x=1.57}}function F2(n){let t=n.t;if(n.cars){let e=t<11?.24*ie(t/11):.24+.76*ie((t-12)/21);n.cars.forEach((i,s)=>{let r=(1+e+(13-s*3.65)/n.track.getLength())%1,a=n.track.getTangentAt(r);i.position.copy(n.track.getPointAt(r));let o=re(0,1,0),l=re().crossVectors(o,a).normalize();i.position.z<-7&&i.position.x<2&&i.position.x>-10&&(l=re(0,0,1).cross(a).cross(a).normalize().negate()),i.quaternion.setFromRotationMatrix(new qe().makeBasis(l,re().crossVectors(a,l),a)),i.bar.position.y=2.94-1.18*(ie(t)-ie(t-33))})}if(n.ship){let e=ie((t-5)/3)-ie((t-12)/3),i=ie(t/4)-ie((t-15)/4);n.ship.position.set(10*e*Math.sin(t*.65),10+e*5,6*e*Math.cos(t*.65)),n.ship.rotation.y=t*.45,n.ray.visible=n.running&&e<.1,n.ray.scale.y=10,n.ray.rotation.y=t,n.ship.children[0].visible=!n.inside&&(!n.players.length||i>.94),n.ship.children[1].visible=!n.inside,n.lift=i}if(n.id==="raft"){let e=ie(t/6),i=n.paths[0].getPointAt(e);n.float.position.copy(i),n.float.position.y+=3.56-2.5*ie((e-.86)/.14)}}function O2(n,t,e){let i=n.t,s=t.play,r=s.slot,a=(r%4-1.5)*3,o=14+Math.floor(r/4)*2,l=.6,c=0,h=0,f=0,u=.25,p=0;if(n.cars){let m=n.cars[r>>1],y=re(r%2?1:-1,1.13,0).applyQuaternion(m.quaternion).add(m.position),g=ie(i)-ie(i-34);a=y.x,l=.99+(y.y-.99)*g,o=y.z+3*(1-g),p=1.42*g,u=i>12&&i<30?2.65:.6,t.root.quaternion.copy(m.quaternion),s.size=.8}else if(n.ship){let m=r*2.4,y=2+Math.sqrt(r)*1.85,g=n.lift||0;if(a=y*Math.sin(m+i*.35*g)+n.ship.position.x,o=y*Math.cos(m+i*.35*g)+n.ship.position.z,l=.55+g*(n.ship.position.y+1.6+Math.sin(m+i)),f=g*.45*Math.sin(i+m),h=i*g,u=g*1.91,!s.alien){s.alien=Rt(s.props,0,3.65,0);for(let d of[-1,1])it(s.alien,.34*d,.33,0,.1,.72,.1,En),vn(s.alien,.34*d,.75,0,.22,9633584)}s.alien.visible=!!s.alienMode}else{let m=n.id==="racer",y=n.id==="raft",g=r*Ve/6,d=ie(i/(6+(m?r*.12:y?0:r*.6))),x=n.paths[m?r:0].getPointAt(d),v=y?3.64:m?1.44:.72,_=ie((i-(m||y?6.5:8))/1);a=x.x+(y?2.08*Math.cos(g):0),o=x.z+(y?2.08*Math.sin(g):0),l=x.y+v,!m&&!y&&(a+=(r-1.5)*2.4*(1-ie(d*6))),!m&&!y&&(a+=(r-1.5)*2.4*ie((d-.8)*5)),y&&d>.86&&(l-=2.5*ie((d-.86)/.14)),l=.55+(l-.55)*(1-_)*1,o-=_*25,p=1.3*(1-_),u=d>0&&d<1?2.4:.5,d===1&&!s.splashed&&(ks(n,a,1,o,32,12778239),s.splashed=!0)}return[a,l,o,c,h,f,u,p]}var Qh=["Giant Potion","Mini Potion","Dinosaur","Alien","Robot","Ghost","Giant Head","Rainbow","Angel Wings","Mystery Crown","Floating Cloud","Mini UFO","Rainbow Halo","Galaxy Halo","Flower Hat","Dinosaur Pet","Mystery Pet","Giant Balloon","Magic Cape"];function z2(n,t,e){it(e,0,.1,0,17,.28,15,On),it(e,0,2,0,15,3.6,9,Yn),it(e,0,6,-4.5,15,10,.55,3744589);for(let i of[-1,1])for(let s of[-4,4])it(e,i*7.2,6,s,.5,11,.54,We);Ni(t,new ai(14,7,.12),un,0,7,4,.1),Un(t,0,11,-3.95,14,2,["THE MYSTERY CLAW"],"#3d1438","#ffe8ad"),it(e,5,1.8,4.5,3,2.3,.35,vt),n.boxes=[];for(let i=0;i<15;i++){let s=(i%5-2)*2.5,r=(Math.floor(i/5)-1)*2.5,a=ii[i%6],o=Rt(t,s,4.25,r);n.boxes.push(o),i%2?vn(o,0,0,0,.77,a):(it(o,0,0,0,1.44,1.24,1.4,a),it(o,0,0,0,.23,1.36,1.44,We),it(o,0,.52,0,1.57,.28,1.56,ut))}n.grip=Rt(t,0,9,0),hr(n.grip,0,0,0,.6,.55,We);for(let i of[-1,1])it(n.grip,i*.68,-.64,0,.22,1.46,.28,ut).rotation.z=i*.44;for(let i=-6;i<=6;i++){let s=vn(t,i,3.28,4.54,.18,un);n.anim.push(r=>s.visible=Math.sin(i+r*6)>-.45)}n.col=n.row=0}function k2(n){let t=n.t,e=n.boxes[n.col+2+5*(n.row+1)],i=n.col*2.5,s=n.row*2.5,r=ie((t-2.6)/1.5),a=ie((t-4.8)/1.1),o=ie(t/1.35)-ie((t-1.35)/1.25);if(n.grip.position.set(i+(5-i)*(r-a),9-3.45*o,s+(4-s)*(r-a)),t>1.35&&t<5.95?e.position.set(i+(5-i)*r,7.7-3.45*o-6*ie((t-4.1)/.7),s+(5-s)*r):e.position.set(i,4.25,s),t>=4.8&&n.winner){let l=n.winner;n.winner=null,ks(n,5,2,5,44)}}window.mysteryShelf=(n,t)=>{if(!n||n!==fe())return;let e=Zt.uid(n),i=Zt.member()&&e===Zt.current();openPanel(),add(content,"small",i?"MY MYSTERY COLLECTION":"TEMPORARY \xB7 THIS VISIT"),add(content,"h2",t!=null?"\u2605 "+Qh[t]:"Mystery Collection");let s=async r=>{if(i)try{await Zt.save("magic",{id:r})}catch(a){Zt.toast(a.message);return}else n.previewMagic=r;dialog.close(),nn(0)};for(let r of i?Zt.all("mystery").filter(a=>a.author===e).map(a=>a.data.pick):n.demoPrizes||[])Qt(content,(r<8?"Transform \xB7 ":"Equip \xB7 ")+Qh[r],()=>s(r)).className="chip";Qt(content,"Unequip \xB7 Restore Original",()=>{i||delete n.previewMagic,i?s(-1):(dialog.close(),nn(0))}).className="chip"};window.magicTick=n=>{let t=n.previewMagic??Zt.one("magic",Zt.uid(n))?.pick??-1;if(n.magicScale=t===0?n.seat||["mega","claw","mystery","racer","raft","king","fans"].includes(n.play?.id)?1.14:2:t===1?.5:1,t===n.magicId&&n.magicLook===n.lookKey){n.charm&&(n.charm.position.y=.06*Math.sin(di*3));return}n.magicId=t,n.magicLook=n.lookKey,n.charm?.removeFromParent(),n.charm=null;for(let[r,a]of n.oldMaterials||[])r.material.dispose(),r.material=a;if(n.oldMaterials=[],t<0)return;[5,7].includes(t)&&n.body.traverse(r=>{r.isMesh&&(n.oldMaterials.push([r,r.material]),r.material=r.material.clone(),t===5?(r.material.transparent=!0,r.material.opacity=.42):r.material.color.setHex(ii[n.oldMaterials.length%6]))});let e=n.charm=Rt(n.body,0,0,0),i=(...r)=>it(e,...r),s=(...r)=>vn(e,...r);if(e.name="garment",[2,3,4,6].includes(t)){let r=t===2?En:t===3?9760625:t===4?8491446:16775149,a=t===6?1.58:1.15;i(0,1.8,0,a,a,a,r,.16);for(let o of[-1,1])i(o*a*.22,1.88,a*.51,.145,t===3?.31:.17,.07,vt),t===3&&(i(o*.38,2.57,0,.08,.59,.08,r),s(o*.38,2.9,0,.13,Yn));if(t===2){i(0,1.52,.68,.95,.38,.63,r);for(let o=0;o<5;o++)i(0,2.41-o*.39,-.46-o*.14,.27,.29,.32,We).rotation.x=.7;i(0,.62,-.8,.44,.42,1.16,r)}t===4&&(i(0,1,0,.84,.7,.71,r),i(0,1,.39,.38,.22,.09,un))}if(t===8)for(let r of[-1,1])for(let a=0;a<6;a++)i(r*(.52+a*.2),1.1+a*.16,-.39,.28,1.5-a*.14,.23,a%2?ut:We).rotation.z=-r*.56;if(t===9)for(let r=-2;r<=2;r++)i(r*.23,2.42,0,.23,r%2?.42:.67,.82,We);if(t===10)for(let r=-2;r<=2;r++)s(r*.31,0,0,.43,ut);if(t===11&&(hr(e,0,2.77,0,.77,.18,Fs),s(0,2.85,0,.39,un)),t===12||t===13||t===14)for(let r=0;r<14;r++)s(.69*Math.sin(r*Ve/14),2.64,.69*Math.cos(r*Ve/14),t===14?.28:.105,t===13?10984703:ii[r%6]);if(t===15||t===16){i(1,.46,0,.74,.8,.67,t===15?En:Yn);for(let r of[-1,1])i(1+.15*r,.58,.35,.09,.12,.08,vt);for(let r=0;r<3;r++)i(1,.91-r*.2,-.25*r,.2,.22,.23,We)}if(t===17&&(i(.69,2.3,0,.035,3,.035,ut),s(.69,3.85,0,.84,Yn)),t===18)for(let r=0;r<7;r++)i(0,1.28-r*.19,-.42-r*.05,.82+r*.12,.24,.13,r===6?We:Fs)};var ze=null,tn=matchMedia("(prefers-reduced-motion: reduce)").matches,Ps,fi=!1,io=innerWidth<750?"Medium":"High",ko=0,dn=se("arcade"),tf=n=>Math.max(0,Math.min(1,n)),ie=n=>tf(n)**2*(3-2*tf(n)),Zo=n=>n.x+n.w>be.left&&n.x-n.w<be.right&&-.6*(n.z+n.d)-1<be.top&&-.6*(n.z-n.d)+8>be.bottom;window.loadZones=(n,t)=>{n-t/2<-103&&ho()};function fr(n=440,t=.12){if(!so||!fi||!Ps||document.hidden||!lo)return;let e=Ps.createOscillator(),i=Ps.createGain(),s=Ps.currentTime;e.type="sine",e.frequency.value=n,i.gain.setValueAtTime(.047*so,s),i.gain.exponentialRampToValueAtTime(1e-4,s+t),e.connect(i),i.connect(Ps.destination),e.start(),e.stop(s+t)}function Od(){fi=!fi,fi?(Ps??=new AudioContext,Ps.resume(),fr()):Ps?.suspend()}function Qt(n,t,e){let i=add(n,"button",t);return i.onclick=e,i}function B2(n){io=n,window.detailRatio={High:1.65,Medium:1.1,Low:.78}[n],window.frameMS={High:33,Medium:50,Low:67}[n],Bs()}se("settings").onclick=()=>{openPanel(),add(content,"h2","Play settings"),Y2(content);for(let n of["High","Medium","Low"])Qt(content,n,()=>{B2(n),dialog.close()},"chip").className="chip";Qt(content,"Sound \xB7 "+(fi?"On":"Off"),()=>{Od(),dialog.close()}).className="chip",Qt(content,"Reduce motion \xB7 "+(tn?"On":"Off"),()=>{tn=!tn,dialog.close()}).className="chip"};function Jo(n){n.body.rotation.set(0,0,0),n.body.scale.setScalar(n.profile.manager?1.78:1.5);for(let t of[...n.legs,...n.arms])t.rotation.set(0,0,0);n.poseY=0,n.body.position.set(0,0,0)}function uf(n){if(!n.play)return;let t=n.play,e=an[t.id];if(e.players=e.players.filter(i=>i!==n),t.id!=="space"&&e.x<-170){let i=Sn.filter(s=>s.x<-168&&!s.owner).sort((s,r)=>Math.abs(s.x-e.x)-Math.abs(r.x-e.x))[0];i&&(n.cell.owner=null,n.cell=i,i.owner=n)}t.heart?.remove(),t.props.removeFromParent(),n.root.quaternion.identity(),n.play=null,Jo(n),n.action="idle",n.wait=22,n.root.position.set(n.cell.x,Si(n.cell.x,n.cell.z),n.cell.z),e.players.length||(e.running=!1,e.t=0,e.selected=null,e.grabTime=null,e.holding=null,zn===e&&(zn=null)),e.winner===n&&(e.winner=null),e.holding===n&&(e.holding=null,e.grabTime=null),ze===e&&ki()}function V2(n,t,e=!1){ho();let i=an[t];if(n.play?.id===t){i.selected=n,ro(t);return}if(!e){rs("Wait for the next round or free a place");return}uf(n),ss(n),n.next&&(n.next.owner=null,n.next=null),Object.assign(n,{manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:30}),n.icon.textContent="",Jo(n);let s=n.play={id:t,phase:"Entering",transition:0,props:Rt(n.root,0,0,0),from:n.root.position.clone(),velocity:new Y,delay:i.t,rot:0};if((Math.abs(s.from.x-i.x)>i.w+6||Math.abs(s.from.z-i.z)>i.d+6)&&s.from.set(i.x,.2,i.z+Math.min(8,i.d)),t==="sumo"){let r=vn(s.props,0,1.18,0,1.36,15644801);r.scale.y=.89,wi(s.props,0,.85,0,1.27,.19,i.players.length?Pe:On).rotation.x=1.57}if(t==="cannon"){s.chute=Rt(s.props,0,5,0);for(let r=-3;r<=3;r++){let a=r*.38;it(s.chute,Math.sin(a)*2,Math.cos(a)*2,0,.92,.49,2.2,ii[r+3]||Pe).rotation.z=-a}for(let r of[-1,1])gn(s.chute,re(r*2,.85,0),re(r*.48,-3,0),.057,ut)}t==="fans"&&(s.heart=add(pe,"span","\u2665","heart")),i.players.length||(i.t=0,i.changed=0,i.blown=void 0,i.turn=0,i.mode=0,i.grabTime=null,i.hookX=0,i.caught=null),i.players.push(n),i.selected=n,s.slot=Array.from({length:i.cap},(r,a)=>a).find(r=>!i.players.some(a=>a.play.slot===r)),!e&&(mn=null,al=null,$t.classList.remove("choosing"),xn(),ro(t,!Zo(i)),i.running&&ra(i),fr(530),rs(n.name+" \xB7 "+i.title),nn(0))}window.joinPlay=(n,t)=>{n===fe()&&pi(t)};function zd(n,t){if(!(n>-102||!gl))return Object.values(an).filter(e=>Math.abs(n-e.x)<=e.w+.5&&t>=e.z-e.d-3&&t<=e.z+e.d).sort((e,i)=>Math.hypot(n-e.x,t-e.z)-Math.hypot(n-i.x,t-i.z))[0]}window.dropPlay=(n,t,e,i)=>{if(i.dest)return!1;let s=zd(t,e);return s?(window.joinPlay(n,s.id),!0):!1};window.inspectPlay=n=>{let t=pe.getBoundingClientRect(),e=be.left+(n.clientX-t.left)/t.width*(be.right-be.left),i=(-.8-be.top+(n.clientY-t.top)/t.height*(be.top-be.bottom))/.6,s=zd(e,i);s&&pi(s.id)};var H2=se("go").onchange;for(let n of Object.values(an))se("go").add(new Option(n.title,"play-"+n.id));se("go").onchange=n=>{if(!n.target.value.startsWith("play-"))return H2(n);let t=n.target.value.slice(5);n.target.selectedIndex=0,pi(t)};var G2=()=>$e.filter(n=>Zt.born(Zt.uid(n))).map(n=>n.name).join(" & "),Ho=[];function ks(n,t,e,i,s,r){if(!tn)for(let a=0;a<s/(io==="High"?1:io==="Medium"?2:4)&&Ho.length<90;a++){let o=it(n.root,t,e,i,.18,.27,.1,r??ii[a%6],0);Ho.push({m:o,s:n,v:re(Math.random()*8-4,3+Math.random()*5,Math.random()*6-3),life:.9})}}function W2(n){let t=n.grabTime==null?-1:n.t-n.grabTime;t>=1&&!n.holding&&t<1.6&&(n.holding=n.players.find((a,o)=>Math.abs(o*2-3-n.hookStart)<.85));let e=ie((t-2)/1.2),i=t<0?n.hookX||0:n.hookStart*(1-e)+4*e,s=4*e,r=6.5-2.08*(ie(t)-ie(t-1))+ie(t-1)-3.25*ie(t-3.2);if(n.hook.position.set(i,r,s),n.wire.position.set(i,(8+r)/2,s),n.wire.scale.y=8-r,t>=4.22){let a=n.holding;n.holding=null,n.grabTime=null,a?ks(n,4,2,4,18):rs("Try lining up the claw above a colleague")}}window.animateZone=n=>{if(ko+=n,X2(n),!!gl){for(let t of Object.values(an)){if(!Zo(t)&&!t.running&&!t.room?.start)continue;let e=t.t;Hd(t);for(let i of t.anim)i(t.players.length?t.t:tn?0:ko);if(t.keys)for(let i of t.keys)i.position.y=.81,i.material=pn[ut];if(t.flames&&(t.lastCheck==null||ko-t.lastCheck>10)&&(t.lastBirthday=G2(),t.lastCheck=ko,t.label.textContent=t.lastBirthday?"Happy birthday \xB7 "+t.lastBirthday:t.title),t.flames)for(let i of t.flames)i.visible=!(t.t-t.blown<4);t.id==="claw"&&W2(t),ze===t&&t.running&&["run","disco","space"].includes(t.id)&&Math.floor(e*2)!==Math.floor(t.t*2)&&fr([220,330,440,277,370,330,494,415][Math.floor(t.t*2)%8],.23),q2(t,e)}for(let t=Ho.length-1;t>=0;t--){let e=Ho[t];if((e.life-=n)<=0||!Zo(e.s)){e.m.removeFromParent(),Ho.splice(t,1);continue}e.v.y-=14*n,e.m.position.addScaledVector(e.v,n),e.m.rotation.z+=n*7}}};window.animatePlayer=(n,t)=>{let e=n.play;if(!e)return;let i=an[e.id],s=i.players.indexOf(n),r=n.body,a=n.root.position;if(e.phase==="Exiting"){let b=ie((e.transition+=t)*2.8);a.copy(e.from),a.z+=b*2,a.y+=Math.sin(b*Math.PI),e.size=1-b,b>=1&&uf(n);return}if(e.heart&&!Zo(i)&&(e.heart.hidden=!0),!Zo(i)&&!i.running&&e.phase!=="Entering")return;let o=i.t,l=o+s*1.47,c=s%2?1:-1,h=i.players.length,f=0,u=0,p=0,m=0,y=0,g=0,d=0,x=.15,v=0,{sin:_,cos:F,abs:I,PI:U}=Math;switch(e.size=1,i.id){case"racer":case"raft":case"spiral":case"mega":case"ufo":[f,u,p,m,y,g,x,d]=O2(i,n,e.slot);break;case"mystery":f=(e.slot-2.5)*2.38,p=6.1,u=.22,x=i.running?1.1:.32;break;case"run":{let b=o-8*(i.running?e.order:s);if(u=.82,p=-7,f=c*3.12,p+=Math.floor(s/2)*3.2,b>=0&&b<8){let L=ie(b/.48)-ie((b-7.52)/.48);f=f*(1-L)+.24*_(b*5),p=p*(1-L)+L*(-7+14*(ie(b/3)-ie((b-5)/3)));let j=b>3&&b<5;y=U*2*ie((b-3)/1.6)+U*ie((b-4.7)/.45)-U*ie((b-7.5)/.5),g=j?.21*_(b*4):.09*_(b*6),d=j?.18:.57*_(b*9),x=j?1.28:.22,u+=.1*I(_(b*9))}let M=ie((o-(i.room?.count||h)*8)/1.3)-ie((o-(i.room?.count||h)*8-3)/1.4);f=f*1.28*(1-M)+(s%4-1.5)*2*M,p=p*1.18*(1-M)+(7-Math.floor(s/4)*3)*M,m=M*.6*_((o-h*8)*2),x+=M;break}case"fans":p=s*3-9,u=1.14,y=1.2,d=1.35,x=1.3,v=.42*_(8*l),e.heart.hidden=_(l*2)<.1,Zn(e.heart,i.x,5+_(l*2),i.z+p);break;case"king":u=1.8,d=1.32,p=.45,x=.6,v=.52*_(o*4);break;case"disco":f=(s%5-(Math.min(h,5)-1)/2)*5,u=.55+.52*I(_(l*4)),p=Math.floor(s/5)*3.6-3.6,g=.27*_(l*4),y=e.mode===0?_(l*3):.35,x=1.7+_(l*3),d=.6*_(l*5),e.mode===1&&(f+=_(l*3)),e.mode===2&&(v=_(l*4));break;case"claw":f=s*2-3,u=1.4,n===i.holding&&(f=i.hook.position.x,u=i.hook.position.y-3,p=i.hook.position.z,g=.13*_(o*6));break;case"cake":{let b=(o*.48+s)%4,M=1-F(b*U/2);u=2+1.63*M+I(_(b*U))*.56,f=(4.8-M*1.63)*_(l),p=(4.8-M*1.63)*F(l),d=.3*_(o*6),x=1;break}case"keys":{let b=o*1.75+s*2,M=Math.floor(b)%12,L=b%1,j=i.keys[M],w=i.keys[(M+1)%12];f=j.position.x+(w.position.x-j.position.x)*ie(L),p=j.position.z+(w.position.z-j.position.z)*ie(L),u=1.04+2.24*_(L*U),L<.24&&(j.position.y=.62,j.material=pn[ii[M%6]]||pn[Yn],e.key!==M&&(ze===i&&i.running&&fr(260*2**(M/12)),e.key=M)),x=1;break}case"cannon":{let b=tf((o-5*(i.running?e.order:s))/5);f=-2+5*ie(b),u=2.7+9*_(b*U)-2.2*b,p=2-4*b,g=b<.5?-2*U*ie(b*2):.12*_(o*5),e.chute.visible=b>.5&&b<.99,x=2.3,i.running&&b>0&&b<.58&&t&&ks(i,f,u,p,2,ii[Math.floor(o*12)%6]),b===0&&s&&(f=-4+2*(s%4),p=5+Math.floor(s/4)*2,u=.3,x=.25),b===1&&(f=3-s*.94,p=-3,x=.2);break}case"bounce":{let b=i.running?l*.65%1:0,M=_(b*U);f=c*(2+2.8*(1-F(l*.65*U))/2),p=s>1?1.8:-2.6,u=1.72+(I(f)-2)*.46+6*M,m=U*2*ie((b-.17)/.64),x=2*M;break}case"sumo":{let b=o%3;f=c*(h===1?2:1.21+2*I(F(o*U/3))),u=1.72,y=-c*1.47,g=h<2?0:-c*1.39*(ie((b-1.5)*3)-ie((b-2.1)*2)),x=1.35,h>1&&b>1.46&&b<1.55&&i.running&&t&&ks(i,0,3,0,4,We);break}case"space":{s=e.slot,l=o*(.81+.016*s)+s*2.399;let b=l*.39+s*2.31;if(f=((s+3)%6-2.5)*7+3*_(b),p=((Math.floor(s/6)+2)%5-2)*5+2*F(b),u=5+2.6*_(b),g=.54*_(l)+l*.38,m=.33*F(l),x=1.24,y=.48*_(b),(e.mode===1||e.mode===2)&&(f=(s%6-(Math.min(h,6)-1)/2)*4,p=Math.floor(s/6)*5-10,g=m=0,u=.45+(e.mode===1?5*I(_(l*.89)):0),d=.28*_(l*4)),e.mode===3&&(x=1.5+_(l*4),d=.8*F(l*4),g=l*1.64,m=.44*_(l*2)),e.mode===4&&i.running){let M=(o-(i.changed||0)+s)%7,L=18*(1-ie(M/4));f=-19+L*F(M*3),p=8+L*.35*_(M*3),u=3+L*.46*_(M*3)+L*.36,g=M*4,e.size=1-ie(M-3),M>4&&(e.size=ie(M-4),f=19-20*ie((M-4)/3),p=8,u=3+6*_((M-4)*U/3))}if(e.mode===5){let[M,L,j,w]=i.planets[s%3];f=M+(w+3)*F(l),p=j+(w+3)*_(l),u=L+1+2*_(l),g=l}if((e.mode===2||!i.running)&&(f=(s%6-(Math.min(h,6)-1)/2)*4.2,p=Math.floor(s/6)*4-2,u=.6,g=m=y=0),f*=1.48,e.origin){let M=ie((o-i.changed)/1.1);f=f*M+(e.origin.x-i.x)*(1-M),u=u*M+e.origin.y*(1-M),p=p*M+(e.origin.z-i.z)*(1-M),M===1&&(e.origin=null)}if(i.running||(e.drift=null),!tn&&i.running&&t){let M=re(f,u,p);e.drift??=M.clone();let L=Math.min(t,.05);e.velocity.addScaledVector(M.sub(e.drift),L*92).multiplyScalar(Math.exp(-14*L)),e.drift.addScaledVector(e.velocity,L),e.mode!==4?(f=e.drift.x,u=e.drift.y,p=e.drift.z):e.drift.set(f,u,p)}else e.drift&&!tn&&e.mode!==4&&(f=e.drift.x,u=e.drift.y,p=e.drift.z);break}}let H=Dn||tn?1:ie((e.transition+=t)*2);e.phase=H<1?"Entering":i.running?"Playing":"Ready",a.set(i.x+f,u,i.z+p),H<1&&(a.lerp(e.from,1-H),a.y+=_(U*H)*1.3),r.position.y=(r.userData.lift||0)*(n.profile.manager?1.78:1.5),r.rotation.set(tn?0:m,y,tn?0:g);for(let b=0;b<2;b++){let M=b?-1:1;n.legs[b].rotation.x=d*(i.id==="fans"||i.id==="king"||i.id==="mega"||Fd.includes(i.id)?-1:M),n.arms[b].rotation.x=-x+M*d*.36,n.arms[b].rotation.z=M*(.16+v)}};var zo=[];function X2(n){if(n){for(let t=zo.length-1;t>=0;t--){let e=zo[t];e.scale.multiplyScalar(Math.exp(-3.5*n)),e.scale.x<.09&&(e.removeFromParent(),zo.splice(t,1))}if(!(tn||io==="Low"||zo.length>45))for(let t of $e){let e=t.body.userData.shoe;if(![9,10,14,17,19].includes(e)||t.hit.hidden||!t.next&&!(t.play?.id==="run"&&an.run.running))continue;let i=t.root.position;if(!(t.lastPrint&&t.lastPrint.distanceTo(i)<.39)){t.lastPrint=i.clone();for(let s of[-1,1]){let r=e===17?ii[Math.floor(ko*7)%6]:e===9?We:un,a=it(Ee,i.x+s*.28,i.y+.04,i.z,.21,.042,.34,r,0);a.rotation.y=t.body.rotation.y,zo.push(a)}}}}}var so=.65,zn=null;function ro(n,t=!1){ho();let e=an[n];ze!==e&&(zn=null),ze=e,dn.hidden=!1,e.running&&t?ra(e):t&&(document.body.classList.contains("mobileWorld")?on(e.x,2-e.z*.6,23):df(e)),ki()}function df(n){on(n.x,(n.id==="mega"?6:3)-n.z*.6,Math.max(n.w*2.18,sn*(n.d*1.32+10)),!0)}window.focusPlayerGame=n=>{if(n.play){let t=an[n.play.id];t.selected=n,ro(t.id)}};window.changeZone=n=>{zn=null,ze=null,dn.hidden=!0,n>=5&&n!==12&&ho()};window.unhookRide=()=>zn=null;function ra(n){xn(),n.view==="Overview"?df(n):zn=n}window.rideLens=n=>{if(!zn?.selected?.play||!n)return;let t=zn.selected.root.position,e=tn?1:1-Math.exp(-n*5);Ce+=(t.x-Ce)*e,Ye+=(-.6*t.z+.8*t.y+1-Ye)*e,de+=(68/Math.max(zn.view==="Rider View"?11:19,sn*(zn.view==="Rider View"?8:13))-de)*e,kn(!1)};function q2(n,t){let e=n.t;if(n.id==="mystery"&&k2(n),(n.ship||n.cars||n.paths)&&F2(n),!!n.running){if(n.id==="cannon"&&Math.floor(e/5)!==Math.floor(t/5)&&n.players[Math.floor(e/5)]&&(n.selected=n.players[Math.floor(e/5)],ze===n&&ki()),n.id==="run"){let i=Math.floor(e/8);if(i<n.players.length&&e%8>=3&&t%8<3)for(let s of[-1,1])ks(n,s*3,2,8,25,We);i<n.players.length&&Math.floor(t/8)!==i&&(n.selected=n.players[i],ze===n&&ki())}ze===n&&n.running&&t<.4&&e>=.4&&fr(330,.18),ze===n&&Fd.includes(n.id)&&Math.floor(t)!==Math.floor(e)&&e<=4&&fr(360+e*115)}}var kd=matchMedia("(max-width: 780px), (max-width: 990px) and (max-height: 550px)"),xl=localStorage.getItem("odd.layout")||"Auto Detect";function Y2(n){let t=add(n,"input");t.type="range",t.min=0,t.max=100,t.value=so*100,t.setAttribute("aria-label","Volume"),t.oninput=()=>so=t.value/100,add(n,"h3","Display");for(let e of["Auto Detect","Desktop Mode","Mobile Mode"])Qt(n,(e===xl?"\u2713 ":"")+e,()=>{xl=e,localStorage.setItem("odd.layout",e),dialog.close(),pf()}).className="chip"}function pf(){let n=xl==="Mobile Mode"||xl==="Auto Detect"&&kd.matches;document.body.classList.toggle("mobileWorld",n),n&&!ze&&(de=68/23),Bs()}function j2(n){let t=$e.find(i=>Zt.uid(i)===Zt.current());if(!t)return se("mine").click();let e=t.root.position;xn(),co=t,on(e.x,-.6*e.z+.8*e.y+1.4,18),n&&(Yo++,wn=t,de=68/18,as(1),nn(0))}function Z2(){openPanel(),add(content,"h2","Explore");for(let n of hf)Qt(content,n[0],()=>{dialog.close(),se("office").scrollIntoView(),Ld(n)}).className="chip";add(content,"h3","Map views"),Qt(content,"Reset to Office",()=>{dialog.close(),se("reset").click(),se("office").scrollIntoView()}).className="chip";for(let n of ni.querySelectorAll(".districts button"))Qt(content,n.textContent,()=>{dialog.close(),n.click(),n.dataset.zone!=null&&se("office").scrollIntoView()}).className="chip";add(content,"h3","Little Japan");for(let[n,[t,,e,i]]of Object.entries(Fi))Qt(content,t,()=>{dialog.close(),se("office").scrollIntoView(),on(e,1-i*.6,27,!0)}).className="chip";for(let[n,t,e]of ff.filter(([,i])=>typeof i=="number").slice(-9))Qt(content,n,()=>{dialog.close();let i=fe();i?sa(i,{dest:{x:t,z:e}}):on(t,-e*.6,52)}).className="chip";Qt(content,"Shops",gf).className="chip",add(content,"h3","Play together");for(let n of Object.keys(os))Qt(content,os[n],()=>{dialog.close(),bl(n)}).className="chip";for(let n of Object.values(an))Qt(content,n.title,()=>{dialog.close(),se("office").scrollIntoView(),pi(n.id)}).className="chip"}var Bd=add(ni,"div","","worldDock"),mf=add(ni,"div","","worldQuick");ni.prepend(mf);for(let[n,t]of[["World",Z2],["Profile",()=>se("mine").click()],["Backpack",()=>Zt.backpack()],["Chat",()=>se("mail").click()],["Feed",()=>se("feedBtn").click()]])Qt(Bd,n,t);function J2(){xn(),Ti(),de=68/23,kn()}for(let[n,t]of[["Reset",J2],["Shops",gf],["Follow Me",()=>j2(!0)],["Find",()=>se("find").click()],["Options",()=>se("settings").click()]])Qt(mf,n,t);kd.onchange=pf;pf();for(let n of[dn,Bd,mf]){let t;n.addEventListener("touchstart",e=>{let i=e.touches[0];t=e.touches.length===1&&e.target.closest("button")?{x:i.clientX,y:i.clientY,b:e.target.closest("button")}:null},{passive:!0}),n.addEventListener("touchend",e=>{let i=e.changedTouches[0],s=t;t=null,!(!s||e.touches.length||Math.hypot(s.x-i.clientX,s.y-i.clientY)>9||!s.b.isConnected)&&(e.preventDefault(),s.b.click())},{passive:!1})}var Qe=Object.fromEntries(Object.entries(os).map(([n,t])=>[n,{id:n,title:t,players:[],classic:!0,cap:Mn.filter(e=>e.kind===n&&e.ride?.g).length}])),ln=()=>Zt.current(),$o=n=>$e.find(t=>Zt.uid(t)===n),fe=()=>Zt.member()?$o(ln()):null,yl=document.createElement("div");yl.id="invites";ni.before(yl);var Vd=0,nd=-1,id,sd="",rd=!1,en=()=>Date.now()+Vd;function Hd(n){let t=n.room,e=n.running;n.running=!!t?.start&&en()>=t.start&&(!t.end||en()<t.end),n.t=n.running?(en()-t.start)/1e3:0,!e&&n.running&&(n.id==="claw"&&(n.grabTime=0,n.hookStart=t.hook),n.id==="mystery"&&(n.winner=$o(t.owner)),n.id==="cake"&&(n.blown=0,ks(n,0,6,0,40)),n.id==="fans"&&ks(n,0,4,1,21),ze===n&&!n.classic&&(n.saved=[Ce,Ye,68/de],ra(n),fr(550))),e&&!n.running&&(n.holding=null,n.grabTime=null,zn===n&&(zn=null))}function $2(n){if(n.now<nd)return;nd=n.now,Vd=n.now-Date.now(),window.witchSync?.(n),window.twSync?.(n),window.jpSync?.(n);let t=new Map(n.rooms.map(i=>[i.id,i]));for(let i of $e){let s=Zt.uid(i),r=n.rooms.find(o=>o.seats.some(l=>l.uid===s)),a=n.moves[s];i.liveGate&&!r&&i.root.position.set(i.cell.x,.1,i.cell.z),i.liveGate=null,i.liveRoom=r?.id,i.play&&i.play.id!==r?.id&&uf(i),i.sharedSeat&&(i.sharedSeat.kind!==r?.id||!r.start||r.start>n.now)&&(["tuk","dino"].includes(i.sharedSeat.kind)&&(i.lastCab={x:i.sharedSeat.x,z:i.sharedSeat.z}),ss(i),i.sharedSeat=null,Jo(i),i.action="idle",i.wait=12,i.root.position.set(i.cell.x,.1,i.cell.z)),(r||i.manual)&&(i.parked=!1),!r&&a&&a.stamp!==i.walkStamp&&(i.walkStamp=a.stamp,a.exit||a.jump?od(i,a):(a.from&&od(i,{ride:a.from}),T2(i,{...a}))),i.liveState=r?r.start&&r.start<=n.now?"Playing":"Waiting":a?.exit&&n.now-a.stamp<600?"Exiting":n.online.includes(s)?i.manual?"Walking":"Idle":"Offline"}for(let i of[...Object.values(an),...Object.values(Qe)]){let s=t.get(i.id);if(!s&&!i.room)continue;let r=s?.seats||[],a=[];for(let o of r){let l=$o(o.uid);if(l)if(a.push(l),i.classic){let c=Mn.filter(h=>h.kind===i.id&&h.ride?.g)[o.slot];!s.start||s.start>n.now?c&&(l.next&&(l.next.owner=null),ss(l),Object.assign(l,{wait:10,next:null,path:[],manual:null,goal:null,action:"idle",leaving:!1,liveGate:c.gate}),Jo(l)):c&&l.sharedSeat!==c&&(ss(l),l.next&&(l.next.owner=null),Object.assign(l,{manual:null,next:null,path:[],goal:null,leaving:!1,action:i.id,sharedSeat:c,seat:c,boarded:!0}),c.owner=l)}else l.play||(mn===l&&(mn=null,$t.classList.remove("choosing")),V2(l,i.id,!0)),Object.assign(l.play,{slot:o.slot,order:o.order,mode:o.mode,alienMode:o.alien}),i.room?.round!==s.round&&(l.play.drift=null,l.play.splashed=!1,l.play.origin=null)}i.room=s,i.players=a,i.selected=a.includes(fe())?fe():a[0],s?.start&&Object.assign(i,{col:s.col,row:s.row,hookX:s.hook}),Hd(i)}ny(),n.win&&id!==n.win.round&&(id=n.win.round,rd&&n.now-n.win.stamp<15e3&&Zt.sync().then(()=>{fe()&&Zt.toast("Mystery Collection \xB7 "+Qh[n.win.pick])})),rd=!0,yl.replaceChildren();for(let i of n.invites){let s=add(yl,"div",($o(i.from)?.name||"A colleague")+" invited you to join "+(an[i.game]||Qe[i.game]).title+"! ");Qt(s,"JOIN",async()=>{await ke("accept",i.id)&&Gd(i.game)}),Qt(s,"DECLINE",()=>ke("decline",i.id))}let e=JSON.stringify([ln(),n.rooms]);(e!==sd||n.moves[ln()]?.stamp===n.now)&&(sd=e,ki(),nn(0))}function Gd(n){an[n]?ro(n,!0):bl(n)}async function ke(n,t="",e={},i=""){let s=ln();try{let r=await Zt.rpc("arena",{id:t,to:i,data:{action:n,...e}});return s!==ln()?void 0:($2(r),n==="invite"&&Zt.toast("Invitation sent"),(n==="join"||n==="accept"||n==="play")&&Ti(),["start","accept","join","play","move"].includes(n)&&Dn&&se("pause").click(),!0)}catch(r){["pulse","snapshot"].includes(n)?ze&&(dn.dataset.connection="offline"):Zt.toast(r.message)}}window.pullWorld=n=>ke(n&&Zt.member()?"pulse":"snapshot");setInterval(()=>{document.hidden||window.pullWorld(!0)},24e3);document.addEventListener("visibilitychange",()=>{document.hidden||window.pullWorld(!0)});setInterval(()=>{document.hidden||(!Zt.member()||!window.socketReady?.())&&window.pullWorld()},5e3);function K2(n){openPanel(),add(content,"small",n.title),add(content,"h2","Invite to play");let t=add(content,"input");t.placeholder="Search colleagues";let e=add(content,"div");e.id="results",t.oninput=()=>{e.replaceChildren();for(let i of $e)if(i!==fe()&&i.name.toLowerCase().includes(t.value.toLowerCase())){let s=Qt(e,i.name+(i.liveRoom?" \xB7 Busy":" \xB7 Invite"),()=>{dialog.close(),ke("invite",n.id,{},Zt.uid(i))});s.disabled=!!i.liveRoom}},t.oninput()}function ki(){let n=ze;if(!n||dn.hidden)return;let t=n.room,e=t?.seats.find(o=>o.uid===ln()),i=!!e&&t.seats[0]===e,s=(o,l)=>Qt(dn,o,l);function r(o,l,c,h){let f=add(dn,"select");f.setAttribute("aria-label",o),l.forEach((u,p)=>f.add(new Option(u,p))),f.value=c,f.onchange=()=>h(+f.value)}dn.replaceChildren(),n.status=add(dn,"strong"),Wd(n);let a=fe()?.liveRoom;if(!Zt.member())add(dn,"span","Spectating \xB7 Use your personal link to join");else if(!e)a?s("Back to my ride",()=>Gd(a)):s("Play",()=>pi(n.id));else{if(i&&!t.start){if(["claw","mystery"].includes(n.id))for(let[o,l,c]of[["\u2190",-1,0],["\u2192",1,0],["\u2191",0,-1],["\u2193",0,1]])c&&n.id==="claw"||s(o,()=>{n.col=Vh((n.col||0)+l,2),n.row=Vh((n.row||0)+c,1),n.hookX=Vh((n.hookX||0)+l,4),nn(0)});s(["claw","mystery"].includes(n.id)?"GRAB!":"Play",()=>ke("start",n.id,{round:t.round,col:n.col,row:n.row,hook:n.hookX})).className="startPlay"}else(!t.start||n.id==="mystery")&&add(dn,"span","Queue \xB7 "+(t.seats.indexOf(e)+1));n.players.length<n.cap&&s("Invite",()=>K2(n)),(n.id==="space"||n.id==="disco")&&r("Movement",n.id==="space"?["Zero Gravity","Moon Gravity","Normal Gravity","Space Dance","Black Hole","Planet Orbit"]:["Twist","Shuffle","Wave"],e.mode,o=>ke("mode",n.id,{mode:o})),n.id==="ufo"&&(s(n.inside?"Exterior":"Interior",()=>{n.inside=!n.inside,ki(),nn(0)}),s("Alien "+(e.alien?"\u2713":""),()=>ke("mode",n.id,{mode:0,alien:!e.alien,transfer:e.transfer})),s(e.transfer?"Return to ground":"To Zero Gravity",()=>ke("mode",n.id,{mode:0,alien:e.alien,transfer:!e.transfer}))),n.id==="space"&&s("Catch a prop",()=>{let o=fe(),l=n.props[o.play.slot%n.props.length];l.userData.fly=o,l.userData.until=n.t+3}),n.id==="disco"&&s("Lights",()=>{n.theme=(n.theme+1)%3,nn(0)}),n.id==="mystery"&&s("Collection",()=>window.mysteryShelf(fe()))}if(!n.classic){let o=["Follow","Overview","Rider View"];r("Camera",o,Math.max(0,o.indexOf(n.view)),l=>{n.view=o[l],ra(n)})}s(fi?"Mute":"Sound",()=>{Od(),ki()}),s("\xD7",()=>{ze=null,zn=null,dn.hidden=!0})}function Wd(n){let t=n.room,e=Math.ceil((t?.start-en())/1e3),i=n.title+" \xB7 "+(e>0?"Starting in "+e:t?.start?"Playing":"Ready")+" \xB7 "+n.players.length+"/"+n.cap;n.status&&n.status.textContent!==i&&(n.status.textContent=i)}setInterval(()=>{ze&&Wd(ze);for(let n of Object.values(Qe))n.room?.start&&!n.running&&en()>=n.room.start&&(n.running=!0,window.pullWorld())},300);window.parkTime=()=>en()/1e3;function gf(){openPanel(),add(content,"h2","Shopping District"),window.shopNames.forEach((n,t)=>Qt(content,n,()=>Zt.storeView(t)).className="chip")}se("shops").onclick=gf;document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&ni.contains(dialog)&&document.body.append(dialog)});function Q2(){let n=fe();if(!n)return se("mine").click();xn(),co=n,wn=n,Li=!0;let t=n.root.position;Ce=t.x,Ye=-.6*t.z+.8*t.y+1.35,de=68/(document.body.classList.contains("mobileWorld")?16:26),se("follow").textContent="Follow \u2713",se("follow").setAttribute("aria-pressed","true"),kn(),n.tag.animate?.([{outline:"3px solid #ffce62"},{outline:"3px solid transparent"}],{duration:1100})}var ty=Qt($t,"Find me",Q2);ty.id="findMeNow";var Ko=Qt($t,"Leave \xB7 \u96E2\u958B",()=>{let n=fe()?.liveRoom;n&&ke("leave",n)});Ko.id="quitRide";Ko.hidden=!0;var $r,Gh=!1;function ey(n){let t={x:n.clientX,y:n.clientY,t:performance.now()};if($r&&t.t-$r.t<440&&Math.hypot(t.x-$r.x,t.y-$r.y)<19){$r=null;let e=fe();e&&sa(e,{walk:!0,clientX:n.clientX,clientY:n.clientY})}else $r=t}function ny(){let n=fe()?.liveRoom;Ko.hidden=!n||!!Fi[n]||!!(window.twSite?.(n)||window.witchSite?.(n)),dr(),n?Fi[n]||window.twSite?.(n)||window.witchSite?.(n)?(dn.hidden=!0,ze=null,zn=null):ze&&ze.id!==n&&(an[n]?ro(n):(ze=Qe[n],dn.hidden=!1,ki())):ze?.mine&&(ze.mine=!1,ze=null,dn.hidden=!0,zn=null),n&&ze&&(ze.mine=!0)}async function pi(n,t){let e=fe(),i=an[n]||Qe[n];if(!e)return an[n]?ro(n,!0):(ze=i,dn.hidden=!1,ki()),Zt.toast("Open your personal link to play");if(!Gh&&!(e.liveRoom&&e.liveRoom!==n&&!confirm("Leave your current activity?"))){Gh=!0;try{if(Ti(),xn(),an[n]&&ho(),n==="tuk"&&t==null&&(t=Mn.filter(s=>s.kind==="tuk"&&s.ride?.g).map((s,r)=>({i:r,d:Math.hypot(s.x-Ce,s.z+Ye/.6)})).sort((s,r)=>s.d-r.d)[0]?.i),!await ke("play",n,{slot:t}))return;ze=i,i.mine=!0,dn.hidden=!0,dr(),i.classic?(wn=e,de=68/(document.body.classList.contains("mobileWorld")?21:44),as(1),kn()):(df(i),i.running&&ra(i)),nn(0)}finally{Gh=!1}}}var wl={dino:[136,4],ship:[-84,4],cars:[-53,25],pool:[-84,25],coaster:[-51,4],boat:[0,ls(0)-2],tuk:[136,6]};function od(n,t){let e=an[t.ride],i=t.landing?[92,103]:wl[t.ride]||(e?[e.x,Math.min(e.z+e.d+1,e.x<-170?75:73)]:[t.x,t.z]),s=["tuk","dino"].includes(t.ride)&&n.lastCab?{...n.lastCab,z:n.lastCab.z+2.8}:{x:i[0],z:i[1]};e&&ho(),n.next&&(n.next.owner=null),ss(n),n.cell.owner=null;let r=Sn.filter(o=>!o.owner&&!o.station).sort((o,l)=>Ln(o,s)-Ln(l,s))[0];r.owner=n,Object.assign(n,{cell:r,manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:300,parked:!0,angle:0}),Jo(n),n.root.quaternion.identity();let a=e?s:r;if(n.root.position.set(a.x,Si(a.x,a.z),a.z),n===fe()){if(xn(),mn=null,co=n,t.jump&&n.pendingDrop&&Ln(n.pendingDrop,t)<.01){nn(0);return}Ce=a.x,Ye=1.4-a.z*.6,de=68/(document.body.classList.contains("mobileWorld")?22:46),kn(!1),nn(0)}}var iy={dino:"Ride",pool:"Swim",boat:"Board",tuk:"Ride",mystery:"Grab!",claw:"Grab!",disco:"Dance",run:"Walk",fans:"Cheer",king:"Sit",cannon:"Fire!",bounce:"Jump",space:"Float",cake:"Celebrate",keys:"Play",sumo:"Battle",racer:"Slide",spiral:"Slide",raft:"Slide",ufo:"Fly"};window.positionRide=n=>{let t=n.node.dataset.ride||n.node.dataset.play;if(!t)return!1;if(!n.strip){let r=n.strip=add(pe,"div","","rideStrip");r.dataset.facility=t,r.append(n.node),n.startBtn=Qt(r,iy[t]||"Start Ride",()=>pi(t)),n.startBtn.className="rideStart",n.more=Qt(r,"\xB7\xB7\xB7",()=>{ze=an[t]||Qe[t],dn.hidden=!dn.hidden,ki()}),n.more.setAttribute("aria-label","Ride options"),n.more.className="rideOptions"}let e=n.strip,i=fe()?.liveRoom===t;n.on!==i&&(n.on=i,e.classList.toggle("inRide",i),n.more.hidden=!i,n.startBtn.hidden=i,i&&(e.insertBefore(Ko,n.more),Ko.hidden=!1));let s=Qe[t]||an[t];if(s){let r=s.players.length+"/"+s.cap;n.count!==r&&(n.count=r,n.node.title=s.title+" \xB7 "+r,n.node.dataset.seats=r)}if(Zn(e,n.x,n.y,n.z),i){let[r,a]=ui(n.x,n.y,n.z);e.style.left="clamp(min(48%, 144px), "+r+"%, max(52%, 100% - 144px))",e.style.top="clamp(34px, "+a+"%, 100% - 82px)"}return!0};dr();{let c=function(h){if(!s||!r||o&&tn)return;o=tn,a+=h,i.clearRect(0,0,s,r),i.lineCap="round";let f=Math.min(76,r*.32,s*.125);for(let u=0;u<2;u++){let p=o?.68:a+(u?1.94:.38),m=Math.floor(p/3.1),y=p%3.1;if(y>2.48)continue;let g=.14+.065*(1+Math.sin(m*4.1+u)),d=s*(u?1-g:g),x=r*(.39+.065*Math.cos(m*3+u)),v=l[(m*3+u)%l.length];if(i.shadowColor="#572323",i.shadowBlur=2,y<.42){let U=y/.42;i.strokeStyle="#fff0a3",i.lineWidth=2,i.beginPath(),i.moveTo(d,x+(1-U)*r*.54),i.lineTo(d,x+(1-U)*r*.54+12),i.stroke();continue}let _=(y-.42)/2.06,F=f*(1-(1-_)**3),I=io==="Low"?18:32;for(let U=0;U<I;U++){let H=U*Math.PI*2/I+m*.56,b=U%2?1:.68,M=Math.cos(H)*b,L=Math.sin(H)*b,j=d+F*M,w=x+F*L+_*_*f*.62;i.globalAlpha=Math.min(1,(1-_)*1.65),i.strokeStyle=U%3?v:"#fff3bc",i.lineWidth=U%2?2.5:1.7,i.beginPath(),i.moveTo(j,w),i.lineTo(j-M*F*.22,w-L*F*.22-_*4),i.stroke(),i.fillStyle="#fff9d9",i.fillRect(j-1,w-1,2.6,2.6),U%4===0&&_>.18&&(i.globalAlpha*=.6+.4*Math.sin(U+_*19),i.fillRect(j-4,w,9,1.5),i.fillRect(j,w-4,1.5,9))}i.globalAlpha=1}},n=add($t,"div","","festiveSky"),t=add(n,"canvas");t.setAttribute("aria-hidden","true");let e=add(n,"div","","yearRibbon");e.innerHTML='<i aria-hidden="true">\u2726</i> Happy New Year <b>2027</b> <i aria-hidden="true">\u2726</i>';let i=t.getContext("2d"),s=0,r=0,a=0,o=!1;new ResizeObserver(()=>{s=t.clientWidth,r=t.clientHeight;let h=Math.min(1.6,devicePixelRatio);t.width=Math.round(s*h),t.height=Math.round(r*h),i.setTransform(h,0,0,h,0,0),o=!1,c(0)}).observe(t);let l=["#ffc242","#ff547c","#4dfaea","#ffa041","#b995ff"];window.newYearFrame=c}var Xd={},qd=["Maneki-neko","Sakura crown","Kitsune mask","Indigo yukata","Samurai crest","Matsuri coat","Fuji cap","Daruma","Paper lantern","Petal wings","Firefly halo","Sushi buddy","Ramen hat"],sy=[["\u5927\u5409","Great Blessing","Your kindness will come back to you twice over."],["\u4E2D\u5409","Middle Blessing","A small detour brings a welcome surprise."],["\u5C0F\u5409","Small Blessing","A shared snack will brighten your afternoon."],["\u5409","Blessing","Someone will remember your thoughtful words."],["\u672B\u5409","Future Blessing","Give a good idea one more day to bloom."]],Os={},ad="",no=!0,Go="Auto",Wh=!1,Sl=add($t,"div","","jpTitle");add(Sl,"strong","LITTLE JAPAN");add(Sl,"span","The Land of Surprises");var ry=Qt(Sl,"Auto",()=>{Go={Auto:"Day",Day:"Night",Night:"Auto"}[Go],ry.textContent=Go,nn(0)}),Xh=add($t,"div","","jpTimer");function xf(){openPanel(),add(content,"small","LITTLE JAPAN \u2022 GACHAPON"),add(content,"h2","Japan Collection");let n=Zt.all("japan").filter(e=>e.author===ln());add(content,"p",n.length+" / 13 \xB7 Collect all thirteen keepsakes.");let t=add(content,"div","","jpList");qd.forEach((e,i)=>add(t,"div",(n.some(s=>s.data.pick===i)?"\u{1F381}  ":"\u25CB  ")+e))}window.japanShelf=xf;function Yd(n,t){if(openPanel(),add(content,"small",n==="fortune"?"\u4ECA\u65E5\u306E\u904B\u52E2  /  BANGKOK TIME":"LITTLE JAPAN \u2022 GACHAPON"),n==="fortune"){let[e,i,s]=sy[t];add(content,"div",e,"jpPaper"),add(content,"h2",i),add(content,"p",s)}else add(content,"div",["\u{1F408}","\u{1F338}","\u{1F98A}","\u{1F458}","\u2694\uFE0F","\u{1F3EE}","\u{1F5FB}","\u{1F38E}","\u{1F3EE}","\u{1FABD}","\u2728","\u{1F363}","\u{1F35C}"][t],"jpPaper"),add(content,"h2",qd[t]),Qt(content,"Japan Collection",xf).className="chip";Qt(content,"Back to Japan",()=>dialog.close()).className="chip"}window.jpSync=n=>{Os=n,dl=(n.storm||0)+12e3;for(let t of["fortune","japanWin"]){let e=n[t];e&&e.at>n.now-7e3&&ad!==e.at&&!dialog.open&&(ad=e.at,Yd(t,e.pick),t==="japanWin"&&Zt.sync())}};function oy(){openPanel(),add(content,"small","\u9B54\u6CD5\u3089\u30FC\u3081\u3093 \u2022 30 SECOND TRANSFORMATIONS"),add(content,"h2","Magical Ramen Shop"),["Tonkotsu","Spicy Miso","Shoyu"].forEach((t,e)=>{let i=Qt(content,"",()=>{dialog.close(),jd("ramen",e)});i.className="jpDish";let s=add(i,"canvas");s.width=160,s.height=128;let r=s.getContext("2d");function a(l,c,h,f,u){r.fillStyle=u,r.beginPath(),r.ellipse(l,c,h,f,0,0,Math.PI*2),r.fill()}a(80,78,62,43,["#294564","#8b3132","#463327"][e]),a(80,59,69,46,"#f9ebd7"),a(80,58,63,40,["#eaba7b","#cb4c21","#9e542c"][e]);for(let l=0;l<8;l++)r.strokeStyle="#ffdc86",r.lineWidth=3,r.beginPath(),r.moveTo(32,44+l*4),r.bezierCurveTo(52,12+l*6,81,90+l*2,127,38+l*5),r.stroke();for(let l=0;l<=e;l++)a(46+24*l,44,17,14,"#f6b3a0"),a(46+24*l,44,11,9,"#ab5847");a(106,68,21,16,"#fff6d9"),a(107,68,11,10,"#ffa229");for(let l=0;l<9;l++)a(42+l*4,70+Math.sin(l)*6,4,3,e===1?"#a71914":"#54813d");let o=add(i,"span");add(o,"strong",t+" Ramen"),add(o,"small",["Creamy broth \xB7 Bouncy mochi","Chilli and miso \xB7 Fiery cheeks","Soy broth \xB7 Sumo swagger"][e])})}async function jd(n,t){let e=fe();if(!e)return Zt.toast("Use your personal link to play.");if(!Wh){if(n==="taiko"&&yf(),n==="fortune"&&Os.fortune?.day===new Date(en()+252e5).toISOString().slice(0,10))return Yd(n,Os.fortune.pick);if(n==="ramen"&&t==null)return oy();if(e.liveRoom!==n){Wh=!0;try{if(e.liveRoom&&(!confirm("Leave your current activity?")||!await ke("leave",e.liveRoom)))return;if(await ke("play",n,{item:t,turn:n==="capsule"?crypto.randomUUID():void 0})){let[,,i,s]=Fi[n];ze=null,dn.hidden=!0,n==="bullet"?(xn(),wn=e,Li=!0,de=68/Math.max(30,sn*20),as(1),kn()):on(i,1.6-s*.6,Math.max(30,sn*20),!0)}}finally{Wh=!1}}}}var ay=["Salmon","Tuna","Tamago","Shrimp","Cucumber","Wasabi","Matcha"],Ui,Cs=0,ld=0,ar;function yf(){!no||!window.AudioContext||(Ui??=new AudioContext,ar||(ar=Ui.createGain(),ar.connect(Ui.destination)),Ui.resume().catch(()=>{}))}function ll(n,t,e,i=!1,s=Ui.currentTime){let r=Ui.createOscillator(),a=Ui.createGain();r.type=i?"sine":"triangle",r.frequency.setValueAtTime(n,s),i&&r.frequency.exponentialRampToValueAtTime(52,s+.16),a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(e,s+.008),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(a),a.connect(ar),r.start(s),r.stop(s+t+.01)}function Zd(){if(!Ui)return;let n=no&&!Dn&&!document.hidden&&lo&&fe()?.liveRoom==="taiko"&&be.left<46&&be.right>24&&be.bottom<-53&&be.top>-74,t=Ui.currentTime;if(ar.gain.setTargetAtTime(n?so:0,t,.018),!n){Cs=0,ld=0;return}Cs<t-.1&&(Cs=t+.02);let e=[392,440,523,659,587,523,440,0,392,523,587,784,659,587,523,440];for(;Cs<t+.12;){let i=ld++%16,s=e[i];s&&ll(s,.29,.12,!1,Cs),i%2===0&&(ll(i%4?138:196,.24,.17,!0,Cs),ll(i<8?196:261.63,.4,.07,!1,Cs)),Cs+=.21}}document.addEventListener("visibilitychange",()=>{document.hidden&&ar&&(ar.gain.value=0)});function Rs(n,t){fe()?.liveRoom===n&&(n==="taiko"&&no&&(yf(),Ui&&ll(217,.38,.62,!0)),ke("interact",n,{item:t}))}window.addEventListener("keydown",n=>{n.code==="Space"&&!n.repeat&&!dialog.open&&!n.target.closest("input,textarea,button,select,[contenteditable]")&&["taiko","dohyo"].includes(fe()?.liveRoom)&&(n.preventDefault(),Rs(fe().liveRoom))});for(let[n,[t,e,i,s,r]]of Object.entries(Fi)){Qe[n]={id:n,title:t,classic:!0,players:[],cap:r},wl[n]=[i,s+5];for(let u=0;u<r;u++)Mn.push({kind:n,ride:{g:Rt(Xn,i,0,s),h:0},gate:{x:i,z:s},x:i,z:s,height:.1});let a=add(pe,"div","","jpRow");a.dataset.jp=n;let o=add(a,"span"),l=Qt(a,e,()=>jd(n)),c=add(a,"div","","jpTools");l.className="jpStart";let h=Qt(a,"EXIT",()=>ke("leave",n));h.className="jpExit";let f=(u,p)=>Qt(c,u,p);if(n==="picnic"&&(f("Feed koi",()=>Rs(n,1)),f("Tea break",()=>Rs(n,2)),f("SAKURA STORM!",()=>Rs(n))),n==="taiko"){f("BEAT \u2022 Space",()=>Rs(n));let u=f("\u266B Music on",()=>{no=!no,yf(),Zd(),u.textContent=no?"\u266B Music on":"Music off"})}n==="dohyo"&&f("PUSH!",()=>Rs(n)),n==="sushi"&&ay.forEach((u,p)=>f(u,()=>Rs(n,p))),n==="capsule"&&(Qt(a,"Collection",xf).className="jpShelf"),Xd[n]={row:a,caption:o,start:l,tools:c,exit:h,x:i,z:s}}function ly(n){Zd();let t=be.bottom<-35&&be.left<60&&be.right>-60;(t||Object.keys(Fi).includes(fe()?.liveRoom))&&x2(),Xn.visible=t,Sl.hidden=Ce>58||!t||Ye>-42||!!Fi[fe()?.liveRoom],Zh=Go==="Night"||Go==="Auto"&&((new Date(en()).getUTCHours()+7)%24>=18||(new Date(en()).getUTCHours()+7)%24<6),$t.classList.toggle("jpNight",Zh&&Ce<58&&t&&Ye<-42);let e=en(),i=fe(),s=Os.forms?.[ln()];if(Xh.hidden=!(s?.end>e),Xh.hidden||(Xh.textContent=["Mochi","Spicy","Sumo"][s.flavour]+" \xB7 "+Math.ceil((s.end-e)/1e3)+"s"),!jh)return;if(t){tn||(td+=n);for(let a of es)a(td)}let r=Qe.bullet.room;(t||r)&&yd(r?Math.max(0,Math.min(1,(e-r.depart)/38e3)):0);for(let[a,o]of Object.entries(Xd)){let{row:l,start:c,tools:h,caption:f,exit:u,x:p,z:m}=o,y=Qe[a],g=y.room,d=g?.seats.find(H=>H.uid===ln()),x=!!d,v=p,_=m+1;if(a==="bullet"&&x&&e>g.depart){let H=Vo[Math.floor(d.slot/2)];v=H.position.x,_=H.position.z+5}let[F,I]=ui(v,0,_),U=!t||F<0||F>100||I<0||I>105;if(l.hidden=!x&&(U||68/de>158),x&&U&&(F=100,I=18),!l.hidden){let H=$t.clientHeight<430&&!x;H&&Ye<-58&&Ye>-66&&68/de>=98&&(I=30+(m-91)*1.21),l.style.left="clamp(103px,"+F+"%,calc(100% - 103px))",l.style.top="clamp(4px,"+I+"%,calc(100% - "+(x&&a==="sushi"?225:x&&a==="picnic"?202:x?160:H?66:$t.clientWidth<700?156:105)+"px))",c.hidden=x,u.hidden=!x,h.hidden=!x||U,l.classList.toggle("jpActive",x);let b=y.players.length+"/"+y.cap;x&&(e<d.at?b="Arriving":a==="dohyo"?b=g.bell?g.winner?g.winner===d.uid?"Winner!":"Good match":e<g.bell?Math.ceil((g.bell-e)/1e3):"Push! "+g.score:"Waiting for a rival":a==="taiko"?b=(d.beats||0)+"/8 "+(Math.floor(e/420)%2?"\u25CF":"\u25CB"):a==="picnic"?b=dl-12e3>Math.max(d.feed||0,d.tea||0)&&e<dl?"Petal shower":e-d.tea<5e3&&d.tea>(d.feed||0)?"Matcha time":e-d.feed<5e3?"Koi feeding":"Picnic by the pond":a==="bullet"&&(b=e<g.depart?"Leaving in "+Math.ceil((g.depart-e)/1e3)+"s":["Festival","Hot springs","Shrine","Mt Fuji","Food Street","Station"][Math.min(5,Math.floor((e-g.depart)/6500))]+" \xB7 "+Math.max(0,Math.ceil((g.end-e)/1e3))+"s"));let M=y.title+" \xB7 "+b;f.textContent!==M&&(f.textContent=M)}if(g)for(let H of g.seats){let b=Mn.find(B=>B.kind===a&&B.owner&&Zt.uid(B.owner)===H.uid)?.ride.g;if(!b)continue;let M=H.slot,L=(M-(y.cap-1)*.5)*3.6,j=0,w=.18;if(a==="ramen"&&(j=-1,w=.91),a==="sushi"&&(j=-1,w=.74),(a==="onsen"||a==="picnic")&&(L=(M%3-1)*4,j=Math.floor(M/3)*3-2,w=a==="onsen"?-.24:.35),a==="taiko"&&(L=(M-1.5)*4,j=-2,w=1,xd[M].rotation.z=e-H.beat<200?.13:0),a==="dohyo"&&(L=(M?1:-1)*2+(g.score||0)*1.58,j=-2,w=.88),a==="bullet"){let G=Vo[Math.floor(M/2)].localToWorld(re(M%2?1.5:-1.5,.84,0));L=G.x-p,j=G.z-m,w=G.y,ln()===H.uid&&e>=g.depart&&i.jpDepart!==g.depart&&(i.jpDepart=g.depart,wn=i)}let A=Math.max(0,Math.min(1,1+(e-H.at)/1800));b.position.set(p+L*A,.1+(w-.1)*A,m+5+(j-5)*A)}}}window.japanTick=ly;var cy=new qr(1,16,12);function Pi(n,t,e,i,s,r,a,o){let l=new Ge(cy,pn[o]??=new Wn({color:o}));return l.position.set(t,e,i),l.scale.set(s,r,a),n.add(l),l}function hy(n,t){let e=Rt(n.root,0,0,0),i=(...o)=>Pi(e,...o),s=[16774630,15680821,15972235,3439764][t],r=i(0,.82,0,t===3?.55:.85,.75,.66,s);t===3&&(r.scale.z=.44);for(let o of[-1,1])i(o*.27,.18,.05,.225,.19,.27,t===3?2248821:s),i(o*(t===3?.51:.78),.95,.04,.2,.32,.22,s).rotation.z=o*.55,t===3&&(it(e,o*.15,1.16,.36,.1,.62,.09,ut).rotation.z=-o*.54);let a=Rt(e,0,.02,.07);for(let o of n.body.children.slice(4))o.visible&&o.name!=="garment"&&o.name!=="expression"&&o.position.y>1.33&&a.add(o.clone());for(let o of[-1,1])i(o*.17,1.61,.49,.055,t===3?.018:.065,.026,vt),i(o*.294,1.5,.47,.096,.046,.023,16746627);if(i(0,1.465,.501,.096,t===1?.088:.039,.022,9647176),t===0&&(i(0,2.13,0,.25,.17,.24,16750373),i(.12,2.3,0,.13,.052,.082,En)),t===1)for(let o of[-1,1])it(e,o*.18,1.74,.49,.2,.043,.06,vt).rotation.z=o*.36;return t===2&&(i(0,2.18,0,.27,.21,.26,vt),i(0,.52,0,.85,.18,.681,2963803),it(e,0,.43,.652,.41,.53,.081,2963803)),t===3&&(it(e,0,2.18,0,.68,.18,.53,ut,.08),i(0,.79,0,.592,.14,.49,1519180)),e}function fy(n,t){let e=Rt(n.root,0,0,0);if(t==="ramen"){Pi(e,0,0,0,.66,.36,.63,ut),Pi(e,0,.18,0,.63,.14,.6,13930821);for(let i of[-1,1])it(e,.3+i*.092,.64,0,.05,1.26,.05,_e).rotation.z=-.39}if(t==="picnic"&&(Pi(e,0,0,0,.32,.28,.32,ut),Pi(e,0,.21,0,.28,.05,.28,6394951)),t==="taiko")for(let i of[-1,1])it(e,i*.54,1.27,.64,.12,.12,1.34,_e);if(t==="fortune"&&(it(e,0,1.1,.74,.52,.74,.52,_e),it(e,0,1.64,.74,.12,.76,.13,ut)),t==="capsule")for(let i of[-1,1])Pi(e,0,0,0,.63,.36,.63,i<0?ut:15880039);if(t==="sushi"){it(e,0,0,0,.94,.36,.52,ut),it(e,0,.26,0,1.14,.23,.65,16740183);for(let i of[-1,1])Pi(e,i*.31,0,0,.112,.084,.04,16007730),Pi(e,i*.19,-.11,.05,.047,.13,.05,6413050)}return e}window.jpPose=n=>{let t=en(),e=Zt.uid(n),i=Fi[n.liveRoom]?n.liveRoom:"",s=Qe[i]?.room,r=s?.seats.find(f=>f.uid===e),a=Os.forms?.[e],o=r?(t-r.at)/1e3:0,l=i==="onsen"?3:i==="dohyo"?2:i==="ramen"&&o>4?r.flavour:!i&&a?.end>t&&!n.play&&!n.seat?a.flavour:-1;l!==n.jpKind&&(n.jpSuit&&(n.jpSuit.removeFromParent(),n.jpSuit=null,n.body.visible=!0),n.jpKind=l,l>=0&&(n.jpSuit=hy(n,l),n.body.visible=!1)),n.jpID!==i&&(n.jpProp?.removeFromParent(),n.jpID=i,n.jpProp=i?fy(n,i):null,!i&&n.jpMarked&&(n.icon.textContent="",n.jpMarked=!1));let c="",h=tn?0:di;if(n.jpSuit){let f=n.jpSuit,u=n.next?1:.24,p=[5,11,6,2][l],m=Math.sin(h*p);f.scale.setScalar((n.profile.manager?1.64:1.43)*(i==="ramen"?Math.min(1,.65+(o-4)*.25):1)),f.rotation.y=i==="dohyo"?(r.slot?-1:1)*1.2:i?0:n.body.rotation.y,f.rotation.z=m*.14*u,f.position.y=Math.abs(m)*.19*u,l===1&&(c=Math.sin(h*4)>.47?"\u{1F525}":"\u{1F4A8}"),l===2&&n.next&&(c="\u{1F4A5}",f.position.x=.052*Math.sin(h*18)),l===3&&(f.position.y+=.19*Math.sin(h*2),c="\u2668")}if(r){let f=n.jpProp;if(f.visible=o>=0,o<0)n.legs[0].rotation.x=Math.sin(o*11)*.61,n.legs[1].rotation.x=-n.legs[0].rotation.x;else if(i==="ramen")f.position.set(0,1.43+.36*Math.sin(o*6),.83),f.rotation.x=.42*Math.sin(o*6),o<4&&(n.body.scale.x*=1+Math.max(0,o-1)*.14),n.arms[0].rotation.x=n.arms[1].rotation.x=-1.3-.38*Math.sin(o*6),c=o>4?"\u2728":"\u2668";else if(i==="fortune")n.body.rotation.x=.55*Math.abs(Math.sin(o*2)),f.rotation.z=.36*Math.sin(o*14),c="\u{1F38B}";else if(i==="capsule")f.position.set(0,1.14+Math.max(0,2-o*2),.9),f.rotation.y=o*5,f.children.forEach((u,p)=>u.position.y=(p?1:-1)*(.16+Math.max(0,o-2)*.62)),c=o>2?"\u{1F381}":"";else if(i==="sushi"){let u=(t-r.bite)/1e3;if(f.visible=u<1,f.visible&&(f.position.set(0,1.34+.47*u,.86),n.arms[0].rotation.x=-1.45),u<3&&r.food===5)f.visible=!0,f.children.forEach((p,m)=>p.visible=m>1),f.position.set(0,1.59,.56);else for(let[p,m]of f.children.entries())m.visible=p<2;u<3&&(c=r.food===5?"\u{1F975}\u{1F4A8}":r.food===6?"\u{1F3B5}":"\u{1F495}",n.body.rotation.z=Math.sin(o*11)*.19,r.food===6&&(n.body.position.y+=.45*Math.abs(Math.sin(o*8))))}else if(i==="taiko"){let u=Math.max(0,1-(t-(r.beat||0))/320);for(let p=0;p<2;p++)f.children[p].rotation.x=u*1.44-1,n.arms[p].rotation.x=-1.65+u;c=r.beats>=8?"\u{1F386}\u2728":u?"\u266B":""}else i==="dohyo"&&n.jpSuit?(n.jpSuit.rotation.z=s.winner&&s.winner!==e?1.32:t-r.push<240?.3:0,c=s.winner===e?"\u{1F3C6}":s.bell>t?String(Math.ceil((s.bell-t)/1e3)):""):i==="picnic"&&(n.body.rotation.z=.08*Math.sin(o*1.6+r.slot),f.visible=t-r.tea<4900&&r.tea>(r.feed||0),f.position.set(.4,1.23+.25*Math.sin(o*4),.71),(f.visible||t-r.feed<5e3)&&(n.arms[0].rotation.x=-1.41+.31*Math.sin(o*4)),c=f.visible?"\u{1F375}":t-r.feed<5e3?"\u{1F41F}":Math.sin(o*1.3+r.slot)>.68?"\u{1F4AC}":"")}e===ln()&&Os.fortune?.pick===0&&t-Os.fortune.at<3600&&(c="\u{1F31F}\u2728"),(c||n.jpMarked)&&(n.icon.textContent=c,n.jpMarked=!!c,c&&Zn(n.icon,n.root.position.x+1.45,n.root.position.y+3.2,n.root.position.z))};window.pickSushi=n=>{if(fe()?.liveRoom!=="sushi")return!1;let t=pe.getBoundingClientRect(),e=new Uo;e.setFromCamera({x:2*(n.clientX-t.left)/t.width-1,y:1-2*(n.clientY-t.top)/t.height},be);let i=e.intersectObjects(Yh,!0)[0];return i?(Rs("sushi",Yh.indexOf(i.object.parent)%7),!0):!1};setInterval(()=>{Dn&&!document.hidden&&lo&&(Object.keys(Os.forms||{}).length||$e.some(n=>n.jpSuit||n.jpID))&&nn(0)},700);window.reframeJapan=()=>{let n=fe()?.liveRoom,t=Fi[n];!t||n==="bullet"&&wn||(xn(),Ce=t[2],Ye=1.6-t[3]*.6,de=68/Math.max(30,sn*20))};{let G=function(V=117,O=97,ft=126){on(V,1-O*.6,ft,!0)},et=function(){dialog.close(),se("office").scrollIntoView(),v&&G(...$t.clientWidth<760?[91,102,39]:[117,106,126])},rt=function(){openPanel();let V=add(content,"div","","twBanner");if(add(V,"small","TAIWAN   \u2022   \u53F0 \u7063"),add(V,"h2","LITTLE TAIWAN \u{1F1F9}\u{1F1FC}"),add(V,"p","The Island of Endless Fun"),!v){add(V,"strong","Connecting\u2026"),add(V,"p","Please reopen Little Taiwan once the world is connected.");return}Qt(V,v.private?"PRIVATE PREVIEW \u2014 ENTER TAIWAN":"ENTER TAIWAN",et).className="chip";for(let[O,ft,gt,st]of[["Night Market",91,102,44],["Taipei City",141,94,48],["Jiufen & Pingxi",139,117,49],["Alishan",138,155,74]])Qt(content,O,()=>{et(),G(ft,gt,$t.clientWidth<760||$t.clientHeight<425?Math.min(40,st):st)}).className="chip";Qt(content,"Pingxi \u2022 All wishes",Ut).className="chip",add(content,"h3","Explore Taiwan");for(let[O,,ft,gt]of Object.values(v.sites))Qt(content,O,()=>{et(),G(ft,gt-2,Math.max(26,sn*20))}).className="chip"},wt=function(){let V=[];for(let O=57;O<=166.5;O+=1.5)for(let ft=79.5;ft<=187.5;ft+=1.5){if(O<69&&Math.abs(ft-106.5)>1.6||Object.values(v.sites).some(([,,st,St])=>Math.abs(O-st)<8.4&&ft<St+1&&ft>St-10))continue;let gt={x:O,z:ft,tw:!0};Sn.push(gt),V.push(gt),zi.set(Oi(O,ft),gt)}for(let O of[...V,...Sn.filter(ft=>ft.x===55.5&&ft.z>100)])O.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([ft,gt])=>zi.get(Oi(O.x+ft,O.z+gt))).filter(Boolean)},Tt=function(V,O,ft){openPanel(),add(content,"small","LITTLE TAIWAN   \u2022   \u53F0\u7063"),add(content,"h2",V),O.forEach((gt,st)=>Qt(content,gt,()=>{dialog.close(),ft(st)}).className="chip")},le=function(V,O){Qe[V].room?.seats.find(gt=>gt.uid===ln())&&ke("interact",V,{item:O})},ce=function(){wt();for(let[V,[O,ft,gt,st,St]]of Object.entries(v.sites)){Qe[V]={id:V,title:O,classic:!0,players:[],cap:St},wl[V]=[gt,st+3];for(let Q=0;Q<St;Q++)Mn.push({kind:V,ride:{g:Rt(i,gt,0,st),h:0},gate:{x:gt,z:st},x:gt,z:st,height:.1});let Mt=add(pe,"div","","jpRow twSite"),Yt=add(Mt,"span"),z=Qt(Mt,ft,()=>kt(V)),C=add(Mt,"div","","twTools");V==="wish"&&(Qt(Mt,"All wishes",Ut).className="skyRead"),Mt.dataset.tw=V,z.className="jpStart";let P=Qt(Mt,"EXIT",()=>ke("leave",V));P.className="jpExit";let W=(Q,ct)=>Qt(C,Q,ct);if((V==="sky101"||V==="ali")&&(W("ENJOY THE VIEW",()=>{M=!M,M?G(118,148,Math.max(106,sn*40)):(xn(),wn=fe(),de=68/Math.max(26,sn*22),as(1),kn())}),V==="sky101"&&W("SKY ADVENTURE",()=>{wn=fe(),M=!1,de=68/Math.max(29,sn*23),le(V,1)})),V==="lion"){let Q=W("\u266B On",()=>{b=!b,b&&S(),Q.textContent=b?"\u266B On":"Muted"})}a[V]={row:Mt,name:Yt,go:z,tools:C,exit:P,x:gt,z:st}}},Kt=function(){let V=Rt(i,0,0,0),O=Rt(V,0,0,0),ft=[],gt=[],st=2306652,St=16775149,Mt=1644326;V.scale.setScalar(2.25),L(O,0,.89,0,.7,.68,.48,st,.07),L(O,0,1.07,.25,.23,.29,.04,St),L(O,0,1.07,.29,.09,.23,.04,l),L(O,0,1.57,0,.91,.78,.77,St,.15),L(O,0,1.93,-.03,1,.35,.87,6830375,.14),L(O,.22,1.8,.35,.51,.19,.19,6830375,.06).rotation.z=-.22;let Yt=L(O,0,1.37,.4,.14,.1,.05,8857146,.02);for(let z of[-1,1]){let C=Rt(O,z*.17,.6,0);ft.push(C),L(C,0,-.23,0,.3,.48,.36,st),L(C,0,-.49,.04,.32,.2,.46,Mt),L(O,z*.18,1.55,.39,.08,.12,.04,Mt),L(O,z*.16,1.05,.27,.09,.33,.04,c).rotation.z=-z*.42,L(O,z*.44,.99,z>0?.22:0,.23,.47,.32,st,.08).rotation.x=z>0?-1.45:0,L(O,z*.43,z>0?1.06:.7,z>0?.49:0,.23,.23,.25,St,.08);let P=Rt(V,z*.72,2,0);gt.push(P),L(P,0,0,0,.21,.16,.1,f,.04),L(P,.075,.15,0,.06,.34,.08,f),L(P,.14,.3,0,.17,.08,.08,f)}L(O,.32,1.17,.54,.085,.5,.09,Mt).rotation.z=.65,j(O,.17,1.35,.54,.12,.12,.12,f),ae=z=>{let C=Math.sin(z*7),P=Math.sin(z*.13);V.position.set(105+29*P,.56+Math.abs(C)*.12,99.5),Zn(xe,V.position.x,V.position.y+5.45,V.position.z),V.rotation.y=.85*Math.tanh(5*Math.cos(z*.13)),ft[0].rotation.x=C*.5,ft[1].rotation.x=-C*.5,Yt.scale.y=1+.65*Math.sin(z*12),gt.forEach((W,Q)=>{W.position.y=1.8+(z+Q*.7)%1.4,W.rotation.z=.23*Math.sin(z*4+Q)})}},He=function(){Kt(),F=!0;let V=Rt(i,0,0,0),O=(...C)=>L(V,...C),ft=(...C)=>j(V,...C),gt=(C,P,W,Q=.14)=>gn(V,re(...C),re(...P),Q,W);function st(C,P,W){O(C,P,W,.84,1.2,.84,l,.24),O(C,P-.68,W,.34,.54,.35,f),O(C,P+.63,W,.53,.18,.55,f)}function St(C,P,W,Q,ct){for(let lt=0;lt<5;lt++){O(C,P+lt*.38,W,Q-lt*1.25,.48,6-lt*1.07,ct);for(let qt of[-1,1])O(C+qt*(Q/2+lt*.32-.4),P+lt*.28,W,1,.45,5-lt*.88,ct)}O(C,P+1.9,W,Q-3,.24,.53,f)}function Mt(C,P,W){O(C,W*.33,P,.56,W*.68,.56,m);for(let Q=0;Q<3;Q++)O(C,W*(.55+Q*.19),P,3.1-Q*.71,1.78,3.1-Q*.71,[2381641,3437148,5477740][Q],.37)}function Yt(C,P,W){O(C,W+2,P,5.2,4,4,m);for(let Q=-1;Q<=1;Q++)O(C+Q*1.44,W+2.4,P+2,1.1,1.85,.12,Q?f:l);O(C,W+4.34,P,5.9,.69,4.7,c),st(C+2,W+3.26,P+2.47)}O(118,-.52,110,104,1,66,7575153),O(91,.04,100,46,.14,42,4538968),O(141,.04,90,53,.16,21,7902362),O(140,.05,113,52,.16,24,12290920);for(let C of[100,121])O(117,.16,C,99,.25,4.2,14599318);for(let C of[91,115,140])O(C,.18,101,3.9,.28,42,14334607);for(let C=0;C<=19;C++){let P=51+C,W=.32+4.3*Math.max(0,1-((C-7)/7)**2);O(P,W,106.5,1.02,.39,4.8,m);for(let Q of[-1,1])O(P,W+.9,106.5+2.18*Q,1.1,.18,.21,l),O(P,W+.4,106.5+2.18*Q,.14,.85,.14,l)}for(let C=0;C<22;C++)O(69+C*2,.23,100,1.38,.06,.16,h),C%3===0&&st(69+C*2,5.35+Math.cos(C*.31),99);for(let C=0;C<4;C++)for(let P=0;P<2;P++)Yt(118+C*5.5,106+P*3.1,2.85-P*1.42);for(let C=0;C<10;C++)O(115,.41+C*.45,114-C,3,.55,1,h),st(113,2+C*.45,114-C);for(let[C,P]of["pearl","tofu","cutlet"].entries()){let[,,W,Q]=A(P),ct=[9915529,13586729,13580593][C];O(W,2.6,Q-6,16,5,2,c);for(let lt of[-1,1])O(W+lt*7.6,3,Q-2,.47,6,.5,m),st(W+lt*6.9,4,Q-1.9);for(let lt=-6;lt<=6;lt++)O(W+lt*1.27,5.7,Q-4,1.29,.45,6,lt%2?ct:h),O(W+lt*1.27,5.26,Q-1,1.29,1,.54,lt%2?ct:h,.17);if(O(W,1.05,Q-2,15.7,1.9,1.72,ct),O(W,2,Q-2,16,.3,2,h),w(V,W,6.54,Q-1.3,12,2.12,["\u73CD\u73E0\u5976\u8336","\u9165\u70B8\u81ED\u8C46\u8150","\u8D85\u5927\u96DE\u6392"][C],["#7c3265","#ac4422","#ab3026"][C]),C===0){O(W,8.2,Q-4,3.74,4.76,3.74,14788709,.54),O(W,10.62,Q-4,4.22,.46,4.2,h),O(W+.58,11.9,Q-4,.46,2.8,.46,l).rotation.z=-.29;for(let lt=-2;lt<3;lt++)ft(W+lt*.69,8.3+.37*Math.cos(lt*4),Q-2.11,.32,.33,.33,3745083),O(W+lt*1.9,2.77,Q-2,.89,1.25,.84,y[(lt+2)%4],.2)}else if(C===1){for(let lt=-2;lt<3;lt++)O(W+lt*1.49,2.63,Q-2,1.37,.93,1.1,15772497,.14),O(W+lt*1.49,3.13,Q-2,.41,.17,.53,p);for(let lt=-1;lt<=1;lt++)O(W+lt*2,7.6,Q-4,1.93,2.51,2.58,f,.22).rotation.z=lt*.3}else for(let lt=0;lt<3;lt++)ft(W+lt-1,8+lt*.59,Q-4,2.4,1.45,.86,15830052).rotation.z=lt*.52}for(let C=0;C<8;C++){let P=3+C*3.31;for(let W=0;W<4;W++){let Q=6.9+W*.57;O(128,P+W*.77,92,Q,.81,Q,2653051),O(128,P+W*.77+.35,92,Q+.2,.16,Q+.2,9492685)}for(let W of[-1,1])O(128+4.36*W,P+2.43,96,.71,.83,.71,f)}O(128,1.53,92,12,3,10,c),O(128,30,92,3,5,3,o),O(128,35,92,.4,7,.4,h),O(128,28.19,94,11,.49,10,h),w(V,128,26.72,98,6,2,"TAIPEI 101","#215652"),Le=Rt(i,128,0,98),L(Le,0,0,0,9,.45,3,f);for(let C of[121,135])for(let P=0;P<4;P++)O(C,2+P*1.35,90,3,1.24,4,P%2?o:c);for(let C=0;C<4;C++)O(152,.38+C*.34,115,18-C,.48,8-C,9866113);for(let C=-2;C<=2;C++)O(152+C*3,4,115,.71,6,.72,l),st(152+C*3,5,117);St(152,6.5,113,17,p),St(152,9.1,113,11,l),w(V,152,7.6,117,8,2,"\u7948 \u798F \u5BAE","#572834");for(let C of[143,161])ft(C,1.3,117,1,1.37,.9,10724762),ft(C,2.53,117,1,1,1,12567471);for(let C=0;C<15;C++){let P=Rt(i,0,0,0);L(P,0,0,0,1,1.52,1,y[C%4],.18),L(P,0,-.75,0,.76,.25,.7,f),Wt.push(P)}for(let C=0;C<14;C++){let P=Rt(i,0,0,0);if(j(P,0,0,0,1.11,1.02,1.02,C%2?f:l),L(P,0,.91,0,.6,.41,.77,f),!C){L(P,0,0,0,2.89,2.11,2.29,l,.49);for(let W of[-1,1])j(P,W*.77,.55,1.18,.43,.46,.24,h),j(P,W*.77,.6,1.4,.18,.22,.12,c),L(P,W*.94,1.23,0,.34,1.4,.38,f).rotation.z=-W*.48;L(P,0,-.52,1.19,1.89,.42,.37,h)}ee.push(P)}for(let C=0;C<42;C++)Lt.push(L(i,0,0,0,.27,.63,.29,C%2?f:l));for(let C=0;C<9;C++)st(92+C*3,5,126),O(92+C*3,2.5,126,.12,5,.15,m);function z(C,P,W,Q=0){let ct=new ts(C.map(([E,D,X])=>re(E,X||.42,D)),!0),lt=ct.getLength(),qt=Math.ceil(lt/.93);for(let E=0;E<qt;E++){let D=E/qt,X=ct.getPointAt(D),R=ct.getTangentAt(D),k=Math.atan2(-R.z,R.x);if(O(X.x,X.y,X.z,1.15,.25,P,W).rotation.y=k,Q){for(let Z of[-1,1])O(X.x+R.z*Z,X.y+.19,X.z-R.x*Z,1.2,.16,.16,11183512).rotation.y=k;E%4===0&&O(X.x,X.y*.5,X.z,1.25,X.y,1.5,m)}else E%3===0&&(O(X.x,X.y+.14,X.z,1.29,.06,.21,f).rotation.y=k)}return ct}O(118,-.74,166,104,1.42,48,5801322),O(80,.21,112,20,.34,18,6391395);for(let C=0;C<4;C++)for(let P=0;P<5;P++)O(75+2.5*C,.5+C*.24,106+P*2,2.27,.93,1.65,P%2?8760657:6330168,.25);for(let C=0;C<5;C++)Mt(72+C*3,117,4+C%3);w(V,80,3.6,115,10,1.88,"\u963F\u91CC\u5C71\u8336\u5712","#245541");for(let C=0;C<20;C++){let P=70+4.98*C,W=4.1+Math.cos(C*2)*2.2+Math.sin(C)*1.36;for(let Q=0;Q<5;Q++)O(P,W*(Q/5),184,9.3-1.68*Q,W*.34,9.7-1.7*Q,[3298893,4286808,5669985,7445106,11321736][Q],.42);Mt(P,178+C%2,4+C%4)}for(let C=0;C<3;C++)for(let P=0;P<8;P++)Mt(75+P*3.6,147+C*4.2,4+Math.sin(P)*1.6+C),Mt(130+P*3.5,158+C*3.55,5.4+C+Math.cos(P));for(let C=0;C<6;C++)for(let P=0;P<10;P++)O(97+P*2.84,.44+.19*C,161+C*1.74+.88*Math.sin(P*.6),2.74,1.13,1.48,C%2?10271048:6923077,.25);for(let C=0;C<8;C++)O(112+Math.sin(C*.65)*1.4,.13,143+C*2.15,4,.23,2.33,7650744);for(let C of[119,124,129])Yt(C,146,0),Mt(C,151,4);for(let C=0;C<4;C++)O(144,1.8,147,15,3.6,4.3,11619894),O(139+C*3.3,2,149.2,2.15,2.4,.23,h);St(144,3.91,147,16,c),w(V,144,5.1,150,13,2,"\u963F\u91CC\u5C71 \u2022 ALISHAN","#763332"),me=z([[153,96],[141,100],[117,100],[91,100],[73,100],[69.5,109],[69.5,139],[70,166],[76,175],[103,175],[141,175],[161,174],[167,165],[166,129],[166,102],[164,89],[154,85],[144,88],[145,94]],4.35,4277586),ue=z([[149,153],[158,151],[161,137,2],[155,127,3],[126,125,2],[99,123,3],[78,124,4],[75,134,4],[83,140,3],[98,141,1],[104,149],[94,157,1],[80,159,2],[76,165,3],[89,170,2],[124,170],[155,169],[158,163],[150,158]],3.32,4863536,1);for(let C=0;C<6;C++){let P=145+C*2.86;O(P,.74,91,2.57,.73,1.28,c);for(let W of[-1,1])ft(P+W*.83,.46,91,.46,.46,.42,vt);O(P+.73,1.4,91,.54,1.24,1.14,y[C%4])}w(V,153,3.87,91,12,1.82,"\u74B0\u5CF6 \u2022 SCOOTERS","#165448");for(let C=0;C<4;C++){let P=Rt(i,0,0,0);xt.push(P),L(P,0,.68,0,6.3,1.31,3.5,l,.16),L(P,0,1.27,0,6.34,.28,3.56,h),L(P,0,1.94,-1.55,6.22,1.88,.29,l);for(let W of[-1,1]){L(P,W*1.51,2,-1.34,2.45,1.17,.24,16763508);for(let Q of[-1,1])j(P,W*1.91,.26,Q*1.61,.55,.55,.28,c)}C||(L(P,2.31,2,0,1.9,2.33,3.46,l),L(P,2.38,3.31,0,2.19,.34,3.73,c),j(P,3.32,1.59,0,.23,.48,.48,h))}for(let C=0;C<12;C++)Mt(70+C*1.66,129+C%3*2,4+C%4),Mt(121+C*1.72,128+C%2*2,4+C%5);for(let C=0;C<5;C++)for(let P=0;P<6;P++)O(93+C*2,.56,128+P*1.39,1.79,.92,1.2,P%2?5275971:8956237,.29);for(let C of[-1,1])O(80,4,138+2.7*C,5,7,1.65,c);O(80,8,138,6,2,7,4677975,.48),Ne=j(i,140,5,164,4,4,1,16758098),K=new Fn({color:16758360,transparent:!0,opacity:.35}),Ne.material=K;for(let C=0;C<6;C++){let P=Rt(i,0,0,0),W=[o,u,l,c,f,m][C];Gt.push(P),L(P,0,.94,0,2.7,.97,1.09,W,.3),L(P,.9,1.53,0,.51,1.6,1.02,W),L(P,.88,2.19,0,.32,.27,1.9,c),j(P,1.24,1.83,0,.26,.35,.38,h);for(let Q of[-1,1])j(P,Q*1.04,.46,0,.54,.54,.52,c)}for(let C=0;C<6;C++){let P=Rt(i,0,0,0);Dt.push(P),L(P,0,0,0,1.64,2.38,1.64,l,.36),L(P,0,-1.22,0,1.2,.37,1.16,f)}for(let C=0;C<6;C++){let P=144+C*3.72;O(P,2,80,3.57,3.9,3.4,C%2?p:c),O(P,4.16,80,3.82,.42,3.81,m);for(let W=0;W<3;W++)O(P+(W-1)*.92,2.46,81.78,.64,1.35,.2,f)}for(let C=0;C<8;C++)Mt(117+C*1.54,135+C%2*1.2,3.1+C%4);for(let C=0;C<12;C++){let P=70+C%6*7.2,W=C<6?79:102;O(P,1.56,W,.18,3,.18,m),st(P,3.29,W)}for(let[C,P,W,Q]of[[69.5,92,"\u5976 \u8336","#722662"],[112,92,"\u8C46 \u8150","#ac3026"],[69.5,113,"\u591C \u5E02","#225652"],[112,113,"\u96DE \u6392","#8f2520"]])O(C,2.5,P,.27,5,.27,m),w(V,C,4.7,P,3.66,1.8,W,Q);for(let C=0;C<3;C++){let P=124+C*5;O(P,.35,116,3.1,.48,1.7,m),O(P,.95,116,2.1,1.1,1.4,l);for(let W of[-1,1])O(P+W*.84,1.7,116,.23,2.6,.23,m);O(P,3.02,116,3.26,.35,2,f),st(P,2.21,117)}for(let C of[-1,1])O(150+C*6,.81,135,.38,1.78,.38,m),O(150+C*6,1.6,135,1.11,.35,1.24,f);for(let C=0;C<7;C++){let P=71+C*3.2,W=3+Math.sin(C*2)*2;for(let Q=0;Q<4;Q++)O(P,W*Q*.32,121.2,5.6-Q,.98,3.7-Q*.7,[3237464,4683621,6655344,9152121][Q],.32)}oo(V)},S=function(){window.AudioContext&&(Xt??=new AudioContext,Xt.resume().catch(()=>{}))},at=function(V){if(!b||!Xt||document.hidden||!lo||V-N<.32)return;N=V;let O=Xt.createOscillator(),ft=Xt.createGain(),gt=Xt.currentTime;O.frequency.value=Math.floor(V*3)%2?193:290,O.frequency.exponentialRampToValueAtTime(60,gt+.2),ft.gain.value=Math.max(.001,so*.4),ft.gain.exponentialRampToValueAtTime(.001,gt+.29),O.connect(ft),ft.connect(Xt.destination),O.start(),O.stop(gt+.3)},_t=function(V,O,ft,gt=0){ft=(ft%1+1)%1;let st=O.getTangentAt(ft);V.position.copy(O.getPointAt(ft)),V.position.x+=st.z*gt,V.position.z-=st.x*gt,V.rotation.y=Math.atan2(-st.z,st.x)},Ut=function(){openPanel(),add(content,"h2","Pingxi \u2022 \u5929\u71C8\u5FC3\u9858");let V=(v?.lanterns||[]).filter(O=>O.end>en()).reverse();V.length||add(content,"p","The sky is waiting for its first wish.");for(let O of V){let ft=add(content,"p",O.text,"skyLine");ft.dataset.until=O.end,add(ft,"small",new Date(O.at).toLocaleString("en-GB",{timeZone:"Asia/Bangkok"})+" \xB7 Bangkok")}},Pt=function(V){let O=v.lanterns;if(!O?.length)return;let[ft,gt]=ui(129,0,121),st=$t.clientWidth,St=$t.clientHeight;if(ft<0||ft>100||gt<0||gt>110)return;let Mt=Math.min(O.length,st<680?1:st<1100?2:3),Yt=Math.floor(V/8500)*Mt;for(let z=0;z<Mt;z++){let C=O[(Yt+z)%O.length],P=e[z];C.end<=V||(P.hidden=!1,P.textContent!==C.text&&(P.textContent=C.text),P.style.setProperty("--glow",["#a83329","#905000","#11645e","#983758"][C.color]),P.style.left=Math.max(92*Mt/2,Math.min(st-92*Mt/2,ft*st/100))+(z-(Mt-1)/2)*184+"px",P.style.top=Math.max(43,Math.min(St-145,gt*St/100-157))+(tn?0:Math.sin(H+z)*6)+"px")}},ge=function(V,O){let ft=(...st)=>j(V,...st),gt=(...st)=>L(V,...st);if([0,1,11].includes(O)){let st=Rt(V,1.93,.7,.19);V.pet=st,L(st,0,0,0,1.26,1.24,1.04,O===0?f:O===1?2368310:l,.3);for(let St of[-1,1])j(st,St*.24,.09,.52,.097,.1,.067,h),O===1&&j(st,St*.46,.61,0,.21,.22,.21,c),O===11&&j(st,St*.46,-.51,.53,.26,.26,.12,c);if(O===1)for(let St of[-1,1])L(st,St*.15,-.31,.54,.39,.11,.11,h).rotation.z=St*.5;if(!O){L(st,0,.87,0,.13,.87,.16,l);for(let St=-1;St<=1;St++)ft(1.93+St*.24,.36,.72,.1,.1,.1,m)}O===11&&L(st,0,.56,0,1.7,.29,1.15,h)}else if(O===2)gt(0,3.56,0,1.78,.69,1.38,f,.15),gt(0,3.94,0,.89,.13,.8,m);else if(O===3)ft(0,1.89,-.72,1.27,1.49,.46,f).rotation.z=.42;else if(O===4){gt(0,1.64,0,1.48,1.25,1.01,l);for(let st=0;st<9;st++)ft((st%3-1)*.47,1.31+Math.floor(st/3)*.36,.53,.18,.14,.07,st%2?u:h)}else if(O===5)for(let st of[-1,1])gt(st*.42,.19,.22,.81,.42,1.28,h),gt(st*.42,.42,.41,.81,.14,.54,3239105);else if(O===6)ft(0,3.06,0,1.12,.76,1,l),gt(0,3,.81,1.9,.28,.59,f);else if(O===7){for(let st=0;st<5;st++)gt(0,3.42+st*.28,0,1-st*.07,.23,1-st*.07,o);gt(0,4.83,0,.13,.46,.13,c)}else if(O===10)for(let st of[-1,1])for(let St=0;St<6;St++)ft(st*(1+St*.29),1.5+St*.28,-.33,.26,.96,.22,f).rotation.z=-st*.61;else for(let st=0;st<12;st++)gt(Math.cos(st*Ve/12)*1.47,O===8?4.06:.31,Math.sin(st*Ve/12)*1.47,.32,O===8?.59:.27,.32,O===8?l:y[st%4])},n=se("taiwanGate"),t=Qt(pe,"LITTLE TAIWAN \u{1F1F9}\u{1F1FC} \xB7 Connecting\u2026",rt);t.className="jpRow twGate";let e=Array.from({length:6},()=>{let V=add(pe,"div","","twWish");return V.hidden=!0,V}),i=Rt(Ee,0,0,0),s=[],r={},a={},o=5880233,l=14036537,c=2507612,h=16772036,f=16759364,u=16090267,p=3635300,m=9916473,y=[l,f,o,u],g=["Bubble Tea Pet","Formosan Black Bear Pet","Pineapple Cake Hat","Giant Fried Chicken Backpack","Taiwanese Floral Outfit","Blue & White Slippers","Retro Scooter Helmet","Mini Taipei 101 Hat","Sky Lantern Halo","Night Market Neon Aura","Golden Dragon Wings","Mini Forest Train Pet"],d=["Write my own wish","May we all be happy and healthy.","Good luck to our team!","More adventures together.","May our dreams take flight."],x=["Good things are coming your way.","May your day be filled with happiness.","New opportunities are waiting for you.","Wishing you peace, friendship, and good fortune."],v,_=!1,F=!1,I=0,U=!1,H=0,b=!0,M=!1,L=(V,...O)=>it(V,...O),j=(V,O,ft,gt,st,St,Mt,Yt)=>Pi(V,O,ft,gt,st,St,Mt,Yt),w=(V,O,ft,gt,st,St,Mt,Yt="#87263a")=>Un(V,O,ft,gt,st,St,[Mt],Yt,"#fff2cb"),A=V=>v?.sites?.[V],B=()=>fe()?.liveRoom;window.twSite=A,n.onclick=rt,window.taiwanBag=V=>{if(!v)return;let O=add(V,"details");add(O,"summary","Taiwan Collection \xB7 "+v.bag.length+" / 12");for(let[ft,gt]of g.entries()){if(!v.bag.includes(ft)){add(O,"p","\u25C7 "+gt);continue}let st=v.gear[ln()]===ft;Qt(O,(st?"Remove \u2022 ":"Equip \u2022 ")+gt,async()=>{await ke("twWear","",{item:st?-1:ft})&&(Zt.backpack(),content.querySelector("details").open=!0,nn(0))}).className="chip"}};async function kt(V,O,ft=0){if(!A(V)||U)return;let gt=fe(),[st,,St,Mt]=A(V);if(!gt)return Zt.toast("Open your personal link to play.");if(O==null){if(V==="pearl")return Tt(st,["Classic Pearl Milk Tea","Brown Sugar Bubble Tea","Taro Bubble Tea"],Yt=>kt(V,Yt));if(V==="wish"){openPanel(),add(content,"h2","Pingxi \u2022 Make a wish");let Yt=add(content,"select");d.forEach((C,P)=>Yt.add(new Option(C,P)));let z=add(content,"textarea");z.maxLength=120,z.placeholder="Write your wish\u2026  \u5BEB\u4E0B\u4F60\u7684\u9858\u671B",z.rows=3,Yt.onchange=()=>{z.value=d[Yt.selectedIndex]&&Yt.selectedIndex?d[Yt.selectedIndex]:""},add(content,"p","Anyone, including visitors, can read your wish for 24 hours. Choose a colour to publish. \u9078\u8272\u5373\u516C\u958B 24 \u5C0F\u6642\uFF0C\u8ACB\u52FF\u586B\u5BEB\u79C1\u4EBA\u8CC7\u6599\u3002"),["Vermilion","Golden","Jade","Rose"].forEach((C,P)=>Qt(content,C,()=>{if(!z.value.trim()){z.focus();return}dialog.close(),kt(V,P,z.value.trim())}).className="chip");return}}U=!0;try{if(gt.liveRoom&&(!confirm("Leave your current activity?")||!await ke("leave",gt.liveRoom))||(V==="lion"&&b&&S(),!await ke("play",V,{item:O||0,message:ft,publish:V==="wish"})))return;M=!1,xn(),wn=gt,Li=!0,de=68/Math.max(26,sn*21),as(1),kn()}finally{U=!1}}window.twSync=V=>{if(v=V.tw,!v){t.textContent="LITTLE TAIWAN \u{1F1F9}\u{1F1FC} \xB7 Connecting\u2026",i.visible=!1;for(let ft of Object.values(a))ft.row.hidden=!0;return}_||(_=!0,ce(),t.textContent="\u{1F1F9}\u{1F1FC} ENTER LITTLE TAIWAN");let O=v.news;O&&O.at!==I&&V.now-O.at<5e3&&(I=O.at,Zt.toast(O.id==="temple"?x[O.pick]:"Alishan \u2022 "+g[O.pick]+" \xB7 Backpack"))};let xt=[],Et=[],Gt=[],Dt=[],ee=[],Wt=[],Lt=[],ue,me,Ne,K,Le,xe=add(pe,"div","\u4E03\u91CC\u9999","twSingerName");xe.hidden=!0;let ae,Xt,N=0,yt=V=>Math.max(0,Math.min(1,V)),mt=add($t,"div","","twDawn");mt.hidden=!0,mt.innerHTML="<i></i><b></b><em></em><small>\u963F \u91CC \u5C71\u3000 \u2022\u3000 FIRST LIGHT</small>";let Bt=Qt($t,"TAIWAN \u2022 EXPLORE",rt);Bt.className="jpTitle twExplore",Bt.hidden=!0,setInterval(()=>{if(dialog.open)for(let V of content.querySelectorAll(".skyLine"))+V.dataset.until<=en()&&V.remove()},1e3),window.twTick=V=>{let O=en(),ft=B(),gt=A(ft),st=!!v&&be.right>51&&be.left<171&&be.bottom<-42,[St,Mt]=ui(60,5,106.5);t.hidden=St<0||St>100||Mt<0||Mt>100||68/de>155,t.hidden||(t.style.left=St+"%",t.style.top=Mt+"%"),Bt.hidden=!st||Ce<59||Ye>-41||!!gt,mt.hidden=!(st&&ft==="ali"&&Qe.ali.room&&O-Qe.ali.room.start>34700),xe.hidden=!st;for(let ct of e)ct.hidden=!0;if(!v)return;if(i.visible=st,!st&&!gt){for(let ct of Object.values(a))ct.row.hidden=!0;return}F||He(),st&&Pt(O),tn||(H+=V),ae(H);let Yt=Qe.ali.room,z=Yt?(O-Yt.start)/48e3:O%48e3/48e3;xt.forEach((ct,lt)=>_t(ct,ue,z+(1.5-lt)*6.61/ue.getLength()));let C=yt((z-.74)*4);mt.hidden||mt.style.setProperty("--rise",C.toFixed(2)),Ne.position.y=4+C*7,K.opacity=.44+C*.56,K.color.setHex(C>.4?16766585:15041883),Wt.forEach((ct,lt)=>{ct.position.set(118+lt*1.45+Math.sin(H+lt),3+(H*1.2+lt*5.1)%13,107+lt%3),ct.rotation.z=.13*Math.sin(lt+H)});let P=Qe.lion.room,W=P?(O-P.start)/18e3:0;function Q(ct){let lt=W*Ve-ct*.124;return[103+13*Math.sin(lt),132+4*Math.cos(lt)]}ee.forEach((ct,lt)=>{let[qt,E]=Q(lt);ct.visible=lt<(P?.seats.length===1?3:14),ct.position.set(qt,5+Math.sin(H*6-lt*.65),E),ct.rotation.y=1.54-W*Ve+lt*.124}),ft==="lion"&&at(H),Lt.forEach((ct,lt)=>{if(ct.visible=W>.81,ct.visible){let qt=(W-.81)*38;ct.position.set(103+Math.cos(lt*2)*qt+(lt%3-1)*9,9+Math.sin(lt*2)*qt,131+lt%3),ct.rotation.z=lt*2}}),Gt.forEach((ct,lt)=>{ct.visible=!1}),Dt.forEach(ct=>ct.visible=!1),Le.position.y=.3;for(let[ct,lt]of Object.entries(a)){let{row:qt,name:E,go:D,tools:X,exit:R,x:k,z:Z}=lt,dt=Qe[ct],ht=dt.room,ot=ht?.seats.find(De=>De.uid===ln()),pt=!!ot;for(let De of ht?.seats||[]){let si=$o(De.uid),we=si?.sharedSeat?.ride.g;if(!we||si.liveRoom!==ct)continue;let T=De.slot,J=(O-De.at)/1e3;if(we.position.set(k+(T-(dt.cap-1)/2)*2.45,.42,Z),ct==="ali"){let nt=xt[T>>1];we.position.copy(nt.localToWorld(re(T%2?1.12:-1.42,1.4,0)))}if(ct==="scoot"){let nt=Gt[T];nt.visible=!0,_t(nt,me,J/62+T*.009,(T%3-1)*.67),nt.children[0].material=pn[[o,u,l,c,f,m][De.item]],nt.scale.setScalar(De.item===2?1.55:1),we.position.copy(nt.position),we.position.y+=nt.scale.x*1.19,we.rotation.y=nt.rotation.y}if(ct==="lion"){let[nt,tt]=Q(T*1.45);we.position.set(nt,.48,tt)}if(ct==="wish"){let nt=Dt[T];nt.visible=!0,nt.children[0].material=pn[y[De.item]],nt.position.set(we.position.x+Math.sin(J),3.6+J*1.32,Z-J*.43)}if(ct==="sky101"){let nt=De.glide?yt((O-De.glide)/9200):0,tt=28*yt(J/3)*(1-nt);Le.position.y=Math.max(Le.position.y,tt),we.position.set(k+(T-2.5)*1.47-36*nt+Math.sin(nt*Ve)*7,.63+tt,98+5*nt)}}let[At,It]=ui(k,0,Z+2),ne=$t.clientWidth<760||$t.clientHeight<425;if(qt.hidden=!pt&&(!st||At<0||At>100||It<0||It>100||68/de>(ne?52:128)),qt.hidden)continue;qt.classList.toggle("jpActive",pt),D.hidden=pt,X.hidden=R.hidden=!pt,qt.style.left=pt?"50%":"clamp(80px,"+At+"%,calc(100% - 80px))",qt.style.top=pt?"auto":"clamp(8px,"+It+"%,calc(100% - 82px))",!pt&&ne&&ct==="ali"&&(qt.style.top="clamp(10px,"+It+"%,calc(100% - 132px))"),qt.style.bottom=pt?ne?"60px":"14px":"auto";let Ct=dt.players.length+"/"+dt.cap;if(pt){let De=(O-ot.at)/1e3;ct==="sky101"?(X.hidden=De<3||!!ot.glide,Ct=ot.glide?"Gliding":De<3?"Ascending":"Observation deck"):ct==="wish"?Ct="Wish released \u2022 24h":ct==="ali"?Ct=z>.74?"Sunrise":z>.48?"Tea terraces":"Forest line":ct==="lion"?Ct=ht.seats.length===1?"Lion dance":"Dragon dance":ct==="scoot"?Ct="Island tour \xB7 "+Math.max(0,Math.ceil((ot.until-O)/1e3))+"s":Ct="Enjoy!"}let Se=dt.title+" \xB7 "+Ct;E.textContent!==Se&&(E.textContent=Se)}},window.twPose=V=>{let O=Zt.uid(V),ft=A(V.liveRoom)?V.liveRoom:"",gt=Qe[ft]?.room?.seats.find(W=>W.uid===O),st=en(),St=v?.effects[O],Mt=St?.end>st&&!V.play&&!V.seat?St.id:"",Yt=v?.gear[O],z=gt?(st-gt.at)/1e3:H;V.twGear!==Yt&&(V.twObj?.removeFromParent(),V.twGear=Yt,V.twObj=null,Yt!=null&&(V.twObj=Rt(V.root,0,0,0),ge(V.twObj,Yt))),V.twObj?.pet&&(V.twObj.pet.position.y=.85+.19*Math.sin(H*4));let C=ft+Mt+(Mt?St.item:"")+(gt?.glide?"glide":"");if(C!==V.twKey&&(V.twKey==="tofu0"&&!V.play&&(V.arms[0].rotation.x=0),V.twKey==="cutlet0"&&!V.play&&(V.body.position.y=0),V.twHide&&!V.jpSuit&&(V.body.visible=!0),V.twHide=!1,V.twKey=C,V.tw?.removeFromParent(),V.tw=null,C)){let W=V.tw=Rt(V.root,0,0,0),Q=(...lt)=>j(W,...lt),ct=(...lt)=>L(W,...lt);if(Mt==="pearl"){V.twHide=!0,V.body.visible=!1;let lt=[4531768,13333807,11239638][St.item];Q(0,1.46,0,1.46,1.45,1.33,lt);for(let qt of[-1,1])Q(qt*.54,.25,.2,.47,.28,.48,lt),Q(qt*1.37,1.44,0,.32,.45,.32,lt),Q(qt*.45,1.77,1.26,.19,.26,.12,h),Q(qt*.45,1.77,1.35,.12,.18,.08,c),Q(qt*.81,1.37,1.09,.21,.12,.12,u);if(Q(0,1.27,1.32,.32,.12,.1,l),St.item||(ct(0,2.89,0,1.74,.23,1.91,h),ct(.27,3.24,0,.22,.98,.22,l).rotation.z=.32),St.item===1){Q(0,2.56,0,1.2,.44,1.09,m);for(let qt=-1;qt<=1;qt++)Q(qt*.66,2.47,1,.19,.54,.21,m)}if(St.item===2)for(let qt of[-1,1])Q(qt*.72,2.97,0,.41,.81,.39,lt).rotation.z=-qt*.32}if(Mt==="tofu"||Mt==="pearl"){W.bits=[];for(let lt=0;lt<8;lt++)W.bits.push(Q(0,0,0,.18,.18,.18,Mt==="tofu"?10075752:[m,f,14522362][St.item]))}if(Mt==="cutlet"){W.plumes=[];for(let lt=0;lt<8;lt++)W.plumes.push(Q(0,0,0,.1,.33,.12,h))}if(Mt==="cutlet")for(let lt of[-1,1])for(let qt=0;qt<6;qt++)Q(lt*(1+qt*.33),1.85+qt*.26,-.26,.36,1,.24,h).rotation.z=-lt*.66;if(ft==="pearl"&&(ct(.55,1.89,.91,1,.99,.83,[m,f,10516151][gt.item]),ct(.52,2.6,.83,.12,.59,.14,h)),ft==="tofu"&&ct(.24,1.87,.95,1.1,.91,.95,f),ft==="cutlet"&&(Q(.79,1.91,1.12,1.71,2.24,.58,f).rotation.z=.5),ft==="temple")for(let lt of[-1,1])Q(lt*.48,.4,1.26,.32,.18,.69,l).rotation.z=lt*.87;if(ft==="scoot"){if(ge(W,6),gt.item===5)for(let lt of[-1,1])Q(lt*.73,3.66,0,.39,.38,.33,m);if(gt.item===4)for(let lt=-1;lt<2;lt++)ct(lt*.47,3.8,0,.25,.64,.27,f);gt.item===3&&ct(0,2.92,.91,1.99,.34,.34,o)}if(gt?.glide)for(let lt=-3;lt<=3;lt++)Q(lt*.88,6.1-.14*lt*lt,0,.81,.87,1.83,y[(lt+3)%4]),Math.abs(lt)===3&&(ct(lt*.55,3.52,0,.06,3.66,.08,h).rotation.z=-lt*.19)}let P=V.tw;if(P){if(Mt==="tofu"&&(V.arms[0].rotation.x=-.5+.25*Math.sin(z*6)),Mt==="pearl"&&(P.position.y=Math.abs(Math.sin(z*(St.item===0?6:3)))*.68,P.rotation.z=Math.sin(z*5)*(St.item===2?.37:.1)),P.bits&&P.bits.forEach((W,Q)=>{let ct=z+Q*Ve/8;if(W.position.set(1.87*Math.sin(ct),Mt==="tofu"?(z*2+Q)%4:.55+Math.sin(ct*3)*.31,1.85*Math.cos(ct)),Mt==="pearl"&&St.item===1){let lt=(z+Q*.25)%2;W.position.z=-lt*1.7,W.position.y=.24,W.position.x=Math.sin(Q)*.78}W.scale.setScalar(Mt==="tofu"?.22+.14*Math.sin(ct):.17)}),Mt==="cutlet"){P.plumes.forEach((Q,ct)=>{Q.position.set((ct%2?1:-1)*(1.1+(ct+z)%2),2-(ct*.65+z*1.7)%3,.6),Q.rotation.z=ct+z});let W=1.89+Math.sin(z*3);P.position.y=W,V.body.position.y=W,P.rotation.z=.16*Math.sin(z*8)}ft==="temple"&&(P.position.y=Math.abs(Math.sin(z*4))*1.31,P.rotation.x=z*4,V.body.rotation.x=.39*Math.abs(Math.sin(z*3))),["cutlet","pearl","tofu"].includes(ft)&&(P.position.y=.43*Math.sin(z*7),V.arms[0].rotation.x=-1.32,ft==="tofu"&&(V.body.rotation.z=.24*Math.sin(z*13))),ft==="lion"&&(V.arms[0].rotation.x=V.arms[1].rotation.x=-2.46),ft==="scoot"&&(V.arms[0].rotation.x=V.arms[1].rotation.x=-1.3,V.body.rotation.y=P.rotation.y=Gt[gt.slot].rotation.y+Math.PI/2)}}}{let Wt=function(E,D,X,R,k,Z,dt){let ht=Et(E,D,X,R,Gt,dt);return ht.scale.set(k,Z,k),ht},Lt=function(E,D,X,R,k,Z,dt){let ht=Et(E,D,X,R,Dt,dt);return ht.scale.set(k,Z,k),ht},ue=function(E,D,X,R,k,Z,dt=!1){let ht=Et(E,D,X,R,ee,Z);return ht.scale.setScalar(k),dt&&(ht.rotation.x=o/2),ht},me=function(E,D,X=1){let R=[];for(let k of[-1,1])for(let Z=0;Z<X;Z++){let dt=r(E,k*.46,.62,-.23);dt.rotation.z=k*(.58-Z*.56),R.push(dt);for(let ht=0;ht<3;ht++)s(dt,k*(.58-ht*.1),.28-ht*.21,0,1.24-ht*.26,.23,.17,ht===0?f:D,.08)}return R},Ne=function(E,D){a(E,0,.48,0,.32,.61,.32,g),a(E,0,1,0,.94,.48,.94,D);for(let X=0;X<6;X++)a(E,.64*c(X*1.047),1.31,.64*h(X*1.047),.14,.08,.14,g)},K=function(E,D,X=2){s(E,0,.62,0,1.13,1.02,.94,D,.21);for(let R=0;R<X;R++){let k=(R-(X-1)/2)*.62/(X-1);s(E,k,.65,.48,.135,.22,.08,x),s(E,k,.707,.53,.056,.065,.03,g)}s(E,0,.42,.49,.18,.06,.045,m)},Le=function(E,D){let X=F[D],R=[-1,1];if(K(E,X,D===6?3:2),[0,1,2,3,5,9,12].includes(D)&&(E.flap=me(E,D===2?p:X)),D<=2||D===12){s(E,0,.4,.61,.7,.32,.51,g,.1);for(let k=0;k<4;k++)Lt(E,0,1.21-k*.2,-k*.33,.2,.32,D===2?_[k]:f)}if([0,1,2,4,5,8,9,13,14].includes(D))for(let k of R)Wt(E,k*.35,D===13?1.53:1.19,0,.21,D===13?1.16:.61,D<3?f:X).rotation.z=-k*.24;if(D===4&&Wt(E,0,1.42,.26,.15,.85,f),(D===8||D===14)&&(Lt(E,.66,.42,-.33,.27,.72,X).rotation.z=-.7),[3,9,12].includes(D)&&Lt(E,0,.47,.58,.2,.17,f),D===10&&(Wt(E,0,1.52,0,.66,1.22,x),s(E,0,1.1,0,1.54,.11,1.45,y)),D===11&&Ne(r(E,0,.17,0),v),D===15&&(ue(E,0,.6,0,.94,f),Lt(E,0,1.4,0,.2,.48,g)),D===7||D===6)for(let k=-1;k<=1;k++)a(E,k*.36,.1,0,.21,.27,.34,X);if(D===9)for(let k of R)ue(E,k*.31,.67,.54,.24,f);for(let k of R)s(E,k*.33,.08,.19,.24,.21,.32,D===13?u:f)},xe=function(E,D){Le(E,D%3);let X=[v,p,u,f,m,16755762][D];s(E,0,.17,-1.25,1.32,1.08,2.14,X,.29);for(let k=0;k<7;k++)Lt(E,0,.1+k*.09,-2-k*.36,.52-k*.06,.65-k*.06,D===2?_[k]:X);let R=r(E,0,.1,-1.4);R.scale.set(2.35,2.3,2),E.flap=me(R,X,D===3?2:1),E.flap.forEach((k,Z)=>k.userData.side=Z<E.flap.length/2?-1:1);for(let k=0;k<5;k++)s(E,0,.34,-.34-k*.36,1.24,.91,.68,X,.19);for(let k of[-1,1])Wt(E,k*.49,1.4,0,.17,.72+D*.1,D===4?u:f);for(let k=0;k<5;k++)Lt(E,c(k)*.22,.35,.97+k*.29,.2,.27,D===2?_[k]:X)},ae=function(E,D,X,R){let k=[];for(let ht=0;ht<D;ht++)k.push((Math.random()-.5)*X,Math.random()*R,(Math.random()-.5)*X);let Z=new fn;Z.setAttribute("position",new Re(k,3));let dt=new Io(Z,new Vr({color:16768918,size:.19,transparent:!0,opacity:.85}));return E.add(dt),dt},Kt=function(E,D,X,R,k){s(E,D,R/2,X,4.1,R,4.1,k,.32);for(let Z=3;Z<R;Z+=3)for(let dt of[-1,1])s(E,D+dt*.78,Z,X+2.08,.56,1.5,.13,Z%2?f:p,.06);s(E,D,R,X,4.65,.61,4.65,f),Wt(E,D,R+3.3,X,3.7,7.1,m),Wt(E,D,R+5,X,2.25,4.97,y),Lt(E,D,R+7.8,X,.49,1.37,f)},He=function(){let E=document.createElement("canvas");E.width=2048,E.height=1024;let D=E.getContext("2d");D.scale(2048/216,1024/110),D.translate(284,-79);let X=(ot,pt,At,It)=>{let ne=D.createRadialGradient(ot,pt,0,ot,pt,At);ne.addColorStop(0,It),ne.addColorStop(1,"transparent"),D.fillStyle=ne,D.fillRect(ot-At,pt-At,At*2,At*2)},R=319,k=()=>(R=R*16807%2147483647)/2147483647;D.fillStyle="#171537",D.fillRect(-284,79,216,110);for(let ot=0;ot<83;ot++)X(-284+k()*216,79+k()*110,6+k()*27,["#64388f88","#219ba666","#385fc590"][ot%3]);for(let ot=0;ot<2100;ot++){D.fillStyle=ot%5?"#d8cdff88":"#ffed98";let pt=-284+k()*216,At=79+k()*110;D.fillRect(pt,At,.18,.18),ot%17===0&&(D.fillRect(pt-.35,At,.9,.12),D.fillRect(pt,At-.35,.12,.9))}function Z(ot,pt,At,It){D.save(),D.beginPath(),D.rect(ot,pt,At,It),D.clip(),D.fillStyle="#282052",D.fillRect(ot,pt,At,It);for(let ne=0;ne<It;ne+=1.25)for(let Ct=-(ne%2.5);Ct<At;Ct+=2.5)D.fillStyle=["#4c4476","#514577","#463e6a","#554978"][Math.floor(k()*4)],D.fillRect(ot+Ct,pt+ne,2.42,1.17);D.strokeStyle="#c59962",D.lineWidth=.38,D.strokeRect(ot,pt,At,It),D.restore()}for(let ot of[-245,-204,-165,-123,-78])Z(ot-2,79,4,110);for(let ot of[117,152,185])Z(-284,ot-3,216,6);for(let[ot,[,,pt,At]]of Object.values(n).entries()){X(pt,At-7,18,["#935eff","#db478d","#327bd6","#08a593"][ot%4]),D.strokeStyle="#edcd7c",D.lineWidth=.13;for(let It of[11,12,12.5])D.beginPath(),D.arc(pt,At-7,It,0,l),D.stroke();for(let It=0;It<24;It++)D.save(),D.translate(pt,At-7),D.rotate(It*l/24),D.fillStyle="#fddf91",D.font=".9px serif",D.fillText(It%3?"\u2727":"\u25C6",-.36,12),D.restore()}let dt=new Hr(E);dt.colorSpace=Rn;let ht=new Ge(new Ts(216,110),new Fn({map:dt}));ht.rotation.x=-o/2,ht.position.set(-176,.12,134),i.add(ht)},Xt=function(){He();let E=r(i,0,0,0);for(let k=0;k<62;k++){let Z=-280+k*41%205,dt=[84,113,145,180][k%4];for(let ht=0;ht<3;ht++)Lt(E,Z+ht*.67,.75,dt+.27*ht,.34,1.22-ht*.23,ht%2?p:y).rotation.z=.41-ht*.38}for(let k of[-274,-251,-233,-213,-194,-172,-155,-132,-111,-86,-72])for(let Z of[114,149,182])s(E,k,1.42,Z,.24,2.8,.24,m),s(E,k,.3,Z,.87,.5,.87,f),s(E,k,3,Z,.77,1.06,.77,f),Wt(E,k,3.91,Z,.78,.89,y);for(let[k,[,,Z,dt]]of Object.entries(n)){let ht=r(E,Z,0,dt-7);if(k==="wc"||k==="wh"){for(let ot of[-1,1]){for(let pt=0;pt<3;pt++){let At=2.3+3*pt;s(ht,ot*5.7,At,4.2,2.2,2.71,.42,m),s(ht,ot*5.7,At,4.45,1.6,2.28,.08,pt%2?u:f),s(ht,ot*5.7,At,4.54,.14,2.35,.1,m),s(ht,ot*5.7,At+.28,4.55,1.7,.12,.12,m)}s(ht,ot*7.96,5.42,4.57,.44,10.89,.44,f),s(ht,ot*3.64,7.28,4.98,.98,6.3,.12,k==="wc"?u:d),Lt(ht,ot*3.64,7.28,5.08,.43,1.23,f)}ue(ht,0,10.94,2.5,2.48,f),a(ht,0,10.94,2.42,2.38,2.38,.1,m);for(let ot=0;ot<12;ot++)Lt(ht,1.97*c(ot*o/6),10.94+1.97*h(ot*o/6),2.68,.13,.23,g);for(let ot=0;ot<2;ot++){let pt=r(A[k],0,10.94,2.9);s(pt,0,.75,0,.16,1.53,.12,f),j.push(At=>pt.rotation.z=-At*(ot?.14:.012))}}if(G(k)){for(let ot of[-1,1])for(let pt=0;pt<3;pt++)s(ht,ot*(2+pt*1.56),3.2,4.77,.21,4,.22,f),Lt(ht,ot*(2.78+pt*1.49),3.5,4.91,.46,.82,_[(+k[1]+pt)%7]);for(let ot=0;ot<3;ot++)s(ht,0,.71-ot*.22,5.3+ot*.76,8+ot,.4,.8,ot===1?f:y)}if(k==="we"){for(let ot of[-1,1])Kt(ht,ot*8,-3,5,4281246),gn(ht,re(ot*8,7,-3),re(0,12,-3),.31,f);ue(ht,0,7,-3,6.7,p),Lt(ht,0,12,-3,1,2,u)}if(k==="wp"){a(ht,0,7,-.45,8,8,.35,1051688);for(let ot=0;ot<16;ot++){let pt=8.92;Lt(ht,c(ot*o/8)*pt,7+h(ot*o/8)*pt,0,.62,.94,ot%2?p:f)}}if(k==="ws")for(let ot of[-1,1])for(let pt=-1;pt<=1;pt++)s(ht,ot*8,.6,pt*3,3,1.16,2.8,y)}oo(E);let D=r(i,-165,21,106);Le(D,10),Bt(D,3),D.scale.setScalar(3);let X=ae(r(i,-147,10,100),150,36,21),R=ue(i,-147,1,98,16,f,!0);j.push((k,Z)=>{D.visible=X.visible=R.visible=Z,Z&&(D.position.x=-167+c(k*.36)*74,D.position.y=22+c(k)*4,X.rotation.y=k,R.scale.setScalar(10+6*c(k*2)))})},N=function(E,D,X){let R=r(E,0,-1.3,0),k=D==="wm"?11948163:D==="wh"?3168122:_[X%7];s(R,0,-.4,0,21,.6,13,m),s(R,0,3,-6,21,7,.54,x);for(let Z=-4;Z<=4;Z++)if(s(R,Z*2.3,3.1,-5.54,2.14,6,.22,Z%2?m:4536946),D==="wc"&&X===1)for(let dt=0;dt<4;dt++)s(R,Z*2.3,1+dt*1.3,-5.1,1.7,.99,.64,_[(Z+dt+7)%7]);else Lt(R,Z*2.3,3.5,-5,.46,1.31,k);for(let Z of[-1,1]){s(R,Z*9.7,3,0,.48,7,12,m);for(let dt=-1;dt<=1;dt++)s(R,Z*8.8,2.4,dt*4,.54,5,.54,f),Lt(R,Z*8.8,5.5,dt*4,.61,1.15,k)}if(D==="wh"){yt(R),s(R,-4,1.6,-3,5,3,2,x);for(let Z=0;Z<10;Z++)s(R,-6+Z*.43,2,-1.7,.39,.2,1,g);s(R,5,.9,-2,3,1.8,2,_e),s(R,5,1,-.9,.49,1.1,.15,f)}if(D==="wm")for(let Z=-3;Z<=3;Z++)a(R,Z*2.8,.18,3,1.26,.65,1.25,_[Z+3]);if(D==="wc"&&X===6||D==="wp"&&X===1){s(R,0,7,-4,8,.5,4,f);for(let Z of[-1,1])s(R,Z*3,5.6,-2,.52,2.8,.53,_e)}if(D==="wc"&&X===4)for(let Z=0;Z<12;Z++)Lt(R,c(Z)*6,.54,h(Z)*4,.85,1.12,f);E.tick=R.tick,ae(R,40,16,7)},S=function(E,D,X,R){let k=r(E,D,X,R);for(let Z=0;Z<17;Z++){let dt=Z*l/17;Lt(k,c(dt)*4,h(dt)*4,.2*c(3*dt),.19,.47,_[Z%7]).rotation.z=-dt}return k},at=function(){let E=s(i,-176,.154,134,215,.02,109,x,0);E.material=new Fn({transparent:!0,opacity:0,color:590617,depthWrite:!1});let D=r(i,-146,16,99);for(let Z=0;Z<4;Z++)gn(D,re(Z%2,8-Z*3,0),re((Z+1)%2,5-Z*3,0),.4,p);let X=[-210,-154,-96].map((Z,dt)=>S(i,Z,14+dt*3,118)),R=r(i,-165,0,103);Bt(R,1);let k=r(i,-63,1,118.5);for(let Z=0;Z<8;Z++){let dt=a(k,c(Z)*6,2,h(Z)*2,1.75,.52,1.16,p);dt.material=pn.fogW??=new Fn({color:10786559,transparent:!0,opacity:.18,depthWrite:!1})}j.push((Z,dt)=>{R.position.set(-160+c(Z*.28)*28,8+c(Z),110),k.position.y=.3*c(Z),E.material.opacity=dt?.34:0,D.visible=dt&&!tn&&c(Z*1.7)>.92,X.forEach((ht,ot)=>{ht.visible=dt,ht.scale.setScalar(.24+(Z+ot*.6)%2),ht.rotation.z=Z*.42})});for(let[Z,dt]of Object.entries(A)){if(G(Z)){let ht=+Z[1];if(Un(dt,0,5.88,6.6,14.8,1.68,[["SKY MOTORS","MOON ATELIER","STAR WANDS","FAMILIARS"][ht]],"#251538","#ffdf92"),ht===1)for(let ot of[-1,1])Kt(dt,ot*7,-2,5,m);if(ht===2)for(let ot=0;ot<7;ot++){let pt=r(dt,0,6,-1);pt.rotation.z=(ot-3)*.31,s(pt,0,4,0,.33,8,.33,f),Lt(pt,0,8.2,0,.62,1.5,_[ot])}if(ht===3)for(let ot of[-1,1])Wt(dt,6*ot,8,0,2,4,u)}if(Z==="wk"){let ht=s(dt,3,7,-.7,1,1,6,y);j.push(ot=>ht.rotation.y=.45*c(ot*3))}if(Z==="wm"){let ht=a(dt,0,4.5,8,3,1,2,u);j.push(ot=>ht.scale.z=2+1.6*c(ot*2))}if(Z==="wb")for(let ht=0;ht<8;ht++){let ot=c(ht*o/4)*10,pt=h(ht*o/4)*10;s(dt,ot,1.35,pt,.56,3,.56,m),Lt(dt,ot,3.7,pt,.68,1.21,ht%2?u:p)}}},yt=function(E){let D=[],X=[];for(let Z of[-1,1])for(let dt=0;dt<4;dt++){let ht=r(E,Z*(6+dt*.76),3,dt-3);s(ht,0,0,0,.25,1,.25,g),Lt(ht,0,.8,0,.16,.4,f),D.push(ht)}for(let Z=0;Z<10;Z++)X.push(s(E,-6+Z*.43,2.2,-1.54,.34,.17,1,g));let R=r(E,3,2,1);s(R,0,0,0,2,.26,2,y),s(R,0,1,-1,2,2,.2,y);let k=s(E,0,3.8,-5,4.6,4,.3,f);K(r(E,0,3.2,-4.5),m),E.tick=Z=>{D.forEach((dt,ht)=>dt.position.y=3+c(Z+ht)),X.forEach((dt,ht)=>dt.position.y=2.21+.16*c(Z*6+ht)),R.position.y=2+c(Z*1.6),R.rotation.y=Z,k.rotation.z=.11*c(Z)}},_t=function(){rt=!0,s(i,-176,-.7,134,216,1.3,110,2367559);for(let R of[117,152,185]){s(i,-176,.01,R,215,.12,6,5259383);for(let k of[-1,1])s(i,-176,.1,R+2.95*k,214,.11,.15,f)}for(let R of[-245,-204,-165,-123,-78])s(i,R,.04,134,4,.14,106,5392251);for(let R=0;R<15;R++){let k=-55-R,Z=Si(k,118.5);s(i,k,Z-.44,118.5,.93,.75,6.2,R%2?6838178:8549306);for(let dt of[-1,1])s(i,k,Z,118.5+dt*3,.98,.25,.3,f),R%3===1&&Lt(i,k,Z+.88,118.5+dt*3,.54,1.24,R%2?p:u)}let E=ue(i,-69,3,118.5,6.2,f);E.rotation.y=.9;for(let R of[-1,1]){let k=r(i,-71,.32,118.5+R*5.4);k.scale.setScalar(2.8),Le(k,9)}ae(r(i,-64,1,118.5),70,12,8);let D=a(i,-259,14,94,7,7,3,f);a(i,-256,15,96,5.9,5.9,3,x);let X=ae(r(i,-176,.7,135),660,180,17);j.push((R,k)=>{D.scale.setScalar(k?9:7),X.position.y=c(R),X.material.size=k?.48:.18});for(let R=0;R<46;R++){let k=-276+R*47%199,Z=[83,112,147,181][R%4],dt=r(i,k,.1,Z);dt.scale.setScalar(1+R%4*.42),R%3?(s(dt,0,1,0,.45,2,.45,m),Wt(dt,0,2,0,1.56,3,1402213),Wt(dt,0,3.3,0,1.13,2.6,2525572),Lt(dt,0,4.65,0,.23,.47,p)):(Lt(dt,0,1,0,.69,1.84,_[R%7]),ue(dt,0,1,0,1.2,f,!0))}for(let R=0;R<8;R++){let k=r(i,-91-R*24,6,87);Wt(k,0,0,0,4,5,5391999).rotation.x=o,a(k,0,2.5,0,4.1,.7,4,d),Lt(k,0,4.7,0,1.4,3,_[R%7]),j.push(Z=>k.position.y=6+c(Z+R))}for(let[R,[k,Z,dt,ht]]of Object.entries(n)){let ot=A[R]=r(i,dt,0,ht-7);if(ue(ot,0,.19,0,10.1,f,!0),a(ot,0,0,0,10,.32,10,4733040),R==="wc"||R==="wh"){let pt=R==="wc",At=pt?10648285:4481927;s(ot,0,5,0,17,10,8,At);for(let It=-2;It<=2;It++)Kt(ot,It*4.7,-Math.abs(2-Math.abs(It))*2,(pt?22:13)-Math.abs(It)*3,At);s(ot,0,4,4.4,6,8,1,x),ue(ot,0,6,5,3,f);for(let It of[-1,1]){let ne=s(ot,It*1.4,3,5.1,2.8,6,.4,m);j.push(Ct=>ne.position.x=It*(2.4+c(Ct)))}for(let It=0;It<6;It++){let ne=s(ot,0,2.3-It*.37,5+It*.73,6,.38,.75,g);j.push(Ct=>ne.position.y=2.3-It*.37+.22*c(Ct+It))}if(!pt){let It=r(ot,0,10,5);Le(It,7),It.scale.setScalar(3),j.push(ne=>It.position.x=c(ne)*6)}}else if(R==="wk"){let pt=r(ot,0,2,-2);Le(pt,10),pt.scale.setScalar(6),Wt(ot,0,4,-2,6,9,y),a(ot,0,3,4,5,3,4,x),a(ot,0,5,4,4.4,.85,3.5,d),ue(ot,0,5,4,4.6,f,!0);let At=s(ot,2,7,4,.46,7,.46,f);j.push(It=>{At.position.x=2*c(It*3),At.rotation.z=.52*c(It*3),pt.rotation.y=c(It)*.4}),ae(r(ot,0,5,4),60,6,6)}else if(R==="wm"){let pt=r(ot,0,0,0);s(pt,0,9,0,19,17,12,12276364,3);for(let It of[-1,1]){Wt(pt,7*It,18,0,2.2,5,f),a(pt,4*It,14,5.9,2,2,.74,g);let ne=a(pt,4*It,14,6.6,.84,1,.3,x);j.push(Ct=>ne.scale.y=h(Ct*2)>.96?.1:1)}let At=a(pt,0,7.4,6,7,5,1,x);a(pt,0,4.5,7.5,4,1,3,u),j.push(It=>{pt.rotation.z=.05*c(It),At.scale.y=4.5+.6*c(3*It)})}else if(R==="wd"){let pt=r(ot,0,7,0);xe(pt,0),pt.scale.setScalar(4),j.push((At,It)=>{pt.position.set(It?-45+c(At*.5)*38:0,8+2*c(At)+(It?14:0),0),pt.flap.forEach((ne,Ct)=>ne.rotation.z=(Ct?1:-1)*(.5+c(At*3)*.56))})}else if(R==="wf")for(let pt=0;pt<7;pt++){let At=r(ot,c(pt*2.7)*8,.25,h(pt*2.7)*6);At.scale.setScalar(3+pt%4),Ne(At,_[pt])}else if(R==="we"){for(let pt=-1;pt<=1;pt++){let At=pt*5;s(ot,At,1.2,0,4.8,2,5,m),ue(ot,At,2.24,0,2.45,f,!0);let It=a(ot,At,5,0,2.2,3,2.2,_[2*pt+3]);j.push(ne=>It.position.y=6+c(ne*2+pt)),Lt(ot,At,10,0,.5,1,f)}ae(ot,85,16,11)}else if(R==="ws"){for(let At of[-1,1]){let It=r(ot,0,7,0);s(It,7*At,0,0,14,1,17,m),s(It,7*At,.7,0,13,.6,16,g);for(let ne=-3;ne<4;ne++)s(It,7*At,1.08,ne*2,9-ne%3,.09,.27,ne===0?u:y);j.push(ne=>{It.rotation.z=At*(.35+.17*c(ne)),It.position.y=7+c(ne)})}let pt=r(ot,0,8,0);s(pt,6,0,0,12,.16,15,f),j.push(At=>pt.rotation.z=At%o)}else if(G(R)){let pt=+R[1],At=_[pt+1];s(ot,0,3,0,15,6,9,m),s(ot,0,3,4.6,13,4,.2,At),s(ot,0,2.1,4.85,3,4,.3,x);for(let It=-4;It<=4;It++)s(ot,It*1.7,6,5,1.7,.65,3,It%2?g:At).rotation.x=.3;if(pt===0&&Bt(r(ot,0,9,0),0).scale.setScalar(2.4),pt===1&&Wt(ot,0,10,0,6,9,y),pt===2&&Lt(ot,0,10,0,3,5,p),pt===3){let It=r(ot,0,7,0);Le(It,5),It.scale.setScalar(4)}}else{for(let pt=0;pt<4;pt++){let At=ue(ot,0,R==="wb"?1+pt*.52:7,pt*.48,9-pt*1.55,_[pt],R==="wb");R!=="wb"&&j.push(It=>At.rotation.y=It*.64+pt)}if(R==="wb"){let pt=ot.dummy=r(ot,0,2,0);Le(pt,6),pt.scale.setScalar(3)}}}Xt(),at();for(let R=0;R<12;R++){let[k,Z,dt]=mt(R/12);ue(i,k,Z,dt,4.3,_[R%7]).rotation.y=o/2-R*l/12}},mt=function(E){return[-180-44*h(l*E),10+5*c(l*E*3),132+17*c(l*E)]},Bt=function(E,D){let X=r(E,0,0,0),R=[f,p,u,v,g,d,u,y,g,f][D];if(D<5){s(X,0,0,0,4.7,.16,.19,R);for(let k=-2;k<=2;k++)s(X,-2,-.05,k*.17,1.22,.32,.16,D===2?_[k+2]:k%2?f:R).rotation.y=.15*k}if(D===5&&(s(X,0,0,0,2,.68,1,d),s(X,1.3,.44,0,.18,1.5,.18,g).rotation.z=-.6,s(X,-1.3,0,0,1,.3,1.64,x)),D===6||D===8){s(X,0,0,0,3.2,.6,1.6,R,.27),s(X,0,.55,-.74,3.2,1.4,.26,R);for(let k of[-1,1])s(X,k*1.48,.4,0,.34,1,1.6,R);D===8&&a(X,0,.35,0,1.38,.18,.65,p)}if(D===7)for(let k=-4;k<=4;k++)s(X,k*.47,Math.abs(k)**2*.03,0,.48,.17,2,k%3?R:f);if(D===9)for(let k=-4;k<=4;k++)a(X,k*.42,k*k*.069,0,.44,.42,.54,Math.abs(k)===4?x:R);for(let k=0;k<7;k++)Lt(X,-2.3-k*.41,.16*c(k),.37*h(k),.1,.19,_[D===2?k:5]);return X},Ut=function(E,D,X){let R=_[(X+2)%7];if(D===1)if(X===0)Wt(E,0,3.9,0,.94,1.65,m),s(E,0,3.18,0,2.36,.15,2.3,y);else if(X===6)for(let k=0;k<6;k++)Lt(E,.63*c(k),3.35,.63*h(k),.23,.56,p);else if(X===8)for(let k of[-1,1])s(E,k*.29,.39,.15,.54,.72,.83,m);else s(E,0,1,-.58,1.6,2,.2,X===5?f:R),X!==2&&Wt(E,0,.93,0,X===3?1.18:.87,1.9,X===4?x:X===5?f:R),Lt(E,0,1.58,.49,.16,.21,f);else if(D===2)s(E,.9,1.65,.49,.1,2,.1,f).rotation.z=-.26,X===4?a(E,1.2,2.8,.49,.5,.5,.18,u):X===5?ue(E,1.2,2.8,.49,.39,f):Lt(E,1.2,2.8,.49,.32,.63,[p,v,u,f,g,g,d,f][X]),ae(r(E,1.2,2.56,.5),12,1,1);else if(D===3)if(X===0||X===6){let k=r(E,0,1,-.58);k.scale.setScalar(1.5),me(k,X?u:p,2)}else if(X===4||X===5)Le(r(E,-2,1,0),X===4?7:5);else{ue(E,0,X===3?.1:3.8,0,1.14,X===9?f:R,!0);for(let k=0;k<8;k++)Lt(E,c(k*o/4),X===3?.24:3.96,h(k*o/4),.14,X===1?.49:.23,f)}},ge=function(E){openPanel(),add(content,"small","THE WITCHING WORLD   \u2726   Where Magic Has No Limits."),add(content,"h2",E)},V=function(E){dialog.close(),se("office").scrollIntoView();let[,,D,X]=n[E];on(D,(E==="wc"?9:5)-X*.6,et()?Math.max(32,sn*22):E==="wc"?83:62,!0)},O=function(){ge("The Witching World"),add(content,"p","One magical companion, for life. Visit the Creature Hatchery to choose an egg."),Pt(content,"Cross the bridge",()=>{dialog.close(),se("office").scrollIntoView(),on(-63,-67,36,!0)}),Pt(content,"Overview",()=>{dialog.close(),on(-176,-75,219,!0)}),Pt(content,fi?"Sound on":"Sound off",()=>{fi=!fi,fi&&(ce??=new AudioContext,ce.resume(),st()),O()});for(let[E,[D]]of Object.entries(n))Pt(content,D,()=>V(E))},st=function(){if(fi){ce??=new AudioContext,ce.state==="suspended"&&ce.resume();for(let E=0;E<4;E++){let D=ce.currentTime+E*.13,X=ce.createOscillator(),R=ce.createGain();X.frequency.value=[392,494,587,784][E],R.gain.setValueAtTime(.046,D),R.gain.exponentialRampToValueAtTime(1e-4,D+.55),X.connect(R),R.connect(ce.destination),X.start(D),X.stop(D+.6)}}},St=function(E,D=!1){ge(D?"Magic Collection":n["w"+E][0]),t.forEach((X,R)=>X.forEach((k,Z)=>{let dt=Tt.bag.includes(R+":"+Z),ht=Tt.gear[ln()]?.[R]===Z;(D?!dt:R!==E||R===3&&Z>=8)||Pt(content,(ht?"Remove \xB7 ":dt?"Equip \xB7 ":"Wear free \xB7 ")+k,async()=>{await ke("equipMagic","w"+R,{slot:R,item:ht?-1:Z})&&(Zt.toast(ht?"Removed":k+" \xB7 Backpack"),dialog.close())})})),Pt(content,"LEAVE",()=>dialog.close())},Mt=function(){ge("Your Magical Companion"),window.petInfo(content,ln(),!0),Pt(content,"LEAVE HATCHERY",()=>dialog.close())},Yt=function(E,D,X){ge(E),D.forEach((R,k)=>Pt(content,R,()=>{dialog.close(),X(k)})),Pt(content,"Cancel",()=>dialog.close())},W=function(E,D){let X=[d,v,u,g,13141846,g,16757645,y,p,f][D];if(D===1){Ne(E,v);for(let R of[-1,1])s(E,R*.14,.46,.32,.07,.13,.06,x)}else if(D===2)for(let R=-1;R<=1;R++)K(r(E,R,.24-Math.abs(R)*.23,0),_[R+3]);else if(D===3)Le(E,7),E.traverse(R=>{if(R.material){let k="spirit"+R.material.uuid;R.material=pn[k]??=Object.assign(R.material.clone(),{transparent:!0,opacity:.56})}});else if(D===6||D===7)Le(E,D===6?5:10);else{if(K(E,X),D===0)for(let R of[-1,1])a(E,R*.39,1.13,0,.27,.31,.27,d),a(E,R*.39,1.2,.24,.13,.14,.1,x),a(E,R*.53,.1,0,.41,.22,.48,d);if(D===4&&(a(E,0,.6,-.17,.82,.93,.61,X),me(E,g)),D===5){Lt(E,0,.41,.62,.21,.19,f);for(let R=-2;R<=2;R++)Lt(E,R*.21,1.19,0,.17,.24,_[R+2])}if(D===8){a(E,0,.84,0,.72,.62,.47,X);for(let R=-2;R<=2;R++)a(E,R*.23,.03,0,.12,.42,.12,u)}D===9&&me(E,f,3)}E.scale.setScalar(D===7?.93:D===6?3.25:2)},Q=function(E,D,X){if(D===0)for(let R=0;R<3;R++){let k=X.body.clone();k.visible=!0,k.position.set((R-1)*3,0,-3),E.add(k)}if(D===1&&me(r(E,0,1,0),u,3),D===2){for(let R=-1;R<=1;R++)a(E,R*.63,4.5,0,.8,.55,.64,m);Lt(E,1,3.73,0,.14,.84,f)}if((D===3||D===4)&&Bt(E,D===3?6:5),D===5||D===8)for(let R=0;R<7;R++)a(E,c(R*.9)*2,1.4+h(R)*.66,h(R*.9)*2,.28,.28,.28,_[R]);if(D===6){let R=r(E,0,1.4,0);K(R,g),R.scale.setScalar(2.44)}if(D===7&&(Lt(E,0,1.7,0,2,3,p).material=pn.witchglass??=new Wn({color:p,transparent:!0,opacity:.38})),D===9)for(let R=0;R<5;R++)Le(r(E,c(R*1.26)*2,1,h(R*1.26)*2),7);D===11&&s(E,0,1,-.74,3,3,.16,v)},ct=function(E,D){if(D===0&&(K(E,f),s(E,0,.37,.63,.61,.2,.32,v),E.scale.setScalar(2)),D===1||D===3){let X=a(E,0,1.5,0,2,2,2,u);D===1&&(X.material=pn.bubbleW??=new Wn({color:p,transparent:!0,opacity:.42}))}if(D===2)for(let X=0;X<7;X++)s(E,c(X*3)*2,X*.91,h(X),.8,.28,.27,f,.12).rotation.z=X;if(D===4)for(let X=0;X<7;X++)ue(E,0,X*.65,0,.5+X*.33,_[X],!0);D===6&&Q(E,6),D===8&&Bt(E,6)},lt=function(E,D,X,R,k){if(["wc","wh","wm","wp"].includes(D)&&R===fe()&&(E.set=r(Ee,n[D][2],D==="wm"?14:12,n[D][3]-1),N(E.set,D,X)),D==="wd"){let Z=E.mount=r(E,0,-1.1,2.45);xe(Z,X),Z.scale.setScalar(1.95)}if(D==="we"){E.egg=r(E,0,0,1.3);for(let Z of[-1,1])a(E.egg,Z*.42,1.4,0,.77,1.52,1,_[1+k.egg*2]);Lt(E.egg,0,1.6,1,.15,.71,g),ae(E,66,5,5)}if(D==="wk"&&(a(E,1,1.4,1,.46,.57,.47,_[k.hue]),ae(E,30,3,4)),D==="wc"||D==="wp"){if(X===0||X===1||X===2)for(let Z=0;Z<7;Z++){let dt=c(Z*.9)*5,ht=h(Z*.9)*5;D==="wp"&&X===0?a(E,dt,0,ht,2,.91,2,g):X===2?Lt(E,dt,2,ht,1,2,_[Z]):s(E,dt,Z*.65-1,ht,X===0?3:1.4,X===0?.4:2,1,_[Z])}D==="wc"&&(X===3&&Q(E,0,R),X===4&&Q(E,8,R),X===5&&Le(r(E,2,1,0),10)),D==="wp"&&X===5&&Q(E,5,R)}if(D==="wm")for(let Z=0;Z<10;Z++){let dt=r(E,c(Z*2)*5,c(Z)*2,h(Z*2)*4);s(dt,0,0,0,.14,3,.14,g),a(dt,0,1.5,0,1,1,.5,_[Z%7])}D==="ws"&&Q(E,X,R),D==="wb"&&(X>=0&&ct(E,X),k.dummy?.until>en()&&ct(r(E,3,0,0),k.dummy.i)),D==="wf"&&(Ne(r(E,0,-1.36,0),_[X]),(X===4||X===5)&&Q(E,X===4?5:8,R)),D==="wh"&&(W(r(E,0,0,0),3),k.found&&Lt(E,0,3.7,0,.62,1,f)),D==="wr"&&(ae(E,32,6,4),E.finish=S(E,0,2,0))},qt=function(E,D,X,R){if(!D)return;let k=tn?0:di,Z=D.type,dt=E.root.position;if(!E.familiar){let At=E.familiar=r(Ee,dt.x,dt.y,dt.z);Le(At,Z),At.scale.setScalar(.91),Lt(At,0,1.82,0,.1,.22,F[Z])}let ht=E.familiar;if(ht.visible=!R&&E.root.visible,!ht.visible)return;let ot=re(dt.x+1.97,dt.y+.8+.32*c(k*(2+Z*.1)+Z),dt.z+.41),pt=ht.position.distanceTo(ot);ht.position.lerp(ot,pt>9||!X?1:Math.min(1,X*(4+pt))),ht.rotation.y=.37*c(k+Z),ht.rotation.z=.11*c(k*3+Z),ht.flap?.forEach((At,It)=>At.rotation.z=(It?1:-1)*(.53+.51*c(k*6)))},{sites:n,goods:t,pets:e}=Ku,i=Rt(Ee,0,0,0),s=it,r=Rt,a=Pi,o=Math.PI,l=2*o,c=Math.sin,h=Math.cos,f=16764517,u=16735657,p=5696250,m=3155025,y=8473820,g=16773594,d=3464365,x=1577778,v=15684942,_=[v,p,y,d,u,f,g],F=[v,p,u,16749111,g,12945919,d,13430271,8900351,13472630,y,v,f,16762843,7627692,16772497],I=["Floating Staircase","Enchanted Library","Crystal Chamber","Mirror Room","Treasury","Witch Chamber","Upside Down"],U=["Giant Frog","Walking Mushroom","Three Heads","Ghost","Flying Potato","Rainbow Chicken","Giant Cat","Tiny Witch","Floating Jelly","Six Wings"],H=["Fire","Ice","Rainbow","Thunder","Shadow","Golden"],b=["Cloud Kingdom","Upside Down","Candy Kingdom","Miniature World","Giant World","Rainbow Dimension","Mystery Form"],M=["Duck","Bubble","Banana Rain","Ball","Tornado","Tiny","Big Head","Dance","Flying Chair"],L=["Triplicate","Six Wings","Thundercloud","Sofa","Vacuum","Rainbow","Big Head","Crystal","Orbit","Ghost Fleet","Inversion","Royal Cape"],j=[],w={},A={},B=E=>Math.min(1,Math.max(0,E)),G=E=>/^w[0-3]$/.test(E),et=()=>$t.clientWidth<760||$t.clientHeight<430,rt=!1,wt=0,Tt={pets:{},gear:{},bag:[],fx:{}},kt=!1,le=!1,ce,xt=-1,Et=(E,D,X,R,k,Z)=>{let dt=new Ge(k,pn[Z]??=new Wn({color:Z}));return E.add(dt),dt.position.set(D,X,R),dt},Gt=new Xr(1,1,8),Dt=new Ja(1),ee=new er(1,.055,6,32),Pt=(E,D,X)=>{let R=Qt(E,D,X);return R.className="chip",R};se("witchGate").onclick=O;let ft=Qt($t,"\u2726 Witching World",O);ft.className="jpTitle witchAtlas",ft.hidden=!0;let gt=Qt($t,"",async()=>{en()%9e5>=6e4||await ke("hour")&&Zt.toast("Witching Hour Halo \xB7 Backpack")});gt.className="jpTitle witchHour",gt.hidden=!0,window.petInfo=(E,D,X)=>{let R=Tt.pets[D];if(R?.at&&(add(E,"h3","\u2726 "+(R.name||e[R.type])),add(E,"p",e[R.type]+" \xB7 "+new Date(R.at).toLocaleDateString("en-GB",{timeZone:"Asia/Bangkok"})),X)){let k=add(E,"input");k.maxLength=24,k.placeholder="Companion name",k.value=R.name,Pt(E,"Save pet name",async()=>{k.value.trim()&&await ke("namePet","",{name:k.value.trim()})&&(Zt.toast("Companion name saved"),dialog.close())})}},window.witchBag=E=>{window.petInfo(E,ln(),!0),Pt(E,"\u2726 Magic Collection \xB7 "+Tt.bag.length,()=>St(0,!0))};async function z(E,D){let X=fe();if(!X)return Zt.toast("Use your personal link to play");if(!kt){if(E==="we"&&Tt.pets[ln()])return Mt();if(!D){if(fi&&(ce??=new AudioContext,ce.resume()),X.liveRoom&&(!confirm("Leave your current game?")||!await ke("leave",X.liveRoom)))return;if(G(E)){let[,,R,k]=n[E];await ke("jump","",{x:R,z:k+2})&&St(+E[1]);return}if(E==="we")return Yt("One egg, one permanent companion",["Rose Quartz","Jade","Sunstone"],R=>z(E,{item:R}));if(E==="wd")return Yt("Choose a dragon",H,R=>z(E,{item:R}));if(E==="wb"&&!confirm("Join the arena? Other participants can cast temporary spells on you until you leave."))return;if(E==="wk"){ge("Choose three ingredients");let R=new Set;for(let[Z,dt]of["Dragon Tears","Moon Dust","Frog Slime","Rainbow Mushrooms","Ghost Candy","Golden Feathers","Monster Hair","Crystal Powder"].entries()){let ht=Pt(content,dt,()=>{R.has(Z)?R.delete(Z):R.size<3&&R.add(Z),ht.textContent=(R.has(Z)?"\u2713 ":"")+dt,k.disabled=R.size!==3})}let k=Pt(content,"BREW!",()=>{dialog.close(),z(E,{recipe:[...R]})});k.disabled=!0,Pt(content,"Cancel",()=>dialog.close());return}}kt=!0;try{await ke("play",E,D||{consent:E==="wb"})&&(xn(),wn=X,Li=!0,de=68/(et()?24:46),as(1),kn(),st())}finally{kt=!1}}}window.witchSite=E=>n[E];let C;window.witchSync=E=>{if(!E.magic)return;Tt=E.magic,clearTimeout(C);let D=Object.values(Tt.fx).map(X=>X.end).filter(X=>X>E.now);D.length&&(C=setTimeout(()=>{nn(0),window.pullWorld()},Math.max(0,Math.min(...D)-en()+50)))};for(let[E,[D,X,R,k]]of Object.entries(n)){if(!G(E)){Qe[E]={id:E,title:D,classic:!0,players:[],cap:12},wl[E]=[R,k+3];for(let ne=0;ne<12;ne++)Mn.push({kind:E,ride:{g:r(i,R,0,k)},gate:{x:R,z:k},x:R,z:k,height:1})}let Z=add(pe,"div","","jpRow witchRow"),dt=add(Z,"span",D),ht=Qt(Z,X,()=>z(E)),ot=add(Z,"div","","twTools"),pt=Qt(Z,"EXIT",()=>ke("leave",E));Z.hidden=!0,Z.dataset.magic=E,ht.className="jpStart",pt.className="jpExit";let At=ne=>ke("interact",E,{item:ne});if(E==="wc"&&Qt(ot,"Next room",()=>At(0)),(E==="wb"||E==="wf"||E==="wh")&&Qt(ot,E==="wb"?"Cast spell":E==="wf"?"Jump":"Explore",()=>Yt(D,E==="wb"?M:E==="wf"?["Red","Blue","Purple","Green","Pink","Gold","Mystery"]:["Hall","Piano","Attic","Cellar"],At)),E==="wd"||E==="wr")for(let[ne,Ct]of[[-1,"\u25C0"],[0,"Boost"],[1,"\u25B6"]])Qt(ot,Ct,()=>At(ne));let It=Qt(pe,D,()=>V(E));It.className="jpRow witchPin",It.hidden=!0,w[E]={row:Z,name:dt,go:ht,tools:ot,exit:pt,pin:It}}let P=[];for(let E=-282;E<=-57;E+=1.5)for(let D=82.5;D<=187.5;D+=1.5){if(E>-69&&Math.abs(D-118.5)>1.5)continue;let X={x:E,z:D,witch:!0};Sn.push(X),P.push(X),zi.set(Oi(E,D),X)}for(let E of[...P,...Sn.filter(D=>D.x===-55.5&&Math.abs(D.z-118.5)<3)])E.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([D,X])=>zi.get(Oi(E.x+D,E.z+X))).filter(Boolean);window.witchFrame=E=>{let D=en(),X=fe()?.liveRoom,R=n[X],k=be.left<-54&&be.right>-284&&be.bottom<-43;i.visible=k,ft.hidden=!k||Ce>-54||!!R;let Z=D%9e5,dt=Z<6e4;if(gt.hidden=ft.hidden||!dt&&Z<89e4,gt.hidden||(gt.textContent=dt?"\u2726 THE WITCHING HOUR \xB7 JOIN":"Witching Hour \xB7 "+Math.ceil((9e5-Z)/1e3)),!(!k&&!R&&!le)){if(le=k||!!R,k){rt||_t();for(let ht of["wc","wm","wh","wp"])A[ht].visible=X!==ht;tn||(wt+=E),dt&&xt!==Math.floor(D/9e5)&&(st(),xt=Math.floor(D/9e5)),j.forEach(ht=>ht(wt,dt))}for(let[ht,{row:ot,name:pt,go:At,tools:It,exit:ne,pin:Ct}]of Object.entries(w)){let[Se,De,si,we]=n[ht],T=Qe[ht]?.room,J=X===ht,[nt,tt]=ui(si,0,we+1);ot.hidden=!J&&(!k||nt<0||nt>100||tt<0||tt>100||68/de>(et()?56:158)),Ct.hidden=!ot.hidden||!k||!!R||nt<0||nt>100||tt<0||tt>100||$t.clientWidth*de/68<4.6;let $=nt*$t.clientWidth<18400;if(Ct.hidden||(Ct.style.left="clamp(58px,"+nt+"%,calc(100% - 58px))",Ct.style.top="clamp(12px,"+tt+"%,calc(100% - "+($?106:52)+"px))"),ot.hidden)continue;ot.classList.toggle("jpActive",J),At.hidden=J,It.hidden=ne.hidden=!J,ot.style.left=J?"50%":"clamp(95px,"+nt+"%,calc(100% - 95px))",ot.style.top=J?"auto":"clamp(20px,"+tt+"%,calc(100% - "+($?150:112)+"px))",ot.style.bottom=J?et()?"63px":"15px":"auto",ht==="we"&&!Tt.pets[ln()]&&(At.textContent=De),ht==="we"&&Tt.pets[ln()]&&(At.textContent="YOUR MAGICAL COMPANION");let Nt=Se+(T?" \xB7 "+T.seats.length+"/12":"");if(J&&T){let Vt=T.seats.find(Ht=>Ht.uid===ln());if(Vt){let Ht={wc:I,wd:H,wp:b,ws:L,wk:U,we:Vt.until-D<3500?e:[]}[ht]?.[Vt.type];Nt=(Vt.found?"Mansion Jewel \xB7 Backpack":Ht||Se)+" \xB7 "+Math.max(0,Math.ceil((Vt.until-D)/1e3))+"s"}}pt.textContent!==Nt&&(pt.textContent=Nt)}}},window.witchPose=(E,D)=>{let X=Zt.uid(E),R=n[E.liveRoom]?E.liveRoom:"",k=Qe[R]?.room?.seats.find(tt=>tt.uid===X),Z=E.root.position,dt=en(),ht=E.body,ot=Tt.gear[X],pt=Tt.pets[X],At=Tt.fx[X],It=Z.x<=-58&&Z.z>=81&&(!E.liveRoom||R),ne=!!k||It;if(!ne&&!pt&&!ot&&!E.witchData&&!At)return;let Ct=E.witchData??={};Ct.hidden&&(!E.jpSuit&&!E.twHide&&(ht.visible=!0),Ct.hidden=!1),Ct.inverted&&!R&&(ht.rotation.z=0,Ct.inverted=!1);let Se=k?Math.max(0,(dt-k.at)/1e3):0,De=k?B(Se/n[R][4]):0,si=tn?0:di,we=k?.type??0;R==="wb"&&(we=k.spell?.until>dt?k.spell.i:-1);let T=At?.end>dt&&!E.liveRoom&&!E.play&&!E.seat?At.type:R==="wp"&&we===6?4:-1;if(k){let[,,tt,$]=n[R],bt=k.slot,Nt=(bt%4-1.5)*2,Vt=c(o*De),Ht=k.boost&&dt-k.boost<1800;if(Z.set(tt+(bt===0?0:Nt),1.1+Math.floor(bt/4)*.7,$-1+Math.floor(bt/4)*2),ht.rotation.set(0,0,0),R==="wd"||R==="wr"){let oe=De-.25*c(l*De)/l+(Ht?.022*c(o*(dt-k.boost)/1800):0),he=R==="wr"?mt(oe):[tt-103*(1-h(l*oe))*.5,2+Vt*(22+c(Se*.8)*4),$+52*c(o*oe)**2+c(l*oe)*17];Z.set(he[0]+(k.lane||0)*2+bt%4*1.5,he[1]+(Ht?3:0)+Math.floor(bt/4)*2,he[2]),ht.rotation.z=R==="wr"&&De>.4&&De<.6?(De-.4)*5*l:.23*c(Se*1.5)}R==="wm"&&(Z.y+=De<.72?5+Math.abs(c(Se*2))*3:c((De-.72)*o/.28)*22,Z.z-=c(De*o)*3,ht.rotation.z=De>.72?Se*4:0),(R==="wc"||R==="wp")&&(Z.y+=4+2*c(Se),(R==="wc"&&we===6||R==="wp"&&we===1)&&(ht.rotation.z=o,ht.position.y+=2.4),R==="wp"&&we===3&&ht.scale.multiplyScalar(.36),R==="wp"&&we===4&&ht.scale.multiplyScalar(2)),["wc","wp","wm","wh"].includes(R)&&(Z.y+=12),R==="wh"&&(Z.x+=c(Se)*4+(k.zone%2?3:-3),Z.z-=k.zone>1?5:-1,Z.y=15+2*c(Se*1.3)),R==="wb"&&(Z.y+=we===3||we===8?Math.abs(c(Se*4))*4:0,we===5&&ht.scale.multiplyScalar(.4),we===7&&(ht.rotation.z=.45*c(Se*8))),R==="wf"&&(Z.y+=2+Math.abs(c(Se*2))*(we===3?8:2),Z.x+=c(Se)*4,ht.scale.multiplyScalar(we===0?1.9:we===1?.48:1),we===2&&(ht.rotation.z=o,ht.position.y+=2.4)),R==="ws"&&we===10&&(ht.rotation.z=o,ht.position.y+=2.4),Ct.inverted=!0}R==="wr"&&De>.9&&(ht.rotation.z=0);let J=ne&&(!R||["wr","ws","wp","wc"].includes(R));if(J&&!R){let tt=B((-Z.x-56)/11);Z.y=Si(Z.x,Z.z)+tt*(3.5+.37*c(si*2.6+E.i));for(let $ of E.legs)$.rotation.x=-1.1}if(!ne&&Ct.wasFlying&&!E.liveRoom&&!E.seat){Z.y=Si(Z.x,Z.z);for(let tt of E.legs)tt.rotation.x=0}Ct.wasFlying=!!ne;let nt=[R,we,T,J,k?.at,k?.tap,k?.dummy?.until>dt,ot?.[0],ot?.[1],ot?.[2],ot?.[3]].join("/");if(Ct.sig!==nt){Ct.sig=nt;for(let tt of[Ct.group?.set,Ct.group])tt&&(tt.traverse($=>{$.isPoints&&($.geometry.dispose(),$.material.dispose())}),tt.removeFromParent());if(Ct.group=r(E.root,0,0,0),Ct.broom=null,Ct.form=null,J&&!(R==="ws"&&[3,4].includes(we))&&(Ct.broom=Bt(Ct.group,ot?.[0]??0)),k&&lt(Ct.group,R,we,E,k),T>=0&&(Ct.form=r(Ct.group,0,0,0),W(Ct.form,T)),ot&&T<0&&R!=="wh"&&!(R==="wb"&&[0,3].includes(we)))for(let tt=1;tt<=3;tt++)ot[tt]!=null&&ot[tt]>=0&&Ut(Ct.group,tt,ot[tt])}if((T>=0||R==="wh"||R==="wb"&&[0,3].includes(we))&&(ht.visible=!1,Ct.hidden=!0),Ct.form&&(Ct.form.position.y=.53*Math.abs(c(si*(2+T*.25))),Ct.form.rotation.z=.17*c(si*4)),Ct.broom&&(Ct.broom.position.y=.52+.12*c(si*(2+(ot?.[0]||0)*.33)),Ct.broom.rotation.z=.09*c(si*3),Ct.broom.rotation.y=ht.rotation.y,R==="wr"&&Ct.broom.scale.setScalar(1+Math.max(0,c(Se*2))*.42)),Ct.group.set?.tick?.(Se),Ct.group.mount&&Ct.group.mount.flap.forEach((tt,$)=>tt.rotation.z=tt.userData.side*(.51+c(Se*(3+we*.35))*.48)),Ct.group.finish&&(Ct.group.finish.visible=De>.91,Ct.group.finish.scale.setScalar(Math.max(.1,(De-.91)*22))),Ct.group.egg){let tt=Ct.group.egg;tt.visible=Se<4,tt.rotation.z=.16*c(Se*14);for(let $=0;$<2;$++)tt.children[$].position.x=($?1:-1)*(.42+B(Se-2.7)*2)}(R==="wc"||R==="wp"||R==="ws")&&(Ct.group.rotation.y=Se*.62),R==="wk"&&(E.arms[1].rotation.x=-Math.min(Se,2.5),Ct.group.position.y=B(Se/2)*.85),R==="wm"&&(Ct.group.rotation.y=Se*.36),R==="we"&&Ct.group.egg&&(Ct.group.egg.position.y=.3*Math.sin(Se*4)),Ct.group.mount&&(Ct.group.mount.rotation.z=.11*c(Se*(we+1)),Ct.group.mount.position.y=-1.1+.21*c(Se*3)),R==="wb"&&we===2&&(Ct.group.position.y=2-Se*5%6),R==="wb"&&we===4&&(Ct.group.rotation.y=Se*8),R==="wm"&&De>.72&&!Ct.sneeze&&(Ct.sneeze=!0,E===fe()&&st()),R!=="wm"&&(Ct.sneeze=!1),R==="we"&&Se>=3.6&&!Ct.hatched&&(Ct.hatched=!0,E===fe()&&(st(),Zt.toast("Welcome \xB7 "+e[we]))),R!=="we"&&(Ct.hatched=!1),qt(E,pt,D,!!E.liveRoom&&(!k||R==="we"&&Se<3.5))}}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
