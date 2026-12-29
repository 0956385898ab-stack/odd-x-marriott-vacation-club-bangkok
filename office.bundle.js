(()=>{var Jd=0,Mf=1,$d=2;var Cu=1,Kd=2,Zi=3,bs=0,Hn=1,Qn=2,vs=0,Ir=1,bf=2,Sf=3,wf=4,Qd=5,Zs=100,tp=101,ep=102,np=103,ip=104,sp=200,rp=201,op=202,ap=203,rc=204,oc=205,lp=206,cp=207,hp=208,fp=209,up=210,dp=211,pp=212,mp=213,gp=214,ac=0,lc=1,cc=2,Ur=3,hc=4,fc=5,uc=6,dc=7,Ru=0,xp=1,yp=2,Ms=0,_p=1,vp=2,Mp=3,bp=4,Sp=5,wp=6,Tp=7;var Iu=300,Nr=301,Fr=302,pc=303,mc=304,tl=306,gc=1e3,Ks=1001,xc=1002,Mi=1003,Ep=1004;var oa=1005;var Pi=1006,Tl=1007;var Qs=1008;var ts=1009,Pu=1010,Lu=1011,wo=1012,Ih=1013,tr=1014,$i=1015,No=1016,Ph=1017,Lh=1018,Or=1020,Du=35902,Uu=1021,Nu=1022,vi=1023,Fu=1024,Ou=1025,Pr=1026,zr=1027,zu=1028,Dh=1029,ku=1030,Uh=1031;var Nh=1033,Pa=33776,La=33777,Da=33778,Ua=33779,yc=35840,_c=35841,vc=35842,Mc=35843,bc=36196,Sc=37492,wc=37496,Tc=37808,Ec=37809,Ac=37810,Cc=37811,Rc=37812,Ic=37813,Pc=37814,Lc=37815,Dc=37816,Uc=37817,Nc=37818,Fc=37819,Oc=37820,zc=37821,Na=36492,kc=36494,Bc=36495,Bu=36283,Vc=36284,Hc=36285,Gc=36286;var Fa=2300,Wc=2301,El=2302,Tf=2400,Ef=2401,Af=2402;var Ap=3200,Cp=3201;var Vu=0,Rp=1,ys="",Rn="srgb",jr="srgb-linear",el="linear",Ge="srgb";var mr=7680;var Cf=519,Ip=512,Pp=513,Lp=514,Hu=515,Dp=516,Up=517,Np=518,Fp=519,Rf=35044;var If="300 es",Ki=2e3,Oa=2001,Ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Al=Math.PI/180,Xc=180/Math.PI;function Fo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function In(n,t,e){return Math.max(t,Math.min(e,n))}function Op(n,t){return(n%t+t)%t}function Cl(n,t,e){return(1-e)*n+e*t}function po(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Vn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(In(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],p=i[5],m=i[8],y=s[0],g=s[3],d=s[6],x=s[1],_=s[4],v=s[7],k=s[2],P=s[5],F=s[8];return r[0]=a*y+o*x+l*k,r[3]=a*g+o*_+l*P,r[6]=a*d+o*v+l*F,r[1]=c*y+f*x+h*k,r[4]=c*g+f*_+h*P,r[7]=c*d+f*v+h*F,r[2]=u*y+p*x+m*k,r[5]=u*g+p*_+m*P,r[8]=u*d+p*v+m*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,p=c*r-a*l,m=e*h+i*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=h*y,t[1]=(s*c-f*i)*y,t[2]=(o*i-s*a)*y,t[3]=u*y,t[4]=(f*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new ue;function Gu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zp(){let n=za("canvas");return n.style.display="block",n}var Pf={};function _o(n){n in Pf||(Pf[n]=!0,console.warn(n))}function kp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Bp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Pe={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ge&&(n.r=Qi(n.r),n.g=Qi(n.g),n.b=Qi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ge&&(n.r=Lr(n.r),n.g=Lr(n.g),n.b=Lr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ys?el:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Lf=[.64,.33,.3,.6,.15,.06],Df=[.2126,.7152,.0722],Uf=[.3127,.329],Nf=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pe.define({[jr]:{primaries:Lf,whitePoint:Uf,transfer:el,toXYZ:Nf,fromXYZ:Ff,luminanceCoefficients:Df,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:Lf,whitePoint:Uf,transfer:Ge,toXYZ:Nf,fromXYZ:Ff,luminanceCoefficients:Df,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}});var gr,qc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gr===void 0&&(gr=za("canvas")),gr.width=t.width,gr.height=t.height;let i=gr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=gr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=za("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qi(e[i]/255)*255):e[i]=Qi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hp=0,ka=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Fo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Il(s[a].image)):r.push(Il(s[a]))}else r=Il(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Il(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gp=0,ti=class n extends Ss{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ks,s=Ks,r=Pi,a=Qs,o=vi,l=ts,c=n.DEFAULT_ANISOTROPY,f=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Fo(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gc:t.x=t.x-Math.floor(t.x);break;case Ks:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gc:t.y=t.y-Math.floor(t.y);break;case Ks:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Iu;ti.DEFAULT_ANISOTROPY=1;var tn=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],p=l[5],m=l[9],y=l[2],g=l[6],d=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(p+1)/2,k=(d+1)/2,P=(f+u)/4,F=(h+y)/4,V=(m+g)/4;return _>v&&_>k?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=P/i,r=F/i):v>k?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=P/s,r=V/s):k<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),i=F/r,s=V/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(u-f)*(u-f));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-y)/x,this.z=(u-f)/x,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yc=class extends Ss{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ti(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ka(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},es=class extends Yc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ba=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jc=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],u=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=m,t[e+3]=y;return}if(h!==y||l!==u||c!==p||f!==m){let g=1-o,d=l*u+c*p+f*m+h*y,x=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let k=Math.sqrt(_),P=Math.atan2(k,d*x);g=Math.sin(g*P)/k,o=Math.sin(o*P)/k}let v=o*x;if(l=l*g+u*v,c=c*g+p*v,f=f*g+m*v,h=h*g+y*v,g===1-o){let k=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=k,c*=k,f*=k,h*=k}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+f*h+l*p-c*u,t[e+1]=l*m+f*u+c*h-o*p,t[e+2]=c*m+f*p+o*u-l*h,t[e+3]=f*m-o*h-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),h=o(r/2),u=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*p*m,this._y=c*p*h-u*f*m,this._z=c*f*m+u*p*h,this._w=c*f*h-u*p*m;break;case"YXZ":this._x=u*f*h+c*p*m,this._y=c*p*h-u*f*m,this._z=c*f*m-u*p*h,this._w=c*f*h+u*p*m;break;case"ZXY":this._x=u*f*h-c*p*m,this._y=c*p*h+u*f*m,this._z=c*f*m+u*p*h,this._w=c*f*h-u*p*m;break;case"ZYX":this._x=u*f*h-c*p*m,this._y=c*p*h+u*f*m,this._z=c*f*m-u*p*h,this._w=c*f*h+u*p*m;break;case"YZX":this._x=u*f*h+c*p*m,this._y=c*p*h+u*f*m,this._z=c*f*m-u*p*h,this._w=c*f*h-u*p*m;break;case"XZY":this._x=u*f*h-c*p*m,this._y=c*p*h-u*f*m,this._z=c*f*m+u*p*h,this._w=c*f*h+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=i+o+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(In(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),h=Math.sin((1-e)*f)/c,u=Math.sin(e*f)/c;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),f=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*f,this.y=i+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Pl.copy(this).projectOnVector(t),this.sub(Pl)}reflect(t){return this.sub(Pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(In(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new $,Of=new ws,er=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),aa.copy(i.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),la.subVectors(this.max,mo),xr.subVectors(t.a,mo),yr.subVectors(t.b,mo),_r.subVectors(t.c,mo),us.subVectors(yr,xr),ds.subVectors(_r,yr),Hs.subVectors(xr,_r);let e=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Hs.z,Hs.y,us.z,0,-us.x,ds.z,0,-ds.x,Hs.z,0,-Hs.x,-us.y,us.x,0,-ds.y,ds.x,0,-Hs.y,Hs.x,0];return!Ll(e,xr,yr,_r,la)||(e=[1,0,0,0,1,0,0,0,1],!Ll(e,xr,yr,_r,la))?!1:(ca.crossVectors(us,ds),e=[ca.x,ca.y,ca.z],Ll(e,xr,yr,_r,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Wi=[new $,new $,new $,new $,new $,new $,new $,new $],xi=new $,aa=new er,xr=new $,yr=new $,_r=new $,us=new $,ds=new $,Hs=new $,mo=new $,la=new $,ca=new $,Gs=new $;function Ll(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Gs.fromArray(n,r);let o=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=t.dot(Gs),c=e.dot(Gs),f=i.dot(Gs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Wp=new er,go=new $,Dl=new $,kr=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Wp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(go,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(Dl)),this.expandByPoint(go.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xi=new $,Ul=new $,ha=new $,ps=new $,Nl=new $,fa=new $,Fl=new $,To=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ul.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),ps.copy(this.origin).sub(Ul);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ha),o=ps.dot(this.direction),l=-ps.dot(ha),c=ps.lengthSq(),f=Math.abs(1-a*a),h,u,p,m;if(f>0)if(h=a*l-o,u=a*o-l,m=r*f,h>=0)if(u>=-m)if(u<=m){let y=1/f;h*=y,u*=y,p=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ul).addScaledVector(ha,u),p}intersectSphere(t,e){Xi.subVectors(t.center,this.origin);let i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,i,s,r){Nl.subVectors(e,t),fa.subVectors(i,t),Fl.crossVectors(Nl,fa);let a=this.direction.dot(Fl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ps.subVectors(this.origin,t);let l=o*this.direction.dot(fa.crossVectors(ps,fa));if(l<0)return null;let c=o*this.direction.dot(Nl.cross(ps));if(c<0||l+c>a)return null;let f=-o*ps.dot(Fl);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class n{constructor(t,e,i,s,r,a,o,l,c,f,h,u,p,m,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,f,h,u,p,m,y,g)}set(t,e,i,s,r,a,o,l,c,f,h,u,p,m,y,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=f,d[10]=h,d[14]=u,d[3]=p,d[7]=m,d[11]=y,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),a=1/vr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,p=a*h,m=o*f,y=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=p+m*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,p=l*h,m=c*f,y=c*h;e[0]=u+y*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=p*o-m,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,p=l*h,m=c*f,y=c*h;e[0]=u-y*o,e[4]=-a*h,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*f,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,p=a*h,m=o*f,y=o*h;e[0]=l*f,e[4]=m*c-p,e[8]=u*c+y,e[1]=l*h,e[5]=y*c+u,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,m=o*l,y=o*c;e[0]=l*f,e[4]=y-u*h,e[8]=m*h+p,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=p*h+m,e[10]=u-y*h}else if(t.order==="XZY"){let u=a*l,p=a*c,m=o*l,y=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+y,e[5]=a*f,e[9]=p*h-m,e[2]=m*h-p,e[6]=o*f,e[10]=y*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xp,t,qp)}lookAt(t,e,i){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ms.crossVectors(i,Jn),ms.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ms.crossVectors(i,Jn)),ms.normalize(),ua.crossVectors(Jn,ms),s[0]=ms.x,s[4]=ua.x,s[8]=Jn.x,s[1]=ms.y,s[5]=ua.y,s[9]=Jn.y,s[2]=ms.z,s[6]=ua.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],p=i[13],m=i[2],y=i[6],g=i[10],d=i[14],x=i[3],_=i[7],v=i[11],k=i[15],P=s[0],F=s[4],V=s[8],S=s[12],b=s[1],N=s[5],K=s[9],w=s[13],C=s[2],q=s[6],W=s[10],nt=s[14],st=s[3],St=s[7],Lt=s[11],kt=s[15];return r[0]=a*P+o*b+l*C+c*st,r[4]=a*F+o*N+l*q+c*St,r[8]=a*V+o*K+l*W+c*Lt,r[12]=a*S+o*w+l*nt+c*kt,r[1]=f*P+h*b+u*C+p*st,r[5]=f*F+h*N+u*q+p*St,r[9]=f*V+h*K+u*W+p*Lt,r[13]=f*S+h*w+u*nt+p*kt,r[2]=m*P+y*b+g*C+d*st,r[6]=m*F+y*N+g*q+d*St,r[10]=m*V+y*K+g*W+d*Lt,r[14]=m*S+y*w+g*nt+d*kt,r[3]=x*P+_*b+v*C+k*st,r[7]=x*F+_*N+v*q+k*St,r[11]=x*V+_*K+v*W+k*Lt,r[15]=x*S+_*w+v*nt+k*kt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],p=t[14],m=t[3],y=t[7],g=t[11],d=t[15];return m*(+r*l*h-s*c*h-r*o*u+i*c*u+s*o*p-i*l*p)+y*(+e*l*p-e*c*u+r*a*u-s*a*p+s*c*f-r*l*f)+g*(+e*c*h-e*o*p-r*a*h+i*a*p+r*o*f-i*c*f)+d*(-s*o*f-e*l*h+e*o*u+s*a*h-i*a*u+i*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],p=t[11],m=t[12],y=t[13],g=t[14],d=t[15],x=h*g*c-y*u*c+y*l*p-o*g*p-h*l*d+o*u*d,_=m*u*c-f*g*c-m*l*p+a*g*p+f*l*d-a*u*d,v=f*y*c-m*h*c+m*o*p-a*y*p-f*o*d+a*h*d,k=m*h*l-f*y*l-m*o*u+a*y*u+f*o*g-a*h*g,P=e*x+i*_+s*v+r*k;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return t[0]=x*F,t[1]=(y*u*r-h*g*r-y*s*p+i*g*p+h*s*d-i*u*d)*F,t[2]=(o*g*r-y*l*r+y*s*c-i*g*c-o*s*d+i*l*d)*F,t[3]=(h*l*r-o*u*r-h*s*c+i*u*c+o*s*p-i*l*p)*F,t[4]=_*F,t[5]=(f*g*r-m*u*r+m*s*p-e*g*p-f*s*d+e*u*d)*F,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*d-e*l*d)*F,t[7]=(a*u*r-f*l*r+f*s*c-e*u*c-a*s*p+e*l*p)*F,t[8]=v*F,t[9]=(m*h*r-f*y*r-m*i*p+e*y*p+f*i*d-e*h*d)*F,t[10]=(a*y*r-m*o*r+m*i*c-e*y*c-a*i*d+e*o*d)*F,t[11]=(f*o*r-a*h*r-f*i*c+e*h*c+a*i*p-e*o*p)*F,t[12]=k*F,t[13]=(f*y*s-m*h*s+m*i*u-e*y*u-f*i*g+e*h*g)*F,t[14]=(m*o*s-a*y*s-m*i*l+e*y*l+a*i*g-e*o*g)*F,t[15]=(a*h*s-f*o*s+f*i*l-e*h*l-a*i*u+e*o*u)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,p=r*f,m=r*h,y=a*f,g=a*h,d=o*h,x=l*c,_=l*f,v=l*h,k=i.x,P=i.y,F=i.z;return s[0]=(1-(y+d))*k,s[1]=(p+v)*k,s[2]=(m-_)*k,s[3]=0,s[4]=(p-v)*P,s[5]=(1-(u+d))*P,s[6]=(g+x)*P,s[7]=0,s[8]=(m+_)*F,s[9]=(g-x)*F,s[10]=(1-(u+y))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),o=vr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yi.copy(this);let c=1/r,f=1/a,h=1/o;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=f,yi.elements[5]*=f,yi.elements[6]*=f,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,e.setFromRotationMatrix(yi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Ki){let l=this.elements,c=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),u=(i+s)/(i-s),p,m;if(o===Ki)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Oa)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ki){let l=this.elements,c=1/(e-t),f=1/(i-s),h=1/(a-r),u=(e+t)*c,p=(i+s)*f,m,y;if(o===Ki)m=(a+r)*h,y=-2*h;else if(o===Oa)m=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},vr=new $,yi=new We,Xp=new $(0,0,0),qp=new $(1,1,1),ms=new $,ua=new $,Jn=new $,zf=new We,kf=new ws,Li=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(In(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-In(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(In(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-In(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(In(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-In(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kf.setFromEuler(this),this.setFromQuaternion(kf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yp=0,Bf=new $,Mr=new ws,qi=new We,da=new $,xo=new $,jp=new $,Zp=new ws,Vf=new $(1,0,0),Hf=new $(0,1,0),Gf=new $(0,0,1),Wf={type:"added"},Jp={type:"removed"},br={type:"childadded",child:null},Ol={type:"childremoved",child:null},Pn=class n extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new Li,i=new ws,s=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new ue}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(Vf,t)}rotateY(t){return this.rotateOnAxis(Hf,t)}rotateZ(t){return this.rotateOnAxis(Gf,t)}translateOnAxis(t,e){return Bf.copy(t).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vf,t)}translateY(t){return this.translateOnAxis(Hf,t)}translateZ(t){return this.translateOnAxis(Gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?da.copy(t):da.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(xo,da,this.up):qi.lookAt(da,xo,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(qi),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wf),br.child=t,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jp),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wf),br.child=t,this.dispatchEvent(br),br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Pn.DEFAULT_UP=new $(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new $,Yi=new $,zl=new $,ji=new $,Sr=new $,wr=new $,Xf=new $,kl=new $,Bl=new $,Vl=new $,Hl=new tn,Gl=new tn,Wl=new tn,Js=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_i.subVectors(s,e),Yi.subVectors(i,e),zl.subVectors(t,e);let a=_i.dot(_i),o=_i.dot(Yi),l=_i.dot(zl),c=Yi.dot(Yi),f=Yi.dot(zl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,p=(c*l-o*f)*u,m=(a*f-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Hl.setScalar(0),Gl.setScalar(0),Wl.setScalar(0),Hl.fromBufferAttribute(t,e),Gl.fromBufferAttribute(t,i),Wl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hl,r.x),a.addScaledVector(Gl,r.y),a.addScaledVector(Wl,r.z),a}static isFrontFacing(t,e,i,s){return _i.subVectors(i,e),Yi.subVectors(t,e),_i.cross(Yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),_i.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Sr.subVectors(s,i),wr.subVectors(r,i),kl.subVectors(t,i);let l=Sr.dot(kl),c=wr.dot(kl);if(l<=0&&c<=0)return e.copy(i);Bl.subVectors(t,s);let f=Sr.dot(Bl),h=wr.dot(Bl);if(f>=0&&h<=f)return e.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(i).addScaledVector(Sr,a);Vl.subVectors(t,r);let p=Sr.dot(Vl),m=wr.dot(Vl);if(m>=0&&p<=m)return e.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(wr,o);let g=f*m-p*h;if(g<=0&&h-f>=0&&p-m>=0)return Xf.subVectors(r,s),o=(h-f)/(h-f+(p-m)),e.copy(s).addScaledVector(Xf,o);let d=1/(g+y+u);return a=y*d,o=u*d,e.copy(i).addScaledVector(Sr,a).addScaledVector(wr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Xl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Pe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Pe.workingColorSpace){if(t=Op(t,1),e=In(e,0,1),i=In(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Xl(a,r,t+1/3),this.g=Xl(a,r,t),this.b=Xl(a,r,t-1/3)}return Pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let i=Wu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return Pe.fromWorkingColorSpace(Cn.copy(this),t),Math.round(In(Cn.r*255,0,255))*65536+Math.round(In(Cn.g*255,0,255))*256+Math.round(In(Cn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.fromWorkingColorSpace(Cn.copy(this),e);let i=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Pe.workingColorSpace){return Pe.fromWorkingColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Rn){Pe.fromWorkingColorSpace(Cn.copy(this),t);let e=Cn.r,i=Cn.g,s=Cn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+e,gs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gs),t.getHSL(pa);let i=Cl(gs.h,pa.h,e),s=Cl(gs.s,pa.s,e),r=Cl(gs.l,pa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ae;Ae.NAMES=Wu;var $p=0,Ts=class extends Ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Fo(),this.name="",this.blending=Ir,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=oc,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(i.blending=this.blending),this.side!==bs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rc&&(i.blendSrc=this.blendSrc),this.blendDst!==oc&&(i.blendDst=this.blendDst),this.blendEquation!==Zs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},On=class extends Ts{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var an=new $,ma=new Jt,Gn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rf,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=po(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Vn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=po(e,this.array)),e}setX(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=po(e,this.array)),e}setY(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=po(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=po(e,this.array)),e}setW(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array),s=Vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array),s=Vn(s,this.array),r=Vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rf&&(t.usage=this.usage),t}};var Va=class extends Gn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ha=class extends Gn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Re=class extends Gn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kp=0,oi=new We,ql=new Pn,Tr=new $,$n=new er,yo=new er,vn=new $,ln=class n extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gu(t)?Ha:Va)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ue().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return ql.lookAt(t),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];yo.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors($n.min,yo.min),$n.expandByPoint(vn),vn.addVectors($n.max,yo.max),$n.expandByPoint(vn)):($n.expandByPoint(yo.min),$n.expandByPoint(yo.max))}$n.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(vn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)vn.fromBufferAttribute(o,c),l&&(Tr.fromBufferAttribute(t,c),vn.add(Tr)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let V=0;V<i.count;V++)o[V]=new $,l[V]=new $;let c=new $,f=new $,h=new $,u=new Jt,p=new Jt,m=new Jt,y=new $,g=new $;function d(V,S,b){c.fromBufferAttribute(i,V),f.fromBufferAttribute(i,S),h.fromBufferAttribute(i,b),u.fromBufferAttribute(r,V),p.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),f.sub(c),h.sub(c),p.sub(u),m.sub(u);let N=1/(p.x*m.y-m.x*p.y);isFinite(N)&&(y.copy(f).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(N),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-m.x).multiplyScalar(N),o[V].add(y),o[S].add(y),o[b].add(y),l[V].add(g),l[S].add(g),l[b].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let V=0,S=x.length;V<S;++V){let b=x[V],N=b.start,K=b.count;for(let w=N,C=N+K;w<C;w+=3)d(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let _=new $,v=new $,k=new $,P=new $;function F(V){k.fromBufferAttribute(s,V),P.copy(k);let S=o[V];_.copy(S),_.sub(k.multiplyScalar(k.dot(S))).normalize(),v.crossVectors(P,S);let N=v.dot(l[V])<0?-1:1;a.setXYZW(V,_.x,_.y,_.z,N)}for(let V=0,S=x.length;V<S;++V){let b=x[V],N=b.start,K=b.count;for(let w=N,C=N+K;w<C;w+=3)F(t.getX(w+0)),F(t.getX(w+1)),F(t.getX(w+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new $,r=new $,a=new $,o=new $,l=new $,c=new $,f=new $,h=new $;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),p=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*f;for(let d=0;d<f;d++)u[m++]=c[p++]}return new Gn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let p=c[h];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qf=new We,Ws=new To,ga=new kr,Yf=new $,xa=new $,ya=new $,_a=new $,Yl=new $,va=new $,jf=new $,Ma=new $,Be=class extends Pn{constructor(t=new ln,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],h=r[l];f!==0&&(Yl.fromBufferAttribute(h,t),a?va.addScaledVector(Yl,f):va.addScaledVector(Yl.sub(e),f))}e.add(va)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(ga.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(ga,Yf)===null||Ws.origin.distanceToSquared(Yf)>(t.far-t.near)**2))&&(qf.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(qf),!(i.boundingBox!==null&&Ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,k=_;v<k;v+=3){let P=o.getX(v),F=o.getX(v+1),V=o.getX(v+2);s=ba(this,d,t,i,c,f,h,P,F,V),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=m,d=y;g<d;g+=3){let x=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);s=ba(this,a,t,i,c,f,h,x,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,k=_;v<k;v+=3){let P=v,F=v+1,V=v+2;s=ba(this,d,t,i,c,f,h,P,F,V),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,d=y;g<d;g+=3){let x=g,_=g+1,v=g+2;s=ba(this,a,t,i,c,f,h,x,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Qp(n,t,e,i,s,r,a,o){let l;if(t.side===Hn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===bs,o),l===null)return null;Ma.copy(o),Ma.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ma);return c<e.near||c>e.far?null:{distance:c,point:Ma.clone(),object:n}}function ba(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,xa),n.getVertexPosition(l,ya),n.getVertexPosition(c,_a);let f=Qp(n,t,e,i,xa,ya,_a,jf);if(f){let h=new $;Js.getBarycoord(jf,xa,ya,_a,h),s&&(f.uv=Js.getInterpolatedAttribute(s,o,l,c,h,new Jt)),r&&(f.uv1=Js.getInterpolatedAttribute(r,o,l,c,h,new Jt)),a&&(f.normal=Js.getInterpolatedAttribute(a,o,l,c,h,new $),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new $,materialIndex:0};Js.getNormal(xa,ya,_a,u.normal),f.face=u,f.barycoord=h}return f}var ai=class n extends ln{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(h,2));function m(y,g,d,x,_,v,k,P,F,V,S){let b=v/F,N=k/V,K=v/2,w=k/2,C=P/2,q=F+1,W=V+1,nt=0,st=0,St=new $;for(let Lt=0;Lt<W;Lt++){let kt=Lt*N-w;for(let ae=0;ae<q;ae++){let Te=ae*b-K;St[y]=Te*x,St[g]=kt*_,St[d]=C,c.push(St.x,St.y,St.z),St[y]=0,St[g]=0,St[d]=P>0?1:-1,f.push(St.x,St.y,St.z),h.push(ae/F),h.push(1-Lt/V),nt+=1}}for(let Lt=0;Lt<V;Lt++)for(let kt=0;kt<F;kt++){let ae=u+kt+q*Lt,Te=u+kt+q*(Lt+1),xt=u+(kt+1)+q*(Lt+1),_t=u+(kt+1)+q*Lt;l.push(ae,Te,_t),l.push(Te,xt,_t),st+=6}o.addGroup(p,st,S),p+=st,u+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Br(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Fn(n){let t={};for(let e=0;e<n.length;e++){let i=Br(n[e]);for(let s in i)t[s]=i[s]}return t}function tm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Xu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var em={clone:Br,merge:Fn},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends Ts{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ga=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Ki}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xs=new $,Zf=new Jt,Jf=new Jt,Kn=class extends Ga{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xc*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,Zf,Jf),e.subVectors(Jf,Zf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Al*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Er=-90,Ar=1,Zc=class extends Pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(Er,Ar,t,e);s.layers=this.layers,this.add(s);let r=new Kn(Er,Ar,t,e);r.layers=this.layers,this.add(r);let a=new Kn(Er,Ar,t,e);a.layers=this.layers,this.add(a);let o=new Kn(Er,Ar,t,e);o.layers=this.layers,this.add(o);let l=new Kn(Er,Ar,t,e);l.layers=this.layers,this.add(l);let c=new Kn(Er,Ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,u,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wa=class extends ti{constructor(t,e,i,s,r,a,o,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:Nr,super(t,e,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jc=class extends es{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:vs});r.uniforms.tEquirect.value=e;let a=new Be(s,r),o=e.minFilter;return e.minFilter===Qs&&(e.minFilter=Pi),new Zc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},jl=new $,sm=new $,rm=new ue,Ji=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=jl.subVectors(i,e).cross(sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(jl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||rm.getNormalMatrix(t),s=this.coplanarPoint(jl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new kr,Sa=new $,Ao=class{constructor(t=new Ji,e=new Ji,i=new Ji,s=new Ji,r=new Ji,a=new Ji){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ki){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],f=s[5],h=s[6],u=s[7],p=s[8],m=s[9],y=s[10],g=s[11],d=s[12],x=s[13],_=s[14],v=s[15];if(i[0].setComponents(l-r,u-c,g-p,v-d).normalize(),i[1].setComponents(l+r,u+c,g+p,v+d).normalize(),i[2].setComponents(l+a,u+f,g+m,v+x).normalize(),i[3].setComponents(l-a,u-f,g-m,v-x).normalize(),i[4].setComponents(l-o,u-h,g-y,v-_).normalize(),e===Ki)i[5].setComponents(l+o,u+h,g+y,v+_).normalize();else if(e===Oa)i[5].setComponents(o,h,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){return Xs.center.set(0,0,0),Xs.radius=.7071067811865476,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Sa.x=s.normal.x>0?t.max.x:t.min.x,Sa.y=s.normal.y>0?t.max.y:t.min.y,Sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function om(n){let t=new WeakMap;function e(o,l){let c=o.array,f=o.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let f=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,f);else{h.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<h.length;p++){let m=h[u],y=h[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,h[u]=y)}h.length=u+1;for(let p=0,m=h.length;p<m;p++){let y=h[p];n.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Es=class n extends ln{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,h=t/o,u=e/l,p=[],m=[],y=[],g=[];for(let d=0;d<f;d++){let x=d*u-a;for(let _=0;_<c;_++){let v=_*h-r;m.push(v,-x,0),y.push(0,0,1),g.push(_/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){let _=x+c*d,v=x+c*(d+1),k=x+1+c*(d+1),P=x+1+c*d;p.push(_,v,P),p.push(v,k,P)}this.setIndex(p),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},am=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
}`,S1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,me={alphahash_fragment:am,alphahash_pars_fragment:lm,alphamap_fragment:cm,alphamap_pars_fragment:hm,alphatest_fragment:fm,alphatest_pars_fragment:um,aomap_fragment:dm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:xm,beginnormal_vertex:ym,bsdfs:_m,iridescence_fragment:vm,bumpmap_pars_fragment:Mm,clipping_planes_fragment:bm,clipping_planes_pars_fragment:Sm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Tm,color_fragment:Em,color_pars_fragment:Am,color_pars_vertex:Cm,color_vertex:Rm,common:Im,cube_uv_reflection_fragment:Pm,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Um,emissivemap_fragment:Nm,emissivemap_pars_fragment:Fm,colorspace_fragment:Om,colorspace_pars_fragment:zm,envmap_fragment:km,envmap_common_pars_fragment:Bm,envmap_pars_fragment:Vm,envmap_pars_vertex:Hm,envmap_physical_pars_fragment:Qm,envmap_vertex:Gm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:qm,fog_pars_fragment:Ym,gradientmap_pars_fragment:jm,lightmap_pars_fragment:Zm,lights_lambert_fragment:Jm,lights_lambert_pars_fragment:$m,lights_pars_begin:Km,lights_toon_fragment:t0,lights_toon_pars_fragment:e0,lights_phong_fragment:n0,lights_phong_pars_fragment:i0,lights_physical_fragment:s0,lights_physical_pars_fragment:r0,lights_fragment_begin:o0,lights_fragment_maps:a0,lights_fragment_end:l0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:u0,map_fragment:d0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:x0,metalnessmap_pars_fragment:y0,morphinstance_vertex:_0,morphcolor_vertex:v0,morphnormal_vertex:M0,morphtarget_pars_vertex:b0,morphtarget_vertex:S0,normal_fragment_begin:w0,normal_fragment_maps:T0,normal_pars_fragment:E0,normal_pars_vertex:A0,normal_vertex:C0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:I0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:D0,opaque_fragment:U0,packing:N0,premultiplied_alpha_fragment:F0,project_vertex:O0,dithering_fragment:z0,dithering_pars_fragment:k0,roughnessmap_fragment:B0,roughnessmap_pars_fragment:V0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:G0,shadowmap_vertex:W0,shadowmask_pars_fragment:X0,skinbase_vertex:q0,skinning_pars_vertex:Y0,skinning_vertex:j0,skinnormal_vertex:Z0,specularmap_fragment:J0,specularmap_pars_fragment:$0,tonemapping_fragment:K0,tonemapping_pars_fragment:Q0,transmission_fragment:t1,transmission_pars_fragment:e1,uv_pars_fragment:n1,uv_pars_vertex:i1,uv_vertex:s1,worldpos_vertex:r1,background_vert:o1,background_frag:a1,backgroundCube_vert:l1,backgroundCube_frag:c1,cube_vert:h1,cube_frag:f1,depth_vert:u1,depth_frag:d1,distanceRGBA_vert:p1,distanceRGBA_frag:m1,equirect_vert:g1,equirect_frag:x1,linedashed_vert:y1,linedashed_frag:_1,meshbasic_vert:v1,meshbasic_frag:M1,meshlambert_vert:b1,meshlambert_frag:S1,meshmatcap_vert:w1,meshmatcap_frag:T1,meshnormal_vert:E1,meshnormal_frag:A1,meshphong_vert:C1,meshphong_frag:R1,meshphysical_vert:I1,meshphysical_frag:P1,meshtoon_vert:L1,meshtoon_frag:D1,points_vert:U1,points_frag:N1,shadow_vert:F1,shadow_frag:O1,sprite_vert:z1,sprite_frag:k1},Ut={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Ii={basic:{uniforms:Fn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Fn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ae(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Fn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Fn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Fn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ae(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Fn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Fn([Ut.points,Ut.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Fn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Fn([Ut.common,Ut.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Fn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Fn([Ut.sprite,Ut.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:Fn([Ut.common,Ut.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:Fn([Ut.lights,Ut.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Ii.physical={uniforms:Fn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var wa={r:0,b:0,g:0},qs=new Li,B1=new We;function V1(n,t,e,i,s,r,a){let o=new Ae(0),l=r===!0?0:1,c,f,h=null,u=0,p=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function y(x){let _=!1,v=m(x);v===null?d(o,l):v&&v.isColor&&(d(v,1),_=!0);let k=n.xr.getEnvironmentBlendMode();k==="additive"?i.buffers.color.setClear(0,0,0,1,a):k==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,_){let v=m(_);v&&(v.isCubeTexture||v.mapping===tl)?(f===void 0&&(f=new Be(new ai(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Br(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(k,P,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),qs.copy(_.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(qs)),f.material.toneMapped=Pe.getTransfer(v.colorSpace)!==Ge,(h!==v||u!==v.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,h=v,u=v.version,p=n.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Be(new Es(2,2),new li({name:"BackgroundMaterial",uniforms:Br(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Pe.getTransfer(v.colorSpace)!==Ge,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,_){x.getRGB(wa,Xu(n)),i.buffers.color.setClear(wa.r,wa.g,wa.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(o,l)},render:y,addToRenderList:g}}function H1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(b,N,K,w,C){let q=!1,W=h(w,K,N);r!==W&&(r=W,c(r.object)),q=p(b,w,K,C),q&&m(b,w,K,C),C!==null&&t.update(C,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,v(b,N,K,w),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function f(b){return n.deleteVertexArray(b)}function h(b,N,K){let w=K.wireframe===!0,C=i[b.id];C===void 0&&(C={},i[b.id]=C);let q=C[N.id];q===void 0&&(q={},C[N.id]=q);let W=q[w];return W===void 0&&(W=u(l()),q[w]=W),W}function u(b){let N=[],K=[],w=[];for(let C=0;C<e;C++)N[C]=0,K[C]=0,w[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:K,attributeDivisors:w,object:b,attributes:{},index:null}}function p(b,N,K,w){let C=r.attributes,q=N.attributes,W=0,nt=K.getAttributes();for(let st in nt)if(nt[st].location>=0){let Lt=C[st],kt=q[st];if(kt===void 0&&(st==="instanceMatrix"&&b.instanceMatrix&&(kt=b.instanceMatrix),st==="instanceColor"&&b.instanceColor&&(kt=b.instanceColor)),Lt===void 0||Lt.attribute!==kt||kt&&Lt.data!==kt.data)return!0;W++}return r.attributesNum!==W||r.index!==w}function m(b,N,K,w){let C={},q=N.attributes,W=0,nt=K.getAttributes();for(let st in nt)if(nt[st].location>=0){let Lt=q[st];Lt===void 0&&(st==="instanceMatrix"&&b.instanceMatrix&&(Lt=b.instanceMatrix),st==="instanceColor"&&b.instanceColor&&(Lt=b.instanceColor));let kt={};kt.attribute=Lt,Lt&&Lt.data&&(kt.data=Lt.data),C[st]=kt,W++}r.attributes=C,r.attributesNum=W,r.index=w}function y(){let b=r.newAttributes;for(let N=0,K=b.length;N<K;N++)b[N]=0}function g(b){d(b,0)}function d(b,N){let K=r.newAttributes,w=r.enabledAttributes,C=r.attributeDivisors;K[b]=1,w[b]===0&&(n.enableVertexAttribArray(b),w[b]=1),C[b]!==N&&(n.vertexAttribDivisor(b,N),C[b]=N)}function x(){let b=r.newAttributes,N=r.enabledAttributes;for(let K=0,w=N.length;K<w;K++)N[K]!==b[K]&&(n.disableVertexAttribArray(K),N[K]=0)}function _(b,N,K,w,C,q,W){W===!0?n.vertexAttribIPointer(b,N,K,C,q):n.vertexAttribPointer(b,N,K,w,C,q)}function v(b,N,K,w){y();let C=w.attributes,q=K.getAttributes(),W=N.defaultAttributeValues;for(let nt in q){let st=q[nt];if(st.location>=0){let St=C[nt];if(St===void 0&&(nt==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),nt==="instanceColor"&&b.instanceColor&&(St=b.instanceColor)),St!==void 0){let Lt=St.normalized,kt=St.itemSize,ae=t.get(St);if(ae===void 0)continue;let Te=ae.buffer,xt=ae.type,_t=ae.bytesPerElement,Mt=xt===n.INT||xt===n.UNSIGNED_INT||St.gpuType===Ih;if(St.isInterleavedBufferAttribute){let Et=St.data,Yt=Et.stride,re=St.offset;if(Et.isInstancedInterleavedBuffer){for(let le=0;le<st.locationSize;le++)d(st.location+le,Et.meshPerAttribute);b.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let le=0;le<st.locationSize;le++)g(st.location+le);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let le=0;le<st.locationSize;le++)_(st.location+le,kt/st.locationSize,xt,Lt,Yt*_t,(re+kt/st.locationSize*le)*_t,Mt)}else{if(St.isInstancedBufferAttribute){for(let Et=0;Et<st.locationSize;Et++)d(st.location+Et,St.meshPerAttribute);b.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Et=0;Et<st.locationSize;Et++)g(st.location+Et);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let Et=0;Et<st.locationSize;Et++)_(st.location+Et,kt/st.locationSize,xt,Lt,kt*_t,kt/st.locationSize*Et*_t,Mt)}}else if(W!==void 0){let Lt=W[nt];if(Lt!==void 0)switch(Lt.length){case 2:n.vertexAttrib2fv(st.location,Lt);break;case 3:n.vertexAttrib3fv(st.location,Lt);break;case 4:n.vertexAttrib4fv(st.location,Lt);break;default:n.vertexAttrib1fv(st.location,Lt)}}}}x()}function k(){V();for(let b in i){let N=i[b];for(let K in N){let w=N[K];for(let C in w)f(w[C].object),delete w[C];delete N[K]}delete i[b]}}function P(b){if(i[b.id]===void 0)return;let N=i[b.id];for(let K in N){let w=N[K];for(let C in w)f(w[C].object),delete w[C];delete N[K]}delete i[b.id]}function F(b){for(let N in i){let K=i[N];if(K[b.id]===void 0)continue;let w=K[b.id];for(let C in w)f(w[C].object),delete w[C];delete K[b.id]}}function V(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:V,resetDefaultState:S,dispose:k,releaseStatesOfGeometry:P,releaseStatesOfProgram:F,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function G1(n,t,e){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function a(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),e.update(f,i,h))}function o(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let p=0;for(let m=0;m<h;m++)p+=f[m];e.update(p,i,1)}function l(c,f,h,u){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],f[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let m=0;for(let y=0;y<h;y++)m+=f[y]*u[y];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function W1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let F=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==vi&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){let V=F===No&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==ts&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==$i&&!V)}function l(F){if(F==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),k=m>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:k,maxSamples:P}}function X1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ji,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||i!==0||s;return s=u,i=h.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,p){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,d=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let x=r?0:i,_=x*4,v=d.clippingState||null;l.value=v,v=f(m,u,_,p);for(let k=0;k!==_;++k)v[k]=e[k];d.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,p,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let d=p+y*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let _=0,v=p;_!==y;++_,v+=4)a.copy(h[_]).applyMatrix4(x,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function q1(n){let t=new WeakMap;function e(a,o){return o===pc?a.mapping=Nr:o===mc&&(a.mapping=Fr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===pc||o===mc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Jc(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var As=class extends Ga{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rr=4,$f=[.125,.215,.35,.446,.526,.582],$s=20,Zl=new As,Kf=new Ae,Jl=null,$l=0,Kl=0,Ql=!1,js=(1+Math.sqrt(5))/2,Cr=1/js,Qf=[new $(-js,Cr,0),new $(js,Cr,0),new $(-Cr,0,js),new $(Cr,0,js),new $(0,js,-Cr),new $(0,js,Cr),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],Xa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Jl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jl,$l,Kl),this._renderer.xr.enabled=Ql,t.scissorTest=!1,Ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Nr||t.mapping===Fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:No,format:vi,colorSpace:jr,depthBuffer:!1},s=tu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Y1(r)),this._blurMaterial=j1(r,t,e)}return s}_compileMaterial(t){let e=new Be(this._lodPlanes[0],t);this._renderer.compile(e,Zl)}_sceneToCubeUV(t,e,i,s){let o=new Kn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(Kf),f.toneMapping=Ms,f.autoClear=!1;let p=new On({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),m=new Be(new ai,p),y=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,y=!0):(p.color.copy(Kf),y=!0);for(let d=0;d<6;d++){let x=d%3;x===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):x===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let _=this._cubeSize;Ta(s,x*_,d>2?_:0,_,_),f.setRenderTarget(s),y&&f.render(m,o),f.render(t,o)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=h,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Nr||t.mapping===Fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ta(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Zl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Qf[(s-r-1)%Qf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new Be(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*$s-1),y=r/m,g=isFinite(r)?1+Math.floor(f*y):$s;g>$s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$s}`);let d=[],x=0;for(let F=0;F<$s;++F){let V=F/y,S=Math.exp(-V*V/2);d.push(S),F===0?x+=S:F<g&&(x+=2*S)}for(let F=0;F<d.length;F++)d[F]=d[F]/x;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-i;let v=this._sizeLods[s],k=3*v*(s>_-Rr?s-_+Rr:0),P=4*(this._cubeSize-v);Ta(e,k,P,3*v,2*v),l.setRenderTarget(e),l.render(h,Zl)}};function Y1(n){let t=[],e=[],i=[],s=n,r=n-Rr+1+$f.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Rr?l=$f[a-n+Rr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,m=6,y=3,g=2,d=1,x=new Float32Array(y*m*p),_=new Float32Array(g*m*p),v=new Float32Array(d*m*p);for(let P=0;P<p;P++){let F=P%3*2/3-1,V=P>2?0:-1,S=[F,V,0,F+2/3,V,0,F+2/3,V+1,0,F,V,0,F+2/3,V+1,0,F,V+1,0];x.set(S,y*m*P),_.set(u,g*m*P);let b=[P,P,P,P,P,P];v.set(b,d*m*P)}let k=new ln;k.setAttribute("position",new Gn(x,y)),k.setAttribute("uv",new Gn(_,g)),k.setAttribute("faceIndex",new Gn(v,d)),t.push(k),s>Rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function tu(n,t,e){let i=new es(n,t,e);return i.texture.mapping=tl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ta(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function j1(n,t,e){let i=new Float32Array($s),s=new $(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function eu(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function nu(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Fh(){return`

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
	`}function Z1(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===pc||l===mc,f=l===Nr||l===Fr;if(c||f){let h=t.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Xa(n)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return c&&p&&p.height>0||f&&p&&s(p)?(e===null&&(e=new Xa(n)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function J1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&_o("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $1(n,t,e,i){let s={},r=new WeakMap;function a(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let y=u.morphAttributes[m];for(let g=0,d=y.length;g<d;g++)t.remove(y[g])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(h){let u=h.attributes;for(let m in u)t.update(u[m],n.ARRAY_BUFFER);let p=h.morphAttributes;for(let m in p){let y=p[m];for(let g=0,d=y.length;g<d;g++)t.update(y[g],n.ARRAY_BUFFER)}}function c(h){let u=[],p=h.index,m=h.attributes.position,y=0;if(p!==null){let x=p.array;y=p.version;for(let _=0,v=x.length;_<v;_+=3){let k=x[_+0],P=x[_+1],F=x[_+2];u.push(k,P,P,F,F,k)}}else if(m!==void 0){let x=m.array;y=m.version;for(let _=0,v=x.length/3-1;_<v;_+=3){let k=_+0,P=_+1,F=_+2;u.push(k,P,P,F,F,k)}}else return;let g=new(Gu(u)?Ha:Va)(u,1);g.version=y;let d=r.get(h);d&&t.remove(d),r.set(h,g)}function f(h){let u=r.get(h);if(u){let p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function K1(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*a),e.update(p,i,1)}function c(u,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,u*a,m),e.update(p,i,m))}function f(u,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];e.update(g,i,1)}function h(u,p,m,y){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)c(u[d]/a,p[d],y[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,y,0,m);let d=0;for(let x=0;x<m;x++)d+=p[x]*y[x];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Q1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function tg(n,t,e){let i=new WeakMap,s=new tn;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==h){let S=function(){F.dispose(),i.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;p===!0&&(_=1),m===!0&&(_=2),y===!0&&(_=3);let v=o.attributes.position.count*_,k=1;v>t.maxTextureSize&&(k=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let P=new Float32Array(v*k*4*h),F=new Ba(P,v,k,h);F.type=$i,F.needsUpdate=!0;let V=_*4;for(let b=0;b<h;b++){let N=g[b],K=d[b],w=x[b],C=v*k*4*b;for(let q=0;q<N.count;q++){let W=q*V;p===!0&&(s.fromBufferAttribute(N,q),P[C+W+0]=s.x,P[C+W+1]=s.y,P[C+W+2]=s.z,P[C+W+3]=0),m===!0&&(s.fromBufferAttribute(K,q),P[C+W+4]=s.x,P[C+W+5]=s.y,P[C+W+6]=s.z,P[C+W+7]=0),y===!0&&(s.fromBufferAttribute(w,q),P[C+W+8]=s.x,P[C+W+9]=s.y,P[C+W+10]=s.z,P[C+W+11]=w.itemSize===4?s.w:1)}}u={count:h,texture:F,size:new Jt(v,k)},i.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function eg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,h=t.get(l,f);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var qa=class extends ti{constructor(t,e,i,s,r,a,o,l,c,f=Pr){if(f!==Pr&&f!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Pr&&(i=tr),i===void 0&&f===zr&&(i=Or),super(null,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Mi,this.minFilter=l!==void 0?l:Mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yu=new ti,iu=new qa(1,1),ju=new Ba,Zu=new jc,Ju=new Wa,su=[],ru=[],ou=new Float32Array(16),au=new Float32Array(9),lu=new Float32Array(4);function Zr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=su[s];if(r===void 0&&(r=new Float32Array(s),su[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function gn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function nl(n,t){let e=ru[t];e===void 0&&(e=new Int32Array(t),ru[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2fv(this.addr,t),gn(e,t)}}function sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;n.uniform3fv(this.addr,t),gn(e,t)}}function rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4fv(this.addr,t),gn(e,t)}}function og(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;lu.set(i),n.uniformMatrix2fv(this.addr,!1,lu),gn(e,i)}}function ag(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;au.set(i),n.uniformMatrix3fv(this.addr,!1,au),gn(e,i)}}function lg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;ou.set(i),n.uniformMatrix4fv(this.addr,!1,ou),gn(e,i)}}function cg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2iv(this.addr,t),gn(e,t)}}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3iv(this.addr,t),gn(e,t)}}function ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4iv(this.addr,t),gn(e,t)}}function dg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2uiv(this.addr,t),gn(e,t)}}function mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3uiv(this.addr,t),gn(e,t)}}function gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4uiv(this.addr,t),gn(e,t)}}function xg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(iu.compareFunction=Hu,r=iu):r=Yu,e.setTexture2D(t||r,s)}function yg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zu,s)}function _g(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ju,s)}function vg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ju,s)}function Mg(n){switch(n){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return og;case 35675:return ag;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return fg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}function bg(n,t){n.uniform1fv(this.addr,t)}function Sg(n,t){let e=Zr(t,this.size,2);n.uniform2fv(this.addr,e)}function wg(n,t){let e=Zr(t,this.size,3);n.uniform3fv(this.addr,e)}function Tg(n,t){let e=Zr(t,this.size,4);n.uniform4fv(this.addr,e)}function Eg(n,t){let e=Zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ag(n,t){let e=Zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Cg(n,t){let e=Zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Rg(n,t){n.uniform1iv(this.addr,t)}function Ig(n,t){n.uniform2iv(this.addr,t)}function Pg(n,t){n.uniform3iv(this.addr,t)}function Lg(n,t){n.uniform4iv(this.addr,t)}function Dg(n,t){n.uniform1uiv(this.addr,t)}function Ug(n,t){n.uniform2uiv(this.addr,t)}function Ng(n,t){n.uniform3uiv(this.addr,t)}function Fg(n,t){n.uniform4uiv(this.addr,t)}function Og(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Yu,r[a])}function zg(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zu,r[a])}function kg(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ju,r[a])}function Bg(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ju,r[a])}function Vg(n){switch(n){case 5126:return bg;case 35664:return Sg;case 35665:return wg;case 35666:return Tg;case 35674:return Eg;case 35675:return Ag;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Ig;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ug;case 36295:return Ng;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Bg}}var $c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Mg(e.type)}},Kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vg(e.type)}},Qc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},tc=/(\w+)(\])?(\[|\.)?/g;function cu(n,t){n.seq.push(t),n.map[t.id]=t}function Hg(n,t,e){let i=n.name,s=i.length;for(tc.lastIndex=0;;){let r=tc.exec(i),a=tc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cu(e,c===void 0?new $c(o,n,t):new Kc(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Qc(o),cu(e,h)),e=h}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Hg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function hu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Gg=37297,Wg=0;function Xg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var fu=new ue;function qg(n){Pe._getMatrix(fu,Pe.workingColorSpace,n);let t=`mat3( ${fu.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(n)){case el:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function uu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Xg(n.getShaderSource(t),a)}else return s}function Yg(n,t){let e=qg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jg(n,t){let e;switch(t){case _p:e="Linear";break;case vp:e="Reinhard";break;case Mp:e="Cineon";break;case bp:e="ACESFilmic";break;case wp:e="AgX";break;case Tp:e="Neutral";break;case Sp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ea=new $;function Zg(){Pe.getLuminanceCoefficients(Ea);let n=Ea.x.toFixed(4),t=Ea.y.toFixed(4),e=Ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function $g(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function vo(n){return n!==""}function du(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(n){return n.replace(Qg,ex)}var tx=new Map;function ex(n,t){let e=me[t];if(e===void 0){let i=tx.get(t);if(i!==void 0)e=me[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return th(e)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(n){return n.replace(nx,ix)}function ix(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function sx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Cu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zi&&(t="SHADOWMAP_TYPE_VSM"),t}function rx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Nr:case Fr:t="ENVMAP_TYPE_CUBE";break;case tl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ox(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Fr&&(t="ENVMAP_MODE_REFRACTION"),t}function ax(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ru:t="ENVMAP_BLENDING_MULTIPLY";break;case xp:t="ENVMAP_BLENDING_MIX";break;case yp:t="ENVMAP_BLENDING_ADD";break}return t}function lx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function cx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sx(e),c=rx(e),f=ox(e),h=ax(e),u=lx(e),p=Jg(e),m=$g(r),y=s.createProgram(),g,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vo).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vo).join(`
`),d.length>0&&(d+=`
`)):(g=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),d=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ms?"#define TONE_MAPPING":"",e.toneMapping!==Ms?me.tonemapping_pars_fragment:"",e.toneMapping!==Ms?jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),Zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),a=th(a),a=du(a,e),a=pu(a,e),o=th(o),o=du(o,e),o=pu(o,e),a=mu(a),o=mu(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===If?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===If?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=x+g+a,v=x+d+o,k=hu(s,s.VERTEX_SHADER,_),P=hu(s,s.FRAGMENT_SHADER,v);s.attachShader(y,k),s.attachShader(y,P),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function F(N){if(n.debug.checkShaderErrors){let K=s.getProgramInfoLog(y).trim(),w=s.getShaderInfoLog(k).trim(),C=s.getShaderInfoLog(P).trim(),q=!0,W=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,k,P);else{let nt=uu(s,k,"vertex"),st=uu(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+K+`
`+nt+`
`+st)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(w===""||C==="")&&(W=!1);W&&(N.diagnostics={runnable:q,programLog:K,vertexShader:{log:w,prefix:g},fragmentShader:{log:C,prefix:d}})}s.deleteShader(k),s.deleteShader(P),V=new Dr(s,y),S=Kg(s,y)}let V;this.getUniforms=function(){return V===void 0&&F(this),V};let S;this.getAttributes=function(){return S===void 0&&F(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,Gg)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=k,this.fragmentShader=P,this}var hx=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nh(t),e.set(t,i)),i}},nh=class{constructor(t){this.id=hx++,this.code=t,this.usedTimes=0}};function fx(n,t,e,i,s,r,a){let o=new Eo,l=new eh,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,b,N,K,w){let C=K.fog,q=w.geometry,W=S.isMeshStandardMaterial?K.environment:null,nt=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),st=nt&&nt.mapping===tl?nt.image.height:null,St=m[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let Lt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,kt=Lt!==void 0?Lt.length:0,ae=0;q.morphAttributes.position!==void 0&&(ae=1),q.morphAttributes.normal!==void 0&&(ae=2),q.morphAttributes.color!==void 0&&(ae=3);let Te,xt,_t,Mt;if(St){let _e=Ii[St];Te=_e.vertexShader,xt=_e.fragmentShader}else Te=S.vertexShader,xt=S.fragmentShader,l.update(S),_t=l.getVertexShaderID(S),Mt=l.getFragmentShaderID(S);let Et=n.getRenderTarget(),Yt=n.state.buffers.depth.getReversed(),re=w.isInstancedMesh===!0,le=w.isBatchedMesh===!0,be=!!S.map,xe=!!S.matcap,Ee=!!nt,tt=!!S.aoMap,on=!!S.lightMap,pe=!!S.bumpMap,ye=!!S.normalMap,Qt=!!S.displacementMap,Ne=!!S.emissiveMap,Wt=!!S.metalnessMap,z=!!S.roughnessMap,E=S.anisotropy>0,at=S.clearcoat>0,yt=S.dispersion>0,bt=S.iridescence>0,pt=S.sheen>0,Ht=S.transmission>0,Dt=E&&!!S.anisotropyMap,Ot=at&&!!S.clearcoatMap,fe=at&&!!S.clearcoatNormalMap,Y=at&&!!S.clearcoatRoughnessMap,O=bt&&!!S.iridescenceMap,ht=bt&&!!S.iridescenceThicknessMap,gt=pt&&!!S.sheenColorMap,rt=pt&&!!S.sheenRoughnessMap,Ct=!!S.specularMap,wt=!!S.specularColorMap,Gt=!!S.specularIntensityMap,G=Ht&&!!S.transmissionMap,I=Ht&&!!S.thicknessMap,D=!!S.gradientMap,j=!!S.alphaMap,et=S.alphaTest>0,ct=!!S.alphaHash,lt=!!S.extensions,Xt=Ms;S.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Xt=n.toneMapping);let De={shaderID:St,shaderType:S.type,shaderName:S.name,vertexShader:Te,fragmentShader:xt,defines:S.defines,customVertexShaderID:_t,customFragmentShaderID:Mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:le,batchingColor:le&&w._colorsTexture!==null,instancing:re,instancingColor:re&&w.instanceColor!==null,instancingMorph:re&&w.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Et===null?n.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:jr,alphaToCoverage:!!S.alphaToCoverage,map:be,matcap:xe,envMap:Ee,envMapMode:Ee&&nt.mapping,envMapCubeUVHeight:st,aoMap:tt,lightMap:on,bumpMap:pe,normalMap:ye,displacementMap:u&&Qt,emissiveMap:Ne,normalMapObjectSpace:ye&&S.normalMapType===Rp,normalMapTangentSpace:ye&&S.normalMapType===Vu,metalnessMap:Wt,roughnessMap:z,anisotropy:E,anisotropyMap:Dt,clearcoat:at,clearcoatMap:Ot,clearcoatNormalMap:fe,clearcoatRoughnessMap:Y,dispersion:yt,iridescence:bt,iridescenceMap:O,iridescenceThicknessMap:ht,sheen:pt,sheenColorMap:gt,sheenRoughnessMap:rt,specularMap:Ct,specularColorMap:wt,specularIntensityMap:Gt,transmission:Ht,transmissionMap:G,thicknessMap:I,gradientMap:D,opaque:S.transparent===!1&&S.blending===Ir&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:et,alphaHash:ct,combine:S.combine,mapUv:be&&y(S.map.channel),aoMapUv:tt&&y(S.aoMap.channel),lightMapUv:on&&y(S.lightMap.channel),bumpMapUv:pe&&y(S.bumpMap.channel),normalMapUv:ye&&y(S.normalMap.channel),displacementMapUv:Qt&&y(S.displacementMap.channel),emissiveMapUv:Ne&&y(S.emissiveMap.channel),metalnessMapUv:Wt&&y(S.metalnessMap.channel),roughnessMapUv:z&&y(S.roughnessMap.channel),anisotropyMapUv:Dt&&y(S.anisotropyMap.channel),clearcoatMapUv:Ot&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:fe&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:O&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:rt&&y(S.sheenRoughnessMap.channel),specularMapUv:Ct&&y(S.specularMap.channel),specularColorMapUv:wt&&y(S.specularColorMap.channel),specularIntensityMapUv:Gt&&y(S.specularIntensityMap.channel),transmissionMapUv:G&&y(S.transmissionMap.channel),thicknessMapUv:I&&y(S.thicknessMap.channel),alphaMapUv:j&&y(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ye||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!q.attributes.uv&&(be||j),fog:!!C,useFog:S.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Yt,skinning:w.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:ae,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:be&&S.map.isVideoTexture===!0&&Pe.getTransfer(S.map.colorSpace)===Ge,decodeVideoTextureEmissive:Ne&&S.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(S.emissiveMap.colorSpace)===Ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Qn,flipSided:S.side===Hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:lt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&S.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function d(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let N in S.defines)b.push(N),b.push(S.defines[N]);return S.isRawShaderMaterial===!1&&(x(b,S),_(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function x(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function _(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let b=m[S.type],N;if(b){let K=Ii[b];N=em.clone(K.uniforms)}else N=S.uniforms;return N}function k(S,b){let N;for(let K=0,w=f.length;K<w;K++){let C=f[K];if(C.cacheKey===b){N=C,++N.usedTimes;break}}return N===void 0&&(N=new cx(n,b,S,r),f.push(N)),N}function P(S){if(--S.usedTimes===0){let b=f.indexOf(S);f[b]=f[f.length-1],f.pop(),S.destroy()}}function F(S){l.remove(S)}function V(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:v,acquireProgram:k,releaseProgram:P,releaseShaderCache:F,programs:f,dispose:V}}function ux(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function dx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function xu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h,u,p,m,y,g){let d=n[t];return d===void 0?(d={id:h.id,object:h,geometry:u,material:p,groupOrder:m,renderOrder:h.renderOrder,z:y,group:g},n[t]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=p,d.groupOrder=m,d.renderOrder=h.renderOrder,d.z=y,d.group=g),t++,d}function o(h,u,p,m,y,g){let d=a(h,u,p,m,y,g);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(h,u,p,m,y,g){let d=a(h,u,p,m,y,g);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(h,u){e.length>1&&e.sort(h||dx),i.length>1&&i.sort(u||xu),s.length>1&&s.sort(u||xu)}function f(){for(let h=t,u=n.length;h<u;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function px(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new yu,n.set(i,[a])):s>=r.length?(a=new yu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function mx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new $,color:new Ae};break;case"SpotLight":e={position:new $,direction:new $,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":e={color:new Ae,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function gx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var xx=0;function yx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _x(n){let t=new mx,e=gx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new $);let s=new $,r=new We,a=new We;function o(c){let f=0,h=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,m=0,y=0,g=0,d=0,x=0,_=0,v=0,k=0,P=0,F=0;c.sort(yx);for(let S=0,b=c.length;S<b;S++){let N=c[S],K=N.color,w=N.intensity,C=N.distance,q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=K.r*w,h+=K.g*w,u+=K.b*w;else if(N.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(N.sh.coefficients[W],w);F++}else if(N.isDirectionalLight){let W=t.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let nt=N.shadow,st=e.get(N);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,i.directionalShadow[p]=st,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=N.shadow.matrix,x++}i.directional[p]=W,p++}else if(N.isSpotLight){let W=t.get(N);W.position.setFromMatrixPosition(N.matrixWorld),W.color.copy(K).multiplyScalar(w),W.distance=C,W.coneCos=Math.cos(N.angle),W.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),W.decay=N.decay,i.spot[y]=W;let nt=N.shadow;if(N.map&&(i.spotLightMap[k]=N.map,k++,nt.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[y]=nt.matrix,N.castShadow){let st=e.get(N);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,i.spotShadow[y]=st,i.spotShadowMap[y]=q,v++}y++}else if(N.isRectAreaLight){let W=t.get(N);W.color.copy(K).multiplyScalar(w),W.halfWidth.set(N.width*.5,0,0),W.halfHeight.set(0,N.height*.5,0),i.rectArea[g]=W,g++}else if(N.isPointLight){let W=t.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),W.distance=N.distance,W.decay=N.decay,N.castShadow){let nt=N.shadow,st=e.get(N);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,st.shadowCameraNear=nt.camera.near,st.shadowCameraFar=nt.camera.far,i.pointShadow[m]=st,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=N.shadow.matrix,_++}i.point[m]=W,m++}else if(N.isHemisphereLight){let W=t.get(N);W.skyColor.copy(N.color).multiplyScalar(w),W.groundColor.copy(N.groundColor).multiplyScalar(w),i.hemi[d]=W,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let V=i.hash;(V.directionalLength!==p||V.pointLength!==m||V.spotLength!==y||V.rectAreaLength!==g||V.hemiLength!==d||V.numDirectionalShadows!==x||V.numPointShadows!==_||V.numSpotShadows!==v||V.numSpotMaps!==k||V.numLightProbes!==F)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+k-P,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=F,V.directionalLength=p,V.pointLength=m,V.spotLength=y,V.rectAreaLength=g,V.hemiLength=d,V.numDirectionalShadows=x,V.numPointShadows=_,V.numSpotShadows=v,V.numSpotMaps=k,V.numLightProbes=F,i.version=xx++)}function l(c,f){let h=0,u=0,p=0,m=0,y=0,g=f.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){let _=c[d];if(_.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(_.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:i}}function _u(n){let t=new _x(n),e=[],i=[];function s(f){c.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function a(f){i.push(f)}function o(){t.setup(e)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function vx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new _u(n),t.set(s,[o])):r>=a.length?(o=new _u(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ih=class extends Ts{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sh=class extends Ts{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Mx=`void main() {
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
}`;function Sx(n,t,e){let i=new Ao,s=new Jt,r=new Jt,a=new tn,o=new ih({depthPacking:Cp}),l=new sh,c={},f=e.maxTextureSize,h={[bs]:Hn,[Hn]:bs,[Qn]:Qn},u=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Mx,fragmentShader:bx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new ln;m.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Be(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cu;let d=this.type;this.render=function(P,F,V){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),K=n.state;K.setBlending(vs),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let w=d!==Zi&&this.type===Zi,C=d===Zi&&this.type!==Zi;for(let q=0,W=P.length;q<W;q++){let nt=P[q],st=nt.shadow;if(st===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;s.copy(st.mapSize);let St=st.getFrameExtents();if(s.multiply(St),r.copy(st.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/St.x),s.x=r.x*St.x,st.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/St.y),s.y=r.y*St.y,st.mapSize.y=r.y)),st.map===null||w===!0||C===!0){let kt=this.type!==Zi?{minFilter:Mi,magFilter:Mi}:{};st.map!==null&&st.map.dispose(),st.map=new es(s.x,s.y,kt),st.map.texture.name=nt.name+".shadowMap",st.camera.updateProjectionMatrix()}n.setRenderTarget(st.map),n.clear();let Lt=st.getViewportCount();for(let kt=0;kt<Lt;kt++){let ae=st.getViewport(kt);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),K.viewport(a),st.updateMatrices(nt,kt),i=st.getFrustum(),v(F,V,st.camera,nt,this.type)}st.isPointLightShadow!==!0&&this.type===Zi&&x(st,V),st.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(S,b,N)};function x(P,F){let V=t.update(y);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new es(s.x,s.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(F,null,V,u,y,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(F,null,V,p,y,null)}function _(P,F,V,S){let b=null,N=V.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(N!==void 0)b=N;else if(b=V.isPointLight===!0?l:o,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let K=b.uuid,w=F.uuid,C=c[K];C===void 0&&(C={},c[K]=C);let q=C[w];q===void 0&&(q=b.clone(),C[w]=q,F.addEventListener("dispose",k)),b=q}if(b.visible=F.visible,b.wireframe=F.wireframe,S===Zi?b.side=F.shadowSide!==null?F.shadowSide:F.side:b.side=F.shadowSide!==null?F.shadowSide:h[F.side],b.alphaMap=F.alphaMap,b.alphaTest=F.alphaTest,b.map=F.map,b.clipShadows=F.clipShadows,b.clippingPlanes=F.clippingPlanes,b.clipIntersection=F.clipIntersection,b.displacementMap=F.displacementMap,b.displacementScale=F.displacementScale,b.displacementBias=F.displacementBias,b.wireframeLinewidth=F.wireframeLinewidth,b.linewidth=F.linewidth,V.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let K=n.properties.get(b);K.light=V}return b}function v(P,F,V,S,b){if(P.visible===!1)return;if(P.layers.test(F.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===Zi)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,P.matrixWorld);let w=t.update(P),C=P.material;if(Array.isArray(C)){let q=w.groups;for(let W=0,nt=q.length;W<nt;W++){let st=q[W],St=C[st.materialIndex];if(St&&St.visible){let Lt=_(P,St,S,b);P.onBeforeShadow(n,P,F,V,w,Lt,st),n.renderBufferDirect(V,null,w,Lt,P,st),P.onAfterShadow(n,P,F,V,w,Lt,st)}}}else if(C.visible){let q=_(P,C,S,b);P.onBeforeShadow(n,P,F,V,w,q,null),n.renderBufferDirect(V,null,w,q,P,null),P.onAfterShadow(n,P,F,V,w,q,null)}}let K=P.children;for(let w=0,C=K.length;w<C;w++)v(K[w],F,V,S,b)}function k(P){P.target.removeEventListener("dispose",k);for(let V in c){let S=c[V],b=P.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var wx={[ac]:lc,[cc]:uc,[hc]:dc,[Ur]:fc,[lc]:ac,[uc]:cc,[dc]:hc,[fc]:Ur};function Tx(n,t){function e(){let G=!1,I=new tn,D=null,j=new tn(0,0,0,0);return{setMask:function(et){D!==et&&!G&&(n.colorMask(et,et,et,et),D=et)},setLocked:function(et){G=et},setClear:function(et,ct,lt,Xt,De){De===!0&&(et*=Xt,ct*=Xt,lt*=Xt),I.set(et,ct,lt,Xt),j.equals(I)===!1&&(n.clearColor(et,ct,lt,Xt),j.copy(I))},reset:function(){G=!1,D=null,j.set(-1,0,0,0)}}}function i(){let G=!1,I=!1,D=null,j=null,et=null;return{setReversed:function(ct){if(I!==ct){let lt=t.get("EXT_clip_control");I?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT);let Xt=et;et=null,this.setClear(Xt)}I=ct},getReversed:function(){return I},setTest:function(ct){ct?Et(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(ct){D!==ct&&!G&&(n.depthMask(ct),D=ct)},setFunc:function(ct){if(I&&(ct=wx[ct]),j!==ct){switch(ct){case ac:n.depthFunc(n.NEVER);break;case lc:n.depthFunc(n.ALWAYS);break;case cc:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case hc:n.depthFunc(n.EQUAL);break;case fc:n.depthFunc(n.GEQUAL);break;case uc:n.depthFunc(n.GREATER);break;case dc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=ct}},setLocked:function(ct){G=ct},setClear:function(ct){et!==ct&&(I&&(ct=1-ct),n.clearDepth(ct),et=ct)},reset:function(){G=!1,D=null,j=null,et=null,I=!1}}}function s(){let G=!1,I=null,D=null,j=null,et=null,ct=null,lt=null,Xt=null,De=null;return{setTest:function(_e){G||(_e?Et(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(_e){I!==_e&&!G&&(n.stencilMask(_e),I=_e)},setFunc:function(_e,Se,sn){(D!==_e||j!==Se||et!==sn)&&(n.stencilFunc(_e,Se,sn),D=_e,j=Se,et=sn)},setOp:function(_e,Se,sn){(ct!==_e||lt!==Se||Xt!==sn)&&(n.stencilOp(_e,Se,sn),ct=_e,lt=Se,Xt=sn)},setLocked:function(_e){G=_e},setClear:function(_e){De!==_e&&(n.clearStencil(_e),De=_e)},reset:function(){G=!1,I=null,D=null,j=null,et=null,ct=null,lt=null,Xt=null,De=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},h={},u=new WeakMap,p=[],m=null,y=!1,g=null,d=null,x=null,_=null,v=null,k=null,P=null,F=new Ae(0,0,0),V=0,S=!1,b=null,N=null,K=null,w=null,C=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,nt=0,st=n.getParameter(n.VERSION);st.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(st)[1]),W=nt>=1):st.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),W=nt>=2);let St=null,Lt={},kt=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),Te=new tn().fromArray(kt),xt=new tn().fromArray(ae);function _t(G,I,D,j){let et=new Uint8Array(4),ct=n.createTexture();n.bindTexture(G,ct),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<D;lt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(I,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,et):n.texImage2D(I+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,et);return ct}let Mt={};Mt[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),Mt[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Mt[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(n.DEPTH_TEST),a.setFunc(Ur),pe(!1),ye(Mf),Et(n.CULL_FACE),tt(vs);function Et(G){f[G]!==!0&&(n.enable(G),f[G]=!0)}function Yt(G){f[G]!==!1&&(n.disable(G),f[G]=!1)}function re(G,I){return h[G]!==I?(n.bindFramebuffer(G,I),h[G]=I,G===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=I),G===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=I),!0):!1}function le(G,I){let D=p,j=!1;if(G){D=u.get(I),D===void 0&&(D=[],u.set(I,D));let et=G.textures;if(D.length!==et.length||D[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,lt=et.length;ct<lt;ct++)D[ct]=n.COLOR_ATTACHMENT0+ct;D.length=et.length,j=!0}}else D[0]!==n.BACK&&(D[0]=n.BACK,j=!0);j&&n.drawBuffers(D)}function be(G){return m!==G?(n.useProgram(G),m=G,!0):!1}let xe={[Zs]:n.FUNC_ADD,[tp]:n.FUNC_SUBTRACT,[ep]:n.FUNC_REVERSE_SUBTRACT};xe[np]=n.MIN,xe[ip]=n.MAX;let Ee={[sp]:n.ZERO,[rp]:n.ONE,[op]:n.SRC_COLOR,[rc]:n.SRC_ALPHA,[up]:n.SRC_ALPHA_SATURATE,[hp]:n.DST_COLOR,[lp]:n.DST_ALPHA,[ap]:n.ONE_MINUS_SRC_COLOR,[oc]:n.ONE_MINUS_SRC_ALPHA,[fp]:n.ONE_MINUS_DST_COLOR,[cp]:n.ONE_MINUS_DST_ALPHA,[dp]:n.CONSTANT_COLOR,[pp]:n.ONE_MINUS_CONSTANT_COLOR,[mp]:n.CONSTANT_ALPHA,[gp]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(G,I,D,j,et,ct,lt,Xt,De,_e){if(G===vs){y===!0&&(Yt(n.BLEND),y=!1);return}if(y===!1&&(Et(n.BLEND),y=!0),G!==Qd){if(G!==g||_e!==S){if((d!==Zs||v!==Zs)&&(n.blendEquation(n.FUNC_ADD),d=Zs,v=Zs),_e)switch(G){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bf:n.blendFunc(n.ONE,n.ONE);break;case Sf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bf:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Sf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}x=null,_=null,k=null,P=null,F.set(0,0,0),V=0,g=G,S=_e}return}et=et||I,ct=ct||D,lt=lt||j,(I!==d||et!==v)&&(n.blendEquationSeparate(xe[I],xe[et]),d=I,v=et),(D!==x||j!==_||ct!==k||lt!==P)&&(n.blendFuncSeparate(Ee[D],Ee[j],Ee[ct],Ee[lt]),x=D,_=j,k=ct,P=lt),(Xt.equals(F)===!1||De!==V)&&(n.blendColor(Xt.r,Xt.g,Xt.b,De),F.copy(Xt),V=De),g=G,S=!1}function on(G,I){G.side===Qn?Yt(n.CULL_FACE):Et(n.CULL_FACE);let D=G.side===Hn;I&&(D=!D),pe(D),G.blending===Ir&&G.transparent===!1?tt(vs):tt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let j=G.stencilWrite;o.setTest(j),j&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ne(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Et(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(G){b!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),b=G)}function ye(G){G!==Jd?(Et(n.CULL_FACE),G!==N&&(G===Mf?n.cullFace(n.BACK):G===$d?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),N=G}function Qt(G){G!==K&&(W&&n.lineWidth(G),K=G)}function Ne(G,I,D){G?(Et(n.POLYGON_OFFSET_FILL),(w!==I||C!==D)&&(n.polygonOffset(I,D),w=I,C=D)):Yt(n.POLYGON_OFFSET_FILL)}function Wt(G){G?Et(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function z(G){G===void 0&&(G=n.TEXTURE0+q-1),St!==G&&(n.activeTexture(G),St=G)}function E(G,I,D){D===void 0&&(St===null?D=n.TEXTURE0+q-1:D=St);let j=Lt[D];j===void 0&&(j={type:void 0,texture:void 0},Lt[D]=j),(j.type!==G||j.texture!==I)&&(St!==D&&(n.activeTexture(D),St=D),n.bindTexture(G,I||Mt[G]),j.type=G,j.texture=I)}function at(){let G=Lt[St];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function yt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function bt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ht(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Y(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function O(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(G){Te.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Te.copy(G))}function rt(G){xt.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),xt.copy(G))}function Ct(G,I){let D=c.get(I);D===void 0&&(D=new WeakMap,c.set(I,D));let j=D.get(G);j===void 0&&(j=n.getUniformBlockIndex(I,G.name),D.set(G,j))}function wt(G,I){let j=c.get(I).get(G);l.get(I)!==j&&(n.uniformBlockBinding(I,j,G.__bindingPointIndex),l.set(I,j))}function Gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},St=null,Lt={},h={},u=new WeakMap,p=[],m=null,y=!1,g=null,d=null,x=null,_=null,v=null,k=null,P=null,F=new Ae(0,0,0),V=0,S=!1,b=null,N=null,K=null,w=null,C=null,Te.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:Yt,bindFramebuffer:re,drawBuffers:le,useProgram:be,setBlending:tt,setMaterial:on,setFlipSided:pe,setCullFace:ye,setLineWidth:Qt,setPolygonOffset:Ne,setScissorTest:Wt,activeTexture:z,bindTexture:E,unbindTexture:at,compressedTexImage2D:yt,compressedTexImage3D:bt,texImage2D:O,texImage3D:ht,updateUBOMapping:Ct,uniformBlockBinding:wt,texStorage2D:fe,texStorage3D:Y,texSubImage2D:pt,texSubImage3D:Ht,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Ot,scissor:gt,viewport:rt,reset:Gt}}function vu(n,t,e,i){let s=Ex(i);switch(e){case Uu:return n*t;case Fu:return n*t;case Ou:return n*t*2;case zu:return n*t/s.components*s.byteLength;case Dh:return n*t/s.components*s.byteLength;case ku:return n*t*2/s.components*s.byteLength;case Uh:return n*t*2/s.components*s.byteLength;case Nu:return n*t*3/s.components*s.byteLength;case vi:return n*t*4/s.components*s.byteLength;case Nh:return n*t*4/s.components*s.byteLength;case Pa:case La:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Da:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _c:case Mc:return Math.max(n,16)*Math.max(t,8)/4;case yc:case vc:return Math.max(n,8)*Math.max(t,8)/2;case bc:case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Na:case kc:case Bc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bu:case Vc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Hc:case Gc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ex(n){switch(n){case ts:case Pu:return{byteLength:1,components:1};case wo:case Lu:case No:return{byteLength:2,components:1};case Ph:case Lh:return{byteLength:2,components:4};case tr:case Ih:case $i:return{byteLength:4,components:1};case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ax(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,f=new WeakMap,h,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,E){return p?new OffscreenCanvas(z,E):za("canvas")}function y(z,E,at){let yt=1,bt=Wt(z);if((bt.width>at||bt.height>at)&&(yt=at/Math.max(bt.width,bt.height)),yt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let pt=Math.floor(yt*bt.width),Ht=Math.floor(yt*bt.height);h===void 0&&(h=m(pt,Ht));let Dt=E?m(pt,Ht):h;return Dt.width=pt,Dt.height=Ht,Dt.getContext("2d").drawImage(z,0,0,pt,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+pt+"x"+Ht+")."),Dt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),z;return z}function g(z){return z.generateMipmaps}function d(z){n.generateMipmap(z)}function x(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(z,E,at,yt,bt=!1){if(z!==null){if(n[z]!==void 0)return n[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let pt=E;if(E===n.RED&&(at===n.FLOAT&&(pt=n.R32F),at===n.HALF_FLOAT&&(pt=n.R16F),at===n.UNSIGNED_BYTE&&(pt=n.R8)),E===n.RED_INTEGER&&(at===n.UNSIGNED_BYTE&&(pt=n.R8UI),at===n.UNSIGNED_SHORT&&(pt=n.R16UI),at===n.UNSIGNED_INT&&(pt=n.R32UI),at===n.BYTE&&(pt=n.R8I),at===n.SHORT&&(pt=n.R16I),at===n.INT&&(pt=n.R32I)),E===n.RG&&(at===n.FLOAT&&(pt=n.RG32F),at===n.HALF_FLOAT&&(pt=n.RG16F),at===n.UNSIGNED_BYTE&&(pt=n.RG8)),E===n.RG_INTEGER&&(at===n.UNSIGNED_BYTE&&(pt=n.RG8UI),at===n.UNSIGNED_SHORT&&(pt=n.RG16UI),at===n.UNSIGNED_INT&&(pt=n.RG32UI),at===n.BYTE&&(pt=n.RG8I),at===n.SHORT&&(pt=n.RG16I),at===n.INT&&(pt=n.RG32I)),E===n.RGB_INTEGER&&(at===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),at===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),at===n.UNSIGNED_INT&&(pt=n.RGB32UI),at===n.BYTE&&(pt=n.RGB8I),at===n.SHORT&&(pt=n.RGB16I),at===n.INT&&(pt=n.RGB32I)),E===n.RGBA_INTEGER&&(at===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),at===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),at===n.UNSIGNED_INT&&(pt=n.RGBA32UI),at===n.BYTE&&(pt=n.RGBA8I),at===n.SHORT&&(pt=n.RGBA16I),at===n.INT&&(pt=n.RGBA32I)),E===n.RGB&&at===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),E===n.RGBA){let Ht=bt?el:Pe.getTransfer(yt);at===n.FLOAT&&(pt=n.RGBA32F),at===n.HALF_FLOAT&&(pt=n.RGBA16F),at===n.UNSIGNED_BYTE&&(pt=Ht===Ge?n.SRGB8_ALPHA8:n.RGBA8),at===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),at===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function v(z,E){let at;return z?E===null||E===tr||E===Or?at=n.DEPTH24_STENCIL8:E===$i?at=n.DEPTH32F_STENCIL8:E===wo&&(at=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===tr||E===Or?at=n.DEPTH_COMPONENT24:E===$i?at=n.DEPTH_COMPONENT32F:E===wo&&(at=n.DEPTH_COMPONENT16),at}function k(z,E){return g(z)===!0||z.isFramebufferTexture&&z.minFilter!==Mi&&z.minFilter!==Pi?Math.log2(Math.max(E.width,E.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?E.mipmaps.length:1}function P(z){let E=z.target;E.removeEventListener("dispose",P),V(E),E.isVideoTexture&&f.delete(E)}function F(z){let E=z.target;E.removeEventListener("dispose",F),b(E)}function V(z){let E=i.get(z);if(E.__webglInit===void 0)return;let at=z.source,yt=u.get(at);if(yt){let bt=yt[E.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&S(z),Object.keys(yt).length===0&&u.delete(at)}i.remove(z)}function S(z){let E=i.get(z);n.deleteTexture(E.__webglTexture);let at=z.source,yt=u.get(at);delete yt[E.__cacheKey],a.memory.textures--}function b(z){let E=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(E.__webglFramebuffer[yt]))for(let bt=0;bt<E.__webglFramebuffer[yt].length;bt++)n.deleteFramebuffer(E.__webglFramebuffer[yt][bt]);else n.deleteFramebuffer(E.__webglFramebuffer[yt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[yt])}else{if(Array.isArray(E.__webglFramebuffer))for(let yt=0;yt<E.__webglFramebuffer.length;yt++)n.deleteFramebuffer(E.__webglFramebuffer[yt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let yt=0;yt<E.__webglColorRenderbuffer.length;yt++)E.__webglColorRenderbuffer[yt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[yt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let at=z.textures;for(let yt=0,bt=at.length;yt<bt;yt++){let pt=i.get(at[yt]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),a.memory.textures--),i.remove(at[yt])}i.remove(z)}let N=0;function K(){N=0}function w(){let z=N;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),N+=1,z}function C(z){let E=[];return E.push(z.wrapS),E.push(z.wrapT),E.push(z.wrapR||0),E.push(z.magFilter),E.push(z.minFilter),E.push(z.anisotropy),E.push(z.internalFormat),E.push(z.format),E.push(z.type),E.push(z.generateMipmaps),E.push(z.premultiplyAlpha),E.push(z.flipY),E.push(z.unpackAlignment),E.push(z.colorSpace),E.join()}function q(z,E){let at=i.get(z);if(z.isVideoTexture&&Qt(z),z.isRenderTargetTexture===!1&&z.version>0&&at.__version!==z.version){let yt=z.image;if(yt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(at,z,E);return}}e.bindTexture(n.TEXTURE_2D,at.__webglTexture,n.TEXTURE0+E)}function W(z,E){let at=i.get(z);if(z.version>0&&at.__version!==z.version){xt(at,z,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,at.__webglTexture,n.TEXTURE0+E)}function nt(z,E){let at=i.get(z);if(z.version>0&&at.__version!==z.version){xt(at,z,E);return}e.bindTexture(n.TEXTURE_3D,at.__webglTexture,n.TEXTURE0+E)}function st(z,E){let at=i.get(z);if(z.version>0&&at.__version!==z.version){_t(at,z,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture,n.TEXTURE0+E)}let St={[gc]:n.REPEAT,[Ks]:n.CLAMP_TO_EDGE,[xc]:n.MIRRORED_REPEAT},Lt={[Mi]:n.NEAREST,[Ep]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[Pi]:n.LINEAR,[Tl]:n.LINEAR_MIPMAP_NEAREST,[Qs]:n.LINEAR_MIPMAP_LINEAR},kt={[Ip]:n.NEVER,[Fp]:n.ALWAYS,[Pp]:n.LESS,[Hu]:n.LEQUAL,[Lp]:n.EQUAL,[Np]:n.GEQUAL,[Dp]:n.GREATER,[Up]:n.NOTEQUAL};function ae(z,E){if(E.type===$i&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Pi||E.magFilter===Tl||E.magFilter===oa||E.magFilter===Qs||E.minFilter===Pi||E.minFilter===Tl||E.minFilter===oa||E.minFilter===Qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,St[E.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,St[E.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,St[E.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,Lt[E.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,Lt[E.minFilter]),E.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,kt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Mi||E.minFilter!==oa&&E.minFilter!==Qs||E.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");n.texParameterf(z,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Te(z,E){let at=!1;z.__webglInit===void 0&&(z.__webglInit=!0,E.addEventListener("dispose",P));let yt=E.source,bt=u.get(yt);bt===void 0&&(bt={},u.set(yt,bt));let pt=C(E);if(pt!==z.__cacheKey){bt[pt]===void 0&&(bt[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,at=!0),bt[pt].usedTimes++;let Ht=bt[z.__cacheKey];Ht!==void 0&&(bt[z.__cacheKey].usedTimes--,Ht.usedTimes===0&&S(E)),z.__cacheKey=pt,z.__webglTexture=bt[pt].texture}return at}function xt(z,E,at){let yt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(yt=n.TEXTURE_3D);let bt=Te(z,E),pt=E.source;e.bindTexture(yt,z.__webglTexture,n.TEXTURE0+at);let Ht=i.get(pt);if(pt.version!==Ht.__version||bt===!0){e.activeTexture(n.TEXTURE0+at);let Dt=Pe.getPrimaries(Pe.workingColorSpace),Ot=E.colorSpace===ys?null:Pe.getPrimaries(E.colorSpace),fe=E.colorSpace===ys||Dt===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Y=y(E.image,!1,s.maxTextureSize);Y=Ne(E,Y);let O=r.convert(E.format,E.colorSpace),ht=r.convert(E.type),gt=_(E.internalFormat,O,ht,E.colorSpace,E.isVideoTexture);ae(yt,E);let rt,Ct=E.mipmaps,wt=E.isVideoTexture!==!0,Gt=Ht.__version===void 0||bt===!0,G=pt.dataReady,I=k(E,Y);if(E.isDepthTexture)gt=v(E.format===zr,E.type),Gt&&(wt?e.texStorage2D(n.TEXTURE_2D,1,gt,Y.width,Y.height):e.texImage2D(n.TEXTURE_2D,0,gt,Y.width,Y.height,0,O,ht,null));else if(E.isDataTexture)if(Ct.length>0){wt&&Gt&&e.texStorage2D(n.TEXTURE_2D,I,gt,Ct[0].width,Ct[0].height);for(let D=0,j=Ct.length;D<j;D++)rt=Ct[D],wt?G&&e.texSubImage2D(n.TEXTURE_2D,D,0,0,rt.width,rt.height,O,ht,rt.data):e.texImage2D(n.TEXTURE_2D,D,gt,rt.width,rt.height,0,O,ht,rt.data);E.generateMipmaps=!1}else wt?(Gt&&e.texStorage2D(n.TEXTURE_2D,I,gt,Y.width,Y.height),G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Y.width,Y.height,O,ht,Y.data)):e.texImage2D(n.TEXTURE_2D,0,gt,Y.width,Y.height,0,O,ht,Y.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){wt&&Gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,I,gt,Ct[0].width,Ct[0].height,Y.depth);for(let D=0,j=Ct.length;D<j;D++)if(rt=Ct[D],E.format!==vi)if(O!==null)if(wt){if(G)if(E.layerUpdates.size>0){let et=vu(rt.width,rt.height,E.format,E.type);for(let ct of E.layerUpdates){let lt=rt.data.subarray(ct*et/rt.data.BYTES_PER_ELEMENT,(ct+1)*et/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,D,0,0,ct,rt.width,rt.height,1,O,lt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,D,0,0,0,rt.width,rt.height,Y.depth,O,rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,D,gt,rt.width,rt.height,Y.depth,0,rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,D,0,0,0,rt.width,rt.height,Y.depth,O,ht,rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,D,gt,rt.width,rt.height,Y.depth,0,O,ht,rt.data)}else{wt&&Gt&&e.texStorage2D(n.TEXTURE_2D,I,gt,Ct[0].width,Ct[0].height);for(let D=0,j=Ct.length;D<j;D++)rt=Ct[D],E.format!==vi?O!==null?wt?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,D,0,0,rt.width,rt.height,O,rt.data):e.compressedTexImage2D(n.TEXTURE_2D,D,gt,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?G&&e.texSubImage2D(n.TEXTURE_2D,D,0,0,rt.width,rt.height,O,ht,rt.data):e.texImage2D(n.TEXTURE_2D,D,gt,rt.width,rt.height,0,O,ht,rt.data)}else if(E.isDataArrayTexture)if(wt){if(Gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,I,gt,Y.width,Y.height,Y.depth),G)if(E.layerUpdates.size>0){let D=vu(Y.width,Y.height,E.format,E.type);for(let j of E.layerUpdates){let et=Y.data.subarray(j*D/Y.data.BYTES_PER_ELEMENT,(j+1)*D/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,Y.width,Y.height,1,O,ht,et)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,O,ht,Y.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,gt,Y.width,Y.height,Y.depth,0,O,ht,Y.data);else if(E.isData3DTexture)wt?(Gt&&e.texStorage3D(n.TEXTURE_3D,I,gt,Y.width,Y.height,Y.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,O,ht,Y.data)):e.texImage3D(n.TEXTURE_3D,0,gt,Y.width,Y.height,Y.depth,0,O,ht,Y.data);else if(E.isFramebufferTexture){if(Gt)if(wt)e.texStorage2D(n.TEXTURE_2D,I,gt,Y.width,Y.height);else{let D=Y.width,j=Y.height;for(let et=0;et<I;et++)e.texImage2D(n.TEXTURE_2D,et,gt,D,j,0,O,ht,null),D>>=1,j>>=1}}else if(Ct.length>0){if(wt&&Gt){let D=Wt(Ct[0]);e.texStorage2D(n.TEXTURE_2D,I,gt,D.width,D.height)}for(let D=0,j=Ct.length;D<j;D++)rt=Ct[D],wt?G&&e.texSubImage2D(n.TEXTURE_2D,D,0,0,O,ht,rt):e.texImage2D(n.TEXTURE_2D,D,gt,O,ht,rt);E.generateMipmaps=!1}else if(wt){if(Gt){let D=Wt(Y);e.texStorage2D(n.TEXTURE_2D,I,gt,D.width,D.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,O,ht,Y)}else e.texImage2D(n.TEXTURE_2D,0,gt,O,ht,Y);g(E)&&d(yt),Ht.__version=pt.version,E.onUpdate&&E.onUpdate(E)}z.__version=E.version}function _t(z,E,at){if(E.image.length!==6)return;let yt=Te(z,E),bt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+at);let pt=i.get(bt);if(bt.version!==pt.__version||yt===!0){e.activeTexture(n.TEXTURE0+at);let Ht=Pe.getPrimaries(Pe.workingColorSpace),Dt=E.colorSpace===ys?null:Pe.getPrimaries(E.colorSpace),Ot=E.colorSpace===ys||Ht===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let fe=E.isCompressedTexture||E.image[0].isCompressedTexture,Y=E.image[0]&&E.image[0].isDataTexture,O=[];for(let j=0;j<6;j++)!fe&&!Y?O[j]=y(E.image[j],!0,s.maxCubemapSize):O[j]=Y?E.image[j].image:E.image[j],O[j]=Ne(E,O[j]);let ht=O[0],gt=r.convert(E.format,E.colorSpace),rt=r.convert(E.type),Ct=_(E.internalFormat,gt,rt,E.colorSpace),wt=E.isVideoTexture!==!0,Gt=pt.__version===void 0||yt===!0,G=bt.dataReady,I=k(E,ht);ae(n.TEXTURE_CUBE_MAP,E);let D;if(fe){wt&&Gt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,I,Ct,ht.width,ht.height);for(let j=0;j<6;j++){D=O[j].mipmaps;for(let et=0;et<D.length;et++){let ct=D[et];E.format!==vi?gt!==null?wt?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,et,0,0,ct.width,ct.height,gt,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,et,Ct,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,et,0,0,ct.width,ct.height,gt,rt,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,et,Ct,ct.width,ct.height,0,gt,rt,ct.data)}}}else{if(D=E.mipmaps,wt&&Gt){D.length>0&&I++;let j=Wt(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,I,Ct,j.width,j.height)}for(let j=0;j<6;j++)if(Y){wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,O[j].width,O[j].height,gt,rt,O[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ct,O[j].width,O[j].height,0,gt,rt,O[j].data);for(let et=0;et<D.length;et++){let lt=D[et].image[j].image;wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,et+1,0,0,lt.width,lt.height,gt,rt,lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,et+1,Ct,lt.width,lt.height,0,gt,rt,lt.data)}}else{wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,gt,rt,O[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ct,gt,rt,O[j]);for(let et=0;et<D.length;et++){let ct=D[et];wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,et+1,0,0,gt,rt,ct.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,et+1,Ct,gt,rt,ct.image[j])}}}g(E)&&d(n.TEXTURE_CUBE_MAP),pt.__version=bt.version,E.onUpdate&&E.onUpdate(E)}z.__version=E.version}function Mt(z,E,at,yt,bt,pt){let Ht=r.convert(at.format,at.colorSpace),Dt=r.convert(at.type),Ot=_(at.internalFormat,Ht,Dt,at.colorSpace),fe=i.get(E),Y=i.get(at);if(Y.__renderTarget=E,!fe.__hasExternalTextures){let O=Math.max(1,E.width>>pt),ht=Math.max(1,E.height>>pt);bt===n.TEXTURE_3D||bt===n.TEXTURE_2D_ARRAY?e.texImage3D(bt,pt,Ot,O,ht,E.depth,0,Ht,Dt,null):e.texImage2D(bt,pt,Ot,O,ht,0,Ht,Dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,z),ye(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,bt,Y.__webglTexture,0,pe(E)):(bt===n.TEXTURE_2D||bt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,bt,Y.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(z,E,at){if(n.bindRenderbuffer(n.RENDERBUFFER,z),E.depthBuffer){let yt=E.depthTexture,bt=yt&&yt.isDepthTexture?yt.type:null,pt=v(E.stencilBuffer,bt),Ht=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=pe(E);ye(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,pt,E.width,E.height):at?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,pt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,pt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ht,n.RENDERBUFFER,z)}else{let yt=E.textures;for(let bt=0;bt<yt.length;bt++){let pt=yt[bt],Ht=r.convert(pt.format,pt.colorSpace),Dt=r.convert(pt.type),Ot=_(pt.internalFormat,Ht,Dt,pt.colorSpace),fe=pe(E);at&&ye(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Ot,E.width,E.height):ye(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Ot,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(z,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,z),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let yt=i.get(E.depthTexture);yt.__renderTarget=E,(!yt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),q(E.depthTexture,0);let bt=yt.__webglTexture,pt=pe(E);if(E.depthTexture.format===Pr)ye(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,bt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,bt,0);else if(E.depthTexture.format===zr)ye(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,bt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function re(z){let E=i.get(z),at=z.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==z.depthTexture){let yt=z.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),yt){let bt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,yt.removeEventListener("dispose",bt)};yt.addEventListener("dispose",bt),E.__depthDisposeCallback=bt}E.__boundDepthTexture=yt}if(z.depthTexture&&!E.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");Yt(E.__webglFramebuffer,z)}else if(at){E.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[yt]),E.__webglDepthbuffer[yt]===void 0)E.__webglDepthbuffer[yt]=n.createRenderbuffer(),Et(E.__webglDepthbuffer[yt],z,!1);else{let bt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,pt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Et(E.__webglDepthbuffer,z,!1);else{let yt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,bt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function le(z,E,at){let yt=i.get(z);E!==void 0&&Mt(yt.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),at!==void 0&&re(z)}function be(z){let E=z.texture,at=i.get(z),yt=i.get(E);z.addEventListener("dispose",F);let bt=z.textures,pt=z.isWebGLCubeRenderTarget===!0,Ht=bt.length>1;if(Ht||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=E.version,a.memory.textures++),pt){at.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(E.mipmaps&&E.mipmaps.length>0){at.__webglFramebuffer[Dt]=[];for(let Ot=0;Ot<E.mipmaps.length;Ot++)at.__webglFramebuffer[Dt][Ot]=n.createFramebuffer()}else at.__webglFramebuffer[Dt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){at.__webglFramebuffer=[];for(let Dt=0;Dt<E.mipmaps.length;Dt++)at.__webglFramebuffer[Dt]=n.createFramebuffer()}else at.__webglFramebuffer=n.createFramebuffer();if(Ht)for(let Dt=0,Ot=bt.length;Dt<Ot;Dt++){let fe=i.get(bt[Dt]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(z.samples>0&&ye(z)===!1){at.__webglMultisampledFramebuffer=n.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Dt=0;Dt<bt.length;Dt++){let Ot=bt[Dt];at.__webglColorRenderbuffer[Dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,at.__webglColorRenderbuffer[Dt]);let fe=r.convert(Ot.format,Ot.colorSpace),Y=r.convert(Ot.type),O=_(Ot.internalFormat,fe,Y,Ot.colorSpace,z.isXRRenderTarget===!0),ht=pe(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,O,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,at.__webglColorRenderbuffer[Dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(at.__webglDepthRenderbuffer=n.createRenderbuffer(),Et(at.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),ae(n.TEXTURE_CUBE_MAP,E);for(let Dt=0;Dt<6;Dt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ot=0;Ot<E.mipmaps.length;Ot++)Mt(at.__webglFramebuffer[Dt][Ot],z,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ot);else Mt(at.__webglFramebuffer[Dt],z,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);g(E)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let Dt=0,Ot=bt.length;Dt<Ot;Dt++){let fe=bt[Dt],Y=i.get(fe);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture),ae(n.TEXTURE_2D,fe),Mt(at.__webglFramebuffer,z,fe,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,0),g(fe)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let Dt=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Dt=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Dt,yt.__webglTexture),ae(Dt,E),E.mipmaps&&E.mipmaps.length>0)for(let Ot=0;Ot<E.mipmaps.length;Ot++)Mt(at.__webglFramebuffer[Ot],z,E,n.COLOR_ATTACHMENT0,Dt,Ot);else Mt(at.__webglFramebuffer,z,E,n.COLOR_ATTACHMENT0,Dt,0);g(E)&&d(Dt),e.unbindTexture()}z.depthBuffer&&re(z)}function xe(z){let E=z.textures;for(let at=0,yt=E.length;at<yt;at++){let bt=E[at];if(g(bt)){let pt=x(z),Ht=i.get(bt).__webglTexture;e.bindTexture(pt,Ht),d(pt),e.unbindTexture()}}}let Ee=[],tt=[];function on(z){if(z.samples>0){if(ye(z)===!1){let E=z.textures,at=z.width,yt=z.height,bt=n.COLOR_BUFFER_BIT,pt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=i.get(z),Dt=E.length>1;if(Dt)for(let Ot=0;Ot<E.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Ot=0;Ot<E.length;Ot++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(bt|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(bt|=n.STENCIL_BUFFER_BIT)),Dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Ot]);let fe=i.get(E[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,fe,0)}n.blitFramebuffer(0,0,at,yt,0,0,at,yt,bt,n.NEAREST),l===!0&&(Ee.length=0,tt.length=0,Ee.push(n.COLOR_ATTACHMENT0+Ot),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Ee.push(pt),tt.push(pt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,tt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Dt)for(let Ot=0;Ot<E.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Ot]);let fe=i.get(E[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,fe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let E=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function pe(z){return Math.min(s.maxSamples,z.samples)}function ye(z){let E=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Qt(z){let E=a.render.frame;f.get(z)!==E&&(f.set(z,E),z.update())}function Ne(z,E){let at=z.colorSpace,yt=z.format,bt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||at!==jr&&at!==ys&&(Pe.getTransfer(at)===Ge?(yt!==vi||bt!==ts)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),E}function Wt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=w,this.resetTextureUnits=K,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=nt,this.setTextureCube=st,this.rebindTextures=le,this.setupRenderTarget=be,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=on,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ye}function Cx(n,t){function e(i,s=ys){let r,a=Pe.getTransfer(s);if(i===ts)return n.UNSIGNED_BYTE;if(i===Ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pu)return n.BYTE;if(i===Lu)return n.SHORT;if(i===wo)return n.UNSIGNED_SHORT;if(i===Ih)return n.INT;if(i===tr)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===No)return n.HALF_FLOAT;if(i===Uu)return n.ALPHA;if(i===Nu)return n.RGB;if(i===vi)return n.RGBA;if(i===Fu)return n.LUMINANCE;if(i===Ou)return n.LUMINANCE_ALPHA;if(i===Pr)return n.DEPTH_COMPONENT;if(i===zr)return n.DEPTH_STENCIL;if(i===zu)return n.RED;if(i===Dh)return n.RED_INTEGER;if(i===ku)return n.RG;if(i===Uh)return n.RG_INTEGER;if(i===Nh)return n.RGBA_INTEGER;if(i===Pa||i===La||i===Da||i===Ua)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yc||i===_c||i===vc||i===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===Sc||i===wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bc||i===Sc)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tc||i===Ec||i===Ac||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ic)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Na||i===kc||i===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Na)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bu||i===Vc||i===Hc||i===Gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var rh=class extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},_s=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rx={type:"move"},Mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),d=this._getHandJoint(c,y);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new _s;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ix=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new ti,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new li({vertexShader:Ix,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new Es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends Ss{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,p=null,m=null,y=new oh,g=e.getContextAttributes(),d=null,x=null,_=[],v=[],k=new Jt,P=null,F=new Kn;F.viewport=new tn;let V=new Kn;V.viewport=new tn;let S=[F,V],b=new rh,N=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xt){let _t=_[xt];return _t===void 0&&(_t=new Mo,_[xt]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(xt){let _t=_[xt];return _t===void 0&&(_t=new Mo,_[xt]=_t),_t.getGripSpace()},this.getHand=function(xt){let _t=_[xt];return _t===void 0&&(_t=new Mo,_[xt]=_t),_t.getHandSpace()};function w(xt){let _t=v.indexOf(xt.inputSource);if(_t===-1)return;let Mt=_[_t];Mt!==void 0&&(Mt.update(xt.inputSource,xt.frame,c||a),Mt.dispatchEvent({type:xt.type,data:xt.inputSource}))}function C(){s.removeEventListener("select",w),s.removeEventListener("selectstart",w),s.removeEventListener("selectend",w),s.removeEventListener("squeeze",w),s.removeEventListener("squeezestart",w),s.removeEventListener("squeezeend",w),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",q);for(let xt=0;xt<_.length;xt++){let _t=v[xt];_t!==null&&(v[xt]=null,_[xt].disconnect(_t))}N=null,K=null,y.reset(),t.setRenderTarget(d),p=null,u=null,h=null,s=null,x=null,Te.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(k.width,k.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xt){r=xt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xt){o=xt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(xt){c=xt},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(xt){if(s=xt,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",w),s.addEventListener("selectstart",w),s.addEventListener("selectend",w),s.addEventListener("squeeze",w),s.addEventListener("squeezestart",w),s.addEventListener("squeezeend",w),s.addEventListener("end",C),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(k),s.renderState.layers===void 0){let _t={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new es(p.framebufferWidth,p.framebufferHeight,{format:vi,type:ts,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let _t=null,Mt=null,Et=null;g.depth&&(Et=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=g.stencil?zr:Pr,Mt=g.stencil?Or:tr);let Yt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(Yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new es(u.textureWidth,u.textureHeight,{format:vi,type:ts,depthTexture:new qa(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Te.setContext(s),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function q(xt){for(let _t=0;_t<xt.removed.length;_t++){let Mt=xt.removed[_t],Et=v.indexOf(Mt);Et>=0&&(v[Et]=null,_[Et].disconnect(Mt))}for(let _t=0;_t<xt.added.length;_t++){let Mt=xt.added[_t],Et=v.indexOf(Mt);if(Et===-1){for(let re=0;re<_.length;re++)if(re>=v.length){v.push(Mt),Et=re;break}else if(v[re]===null){v[re]=Mt,Et=re;break}if(Et===-1)break}let Yt=_[Et];Yt&&Yt.connect(Mt)}}let W=new $,nt=new $;function st(xt,_t,Mt){W.setFromMatrixPosition(_t.matrixWorld),nt.setFromMatrixPosition(Mt.matrixWorld);let Et=W.distanceTo(nt),Yt=_t.projectionMatrix.elements,re=Mt.projectionMatrix.elements,le=Yt[14]/(Yt[10]-1),be=Yt[14]/(Yt[10]+1),xe=(Yt[9]+1)/Yt[5],Ee=(Yt[9]-1)/Yt[5],tt=(Yt[8]-1)/Yt[0],on=(re[8]+1)/re[0],pe=le*tt,ye=le*on,Qt=Et/(-tt+on),Ne=Qt*-tt;if(_t.matrixWorld.decompose(xt.position,xt.quaternion,xt.scale),xt.translateX(Ne),xt.translateZ(Qt),xt.matrixWorld.compose(xt.position,xt.quaternion,xt.scale),xt.matrixWorldInverse.copy(xt.matrixWorld).invert(),Yt[10]===-1)xt.projectionMatrix.copy(_t.projectionMatrix),xt.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{let Wt=le+Qt,z=be+Qt,E=pe-Ne,at=ye+(Et-Ne),yt=xe*be/z*Wt,bt=Ee*be/z*Wt;xt.projectionMatrix.makePerspective(E,at,yt,bt,Wt,z),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert()}}function St(xt,_t){_t===null?xt.matrixWorld.copy(xt.matrix):xt.matrixWorld.multiplyMatrices(_t.matrixWorld,xt.matrix),xt.matrixWorldInverse.copy(xt.matrixWorld).invert()}this.updateCamera=function(xt){if(s===null)return;let _t=xt.near,Mt=xt.far;y.texture!==null&&(y.depthNear>0&&(_t=y.depthNear),y.depthFar>0&&(Mt=y.depthFar)),b.near=V.near=F.near=_t,b.far=V.far=F.far=Mt,(N!==b.near||K!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),N=b.near,K=b.far),F.layers.mask=xt.layers.mask|2,V.layers.mask=xt.layers.mask|4,b.layers.mask=F.layers.mask|V.layers.mask;let Et=xt.parent,Yt=b.cameras;St(b,Et);for(let re=0;re<Yt.length;re++)St(Yt[re],Et);Yt.length===2?st(b,F,V):b.projectionMatrix.copy(F.projectionMatrix),Lt(xt,b,Et)};function Lt(xt,_t,Mt){Mt===null?xt.matrix.copy(_t.matrixWorld):(xt.matrix.copy(Mt.matrixWorld),xt.matrix.invert(),xt.matrix.multiply(_t.matrixWorld)),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.updateMatrixWorld(!0),xt.projectionMatrix.copy(_t.projectionMatrix),xt.projectionMatrixInverse.copy(_t.projectionMatrixInverse),xt.isPerspectiveCamera&&(xt.fov=Xc*2*Math.atan(1/xt.projectionMatrix.elements[5]),xt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(xt){l=xt,u!==null&&(u.fixedFoveation=xt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=xt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let kt=null;function ae(xt,_t){if(f=_t.getViewerPose(c||a),m=_t,f!==null){let Mt=f.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Et=!1;Mt.length!==b.cameras.length&&(b.cameras.length=0,Et=!0);for(let re=0;re<Mt.length;re++){let le=Mt[re],be=null;if(p!==null)be=p.getViewport(le);else{let Ee=h.getViewSubImage(u,le);be=Ee.viewport,re===0&&(t.setRenderTargetTextures(x,Ee.colorTexture,u.ignoreDepthValues?void 0:Ee.depthStencilTexture),t.setRenderTarget(x))}let xe=S[re];xe===void 0&&(xe=new Kn,xe.layers.enable(re),xe.viewport=new tn,S[re]=xe),xe.matrix.fromArray(le.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(le.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(be.x,be.y,be.width,be.height),re===0&&(b.matrix.copy(xe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Et===!0&&b.cameras.push(xe)}let Yt=s.enabledFeatures;if(Yt&&Yt.includes("depth-sensing")){let re=h.getDepthInformation(Mt[0]);re&&re.isValid&&re.texture&&y.init(t,re,s.renderState)}}for(let Mt=0;Mt<_.length;Mt++){let Et=v[Mt],Yt=_[Mt];Et!==null&&Yt!==void 0&&Yt.update(Et,_t,c||a)}kt&&kt(xt,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),m=null}let Te=new qu;Te.setAnimationLoop(ae),this.setAnimationLoop=function(xt){kt=xt},this.dispose=function(){}}},Ys=new Li,Lx=new We;function Dx(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Xu(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),h(g,d)):d.isMeshPhongMaterial?(r(g,d),f(g,d)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,v)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),y(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,x,_):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Hn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Hn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=t.get(d),_=x.envMap,v=x.envMapRotation;_&&(g.envMap.value=_,Ys.copy(v),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),g.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(Ys)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,x,_){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=_*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function f(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,x){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Hn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function y(g,d){let x=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ux(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let v=_.program;i.uniformBlockBinding(x,v)}function c(x,_){let v=s[x.id];v===void 0&&(m(x),v=f(x),s[x.id]=v,x.addEventListener("dispose",g));let k=_.program;i.updateUBOMapping(x,k);let P=t.render.frame;r[x.id]!==P&&(u(x),r[x.id]=P)}function f(x){let _=h();x.__bindingPointIndex=_;let v=n.createBuffer(),k=x.__size,P=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,k,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let _=s[x.id],v=x.uniforms,k=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let P=0,F=v.length;P<F;P++){let V=Array.isArray(v[P])?v[P]:[v[P]];for(let S=0,b=V.length;S<b;S++){let N=V[S];if(p(N,P,S,k)===!0){let K=N.__offset,w=Array.isArray(N.value)?N.value:[N.value],C=0;for(let q=0;q<w.length;q++){let W=w[q],nt=y(W);typeof W=="number"||typeof W=="boolean"?(N.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,K+C,N.__data)):W.isMatrix3?(N.__data[0]=W.elements[0],N.__data[1]=W.elements[1],N.__data[2]=W.elements[2],N.__data[3]=0,N.__data[4]=W.elements[3],N.__data[5]=W.elements[4],N.__data[6]=W.elements[5],N.__data[7]=0,N.__data[8]=W.elements[6],N.__data[9]=W.elements[7],N.__data[10]=W.elements[8],N.__data[11]=0):(W.toArray(N.__data,C),C+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,K,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,_,v,k){let P=x.value,F=_+"_"+v;if(k[F]===void 0)return typeof P=="number"||typeof P=="boolean"?k[F]=P:k[F]=P.clone(),!0;{let V=k[F];if(typeof P=="number"||typeof P=="boolean"){if(V!==P)return k[F]=P,!0}else if(V.equals(P)===!1)return V.copy(P),!0}return!1}function m(x){let _=x.uniforms,v=0,k=16;for(let F=0,V=_.length;F<V;F++){let S=Array.isArray(_[F])?_[F]:[_[F]];for(let b=0,N=S.length;b<N;b++){let K=S[b],w=Array.isArray(K.value)?K.value:[K.value];for(let C=0,q=w.length;C<q;C++){let W=w[C],nt=y(W),st=v%k,St=st%nt.boundary,Lt=st+St;v+=St,Lt!==0&&k-Lt<nt.storage&&(v+=k-Lt),K.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=v,v+=nt.storage}}}let P=v%k;return P>0&&(v+=k-P),x.__size=v,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){let _=x.target;_.removeEventListener("dispose",g);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Co=class{constructor(t={}){let{canvas:e=zp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),y=new Int32Array(4),g=null,d=null,x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this.toneMapping=Ms,this.toneMappingExposure=1;let v=this,k=!1,P=0,F=0,V=null,S=-1,b=null,N=new tn,K=new tn,w=null,C=new Ae(0),q=0,W=e.width,nt=e.height,st=1,St=null,Lt=null,kt=new tn(0,0,W,nt),ae=new tn(0,0,W,nt),Te=!1,xt=new Ao,_t=!1,Mt=!1,Et=new We,Yt=new We,re=new $,le=new tn,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Ee(){return V===null?st:1}let tt=i;function on(M,H){return e.getContext(M,H)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",et,!1),e.addEventListener("webglcontextcreationerror",ct,!1),tt===null){let H="webgl2";if(tt=on(H,M),tt===null)throw on(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let pe,ye,Qt,Ne,Wt,z,E,at,yt,bt,pt,Ht,Dt,Ot,fe,Y,O,ht,gt,rt,Ct,wt,Gt,G;function I(){pe=new J1(tt),pe.init(),wt=new Cx(tt,pe),ye=new W1(tt,pe,t,wt),Qt=new Tx(tt,pe),ye.reverseDepthBuffer&&u&&Qt.buffers.depth.setReversed(!0),Ne=new Q1(tt),Wt=new ux,z=new Ax(tt,pe,Qt,Wt,ye,wt,Ne),E=new q1(v),at=new Z1(v),yt=new om(tt),Gt=new H1(tt,yt),bt=new $1(tt,yt,Ne,Gt),pt=new eg(tt,bt,yt,Ne),gt=new tg(tt,ye,z),Y=new X1(Wt),Ht=new fx(v,E,at,pe,ye,Gt,Y),Dt=new Dx(v,Wt),Ot=new px,fe=new vx(pe),ht=new V1(v,E,at,Qt,pt,p,l),O=new Sx(v,pt,ye),G=new Ux(tt,Ne,ye,Qt),rt=new G1(tt,pe,Ne),Ct=new K1(tt,pe,Ne),Ne.programs=Ht.programs,v.capabilities=ye,v.extensions=pe,v.properties=Wt,v.renderLists=Ot,v.shadowMap=O,v.state=Qt,v.info=Ne}I();let D=new ah(v,tt);this.xr=D,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let M=pe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=pe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(M){M!==void 0&&(st=M,this.setSize(W,nt,!1))},this.getSize=function(M){return M.set(W,nt)},this.setSize=function(M,H,X=!0){if(D.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=M,nt=H,e.width=Math.floor(M*st),e.height=Math.floor(H*st),X===!0&&(e.style.width=M+"px",e.style.height=H+"px"),this.setViewport(0,0,M,H)},this.getDrawingBufferSize=function(M){return M.set(W*st,nt*st).floor()},this.setDrawingBufferSize=function(M,H,X){W=M,nt=H,st=X,e.width=Math.floor(M*X),e.height=Math.floor(H*X),this.setViewport(0,0,M,H)},this.getCurrentViewport=function(M){return M.copy(N)},this.getViewport=function(M){return M.copy(kt)},this.setViewport=function(M,H,X,Q){M.isVector4?kt.set(M.x,M.y,M.z,M.w):kt.set(M,H,X,Q),Qt.viewport(N.copy(kt).multiplyScalar(st).round())},this.getScissor=function(M){return M.copy(ae)},this.setScissor=function(M,H,X,Q){M.isVector4?ae.set(M.x,M.y,M.z,M.w):ae.set(M,H,X,Q),Qt.scissor(K.copy(ae).multiplyScalar(st).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(M){Qt.setScissorTest(Te=M)},this.setOpaqueSort=function(M){St=M},this.setTransparentSort=function(M){Lt=M},this.getClearColor=function(M){return M.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor.apply(ht,arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha.apply(ht,arguments)},this.clear=function(M=!0,H=!0,X=!0){let Q=0;if(M){let B=!1;if(V!==null){let mt=V.texture.format;B=mt===Nh||mt===Uh||mt===Dh}if(B){let mt=V.texture.type,Rt=mt===ts||mt===tr||mt===wo||mt===Or||mt===Ph||mt===Lh,Tt=ht.getClearColor(),At=ht.getClearAlpha(),Bt=Tt.r,Vt=Tt.g,It=Tt.b;Rt?(m[0]=Bt,m[1]=Vt,m[2]=It,m[3]=At,tt.clearBufferuiv(tt.COLOR,0,m)):(y[0]=Bt,y[1]=Vt,y[2]=It,y[3]=At,tt.clearBufferiv(tt.COLOR,0,y))}else Q|=tt.COLOR_BUFFER_BIT}H&&(Q|=tt.DEPTH_BUFFER_BIT),X&&(Q|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",et,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Ot.dispose(),fe.dispose(),Wt.dispose(),E.dispose(),at.dispose(),pt.dispose(),Gt.dispose(),G.dispose(),Ht.dispose(),D.dispose(),D.removeEventListener("sessionstart",Zn),D.removeEventListener("sessionend",si),En.stop()};function j(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function et(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;let M=Ne.autoReset,H=O.enabled,X=O.autoUpdate,Q=O.needsUpdate,B=O.type;I(),Ne.autoReset=M,O.enabled=H,O.autoUpdate=X,O.needsUpdate=Q,O.type=B}function ct(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function lt(M){let H=M.target;H.removeEventListener("dispose",lt),Xt(H)}function Xt(M){De(M),Wt.remove(M)}function De(M){let H=Wt.get(M).programs;H!==void 0&&(H.forEach(function(X){Ht.releaseProgram(X)}),M.isShaderMaterial&&Ht.releaseShaderCache(M))}this.renderBufferDirect=function(M,H,X,Q,B,mt){H===null&&(H=be);let Rt=B.isMesh&&B.matrixWorld.determinant()<0,Tt=ft(M,H,X,Q,B);Qt.setMaterial(Q,Rt);let At=X.index,Bt=1;if(Q.wireframe===!0){if(At=bt.getWireframeAttribute(X),At===void 0)return;Bt=2}let Vt=X.drawRange,It=X.attributes.position,se=Vt.start*Bt,we=(Vt.start+Vt.count)*Bt;mt!==null&&(se=Math.max(se,mt.start*Bt),we=Math.min(we,(mt.start+mt.count)*Bt)),At!==null?(se=Math.max(se,0),we=Math.min(we,At.count)):It!=null&&(se=Math.max(se,0),we=Math.min(we,It.count));let Fe=we-se;if(Fe<0||Fe===1/0)return;Gt.setup(B,Q,Tt,X,At);let ne,Zt=rt;if(At!==null&&(ne=yt.get(At),Zt=Ct,Zt.setIndex(ne)),B.isMesh)Q.wireframe===!0?(Qt.setLineWidth(Q.wireframeLinewidth*Ee()),Zt.setMode(tt.LINES)):Zt.setMode(tt.TRIANGLES);else if(B.isLine){let zt=Q.linewidth;zt===void 0&&(zt=1),Qt.setLineWidth(zt*Ee()),B.isLineSegments?Zt.setMode(tt.LINES):B.isLineLoop?Zt.setMode(tt.LINE_LOOP):Zt.setMode(tt.LINE_STRIP)}else B.isPoints?Zt.setMode(tt.POINTS):B.isSprite&&Zt.setMode(tt.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Zt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))Zt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let zt=B._multiDrawStarts,Nn=B._multiDrawCounts,Ue=B._multiDrawCount,Bn=At?yt.get(At).bytesPerElement:1,Ci=Wt.get(Q).currentProgram.getUniforms();for(let Sn=0;Sn<Ue;Sn++)Ci.setValue(tt,"_gl_DrawID",Sn),Zt.render(zt[Sn]/Bn,Nn[Sn])}else if(B.isInstancedMesh)Zt.renderInstances(se,Fe,B.count);else if(X.isInstancedBufferGeometry){let zt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Nn=Math.min(X.instanceCount,zt);Zt.renderInstances(se,Fe,Nn)}else Zt.render(se,Fe)};function _e(M,H,X){M.transparent===!0&&M.side===Qn&&M.forceSinglePass===!1?(M.side=Hn,M.needsUpdate=!0,L(M,H,X),M.side=bs,M.needsUpdate=!0,L(M,H,X),M.side=Qn):L(M,H,X)}this.compile=function(M,H,X=null){X===null&&(X=M),d=fe.get(X),d.init(H),_.push(d),X.traverseVisible(function(B){B.isLight&&B.layers.test(H.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),M!==X&&M.traverseVisible(function(B){B.isLight&&B.layers.test(H.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let Q=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let mt=B.material;if(mt)if(Array.isArray(mt))for(let Rt=0;Rt<mt.length;Rt++){let Tt=mt[Rt];_e(Tt,X,B),Q.add(Tt)}else _e(mt,X,B),Q.add(mt)}),_.pop(),d=null,Q},this.compileAsync=function(M,H,X=null){let Q=this.compile(M,H,X);return new Promise(B=>{function mt(){if(Q.forEach(function(Rt){Wt.get(Rt).currentProgram.isReady()&&Q.delete(Rt)}),Q.size===0){B(M);return}setTimeout(mt,10)}pe.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Se=null;function sn(M){Se&&Se(M)}function Zn(){En.stop()}function si(){En.start()}let En=new qu;En.setAnimationLoop(sn),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(M){Se=M,D.setAnimationLoop(M),M===null?En.stop():En.start()},D.addEventListener("sessionstart",Zn),D.addEventListener("sessionend",si),this.render=function(M,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),D.enabled===!0&&D.isPresenting===!0&&(D.cameraAutoUpdate===!0&&D.updateCamera(H),H=D.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,H,V),d=fe.get(M,_.length),d.init(H),_.push(d),Yt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),xt.setFromProjectionMatrix(Yt),Mt=this.localClippingEnabled,_t=Y.init(this.clippingPlanes,Mt),g=Ot.get(M,x.length),g.init(),x.push(g),D.enabled===!0&&D.isPresenting===!0){let mt=v.xr.getDepthSensingMesh();mt!==null&&Gi(mt,H,-1/0,v.sortObjects)}Gi(M,H,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(St,Lt),xe=D.enabled===!1||D.isPresenting===!1||D.hasDepthSensing()===!1,xe&&ht.addToRenderList(g,M),this.info.render.frame++,_t===!0&&Y.beginShadows();let X=d.state.shadowsArray;O.render(X,M,H),_t===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,B=g.transmissive;if(d.setupLights(),H.isArrayCamera){let mt=H.cameras;if(B.length>0)for(let Rt=0,Tt=mt.length;Rt<Tt;Rt++){let At=mt[Rt];A(Q,B,M,At)}xe&&ht.render(M);for(let Rt=0,Tt=mt.length;Rt<Tt;Rt++){let At=mt[Rt];Ai(g,M,At,At.viewport)}}else B.length>0&&A(Q,B,M,H),xe&&ht.render(M),Ai(g,M,H);V!==null&&(z.updateMultisampleRenderTarget(V),z.updateRenderTargetMipmap(V)),M.isScene===!0&&M.onAfterRender(v,M,H),Gt.resetDefaultState(),S=-1,b=null,_.pop(),_.length>0?(d=_[_.length-1],_t===!0&&Y.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Gi(M,H,X,Q){if(M.visible===!1)return;if(M.layers.test(H.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(H);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||xt.intersectsSprite(M)){Q&&le.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Yt);let Rt=pt.update(M),Tt=M.material;Tt.visible&&g.push(M,Rt,Tt,X,le.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||xt.intersectsObject(M))){let Rt=pt.update(M),Tt=M.material;if(Q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),le.copy(M.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),le.copy(Rt.boundingSphere.center)),le.applyMatrix4(M.matrixWorld).applyMatrix4(Yt)),Array.isArray(Tt)){let At=Rt.groups;for(let Bt=0,Vt=At.length;Bt<Vt;Bt++){let It=At[Bt],se=Tt[It.materialIndex];se&&se.visible&&g.push(M,Rt,se,X,le.z,It)}}else Tt.visible&&g.push(M,Rt,Tt,X,le.z,null)}}let mt=M.children;for(let Rt=0,Tt=mt.length;Rt<Tt;Rt++)Gi(mt[Rt],H,X,Q)}function Ai(M,H,X,Q){let B=M.opaque,mt=M.transmissive,Rt=M.transparent;d.setupLightsView(X),_t===!0&&Y.setGlobalState(v.clippingPlanes,X),Q&&Qt.viewport(N.copy(Q)),B.length>0&&R(B,H,X),mt.length>0&&R(mt,H,X),Rt.length>0&&R(Rt,H,X),Qt.buffers.depth.setTest(!0),Qt.buffers.depth.setMask(!0),Qt.buffers.color.setMask(!0),Qt.setPolygonOffset(!1)}function A(M,H,X,Q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Q.id]===void 0&&(d.state.transmissionRenderTarget[Q.id]=new es(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?No:ts,minFilter:Qs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));let mt=d.state.transmissionRenderTarget[Q.id],Rt=Q.viewport||N;mt.setSize(Rt.z,Rt.w);let Tt=v.getRenderTarget();v.setRenderTarget(mt),v.getClearColor(C),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),xe&&ht.render(X);let At=v.toneMapping;v.toneMapping=Ms;let Bt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),d.setupLightsView(Q),_t===!0&&Y.setGlobalState(v.clippingPlanes,Q),R(M,X,Q),z.updateMultisampleRenderTarget(mt),z.updateRenderTargetMipmap(mt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let It=0,se=H.length;It<se;It++){let we=H[It],Fe=we.object,ne=we.geometry,Zt=we.material,zt=we.group;if(Zt.side===Qn&&Fe.layers.test(Q.layers)){let Nn=Zt.side;Zt.side=Hn,Zt.needsUpdate=!0,U(Fe,X,Q,ne,Zt,zt),Zt.side=Nn,Zt.needsUpdate=!0,Vt=!0}}Vt===!0&&(z.updateMultisampleRenderTarget(mt),z.updateRenderTargetMipmap(mt))}v.setRenderTarget(Tt),v.setClearColor(C,q),Bt!==void 0&&(Q.viewport=Bt),v.toneMapping=At}function R(M,H,X){let Q=H.isScene===!0?H.overrideMaterial:null;for(let B=0,mt=M.length;B<mt;B++){let Rt=M[B],Tt=Rt.object,At=Rt.geometry,Bt=Q===null?Rt.material:Q,Vt=Rt.group;Tt.layers.test(X.layers)&&U(Tt,H,X,At,Bt,Vt)}}function U(M,H,X,Q,B,mt){M.onBeforeRender(v,H,X,Q,B,mt),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(v,H,X,Q,M,mt),B.transparent===!0&&B.side===Qn&&B.forceSinglePass===!1?(B.side=Hn,B.needsUpdate=!0,v.renderBufferDirect(X,H,Q,B,M,mt),B.side=bs,B.needsUpdate=!0,v.renderBufferDirect(X,H,Q,B,M,mt),B.side=Qn):v.renderBufferDirect(X,H,Q,B,M,mt),M.onAfterRender(v,H,X,Q,B,mt)}function L(M,H,X){H.isScene!==!0&&(H=be);let Q=Wt.get(M),B=d.state.lights,mt=d.state.shadowsArray,Rt=B.state.version,Tt=Ht.getParameters(M,B.state,mt,H,X),At=Ht.getProgramCacheKey(Tt),Bt=Q.programs;Q.environment=M.isMeshStandardMaterial?H.environment:null,Q.fog=H.fog,Q.envMap=(M.isMeshStandardMaterial?at:E).get(M.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&M.envMap===null?H.environmentRotation:M.envMapRotation,Bt===void 0&&(M.addEventListener("dispose",lt),Bt=new Map,Q.programs=Bt);let Vt=Bt.get(At);if(Vt!==void 0){if(Q.currentProgram===Vt&&Q.lightsStateVersion===Rt)return Z(M,Tt),Vt}else Tt.uniforms=Ht.getUniforms(M),M.onBeforeCompile(Tt,v),Vt=Ht.acquireProgram(Tt,At),Bt.set(At,Vt),Q.uniforms=Tt.uniforms;let It=Q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(It.clippingPlanes=Y.uniform),Z(M,Tt),Q.needsLights=ot(M),Q.lightsStateVersion=Rt,Q.needsLights&&(It.ambientLightColor.value=B.state.ambient,It.lightProbe.value=B.state.probe,It.directionalLights.value=B.state.directional,It.directionalLightShadows.value=B.state.directionalShadow,It.spotLights.value=B.state.spot,It.spotLightShadows.value=B.state.spotShadow,It.rectAreaLights.value=B.state.rectArea,It.ltc_1.value=B.state.rectAreaLTC1,It.ltc_2.value=B.state.rectAreaLTC2,It.pointLights.value=B.state.point,It.pointLightShadows.value=B.state.pointShadow,It.hemisphereLights.value=B.state.hemi,It.directionalShadowMap.value=B.state.directionalShadowMap,It.directionalShadowMatrix.value=B.state.directionalShadowMatrix,It.spotShadowMap.value=B.state.spotShadowMap,It.spotLightMatrix.value=B.state.spotLightMatrix,It.spotLightMap.value=B.state.spotLightMap,It.pointShadowMap.value=B.state.pointShadowMap,It.pointShadowMatrix.value=B.state.pointShadowMatrix),Q.currentProgram=Vt,Q.uniformsList=null,Vt}function T(M){if(M.uniformsList===null){let H=M.currentProgram.getUniforms();M.uniformsList=Dr.seqWithValue(H.seq,M.uniforms)}return M.uniformsList}function Z(M,H){let X=Wt.get(M);X.outputColorSpace=H.outputColorSpace,X.batching=H.batching,X.batchingColor=H.batchingColor,X.instancing=H.instancing,X.instancingColor=H.instancingColor,X.instancingMorph=H.instancingMorph,X.skinning=H.skinning,X.morphTargets=H.morphTargets,X.morphNormals=H.morphNormals,X.morphColors=H.morphColors,X.morphTargetsCount=H.morphTargetsCount,X.numClippingPlanes=H.numClippingPlanes,X.numIntersection=H.numClipIntersection,X.vertexAlphas=H.vertexAlphas,X.vertexTangents=H.vertexTangents,X.toneMapping=H.toneMapping}function ft(M,H,X,Q,B){H.isScene!==!0&&(H=be),z.resetTextureUnits();let mt=H.fog,Rt=Q.isMeshStandardMaterial?H.environment:null,Tt=V===null?v.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:jr,At=(Q.isMeshStandardMaterial?at:E).get(Q.envMap||Rt),Bt=Q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Vt=!!X.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),It=!!X.morphAttributes.position,se=!!X.morphAttributes.normal,we=!!X.morphAttributes.color,Fe=Ms;Q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Fe=v.toneMapping);let ne=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Zt=ne!==void 0?ne.length:0,zt=Wt.get(Q),Nn=d.state.lights;if(_t===!0&&(Mt===!0||M!==b)){let ri=M===b&&Q.id===S;Y.setState(Q,M,ri)}let Ue=!1;Q.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Nn.state.version||zt.outputColorSpace!==Tt||B.isBatchedMesh&&zt.batching===!1||!B.isBatchedMesh&&zt.batching===!0||B.isBatchedMesh&&zt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&zt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&zt.instancing===!1||!B.isInstancedMesh&&zt.instancing===!0||B.isSkinnedMesh&&zt.skinning===!1||!B.isSkinnedMesh&&zt.skinning===!0||B.isInstancedMesh&&zt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&zt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&zt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&zt.instancingMorph===!1&&B.morphTexture!==null||zt.envMap!==At||Q.fog===!0&&zt.fog!==mt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==Y.numPlanes||zt.numIntersection!==Y.numIntersection)||zt.vertexAlphas!==Bt||zt.vertexTangents!==Vt||zt.morphTargets!==It||zt.morphNormals!==se||zt.morphColors!==we||zt.toneMapping!==Fe||zt.morphTargetsCount!==Zt)&&(Ue=!0):(Ue=!0,zt.__version=Q.version);let Bn=zt.currentProgram;Ue===!0&&(Bn=L(Q,H,B));let Ci=!1,Sn=!1,fo=!1,Ye=Bn.getUniforms(),Ri=zt.uniforms;if(Qt.useProgram(Bn.program)&&(Ci=!0,Sn=!0,fo=!0),Q.id!==S&&(S=Q.id,Sn=!0),Ci||b!==M){Qt.buffers.depth.getReversed()?(Et.copy(M.projectionMatrix),Bp(Et),Vp(Et),Ye.setValue(tt,"projectionMatrix",Et)):Ye.setValue(tt,"projectionMatrix",M.projectionMatrix),Ye.setValue(tt,"viewMatrix",M.matrixWorldInverse);let hs=Ye.map.cameraPosition;hs!==void 0&&hs.setValue(tt,re.setFromMatrixPosition(M.matrixWorld)),ye.logarithmicDepthBuffer&&Ye.setValue(tt,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ye.setValue(tt,"isOrthographic",M.isOrthographicCamera===!0),b!==M&&(b=M,Sn=!0,fo=!0)}if(B.isSkinnedMesh){Ye.setOptional(tt,B,"bindMatrix"),Ye.setOptional(tt,B,"bindMatrixInverse");let ri=B.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),Ye.setValue(tt,"boneTexture",ri.boneTexture,z))}B.isBatchedMesh&&(Ye.setOptional(tt,B,"batchingTexture"),Ye.setValue(tt,"batchingTexture",B._matricesTexture,z),Ye.setOptional(tt,B,"batchingIdTexture"),Ye.setValue(tt,"batchingIdTexture",B._indirectTexture,z),Ye.setOptional(tt,B,"batchingColorTexture"),B._colorsTexture!==null&&Ye.setValue(tt,"batchingColorTexture",B._colorsTexture,z));let uo=X.morphAttributes;if((uo.position!==void 0||uo.normal!==void 0||uo.color!==void 0)&&gt.update(B,X,Bn),(Sn||zt.receiveShadow!==B.receiveShadow)&&(zt.receiveShadow=B.receiveShadow,Ye.setValue(tt,"receiveShadow",B.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Ri.envMap.value=At,Ri.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&H.environment!==null&&(Ri.envMapIntensity.value=H.environmentIntensity),Sn&&(Ye.setValue(tt,"toneMappingExposure",v.toneMappingExposure),zt.needsLights&&ut(Ri,fo),mt&&Q.fog===!0&&Dt.refreshFogUniforms(Ri,mt),Dt.refreshMaterialUniforms(Ri,Q,st,nt,d.state.transmissionRenderTarget[M.id]),Dr.upload(tt,T(zt),Ri,z)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Dr.upload(tt,T(zt),Ri,z),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ye.setValue(tt,"center",B.center),Ye.setValue(tt,"modelViewMatrix",B.modelViewMatrix),Ye.setValue(tt,"normalMatrix",B.normalMatrix),Ye.setValue(tt,"modelMatrix",B.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let ri=Q.uniformsGroups;for(let hs=0,fs=ri.length;hs<fs;hs++){let vf=ri[hs];G.update(vf,Bn),G.bind(vf,Bn)}}return Bn}function ut(M,H){M.ambientLightColor.needsUpdate=H,M.lightProbe.needsUpdate=H,M.directionalLights.needsUpdate=H,M.directionalLightShadows.needsUpdate=H,M.pointLights.needsUpdate=H,M.pointLightShadows.needsUpdate=H,M.spotLights.needsUpdate=H,M.spotLightShadows.needsUpdate=H,M.rectAreaLights.needsUpdate=H,M.hemisphereLights.needsUpdate=H}function ot(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(M,H,X){Wt.get(M.texture).__webglTexture=H,Wt.get(M.depthTexture).__webglTexture=X;let Q=Wt.get(M);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=X===void 0,Q.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,H){let X=Wt.get(M);X.__webglFramebuffer=H,X.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(M,H=0,X=0){V=M,P=H,F=X;let Q=!0,B=null,mt=!1,Rt=!1;if(M){let At=Wt.get(M);if(At.__useDefaultFramebuffer!==void 0)Qt.bindFramebuffer(tt.FRAMEBUFFER,null),Q=!1;else if(At.__webglFramebuffer===void 0)z.setupRenderTarget(M);else if(At.__hasExternalTextures)z.rebindTextures(M,Wt.get(M.texture).__webglTexture,Wt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let It=M.depthTexture;if(At.__boundDepthTexture!==It){if(It!==null&&Wt.has(It)&&(M.width!==It.image.width||M.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(M)}}let Bt=M.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Rt=!0);let Vt=Wt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Vt[H])?B=Vt[H][X]:B=Vt[H],mt=!0):M.samples>0&&z.useMultisampledRTT(M)===!1?B=Wt.get(M).__webglMultisampledFramebuffer:Array.isArray(Vt)?B=Vt[X]:B=Vt,N.copy(M.viewport),K.copy(M.scissor),w=M.scissorTest}else N.copy(kt).multiplyScalar(st).floor(),K.copy(ae).multiplyScalar(st).floor(),w=Te;if(Qt.bindFramebuffer(tt.FRAMEBUFFER,B)&&Q&&Qt.drawBuffers(M,B),Qt.viewport(N),Qt.scissor(K),Qt.setScissorTest(w),mt){let At=Wt.get(M.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+H,At.__webglTexture,X)}else if(Rt){let At=Wt.get(M.texture),Bt=H||0;tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,At.__webglTexture,X||0,Bt)}S=-1},this.readRenderTargetPixels=function(M,H,X,Q,B,mt,Rt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Wt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Tt){Qt.bindFramebuffer(tt.FRAMEBUFFER,Tt);try{let At=M.texture,Bt=At.format,Vt=At.type;if(!ye.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=M.width-Q&&X>=0&&X<=M.height-B&&tt.readPixels(H,X,Q,B,wt.convert(Bt),wt.convert(Vt),mt)}finally{let At=V!==null?Wt.get(V).__webglFramebuffer:null;Qt.bindFramebuffer(tt.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(M,H,X,Q,B,mt,Rt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Wt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Tt){let At=M.texture,Bt=At.format,Vt=At.type;if(!ye.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=M.width-Q&&X>=0&&X<=M.height-B){Qt.bindFramebuffer(tt.FRAMEBUFFER,Tt);let It=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,It),tt.bufferData(tt.PIXEL_PACK_BUFFER,mt.byteLength,tt.STREAM_READ),tt.readPixels(H,X,Q,B,wt.convert(Bt),wt.convert(Vt),0);let se=V!==null?Wt.get(V).__webglFramebuffer:null;Qt.bindFramebuffer(tt.FRAMEBUFFER,se);let we=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await kp(tt,we,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,It),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,mt),tt.deleteBuffer(It),tt.deleteSync(we),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,H=null,X=0){M.isTexture!==!0&&(_o("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,M=arguments[1]);let Q=Math.pow(2,-X),B=Math.floor(M.image.width*Q),mt=Math.floor(M.image.height*Q),Rt=H!==null?H.x:0,Tt=H!==null?H.y:0;z.setTexture2D(M,0),tt.copyTexSubImage2D(tt.TEXTURE_2D,X,0,0,Rt,Tt,B,mt),Qt.unbindTexture()},this.copyTextureToTexture=function(M,H,X=null,Q=null,B=0){M.isTexture!==!0&&(_o("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,M=arguments[1],H=arguments[2],B=arguments[3]||0,X=null);let mt,Rt,Tt,At,Bt,Vt,It,se,we,Fe=M.isCompressedTexture?M.mipmaps[B]:M.image;X!==null?(mt=X.max.x-X.min.x,Rt=X.max.y-X.min.y,Tt=X.isBox3?X.max.z-X.min.z:1,At=X.min.x,Bt=X.min.y,Vt=X.isBox3?X.min.z:0):(mt=Fe.width,Rt=Fe.height,Tt=Fe.depth||1,At=0,Bt=0,Vt=0),Q!==null?(It=Q.x,se=Q.y,we=Q.z):(It=0,se=0,we=0);let ne=wt.convert(H.format),Zt=wt.convert(H.type),zt;H.isData3DTexture?(z.setTexture3D(H,0),zt=tt.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(z.setTexture2DArray(H,0),zt=tt.TEXTURE_2D_ARRAY):(z.setTexture2D(H,0),zt=tt.TEXTURE_2D),tt.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,H.flipY),tt.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),tt.pixelStorei(tt.UNPACK_ALIGNMENT,H.unpackAlignment);let Nn=tt.getParameter(tt.UNPACK_ROW_LENGTH),Ue=tt.getParameter(tt.UNPACK_IMAGE_HEIGHT),Bn=tt.getParameter(tt.UNPACK_SKIP_PIXELS),Ci=tt.getParameter(tt.UNPACK_SKIP_ROWS),Sn=tt.getParameter(tt.UNPACK_SKIP_IMAGES);tt.pixelStorei(tt.UNPACK_ROW_LENGTH,Fe.width),tt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Fe.height),tt.pixelStorei(tt.UNPACK_SKIP_PIXELS,At),tt.pixelStorei(tt.UNPACK_SKIP_ROWS,Bt),tt.pixelStorei(tt.UNPACK_SKIP_IMAGES,Vt);let fo=M.isDataArrayTexture||M.isData3DTexture,Ye=H.isDataArrayTexture||H.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let Ri=Wt.get(M),uo=Wt.get(H),ri=Wt.get(Ri.__renderTarget),hs=Wt.get(uo.__renderTarget);Qt.bindFramebuffer(tt.READ_FRAMEBUFFER,ri.__webglFramebuffer),Qt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,hs.__webglFramebuffer);for(let fs=0;fs<Tt;fs++)fo&&tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Wt.get(M).__webglTexture,B,Vt+fs),M.isDepthTexture?(Ye&&tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Wt.get(H).__webglTexture,B,we+fs),tt.blitFramebuffer(At,Bt,mt,Rt,It,se,mt,Rt,tt.DEPTH_BUFFER_BIT,tt.NEAREST)):Ye?tt.copyTexSubImage3D(zt,B,It,se,we+fs,At,Bt,mt,Rt):tt.copyTexSubImage2D(zt,B,It,se,we+fs,At,Bt,mt,Rt);Qt.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Qt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else Ye?M.isDataTexture||M.isData3DTexture?tt.texSubImage3D(zt,B,It,se,we,mt,Rt,Tt,ne,Zt,Fe.data):H.isCompressedArrayTexture?tt.compressedTexSubImage3D(zt,B,It,se,we,mt,Rt,Tt,ne,Fe.data):tt.texSubImage3D(zt,B,It,se,we,mt,Rt,Tt,ne,Zt,Fe):M.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,B,It,se,mt,Rt,ne,Zt,Fe.data):M.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,B,It,se,Fe.width,Fe.height,ne,Fe.data):tt.texSubImage2D(tt.TEXTURE_2D,B,It,se,mt,Rt,ne,Zt,Fe);tt.pixelStorei(tt.UNPACK_ROW_LENGTH,Nn),tt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Ue),tt.pixelStorei(tt.UNPACK_SKIP_PIXELS,Bn),tt.pixelStorei(tt.UNPACK_SKIP_ROWS,Ci),tt.pixelStorei(tt.UNPACK_SKIP_IMAGES,Sn),B===0&&H.generateMipmaps&&tt.generateMipmap(zt),Qt.unbindTexture()},this.copyTextureToTexture3D=function(M,H,X=null,Q=null,B=0){return M.isTexture!==!0&&(_o("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Q=arguments[1]||null,M=arguments[2],H=arguments[3],B=arguments[4]||0),_o('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,H,X,Q,B)},this.initRenderTarget=function(M){Wt.get(M).__webglFramebuffer===void 0&&z.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?z.setTextureCube(M,0):M.isData3DTexture?z.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?z.setTexture2DArray(M,0):z.setTexture2D(M,0),Qt.unbindTexture()},this.resetState=function(){P=0,F=0,V=null,Qt.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};var Ro=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Vr=class extends Ts{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mu=new We,lh=new To,Aa=new kr,Ca=new $,Io=class extends Pn{constructor(t=new ln,e=new Vr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;Mu.copy(s).invert(),lh.copy(t.ray).applyMatrix4(Mu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=u,y=p;m<y;m++){let g=c.getX(m);Ca.fromBufferAttribute(h,g),bu(Ca,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let m=u,y=p;m<y;m++)Ca.fromBufferAttribute(h,m),bu(Ca,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bu(n,t,e,i,s,r,a){let o=lh.distanceSqToPoint(n);if(o<e){let l=new $;lh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Hr=class extends ti{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,p=(a-f)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Jt:new $);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new $,s=[],r=[],a=[],o=new $,l=new We;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new $)}r[0]=new $,a[0]=new $;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(In(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(In(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ya=class extends ci{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Jt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*h+this.aX,c=u*h+p*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ch=class extends Ya{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+h)+(l-o)/h;u*=f,p*=f,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ra=new $,ec=new Oh,nc=new Oh,ic=new Oh,Di=class extends ci{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new $){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Ra.subVectors(s[0],s[1]).add(s[0]),c=Ra);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(f),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),ec.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,m,y,g),nc.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,m,y,g),ic.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,m,y,g)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),nc.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),ic.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return i.set(ec.calc(l),nc.calc(l),ic.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Su(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Nx(n,t){let e=1-n;return e*e*t}function Fx(n,t){return 2*(1-n)*n*t}function Ox(n,t){return n*n*t}function bo(n,t,e,i){return Nx(n,t)+Fx(n,e)+Ox(n,i)}function zx(n,t){let e=1-n;return e*e*e*t}function kx(n,t){let e=1-n;return 3*e*e*n*t}function Bx(n,t){return 3*(1-n)*n*n*t}function Vx(n,t){return n*n*n*t}function So(n,t,e,i,s){return zx(n,t)+kx(n,e)+Bx(n,i)+Vx(n,s)}var hh=class extends ci{constructor(t=new Jt,e=new Jt,i=new Jt,s=new Jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Jt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(So(t,s.x,r.x,a.x,o.x),So(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fh=class extends ci{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(So(t,s.x,r.x,a.x,o.x),So(t,s.y,r.y,a.y,o.y),So(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uh=class extends ci{constructor(t=new Jt,e=new Jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Jt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends ci{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dh=class extends ci{constructor(t=new Jt,e=new Jt,i=new Jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Jt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(bo(t,s.x,r.x,a.x),bo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends ci{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(bo(t,s.x,r.x,a.x),bo(t,s.y,r.y,a.y),bo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ph=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Jt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Su(o,l.x,c.x,f.x,h.x),Su(o,l.y,c.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Jt().fromArray(s))}return this}},mh=Object.freeze({__proto__:null,ArcCurve:ch,CatmullRomCurve3:Di,CubicBezierCurve:hh,CubicBezierCurve3:fh,EllipseCurve:Ya,LineCurve:uh,LineCurve3:Gr,QuadraticBezierCurve:dh,QuadraticBezierCurve3:Wr,SplineCurve:ph}),ja=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new mh[s.type]().fromJSON(s))}return this}};var Za=class n extends ln{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new $,f=new Jt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let p=i+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cs=class n extends ln{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],p=[],m=0,y=[],g=i/2,d=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(p,2));function x(){let v=new $,k=new $,P=0,F=(e-t)/i;for(let V=0;V<=r;V++){let S=[],b=V/r,N=b*(e-t)+t;for(let K=0;K<=s;K++){let w=K/s,C=w*l+o,q=Math.sin(C),W=Math.cos(C);k.x=N*q,k.y=-b*i+g,k.z=N*W,h.push(k.x,k.y,k.z),v.set(q,F,W).normalize(),u.push(v.x,v.y,v.z),p.push(w,1-b),S.push(m++)}y.push(S)}for(let V=0;V<s;V++)for(let S=0;S<r;S++){let b=y[S][V],N=y[S+1][V],K=y[S+1][V+1],w=y[S][V+1];(t>0||S!==0)&&(f.push(b,N,w),P+=3),(e>0||S!==r-1)&&(f.push(N,K,w),P+=3)}c.addGroup(d,P,0),d+=P}function _(v){let k=m,P=new Jt,F=new $,V=0,S=v===!0?t:e,b=v===!0?1:-1;for(let K=1;K<=s;K++)h.push(0,g*b,0),u.push(0,b,0),p.push(.5,.5),m++;let N=m;for(let K=0;K<=s;K++){let C=K/s*l+o,q=Math.cos(C),W=Math.sin(C);F.x=S*W,F.y=g*b,F.z=S*q,h.push(F.x,F.y,F.z),u.push(0,b,0),P.x=q*.5+.5,P.y=W*.5*b+.5,p.push(P.x,P.y),m++}for(let K=0;K<s;K++){let w=k+K,C=N+K;v===!0?f.push(C,C+1,w):f.push(C+1,C,w),V+=3}c.addGroup(d,V,v===!0?1:2),d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xr=class n extends Cs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gh=class n extends ln{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new $,v=new $,k=new $;for(let P=0;P<e.length;P+=3)p(e[P+0],_),p(e[P+1],v),p(e[P+2],k),l(_,v,k,x)}function l(x,_,v,k){let P=k+1,F=[];for(let V=0;V<=P;V++){F[V]=[];let S=x.clone().lerp(v,V/P),b=_.clone().lerp(v,V/P),N=P-V;for(let K=0;K<=N;K++)K===0&&V===P?F[V][K]=S:F[V][K]=S.clone().lerp(b,K/N)}for(let V=0;V<P;V++)for(let S=0;S<2*(P-V)-1;S++){let b=Math.floor(S/2);S%2===0?(u(F[V][b+1]),u(F[V+1][b]),u(F[V][b])):(u(F[V][b+1]),u(F[V+1][b+1]),u(F[V+1][b]))}}function c(x){let _=new $;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(x),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function f(){let x=new $;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let v=g(x)/2/Math.PI+.5,k=d(x)/Math.PI+.5;a.push(v,1-k)}m(),h()}function h(){for(let x=0;x<a.length;x+=6){let _=a[x+0],v=a[x+2],k=a[x+4],P=Math.max(_,v,k),F=Math.min(_,v,k);P>.9&&F<.1&&(_<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),k<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function p(x,_){let v=x*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function m(){let x=new $,_=new $,v=new $,k=new $,P=new Jt,F=new Jt,V=new Jt;for(let S=0,b=0;S<r.length;S+=9,b+=6){x.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),P.set(a[b+0],a[b+1]),F.set(a[b+2],a[b+3]),V.set(a[b+4],a[b+5]),k.copy(x).add(_).add(v).divideScalar(3);let N=g(k);y(P,b+0,x,N),y(F,b+2,_,N),y(V,b+4,v,N)}}function y(x,_,v,k){k<0&&x.x===1&&(a[_]=x.x-1),v.x===0&&v.z===0&&(a[_]=k/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Ja=class n extends gh{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},$a=class n extends ln{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],h=t,u=(e-t)/s,p=new $,m=new Jt;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let d=r+g/i*a;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,f.push(m.x,m.y)}h+=u}for(let y=0;y<s;y++){let g=y*(i+1);for(let d=0;d<i;d++){let x=d+g,_=x,v=x+i+1,k=x+i+2,P=x+1;o.push(_,v,P),o.push(v,k,P)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var qr=class n extends ln{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new $,u=new $,p=[],m=[],y=[],g=[];for(let d=0;d<=i;d++){let x=[],_=d/i,v=0;d===0&&a===0?v=.5/e:d===i&&l===Math.PI&&(v=-.5/e);for(let k=0;k<=e;k++){let P=k/e;h.x=-t*Math.cos(s+P*r)*Math.sin(a+_*o),h.y=t*Math.cos(a+_*o),h.z=t*Math.sin(s+P*r)*Math.sin(a+_*o),m.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),g.push(P+v,1-_),x.push(c++)}f.push(x)}for(let d=0;d<i;d++)for(let x=0;x<e;x++){let _=f[d][x+1],v=f[d][x],k=f[d+1][x],P=f[d+1][x+1];(d!==0||a>0)&&p.push(_,v,P),(d!==i-1||l<Math.PI)&&p.push(v,k,P)}this.setIndex(p),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var nr=class n extends ln{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],f=new $,h=new $,u=new $;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){let y=m/s*r,g=p/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(y),h.y=(t+e*Math.cos(g))*Math.sin(y),h.z=e*Math.sin(g),o.push(h.x,h.y,h.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let y=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,d=(s+1)*(p-1)+m,x=(s+1)*p+m;a.push(y,g,x),a.push(g,d,x)}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Po=class n extends ln{constructor(t=new Wr(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new $,l=new $,c=new Jt,f=new $,h=[],u=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(p,2));function y(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),x(),d()}function g(_){f=t.getPointAt(_/e,f);let v=a.normals[_],k=a.binormals[_];for(let P=0;P<=s;P++){let F=P/s*Math.PI*2,V=Math.sin(F),S=-Math.cos(F);l.x=S*v.x+V*k.x,l.y=S*v.y+V*k.y,l.z=S*v.z+V*k.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,h.push(o.x,o.y,o.z)}}function d(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let k=(s+1)*(_-1)+(v-1),P=(s+1)*_+(v-1),F=(s+1)*_+v,V=(s+1)*(_-1)+v;m.push(k,P,V),m.push(P,F,V)}}function x(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)c.x=_/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new mh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ei=class extends Ts{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ia(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Hx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Yr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xh=class extends Yr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tf,endingEnd:Tf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ef:r=t,o=2*e-i;break;case Af:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ef:a=t,l=2*i-e;break;case Af:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),y=m*m,g=y*m,d=-u*g+2*u*y-u*m,x=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,_=(-1-p)*g+(1.5+p)*y+.5*m,v=p*g-p*y;for(let k=0;k!==o;++k)r[k]=d*a[f+k]+x*a[c+k]+_*a[l+k]+v*a[h+k];return r}},yh=class extends Yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-e)/(s-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},_h=class extends Yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ia(e,this.TimeBufferType),this.values=Ia(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ia(t.times,Array),values:Ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case Wc:e=this.InterpolantFactoryMethodLinear;break;case El:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return El}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Hx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===El,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,u=h-i,p=h+i;for(let m=0;m!==i;++m){let y=e[h+m];if(y!==e[u+m]||y!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=Wc;var ir=class extends bi{constructor(t,e,i){super(t,e,i)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Fa;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var vh=class extends bi{};vh.prototype.ValueTypeName="color";var Mh=class extends bi{};Mh.prototype.ValueTypeName="number";var bh=class extends Yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)ws.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ka=class extends bi{InterpolantFactoryMethodLinear(t){return new bh(this.times,this.values,this.getValueSize(),t)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends bi{constructor(t,e,i){super(t,e,i)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Fa;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Sh=class extends bi{};Sh.prototype.ValueTypeName="vector";var wh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return m}return null}}},Gx=new wh,Th=class{constructor(t){this.manager=t!==void 0?t:Gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Th.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qa=class extends Pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Lo=class extends Qa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sc=new We,wu=new $,Tu=new $,Eh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ao,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tu),e.updateMatrixWorld(),sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ah=class extends Eh{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends Qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new Ah}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zh="\\[\\]\\.:\\/",Wx=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",Xx="[^"+zh.replace("\\.","")+"]",qx=/((?:WC+[\/:])*)/.source.replace("WC",kh),Yx=/(WCOD+)?/.source.replace("WCOD",Xx),jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),Jx=new RegExp("^"+qx+Yx+jx+Zx+"$"),$x=["material","materials","bones","map"],Ch=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wx,"")}static parseTrackName(t){let e=Jx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$x.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Ch;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uy=new Float32Array(1);var Eu=new We,Uo=class{constructor(t,e,i=0,s=1/0){this.ray=new To(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Eu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(t,e=!0,i=[]){return Rh(t,this,i,e),i.sort(Au),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Rh(t[s],this,i,e);return i.sort(Au),i}};function Au(n,t){return n.distance-t.distance}function Rh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Rh(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Oo=new $;function hi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Oo.copy(t),Oo[i]=0,Oo.normalize();let c=.5*a/(a+o),f=1-Oo.angleTo(n)/l;return Math.sign(Oo[e])===1?f*c:o/(a+o)+c+c*(1-f)}var il=class extends ai{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new $,l=new $,c=new $(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,p=f.length/6,m=new $,y=.5/s;for(let g=0,d=0;g<f.length;g+=3,d+=2)switch(o.fromArray(f,g),l.copy(o),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),f[g+0]=c.x*Math.sign(o.x)+l.x*r,f[g+1]=c.y*Math.sign(o.y)+l.y*r,f[g+2]=c.z*Math.sign(o.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/p)){case 0:m.set(1,0,0),u[d+0]=hi(m,l,"z","y",r,i),u[d+1]=1-hi(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[d+0]=1-hi(m,l,"z","y",r,i),u[d+1]=1-hi(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[d+0]=1-hi(m,l,"x","z",r,t),u[d+1]=hi(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),u[d+0]=1-hi(m,l,"x","z",r,t),u[d+1]=1-hi(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),u[d+0]=1-hi(m,l,"x","y",r,t),u[d+1]=1-hi(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[d+0]=hi(m,l,"x","y",r,t),u[d+1]=1-hi(m,l,"y","x",r,e);break}}};function Ku(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ln,c=0;for(let f=0;f<n.length;++f){let h=n[f],u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(e){let f=0,h=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+f);f+=n[u].attributes.position.count}l.setIndex(h)}for(let f in r){let h=$u(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(let f in a){let h=a[f][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<h;++u){let p=[];for(let y=0;y<a[f].length;++y)p.push(a[f][y][u]);let m=$u(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(m)}}return l}function $u(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let f=n[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let a=new t(r),o=new Gn(a,e,i),l=0;for(let c=0;c<n.length;++c){let f=n[c];if(f.isInterleavedBufferAttribute){let h=l/e;for(let u=0,p=f.count;u<p;u++)for(let m=0;m<e;m++){let y=f.getComponent(u,m);o.setComponent(u+h,m,y)}}else a.set(f.array,l);l+=f.count*e}return s!==void 0&&(o.gpuType=s),o}var Bh={sites:{wd:["Dragon Rider","RIDE A DRAGON",-99,105,36],wk:["Witch\u2019s Kitchen","MIX THREE",-137,105,0],we:["Creature Hatchery","HATCH MY MAGICAL PET",-176,105,7],ww:["Sky Whale","RIDE THE WHALE",-213,105,58],wg:["Mutation Lab","MUTATE!",-251,105,0],wb:["Magic Battle","JOIN MAGIC BATTLE",-288,105,90],wp:["Mystery Portal","SURPRISE ME!",-325,105,0],wt:["Fortune Wheel","SPIN FREE",-99,136,0],w0:["Broomstick Boutique","FLYING TOOLS",-137,136,0],w1:["Witch & Wizard Fashion","TRY ON",-176,136,0],wmc:["Magic Carpet","ALL ABOARD",-213,136,72],w3:["Mystical Accessories","ACCESSORIES & PETS",-251,136,0],w2:["Magic Wand Shop","CHOOSE WAND",-288,136,0],wcl:["Clone Factory","MAKE MINI ME",-325,136,0]},pets:["Baby Fire Dragon","Baby Ice Dragon","Rainbow Dragon","Phoenix","Unicorn","Flying Cat","Three-Eyed Monster","Mini Ghost","Crystal Fox","Magical Owl","Tiny Witch","Flying Mushroom","Golden Griffin","Celestial Rabbit","Shadow Wolf","Star Spirit"],goods:[["Golden Broomstick","Crystal Broomstick","Rainbow Broomstick","Flaming Broomstick","Ice Broomstick","Flying Vacuum Cleaner","Flying Sofa","Flying Carpet","Flying Bathtub","Giant Flying Banana"],["Witch Hat","Wizard Robe","Magical Cape","Galaxy Dress","Dark Wizard Costume","Golden Sorcerer Outfit","Crystal Crown","Moonlight Fashion","Fantasy Boots"],["Crystal Wand","Fire Wand","Rainbow Wand","Golden Wand","Giant Lollipop Wand","Moon Wand","Dragon Wand","Star Wand"],["Magical Wings","Floating Crown","Crystal Halo","Galaxy Aura","Mini Ghost","Flying Cat","Magical Butterflies","Floating Stars","Mansion Jewel","Witching Hour Halo"],["Sunburst Wings","Aurora Wings","Flame Crown","Ice Queen Tiara","Saturn Rings","Orbiting Moons","Rainbow Cape","Cherry Blossom Cape","Giant Rabbit Hood","Black Cat Ears","Royal Peacock Tail","Fiery Nine Tails","Double Rainbow","Galaxy Halo","Floating Hearts","Golden Stars","Twin Thunderbolts","Crystal Antlers","Butterfly Wings","Lunar Portal","Rose Festival Fan","Flying Lanterns","Comet Train","Emerald Dragon Tail"]],forms:["Silver Wolf","Long Dachshund","Round Corgi","Cool Black Cat","Pink Bunny","Gorilla in a Suit","Giant Goose","Capybara","Giraffe","Mini T-Rex","Running Toilet","Pearl Tea","Walking Fridge","Roast Chicken","Banana in Heels","Salmon Sushi","Sleepy Bed","Flying Potato","Office Chair","Runaway Suitcase","Nine-Tailed Fox","Solar Phoenix","Cerberus","Unicorn","Midnight Pegasus","Crystal Dragon","Six-Winged Angel","Galaxy Beast"],dest:[["Our Office",0,0],["Fun Park",-67,0],["Zoo",59,0],["Chinatown",136,8],["Riverside",0,35],["Shopping District",-136,0],["The Playground",-241.5,25.5],["Little Japan",0,118.5],["Little Taiwan",91.5,103.5]]};var ee=n=>document.getElementById(n),he=ee("world"),jt=ee("view"),Me=new Ro,ge=new As(-18.7,18.7,12.1,-12.1,.1,130),Qo=new Co({preserveDrawingBuffer:!1,alpha:!0,antialias:!0});Qo.setPixelRatio(1);he.prepend(Qo.domElement);ge.position.set(4,23,65);ge.lookAt(0,9.8,0);Me.add(new Lo(16774884,11904409,2.1));var cl=new Do(16773079,2.05);cl.position.set(-12,24,14);Me.add(cl);var Mn={},Wo={},vt=3155509,ie=12880476,dt=16773074,Tn=2647639;function Pt(n,t,e,i){let s=new _s;return n.add(s),s.position.set(t,e,i),s}function it(n,t,e,i,s,r,a,o,l=.04){let c=[s,r,a,l].join(),f=Wo[c]??=l?new il(s,r,a,1,l):new ai(s,r,a),h=Mn[o]??=new ei({color:o,roughness:.58}),u=new Be(f,h);return n.add(u),u.position.set(t,e,i),u}function ta(n,t,e){it(n,t,.32,e,.65,.64,.65,14120529,.1);for(let i=-2;i<=2;i++)it(n,t+i*.14,1.15-Math.abs(i)*.1,e,.23,1.22,.29,i%2?4356945:7577429,.1).rotation.z=-i*.34}var je=[],t2=[4624781,15962950,12934755,6522046,13539515,15054148,5535587],e2=[3744546,2104868,8275244,5518379];function n2(n,t){let e=Fs[t].special,i=3-Math.floor(t/7),s=t%7,r=-11.7+s*3.86,a=i*4.32,o=Pt(Me,r,a,1.48),l=Pt(o,0,0,0),c=Fs[t].look??t,f=e?6496412:t2[c%7],h=16775149,u=e?4661333:e2[c%4],p=Fs[je.length],m=[],y=[];for(let _ of[-1,1]){let v=Pt(l,_*.17,.6,0);m.push(v),it(v,0,-.23,0,.3,.48,.36,e?14101828:3360605),it(v,0,-.49,.04,.32,.2,.46,e?14101828:vt);let k=Pt(l,_*.41,1.12,0);y.push(k),it(k,0,-.18,0,.22,.46,.32,f,.09),it(k,0,-.46,.04,.23,.24,.27,h,.1)}if(it(l,0,.88,0,.69,.68,.46,f,.1),it(l,0,1.04,.245,.15,.18,.05,e?16766036:dt),it(l,0,1.57,0,.91,.78,.77,h,.18),it(l,0,1.93,-.03,1,.35,.87,u,.16),!e&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&je.length%2===0:c%4===2)&&it(l,0,2.18,-.14,.45,.39,.45,u,.18),!e&&(p?(p.hair?p.hair!=="short":p.gender==="F")&&je.length%2===1:c%4===3))for(let _ of[-1,1])it(l,_*.43,1.53,0,.2,.84,.66,u,.1);it(l,-.27,1.81,.34,.44,.2,.18,u,.09).rotation.z=.24,((p?p.hair?p.hair!=="short":p.gender==="F":c%3===1)||e)&&it(l,0,1.51,-.33,1,.88,.32,u,.15);let g=Pt(l,0,0,0);if(g.name="expression",e)for(let _ of[-1,1])it(l,_*.51,1.81,-.13,.33,.72,.41,16764197,.16).rotation.z=_*.34;if(e&&(it(l,0,.61,0,.9,.23,.65,7808153),it(l,.5,1.93,-.23,.35,.7,.36,u),it(l,0,1.8,.42,.14,.14,.05,16759861).rotation.z=.785),n==="Ikawa, Hanako"&&i2(l),n==="Lee, Jina"){l.userData.rabbit=!0;for(let _ of[-1,1]){let v=Pt(l,_*.23,1.98,-.06);v.rotation.z=-_*(_<0?.29:.16);let k=_<0?1.39:1.56;it(v,0,k/2,0,.44,k,.27,16775407,.13),it(v,0,k/2+.04,.135,.24,k-.29,.052,16748709,.025),it(v,0,k-.02,0,.32,.21,.235,16775407,.095)}}let d=document.createElement("button");d.className=p.manager?"tag manager":"tag",d.title=n,d.textContent=n,he.append(d);let x={root:o,body:l,legs:m,arms:y,tag:d,name:n,x:r,y:a,i:t,hero:e};x.styleIndex=c,cd(x,""),je.push(x),d.onclick=()=>ml(x)}function cd(n,t){if(n.mood===t)return;n.mood=t;let e=n.body.getObjectByName("expression");if(e.clear(),n.name==="Ikawa, Hanako"&&(e.position.z=.031,!t)){for(let r of[-1,1]){let a=(o,l,c,f,h,u)=>{let p=new Be(Wo.moonSphere,Mn[u]??=new ei({color:u}));p.position.set(o,l,c),p.scale.set(f,h,.021),e.add(p)};a(r*.172,1.59,.399,.079,.113,vt),a(r*.172,1.57,.407,.059,.082,1472393),a(r*.172-.016,1.626,.427,.025,.031,dt),a(r*.172,1.695,.392,.086,.016,vt)}for(let r of[-1,1])it(e,r*.033,1.44,.387,.078,.021,.023,9845598).rotation.z=r*.3;delete n.tag.dataset.mood;return}let i=(r,a,o,l,c=vt,f=0,h=.402)=>{let u=it(e,r,a,h,o,l,.022,c,.009);u.rotation.z=f};for(let r of[-1,1]){let a=.176*r;if(t==="laugh"||t==="cry"){for(let o of[-1,1])i(a+o*.039,1.57,.104,.039,vt,-o*.73);t==="cry"?(i(a,1.445,.067,.161,4430554,0,.41),i(a-.012,1.47,.019,.098,10152703,0,.425)):i(r*.273,1.467,.105,.039,16095885)}else if(t==="sleep")for(let o of[-1,1])i(a+o*.041,1.549,.094,.034,vt,o*.29);else{let o=t==="wow";i(a,1.567,o?.111:.074,o?.134:.104),(o||t==="smirk")&&i(a-.012,1.59,.026,.028,dt,0,.422),t==="smirk"&&i(a,1.66,.179,.046,vt,r*.41,.427),o&&i(a,1.68,.12,.027,vt,r*.14)}!n.hero&&n.styleIndex%5===1&&i(a,1.58,.25,.026,vt,0,.43)}if(t==="laugh")i(0,1.418,.277,.093),i(0,1.368,.195,.058),i(0,1.447,.23,.031,dt,0,.423),i(0,1.37,.134,.037,15692412,0,.423);else if(t==="cry")i(0,1.407,.14,.104),i(0,1.365,.2,.052),i(0,1.37,.12,.043,15235193,0,.425);else if(t==="smirk")i(.012,1.4,.205,.041,vt,.12),i(.136,1.438,.12,.04,vt,.54);else if(t==="sleep"){i(0,1.403,.084,.062);for(let r=0;r<2;r++){let a=.31+r*.092,o=1.4+r*.127;for(let l of[-1,1])i(a,o+l*.036,.086,.021,5399460,0,.45);i(a,o,.097,.023,5399460,.78,.45)}}else t==="wow"?(i(0,1.405,.134,.14),i(0,1.405,.072,.078,9977424,0,.423)):i(0,1.4,.15,.038);let s={laugh:"\u{1F604}",cry:"\u{1F62D}",smirk:"\u{1F60F}",sleep:"\u{1F634}",wow:"\u{1F632}"}[t];s?n.tag.dataset.mood=s:delete n.tag.dataset.mood}function i2(n){let o=(h,u,p,m,y,g,d,x)=>{let _=new Be(Wo.moonSphere??=new qr(1,24,16),Mn[x]??=new ei({color:x}));return _.position.set(u,p,m),_.scale.set(y,g,d),h.add(_),_};for(let h of n.children.slice(4))h.name!=="expression"&&(h.visible=!1);for(let h of[-1,1]){let u=n.children[h<0?0:2],p=n.children[h<0?1:3];u.children[0].visible=!1,u.children[1].visible=!1,o(u,0,-.17,0,.104,.25,.104,16771033);let m=Pt(u,0,0,0);m.name="moonBoot",o(u,0,-.356,0,.115,.219,.118,12851784).name="moonShaft",o(u,0,-.174,0,.12,.03,.12,dt).name="moonTrim",o(m,0,-.518,.046,.119,.086,.18,12851784),p.children.forEach(y=>y.visible=!1),o(p,0,-.16,0,.084,.23,.09,16771033),o(p,0,-.38,0,.09,.185,.089,16775925),o(p,0,-.288,0,.099,.035,.1,12851784).name="moonCuff",o(p,0,-.516,0,.085,.093,.089,dt),o(p,0,-.036,0,.136,.117,.155,16775925)}o(n,0,.946,0,.303,.38,.219,16775925),o(n,0,1.27,0,.12,.18,.12,16771033),o(n,0,.788,0,.314,.069,.235,16775925);let l=Pt(n,0,.76,0);l.name="moonSkirt";for(let h=0;h<16;h++){let u=Pt(l,0,0,0);u.rotation.y=h*Math.PI/8,o(u,0,-.15,.315,.11,.235,.067,h%2?3299504:2111881).rotation.x=-.58,o(u,0,-.31,.421,.096,.026,.056,3299504)}let c=Pt(n,0,0,0);c.name="moonBow";for(let h of[-1,1])o(c,h*.18,1.173,.147,.234,.065,.09,2111881).rotation.z=h*.46,o(c,h*.166,1.06,.224,.18,.126,.063,12851784).rotation.z=h*.31,o(c,h*.108,.939,.226,.058,.15,.037,12851784).rotation.z=h*.48,o(c,h*.232,.788,-.244,.248,.134,.093,12851784).rotation.z=h*.4;o(c,0,1.06,.286,.095,.095,.046,16763442),o(c,0,1.06,.328,.06,.06,.024,16463970);let f=Pt(n,0,0,0);f.name="moonPony",o(f,0,1.762,-.063,.535,.546,.479,16763442),o(n,0,1.636,.04,.461,.457,.407,16771033);for(let h of[-1,1]){o(f,h*.426,2.167,-.067,.205,.205,.21,16763442),o(f,h*.45,2.183,.087,.147,.147,.073,16775925),o(f,h*.45,2.183,.122,.12,.12,.065,12851784),o(f,h*.425,2.23,.183,.036,.036,.016,dt);let u=[[.46,2.15,-.18],[.59,1.89,-.29],[.65,1.26,-.32],[.831,.61,-.31],[.82,.32,-.21],[.684,.263,-.157],[.625,.368,-.143]];for(let p of[0,1]){let m=new Di(u.map(([y,g,d])=>new $(y*h,g,d+p*.074)));f.add(new Be(new Po(m,32,p?.022:.083,10,!1),Mn[p?dt:16763442]))}o(f,h*.418,1.774,.16,.1,.32,.132,16763442).rotation.z=h*.17,o(n,h*.45,1.366,.173,.043,.084,.044,16763442),o(f,h*.222,1.996,.28,.26,.142,.136,16763442).rotation.z=-h*.56,o(f,h*.11,2.021,.316,.084,.175,.109,16763442).rotation.z=h*.54,o(f,h*.15,1.817,.391,.167,.025,.022,16763442).rotation.z=h*.32,o(n,h*.284,1.483,.354,.063,.03,.022,16621985)}o(f,0,1.784,.425,.046,.059,.025,12851784)}var nf=[["Reception",0,17],["Member Services",-14,0],["Coffee corner",-22,-16],["Meeting room",21,-15],["Lounge",-20,14],["Garden",21,14],["Event space",12,1],["Games",-3,-15],["Studio",24,0]],sf=[["bar",-23,-18],["table",-23,-11],["table",21,-14],["table",24,0],["sofa",-21,11],["sofa",-21,17],["low",-21,14],["bar",0,17],["sofa",21,13],["game",-4,-15],["low",11,2],...[-17,-10,-3].flatMap(n=>[-4,4].map(t=>["desk",n,t])),...[[-27,-18],[-17,-18],[5,-18],[14,-18],[27,-18],[-27,4],[-26,11],[-16,17],[16,16],[26,17],[25,10],[18,11],[27,-5],[8,18],[-7,18]].map(([n,t])=>["plant",n,t])],Ft=(...n)=>it(Me,...n),hd=[],cr=7830629,ze=8465213;ge.far=300;ge.position.set(0,136,180);ge.lookAt(0,1,0);Object.assign(ge,{left:-34,right:34,top:16,bottom:-18});ge.updateProjectionMatrix();ge.updateMatrixWorld();function di(n,t,e){let i=new $(n,t,e).project(ge);return[(i.x+1)*50,(1-i.y)*50]}function jn(n,t,e,i){let[s,r]=di(t,e,i);n.style.left=s+"%",n.style.top=r+"%"}function ve(n,t,e,i){hd.push([n,t,e/2,i/2])}Ft(0,-.5,4,68,1,56,ie);for(let n=0;n<48;n++)Ft(0,0,n-23.5,60,.05,.995,[15058337,15322025,14860183][n%3],0);var hl=+new Intl.DateTimeFormat("en-GB",{hour:"2-digit",timeZone:"Asia/Bangkok"}).format(new Date),ol=hl>=19||hl<6;Ft(0,2,-22,68,5,.5,5652531);for(let n=-32.5;n<34;n+=5){Ft(n,2.45,-21.65,4.8,4.3,.15,ol?3422538:hl>16?15907988:12048860);for(let t=-3;t<4;t++){let e=.8+Math.abs(Math.sin(n*t+3))*1.7;Ft(n+t*.67,.35+e/2,-21.52,.62,e,.1,ol?1646647:8625052),ol&&Ft(n+t*.67,.96,-21.44,.23,.14,.03,16768645)}Ft(n,2.4,-21.3,.09,4.35,.12,dt)}for(let[n,t,e,i,s]of[[-21,14,13,10,11959653],[21,14,14,11,10396808],[21,-14,14,11,12036759],[11,2,10,9,13547677],[-4,-15,11,9,10989210],[0,17,12,6,12021090]])Ft(n,.04,t,e,.06,i,s);for(let[n,t,e,i]of[[14,-15,.3,11],[23,-8,10,.3],[19,0,.3,7],[-16,-17,.3,7],[21,5,4,.3]]){ve(n,t,e,i),Ft(n,.4,t,e,.8,i,8675661),Ft(n,.85,t,e+.15,.12,i+.15,dt);for(let s=-4;s<=4;s+=2)Ft(n+(e>i?s:0),1.15,t+(e<i?s:0),.65,.58,.6,cr,.19)}for(let[n,t,e]of sf){if(n==="plant"){ta(Me,t,e),ve(t,e,1.6,1);continue}if(n==="sofa"){ve(t,e,7,1.5),Ft(t,.45,e,7,.85,1.5,cr,.18),Ft(t,1,e-.65,7,1,.4,5398343,.18);for(let a of[-2.25,0,2.25])Ft(t+a,.89,e,2.18,.2,1.1,11317913,.09);continue}let i={desk:4,bar:8,game:5,low:4,table:6}[n],s=n==="low"?.55:1.1,r=n==="desk"?1.5:2.4;if(ve(t,e,i,r),Ft(t,s/2,e,i-.4,s,r-.4,9856843),Ft(t,s,e,i,.19,r,n==="game"?4354916:dt,.1),n==="bar"){Ft(t,.6,e+1.04,i-.6,.78,.09,ze);for(let a of[-2.5,2.5])Ft(t+a,1.6,e,.85,1,.7,vt)}if(n==="desk")for(let a of[-1,1])Ft(t+a,1.6,e-.3,1.1,.83,.15,vt),Ft(t+a,1.6,e-.2,.94,.66,.05,7377561),Ft(t+a,1.23,e+.35,.84,.06,.35,7624518);if(n==="game"&&Ft(t,1.36,e,.08,.5,r,dt),n==="table")for(let a of[-2,0,2])for(let o of[-1,1])Ft(t+a,.44,e+o*1.9,1,.85,1,cr,.13),ve(t+a,e+o*1.9,1,1)}for(let[n,t,e]of nf){let i=add(he,"span",n,"zone");jn(i,t,.15,e+2.2)}for(let[n,t,e]of sf){if(n==="bar"){for(let i of[-1.1,-.55,0,.55,1.1])Ft(t+i,1.36,e+.42,.33,.36,.33,i===0?ze:14996933,.08);for(let i of[-2.5,2.5])Ft(t+i,1.78,e+.38,.65,.1,.08,13545340),Ft(t+i,1.47,e+.38,.42,.23,.07,11451066)}if(n==="table"||n==="low"){let i=n==="low"?.55:1.1;Ft(t,i+.32,e,.58,.54,.58,12547666,.12);for(let s of[-1,0,1])Ft(t+s*.27,i+.71,e,.34,.53,.35,6846289,.13)}if(n==="sofa")for(let i of[-3,3])Ft(t+i,1.15,e,.49,.54,1.42,5594951,.13),Ft(t+i*.76,1.29,e-.2,.8,.75,.39,i>0?ze:dt,.13).rotation.z=i*.08;if(n==="game"){for(let i of[-1,1])Ft(t+i*1.7,1.24,e+.4,.58,.09,.47,i>0?ze:dt,.04);Ft(t+.87,1.29,e-.41,.21,.21,.21,dt,.1)}}for(let n of[-27,-11,8,27])Ft(n,3.22,-21,.13,2.9,.13,vt),Ft(n,1.88,-21,.98,.58,.98,12422231,.14),Ft(n,1.53,-21,.58,.19,.58,16768660);for(let n of[17,21,25])for(let t of[16,18])Ft(n,.072,t,2.65,.01,1.15,14010285,0);function oo(n){n.updateWorldMatrix(!0,!0);let t=new Map,e=[];n.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrixWorld),t.has(i.material)||t.set(i.material,[]),t.get(i.material).push(s),e.push(i)}),e.forEach(i=>i.removeFromParent()),t.forEach((i,s)=>{n.add(new Be(Ku(i),s)),i.forEach(r=>r.dispose())})}oo(Me);function s2(){let n=document.createElement("canvas");n.width=2048,n.height=1536;let t=n.getContext("2d");t.fillStyle="#957153",t.fillRect(0,0,n.width,n.height);let e=99,i=()=>(e=e*16807%2147483647)/2147483647;t.translate(1024,768),t.rotate(Math.PI/4);function s(o,l,c){t.save(),t.translate(o,l),c&&t.rotate(Math.PI/2),t.fillStyle=["#cb9f76","#c89c73","#d1aa82","#cfa47c","#c19770","#d2a67d"][Math.floor(i()*6)],t.fillRect(0,0,95.4,23.4);for(let f=0;f<6;f++)t.fillStyle="rgba(98,61,31,.07)",t.fillRect(i()*35,i()*23,35+i()*26,.8);t.restore()}for(let o=-72;o<72;o++)for(let l=-20;l<=20;l++){let c=o*24+l*96,f=o*24-l*96;s(c,f,!1),s(c+120,f-72,!0)}let r=new Hr(n);r.colorSpace=Rn;let a=new Be(new Es(68,56),new ei({map:r,roughness:.92}));a.rotation.x=-Math.PI/2,a.position.z=4,a.position.y=.03,Me.add(a)}s2();function Xo(n,t,e,i,s,r,a,o){let l=new Be(new ai(i,s,r),new On({color:a,transparent:!0,opacity:o,depthWrite:!1}));return l.position.set(n,t,e),Me.add(l),l}for(let n of[14,19]){let t=n===14?-15:0,e=n===14?11:7;Xo(n,2,t,.11,2.52,e,13035496,.32),Ft(n,3.24,t,.13,.13,e,vt);for(let i of[-.5,0,.5])Ft(n,2,t+e*i,.12,2.52,.1,vt)}for(let n of[18,23,28])Ft(n,1.9,-8,.11,2.25,.12,vt);Ft(23,3,-8,10,.12,.1,vt);Xo(23,2,-8,10,2,.12,13166055,.24);for(let n of[-27.6,-18,-12.8,14.8,27.5])for(let t of[10,17])if(!(Math.abs(n)<16&&t===10)){Ft(n,.61,t,1.25,1.2,1.25,9132352,.23),ve(n,t,1.45,1.45);for(let e=-3;e<=3;e++)Ft(n+.25*e,1.9+.66*Math.cos(e*.6),t+.32*Math.sin(e),.48,1.8,.46,[4678980,6849624,3692088][(e+3)%3],.2).rotation.z=-e*.34}for(let n of[-11,9]){Ft(n,1.45,-20,5.7,2.9,.7,5780774),ve(n,-20,5.7,.7);for(let t=0;t<3;t++){Ft(n,t*.87+.24,-19.55,5.7,.13,.68,ie);for(let e=0;e<16;e++)e%6!==0&&Ft(n-2.4+e*.32,.62+t*.87,-19.5,.27,.56+.16*Math.sin(e+t),.4,[dt,ze,cr,9661772][(e+t)%4])}}for(let n of[8,14])Ft(n,.52,5,1.8,.96,1.7,ze,.19),Ft(n,1,4.38,1.8,1.45,.46,ze,.19),ve(n,5,1.8,1.8);Ft(0,1.35,14,7.7,2.65,.4,6702385);ve(0,14,7.7,.4);for(let n=-18;n<=18;n++)Ft(n*.2,1.35,14.23,.11,2.64,.09,9857868);Ft(0,.69,17,8.2,1.3,2.42,14997695,.11);var r2=add(he,"span","ODD.","mark");jn(r2,0,1.9,14.4);for(let n of[-1,1])Ft(n*.38,1.33,17,.02,.05,2.32,12034188);for(let n=0;n<5;n++)Ft(-25+n*.43,1.34,-18.5,.37,.25,.35,12416576,.12);Ft(-23,1.35,11,1.16,.66,.81,13533501,.24);Ft(-22.38,1.51,11,.69,.59,.59,15115105,.16);for(let n of[-1,1])Ft(-22.38+n*.22,1.85,11,.17,.22,.2,14190916),Ft(-22.38+n*.14,1.54,11.31,.12,.03,.02,vt);var o2=()=>{let n=new Date(Date.now()+252e5);return n.getUTCHours()*60+n.getUTCMinutes()},fd=[];for(let n=-27.5;n<30;n+=5){let t=Xo(n,.087,-15.5,4.6,.008,11,16768938,.19);t.geometry.applyMatrix4(new We().makeShear(0,0,0,0,.29,0)),fd.push(t);for(let e of[-2,0,2])Xo(n+e,.094,-15.5,.075,.008,11,5652012,.16).geometry.applyMatrix4(new We().makeShear(0,0,0,0,.29,0))}function ud(){let n=o2(),t=n<360||n>=1320?4:n<660?0:n<960?1:n<1110?2:3;cl.color.set([16770238,16774367,16759425,16762249,12176127][t]),cl.intensity=[1.87,1.95,2.1,1.33,1.03][t],Mn[ol?3422538:hl>16?15907988:12048860].color.set([14735817,11655135,15904633,4341842,1647678][t]),fd.forEach(e=>e.material.opacity=[.22,.15,.29,.025,0][t])}ud();setInterval(ud,6e4);var Qr=Pt(Me,-36,1.65,-21.05);for(let n=0;n<3;n++){let t=n*4.7;it(Qr,t,0,0,4.55,1,.4,dt,.12),it(Qr,t,-.28,.22,4.48,.14,.06,ze);for(let e=-2;e<=2;e++)it(Qr,t+e*.81,.15,.23,.64,.41,.08,2504e3)}var pi=0,a2=Array.from({length:4},()=>Xo(-23,2,-18,.14,.18,.14,16777215,.55));function l2(n){pi+=n,Qr.position.x=-39+pi%42*3.8,Qr.visible=Qr.position.x<35,a2.forEach((t,e)=>{let i=(pi*.55+e/4)%1;t.position.set(-23+.17*Math.sin(i*7),1.57+i*1.38,-17.6),t.material.opacity=.64*(1-i)})}var dd=[-25.5,-19.5,-13.5].map(n=>({x:n,z:24.5,kind:"sleep"}));Ft(-19.5,.05,24.5,19,.07,7.7,10201491);for(let{x:n,z:t}of dd)Ft(n,.48,t,3.4,.8,5,7820096,.16),Ft(n,.98,t,3.28,.43,4.9,16642520,.18),Ft(n,1.15,t-2.4,3.5,1.9,.35,6965561,.1),Ft(n,1.27,t-1.5,2.55,.32,1.05,dt,.15),Ft(n,1.24,t+.8,3.42,.25,3,6522493,.12),Ft(n,1.39,t+1.8,3.43,.09,.25,dt),ve(n,t,3.4,5);Ft(19,.05,24.5,19,.07,8.4,ze);for(let n=-3;n<=3;n++)for(let t=0;t<3;t++)Ft(19+n*1.85,.1,22+t*2,1.8,.04,1.95,[11826536,9656160,14001011][(n+t+3)%3]);for(let n of[11,27]){Ft(n,1.29,22,1.7,2.48,1.2,vt,.14),ve(n,22,1.7,1.2);for(let t of[.78,1.85])Ft(n,t,22.63,1,.9,.14,12953461,.4),Ft(n,t,22.73,.56,.54,.13,vt,.22)}for(let n of[-30,30])for(let t of[-16,-6,16,25])ta(Me,n,t),ve(n,t,1.6,1.5);for(let n of[-5,5])Ft(n,.56,25,7,1.08,1.85,ie),Ft(n,1.14,25,7.2,.16,2,dt),ve(n,25,7.2,2);var pd=[["Nap room",-19.5,24.5],["Music lounge",19,24.5]];for(let[n,t,e]of pd)jn(add(he,"span",n,"zone"),t,.15,28.2);nf.push(...pd);var un=null,Xn=null,fl=n=>Math.round(n/68),Yn=Pt(Me,0,0,0),J=(...n)=>it(Yn,...n),Nt=14918461,Le=12142661,Ei=3573386,rf=9940601,c2=5023929,ao=[...he.querySelectorAll(".zone,.mark")].map(n=>({node:n,x:parseFloat(n.style.left)*.68-34,y:1+(16-parseFloat(n.style.top)*.34)/.8,z:0})),ea=[],Hi=[],ke=Math.PI*2;function de(n,t,e,i=.3,s){let r=add(he,s?"button":"span",n,s?"gate":"zone");s&&(r.onclick=s),ao.push({node:r,x:t,z:e,y:i,zone:fl(t)})}function dn(n,t,e,i,s){let r=e.clone().sub(t);it(n,...t.clone().lerp(e,.5).toArray(),i,r.length(),i,s,0).quaternion.setFromUnitVectors(new $(0,1,0),r.normalize())}function rn(n,t,e=3){J(n,e*.45,t,.57,e,.57,8409142),J(n,e,t,2.55,2.2,2.48,5339221,.4),J(n-.28,e+1,t,1.87,1.7,1.8,7575127,.3),ve(n,t,1.8,1.8)}function h2(n,t,e,i){J(n,.075,t,e+.8,.18,i+.8,dt),J(n,.18,t,e,.13,i,c2),ve(n,t,e,i)}function dr(n,t,e,i,s=.55){ea.push({kind:n,g:t,x:e,z:i,h:s})}for(let n of[-1,1]){let t=n*68;J(t,-.5,3,68,1,56,n<0?11452039:rf),J(t,.03,0,68,.09,5.4,15521453),J(t,.03,3,5.6,.1,54,15521453);for(let e=-31;e<33;e+=3)J(t+e,.09,0,2.85,.04,4.25,16113594);for(let e of n>0?[-20,-13,-7]:[-20,-13,-7,7,14,22])rn(t+n*29,e,2.8+Math.cos(e));for(let e of n>0?[-16,-10]:[-16,-10,10,18,24])rn(t-n*29,e);for(let e of[-24,-10,10,24])J(t+e,1.6,-2.8,.16,3.2,.16,vt),J(t+e,3.35,-2.8,.67,.86,.67,16768907,.17),J(t+e,3.86,-2.8,.89,.17,.89,vt)}de("\u2190 Fun Park",-30,1,4.8,()=>wn(-1));de("Zoo \u2192",30,1,4.8,()=>wn(1));de("Office \u2192",-38,1,4.8,()=>wn(0));de("\u2190 Office",38,1,4.8,()=>wn(0));var Kt=(...n)=>new $(...n),is=Pt(Me,-84,12,-5);for(let n of[-1,1])dn(Yn,Kt(-84+n*6,0,-7),Kt(-84,12,-6),.56,Ei),dn(is,Kt(0,0,-.6),Kt(n*5,-9,-.6),.24,Nt),it(is,n*5.85,-8.85,0,2.4,1.67,2.8,ze).rotation.z=n*.56,it(is,n*6.7,-7.25,0,.18,2.2,.19,ie),it(is,n*6.7+.67,-6.5,0,1.38,.83,.11,Le);it(is,0,-9.64,0,11,1.42,3,8864563);it(is,0,-9.24,1.51,11,.22,.12,Nt);for(let n=-2;n<=2;n++)it(is,n*2,-9.77,1.55,.64,.64,.12,vt,.22),dr("ship",Pt(is,n*2,-8.91,.7),-84+n*2,1.5,.1);Hi.push(n=>is.rotation.z=.89*Math.sin(n*.89));ve(-84,-6,23,7);de("Pirate Ship",-84,2);for(let n of[-95,-90,-85,-80,-75,-70])rn(n,-17,2.2);var ul=n=>Kt(-52+11*Math.cos(n),1.55+(1-Math.sin(n))*(2.1+1.4*Math.cos(n*3)),-8+6*Math.sin(n));for(let n=0;n<100;n++){let t=ul(n*ke/100),e=ul((n+1)*ke/100);dn(Yn,t,e,.45,Le),n%5===0&&(dn(Yn,Kt(t.x,0,t.z),t,.32,Ei),ve(t.x,t.z,.65,.65))}ve(-52,-8,22,11);J(-52,.04,-8,22,.08,11,8231527);for(let n=0;n<4;n++){let t=Pt(Me,0,0,0);it(t,0,.65,0,1.82,.96,1.88,n%2?Nt:Le),it(t,0,1.12,-.63,1.82,.67,.34,dt),Hi.push(e=>{let i=1.6+e*.48-n*.265,s=ul(i);t.position.copy(s),t.lookAt(ul(i+.03))}),(n%2===0||n===3)&&dr("coaster",t,-51+n*2,1.5,1.27)}de("Roller coaster",-51,2);for(let n of[-58,-52,-46])rn(n,-9,2),rn(n+1.5,-6,1.6);for(let n=0;n<12;n++){let t=-28+n*5;for(let e of[-68,68]){J(t+e,.42,-21,4.97,.84,1,6916181);for(let i=-1;i<2;i++)J(t+e+i,.97,-21,.42,.42,.45,[dt,Le,Nt][(n+i+3)%3])}}J(-83,.01,16,23,.16,19,14267273);h2(-83,16,18,13);for(let n of[-88,-83,-78])J(n,.27,16,.11,.04,12,15918778);for(let n=0;n<3;n++){let t=Pt(Me,0,0,0);for(let e of[-1,1])it(t,e*.91,0,0,.53,.05,.12,13102830);Hi.push(e=>t.position.set(-89+n*6,.32,16+4.8*Math.sin(e*.54+n))),dr("pool",t,-90+n*6,7.5,.08)}for(let n of[-92,-85,-78])J(n,1.62,25,.19,3.2,.19,dt),J(n,3.19,25,4,.45,3.6,Le),J(n,3.56,25,2.6,.37,2.2,dt),J(n,3.9,25,1.35,.34,1.2,Le),J(n+2,.36,25,1.7,.45,3.6,dt),J(n+2,.9,23.61,1.7,.32,1.75,Ei).rotation.x=.74,J(n+2,.63,25.5,1.55,.12,2.3,Ei),ve(n+1,25,3,3);de("Swimming Pool",-84,23);J(-53,.17,15,20,.34,14,7572625);ve(-53,15,20,14);for(let n=0;n<10;n++)for(let t of[-1,1])J(-62+n*2,.51,15+t*7,1.98,.68,.65,n%2?Le:dt);for(let n=0;n<5;n++){let t=Pt(Me,0,0,0),e=[Le,Ei,Nt,ze,Tn][n];it(t,0,.24,0,3.48,.53,2.64,vt,.24),it(t,0,.66,0,3.12,.69,2.38,e,.28),it(t,0,1,-.8,1.73,.87,.38,dt),it(t,0,1.16,.75,1,.18,.39,vt),Hi.push(i=>{let s=i*.48+n*ke/5;t.position.set(-53+7*Math.cos(s),.37,15+4*Math.sin(s)+.45*Math.cos(s*4)),t.rotation.y=.48*Math.sin(s)}),dr("cars",t,-60+n*3,6,1)}de("Bumper Cars",-53,23);for(let n of[-65,-40,-62,-45])rn(n,24);for(let n of[46,56,68,78,90]){rn(n,-19,3.4),rn(n+1.5,-16,2.4);for(let t of[-3,6])if(!(n===68&&t===6)){J(n,.71,t,5,1.2,1.14,9526072),J(n,1.45,t-.61,5,.92,.25,8474935),ve(n,t,5,1.2);for(let e of[-1.4,1.4])ea.push({kind:"bench",x:n+e,z:t+2,bench:[n+e,t+.35]})}}for(let[n,t,e,i,s]of[[52,-11,18,11,12241032],[78,-11,17,10,13155718],[54,17,19,12,8693095],[84,17,21,12,7384496]]){ve(n,t,e,i);for(let r=-i/2;r<=i/2;r++){let a=e*Math.sqrt(1-(r/(i*.58))**2);J(n,.09,t+r,a,.17,1.1,s,0);for(let o of[-1,1])J(n+o*a/2,.27,t+r,1,.5+.24*Math.cos(r),1.2,r%3?7636823:11314315,.18)}for(let r of[-1,1])rn(n+r*e*.42,t-4,3),ta(Yn,n+r*4,t+5)}for(let n=0;n<28;n++){let t=40+n*2;J(t,.065,8.8+.73*Math.sin(n*.5),2.3,.09,2.5,15125660),J(t,.065,25+.8*Math.sin(n*.5),2.3,.09,2.6,15125660)}for(let n of[43,63,74,96])for(let t of[11,23])rn(n,t,2.35);for(let n=0;n<9;n++)J(84,.28,13+n,3,.32,.94,ie);for(let n of[82.5,85.5])J(n,1,17,.16,.15,9,dt);function of(n,t,e,i){ve(n,t,5,3),J(n,.62,t,5,1.25,2.8,ie);for(let s of[-2,2])J(n+s,2,t,.18,3,.18,dt);for(let s=-3;s<=3;s++)J(n+s*.82,3.42,t,.83,.4,3.55,s%2?i:dt).rotation.x=.18;for(let s=-2;s<=2;s++)J(n+s*.66,1.6,t,.52,.69,.48,s%2?Nt:dt);de(e,n,t+1.6)}of(54,14,"Pet caf\xE9",Ei);of(-62,26,"Popcorn",Le);of(-42,20,"Gelato",Ei);J(-51,.32,-.7,10,.62,1.65,ie);for(let n of[-1,1])J(-92+n*.74,.68,10,.11,1.3,.14,dt);for(let n=0;n<16;n++)J(-91+n%5*3.8,.27,11+n*7%11,1.13,.04,.13,10410976);function gi(n,t,e,i,s){let r=Pt(Me,n,0,t),a=e==="giraffe",o=e==="cat",l=e==="dog",c=e==="elephant",f=a?3.5:c?2.6:1.35;r.scale.setScalar(s);let h=(...x)=>it(r,...x),u=[],p=e==="zebra",m=e==="rabbit";if(p)for(let x=-2;x<=2;x++)for(let _ of[-1,1])h(x*.54,f,_*.78,.2,1.5,.06,vt).rotation.z=x*.1;h(0,f,0,2.9,1.62,1.54,i,.22);for(let x of[-1,1])for(let _ of[-1,1]){let v=Pt(r,x*.97,f,_*.48);u.push([v,x*_]),it(v,0,-f/2,0,c?.78:.42,f,c?.72:.42,i)}let y=a?f+4:f+1;if(a){h(1.04,f+2,0,.91,4,.93,i);for(let x=0;x<5;x++)h(1.04,f+.75*x,.48,.48,.39,.07,9520423);for(let x of[-1,0,1])h(x*.78,f,.8,.52,.68,.08,9851682)}h(1.32,y,0,1.73,1.54,1.68,i,.16),h(2.1,y-.32,.14,.8,.68,1.19,c?i:dt);for(let x of[-1,1])h(1.69,y+.16,x*.851,.21,.24,.07,vt),h(1.02,y+(m?1.4:o?.99:l?.06:c?0:.89),x*.72,c?1.2:.55,c?1.65:m?1.9:l?1.36:.65,.46,l?5453867:i),a&&h(1.4,y+1,x*.4,.16,.65,.17,8799526);let g;c?g=h(2.4,y-1.12,0,.49,2.33,.65,i,.14):h(2.54,y-.18,0,.16,.23,.34,vt);let d=h(-1.69,f+.45,0,.32,1.72,.33,i);d.rotation.z=.65,Hi.push(x=>{let _=x*.21+n,v=Math.cos(_),k=Math.abs(v);if(r.position.x=n+Math.sin(_)*1.68,r.position.z=t+.7*Math.cos(_),r.position.y=.18+k*Math.abs(Math.sin(x*3))*(m?.22:.035),r.rotation.y=-Math.atan2(-.7*Math.sin(_),1.68*v),l){let P=x*.027,F=Math.cos(P);r.position.set(96*Math.sin(P),.14,1.07*Math.sin(6*P)),r.position.y=ui(r.position.x,r.position.z)+.06,r.rotation.y=F>0?0:Math.PI,k=Math.abs(F)}d.rotation.x=.62*Math.sin(x*3+n),g&&(g.rotation.z=.22*Math.sin(x*1.7));for(let[P,F]of u)P.rotation.z=F*k*.29*Math.sin(x*3+n)})}gi(49,-10,"giraffe",14984774,.65);gi(55,-10,"giraffe",16039012,.48);gi(76,-11,"elephant",8885395,.74);gi(82,-9,"zebra",dt,.57);gi(0,0,"dog",12287046,.155);gi(55,19,"cat",15575632,.15);gi(59,17,"rabbit",dt,.108);for(let n=0;n<7;n++){let t=Pt(Me,0,.18,0),e=n<3,i=e?15044227:dt,s=e?1.4:.41;if(it(t,0,s*.46,0,.78,.4,.47,i),it(t,.28,s*.71,0,.14,s*.6,.16,i),it(t,.29,s,0,.34,.31,.34,i),it(t,.54,s,0,.25,.12,.21,e?vt:Nt),e)for(let r of[-1,1])it(t,r*.14,.29,0,.05,.58,.05,Le);Hi.push(r=>{t.position.x=(e?79:89)+1.6*Math.sin(r*.35+n),t.position.z=14+n%4*2+Math.cos(r*.35+n),t.rotation.y=r*.35+n})}gi(57,-13,"zebra",dt,.41);gi(78,-8,"elephant",10398381,.39);gi(51,20,"rabbit",13152412,.14);gi(58,20,"cat",6840664,.16);gi(51,-8,"giraffe",16039522,.36);de("Giraffes",52,-5);de("Savanna",78,-5);de("Flamingo pond",84,23);function f2(n){return 2.12*Math.sin((n-41)*.116)+.64*Math.sin((n-51)*.218)}function Us(n){return 45+f2(n)}function cs(n){return Us(n)-6.2}for(let n=0;n<544;n++){let t=-101.75+n*.5,e=Us(t);J(t,.095,e,.51,.16,12.5,4751237),J(t,.187,e-.45,.52,.025,8.5,4224638),J(t,.21,e-6.34,.52,.44,.46,12424808),J(t,.095,e-7.65,.52,.17,2.28,14928545),J(t,.14,e+6.23,.52,.32,.4,14992792);for(let i of[-4.8,4.85])J(t,.206,e+i,.51,.02,.14,6789018);if(n%3===0){let i=n*7.21%10-5;J(t,.221,e+i,1.15,.025,.1,9615795).rotation.y=-.16*Math.cos(t*.116)}}for(let n=-101;n<130;n+=1.5)Math.abs(n-13.5)>3.2&&ve(n,cs(n)+9,1.55,18);for(let n of[-76,-34,0,35,73,116]){let t=cs(n);J(n,.18,(t+29)/2,2.4,.12,t-29,14599067),J(n,.37,t+1,4.3,.49,3.36,ie);for(let e of[-1.75,1.75])J(n+e,.93,t+2.35,.33,1.47,.33,vt),J(n+e,1.69,t+2.35,.38,.19,.38,dt)}for(let n of[-94,-63,-43,-18,-6,6,22,44,63,86,97]){let t=cs(n)-.48;J(n,1.55,t,.16,3,.16,vt),J(n,3.07,t,.64,.79,.64,16766871,.16),J(n,3.53,t,.9,.19,.9,vt),ve(n,t,.2,.2)}for(let n=0;n<5;n++){let t=Pt(Me,0,0,0);it(t,0,.51,0,7.4,.72,1.92,9519404),it(t,0,.9,0,7.55,.14,1.97,Nt);for(let e of[-1,1])it(t,e*4,.89,0,1.44,.45,1.6,ie).rotation.z=.41*e,it(t,e*2.4,1.84,-.66,.12,2,.12,dt);it(t,0,2.99,-.68,5.75,.2,1.45,n?Le:Ei);for(let e of[-1,1])it(t,-5.3,.11,e*1.24,3,.06,.13,12900812).rotation.y=e*.24;Hi.push(e=>{let i=e*.076+1.15+n*Math.PI,s=n===4?116+11*Math.sin(i):(n-1.5)*48+20*Math.sin(i),r=Us(s)+2.38*Math.cos(i);t.position.set(s,.17+.08*Math.cos(e*2),r),t.rotation.y=-Math.atan2((Us(s+.1)-Us(s-.1))*5*20*Math.cos(i)-2.38*Math.sin(i),20*Math.cos(i))});for(let e of[-1,1])dr("boat",Pt(t,e*1.26,1,.52),[-76,-34,0,73,116][n]+e*1.5,cs([-76,-34,0,73,116][n])-1.7,.21)}de("Chao Phraya",0,39);de("\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32",-10,46,.6);function u2(n,t,e){let i=e?19:19.35;if(J(n,.56,t,6.5,1.12,4.4,14010805),ve(n,t,6.5,4.4),e){J(n,9.6,t,3.28,18.4,3.2,4217961);for(let s=0;s<26;s++){let r=1+s*.68;for(let a=0;a<4;a++)for(let o=0;o<8;o++){let l=(o+8*a-s*1.56+64)%32,c=l<5+s%3||l>30,f=a*Math.PI/2,h=(o-3.5)*.56,u=c?1.64:2.18,p=c?s%3===0?11716813:4810617:[8232102,7573656,9547187,10598332][(o+Math.floor(s/6))%4],m=J(n+h*Math.cos(f)+u*Math.sin(f),r,t+u*Math.cos(f)-h*Math.sin(f),.548,.65,.38,p,0);m.rotation.y=f,c&&s%2===0&&J(m.position.x,r-.29,m.position.z,.69,.08,.68,dt,0)}}J(n,18.68,t,4.52,.46,4.49,13226956),J(n-.78,19.35,t-.44,2.79,.93,2.92,7441302)}}u2(19,71,!0);de("King Power Mahanakhon",19,74,1.5);J(0,-.6,51,204,1.18,48,9611126);J(0,.02,32,204,.06,4,14863007);for(let n=-99;n<100;n+=5)Math.abs(n%17)>4&&Math.abs(n-13.5)>4&&rn(n,57+Math.sin(n)*2,2+Math.cos(n)),Math.abs(n%12)>4&&Math.abs(Math.abs(n)-34)>5&&rn(n,29,2);for(let n of[-90,-74,-55,-36,36,56,75,91])for(let t=-2;t<=2;t++){let e=3+Math.abs(Math.sin(n+t))*6,i=n+t*3.2;J(i,e/2,68,3,e,5,t%2?10713697:13416084);for(let s=1;s<e;s++)J(i,s,70.55,2.44,.44,.12,s%3?5335664:14728580)}for(let n=0;n<6;n++)J(-14+n*.28,1+n*1.22,65,20-n*1.4,1.22,8,5536130),J(-14+n*.28,1.57+n*1.22,65,21-n*1.4,.24,8.6,dt);de("ICONSIAM",-14,71);for(let n of[-35,-33]){dn(Yn,Kt(n,.2,34),Kt(n,.2,56),.75,ie),dn(Yn,Kt(n,0,54),Kt(-34,15,54),.47,dt);for(let t=0;t<8;t++)dn(Yn,Kt(-34,15-t*.5,54),Kt(n,.55,35+2*t),.092,Nt)}de("Rama VIII Bridge",-34,56);function Yh(n,t,e){let i=0;for(let s=0;s<17;s++){let r=(s<4?6.2-s*.48:4.6*Math.pow((17-s)/13,.8))*e,a=(s<4?.67:.84)*e,o=J(n,i+a/2,t,r,a,r,s%4===1?14722390:16773327);if(o.rotation.y=Math.PI/4,J(n,i+a,t,r*.84,.16*e,r*.84,s%3?16044954:9855554),s<12)for(let l of[-1,1])J(n+l*r*.28,i+a*.5,t+r*.42,.26*e,.44*e,.29*e,s%2?4691854:10765362);i+=a}J(n,i+1.25*e,t,.21*e,3*e,.21*e,Nt)}J(0,.28,68,22,.66,9,dt);Yh(0,67,1.12);for(let n of[-1,1])Yh(n*5.7,68,.6),Yh(n*9,68,.38);de("Wat Arun \xB7 \u0E27\u0E31\u0E14\u0E2D\u0E23\u0E38\u0E13",0,73,1.8);J(136,-.55,25,68,1.1,100,11241584);J(136,.025,0,68,.06,7.6,4408909);for(let n=-3;n<=3;n++)J(136,.085,n,3.8,.05,.52,dt);for(let n=103;n<170;n+=2){for(let t of[-1,1])J(n,.11,t*3.84,2,.21,.35,n%4===1?Le:dt),J(n,.074,t*4.48,1.92,.09,.8,14404014);n%4===1&&J(n,.07,0,2,.04,.12,16761684)}function _l(n,t,e){J(n,t,e,.78,1,.77,15021856,.24);for(let i of[-1,1])J(n,t+i*.5,e,.43,.13,.4,Nt);J(n,t-.76,e,.11,.45,.11,Nt)}function fn(n,t,e,i,s,r,a,o,l){let c=document.createElement("canvas");c.width=Math.ceil(s*70),c.height=Math.ceil(r*70);let f=c.getContext("2d"),h=c.width,u=c.height;f.fillStyle=o,f.fillRect(0,0,h,u),f.strokeStyle=l,f.lineWidth=4,f.strokeRect(6,6,h-12,u-12),f.textAlign="center",f.textBaseline="middle",f.fillStyle=f.shadowColor=l,f.shadowBlur=5,a.forEach((y,g)=>{f.font="bold "+Math.min(u/a.length*.77,h*.75)+'px "Leelawadee UI","Microsoft JhengHei",sans-serif',f.fillText(y,h/2,u*(g+.54)/a.length,h*.92)});let p=new Hr(c);p.colorSpace=Rn;let m=new Be(new Es(s,r),new On({map:p,side:Qn}));return m.position.set(t,e,i),m.rotation.x=-.38,n.add(m),m}var d2=[["\u0E19\u0E49\u0E33\u0E0A\u0E32","\u8336\u838A","\u8336\u8449\u884C","#096353","#faffbb"],["\u0E2B\u0E49\u0E32\u0E07\u0E17\u0E2D\u0E07","\u91D1\u884C","\u91D1\u9280\u6A13","#a41217","#ffe269"],["\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32","\u85E5\u623F","\u4E2D\u85E5\u884C","#15504f","#83ffe4"],["Wacoal","\u83EF\u6B4C\u723E\u5167\u8863\u5C08\u8CE3\u5E97","\u83EF\u6B4C\u723E","#9b254e","#fff1ee"],["\u0E15\u0E34\u0E48\u0E21\u0E0B\u0E33","\u9EDE\u5FC3","\u5927\u9152\u6A13","#b62316","#ffebb0"],["\u0E01\u0E4B\u0E27\u0E22\u0E08\u0E31\u0E4A\u0E1A","\u7CBF\u6C41","\u8001\u5B57\u865F","#163661","#ffe698"],["\u0E01\u0E32\u0E41\u0E1F","\u5496\u5561","\u5496\u5561\u5E97","#7b1717","#ffe994"]];for(let[n,[t,e,i,s,r]]of d2.entries()){let a=109+n*9,o=[10,14,11,12,14,10,13][n],l=[10373181,2517344,12024903,10768488][n%4];J(a,o/2,-17,8.94,o,8,[14600101,13142889,9809827,15191480][n%4]),ve(a,-16,9,10);for(let h=6.4;h<o-.6;h+=3.25){for(let u of[-2.7,0,2.7])if(J(a+u,h,-12.91,2.18,2.4,.22,4470838),J(a+u,h,-12.75,1.9,2,.1,n+u>3?16763508:4677736),J(a+u,h,-12.61,.11,2.2,.15,dt),u&&n%2===0)for(let p of[-1,1])J(a+u+p*.95,h,-12.57,.43,2.22,.22,l);J(a,h-1.19,-12.48,9,.22,1.5,dt);for(let u=-4;u<=4;u++)J(a+u,h-.7,-11.8,.08,.96,.1,vt);J(a,h-.24,-11.8,8.6,.09,.1,vt)}J(a,o,-17,9.05,.38,8.6,dt);for(let h of[-3,-1,1,3]){J(a+h,2,-12.85,1.91,3.9,.43,h===1?vt:16757585),J(a+h,3.76,-11.4,2.04,.25,2.7,h===1||h===-3?l:dt).rotation.x=.26;for(let u=0;u<3;u++)J(a+h,.65+u*.62,-12.52,1.89,.12,.3,ie)}for(let h of[-4,4])J(a+h,2,-10.32,.36,4,.41,dt);fn(Me,a,4.88,-10.2,8.45,1.93,[t+"  "+e],s,r);let c=a-3.16,f=8.8+n%3*.66;J(c,f,-10.56,1.65,6,.42,l),fn(Me,c,f,-9.26,1.7,6,[...i],s,r);for(let h of[-3,3])_l(a+h,3,-9.7)}for(let n of[106,125,147,167])if(J(n,3.4,-6,.23,6.8,.25,vt),J(n,6.75,-5,.22,.17,2.3,vt),J(n,6.65,-4,.78,.2,.69,16767628),n<167)for(let t of[0,.3,.51])for(let e=0;e<8;e++){let i=s=>Kt(n+s*(n===125?22:20),6+t-.75*Math.sin(s*Math.PI),-6);dn(Yn,i(e/8),i((e+1)/8),.055,vt)}for(let[n,t]of[113,129,145,161].entries()){let e=-6.5;ve(t,e,3.8,1.6),J(t,.84,e,3.8,1.23,1.52,11054250);for(let i of[-1,1])J(t+i*1.37,.42,e+.73,.83,.83,.24,vt,.32),J(t+i*1.37,.42,e+.88,.46,.46,.08,dt,.17),J(t+i*1.74,2,e,.09,2.8,.09,vt);J(t,3.26,e,4.23,.2,2,n%2?1476480:11612707),J(t,3.1,e+.85,3.25,.13,.12,16772521);for(let i=-2;i<=2;i++)J(t+i*.61,1.61,e,.53,.36,.74,dt,.12),J(t+i*.61,1.84,e,.42,.18,.5,i%2?Nt:Le,.08);fn(Me,t,1.02,e+.82,3.52,.9,[["\u0E02\u0E49\u0E32\u0E27\u0E21\u0E31\u0E19\u0E44\u0E01\u0E48","\u0E2B\u0E21\u0E39\u0E1B\u0E34\u0E49\u0E07","\u0E1C\u0E31\u0E14\u0E44\u0E17\u0E22","\u0E1A\u0E31\u0E27\u0E25\u0E2D\u0E22"][n]],"#8d1e20","#fff5b5")}for(let n of[115,157])for(let t of[12,19]){J(n,1,t,3,.25,2,12698555),J(n,.5,t,.22,1,.22,vt);for(let e of[-1,1])J(n+e*2,.44,t,.88,.84,.85,12922920),J(n+e*.7,1.23,t,.65,.24,.62,dt,.1);ve(n,t,4.8,2)}for(let n of[108,122,150,164]){rn(n,21,3),rn(n,8,2);for(let t of[-1,1])J(n+t*3.4,2,14,.25,4,.25,ie);for(let t=-3;t<=3;t++)J(n+t,4,14,1,.4,4,t%2?dt:Le);J(n,.7,15,7,1.4,2,ie),ve(n,14,7,4);for(let t=-3;t<=3;t++)J(n+t*.8,1.64,15,.67,.56,.71,[Le,Nt,rf][t+3>>1]||dt,.2)}for(let n of[129,143])J(n,4,18,.94,8,1,Le),J(n,.6,18,1.8,1.2,1.8,dt),ve(n,18,1.5,1.5);for(let n=0;n<3;n++){J(136,6+n*1.2,18,19-n*3,.51,4-n*.7,2253916),J(136,5.7+n*1.2,18,19-n*3,.18,4-n*.7,Nt);for(let t of[-1,1])J(136+t*(9-n*1.5),6.42+n*1.2,18,2,.55,4-n*.7,2253916).rotation.z=.44*t}fn(Me,136,5.15,20,10,2,["\u0E40\u0E22\u0E32\u0E27\u0E23\u0E32\u0E0A  \u2022  \u8000\u83EF\u529B\u8DEF"],"#942320","#ffdb83");for(let n=108;n<=164;n+=4)dn(Yn,Kt(n,5.7+Math.cos(n*.21),24),Kt(n+4,5.7+Math.cos((n+4)*.21),24),.065,vt);for(let n=108;n<=164;n+=4)_l(n,5+Math.cos(n*.21),24);var Jr=new Map;function p2(n,t){let e=n+":"+t;if(Jr.has(e))return Jr.get(e);let i=(Math.imul(n,2654435761)^Math.imul(t+1,2246822519))>>>0;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i>.5*4294967296}let r=s(),a=s(),o=s()?-335:-283,l=[[150,1.65],[136,1.65],...r?[[68,0],[68,31.5]]:[[136,31.5]],[0,31.5],[-68,31.5],...a?[[-68,0],[-135.75,0],[-135.75,31.5]]:[],[-138,31.5],[-149,25.5],[-170,25.5],[-184,26.9],[o,26.9],[o-2.2,25.4],[o,23.75],[-184,23.75],[-170,25.5],[-149,25.5],[-138,31.5],...a?[]:[[-135.75,31.5],[-135.75,0],[-68,0],[-68,31.5]],[0,31.5],...r?[[136,31.5]]:[[68,31.5],[68,0],[127,0]],[136,-1.65],[162,-1.65],[164,0],[162,1.65],[150,1.65]],c=new ja,f=u=>Kt(u[0],0,u[1]),h=f(l[0]);for(let u=1;u<l.length-1;u++){let p=f(l[u-1]),m=f(l[u]),y=f(l[u+1]),g=Math.min(3.1,m.distanceTo(p)*.42,m.distanceTo(y)*.42),d=m.clone().lerp(p,g/m.distanceTo(p)),x=m.clone().lerp(y,g/m.distanceTo(y));c.add(new Gr(h,d)),c.add(new Wr(d,m,x)),h=x}return c.add(new Gr(h,f(l.at(-1)))),c.getLength(),Jr.size>8&&Jr.delete(Jr.keys().next().value),Jr.set(e,c),c}function md(n,t,e){let i=t/174+e/3,s=Math.floor(i),r=i-s,a=p2(s,e),o=a.getPoint(r),l=a.getPoint(Math.min(.99999999,r+42e-5)),c=Math.atan2(o.z-l.z,l.x-o.x),f=Math.cos(c)*2,h=-Math.sin(c)*2;o.x>-135&&o.x<99&&o.z>30&&(o.z+=1.24*Math.cos(c)*Math.min(1,(o.x+135)/6,(99-o.x)/6,(o.z-30)/1.5));let u=ui(o.x+f,o.z+h),p=ui(o.x-f,o.z-h);n.position.set(o.x,Math.max(ui(o.x,o.z),(u+p)*.5)+.055,o.z),n.rotation.set(0,c,Math.atan2(u-p,4),"YXZ")}var sl=14477284,m2=1333165;for(let n=0;n<3;n++){let a=function(o,l,c,f,h,u){let p=new Be(new Cs(f,f,h,16),Mn[u]??=new ei({color:u}));return p.rotation.x=Math.PI/2,p.position.set(o,l,c),t.add(p),p},t=Pt(Me,0,0,0),e=Pt(t,0,0,0),i=[m2,1472088,12398904][n],s=(...o)=>it(t,...o),r=(o,l,c=.09,f=sl)=>dn(t,Kt(...o),Kt(...l),c,f);for(let[o,l]of[[-1.65,-1.07],[-1.65,1.07],[2.47,0]]){a(o,.58,l,.59,.45,1645607),a(o,.58,l+.24,.35,.04,sl),a(o,.58,l+.27,.19,.06,i);for(let c=0;c<7;c++){let f=.1+c*.48;s(o+.68*Math.cos(f),.58+.68*Math.sin(f),l,.36,.1,.62,i).rotation.z=f-Math.PI/2}}s(-.53,.67,0,4.19,.2,2.36,sl),s(-1.56,1.11,0,2.24,.76,2.55,i,.15);for(let o of[-1,1]){for(let l=0;l<3;l++)s(-1.57,1.16+.13*l,o*1.29,2.1,.104,.07,[Le,dt,Nt][l]);r([-2.6,.75,o*1.22],[-2.6,3.55,o*1.18]),r([1.96,1.65,o*.85],[1.38,3.5,o*1.12],.13),r([-2.58,1.67,o*1.22],[-.52,1.67,o*1.22]),r([-.52,1.67,o*1.22],[-.52,.7,o*1.22]),s(-2.62,1.19,o*1.06,.2,.38,.25,16728869)}s(-2.39,1.89,0,.42,1.17,2.28,12464429,.16),s(-1.64,1.48,0,1.6,.24,2.22,16039223),s(.48,1.12,0,1.01,.91,1.1,vt),s(.48,1.64,0,1.18,.21,1.23,11417904),s(1.77,1.58,0,.97,1.24,1.86,i,.22).rotation.z=.26,s(2.24,1.78,0,.26,.31,1.78,Nt);for(let o of[-1,1])s(2.34,1.75,o*.67,.23,.34,.38,16774591,.11);a(2.02,1.77,.97,.25,.08,16772500),r([2.47,.55,.25],[1.58,2.28,.25],.13),r([1.62,2.22,-.74],[1.62,2.22,.74],.12,vt);for(let o of[-1,1])r([1.68,2,o*.78],[1.94,2.55,o*1.18]);a(1.94,2.58,1.18,.17,.1,sl);for(let o=-3;o<=3;o++){let l=3.95-.05*o*o;it(e,-.58,l,o*.37-.37,4.49,.18,.44,1587056,.08),s(1.68,l,o*.37-.37,.09,.2,.43,Nt)}for(let o=0;o<3;o++)it(e,-.58,3.42+o*.097,.93,4.56,.097,.1,[Le,dt,Nt][o]);s(.84,4.21,-.12,1.12,.47,.55,16760878),fn(t,.84,4.22,.18,1.13,.47,["TAXI"],"#ffca32","#27190d"),Hi.push(o=>{md(t,o,n),e.scale.z=yn.some(l=>l.ride?.g?.parent===t&&l.owner?.action==="tuk")?.48:1,e.position.z=(t.rotation.y>1.57||t.rotation.y<-1.57?1:-1)*(1-e.scale.z)*1.65}),dr("tuk",Pt(t,-1.48,1.59,.42),115+n*20,5,.04)}de("Tuk-tuk",136,4);var Bo=Pt(Me,0,0,0);{let n=Pt(Bo,0,4,0),t=1476727,e=5356689,i=16769957,s=16741952,r=(u,p,m,y,g,d,x,_,v=.12)=>it(u,p,m,y,g,d,x,_,v);r(n,0,0,0,5,3.65,3.1,t,.48),r(n,.55,-1.15,0,3.94,1.65,2.92,i,.4),r(n,1.84,1.53,0,2.38,3.9,2.42,e,.38).rotation.z=.25,r(n,2.75,1.42,0,.77,3,2.12,i,.29).rotation.z=.25;let a=Pt(n,2.35,3.43,0);r(a,0,.17,0,3.29,2.88,3.45,t,.43),r(a,1.81,-.05,0,2.55,1.57,3.17,e,.3),r(a,1.39,-1.05,0,3.2,.59,2.95,vt),r(a,1.28,-1.49,0,3.36,.62,3.04,i,.23);let o=[],l=[];for(let u of[-1,1]){r(a,.56,.58,1.71*u,1.17,1.22,.23,dt,.11),r(a,.74,.57,1.85*u,.63,.83,.12,vt),r(a,.89,.79,1.93*u,.21,.23,.06,16777215),r(a,.4,1.29,1.69*u,1.41,.26,.39,e).rotation.z=-.14,r(a,2.7,.66,u,.44,.27,.4,Tn),r(a,-.62,-.3,u*1.73,.61,.29,.12,16749925);for(let y=0;y<4;y++)r(a,.67+y*.67,-.91,u*1.47,.33,.43,.25,dt,.05);let p=Pt(n,-.7,-.47,u*1.39);o.push(p),r(p,0,-.49,0,1.87,2.5,1.08,t,.29),r(p,-.32,-2,0,1.1,1.97,.92,e),r(p,.23,-3.02,0,2.37,.86,1.21,t);for(let y=-1;y<=1;y++)r(p,1.48,-3.12,y*.4,.52,.44,.31,i);let m=Pt(n,1.94,.14,u*1.45);l.push(m),r(m,.21,-.44,0,.62,1.34,.58,t),r(m,.82,-.84,0,1.21,.51,.6,e);for(let y=0;y<2;y++)r(m,1.46,-.8,.31*y-.15,.34,.33,.22,i);for(let y=0;y<3;y++)r(n,-1.72+y*.84,.81,u*1.56,.49,.59,.1,e)}for(let u=0;u<3;u++)r(a,-1.25+u*.77,1.57,0,.76,.79,.6,u===1?Nt:s).rotation.z=.78;let c=Pt(n,-2,.16,0);for(let u=0;u<6;u++){let p=2.4-u*.37,m=-.46*u+.088*u*u;r(c,-u*.88,m,0,1.2,p,p,t),r(c,-u*.88,m+p*.5,0,.71,.71,.54,u%2?s:Nt).rotation.z=.78}r(n,-.71,1.85,0,3.24,.4,3.4,Nt),r(n,-.71,2.1,0,3.13,.36,3.21,9973319);for(let u of[-1,1])r(n,-.74,1.46,u*1.66,2.58,.97,.18,9973319),r(n,-.74,1.4,u*1.78,.56,.56,.15,Nt).rotation.z=.785,dr("dino",Pt(n,-.69+u*.91,1.57,u*.42),136+u*2,0,0);de("Dino Express",136,0);let f=ao.at(-1),h=[];for(let u=0;u<3;u++){let p=Pt(Me,0,0,0),m=new On({color:[16762419,16729723,5764863][u]});for(let y=0;y<24;y++){let g=r(p,0,0,0,.145,.44,.15,dt,0);g.material=m,g.rotation.z=y*ke/24}h.push(p)}Hi.push(u=>{md(Bo,u*.54+23,4);let p=u*4.25,m=Math.sin(p);n.position.y=4+.13*Math.abs(m),a.rotation.z=.065*Math.sin(p*.5),c.rotation.y=.26*m,o.forEach((_,v)=>{let k=v?1:-1;_.rotation.z=k*.38*m,_.position.y=-.47+.46*Math.max(0,k*Math.cos(p)),l[v].rotation.z=-k*.27*m});let{x:y,y:g,z:d}=Bo.position;f.x=y,f.y=g-.73,f.z=d+1.1,window.positionRide?.(f);let x=yn.filter(_=>_.kind==="dino"&&_.owner?.action==="dino");h.forEach((_,v)=>{if(_.visible=x.length>0,!_.visible)return;let k=(u/1.95+v/3)%1;x[v%x.length].ride.g.getWorldPosition(_.position),_.position.y+=3.4+Math.min(1,k*4)*2.85,_.position.x+=(v-1)*2.38*Math.min(1,k*4);let F=Math.max(0,(k-.25)/.75);_.scale.setScalar(1-F*F),_.children.forEach((V,S)=>{V.visible=F>0||S===0;let b=(S%2?2.55:1.65)*Math.sqrt(F);V.position.set(-Math.sin(V.rotation.z)*b,Math.cos(V.rotation.z)*b-1.55*F*F,0)})})})}function gd(n){let t=he.getBoundingClientRect(),e=new Uo;return e.setFromCamera({x:2*(n.clientX-t.left)/t.width-1,y:1-2*(n.clientY-t.top)/t.height},ge),e.intersectObject(Bo,!0).length>0}var na=[-34,34,102],rr=(n,t)=>Math.max(0,1-(n/t)**2);function ui(n,t){if(n<=-55&&n>=-70&&Math.abs(t-118.5)<4)return .4+2*Math.sin(Math.PI*(-55-n)/15);if(n>=51&&n<=70&&Math.abs(t-106.5)<2.5&&window.twSite?.("ali"))return .59+4.3*rr(n-58,7);if(Math.abs(n-13.5)<3&&Math.abs(t-46.5)<13.5)return .14+1.95*rr(t-46.5,13.5);if(Math.abs(n-135)<3.2&&Math.abs(t-45)<12)return .14+1.95*rr(t-45,12);if(Math.abs(n+169.5)<5.5&&Math.abs(t-25.5)<2.7)return .17+.97*rr(n+169.5,5.5);for(let e of[-102,...na])if(Math.abs(n-e)<5.5&&(Math.abs(t)<2.7||Math.abs(t-31.5)<2.7||Math.abs(t+25.5)<2.7))return .17+.97*rr(n-e,5.5);return .09}function Ns(n,t,e,i,s){let r=(o,l,c)=>e?Kt(n+c,l,t+o):Kt(n+o,l,t+c),a=o=>e?.14+1.95*rr(o,i):.17+.97*rr(o,i);for(let o=-i;o<i;o+=.5){let l=a(o+.25);J(...r(o+.25,l-.13,0).toArray(),e?5.6:.485,.24,e?.485:5.6,Math.round(o*2)%2?12683356:14131822,0);for(let c of[-1,1]){let f=c*2.62;for(let h of[.18,1])dn(Yn,r(o,a(o)+h,f),r(o+.5,a(o+.5)+h,f),h===1?.15:.23,s);Math.round((o+i)*2)%3===0&&(J(...r(o,a(o)+.57,f).toArray(),.18,1.22,.18,s),J(...r(o,a(o)+1.21,f).toArray(),.26,.16,.26,Nt))}}for(let o of[-1,1])for(let l of[-1,1]){let c=r(o*(i-1),a(i-1),l*2.65);J(c.x,c.y+1.1,c.z,.28,2.3,.28,s),J(c.x,c.y+2.34,c.z,.66,.86,.66,e?16737080:16767625,.14),J(c.x,c.y+2.83,c.z,.81,.16,.81,s),J(c.x,c.y+3,c.z,.24,.21,.24,Nt)}}for(let n of na){J(n,.095,5,5.65,.16,59,4224638,0);for(let t of[-1,1])J(n+t*2.92,.16,5,.28,.35,59,14728847,0);for(let t=0;t<50;t++){let e=t*1.16-23,i=n+1.76*Math.sin(t*4.8);J(i,.189,e,.84,.016,.09,8632497,0),t%4===0&&Math.abs(e)>5&&e<27&&(J(i,.205,e,.74,.045,.63,7574618,.17),J(i,.29,e,.32,.13,.32,t%8?dt:16755637,.06))}Ns(n,0,!1,5.5,n===102?ze:n>0?2712146:8930865),Ns(n,31.5,!1,5.5,7491898)}Ns(135,45,!0,12,10628134);J(136,.013,31.5,67,.065,5,15451793);J(136,.02,64,67,.08,22,10253145);for(let n=0;n<34;n++)J(103+n*2,.06,64,1.95,.05,22,n%2?12291429:12555372,0);for(let n of[109,118,126,144,152,161]){let t=[12071466,1665113,13732647][n%3];for(let e of[29,60]){ve(n,e,5.5,3),J(n,.72,e,5.4,1.44,2.6,ie);for(let i of[-1,1])J(n+i*2.42,2,e,.18,4,.18,vt);for(let i=-3;i<=3;i++){J(n+i*.82,3.56,e,.84,.25,3.38,i%2?t:dt).rotation.x=.17,J(n+i*.82,3.1,e+1.62,.82,.49,.14,i%2?t:dt);for(let s of[-1,1])J(n+i*.64,1.66,e+s*.46,.55,.51,.68,[16366147,14439734,8629334,dt][(n+i+s)%4],.14)}_l(n-2,2.52,e+1.45),e===60&&fn(Me,n,1,e+1.48,4.56,.98,[["\u0E42\u0E23\u0E15\u0E35","\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E2B\u0E21\u0E39\u0E2A\u0E30\u0E40\u0E15\u0E4A\u0E30","\u0E1B\u0E32\u0E17\u0E48\u0E2D\u0E07\u0E42\u0E01\u0E4B","\u0E02\u0E19\u0E21\u0E44\u0E17\u0E22","\u0E19\u0E49\u0E33\u0E25\u0E33\u0E44\u0E22"][[109,118,126,144,152,161].indexOf(n)]],"#752023","#ffe792")}}for(let n of[109,121,149,161]){rn(n+4,72,2.5),rn(n+3,55,2.4),J(n,1,68,4,.22,2,dt),J(n,.52,68,.3,1,.3,vt),ve(n,68,4,2);for(let t of[-1,1])J(n+t*1.1,.43,69.6,1,.8,1,Le),ea.push({kind:"bench",x:n+t*1.1,z:71,bench:[n+t*1.1,69.6]})}for(let n=0;n<12;n++){let t=105+n*5,e=i=>Kt(i,5.8+Math.cos(i*.31),66);dn(Yn,e(t),e(t+5),.063,vt),_l(t,e(t).y-.64,66)}for(let n=0;n<16;n++){let t=143+n*1.55,e=Us(t)+Math.sin(n*2.7)*3.6;J(t,.28,e,1,.1,.84,4351827,.12);for(let i=0;i<5;i++)J(t+.29*Math.cos(i*ke/5),.41,e+.28*Math.sin(i*ke/5),.34,.26,.32,n%2?15762294:15974228,.1);J(t,.67,e,.15,.38,.15,16773289),J(t,.24,e+.91,.17,.025,.56,14986849)}for(let n of[111,121,149,159])for(let t of[-1,1]){let e=n+t*3;J(e,.7,35,4,.48,1.3,ie),J(e,1.26,34.46,4,.84,.17,9195831),ve(e,35,4,1.4)}for(let n of[127,143]){rn(n,70,3);for(let t=0;t<5;t++)ta(Yn,n+1.2*t-2.4,72)}fn(Me,135,3.6,62,9,2,["\u0E15\u0E25\u0E32\u0E14\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19","\u591C \u5E02"],"#77202a","#ffda8b");for(let n of[-1,1])J(135+n*4.5,2.4,62,.19,4.8,.19,Le);de("Night Market \u2193",135,27,.45,()=>wn(4));de("\u2191 Chinatown",135,53,.5,()=>wn(3));J(-136,-.52,25,68,1,100,13284249);J(-136,.025,0,68,.06,6,15654082);for(let n=0;n<9;n++){let t=n<5,e=t?-162+n*13:-158+(n-5)*15+(n<7?-1.5:1.5),i=t?-13:17,s=[ze,3302497,8673603,5061475,11826754,3626601,11890283,6637137,2565681][n],r=t?11.6:13,a=n===8?8:5.5+n%3*.55;ve(e,i,r,8),J(e,a/2,i,r,a,8,s);for(let o of[-1,1])J(e+o*r*.31,2.2,i+4,r*.31,3.9,.3,n===8?6705460:16767386),J(e+o*r*.31,.53,i+4.5,r*.29,.73,1,dt),J(e+o*r*.31,1.72,i+4.56,1.05,1.44,.62,o===1?s:Nt),J(e+o*r*.31,2.93,i+4.57,.87,.91,.72,dt,.2),J(e+o*r*.46,2.4,i+4.23,.26,4.8,.55,Nt);J(e,2,i+4.1,2.35,4,.28,vt),J(e,2,i+4.3,.12,4,.1,Nt);for(let o=-4;o<=4;o++)J(e+o*r/9,4.46,i+4.8,r/9,.22,1.83,o%2?s:dt).rotation.x=.2;J(e,a,i,r+.38,.29,8.35,n===8?Nt:dt);for(let o=-3;o<=3;o++)J(e+o*r/8,a+.2,i,r/8-.09,.19,6.9,n===8?5190437:s,0);for(let o of[-1,1]){for(let l=-1;l<=1;l++)J(e+o*(r*.5-.55),a+.38,i+l*1.85,.82,.54,1.82,cr,.14);J(e+o*1.36,2.17,i+4.33,.15,4.34,.15,dt)}if(n===8)for(let o=-2;o<=2;o++)J(e+o*.85,a+.84,i,1,.66,1,Nt).rotation.y=.785;else{let o=["01  /  ATELIER","02  /  DENIM","03  /  SOLES","04  /  MASKS","05  /  OBJECTS","06  /  TECH","07  /  HAIR","08  /  COSTUME"][n],l=fn(Me,e,a+.39,i,7.8,2.4,[o],"#29221d","#f4dcac");l.rotation.x=-Math.PI/2}de(window.shopNames[n],e,i+4.46,5.65,()=>window.club.storeView(n)),ao.at(-1).node.classList.add("boutique")}for(let n of[-159,-145,-127,-112])rn(n,6),J(n,.54,9,5,.95,1.19,ie),ve(n,9,5,1.2),ea.push({kind:"bench",x:n,z:10.5,bench:[n,9]});for(let n=-164;n<-106;n+=4)J(n,.082,0,2.7,.035,2.7,13676168).rotation.y=.785;J(-102,.04,2,5,.13,49,4685699);Ns(-102,0,!1,5.5,ze);de("Shopping \u2190",-98,0,4,()=>wn(5));de("Fun Park \u2192",-106,0,4,()=>wn(-1));J(-136,.02,45,68,.08,30,rf);for(let n=-165;n<-106;n+=6)Math.abs(n+135)>3&&rn(n,35,2.6);ve(-136,39,20,1);J(-136,2.8,39,20,5.6,1,ie);J(-136,2.9,39.6,19,5,.3,dt);for(let n=-6;n<=6;n++)J(-136+n*1.34,2.4+Math.sin(n),39.85,1.1,1.4,.13,[ze,Nt,Ei][(n+6)%3]).rotation.z=Math.sin(n)*.23;de("Appreciation Wall",-136,40,5.3,()=>window.club.wall());de("Wall \u2193",-136,26,.3,()=>en(-136,-23,58));de("Event Room \u2197",-136,4,.32,()=>document.getElementById("room").click());var Qu=-169.5;function g2(){function i(a,o,l,c){J(a,.073,o,l,.08,c,15255965,0);for(let f of[-1,1])J(a,.121,o+f*(c/2-.19),l,.035,.21,12026196,0)}function s(a,o){J(a,1.26,o,.18,2.52,.18,vt),J(a,2.64,o,.64,.87,.64,16768390,.09),J(a,3.14,o,.89,.17,.89,ze),J(a,3.3,o,.28,.22,.28,Nt)}function r(a,o,l,c){J(a,.154,o,c,.064,l,4224638,0);for(let f of[-1,1])J(a+f*c/2,.18,o,.38,.27,l,14003579);for(let f=1;f<l;f+=2.4)J(a+Math.sin(f)*c*.24,.195,o-l/2+f,1.12,.018,.13,8830656,0)}for(let a of[-136,-68,0,68,136]){J(a,-.62,-33,68,1.18,22,8623723,0),i(a,-25.5,68,4.5);for(let o of[-1,1]){let l=a+o*15;J(l,.015,-35.6,26,.15,10,6651736);let c=a===0||a===136||a===-136&&o===1;if(c){J(l,.12,-35.6,23,.1,7,a===136?10967101:11517816);for(let f of[-1,1]){J(l+f*6,.36,-35,8,.5,2.9,4417613,.24);for(let h=-3;h<=3;h++)J(l+f*6+h,.69,-35+.5*Math.sin(h),.76,.38,.78,[16767382,16752261,dt][(h+3)%3],.11)}for(let f=-2;f<=2;f++)J(l,.24,-35+f*1.65,2.45,.13,1.4,15390894)}else J(l,.12,-35.6,23,.1,7,4224638);for(let f=-3;f<=3;f++){let h=l+f*3.3;c||J(h,.19,-35+Math.sin(f+l)*1.8,1.8,.026,.16,9615795),f%2===0&&(rn(h,-41,2.6+.64*Math.sin(h)),rn(h,-30,2.35+.5*Math.cos(h))),!c&&f%3===0&&(J(h,.22,-34,1.2,.12,1,8431210,.12),J(h,.38,-34,.46,.26,.46,16759964))}for(let f of[-1,1])s(l+f*8,-28.2)}for(let o=-1;o<=1;o++)J(a+o*1.9,.14,-25.5,1.23,.07,1.23,12026196).rotation.y=.785}for(let a of[...na,-102])r(a,-33,22,5.65),Ns(a,-25.5,!1,5.5,4743762);r(-102,49,58,5.6),Ns(-102,31.5,!1,5.5,ze),r(Qu,17,122,5.4),Ns(Qu,25.5,!1,5.5,3495003),J(136,.042,17.8,5.6,.08,26.4,6707022);for(let a of[133.3,138.7])J(a,.092,17.8,.15,.06,26.4,15780756);for(let a=7;a<30;a+=3)J(136,.096,a,.13,.04,1.46,15980446);for(let a of[-68,0,68,136])i(a,31.5,59,5.2);i(-130,31.5,47,5.2),i(-155.5,25.5,19,5.2);for(let a=0;a<=11;a++){let o=-149+a,l=25.5+6*a/11;J(o,.088,l,1.1,.09,5.7,15255965,0);for(let c of[-1,1])J(o,.15,l+c*2.65,1.18,.046,.19,12026196).rotation.y=-.499}for(let a of[-135.75])J(a,.073,13,3.6,.08,26,15255965),J(a,.08,28.5,3.6,.08,7,15255965);J(-135.75,.088,34,3.6,.1,6,15255965);for(let a of[-161,-153,-135,-124,-113,-91,-72,-49,-23,21,49,77,94,115,155])s(a,a<-145?28.5:34.25);for(let a of[-158,-120,-85,-58,52,86,119,151]){let o=a<-145?25.5:31.5;for(let l of[-1,1]){let c=J(a,.157,o+l*.54,1.67,.06,.25,9259312,0);c.rotation.y=-l*.68}}for(let a of[-161,-110])J(a,.12,36,3.4,.14,12,15255965);for(let a of[-329,-306,-285,-242,-202,-190,-177]){J(a,.083,21.5,3.3,.11,6,15255965);for(let o of[-1,1])J(a+o*1.7,.16,21.5,.17,.23,6,Nt)}for(let a of[-308,-222])J(a,.09,30,4,.12,7,15255965);de("\u2190 Playground",-162,25.5,2.6,()=>en(-186,-12,57)),de("Riverwalk \u2192",-114,31.5,2.6,()=>en(-80,-18,74)),de("\u2190 Shops",-92,31.5,2.6,()=>en(-128,-14,72)),de("Shopping \u2192",-181,25.5,2.6,()=>wn(5))}g2();var zi={ramen:["Magical Ramen Shop","ORDER RAMEN!",-35,91,5],fortune:["Lucky Shrine","DRAW YOUR FORTUNE",0,91,3],onsen:["Japanese Onsen","SOAK & RELAX",35,91,6],sushi:["Sushi Express","LET\u2019S EAT SUSHI!",-35,111,5],picnic:["Sakura Garden","RELAX UNDER THE SAKURA",0,111,6],taiko:["Taiko Festival","LET\u2019S PLAY TAIKO!",35,111,4],capsule:["Gachapon Station","TURN & SURPRISE!",-35,131,3],bullet:["Shinkansen Express","BOARD SHINKANSEN!",0,131,8],dohyo:["Sumo Championship","JOIN SUMO!",35,131,2]};{Ns(13.5,46.5,!0,13.5,11938336),de("Little Japan \u2193",13.5,34,1,()=>wn(12)),de("Office \u2191",13.5,60,.6,()=>wn(0)),J(13.5,.036,69,5.6,.12,18,14005900);for(let[n,[,,t,e]]of Object.entries(zi))n!=="bullet"&&ve(t,e-3,22,10)}var Wn=Pt(Me,0,0,0),ns=[],jh=[],Vo=[],xd=[],Zh=!1,Jh=!1,td=0,yd,dl=0;function x2(){if(Zh)return;Zh=!0;let n=Pt(Wn,0,0,0),t=(...w)=>it(n,...w),e=12006696,i=2373200,s=8865582,r=16773070,a=7905892,o=12937280,l=new On({color:16760423}),c=(w,C,q)=>{t(w,C,q,.76,1.12,.76,e,.22).material=l;for(let W of[-1,1])t(w,C+W*.55,q,.66,.12,.66,vt)},f=(w,C,q,W,nt,st,St="#882922")=>fn(n,w,C,q,W,nt,[st],St,"#fff2c4"),h=(w,C,q,W)=>dn(n,Kt(...w),Kt(...C),q,W);function u(w,C,q,W,nt,st,St,Lt=24,kt=nt){let ae="jp"+[nt,st,Lt,kt],Te=new Be(Wo[ae]??=new Cs(kt,nt,st,Lt),Mn[St]??=new ei({color:St}));return w.add(Te),Te.position.set(C,q,W),Te}let p=(...w)=>u(n,...w);t(0,-.6,109.5,116,1.18,69,9479800);for(let w of[-1,1]){t(w*60,-.25,109.5,4,.33,69,4226700),t(w*64,-.44,109.5,4,.85,69,5535574),t(w*17.5,.04,109,7,.12,68,14861973);for(let C=0;C<28;C++)t(60*w+Math.sin(C),.03,76+C*2.41,1.36,.06,.16,9948609)}for(let w of[78,98,118,138]){t(0,.07,w,110,.11,5.2,14139043);for(let C=-54;C<=54;C+=2)t(C,.135,w,1.93,.035,4.6,15191978,0);for(let C of[-50,-14,14,50])t(C,1.64,w-2,.15,3.2,.15,vt),c(C,3.47,w-2),t(C,4.09,w-2,1.02,.17,1.02,i)}function m(w,C,q=5){t(w,q*.46,C,.6,q,.6,s);for(let W=0;W<9;W++){let nt=w+2.15*Math.cos(W*2.4),st=C+1.85*Math.sin(W*2.4),St=q+Math.sin(W*4);h([w,q*.52,C],[nt,St,st],.24,s),t(nt,St,st,2.86,1.98,2.71,[16756671,15499931,16766933][W%3],.5),t(nt,.21,st,.35,.046,.24,16760528)}t(w,q+1.74,C,3.83,2.1,3.6,16759242,.46)}for(let w of[-1,1]){for(let C of[86,106,126])m(48*w,C);for(let C of[85,106,129])m(13*w,C,4)}function y(w,C,q,W){for(let nt=0;nt<5;nt++)t(w,C+nt*.43,q,W-nt*1.2,.5,7-nt*1.28,nt===0?s:i);for(let nt of[-1,1])for(let st=0;st<3;st++)t(w+nt*(W/2+st*.44-.7),C+.39+st*.19,q,1.2,.4,6.8,i)}function g(w,C,q,W){t(w,.28,C,21,.47,8,s),t(w,2.9,C-2.85,20,5.7,1,ie);for(let nt=-4;nt<=4;nt++){t(w+nt*2.15,3,C-2.2,1.9,4.4,.19,r).material=l;for(let st of[2,3,4])t(w+nt*2.15,st,C-2,2.1,.1,.18,s);t(w+nt*2.15,5,C+3,2.08,1.7,.24,W)}for(let nt of[-1,1])t(w+9.67*nt,3,C+2,.55,6,.55,s),c(w+8.6*nt,4,C+3.4);y(w,6,C,21),w!==0&&f(w,6.6,C+3.73,10,2,q,W===i?"#253450":"#9d2926")}for(let w=0;w<11;w++)p(-25,w*1.13+.51,68,10.8-w*.84,1.3,w>6?r:5601697,12,10-w*.84);for(let w=0;w<10;w++)t(-36+w*2.5,1.3,80,3,2+Math.sin(w),3,4549972,.6);function d(w,C,q,W){for(let nt of[-1,1])t(w+nt*q*.38,W/2,C,.68,W,.68,e),t(w+nt*q*.38,.69,C,.92,1.35,.92,vt),c(w+nt*q*.3,W-1.83,C);t(w,W-1,C,q,.45,.54,e),t(w,W,C,q+1,.59,.81,e),t(w,W+.4,C,q+1.7,.36,1,vt)}d(15,80,15,5.7),f(16,5.35,81.6,11.4,1.69,"Welcome to Japan"),t(23,5.65,80,.13,11.3,.13,vt);let x=Pt(Wn,23,9.4,80);for(let w=0;w<21;w++){let C=w/21,q=Pt(x,w*.25,0,0);it(q,0,0,0,.265,3.5,.05,16777215,0),Math.abs(w-10)<=4&&it(q,0,0,.04,.26,2.09*Math.sqrt(1-((w-10)/4.25)**2),.05,12320813,0),ns.push(W=>{q.position.z=.43*C*Math.sin(7*C-W*3),q.position.y=.23*C*Math.cos(7*C-W*3)})}g(-35,86,"\u9B54\u6CD5\u3089\u30FC\u3081\u3093",e),g(-35,106,"\u56DE\u8EE2\u5BFF\u53F8",i),g(-35,126,"\u30AC\u30C1\u30E3\u30DD\u30F3",i);function _(w,C,q,W,nt){u(w,C,q,W,nt*.61,nt*.77,r,18,nt),u(w,C,q+nt*.28,W,nt,.14,e),u(w,C,q+nt*.41,W,nt*.91,.085,14653500);for(let st of[-1,1])u(w,C+st*nt*.36,q+nt*.5,W,nt*.24,.115,dt),u(w,C+st*nt*.36,q+nt*.57,W,nt*.12,.112,Nt);it(w,C,q+nt*.72,W-nt*.52,nt*.6,nt*.81,.14,Tn).rotation.z=.35}_(n,-35,9.68,86,3.65);for(let w of[-1,1])h([-34+w*.6,11,86],[-31+w*.65,15,86],.2,ie);function v(w,C,q,W){for(let nt=0;nt<W;nt++){let st=it(Wn,0,0,0,.53,.58,.51,r,.21);ns.push(St=>{let Lt=(nt/W+St*.41)%1;st.position.set(w+Math.sin(nt*4)*W*.28+Math.sin(St+nt)*.52,C+Lt*3,q+Math.cos(nt)),st.scale.setScalar(.12+Math.sin(Lt*Math.PI)*.92)})}}v(-35,11.2,86,6),t(-35,1,92,20,1.9,1.6,ie);for(let w=-2;w<=2;w++)p(-35+w*3.6,.78,90,.76,1.56,e),_(n,-35+w*3.6,2.18,92,.51);t(-35,1,112,21,1.6,3,s),t(-35,1.85,112,21.4,.19,2.96,vt);let k=[16749394,14430794,16763968,16750198,Tn,10014266,8365158];for(let w=0;w<14;w++){let C=Pt(Wn,0,2.12,0);u(C,0,0,0,.79,.19,k[(w+3)%7]),it(C,0,.25,0,1,.38,.61,r,.16),it(C,0,.51,0,1.22,.23,.71,k[w%7]),jh.push(C),ns.push(q=>{let W=(q*.06+w/14)%1;C.position.x=-35+9.6*(1-4*Math.abs(W-.5)),C.position.z=112+(W>.5?-.81:.81)})}for(let w=0;w<4;w++)t(0,.19+w*.29,87,18-w,.45,10-w,10789015);g(0,85,"\u958B\u904B\u795E\u793E",e),d(0,90,16,4.6),y(0,8,84,11),f(0,7.6,89,8,2,"\u958B\u904B\u795E\u793E");for(let w of[-1,1])t(w*9,1.24,91,1.2,2.5,1.2,P()),c(w*9,2.83,91),t(w*9,3.6,91,2,.42,2,i);function P(){return 9012864}p(35,.06,89,8,.21,5749183,30);for(let w=0;w<23;w++){let C=w*ke/23;t(35+9*Math.sin(C),.47,89+6*Math.cos(C),2.7,1.52+.6*Math.sin(5*C),2.2,9015442,.47)}t(35,.36,89,17,.36,11,7852747,.17),v(35,1.6,89,20);for(let w=0;w<5;w++)t(33+w,2,82,1.4,4.6,3,6842205),t(33+w,2.2,83.7,.96,4.2,.63,10152156);y(43,4,84,6),t(43,2,84,6,4,5,s),f(43,3,86.8,4,2,"\u3086 \u2668"),m(-7,105,7),m(6,105,6),p(0,.13,105,5.5,.31,4431290);for(let w=-6;w<=6;w++){let C=1.5-w*w*.033;t(w,C,105,.98,.3,3,ie);for(let q of[-1,1])t(w,C+.67,105+1.4*q,1.08,.23,.21,e)}for(let w=-2;w<=2;w++)t(w*3,.23,111,2.96,.13,5,w%2?r:15237746);for(let w of[-1,1])t(w*9,.6,111,3,.4,1,ie),t(w*9,1,110.5,3,1,.22,s);t(35,.47,109,22,.93,10,s),y(35,6,104,22);for(let w of[-1,1])t(35+w*10,3,104,.6,6,.6,e);for(let w=-5;w<=5;w++)c(35+w*1.82,4.93,106);f(35,7,108,11,2,"\u592A\u9F13\u796D\u308A");for(let w=0;w<4;w++){let C=Pt(Wn,35+(w-1.5)*4,2.2,111);xd.push(C),u(C,0,0,0,1.44,1.97,e),u(C,0,1,0,1.49,.18,r);for(let q=0;q<12;q++)it(C,1.39*Math.cos(q*ke/12),1.1,1.39*Math.sin(q*ke/12),.14,.13,.14,vt)}p(35,.27,129,9,.58,s,40),p(35,.61,129,8,.17,dt,40),p(35,.74,129,7.53,.15,14791793,40);for(let w of[-1,1]){for(let C=0;C<3;C++)t(35+w*(9+C),1+C*.55,129,1,1+C,11,i);f(35+w*9,4,126,2,5,"\u52DD","#9b2924")}for(let w=0;w<5;w++){let C=-43+w*4;t(C,2,129,3.6,4,2,k[w]),t(C,2.8,130,3.2,2,.16,i);for(let q=-1;q<=1;q++)p(C+q,2.6+.52*Math.cos(q+w),130.1,.47,.83,k[(q+w+4)%7],8);t(C,1.18,130.21,1.45,.38,.47,r),t(C,.46,130,1.88,.51,.25,vt)}f(0,5,129,16,2.5,"\u65B0\u5E79\u7DDA \u2022 EXPRESS","#20355b");for(let w of[-1,1])t(w*7,2.5,129,.35,5,.36,i);t(0,.35,133,25,.61,7,10331306);let F=new Di([[0,136],[39,136],[50,134],[54,126],[54,89],[51,81],[42,79],[0,79],[-42,79],[-51,81],[-54,89],[-54,126],[-50,134],[-39,136]].map(([w,C])=>Kt(w,0,C)),!0);for(let w=0;w<240;w++){let C=F.getPointAt(w/240),q=F.getPointAt((w+1)/240),W=q.clone().sub(C).normalize(),nt=C.z<83?4.8:Math.max(.47,4.8-Math.max(0,C.z-83)*.14);t(C.x,nt,C.z,1.61,.31,3.52,vt,0).rotation.y=Math.atan2(-W.z,W.x),w%5===0&&nt>1&&Math.abs(C.x-13.5)>3&&t(C.x,nt/2,C.z,.58,nt,.76,i);for(let st of[-1,1])t(C.x+st*W.z,nt+.2,C.z-st*W.x,1.61,.14,.14,11712955,0).rotation.y=Math.atan2(-W.z,W.x)}for(let w=0;w<4;w++){let C=Pt(Wn,0,0,0);Vo.push(C),it(C,0,.73,0,6.48,1.19,3.24,16055292,.34),it(C,0,.61,1.62,6.42,.3,.07,1857431),it(C,0,1.82,-1.36,6.4,1.84,.4,13888500);for(let q of[-1,1])it(C,q*1.55,1.9,-1.16,2.5,1.25,.08,i).material=l;if(!w)for(let q=0;q<6;q++)it(C,3.5+q*.57,1.21-q*.122,0,.87,2.1-q*.28,3.2-.32*q,q===1?i:16252927,.24)}yd=w=>Vo.forEach((C,q)=>{let W=(1+w+(1.5-q)*6.68/F.getLength())%1,nt=F.getPointAt(W),st=F.getTangentAt(W);C.position.set(nt.x,Math.max(.47,4.8-Math.max(0,nt.z-83)*.14)+.28,nt.z),C.rotation.y=Math.atan2(-st.z,st.x)});let V=Vo.slice(0,3).map(w=>{let C=w.clone();Wn.add(C),it(C,0,1.43,0,6.42,.21,3.21,2521750);for(let q=-2;q<=2;q++)it(C,q*1.17,1.55,0,.84,.12,1.95,2705250);return C}),S=new Di([[0,140],[41,140],[53,138],[58,127],[58,88],[54,77],[42,75],[0,75],[-42,75],[-54,77],[-58,88],[-58,127],[-53,138],[-41,140]].map(([w,C])=>Kt(w,0,C)),!0),b=w=>Math.max(.47,4.8-Math.max(0,w-83)*.14),N=S.getLength();for(let w=0;w<216;w++){let C=S.getPointAt(w/216),q=S.getTangentAt(w/216),W=b(C.z);t(C.x,W,C.z,N/216+.12,.29,3.15,3687510,0).rotation.y=Math.atan2(-q.z,q.x);for(let nt of[-1,1])t(C.x+nt*q.z,W+.18,C.z-nt*q.x,N/216+.12,.11,.11,12110024,0).rotation.y=Math.atan2(-q.z,q.x);w%6===0&&W>1&&Math.abs(C.x-13.5)>3&&t(C.x,W/2,C.z,.52,W,.7,i)}ns.push(()=>V.forEach((w,C)=>{let q=(1-Ve()%46e3/46e3+C*6.68/N)%1,W=S.getPointAt(q),nt=S.getTangentAt(q);w.position.set(W.x,b(W.z)+.28,W.z),w.rotation.y=Math.atan2(nt.z,-nt.x)}));for(let w of[-1,1]){let C=w*7.8;p(C,.17,107.5,3.25,.34,3771029,24);for(let q=0;q<9;q++)t(C+3.17*Math.sin(q*ke/9),.37,107.5+3.1*Math.cos(q*ke/9),1.24,.51,1.25,8886151,.22);for(let q=0;q<3;q++){let W=Pt(Wn,0,0,0);it(W,0,0,0,1.06,.24,.48,r,.1),it(W,.18,.12,0,.43,.13,.41,q===2?Nt:e),it(W,-.61,0,0,.36,.14,.63,e,.06);let nt=it(Wn,0,0,0,.18,.14,.18,Nt);ns.push(st=>{let St=(Ve()-Math.max(0,...(qe.picnic.room?.seats||[]).map(ae=>ae.feed||0)))/1e3,Lt=st*.8+q*2.1,kt=St<5?1.9-1.3*Math.sin(St*Math.PI/5):1.9;W.position.set(C+Math.sin(Lt)*kt,.48,107.5+Math.cos(Lt)*kt),W.rotation.y=Lt,nt.visible=St<4,nt.position.set(C+q*.42-.45,.64+Math.max(0,2-St*3),107.4)})}t(w*5,.47,111,2.3,.62,1.57,ie);for(let q=-1;q<=1;q++)p(w*5+q*.62,.92,111,.3,.37,[8558436,r,15238040][q+1])}let K=[];for(let w=0;w<100;w++)K.push(it(Wn,0,0,0,.32,.14,.22,w%2?16746421:16769007));ns.push(w=>{let C=Ve()<dl;K.forEach((q,W)=>{if(q.visible=W<(C?io==="Low"?40:100:14),!q.visible)return;let nt=(W*.341+w*.24)%1;q.position.set(-12+(W*7.24+nt*(C?16:5))%24,9*(1-nt),104+W%10),q.rotation.z=7*nt+W}),l.color.setHex(Jh?16757051:16768926)});for(let[w,C]of[[-35,86],[-35,106],[-35,126],[0,85],[35,104]]){for(let q=-4;q<=4;q++)if(Math.abs(q)>2){let W=w+q*2.09;t(W,4.42,C+3.9,.84,1.59,.85,e,.28),t(W,4.42,C+4.36,.19,1.1,.07,r);for(let nt of[-1,1])t(W,4.42+nt*.77,C+3.9,.72,.15,.74,vt)}for(let q=-9;q<=9;q++)t(w+q,6.26,C+3.25,.16,.23,.6,5398907)}t(-35,8.72,106,7.2,1.85,3.4,r,.65),t(-35,9.93,106,8.7,.92,3.9,15558216,.38);for(let w=-3;w<=3;w++)t(-35+w,10.43,106,.25,.08,3.89,16759946).rotation.y=.21;t(-35,9.45,106,1.51,2.3,4.03,1980722);for(let w=-1;w<=1;w++)p(-35+3*w,8.94,126,1.52,1.7,k[w+2],12,1.65),p(-35+3*w,10.13,126,1.64,1,r,12,.92),p(-35+3*w,9.69,126,1.72,.2,i);for(let w of[-1,1]){t(35+w*6,3.5,123,.16,7,.16,s),t(35+w*6,6,123,3.32,2.2,.12,r),p(35+w*6,6,123.12,.77,.18,e).rotation.x=Math.PI/2;for(let C=0;C<5;C++)t(35+w*10,2.15,125+C*2,1.1,.3,1.35,C%2?e:r);for(let C=0;C<3;C++){let q=35+w*(4+C*1.1);t(q,1.26,83,.81,2.5+Math.sin(C*5),.88,Tn)}for(let C of[93,113,133])for(let q of[13,22,48]){t(q*w,.44,C,2,.8,1.61,5604949,.3);for(let W=-1;W<=1;W++)t(q*w+W*.61,1,C+.3*Math.sin(W),.58,.52,.61,W?16759980:r,.18)}}for(let w=0;w<4;w++){let C=new Be(Wo.jpRipple??=new nr(1,.046,4,24),Mn[r]);Wn.add(C),C.rotation.x=Math.PI/2,C.position.set(30+w*3,.61,87+w%2*4),ns.push(q=>C.scale.setScalar(.45+1.28*((q*.46+w*.34)%1)))}for(let w of[30,40]){let C=Pt(Wn,w,8,110);for(let q=0;q<18;q++){let W=q*ke/18;it(C,Math.sin(W)*3,Math.cos(W)*3,0,.2,.62,.22,[Nt,r,16736377][q%3]).rotation.z=-W}ns.push(q=>{let W=qe.taiko.room?.seats.find(nt=>nt.beats>=8)?.until;C.visible=!!W&&Ve()<W,C.visible&&(C.scale.setScalar(Je?1:.14+(q+w*.015)%1),C.rotation.z=q*.3)})}oo(n)}oo(Yn);function pr(){for(let n of ao)window.positionRide?.(n)||jn(n.node,n.x,n.y,n.z)}function wn(n){if(window.changeZone?.(n),n===12)return Qe<.95?en(0,-64,33,!0):en(0,-62,Math.max(104,Qe*51),!0);if(n>=6)return en(...{6:[-136,-32,68],7:[-307,7,78],8:[-222,-29,98],9:[-242,7,78],10:[-308,-28,68],11:[-190,5,65]}[n]);if(n===5)return en(-136,-3.8,Math.max(83,Qe*33),!document.body.classList.contains("mobileWorld"));if(n===4)return en(135,-30,68);en(n===3?136:n===2?0:n*68,n===2?-30:-1,n===2?86:68)}function _d(){for(let n of Hi)n(window.parkTime?.()??pi);for(let n of yn)if(n.ride?.g){let t=n.ride.g.getWorldPosition(new $);n.x=t.x,n.z=t.z,n.height=t.y+n.ride.h}window.drawLanding?.()}pr();var bn=[],ki=(n,t)=>n+","+t,Bi=new Map,Ps=n=>n[Math.floor(Math.random()*n.length)],Ln=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);for(let n=-168;n<=168;n+=1.5)for(let t=-25.5;t<=(Math.abs(n)<=55.5?141:72);t+=1.5){let i=Math.abs(n-13.5)<=1.5&&t>=33&&t<=60||t>=58.5&&t<76.5&&Math.abs(n-13.5)<=1.5||t>=76.5&&Math.abs(n)<=55.5;if(n<-101&&t>42||Math.abs(n+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let s=Math.abs(n-135)<=1.5&&t>=33&&t<=57;if(n>101&&Math.abs(t)<3.5&&Math.abs(n-136)>2&&n>107||n>=-101&&t>cs(n)-1&&!i&&!s&&!(n>=106&&t>=Math.max(55.5,Us(n)+7.5))||t<76.5&&[...na,-102].some(a=>Math.abs(n-a)<3.7)&&Math.abs(t)>1.5&&Math.abs(t-31.5)>1.5&&Math.abs(t+25.5)>1.5||hd.some(([a,o,l,c])=>Math.abs(n-a)<l+.87&&Math.abs(t-o)<c+.87))continue;let r={x:n,z:t};bn.push(r),Bi.set(ki(n,t),r)}for(let n=-340.5;n<-168;n+=1.5)for(let t of[22.5,24,25.5,27]){if(Math.abs(n+169.5)<3.7&&Math.abs(t-25.5)>1.5)continue;let e={x:n,z:t};bn.push(e),Bi.set(ki(n,t),e)}for(let[n,t]of[[-328.5,19.5],[-306,19.5],[-285,19.5],[-241.5,19.5],[-202.5,19.5],[-190.5,19.5],[-177,19.5],[-307.5,31.5],[-222,31.5]])for(let e=-1;e<=1;e++)for(let i=t;i<22.5||i>27;i+=i<22.5?1.5:-1.5){let s={x:n+e*1.5,z:i};bn.push(s),Bi.set(ki(s.x,i),s)}for(let n=-25.5;n<22.5;n+=1.5){let t={x:-210,z:n};bn.push(t),Bi.set(ki(t.x,t.z),t)}for(let n=-208.5;n<=-174;n+=1.5){let t={x:n,z:-3};bn.push(t),Bi.set(ki(t.x,t.z),t)}for(let n of bn)n.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([t,e])=>Bi.get(ki(n.x+t,n.z+e))).filter(Boolean);function y2(n){return n.x===13.5&&n.z>=33&&n.z<105||(n.z===126||n.z===94.5||Math.abs(Math.abs(n.x)-35)<1&&n.z>94)&&Math.abs(n.x)<56}function af(n,t){if(!t||n===t)return[];let e=new Map([[n,null]]),i=new Map([[n,0]]),s=[{c:n,f:0}],r=new Set,a=t.x>n.x;for(;s.length;){let l=0;for(let f=1;f<s.length;f++)s[f].f<s[l].f&&(l=f);let c=s[l].c;if(s[l]=s.at(-1),s.pop(),c===t)break;if(!r.has(c)){r.add(c);for(let f of c.links){if(r.has(f)||f.owner||f.station?.owner&&f!==t)continue;let h=Math.abs(f.x)>32,u=Math.abs(f.z)<=1.5,p=f.z>28&&(Math.abs(f.z-cs(f.x)+1.6)<1.4||[51,62,84,93].some(g=>Math.abs(f.x-g)<1.1&&f.z>=0)),m=y2(f)||Math.abs(f.x+135.75)<1&&f.z>0||Math.abs(f.z-31.5)<=1.5||Math.abs(f.z+25.5)<=1.5||f.x<-145&&Math.abs(f.z-25.5)<=1.5||u||p||h&&Math.abs(Math.abs(f.x)-68)<2,y=i.get(c)+(m?1:h?1.7:1.24);u&&f.x!==c.x&&f.z!==(a?1.5:-1.5)&&(y+=.22),e.get(c)&&e.get(c).x!==f.x&&e.get(c).z!==f.z&&(y+=.41),f.station&&f!==t&&(y+=2),!(y>=(i.get(f)??1/0))&&(i.set(f,y),e.set(f,c),s.push({c:f,f:y+(Math.abs(f.x-t.x)+Math.abs(f.z-t.z))/1.5}))}}}let o=[];if(e.has(t))for(let l=t;l!==n;l=e.get(l))o.unshift(l);return o}var _2=nf.map(([n,t,e])=>({title:n,cells:bn.filter(i=>Ln(i,{x:t,z:e})<6)})),yn=[];function to(n,t,e,i,s,r=.65,a=0){let o=bn.filter(c=>!c.station).sort((c,f)=>Ln(c,{x:i,z:s})-Ln(f,{x:i,z:s}))[0];if(!o||Ln(o,{x:i,z:s})>2)return;let l={x:n,z:t,kind:e,gate:o,height:r,angle:a};o.station=l,yn.push(l)}for(let n of dd)to(n.x,n.z+1,"sleep",n.x+3,n.z,1.54);for(let[n,t]of[[15,22.5],[21,22.5],[18,25.5],[24,25.5]])to(n,t,n===21||n===24?"sing":"dance",n,t,.13);for(let[n,t,e]of sf){if(n==="sofa")for(let i of[-2,0,2])to(t+i,e+.54,"sit",t+i,e+1.8,.74);if(n==="table")for(let i of[-2,0,2])for(let s of[-1,1])to(t+i,e+s*1.9,"sit",t+i,e+s*3.65,.61,s>0?Math.PI:0);if(n==="desk")for(let i of[-1,1]){let s=t+i;Ft(s,.36,e+1.55,.96,.7,.92,cr,.12),to(s,e+1.55,"sit",s,e+2.7,.53,Math.PI)}}for(let n of[-7.5,-4.5,-1.5,1.5,4.5,7.5])Ft(n,.4,26.8,1,.8,.9,cr),to(n,26.8,"sit",n,27,.57,Math.PI);for(let n of ea){let t=bn.filter(i=>!i.station&&fl(i.x)===fl(n.x)).sort((i,s)=>Ln(i,n)-Ln(s,n))[0],e={kind:n.kind,ride:n,gate:t,x:n.bench?.[0]??n.x,z:n.bench?.[1]??n.z,height:1,angle:0};yn.push(e),t.station=e}_d();function lf(n,t){n.seat=t,t.owner=n}function rs(n){n.boarded=!1,n.seat&&(n.seat.owner=null,n.seat=null)}function vl(n){n.manual&&!un&&os(n.name+" \xB7 Arrived"),n.action=n.seat?.kind||(n.cell.x>11&&n.cell.x<27&&n.cell.z>=21&&n.cell.z<28?Ps(["dance","sing"]):"idle"),n.wait=n.manual?300:(n.action==="sit"?90:30)+Math.random()*65,n.manual=null,n.angle=n.seat?.angle??Math.random()-.5,n.goal=null}var v2=()=>je.filter(n=>n.next||n.path.length).length;function M2(n){if(v2()>=7){n.wait=2+Math.random()*6;return}let t=yn.filter(o=>!o.ride?.g&&!o.owner&&!o.gate.owner),e=t.filter(o=>o.kind!=="sit"),i=Ps(Math.random()<.6&&e.length?e:t),s=Math.random()<.53,r=Ps([0,1,2,3,5,4,6]),a=s?Ps(bn.filter(o=>vd(o,r))):i?i.gate:Ps(Ps(_2).cells);if(a){if(n.path=af(n.cell,a),!n.path.length){n.wait=2+Math.random()*7;return}i&&!s&&lf(n,i),n.goal=a}}function qo(n,t){let e=n.root.position,i=n.phase+pi*(n.i%3*.34+2.9),s=n.seat,r=n.action,a=r==="pool",o=r==="sleep",l=r==="dance",c=r==="sing",f=r==="sit"||r!=="idle"&&!!s?.ride;(r==="tuk"||r==="dino")&&s?.ride?.g&&(n.angle=Math.PI/2+(r==="dino"?Bo:s.ride.g.parent).rotation.y);let h=n.body,u=s?.ride?1:Math.min(1,t*4),p=n.next?(h.userData.shoe===19?.19:.49)*Math.sin(n.phase):0;r==="idle"&&!n.leaving&&(e.y=ui(e.x,e.z)),s&&r!=="idle"&&!n.next&&!n.path.length&&e.lerp(new $(s.x,s.height,s.z),u),h.rotation.x+=((a?1.24*Math.cos(pi*.54+n.i):o?-Math.PI/2:0)-h.rotation.x)*u,h.rotation.y+=Math.atan2(Math.sin(n.angle-h.rotation.y),Math.cos(n.angle-h.rotation.y))*u,h.rotation.z=l?.24*Math.sin(i):c?.08*Math.sin(i):0,n.poseY=h.position.y=l?.32*Math.abs(Math.sin(i)):o?.025*Math.sin(i):Math.abs(p)*.12;for(let y=0;y<2;y++){let g=y?1:-1;n.legs[y].rotation.x=a?.28*g*Math.sin(i*3):f?-1.46:l?.48*Math.sin(i)*g:p*g,n.arms[y].rotation.x=a?i*2+y*Math.PI:c&&y?-1.96:f?-.54+.14*Math.sin(i):l?-.72:-p*g,n.arms[y].rotation.z=l?g*(1.44+.97*Math.sin(i+g)):0}n.wave>performance.now()&&(n.arms[1].rotation.z=2.3+.42*Math.sin(performance.now()/90));let m=o?"Z\u1DBB \u1DBB":c?"\u266B":l?"\u266A":"";n.icon.textContent!==m&&(n.icon.textContent=m),m&&jn(n.icon,e.x+1.15,e.y+(o?1:1.96)+.22*Math.sin(i),e.z)}function b2(n,t){n.manual&&n.cell.witch&&(t*=2.3);let e=n.root.position;if(un===n){n.seat?.ride&&qo(n,t);return}if(n.wait-=t,n.leaving)n.seat?.ride&&e.set(n.cell.x,.09,n.cell.z),e.lerp(new $(n.cell.x,.09,n.cell.z),Math.min(1,t*4)),Ln(e,n.cell)<.05&&(n.leaving=!1,rs(n),n.wait=n.manual?0:4+Math.random()*14);else if(n.wait<=0)if(n.action!=="idle")n.action="idle",n.leaving=!0;else{if(!n.next&&!n.path.length&&(n.manual?Rd(n):M2(n)),!n.next&&n.path.length){let i=n.path.shift();i.owner||i.station?.owner&&i.station.owner!==n?(n.path=af(n.cell,n.goal),n.path.length||(rs(n),n.wait=n.manual?1:4+Math.random()*10)):(n.next=i,i.owner=n)}if(n.next){let i=n.next,s=Ln(i,e),r=Math.min(1,t*(n.manual?6.5:n.speed)/Math.max(s,.001));n.angle=Math.atan2(i.x-e.x,i.z-e.z),e.x+=(i.x-e.x)*r,e.z+=(i.z-e.z)*r,n.phase+=t*n.speed*4,r===1&&(n.cell.owner=null,n.cell=i,n.next=null,n.path.length||(n.manual&&!n.goal?n.wait=0:vl(n)))}}qo(n,t)}var Fs=window.hubData.profiles.length?window.hubData.profiles:Array.from({length:54},(n,t)=>({name:"",look:t})),or=yn.filter((n,t)=>n.ride?n.kind==="bench"?t%3===0:!1:n.kind==="sit"?t%3===0:t%2===0);function vd(n,t){return n.witch||n.station||n.owner||na.some(e=>Math.abs(n.x-e)<5)||Math.abs(n.x-135)<3&&n.z>32&&n.z<58?!1:[Math.abs(n.x)<29&&n.z<26,n.x<-39&&n.x>-99&&n.z<27,n.x>39&&n.x<99&&n.z<27,n.x>105&&Math.abs(n.z)>4&&n.z<30,n.z>=31&&Math.abs(n.x)<91,n.x>106&&n.z>57,n.x<-107&&n.x>=-168&&n.z<26][t]}for(let n=or.length-1;n>0;n--){let t=Math.floor(Math.random()*(n+1));[or[n],or[t]]=[or[t],or[n]]}for(let[n,t]of Fs.entries())Md(n,t);function Md(n,t){let e=bn.filter(o=>vd(o,[0,3,2,4,1,5,2,6][n%8])),i=Ps(e);if(!i)return;for(let o=0;o<26;o++){let l=Ps(e);if(je.every(c=>Math.hypot(c.cell.x-l.x,(c.cell.z-l.z)*.7)>3)){i=l;break}}let s=n>=8&&n<8+or.length?or[n-8]:null;s&&(i=s.gate),n2(t.name||"",n);let r=je.at(-1);r.body.scale.setScalar(t.manager?1.78:1.5),r.root.position.set(i.x,.09,i.z),i.owner=r,Object.assign(r,{cell:i,home:i,wait:n<6?n*2:12+Math.random()*95,path:[],speed:.88+Math.random()*.88,angle:Math.random()-.5,phase:Math.random()*6,profile:t}),r.action="idle",r.icon=add(he,"span","","activity"),s&&(lf(r,s),vl(r),r.wait=s.kind==="sit"?40+Math.random()*135:22+Math.random()*70,qo(r,1)),r.tag.tabIndex=-1;let a=r.hit=add(he,"button","","hit"+(t.scale>1?" big":""));a.setAttribute("aria-label",t.name||"Office character"),a.onclick=r.tag.onclick=()=>E2(r),a.onfocus=a.onpointerenter=()=>{t.name&&r.tag.classList.add("active")},a.onblur=a.onpointerleave=()=>r.tag.classList.remove("active")}var Dn=matchMedia("(prefers-reduced-motion: reduce)").matches,lo=!0,Vh=0;function $e(n){l2(n),window.rideLens?.(n),window.animateZone?.(n),n&&ls(n),window.japanTick?.(n),window.twTick?.(n),window.witchFrame?.(n),_d();for(let t of je){t.liveGate?t.root.position.set(t.liveGate.x,.15,t.liveGate.z):t.sharedSeat?qo(t,n):n&&!t.play&&!t.parked&&b2(t,n),window.animatePlayer?.(t,n),window.dressTick&&window.dressTick(t),window.jpPose?.(t),window.twPose?.(t),window.witchPose?.(t,n);let{x:e,y:i,z:s}=t.root.position,[r,a]=di(e,i,s),o=!t.root.visible||r<0||r>100||a<0||a>105;t.hit.hidden=t.tag.hidden=t.icon.hidden=o,!o&&(jn(t.hit,e,i,s),jn(t.tag,e,i+(t.action==="sleep"&&!t.play?1.85:(t.body.userData.rabbit?3.97:2.58)*t.body.scale.x+t.body.position.y),s))}un?(Ds.visible=!0,Ds.position.copy(un.root.position),Ds.position.y+=.12):Ds.visible=!1,he.route&&he.route(),Sd(),Qo.render(Me,ge),window.newYearFrame?.(n)}function bd(n){requestAnimationFrame(bd),!(!lo||Dn||document.hidden||n-Vh<(window.frameMS||50))&&($e(Math.min(.12,(n-Vh)/1e3)),Vh=n)}new IntersectionObserver(([n])=>lo=n.isIntersecting).observe(jt);Qo.setSize(innerWidth<700?1536:2048,innerWidth<700?768:1024,!1);var S2=new Za(.63,18),w2=new On({color:4666142,transparent:!0,opacity:.19,depthWrite:!1});for(let n of je){let t=new Be(S2,w2);t.rotation.x=-Math.PI/2,t.position.y=.018,t.scale.setScalar(n.body.scale.x*.92),n.root.add(t)}var Ds=new Be(new $a(.89,1.19,36),new On({color:16764967,side:Qn,depthTest:!1,transparent:!0,opacity:.95}));Ds.rotation.x=-Math.PI/2;Ds.renderOrder=100;Me.add(Ds);he.classList.add("labels");var pl=0;function Sd(){if(!he.classList.contains("labels")||performance.now()-pl<110)return;pl=performance.now();let n=he.clientWidth,t=he.clientHeight,e=[],i=je.filter(s=>!s.tag.hidden).map(s=>({a:s,x:parseFloat(s.tag.style.left)*n/100,y:parseFloat(s.tag.style.top)*t/100,w:s.tag.offsetWidth,h:s.tag.offsetHeight}));for(let{a:s,x:r,y:a,w:o,h:l}of i.sort((c,f)=>c.y-f.y)){let c=Math.max(1,Math.min(n-o-1,r-o/2)),f=Math.max(1,a-l),h=1/0;for(let u of[0,-1,1,-2,2,-3,3,-4,4])for(let p of[0,-.52,.52,-1,1]){let m=Math.max(1,Math.min(n-o-1,r-o/2+p*o)),y=Math.max(1,Math.min(t-l-1,a-l+u*(l+2))),g=Math.abs(m+o/2-r)+Math.abs(y+l-a)*1.4;g>=h||(e.some(d=>m<d.r+1&&m+o>d.l-1&&y<d.b+1&&y+l>d.t-1)&&(g+=3e3),i.some(d=>d.x>m-n*.008&&d.x<m+o+n*.008&&d.y+n*.008>y&&d.y+n*.008<y+l)&&(g+=80),g<h&&(c=m,f=y,h=g))}e.push({l:c,t:f,r:c+o,b:f+l}),s.tag.style.transform="translate("+(c-r)+"px,"+(f-a)+"px)"}}$e(0);requestAnimationFrame(bd);var ni=ee("stage"),ks=ee("dept");if(!Fs.some(n=>n.name))for(let n of["find","names","dept"])ee(n).hidden=!0;var Ie=0,Xe=-1,ce=1,Qe=2,_n=null,Si=!0,Yo=0,Hh=(n,t)=>Math.max(-Math.max(0,t),Math.min(Math.max(0,t),n)),wd={left:-342,right:170,top:26,bottom:-86.8};function cf(){let{left:n,right:t,top:e,bottom:i}=wd;return 68/Math.min(t-n,(e-i)*Qe)}function Un(n=!0){ce=Math.max(cf(),ce);let t=68/ce,e=t/Qe,{left:i,right:s,top:r,bottom:a}=wd;Ie=Math.max(i+t/2,Math.min(s-t/2,Ie));let o=a-27*Math.min(1,Math.max(0,(Ie-52)/17));Xe=Math.max(o+e/2,Math.min(r-e/2,Xe)),window.loadZones?.(Ie,t),Object.assign(ge,{left:Ie-t/2,right:Ie+t/2,top:Xe+e/2,bottom:Xe-e/2}),ge.updateProjectionMatrix(),pr(),pl=-200,he.style.setProperty("--unit",jt.clientWidth/t+"px"),he.classList.toggle("far",t>108);let l=Math.abs(Ie)<59&&Xe<-44?12:Ie<-170?Xe<-15?Ie<-274?10:8:Ie<-274?7:Ie<-209?9:11:Ie<-102&&Xe<-21?6:Xe<-19?Ie>102?4:2:Ie>102?3:Ie<-102?5:fl(Ie);for(let c of document.querySelectorAll("[data-zone]"))c.setAttribute("aria-pressed",t<150&&+c.dataset.zone===l);n&&$e(0)}function pn(){window.unhookRide?.(),Yo++,_n=null}function en(n,t,e,i=!1){pn();let s=Yo,r=performance.now(),a=Ie,o=Xe,l=ce,c=68/(i?e:document.body.classList.contains("mobileWorld")?Math.min(e,24):Math.min(e,Math.max(24,Qe*39)));function f(h){if(s!==Yo)return;let u=Math.min(1,(h-r)/Math.min(1900,500+Math.hypot(n-a,t-o)*10)),p=Dn?1:u*u*(3-2*u);Ie=a+(n-a)*p,Xe=o+(t-o)*p,ce=l+(c-l)*p,Un(),p<1&&requestAnimationFrame(f)}f(r)}function Td(){pn(),ce=cf(),Un()}function Vs(){let n=innerHeight-(document.body.classList.contains("mobileWorld")?55:0)-ee("arcade").offsetHeight-[".districts",".tools",".caption"].reduce((r,a)=>r+ni.querySelector(a).offsetHeight,4),t=jt.clientWidth,e=document.fullscreenElement||ni.classList.contains("expanded")?n:t<760?Math.min(n,innerHeight*.58):t/2;jt.style.height=Math.max(170,e)+"px",e=jt.clientHeight;let i=Math.abs(Ie)>=69&&!_n&&Xe-34/(ce*Qe)<=-113.7;Qe=t/e,i&&(Xe=-113.8+34/(ce*Qe));let s=Math.min(window.detailRatio||1.55,1900/t,1100/e);Qo.setSize(Math.round(t*s),Math.round(e*s),!1),he.style.width||(he.style.width=he.style.height="100%",ce=Math.max(1,68/(35*Qe))),typeof window.reframeJapan=="function"&&window.reframeJapan(),Un()}new ResizeObserver(Vs).observe(jt);new ResizeObserver(Vs).observe(ee("arcade"));window.addEventListener("resize",Vs);Vs();function Ml(n,t=jt.clientWidth/2,e=jt.clientHeight/2){pn();let i=ce;ce=Math.min(5,Math.max(cf(),n));let s=68/i-68/ce;Ie+=s*(t/jt.clientWidth-.5),Xe-=s*(e/jt.clientHeight-.5)/Qe,Un()}jt.addEventListener("wheel",n=>{n.preventDefault();let t=jt.getBoundingClientRect();Ml(ce*Math.exp(-n.deltaY*.0016),n.clientX-t.left,n.clientY-t.top)},{passive:!1});ee("fit").onclick=Td;ee("plus").onclick=()=>Ml(ce*1.35);ee("minus").onclick=()=>Ml(ce/1.35);ee("names").onclick=()=>ee("names").setAttribute("aria-pressed",he.classList.toggle("labels"));ee("names").addEventListener("click",()=>{pl=-200;for(let n of je)n.tag.style.transform="";Sd()});function Ed(){ee("pause").textContent=Dn?"Play":"Pause"}Ed();ee("pause").onclick=()=>{Dn=!Dn,Ed()};ee("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():ni.requestFullscreen?await ni.requestFullscreen():(ni.classList.toggle("expanded"),ee("full").textContent=ni.classList.contains("expanded")?"Exit":"Fullscreen"),Vs()};document.onfullscreenchange=()=>{Vs(),ee("full").textContent=document.fullscreenElement?"Exit":"Fullscreen"};var ss=new Map,Ni=!1;jt.onpointerdown=n=>{if(n.target.closest(".twExplore,.jpRow,.jpTitle,.boutique,.rideStrip")){Ni=!1;return}if(n.target.closest("#findMeNow,#quitRide")){Ni=!1;return}Ni=ss.size>0,Ni&&(Xn=null),ss.set(n.pointerId,n),n.target.setPointerCapture(n.pointerId)};jt.onpointermove=n=>{let t=ss.get(n.pointerId);if(!t)return;let e=n.clientX-t.clientX,i=n.clientY-t.clientY;if(!Ni&&Math.hypot(e,i)<4)return;if(Ni=!0,Xn&&ss.size===1){pn();let r=he.getBoundingClientRect();ar.hidden=!1,ar.style.left=n.clientX-r.left+"px",ar.style.top=n.clientY-r.top+"px",ar.textContent=Xn.name;return}let s=[...ss.values()].find(r=>r!==t);if(s){let r=o=>Math.hypot(o.clientX-s.clientX,o.clientY-s.clientY),a=jt.getBoundingClientRect();Ml(ce*r(n)/Math.max(1,r(t)),(n.clientX+s.clientX)/2-a.left,(n.clientY+s.clientY)/2-a.top)}else pn(),Ie-=e*68/ce/jt.clientWidth,Xe+=i*68/ce/jt.clientWidth,Un();ss.set(n.pointerId,n)};jt.onpointerup=jt.onpointercancel=n=>ss.delete(n.pointerId);jt.addEventListener("click",n=>{Ni&&n.detail&&n.stopPropagation()},!0);function Ad(n){let t=n.root.position;Id(n),en(t.x,-.6*t.z,43),n.hit.focus({preventScroll:!0}),n===oe()&&(n.wave=performance.now()+3200)}function ml(n){window.club.profile(n)}function Cd(){openPanel(),add(content,"h2","Find a colleague");let n=add(content,"input");n.placeholder="Search by name";let t=add(content,"div");t.id="results",n.oninput=()=>{t.replaceChildren();for(let e of je.filter(i=>i.name&&(!ks.value||i.profile.department===ks.value)&&i.name.toLowerCase().includes(n.value.toLowerCase()))){let i=add(t,"button",e.name);i.onclick=()=>{dialog.close(),Ad(e)}}t.children.length||add(t,"p","No matching published profiles.")},n.oninput(),n.focus()}ks.append(new Option("All departments",""));for(let n of hubData.departments)ks.append(new Option(n,n));ks.onchange=()=>ks.value?Cd():Td();ee("find").onclick=Cd;var hr=ni.querySelector(".caption span"),ia="Double-tap to walk \xB7 Drag to teleport \xB7 Drop on a ride to play",$h;function os(n){clearTimeout($h),hr.textContent=n,$h=setTimeout(()=>hr.textContent=un?un.name+" \xB7 Select a destination":ia,7500)}hr.textContent=ia;function Rd(n){let t=n.manual,e=t.ride,i=yn.filter(s=>!s.owner&&(!s.gate.owner||s.gate===n.cell)&&(e?s.kind===e:s.ride?!1:Ln(t,s)<(s.kind==="sleep"&&t.z>21&&t.z<28?14:3.4))).sort((s,r)=>Ln(t,s)-Ln(t,r));for(let s of[...i.map(r=>r.gate),...bn.filter(r=>!r.owner&&!r.station?.owner).sort((r,a)=>Ln(t,r)-Ln(t,a)).slice(0,24)]){let r=Dn?[s]:af(n.cell,s);if(!(!r.length&&s!==n.cell)){t.z>21&&t.z<28&&t.x<-10&&t.x>-30&&!i.includes(s.station)&&os("Beds are busy. Resting nearby."),e&&!i.includes(s.station)&&os("No free seat \xB7 heading to the nearest path"),i.includes(s.station)&&lf(n,s.station),n.path=r,n.goal=s,r.length||vl(n);return}}n.manual=null,n.wait=5,os("No clear route. Choose another spot.")}function sa(n,t){if(!n||n!==oe())return;let e=he.getBoundingClientRect(),i=(t.clientX-e.left)/e.width,s=(t.clientY-e.top)/e.height;if(!t.ride&&!t.dest&&(i<0||i>1||s<0||s>1))return;let r=di(0,0,0)[1],a=di(0,0,1)[1];if(t.dest){Ti(),Ce("jump","",t.dest);return}let o={x:ge.left+i*(ge.right-ge.left),z:(s*100-r)/(a-r)};if(t.walk){Dn&&ee("pause").click(),Ti(),Ce("move","",o);return}n.manual=o;let{x:l,z:c}=n.manual;if(!t.ride&&window.dropPlay?.(n,l,c,t)){n.manual=null;return}Math.abs(l+84)<12&&Math.abs(c+6)<5?n.manual.ride="ship":Math.abs(l+52)<12&&Math.abs(c+8)<7?n.manual.ride="coaster":Math.abs(l+83)<9.5&&Math.abs(c-16)<7?n.manual.ride="pool":Math.abs(l+53)<10.5&&Math.abs(c-15)<7.5&&(n.manual.ride="cars"),l>107&&Math.abs(c)<3&&(n.manual.ride="tuk"),Math.abs(l-13.5)>3&&Math.abs(l-135)>3&&c>cs(l)&&c<Us(l)+6&&(n.manual.ride="boat");let f=yn.filter(m=>m.ride?.g).map(m=>{let[y,g]=di(m.x,m.height+.6,m.z);return{s:m,d:Math.hypot(y/100-i,(g/100-s)/Qe)*68/ce}}).sort((m,y)=>m.d-y.d)[0];f&&f.d<(["boat","tuk"].includes(f.s.kind)?3.5:2.2)&&(n.manual.ride=f.s.kind,n.manual.preferred=f.s),t.ride&&(n.manual.ride=t.ride),n.manual.ride==="boat"&&!n.manual.preferred&&(n.manual.preferred=yn.filter(m=>m.kind==="boat").sort((m,y)=>Math.abs(m.x-l)-Math.abs(y.x-l))[0]);let h=n.manual.ride,u=n.manual.preferred;if(n.manual=null,Ti(),h)return mi(h,u?yn.filter(m=>m.kind===h&&m.ride?.g).indexOf(u):void 0);pn();let p=n.pendingDrop={x:l,z:c};Ce("jump","",p).finally(()=>{n.pendingDrop===p&&(n.pendingDrop=null)})}function T2(n,t){n.parked=!1,n.manual=t;let e=n.manual.ride;n.wait=0,n.path=[],n.goal=null,n.action==="idle"&&!n.leaving&&rs(n),n===oe()&&(un=null,pn(),co=n,Si&&(_n=n)),Dn&&(n.next&&(n.next.owner=null,n.next=null),rs(n),n.action="idle",n.leaving=!1,Rd(n),n.goal&&(n.cell.owner=null,n.cell=n.goal,n.cell.owner=n,n.path=[],n.root.position.set(n.cell.x,.09,n.cell.z),vl(n)),qo(n,1),_n&&ls(1),$e(0)),hr.textContent===ia&&os(n.name+" \xB7 "+(e?as[e]:"Destination selected")+(Dn?"":" \xB7 On the way")),$e(0)}document.addEventListener("keydown",n=>{n.key==="Escape"&&(un=null,jt.classList.remove("choosing"),hr.textContent=ia)});var ar=add(he,"span","","destination"),ed=0,al=null;function Ti(){un=null,Ds.visible=!1,jt.classList.remove("choosing"),hr.textContent=ia,$e(0)}function E2(n){if(dialog.open)return;if(n!==oe()){Ti(),ml(n);return}let t=performance.now();if(al===n&&t-ed<570){al=null,Ti(),ml(n);return}al=n,ed=t,Id(n),window.focusPlayerGame?.(n)}function Id(n){n===oe()&&(pn(),clearTimeout($h),un=n,jt.classList.add("choosing"),hr.textContent=n.name+" \xB7 Select a destination or press Esc",$e(0))}jt.addEventListener("pointerdown",n=>{Xn=ss.size===1?je.find(t=>t===oe()&&(t.hit===n.target||t.tag===n.target)):null,ss.size>1&&(ar.hidden=!0)});jt.addEventListener("pointerup",n=>{if(ar.hidden=!0,Xn&&Ni){if(gd(n)){Xn=null,mi("dino");return}let t=A2(n);if(t!=null){Xn=null,mi("boat",t);return}let e=document.elementFromPoint(n.clientX,n.clientY)?.closest("[data-play]");if(e){window.joinPlay(Xn,e.dataset.play),Xn=null;return}let i=document.elementFromPoint(n.clientX,n.clientY)?.closest(".ride"),s=i&&Object.keys(as).find(r=>i.textContent.startsWith(as[r]));s?Pd(Xn,s):sa(Xn,n)}Xn=null});jt.addEventListener("click",n=>{if(!n.target.closest("button")&&!Ni){if(window.pickSushi?.(n))return;gd(n)?mi("dino"):ey(n)}});jt.addEventListener("pointercancel",()=>{Xn=null,ar.hidden=!0,hf()});var Kh=yn.filter(n=>n.kind==="boat"),jo=Kh.filter((n,t)=>t%2===0).map((n,t)=>{let e=add(he,"span","Board \u2193","boardHere");return e.hidden=!0,e});function hf(){for(let n of jo)n.hidden=!0}function A2(n){let t=1/0,e;for(let i=0;i<jo.length;i++){let s=jo[i];if(s.hidden)continue;let r=s.getBoundingClientRect(),a=Math.hypot(n.clientX-r.x-r.width/2,n.clientY-r.y-r.height/2);a<t&&a<Math.max(43,jt.clientWidth*3.8*ce/68)&&(t=a,e=i*2)}return e}window.drawLanding=()=>{if(!Xn||!Ni){hf();return}for(let n=0;n<jo.length;n++){let t=Kh[2*n],e=Kh[2*n+1],i=jo[n];i.hidden=!1,jn(i,(t.x+e.x)/2,t.height+.5,(t.z+e.z)/2)}};jt.addEventListener("pointermove",()=>window.drawLanding());jt.addEventListener("pointerup",hf);document.querySelectorAll("[data-zone]").forEach(n=>n.onclick=()=>wn(+n.dataset.zone));document.addEventListener("keydown",n=>{n.key==="Escape"&&Ti()});jt.addEventListener("dblclick",n=>{let t=je.find(e=>e.hit===n.target||e.tag===n.target);t&&!dialog.open&&(Ti(),ml(t))});var as={dino:"Dino Express",tuk:"Tuk-tuk",ship:"Pirate Ship",coaster:"Roller coaster",pool:"Swimming Pool",cars:"Bumper Cars",boat:"River boat"};function Pd(n,t){n===oe()&&bl(t)}function bl(n){mi(n)}for(let n of ao){let t=n.node.textContent==="Chao Phraya"?"boat":Object.keys(as).find(i=>as[i]===n.node.textContent);if(!t)continue;let e=n.node;n.node=add(he,"button",as[t]+" \u2197","gate ride"),e.remove(),n.node.dataset.ride=t,n.node.onclick=()=>bl(t),t==="boat"&&(n.x=0,n.z=cs(0))}pr();var co=null,ff=[["Little Japan",0,118.5],["Little Taiwan",91.5,103.5],["The Witching World",-97.5,118.5]];function Ld([n,t,e]){let i=oe();if(!i)return en(t,1-e*.6,46);i.liveRoom&&!confirm("Leave your current activity and go to "+n+"?")||sa(i,{dest:{x:t,z:e}})}var uf=[...ff,["Office",0,0],["Shopping District",-136,0],["Coffee Corner",-22,-15],["Swimming Pool","pool"],["Pirate Ship","ship"],["Roller Coaster","coaster"],["Bumper Cars","cars"],["Zoo",59,0],["Chinatown",136,8],["Night Market",135,66],["Tuk-tuk","tuk"],["Riverside",0,35],["River Boat","boat"],["Music Room",18,25.5],["Nap Room",-19.5,24],["Garden Walk",-190.5,-3],["Riverwalk Bridge",-102,31.5],["Shopping Arcade",-135,25.5],["Playground Bridge",-169.5,25.5],["Games Boulevard",-241.5,25.5],["Dino Express","dino"],["Japan Bridge",13.5,45],["Food Street",-35,97],["Festival",35,118.5]];for(let[n,[t]]of uf.entries())ee("go").add(new Option(t,n));ee("go").onchange=n=>{let t=uf[+n.target.value];if(!t)return;let[,e,i]=t;if(n.target.selectedIndex=0,ff.includes(t))return Ld(t);if(un=oe(),!un)return os("Use your personal link to move");typeof e=="string"?Pd(un,e):sa(un,{dest:{x:e,z:i}})};ee("follow").onclick=n=>{Si=!Si,_n=Si?un||co:null,n.target.textContent=Si?"Follow \u2713":"Follow",n.target.setAttribute("aria-pressed",Si),_n&&(Yo++,ls(1),$e(0))};function ls(n){if(!_n)return;let t=_n.root.position,e=Math.min(1,n*6);Ie+=(t.x-Ie)*e,Xe+=(-.6*t.z+.8*t.y-Xe)*e,ce+=(Math.max(ce,1)-ce)*e,Un(!1)}var Kr=document.createElementNS("http://www.w3.org/2000/svg","svg");Kr.innerHTML='<polyline stroke="#ffc635" stroke-width="4" stroke-dasharray="6 6" fill="none"/><circle r="8" stroke="#ffda55" stroke-width="4" fill="#812b3d"/>';he.append(Kr);he.route=()=>{let n=co;if(Kr.style.display=n?.manual?"block":"none",!n?.manual)return;let t=[n.root.position,n.next,...n.path,n.goal||n.manual].filter(Boolean).map(e=>{let[i,s]=di(e.x,e.y||ui(e.x,e.z)+.1,e.z);return[i*he.clientWidth/100,s*he.clientHeight/100]});Kr.firstChild.setAttribute("points",t.join(" ")),Kr.lastChild.setAttribute("cx",t.at(-1)[0]),Kr.lastChild.setAttribute("cy",t.at(-1)[1])};function C2(n,t,e,i,s){let r=e<7?[20,8,13,12,15,7,11][e]:e,a={7:.46,8:.32,9:.36,10:.37,11:.42,12:.22,13:.17,14:.3,19:.23,20:.085}[r]??.14;n.userData.lift=a,n.userData.shoe=r;let o=[16135268,16749603,16770650,5561233,3455742,10447094];for(let l of[-1,1]){let m=function(g,d,x,_,v,k,P,F=.03){return it(f,g,d,x,_,v,k,P,F)},y=function(g,d){let x=g.material.clone();return x.emissive.setHex(d),x.emissiveIntensity=.9,g.material=x,s.push(_=>x.emissiveIntensity=.8+.4*Math.cos(4*_)),g},c=n.children[l===1?2:0];c.children[1].visible=!1;let f=t(c);f.position.x=l*.055;let h=-.6-a,u=r===8?.382:r===11?.5:r===15?.53:.44,p=r===15?.95:r===20?.73:.84;if(r<=10){let g=r===7?.235:.068,d=r===7?.24:.075;if(m(0,-.46,-.11,u,.26,.32,i,.09),m(0,h+(-.48-h)/2,-.17,g,-.48-h,.103,r===9?Nt:vt),m(0,h+.03,-.17,g+.038,.06,.14,Nt),m(0,h+d/2,.34,u+.032,d,.43,r===7?vt:i),m(0,h+d+.075,.32,u,.17,.44,i,.08),m(0,(h+d-.48)/2,.075,u,.125,.51,i).rotation.x=.56,m(0,-.29,-.015,.375,.075,.43,i),r>=9)for(let x=-1;x<=1;x++)y(m(x*.12,h+.28,.41,.107,.129,.13,r===9?Nt:12450815,0),r===9?16762186:10349823).rotation.z=.78}else{let g=r===11?.35:r===14?.23:r===19?.09:.105,d=h+g;if(m(0,h+g/2,.13,u,g,p,r===17?o[4]:r===18?dt:vt,.05),m(0,d+(-.34-d)/2,.11,u,-.34-d,p-.03,i,.09),[11,12,14,19].includes(r)){let x=r===12?.94:r===19?.43:.71;m(0,-.46+x/2,0,.382,x,.446,i),m(0,-.46+x,0,.402,.1,.48,r===12?vt:Nt)}if(r===14||r===13)for(let x=0;x<2;x++)y(m(0,d+x*.15,.13,u+.024,.055,p+.02,x?16730621:4653055),x?16720623:64255);if(r===17)for(let x=0;x<6;x++)m(0,d+.045+x*.053,.13,u+.02,.055,p+.02,o[x]);if(r===15||r===16||r>20){m(0,-.32,.405,u,.355,.39,i,.13);for(let x of[-1,1])m(.103*x,-.31,.607,.065,.086,.05,vt),r!==15&&m(x*.17,-.146,.39,.145,r===21?.42:.16,.14,r===21?i:vt,.065);if(m(0,-.425,.65,r===15?.38:.13,.096,.16,r===15?16740892:vt),r===22)for(let x=-1;x<=1;x++)m(.12*x,-.134,.39,.045,.042,.19,vt)}if(r===18)for(let x=0;x<5;x++)m(Math.sin(x*2)*.148,-.39,.11+x*.18-.31,.37,.36,.36,16121855,.17);if(r===19){f.children.forEach(x=>x.position.y+=.14);for(let x of[-1,1])for(let _ of[-1,1])m(x*.18,h+.108,.12+_*.245,.13,.216,.216,Nt,.06)}if([13,19,20].includes(r))for(let x=0;x<3;x++)m(0,-.332,.035+x*.096,.29,.035,.032,r===20?11503702:dt);r===20&&m(0,-.495,.45,.405,.19,.09,2955028,.05)}}}window.cast=je;var qt=window.club;function R2(n){n.userData.lift=0,n.userData.shoe=-1;for(let e of[0,2])n.children[e].children[1].visible=!n.children[e].getObjectByName("moonBoot");let t=[];n.traverse(e=>{e.name==="garment"&&t.push(e)});for(let e of t)e.removeFromParent()}function Dd(n,t,e){if(R2(n),n.getObjectByName("moonSkirt")){let u=Object.values(t).filter(Boolean).map(p=>Number((p.base||p.id).slice(1).split("-")[0]));n.getObjectByName("moonBow").visible=!u.includes(0)&&!u.includes(7),n.getObjectByName("moonSkirt").visible=!u.includes(1)&&!u.includes(7),n.getObjectByName("moonPony").visible=!u.includes(6);for(let p of[0,2]){let m=n.children[p];m.getObjectByName("moonBoot").visible=!u.includes(2);for(let y of["moonShaft","moonTrim"])m.getObjectByName(y).visible=!u.includes(2)&&!u.includes(1)&&!u.includes(7);n.children[p+1].getObjectByName("moonCuff").visible=n.getObjectByName("moonBow").visible}}let i=u=>{let p=Pt(u,0,0,0);return p.name="garment",p},s=i(n),r=(...u)=>it(s,...u),a=[],o=n.children.slice(0,4),l=u=>{for(let p of[-1,1]){let m=Pt(s,p*.32,1.1,-.39);for(let y=0;y<6;y++)it(m,p*(.27+y*.14),.04+y*.115,0,.2,1.14-y*.075,.14,y%2?u:16771766).rotation.z=-p*.48;a.push(y=>m.rotation.y=p*(.24+Math.sin(y*4)*.45))}};function c(u){r(0,2.16,0,1.13,.24,.93,u);for(let p=-2;p<=2;p++)r(p*.22,2.34,.38,.14,p%2?.25:.46,.13,u);r(0,2.26,.5,.18,.18,.12,8645119).rotation.z=.78}function f(u,p){for(let m=0;m<4;m++)r(0,.68-p*m/4,0,.82+m*.12,p/4+.04,.64+.09*m,m===3?Nt:u)}function h(u){r(0,.69,-.53,1.2,1.5,.12,u).rotation.x=.19,r(0,1.26,-.35,1.21,.24,.44,Nt)}for(let u of Object.values(t)){if(!u)continue;let[p,m]=(u.base||u.id).slice(1).split("-").map(Number),y=parseInt(u.color.slice(1),16),g=2367530;if(p===0||p===7){r(0,.91,0,.75,.7,.53,y);for(let d of[-1,1])it(i(o[d<0?1:3]),0,-.14,0,.25,m===5?.25:.5,.36,y);if([0,1,4,7].includes(m)||p===7){for(let d of[-1,1])r(d*.12,1.08,.3,.13,.36,.05,m===1?vt:dt).rotation.z=.47*d;r(0,.94,.345,.075,.33,.06,ze),r(0,1.13,.36,.12,.11,.06,Nt).rotation.z=.785;for(let d=0;d<3;d++)r(.12,.68+d*.11,.29,.043,.043,.04,Nt)}if(p===0){if(m===1&&r(0,.47,-.32,.8,.71,.12,y),[3,9,10,11].includes(m)&&f(y,m===11?.36:.65),m===4&&r(-.21,1.05,.31,.19,.07,.05,Nt),(m===2||m===5)&&r(.17,.94,.3,.2,.18,.05,dt),m===6||m===8)for(let d=-2;d<=2;d++)r(.13*d,.9,.3,.064,.62,.05,dt).rotation.z=m===8?.35:0;m>=9&&r(0,.8,.33,.83,.15,.09,15974253)}else{if([0,1,7,10].includes(m)&&h(m===7?ze:y),m<2&&c(Nt),[1,3,9,10].includes(m)&&f(y,.62),m===2&&(r(0,2.11,0,1.47,.23,1,vt),r(0,2.29,0,.84,.33,.72,vt),r(.19,1.58,.45,.28,.25,.1,vt)),m===3)for(let d=0;d<6;d++)r(0,2.14+.13*d,0,1.27-d*.2,.15,1.18-d*.19,y);if(m===4){r(0,2,0,1.15,.5,1.1,Tn);for(let d=0;d<5;d++)r(0,.7+d*.32,-.49,.26,.32,.46,Nt).rotation.x=.6;r(0,1.78,.55,1,.23,.33,Tn)}if([5,8].includes(m)&&(r(0,1.7,0,1.17,1.08,1,dt),r(0,1.68,.52,1.04,.63,.15,m===5?3438746:vt),r(0,1.77,.61,.79,.08,.02,9169151)),m===6&&(l(dt),r(0,2.48,0,.86,.08,.65,Nt)),m===9&&r(0,1.59,.47,1,.2,.1,Nt),m===11){for(let d=0;d<6;d++)r(.026*d*d,2+d*.14,0,1-d*.15,.2,.85-d*.1,Nt);r(0,.53,0,1,.84,.78,Nt)}}}else if(p===2)C2(n,i,m,y,a);else if(p===1)if(p===1&&(m===4||m===6))f(y,m===4?.56:.29);else for(let d of[0,2]){let x=i(o[d]),_=p===1&&m>=3?.41:.337;p===1?(it(x,0,m===2?-.1:-.22,0,_,m===2?.29:.51,.41,y),m===5&&it(x,0,-.39,.03,.46,.19,.48,y),m===1&&it(x,0,-.25,.225,.26,.04,.02,dt)):(it(x,0,-.49,.06,.36,.23,.51,y),it(x,0,-.58,.06,.37,m===5?.19:.063,.52,m===2?dt:vt),m===1&&it(x,0,-.65,-.1,.16,.21,.13,y),m===3&&it(x,0,-.31,0,.37,.46,.42,y),m>=2&&it(x,0,-.43,.23,.33,.085,.21,m===6?Nt:dt))}else if(p===3){for(let d of[-1,1])r(d*.23,1.58,.457,.49,.31,.1,y).rotation.z=d*(m%3)*.22,r(.18*d,1.58,.53,.135,.105,.04,vt),[1,2,6].includes(m)&&(r(d*.48,2.09,.1,.32,m===1?.32:.65,.25,y,.12).rotation.z=-d*.34),(m===6||m===0)&&(r(d*.56,1.74,.45,.2,.55,.1,Nt).rotation.z=-d*.62);m===3&&r(0,1.96,0,1.17,.61,1,y),m===4&&r(.13,1.39,.47,.34,.22,.09,y)}else if(p===4||p===5){if(u.slot==="head"&&(m===6?c(Nt):(r(0,2.07,0,m===8?1.65:1.33,.12,1.17,y),r(0,2.27,0,1,.38,.86,y),r(0,2.2,0,1.03,.11,.91,ze))),u.slot==="mask"&&r(0,1.59,.47,1,m===5?.4:.22,.16,g),u.slot==="ears")for(let d of[-1,1])r(d*.56,1.49,0,.18,p===5?.46:.18,.3,y);if(u.slot==="neck"&&r(0,1.14,.33,.26,.21,.07,Nt),u.slot==="hand"){let d=i(o[3]);if(it(d,.22,-.52,.25,.54,.57,.18,y),p===4&&m===5&&(it(d,.45,.18,0,.06,1.86,.06,ie),it(d,.45,1.2,0,1.79,.22,1.38,y)),p===5&&(it(d,.22,-.52,.355,.38,.34,.05,vt),m===0&&it(d,.22,-.79,.55,.8,.08,.61,y),m===3&&it(d,.22,-.52,.43,.28,.28,.2,I2),m===4))for(let x of[-1,1])it(d,.22+x*.31,-.52,.34,.15,.42,.13,Le)}u.slot==="back"&&(p===4?l(y):r(0,.87,-.47,.83,1,.5,y))}else if(p===6){if(r(0,1.99,0,1.07,.46,.93,y,.16),[0,1,2,6].includes(m))for(let d of[-1,1])r(d*.49,1.55,0,.24,m===2?1.44:.82,.73,y,.11);m===4&&r(0,1.26,.36,.66,.35,.24,y),m===5&&r(0,2.36,0,.22,.74,.9,y)}else if(p===8){if(m===0&&l(Nt),m===1&&c(10939130),m===4&&h(ze),m===2||m===5){let d=Pt(s,1,.48,0);for(let x=0;x<5;x++)it(d,x*.18,.12*Math.sin(x),0,.32,.36,.4,m===2?Nt:dt,.11);it(d,0,.1,.21,.07,.07,.04,vt),a.push(x=>d.position.y=.52+.17*Math.sin(x*3))}if(m===3||m===6){m===6&&h(5787053);for(let d=0;d<9;d++){let x=r(0,0,0,.093,.1,.1,Nt);a.push(_=>x.position.set(Math.sin(_+d)*.89,(_+d*.32)%2.7,.65*Math.cos(_+d)))}}}}return e&&(r(0,2.32,0,.65,.54,.61,Le),r(0,2.71,0,.27,.28,.26,Nt),r(.81,1.6,0,.036,2.3,.036,dt),r(.81,2.78,0,.62,.77,.6,ze,.25)),a}var I2=12240334,eo=new Co({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});function Ud(){let n=new Ro,t=new Do(16772564,2.2);return t.position.set(-3,6,7),n.add(t,new Lo(16774115,12362390,2.15)),n}function Nd(n,t){let e=n.body.clone();e.position.set(0,0,0),e.scale.setScalar(1),e.rotation.set(0,0,0);for(let i=0;i<4;i++)e.children[i].rotation.set(0,0,0);return Dd(e,t,qt.born(qt.uid(n))),e.position.y=e.userData.lift,e}window.paintAvatar=(n,t,e,i)=>{let s=Ud(),r=Nd(t,e);s.add(r),r.rotation.y=-.43;let a=new As(-1.82,1.82,1.72,-1.72,.1,50);a.position.set(0,2.4,8),a.lookAt(0,1.32,0),r.userData.rabbit&&(a.zoom=.73,a.position.y=3,a.lookAt(0,1.94,0),a.updateProjectionMatrix()),eo.setSize(i*2,i*2,!1),eo.render(s,a);let o=add(n,"canvas","","portrait");o.width=o.height=i*2,o.style.width=i+"px",o.setAttribute("aria-label",t.name),o.getContext("2d").drawImage(eo.domElement,0,0)};window.partyRoom=(n,t,e)=>{for(let i=0;i<t.length;i+=6){let u=function(p){!a.isConnected||!dialog.open||(l.forEach((m,y)=>{let g=Dn||Math.sin(p*46e-5+y*4)<.72;m.position.y=g?.46:.03+m.userData.lift,m.children[0].rotation.x=m.children[2].rotation.x=g?-1.47:0,m.children[3].rotation.z=Dn?0:.3+.31*Math.sin(p*.002+y)}),eo.setSize(960,486,!1),eo.render(s,c),a.getContext("2d").drawImage(eo.domElement,0,0),!Dn&&dialog.open&&setTimeout(()=>u(performance.now()),230))},s=Ud(),r=add(n,"div","","restaurant"),a=add(r,"canvas"),o=t.slice(i,i+6),l=[];a.width=960,a.height=486;let c=new As(-7,7,3.7,-3.7,.1,60);c.position.set(0,8,14),c.lookAt(0,1.5,0);let f={Beach:Ei,Birthday:10832744,Garden:Tn}[e.theme]||ze;it(s,0,-.18,0,24,.36,18,12817768),it(s,0,3,-3.6,22,7,.2,f),fn(s,0,3.23,-3.3,5.7,1.1,e.id==="china-2027"?["321 \u70E7\u70E4"]:[e.title],"#52121a","#ffde89");for(let p of[-6,-4,4,6]){it(s,p,3.5,-2.9,.85,1.09,.85,Le,.3);for(let m of[-1,1])it(s,p,3.5+m*.54,-2.9,.45,.16,.45,Nt)}it(s,0,.86,0,6.6,.25,2.14,8860458,.12);for(let p=-3;p<=3;p++){it(s,p,1,0,.89,.09,1.14,dt,.04);for(let m=-1;m<=1;m++)it(s,p+m*.22,1.13,0,.2,.2,.57,[Tn,Le,Nt,ie][(p+3)%4]),p<0&&it(s,p+m*.22,1.15,.3,.032,.04,.8,ie)}o.forEach((p,m)=>{let y=Nd(p,qt.wardrobe(qt.uid(p))),g=[-2,0,2,-4.25,4.25,0][m],d=m<3?-1.46:m===5?2:0;y.position.set(g,y.userData.lift,d),y.rotation.y=-g*.18,s.add(y),l.push(y),it(s,g,.3,d,.96,.6,.87,vt)});let h=add(r,"div","","names");for(let p of o)btn(h,p.name,()=>qt.profile(p));u(0)}};window.greet=(n,t)=>{Ad(n),n.tag.textContent=n.name+" \xB7 "+t,setTimeout(()=>n.tag.textContent=n.name,2600)};ee("reset").onclick=()=>{Ti(),wn(0)};window.dressTick=n=>{if(n.hero){let s=n.body.getObjectByName("moonPony");s&&(s.rotation.z=.014*Math.sin(pi*3))}let t=n.profile.giantBadge&&!n.play&&!n.seat&&!n.jpSuit&&!n.twHide;n.profile.giantBadge&&n.hit.classList.toggle("giantHit",!!t);let e=n.action!=="idle"&&!!n.seat,i=t?4.15:e?n.action==="tuk"?1.02:1.22:n.profile.manager?1.78:1.5;window.magicTick?.(n),n.play&&(n.body.position.y=(n.body.userData.lift||0)*i*(n.play.size??1)*(n.magicScale||1)),n.body.scale.setScalar(i*(n.play?.size??1)*(n.magicScale||1)),n.play||(n.body.position.y=(n.poseY||0)+(e||n.action==="sleep"?0:(n.body.userData.lift||0)*n.body.scale.x)),n.fx?.forEach(s=>s(pi)),n.envelope&&(n.envelope.hidden=n.hit.hidden,jn(n.envelope,n.root.position.x+1.4,n.root.position.y+i*2.74,n.root.position.z)),n.bubble&&(n.bubble.hidden=n.hit.hidden||!(n.tag.classList.contains("active")||n===un),jn(n.bubble,n.root.position.x,n.root.position.y+i*2.75+.94,n.root.position.z))};window.updateCast=()=>{for(let n of qt.all("person").reverse()){let t=je.find(e=>qt.uid(e)===n.id);if(!t){let e={...n.data,id:n.id,look:Fs.length,scale:1};Fs.push(e),Md(Fs.length-1,e),t=je.at(-1)}Object.assign(t.profile,n.data),t.name=t.tag.title=t.tag.textContent=n.data.name,t.tag.classList.toggle("manager",n.data.manager),t.tag.classList.toggle("giantBadge",!!n.data.giantBadge),t.hit.setAttribute("aria-label",t.name),[...ks.options].some(e=>e.value===n.data.department)||ks.add(new Option(n.data.department,n.data.department))}for(let n of je){let t=qt.uid(n),e=qt.wardrobe(t),i=qt.born(t),s=JSON.stringify([e,i]);cd(n,qt.one("expression",t)?.mood||""),n.lookKey!==s&&(n.fx=Dd(n.body,e,i),n.lookKey=s),t===qt.current()&&qt.unread()?(n.envelope??=add(he,"button","","letter"),n.envelope.textContent="\u2709 "+qt.unread(),n.envelope.onclick=()=>document.getElementById("mail").click()):(n.envelope?.remove(),n.envelope=null);let r=qt.one("profile",t)?.status;r?(n.bubble??=add(he,"span","","bubble"),n.bubble.textContent=r):n.bubble&&(n.bubble.remove(),n.bubble=null)}$e(0)};window.updateCast();window.startClub();function P2(n){let c=(d,x,_,v,k,P,F)=>it(n,d,x,_,v,k,P,F,0),f=(d,x,_,v,k,P=.022)=>c(d,P-.04,x,_,.08,v,k);function h(d,x,_=4,v=5603152){f(d+.38,x+.4,2.75,2.35,6849873,.076),c(d,_*.43,x,.52,_*.86,.56,ie),c(d,_*.77,x,2.85,1.75,2.65,v),c(d-.42,_*.77+1.19,x-.16,1.95,.85,1.86,v===3563083?5603152:9154130),c(d+.98,_*.77+.76,x+.55,1.2,.69,1.33,v)}function u(d,x,_,v=!1,k=12801097){c(d,.24,x,v?1.24:_,.42,v?_:1.24,12155220),c(d,.58,x,v?1.12:_-.15,.42,v?_-.15:1.12,3563083);for(let P=.5;P<_;P+=.85){let F=P-_/2;c(d+(v?0:F),.88+.12*Math.cos(P*5),x+(v?F:0),.52,.38,.5,Math.floor(P)%3?k:He)}}function p(d,x){for(let _ of[-1,1])c(d+_*1.4,.38,x,.32,.72,1.36,vt);for(let _ of[-1,0,1])c(d,.81,x+_*.43,4.25,.18,.37,ie);c(d,1.29,x-.58,4.25,.75,.24,10051903)}function m(d,x,_=He){c(d,1.67,x,.21,3.28,.21,vt),c(d,.27,x,.6,.52,.6,vt),c(d,3.28,x,.76,1.04,.76,_),c(d,3.91,x,1,.22,1,vt),c(d,4.14,x,.4,.26,.4,Nt)}function y(d,x,_){c(d,1,x,6,2,3.45,_),c(d,2.04,x,6.42,.2,3.88,16769452);for(let v of[-1,1])c(d+v*2.67,3.1,x,.24,2.7,.25,ie);for(let v=-3;v<=3;v++)c(d+v*.94,4.69,x,.94,.26,4.43,v%2?_:dt).rotation.x=.16,c(d+v*.94,4.06,x+2.12,.94,.59,.28,v%2?_:dt),c(d+v*.65,2.37,x+.83,.42,.53,.43,[12801097,Tn,He][(v+3)%3]);for(let v of[-1,1])ta(n,d+v*3.6,x+1)}function g(d,x,_){for(let v of[-1,1])c(d+v*_/2,3.25,x,.2,6.5,.2,ie);for(let v=0;v<_;v++){let k=6.52-1.53*Math.sin(Math.PI*v/_);c(d+v-_/2,k,x,1.1,.1,.1,vt).rotation.z=-.22*Math.cos(Math.PI*v/_),v%2&&c(d+v-_/2,k-.38,x,.48,.69,.48,[12801097,He,dt,2714224][(v>>1)%4])}}f(-256,-33,171,21.95,9612657);for(let d=0;d<43;d++){let x=-340+d*3.92;h(x,-40+1.2*Math.sin(d*3.4),4.6+1.3*Math.sin(d),d%3?3563083:5603152),d%3!==1&&h(x+1.45,-35+.83*Math.cos(d),3.75,d%2?5603152:3563083)}f(-256,-26,168,4.6,14925458,.064);for(let d=-338;d<-172;d+=12)m(d,-28.8);f(-190,-2,39,43,9612657),f(-190,-2.6,42,5.2,14925458,.07),f(-210,-2,2.6,45,14925458,.08);for(let d of[-202,-190,-177]){for(let x of[-14,9]){f(d,x,11.8,14,16769452,.048),f(d,x,11.22,13.42,x<0?14067582:14858630,.066),f(d,x+8,4,4.3,14925458,.075);for(let _ of[-1,1])u(d+4.17*_,x+7.53,2.9,!1,d===-190?15567513:12801097)}for(let x=0;x<6;x++)f(d-5+x*2,-2.55,1.88,3.8,15980716,.088);u(d,-22.3,10,!1,16033376)}for(let d of[-208.4,-196,-183.5,-171.8]){for(let x of[-22,-8,1,15]){if(x===15||x===-8){u(d,x-1,2.8,!0,16102565);continue}h(d,x,x===1?3.45:4.3,d<-190?3563083:5603152)}m(d,-4.7)}for(let d of[-202,-190,-177])p(d,-.36);for(let d of[-202,-177])y(d,-31,d===-202?12801097:2714224);g(-190,-21,34),f(-242,-2,63,43,9612657),f(-242,15,62,8,14925458,.059);for(let d=0;d<14;d++){let x=-272+d*4.65;h(x,-22+Math.sin(d*2),3.5+Math.sin(d),d%2?3563083:5603152),d%3===1&&h(x,-17,3.1)}for(let d of[-273,-212.2])for(let x=-16;x<=13;x+=4.5)h(d,x,4+Math.sin(x),3563083);for(let d=0;d<7;d++)h(-264+d*3,7+1.3*Math.sin(d),3.2,5603152);for(let d of[-1,1]){let x=-242+d*28;y(x,14,d===1?2714224:12801097),u(x,18,9),m(x-d*4,18);for(let _=0;_<4;_++)c(-242+d*(5+_*3.85),2.5,9.35,.31,5,.31,ie);for(let _=0;_<14;_++)c(-242+d*(4.2+_),5.2,9.35,.99,.28,2.4,_%2?2714224:dt).rotation.x=.17}f(-308,-2,67,43,8693610);for(let[d,x]of[[-329,12],[-306,10],[-285,10]]){for(let _ of[-1,1]){let v=d+_*(x-1.15);for(let P of[-17,-11,-5,1])P===1||P===-11?u(v,P,3.5,!0,16028009):h(v,P,3.4+Math.sin(P),P<0?3563083:5603152);for(let P=0;P<3;P++)c(d+_*(4.9+P*1.35),.48,18,1.13,.38,2.32,P%2?dt:2714224);let k=d+_*6.32;c(k,1.65,17,.14,3.1,.14,ie);for(let P=-2;P<=2;P++)c(k+P*.79,3.15-.16*Math.abs(P),17,.79,.34,3.14,P%2?dt:d===-306?2714224:12801097);m(d+_*3.1,18.9)}for(let _=-8;_<=8;_++)c(d+_*.93,11.56,-16.4,.9,.47,.53,_%2?dt:2714224),c(d+_*.93,.61,5,.8,.22,.35,dt);for(let _=0;_<12;_++)f(d+(_%2?-1:1)*(3+_%5),7+_*.76,1.17,.13,11071471,.49);g(d,-22,18)}for(let d of[-339,-318,-295,-274,-227,-216,-196,-183])u(d,20.75,5),m(d,20.57);for(let d of[-337,-331,-325,-291,-285,-279]){let x=2.5+1.2*Math.sin(d);c(d,.52,35,4.3,1.04,3,3754099);for(let _=-1;_<=1;_++)c(d+_*.99,1+x*.5,35,.74,x+.66*Math.cos(d+_),.74,_?7827900:7527133).rotation.z=-_*.26}for(let d of[-1,1])for(let x=d<0?3:0;x<7;x++){let _=-308+d*(26+2*Math.sin(x)),v=47+x*4;c(_,.48,v,2.35,.87,2.42,3622258),c(_,1.03,v,1.66,.25,1.72,x%2?8772318:12753919),c(_,1.71,v,1,1.3,1,5852815)}}var nn={},cn=5369838,Os=7819746,qn=14238835,He=16763986,zn=2236472,ii=[qn,He,cn,Os,8439894,16744773],L2=[["run","Fashion Runway",-152,56,8,16,8],["fans","Front Row",-163,56,3,14,7],["mystery","The Mystery Claw",-134,49,9,9,6],["king","Royal Throne",-114,49,8,9,1],["disco","Disco Plaza",-125,67,18,8,15],["racer","Rainbow Racer",-329,-3,12,22,4],["spiral","Extreme Spiral",-306,-3,10,22,4],["raft","Family Raft",-285,-3,10,22,6],["mega","Mega Roller Coaster",-242,-3,32,22,16],["claw","Human Claw",-202,-14,7,10,4],["cake","Birthday Cake",-190,-14,7,10,5],["keys","Giant Keyboard",-177,9,7,10,6],["cannon","Human Cannon",-202,9,7,10,6],["bounce","Trampoline",-190,9,6,10,4],["sumo","Sumo Arena",-177,-14,5,10,2],["ufo","UFO Invasion",-308,54,33,23,16],["space","Zero Gravity",-222,54,51,23,30]];for(let[n,t,e,i,s,r,a]of L2)nn[n]={id:n,title:t,x:e,z:i,w:s,d:r,cap:a,players:[],t:0,running:!1,mode:0,anim:[],theme:0};var Gh=new Map;function Oi(n,t,e,i,s,r,a=1){let o=e+"-"+a;Gh.has(o)||Gh.set(o,new ei({color:e,transparent:a<1,opacity:a,depthWrite:a===1,roughness:.39,side:Qn}));let l=new Be(t,Gh.get(o));return n.add(l),l.position.set(i,s,r),l}function fr(n,t,e,i,s,r,a,o=24){return Oi(n,new Cs(s,s,r,o),a,t,e,i)}function xn(n,t,e,i,s,r,a=1){return Oi(n,new qr(s,16,12),r,t,e,i,a)}function wi(n,t,e,i,s,r,a){return Oi(n,new nr(s,r,7,44),a,t,e,i)}function Qh(n,t,e,i,s){let r=[];for(let l=0;l<t;l++)r.push(...e.map(c=>(Math.random()-.5)*c));let a=new ln;a.setAttribute("position",new Re(r,3));let o=new Io(a,new Vr({size:s,color:i,transparent:!0,opacity:.87}));return n.add(o),o}function D2(n,t){let{id:e,x:i,z:s,w:r,d:a}=n,o=n.root=Pt(Me,i,0,s),l=Pt(t,i,0,s),c=(...x)=>it(l,...x),f=(...x)=>fr(l,...x),h=(...x)=>xn(l,...x),u=(...x)=>wi(l,...x);function p(x){n.anim.push(x)}function m(x,_,v,k,P,F){return Oi(o,new ai(k,P,F),9760511,x,_,v,.135)}function y(x,_,v,k){for(let P=-v;P<=v;P++)c(P*.85,x,_,.29,.29,.27,P%2?k:dt)}if(e==="run"){o.scale.x=l.scale.x=1.28,o.scale.z=l.scale.z=1.18,c(0,.37,0,10,.74,26,vt),c(0,.76,0,6,.08,26,ze),c(0,4,-11,12,8,.6,zn),fn(o,0,6,-10.4,9.3,2.1,["FASHION WEEK"],"#281623","#ffdeb1");for(let x of[-1,1]){c(x*3,.81,0,.13,.07,26,Nt),c(x*5,4,-10,1.2,8,.32,ze);for(let v=-8;v<=10;v+=3)h(x*4.4,.92,v,.19,He);let _=Oi(o,new Xr(2.17,9,16),16769952,x*2,5,-2,.13);p(v=>{_.position.z=-7+14*(te(v%8/3)-te((v%8-5)/3)),_.rotation.z=x*.35+.24*Math.sin(v)}),c(x*4.4,8,-2,.75,.78,1,vt),c(x*4.4,7.6,-2,.68,.16,.85,He)}c(0,8,-10,9,.18,.23,vt);for(let x of[-1,1]){let _=x*3.9;c(_,1.45,11,.88,1.45,.79,vt),c(_,2.54,11,1,1,.9,dt),c(_,3,11,1.13,.42,1,vt),c(_,2.48,10.46,1,.67,.36,vt);let v=xn(o,_,2.91,10.25,.45,16776429);p(k=>v.visible=n.running&&!Je&&k%8>4&&k%8<4.18)}}else if(e==="fans")for(let x=-3;x<=3;x++)c(0,.58,x*3,2.8,1.1,2.2,ze),c(-1.24,1.57,x*3,.4,1.66,2.22,zn);else if(e==="mystery")z2(n,o,l);else if(e==="king"){c(0,.15,1,10,.3,10,ze);for(let x=0;x<3;x++)c(0,.3+x*.31,0,9-x*1.2,.32,7-x,Nt);c(0,3.7,-1.7,5,6,1,Nt),c(0,3.75,-1.2,4.36,5,.8,ze),c(0,1.32,0,5,1,3.5,ze);for(let x of[-1,1])c(x*2.35,1.87,0,.74,1.77,4,Nt),h(x*2.35,2.88,1.63,.51,He),c(x*4,4,-3,2,8,.4,ze);for(let x=-2;x<=2;x++){let _=7+Math.abs(x%2)*.44;c(x,_,-1.72,.82,1,.5,He).rotation.z=.78,h(x,_+.72,-1.72,.21,Le)}Oi(o,new Xr(3,10,12),He,0,5,0,.095)}else if(e==="disco"){c(0,.23,0,33,.46,12,vt);for(let _=-7;_<=7;_++)for(let v=-2;v<=2;v++){let k=it(o,_*2,.49,v*2,1.92,.1,1.92,qn);p(P=>k.material=Mn[ii[(Math.floor(P*2)+_+10+v+n.theme*2)%6]]||k.material)}for(let _ of ii)c(0,.16,0,.1,.1,.1,_);let x=Pt(o,0,6.4,-2);xn(x,0,0,0,1.45,11586797);for(let _=0;_<48;_++){let v=_*ke/12,k=Math.floor(_/12)*.58-.9;it(x,1.46*Math.cos(v)*Math.cos(k),1.45*Math.sin(k),1.46*Math.sin(v)*Math.cos(k),.39,.39,.39,ii[_%6])}p(_=>x.rotation.y=_);for(let _ of[-1,1]){c(_*15,2,-4,2.2,4,2,vt);for(let v of[1.1,2.8])u(_*15,v,-2.98,.61,.14,dt)}}else if(e==="claw"){c(0,.7,0,11,1.4,7,qn),c(0,4,-3.46,10,7,.3,4861281);for(let x of[-1,1])c(x*5,4,0,.38,7.4,7,He);c(0,8,-3,11,.8,1,qn),y(8,3.52,5,Nt),m(0,4,3.31,10,6,.1),n.hook=Pt(o,0,6.5,0),n.wire=it(o,0,7,0,.13,1,.13,dt);for(let x of[-1,1])it(n.hook,x*.53,-.52,0,.19,1.27,.28,dt).rotation.z=x*.55;c(4,.5,4,2.2,1,2,vt)}else if(e==="cake"){for(let x=0;x<3;x++){let _=5.66-x*1.62;f(0,1+x*1.63,0,_,1.87,16029596),f(0,1.89+x*1.63,0,_+.1,.34,dt);for(let v=0;v<12;v++)h(_*.94*Math.cos(v*ke/12),2.15+x*1.63,_*.94*Math.sin(v*ke/12),.26,Le)}n.flames=[];for(let x=-1;x<=1;x++)c(x,6,0,.34,1.56,.34,ii[x+2]),n.flames.push(xn(o,x,6.98,0,.31,He))}else if(e==="keys"){n.keys=[],c(0,.25,0,11.8,.5,10,zn);for(let x=0;x<12;x++){let _=(x%4-1.5)*2.78,v=(Math.floor(x/4)-1)*3,k=it(o,_,.81,v,2.61,.86,2.79,dt);n.keys.push(k);let P=fn(k,0,.46,0,1.27,1.2,["QWERASDFZXCV"[x]],"#fff0cf","#31284a");P.rotation.x=-1.57}}else if(e==="cannon"){for(let _ of[-1,1]){let v=f(-2,1.45,2+_*1.25,1.4,.4,Nt);v.rotation.x=1.57}let x=f(-2,2.63,2,1.51,5,zn);x.rotation.z=-.58,f(-.62,4.75,2,1.78,.6,Le).rotation.z=-.58;for(let _=0;_<3;_++)f(3,.23+_*.09,-2,2.5-_*.68,.14,_%2?dt:Le)}else if(e==="bounce"||e==="sumo"){if(f(0,.8,0,5.55,1.4,e==="sumo"?Le:Ei),f(0,1.56,0,5.1,.24,e==="sumo"?15381863:zn),u(0,1.64,0,5.22,.43,e==="sumo"?Nt:cn).rotation.x=1.57,u(0,1.7,0,3.55,.08,dt).rotation.x=1.57,e==="bounce")for(let x of[-1,1])f(x*4.8,1.63,-3,1.4,2.54,qn)}else e==="space"?(U2(n,o,l),o.scale.x=l.scale.x=1.48):N2(n,o,l);let g=e==="cake"?s-4:e==="ufo"?s+10:e==="mega"?s+22:e==="space"||e==="run"?s+15:e==="fans"?s+10:e==="disco"?s+6:s+a*.73;de(n.title,i,g,.45,()=>mi(e));let d=ao.at(-1).node;d.dataset.play=e,d.classList.add("playSign"),n.label=d}function U2(n,t,e){let i=it(t,0,-.28,0,69,.55,48,1052204);i.material=new li({uniforms:{phase:{value:0}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec2 v;uniform float phase;
 float noise(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.545);}
 void main(){vec2 p=v-.5;float wave=p.y+.54*p.x+.044*sin(p.x*13.+phase);
 float f=exp(-7.*abs(wave))*(.5+.5*noise(floor(v*260.)));
 vec3 c=mix(vec3(.043,.047,.155),vec3(.295,.12,.54),f);
 c+=vec3(.025,.19,.36)*exp(-13.*abs(wave+.12));
 if(noise(floor(v*vec2(310.,190.)))>.993)c+=vec3(.6);
 gl_FragColor=vec4(c,1.);}`}),n.sky=i,xn(t,0,0,0,1,8549605,.066).scale.set(26,10,18);for(let o=0;o<3;o++){let l=wi(t,0,.25,0,25+o*.77,.12,o===0?cn:Os);l.rotation.x=1.57,l.scale.y=.73}for(let o of[-1,1]){let l=Oi(t,new nr(25,.115,8,72,Math.PI),8420044,0,.3,0);l.scale.y=.39,l.rotation.x=o*.56;for(let c=-2;c<=2;c++){let f=c*.41;it(e,o*26*Math.cos(f),.51,18.4*Math.sin(f),1.72,.94,2.7,5132931).rotation.y=-o*f,it(e,o*26*Math.cos(f),1,18.4*Math.sin(f),1.06,.12,2,cn).rotation.y=-o*f}}n.planets=[[-14,3,-5,3.33,7882205],[0,3,3,2.28,1477059],[14,4,-4,3.03,15565649]];for(let[o,l,c,f,h]of n.planets){let u=Pt(t,o,l,c);xn(u,0,0,0,f,h);for(let p=0;p<3;p++)wi(u,0,0,0,f*(1.26+p*.11),.084,p===1?dt:cn).rotation.set(1.22,.32,.17);for(let p=0;p<10;p++)xn(u,Math.cos(p*2.4)*f*.91,Math.sin(p*1.3)*f*.65,.51*f,.12+p%3*.1,dt,.54);n.anim.push(p=>{u.position.y=l+.35*Math.sin(p*.53+o),u.rotation.z=.25*Math.sin(p*.3+o)})}n.hole=Pt(t,-19,2.5,8),xn(n.hole,0,0,0,2.03,393241);for(let o=0;o<6;o++){let l=wi(n.hole,.18*Math.sin(o),0,0,2.19+o*.26,.09,o%2?11170815:5557503);l.rotation.x=.5+o*.16}let r=Qh(n.hole,260,[8,7,2],12503807,.12),a=Qh(t,innerWidth<700?290:870,[66,13,39],16770046,.081);n.props=[];for(let o=0;o<7;o++){let l=Pt(t,-24+o*8,2,11*(o%2?1:-1)),c=(...h)=>it(l,...h);if(o===0&&(c(0,0,0,1.55,.16,1.5,vt),c(0,.8,-.67,1.52,1.57,.18,Os),c(0,-.45,0,.2,1,.2,dt),c(0,-1,0,1.58,.16,.35,dt)),o===1&&(c(0,0,0,1.82,.12,1.32,dt),c(0,.72,-.6,1.79,1.36,.13,zn),c(0,.71,-.51,1.59,1.14,.04,cn)),o===2&&(fr(l,0,0,0,.56,1.08,dt),wi(l,.58,0,0,.37,.083,dt),fr(l,0,.55,0,.45,.04,ie)),o===3)for(let h=0;h<3;h++)c(h*.5,0,0,1,.05,1.48,dt).rotation.z=h*.47;o===4&&(xn(l,0,0,0,.98,dt),c(0,0,.56,1.68,1.05,.88,zn,.32)),o===5&&(c(0,0,0,1.28,1.38,.56,qn),c(0,.42,0,2.26,.56,.62,qn)),o===6&&xn(l,0,0,0,1.23,7656391),n.props.push(l);let f=l.position.clone();n.anim.push(h=>{let{fly:u,until:p}=l.userData;if(u?.play?.id==="space"&&h<p&&n.running){let m=u.root.position;l.position.lerp(Kt((m.x-n.x+2)/1.48,m.y+1.2,m.z-n.z),.15),l.rotation.y=h;return}l.userData.fly=null,l.position.lerp(f,.14),l.position.y=2.72+1.04*Math.sin(h*.63+o),l.rotation.set(.22*h,.42*Math.sin(h),h*.37+o)})}n.anim.push(o=>{n.hole.rotation.z=o,r.rotation.z=o,a.rotation.y=.085*Math.sin(o*.2),i.material.uniforms.phase.value=o*.17})}var gl=!1;function ho(){if(gl)return;gl=!0;let n=Pt(Me,0,0,0);it(n,-256,-.7,26,172,1,104,1974848),it(n,-256,-.13,-12,172,.24,64,15325642),it(n,-256,-.06,25,172,.14,10,4671065);for(let t=0;t<43;t++)it(n,-340+t*4,.05,25,2,.04,.17,dt);for(let t of[20,30])it(n,-256,.06,t,172,.12,.51,He);P2(n),it(n,-136,-.11,58,68,.29,34,5324871),it(n,-136,.06,55,68,.11,29,4601150);for(let t=-168;t<-102;t+=4)it(n,t,.135,42,3.76,.05,.33,Nt);for(let t of Object.values(nn))D2(t,n);oo(n),de("ADVENTURE WORLD",-307,22,.4),de("COSMIC WORLD",-265,29,.4),de("Fashion Plaza \u2193",-158,28,.6,()=>wn(6)),de("Shopping \u2191",-164,38,.6,()=>wn(5)),de("Zero Gravity \u2193",-230,28,.6,()=>wn(8)),de("Adventure \u2191",-245,32,.6,()=>wn(7)),pr()}var Fd=["racer","spiral","raft"];function rl(n,t,e,i,s=1){return Oi(n,new Po(t,144,e,10,t.closed),i,0,0,0,s)}function N2(n,t,e){let i=(...a)=>it(e,...a),s=(...a)=>fr(e,...a),r=(a,o=!1)=>new Di(a.map(l=>Kt(...l)),o);if(n.id==="mega"){n.track=r([[-15,2,16],[14,2,16],[26,4,12],[28,7,2],[22,13,-13],[11,17,-16],[6,16,-15],[1,3,-13],[-4,2,-12],[-9,7,-11],[-4,12,-10],[1,7,-9],[-4,2,-8],[-21,3,-8],[-27,7,-3],[-24,9,6],[-15,8,8],[-11,6,3],[-16,4,-2],[-23,3,1],[-26,2,11]],!0),rl(e,n.track,.48,zn),rl(e,n.track,.26,Le);for(let a=0;a<112;a++){let o=n.track.getPointAt(a/112),l=n.track.getTangentAt(a/112),c=Kt(-l.z,0,l.x).normalize();if(dn(e,o.clone().addScaledVector(c,-1.45),o.clone().addScaledVector(c,1.45),.24,He),a%4===0&&dn(e,o,Kt(o.x,.01,o.z),.32,3765880),a>=96&&a<=102){let f=wi(e,...o.clone().add(Kt(0,1.87,0)).toArray(),3.35,.28,a%2?qn:cn);f.lookAt(f.position.clone().add(l))}}for(let a=0;a<18;a++){let o=a*ke/18,l=10+9*Math.cos(o),c=3+5*Math.sin(o);i(l,1.65,c,.42,3.3,.42,ie),xn(e,l,3.7,c,1.44,a%2?Tn:6657105)}s(10,.1,3,8,.24,6081235),s(10,.3,3,3.2,.3,Tn);for(let a of[-1,1])i(a*17,2.32,18,.67,4.32,.67,zn),i(a*17,4.44,18,2,.44,2,He);i(0,.48,17,37,1,6,ie),fn(t,0,1.3,19.94,14,1.8,["SKYLINE   EXPRESS"],"#32253e","#ffdc9a"),n.cars=Array.from({length:8},(a,o)=>{let l=Pt(t,0,0,0);it(l,0,.62,0,4,.65,3.21,o%2?qn:Le,.22),it(l,0,1.19,-1.34,4,1.25,.39,zn,.12);for(let c of[-1.85,1.85])it(l,c,1.18,0,.32,1.14,3.15,He);return l.bar=it(l,0,2.4,1,3.74,.19,.2,vt),l})}else if(n.id==="ufo"){s(0,.15,0,22,.4,4274535,48);for(let o of[10,12,19,21])wi(e,0,.43,0,o,.14,o>13?Os:cn).rotation.x=1.57;for(let o=0;o<12;o++){let l=o*ke/12;i(20*Math.cos(l),1.3,20*Math.sin(l),2.2,2.6,2.2,zn),i(20*Math.cos(l),2.7,20*Math.sin(l),1.88,.3,1.88,cn)}n.ship=Pt(t,0,10,0),fr(n.ship,0,0,0,16,.8,7896508,64),xn(n.ship,0,.3,0,1,8317695,.32).scale.set(12,6,12);for(let o of[11,15,16])wi(n.ship,0,.6,0,o,.23,cn).rotation.x=1.57;for(let o=0;o<24;o++)xn(n.ship,14*Math.cos(o*ke/24),.6,14*Math.sin(o*ke/24),.5,o%2?He:Os);for(let o=0;o<8;o++){let l=o*ke/8,c=it(n.ship,7*Math.cos(l),1,7*Math.sin(l),2,1,1,zn);c.rotation.y=-l,it(n.ship,c.position.x,1.6,c.position.z,1.4,.2,.88,cn).rotation.y=-l}n.ray=Oi(t,new Cs(5,10,1,32),cn,0,5,0,.2);for(let o=0;o<3;o++)wi(e,-25,5,-6+o,5,.35,o%2?Os:cn);Qh(t,260,[46,19,36],cn,.18)}else{let a=n.id==="racer",o=n.id==="spiral";i(0,.06,0,n.w*2,.1,43,16241049),i(0,.26,12,n.w*2-.4,.42,15,4836309,.18),i(0,11,-14,16,.8,5,16748619);for(let l of[-7,7])for(let c of[-15,-12])i(l,5.5,c,.55,11,.55,zn);for(let l of[-8,8]){i(l,3,16,.44,5.6,.48,ie);for(let c=0;c<6;c++){let f=c*ke/6;dn(e,Kt(l,6,16),Kt(l+2.5*Math.sin(f),5,16+2.5*Math.cos(f)),.63,Tn)}}i(-8,3.1,4,2,6,1,8184815);for(let l=0;l<6;l++){let c=it(t,-8,3,4.6,1.95,.18,.16,dt);n.anim.push(f=>c.position.y=6-(f*4+l)%6)}n.paths=Array.from({length:a?4:1},(l,c)=>{let f=(c-1.5)*4.2,h=a?[[f,11,-12],[f,10,-7],[f,5,-2],[f,4,3],[f,1,8],[f,.5,13]]:o?[[0,11,-12],...Array.from({length:30},(p,m)=>[6*Math.sin(m*.43),10-m*.26,-3-6*Math.cos(m*.43)]),[6,2,4],[0,.5,13]]:[[0,11,-12],[-4,9,-7],[4,6,-1],[-4,3,6],[0,.5,13]],u=r(h);rl(o?t:e,u,o?1.95:a?1.43:3.3,o?cn:ii[c],o?.26:1),rl(e,u,.63,6016741);for(let p=0;p<9;p++){let m=xn(t,0,0,0,.19,dt);n.anim.push(y=>{m.position.copy(u.getPointAt((p/9+y*.29)%1)),m.position.y+=o?.68:a?1.45:3.3})}return u}),n.float=wi(t,4,.75,15,a?1.3:3.36,.64,He),n.float.rotation.x=1.57}}function F2(n){let t=n.t;if(n.cars){let e=t<11?.24*te(t/11):.24+.76*te((t-12)/21);n.cars.forEach((i,s)=>{let r=(1+e+(13-s*3.65)/n.track.getLength())%1,a=n.track.getTangentAt(r);i.position.copy(n.track.getPointAt(r));let o=Kt(0,1,0),l=Kt().crossVectors(o,a).normalize();i.position.z<-7&&i.position.x<2&&i.position.x>-10&&(l=Kt(0,0,1).cross(a).cross(a).normalize().negate()),i.quaternion.setFromRotationMatrix(new We().makeBasis(l,Kt().crossVectors(a,l),a)),i.bar.position.y=2.94-1.18*(te(t)-te(t-33))})}if(n.ship){let e=te((t-5)/3)-te((t-12)/3),i=te(t/4)-te((t-15)/4);n.ship.position.set(10*e*Math.sin(t*.65),10+e*5,6*e*Math.cos(t*.65)),n.ship.rotation.y=t*.45,n.ray.visible=n.running&&e<.1,n.ray.scale.y=10,n.ray.rotation.y=t,n.ship.children[0].visible=!n.inside&&(!n.players.length||i>.94),n.ship.children[1].visible=!n.inside,n.lift=i}if(n.id==="raft"){let e=te(t/6),i=n.paths[0].getPointAt(e);n.float.position.copy(i),n.float.position.y+=3.56-2.5*te((e-.86)/.14)}}function O2(n,t,e){let i=n.t,s=t.play,r=s.slot,a=(r%4-1.5)*3,o=14+Math.floor(r/4)*2,l=.6,c=0,f=0,h=0,u=.25,p=0;if(n.cars){let m=n.cars[r>>1],y=Kt(r%2?1:-1,1.13,0).applyQuaternion(m.quaternion).add(m.position),g=te(i)-te(i-34);a=y.x,l=.99+(y.y-.99)*g,o=y.z+3*(1-g),p=1.42*g,u=i>12&&i<30?2.65:.6,t.root.quaternion.copy(m.quaternion),s.size=.8}else if(n.ship){let m=r*2.4,y=2+Math.sqrt(r)*1.85,g=n.lift||0;if(a=y*Math.sin(m+i*.35*g)+n.ship.position.x,o=y*Math.cos(m+i*.35*g)+n.ship.position.z,l=.55+g*(n.ship.position.y+1.6+Math.sin(m+i)),h=g*.45*Math.sin(i+m),f=i*g,u=g*1.91,!s.alien){s.alien=Pt(s.props,0,3.65,0);for(let d of[-1,1])it(s.alien,.34*d,.33,0,.1,.72,.1,Tn),xn(s.alien,.34*d,.75,0,.22,9633584)}s.alien.visible=!!s.alienMode}else{let m=n.id==="racer",y=n.id==="raft",g=r*ke/6,d=te(i/(6+(m?r*.12:y?0:r*.6))),x=n.paths[m?r:0].getPointAt(d),_=y?3.64:m?1.44:.72,v=te((i-(m||y?6.5:8))/1);a=x.x+(y?2.08*Math.cos(g):0),o=x.z+(y?2.08*Math.sin(g):0),l=x.y+_,!m&&!y&&(a+=(r-1.5)*2.4*(1-te(d*6))),!m&&!y&&(a+=(r-1.5)*2.4*te((d-.8)*5)),y&&d>.86&&(l-=2.5*te((d-.86)/.14)),l=.55+(l-.55)*(1-v)*1,o-=v*25,p=1.3*(1-v),u=d>0&&d<1?2.4:.5,d===1&&!s.splashed&&(Bs(n,a,1,o,32,12778239),s.splashed=!0)}return[a,l,o,c,f,h,u,p]}var tf=["Giant Potion","Mini Potion","Dinosaur","Alien","Robot","Ghost","Giant Head","Rainbow","Angel Wings","Mystery Crown","Floating Cloud","Mini UFO","Rainbow Halo","Galaxy Halo","Flower Hat","Dinosaur Pet","Mystery Pet","Giant Balloon","Magic Cape"];function z2(n,t,e){it(e,0,.1,0,17,.28,15,zn),it(e,0,2,0,15,3.6,9,qn),it(e,0,6,-4.5,15,10,.55,3744589);for(let i of[-1,1])for(let s of[-4,4])it(e,i*7.2,6,s,.5,11,.54,He);Oi(t,new ai(14,7,.12),cn,0,7,4,.1),fn(t,0,11,-3.95,14,2,["THE MYSTERY CLAW"],"#3d1438","#ffe8ad"),it(e,5,1.8,4.5,3,2.3,.35,vt),n.boxes=[];for(let i=0;i<15;i++){let s=(i%5-2)*2.5,r=(Math.floor(i/5)-1)*2.5,a=ii[i%6],o=Pt(t,s,4.25,r);n.boxes.push(o),i%2?xn(o,0,0,0,.77,a):(it(o,0,0,0,1.44,1.24,1.4,a),it(o,0,0,0,.23,1.36,1.44,He),it(o,0,.52,0,1.57,.28,1.56,dt))}n.grip=Pt(t,0,9,0),fr(n.grip,0,0,0,.6,.55,He);for(let i of[-1,1])it(n.grip,i*.68,-.64,0,.22,1.46,.28,dt).rotation.z=i*.44;for(let i=-6;i<=6;i++){let s=xn(t,i,3.28,4.54,.18,cn);n.anim.push(r=>s.visible=Math.sin(i+r*6)>-.45)}n.col=n.row=0}function k2(n){let t=n.t,e=n.boxes[n.col+2+5*(n.row+1)],i=n.col*2.5,s=n.row*2.5,r=te((t-2.6)/1.5),a=te((t-4.8)/1.1),o=te(t/1.35)-te((t-1.35)/1.25);if(n.grip.position.set(i+(5-i)*(r-a),9-3.45*o,s+(4-s)*(r-a)),t>1.35&&t<5.95?e.position.set(i+(5-i)*r,7.7-3.45*o-6*te((t-4.1)/.7),s+(5-s)*r):e.position.set(i,4.25,s),t>=4.8&&n.winner){let l=n.winner;n.winner=null,Bs(n,5,2,5,44)}}window.mysteryShelf=(n,t)=>{if(!n||n!==oe())return;let e=qt.uid(n),i=qt.member()&&e===qt.current();openPanel(),add(content,"small",i?"MY MYSTERY COLLECTION":"TEMPORARY \xB7 THIS VISIT"),add(content,"h2",t!=null?"\u2605 "+tf[t]:"Mystery Collection");let s=async r=>{if(i)try{await qt.save("magic",{id:r})}catch(a){qt.toast(a.message);return}else n.previewMagic=r;dialog.close(),$e(0)};for(let r of i?qt.all("mystery").filter(a=>a.author===e).map(a=>a.data.pick):n.demoPrizes||[])$t(content,(r<8?"Transform \xB7 ":"Equip \xB7 ")+tf[r],()=>s(r)).className="chip";$t(content,"Unequip \xB7 Restore Original",()=>{i||delete n.previewMagic,i?s(-1):(dialog.close(),$e(0))}).className="chip"};window.magicTick=n=>{let t=n.previewMagic??qt.one("magic",qt.uid(n))?.pick??-1;if(n.magicScale=t===0?n.seat||["mega","claw","mystery","racer","raft","king","fans"].includes(n.play?.id)?1.14:2:t===1?.5:1,t===n.magicId&&n.magicLook===n.lookKey){n.charm&&(n.charm.position.y=.06*Math.sin(pi*3));return}n.magicId=t,n.magicLook=n.lookKey,n.charm?.removeFromParent(),n.charm=null;for(let[r,a]of n.oldMaterials||[])r.material.dispose(),r.material=a;if(n.oldMaterials=[],t<0)return;[5,7].includes(t)&&n.body.traverse(r=>{r.isMesh&&(n.oldMaterials.push([r,r.material]),r.material=r.material.clone(),t===5?(r.material.transparent=!0,r.material.opacity=.42):r.material.color.setHex(ii[n.oldMaterials.length%6]))});let e=n.charm=Pt(n.body,0,0,0),i=(...r)=>it(e,...r),s=(...r)=>xn(e,...r);if(e.name="garment",[2,3,4,6].includes(t)){let r=t===2?Tn:t===3?9760625:t===4?8491446:16775149,a=t===6?1.58:1.15;i(0,1.8,0,a,a,a,r,.16);for(let o of[-1,1])i(o*a*.22,1.88,a*.51,.145,t===3?.31:.17,.07,vt),t===3&&(i(o*.38,2.57,0,.08,.59,.08,r),s(o*.38,2.9,0,.13,qn));if(t===2){i(0,1.52,.68,.95,.38,.63,r);for(let o=0;o<5;o++)i(0,2.41-o*.39,-.46-o*.14,.27,.29,.32,He).rotation.x=.7;i(0,.62,-.8,.44,.42,1.16,r)}t===4&&(i(0,1,0,.84,.7,.71,r),i(0,1,.39,.38,.22,.09,cn))}if(t===8)for(let r of[-1,1])for(let a=0;a<6;a++)i(r*(.52+a*.2),1.1+a*.16,-.39,.28,1.5-a*.14,.23,a%2?dt:He).rotation.z=-r*.56;if(t===9)for(let r=-2;r<=2;r++)i(r*.23,2.42,0,.23,r%2?.42:.67,.82,He);if(t===10)for(let r=-2;r<=2;r++)s(r*.31,0,0,.43,dt);if(t===11&&(fr(e,0,2.77,0,.77,.18,Os),s(0,2.85,0,.39,cn)),t===12||t===13||t===14)for(let r=0;r<14;r++)s(.69*Math.sin(r*ke/14),2.64,.69*Math.cos(r*ke/14),t===14?.28:.105,t===13?10984703:ii[r%6]);if(t===15||t===16){i(1,.46,0,.74,.8,.67,t===15?Tn:qn);for(let r of[-1,1])i(1+.15*r,.58,.35,.09,.12,.08,vt);for(let r=0;r<3;r++)i(1,.91-r*.2,-.25*r,.2,.22,.23,He)}if(t===17&&(i(.69,2.3,0,.035,3,.035,dt),s(.69,3.85,0,.84,qn)),t===18)for(let r=0;r<7;r++)i(0,1.28-r*.19,-.42-r*.05,.82+r*.12,.24,.13,r===6?He:Os)};var Oe=null,Je=matchMedia("(prefers-reduced-motion: reduce)").matches,Ls,fi=!1,io=innerWidth<750?"Medium":"High",ko=0,hn=ee("arcade"),ef=n=>Math.max(0,Math.min(1,n)),te=n=>ef(n)**2*(3-2*ef(n)),Zo=n=>n.x+n.w>ge.left&&n.x-n.w<ge.right&&-.6*(n.z+n.d)-1<ge.top&&-.6*(n.z-n.d)+8>ge.bottom;window.loadZones=(n,t)=>{n-t/2<-103&&ho()};function ur(n=440,t=.12){if(!so||!fi||!Ls||document.hidden||!lo)return;let e=Ls.createOscillator(),i=Ls.createGain(),s=Ls.currentTime;e.type="sine",e.frequency.value=n,i.gain.setValueAtTime(.047*so,s),i.gain.exponentialRampToValueAtTime(1e-4,s+t),e.connect(i),i.connect(Ls.destination),e.start(),e.stop(s+t)}function Od(){fi=!fi,fi?(Ls??=new AudioContext,Ls.resume(),ur()):Ls?.suspend()}function $t(n,t,e){let i=add(n,"button",t);return i.onclick=e,i}function B2(n){io=n,window.detailRatio={High:1.65,Medium:1.1,Low:.78}[n],window.frameMS={High:33,Medium:50,Low:67}[n],Vs()}ee("settings").onclick=()=>{openPanel(),add(content,"h2","Play settings"),Y2(content);for(let n of["High","Medium","Low"])$t(content,n,()=>{B2(n),dialog.close()},"chip").className="chip";$t(content,"Sound \xB7 "+(fi?"On":"Off"),()=>{Od(),dialog.close()}).className="chip",$t(content,"Reduce motion \xB7 "+(Je?"On":"Off"),()=>{Je=!Je,dialog.close()}).className="chip"};function Jo(n){n.body.rotation.set(0,0,0),n.body.scale.setScalar(n.profile.manager?1.78:1.5);for(let t of[...n.legs,...n.arms])t.rotation.set(0,0,0);n.poseY=0,n.body.position.set(0,0,0)}function df(n){if(!n.play)return;let t=n.play,e=nn[t.id];if(e.players=e.players.filter(i=>i!==n),t.id!=="space"&&e.x<-170){let i=bn.filter(s=>s.x<-168&&!s.owner).sort((s,r)=>Math.abs(s.x-e.x)-Math.abs(r.x-e.x))[0];i&&(n.cell.owner=null,n.cell=i,i.owner=n)}t.heart?.remove(),t.props.removeFromParent(),n.root.quaternion.identity(),n.play=null,Jo(n),n.action="idle",n.wait=22,n.root.position.set(n.cell.x,ui(n.cell.x,n.cell.z),n.cell.z),e.players.length||(e.running=!1,e.t=0,e.selected=null,e.grabTime=null,e.holding=null,kn===e&&(kn=null)),e.winner===n&&(e.winner=null),e.holding===n&&(e.holding=null,e.grabTime=null),Oe===e&&Vi()}function V2(n,t,e=!1){ho();let i=nn[t];if(n.play?.id===t){i.selected=n,ro(t);return}if(!e){os("Wait for the next round or free a place");return}df(n),rs(n),n.next&&(n.next.owner=null,n.next=null),Object.assign(n,{manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:30}),n.icon.textContent="",Jo(n);let s=n.play={id:t,phase:"Entering",transition:0,props:Pt(n.root,0,0,0),from:n.root.position.clone(),velocity:new $,delay:i.t,rot:0};if((Math.abs(s.from.x-i.x)>i.w+6||Math.abs(s.from.z-i.z)>i.d+6)&&s.from.set(i.x,.2,i.z+Math.min(8,i.d)),t==="sumo"){let r=xn(s.props,0,1.18,0,1.36,15644801);r.scale.y=.89,wi(s.props,0,.85,0,1.27,.19,i.players.length?Le:zn).rotation.x=1.57}if(t==="cannon"){s.chute=Pt(s.props,0,5,0);for(let r=-3;r<=3;r++){let a=r*.38;it(s.chute,Math.sin(a)*2,Math.cos(a)*2,0,.92,.49,2.2,ii[r+3]||Le).rotation.z=-a}for(let r of[-1,1])dn(s.chute,Kt(r*2,.85,0),Kt(r*.48,-3,0),.057,dt)}t==="fans"&&(s.heart=add(he,"span","\u2665","heart")),i.players.length||(i.t=0,i.changed=0,i.blown=void 0,i.turn=0,i.mode=0,i.grabTime=null,i.hookX=0,i.caught=null),i.players.push(n),i.selected=n,s.slot=Array.from({length:i.cap},(r,a)=>a).find(r=>!i.players.some(a=>a.play.slot===r)),!e&&(un=null,al=null,jt.classList.remove("choosing"),pn(),ro(t,!Zo(i)),i.running&&ra(i),ur(530),os(n.name+" \xB7 "+i.title),$e(0))}window.joinPlay=(n,t)=>{n===oe()&&mi(t)};function zd(n,t){if(!(n>-102||!gl))return Object.values(nn).filter(e=>Math.abs(n-e.x)<=e.w+.5&&t>=e.z-e.d-3&&t<=e.z+e.d).sort((e,i)=>Math.hypot(n-e.x,t-e.z)-Math.hypot(n-i.x,t-i.z))[0]}window.dropPlay=(n,t,e,i)=>{if(i.dest)return!1;let s=zd(t,e);return s?(window.joinPlay(n,s.id),!0):!1};window.inspectPlay=n=>{let t=he.getBoundingClientRect(),e=ge.left+(n.clientX-t.left)/t.width*(ge.right-ge.left),i=(-.8-ge.top+(n.clientY-t.top)/t.height*(ge.top-ge.bottom))/.6,s=zd(e,i);s&&mi(s.id)};var H2=ee("go").onchange;for(let n of Object.values(nn))ee("go").add(new Option(n.title,"play-"+n.id));ee("go").onchange=n=>{if(!n.target.value.startsWith("play-"))return H2(n);let t=n.target.value.slice(5);n.target.selectedIndex=0,mi(t)};var G2=()=>je.filter(n=>qt.born(qt.uid(n))).map(n=>n.name).join(" & "),Ho=[];function Bs(n,t,e,i,s,r){if(!Je)for(let a=0;a<s/(io==="High"?1:io==="Medium"?2:4)&&Ho.length<90;a++){let o=it(n.root,t,e,i,.18,.27,.1,r??ii[a%6],0);Ho.push({m:o,s:n,v:Kt(Math.random()*8-4,3+Math.random()*5,Math.random()*6-3),life:.9})}}function W2(n){let t=n.grabTime==null?-1:n.t-n.grabTime;t>=1&&!n.holding&&t<1.6&&(n.holding=n.players.find((a,o)=>Math.abs(o*2-3-n.hookStart)<.85));let e=te((t-2)/1.2),i=t<0?n.hookX||0:n.hookStart*(1-e)+4*e,s=4*e,r=6.5-2.08*(te(t)-te(t-1))+te(t-1)-3.25*te(t-3.2);if(n.hook.position.set(i,r,s),n.wire.position.set(i,(8+r)/2,s),n.wire.scale.y=8-r,t>=4.22){let a=n.holding;n.holding=null,n.grabTime=null,a?Bs(n,4,2,4,18):os("Try lining up the claw above a colleague")}}window.animateZone=n=>{if(ko+=n,X2(n),!!gl){for(let t of Object.values(nn)){if(!Zo(t)&&!t.running&&!t.room?.start)continue;let e=t.t;Hd(t);for(let i of t.anim)i(t.players.length?t.t:Je?0:ko);if(t.keys)for(let i of t.keys)i.position.y=.81,i.material=Mn[dt];if(t.flames&&(t.lastCheck==null||ko-t.lastCheck>10)&&(t.lastBirthday=G2(),t.lastCheck=ko,t.label.textContent=t.lastBirthday?"Happy birthday \xB7 "+t.lastBirthday:t.title),t.flames)for(let i of t.flames)i.visible=!(t.t-t.blown<4);t.id==="claw"&&W2(t),Oe===t&&t.running&&["run","disco","space"].includes(t.id)&&Math.floor(e*2)!==Math.floor(t.t*2)&&ur([220,330,440,277,370,330,494,415][Math.floor(t.t*2)%8],.23),q2(t,e)}for(let t=Ho.length-1;t>=0;t--){let e=Ho[t];if((e.life-=n)<=0||!Zo(e.s)){e.m.removeFromParent(),Ho.splice(t,1);continue}e.v.y-=14*n,e.m.position.addScaledVector(e.v,n),e.m.rotation.z+=n*7}}};window.animatePlayer=(n,t)=>{let e=n.play;if(!e)return;let i=nn[e.id],s=i.players.indexOf(n),r=n.body,a=n.root.position;if(e.phase==="Exiting"){let S=te((e.transition+=t)*2.8);a.copy(e.from),a.z+=S*2,a.y+=Math.sin(S*Math.PI),e.size=1-S,S>=1&&df(n);return}if(e.heart&&!Zo(i)&&(e.heart.hidden=!0),!Zo(i)&&!i.running&&e.phase!=="Entering")return;let o=i.t,l=o+s*1.47,c=s%2?1:-1,f=i.players.length,h=0,u=0,p=0,m=0,y=0,g=0,d=0,x=.15,_=0,{sin:v,cos:k,abs:P,PI:F}=Math;switch(e.size=1,i.id){case"racer":case"raft":case"spiral":case"mega":case"ufo":[h,u,p,m,y,g,x,d]=O2(i,n,e.slot);break;case"mystery":h=(e.slot-2.5)*2.38,p=6.1,u=.22,x=i.running?1.1:.32;break;case"run":{let S=o-8*(i.running?e.order:s);if(u=.82,p=-7,h=c*3.12,p+=Math.floor(s/2)*3.2,S>=0&&S<8){let N=te(S/.48)-te((S-7.52)/.48);h=h*(1-N)+.24*v(S*5),p=p*(1-N)+N*(-7+14*(te(S/3)-te((S-5)/3)));let K=S>3&&S<5;y=F*2*te((S-3)/1.6)+F*te((S-4.7)/.45)-F*te((S-7.5)/.5),g=K?.21*v(S*4):.09*v(S*6),d=K?.18:.57*v(S*9),x=K?1.28:.22,u+=.1*P(v(S*9))}let b=te((o-(i.room?.count||f)*8)/1.3)-te((o-(i.room?.count||f)*8-3)/1.4);h=h*1.28*(1-b)+(s%4-1.5)*2*b,p=p*1.18*(1-b)+(7-Math.floor(s/4)*3)*b,m=b*.6*v((o-f*8)*2),x+=b;break}case"fans":p=s*3-9,u=1.14,y=1.2,d=1.35,x=1.3,_=.42*v(8*l),e.heart.hidden=v(l*2)<.1,jn(e.heart,i.x,5+v(l*2),i.z+p);break;case"king":u=1.8,d=1.32,p=.45,x=.6,_=.52*v(o*4);break;case"disco":h=(s%5-(Math.min(f,5)-1)/2)*5,u=.55+.52*P(v(l*4)),p=Math.floor(s/5)*3.6-3.6,g=.27*v(l*4),y=e.mode===0?v(l*3):.35,x=1.7+v(l*3),d=.6*v(l*5),e.mode===1&&(h+=v(l*3)),e.mode===2&&(_=v(l*4));break;case"claw":h=s*2-3,u=1.4,n===i.holding&&(h=i.hook.position.x,u=i.hook.position.y-3,p=i.hook.position.z,g=.13*v(o*6));break;case"cake":{let S=(o*.48+s)%4,b=1-k(S*F/2);u=2+1.63*b+P(v(S*F))*.56,h=(4.8-b*1.63)*v(l),p=(4.8-b*1.63)*k(l),d=.3*v(o*6),x=1;break}case"keys":{let S=o*1.75+s*2,b=Math.floor(S)%12,N=S%1,K=i.keys[b],w=i.keys[(b+1)%12];h=K.position.x+(w.position.x-K.position.x)*te(N),p=K.position.z+(w.position.z-K.position.z)*te(N),u=1.04+2.24*v(N*F),N<.24&&(K.position.y=.62,K.material=Mn[ii[b%6]]||Mn[qn],e.key!==b&&(Oe===i&&i.running&&ur(260*2**(b/12)),e.key=b)),x=1;break}case"cannon":{let S=ef((o-5*(i.running?e.order:s))/5);h=-2+5*te(S),u=2.7+9*v(S*F)-2.2*S,p=2-4*S,g=S<.5?-2*F*te(S*2):.12*v(o*5),e.chute.visible=S>.5&&S<.99,x=2.3,i.running&&S>0&&S<.58&&t&&Bs(i,h,u,p,2,ii[Math.floor(o*12)%6]),S===0&&s&&(h=-4+2*(s%4),p=5+Math.floor(s/4)*2,u=.3,x=.25),S===1&&(h=3-s*.94,p=-3,x=.2);break}case"bounce":{let S=i.running?l*.65%1:0,b=v(S*F);h=c*(2+2.8*(1-k(l*.65*F))/2),p=s>1?1.8:-2.6,u=1.72+(P(h)-2)*.46+6*b,m=F*2*te((S-.17)/.64),x=2*b;break}case"sumo":{let S=o%3;h=c*(f===1?2:1.21+2*P(k(o*F/3))),u=1.72,y=-c*1.47,g=f<2?0:-c*1.39*(te((S-1.5)*3)-te((S-2.1)*2)),x=1.35,f>1&&S>1.46&&S<1.55&&i.running&&t&&Bs(i,0,3,0,4,He);break}case"space":{s=e.slot,l=o*(.81+.016*s)+s*2.399;let S=l*.39+s*2.31;if(h=((s+3)%6-2.5)*7+3*v(S),p=((Math.floor(s/6)+2)%5-2)*5+2*k(S),u=5+2.6*v(S),g=.54*v(l)+l*.38,m=.33*k(l),x=1.24,y=.48*v(S),(e.mode===1||e.mode===2)&&(h=(s%6-(Math.min(f,6)-1)/2)*4,p=Math.floor(s/6)*5-10,g=m=0,u=.45+(e.mode===1?5*P(v(l*.89)):0),d=.28*v(l*4)),e.mode===3&&(x=1.5+v(l*4),d=.8*k(l*4),g=l*1.64,m=.44*v(l*2)),e.mode===4&&i.running){let b=(o-(i.changed||0)+s)%7,N=18*(1-te(b/4));h=-19+N*k(b*3),p=8+N*.35*v(b*3),u=3+N*.46*v(b*3)+N*.36,g=b*4,e.size=1-te(b-3),b>4&&(e.size=te(b-4),h=19-20*te((b-4)/3),p=8,u=3+6*v((b-4)*F/3))}if(e.mode===5){let[b,N,K,w]=i.planets[s%3];h=b+(w+3)*k(l),p=K+(w+3)*v(l),u=N+1+2*v(l),g=l}if((e.mode===2||!i.running)&&(h=(s%6-(Math.min(f,6)-1)/2)*4.2,p=Math.floor(s/6)*4-2,u=.6,g=m=y=0),h*=1.48,e.origin){let b=te((o-i.changed)/1.1);h=h*b+(e.origin.x-i.x)*(1-b),u=u*b+e.origin.y*(1-b),p=p*b+(e.origin.z-i.z)*(1-b),b===1&&(e.origin=null)}if(i.running||(e.drift=null),!Je&&i.running&&t){let b=Kt(h,u,p);e.drift??=b.clone();let N=Math.min(t,.05);e.velocity.addScaledVector(b.sub(e.drift),N*92).multiplyScalar(Math.exp(-14*N)),e.drift.addScaledVector(e.velocity,N),e.mode!==4?(h=e.drift.x,u=e.drift.y,p=e.drift.z):e.drift.set(h,u,p)}else e.drift&&!Je&&e.mode!==4&&(h=e.drift.x,u=e.drift.y,p=e.drift.z);break}}let V=Dn||Je?1:te((e.transition+=t)*2);e.phase=V<1?"Entering":i.running?"Playing":"Ready",a.set(i.x+h,u,i.z+p),V<1&&(a.lerp(e.from,1-V),a.y+=v(F*V)*1.3),r.position.y=(r.userData.lift||0)*(n.profile.manager?1.78:1.5),r.rotation.set(Je?0:m,y,Je?0:g);for(let S=0;S<2;S++){let b=S?-1:1;n.legs[S].rotation.x=d*(i.id==="fans"||i.id==="king"||i.id==="mega"||Fd.includes(i.id)?-1:b),n.arms[S].rotation.x=-x+b*d*.36,n.arms[S].rotation.z=b*(.16+_)}};var zo=[];function X2(n){if(n){for(let t=zo.length-1;t>=0;t--){let e=zo[t];e.scale.multiplyScalar(Math.exp(-3.5*n)),e.scale.x<.09&&(e.removeFromParent(),zo.splice(t,1))}if(!(Je||io==="Low"||zo.length>45))for(let t of je){let e=t.body.userData.shoe;if(![9,10,14,17,19].includes(e)||t.hit.hidden||!t.next&&!(t.play?.id==="run"&&nn.run.running))continue;let i=t.root.position;if(!(t.lastPrint&&t.lastPrint.distanceTo(i)<.39)){t.lastPrint=i.clone();for(let s of[-1,1]){let r=e===17?ii[Math.floor(ko*7)%6]:e===9?He:cn,a=it(Me,i.x+s*.28,i.y+.04,i.z,.21,.042,.34,r,0);a.rotation.y=t.body.rotation.y,zo.push(a)}}}}}var so=.65,kn=null;function ro(n,t=!1){ho();let e=nn[n];Oe!==e&&(kn=null),Oe=e,hn.hidden=!1,e.running&&t?ra(e):t&&(document.body.classList.contains("mobileWorld")?en(e.x,2-e.z*.6,23):pf(e)),Vi()}function pf(n){en(n.x,(n.id==="mega"?6:3)-n.z*.6,Math.max(n.w*2.18,Qe*(n.d*1.32+10)),!0)}window.focusPlayerGame=n=>{if(n.play){let t=nn[n.play.id];t.selected=n,ro(t.id)}};window.changeZone=n=>{kn=null,Oe=null,hn.hidden=!0,n>=5&&n!==12&&ho()};window.unhookRide=()=>kn=null;function ra(n){pn(),n.view==="Overview"?pf(n):kn=n}window.rideLens=n=>{if(!kn?.selected?.play||!n)return;let t=kn.selected.root.position,e=Je?1:1-Math.exp(-n*5);Ie+=(t.x-Ie)*e,Xe+=(-.6*t.z+.8*t.y+1-Xe)*e,ce+=(68/Math.max(kn.view==="Rider View"?11:19,Qe*(kn.view==="Rider View"?8:13))-ce)*e,Un(!1)};function q2(n,t){let e=n.t;if(n.id==="mystery"&&k2(n),(n.ship||n.cars||n.paths)&&F2(n),!!n.running){if(n.id==="cannon"&&Math.floor(e/5)!==Math.floor(t/5)&&n.players[Math.floor(e/5)]&&(n.selected=n.players[Math.floor(e/5)],Oe===n&&Vi()),n.id==="run"){let i=Math.floor(e/8);if(i<n.players.length&&e%8>=3&&t%8<3)for(let s of[-1,1])Bs(n,s*3,2,8,25,He);i<n.players.length&&Math.floor(t/8)!==i&&(n.selected=n.players[i],Oe===n&&Vi())}Oe===n&&n.running&&t<.4&&e>=.4&&ur(330,.18),Oe===n&&Fd.includes(n.id)&&Math.floor(t)!==Math.floor(e)&&e<=4&&ur(360+e*115)}}var kd=matchMedia("(max-width: 780px), (max-width: 990px) and (max-height: 550px)"),xl=localStorage.getItem("odd.layout")||"Auto Detect";function Y2(n){let t=add(n,"input");t.type="range",t.min=0,t.max=100,t.value=so*100,t.setAttribute("aria-label","Volume"),t.oninput=()=>so=t.value/100,add(n,"h3","Display");for(let e of["Auto Detect","Desktop Mode","Mobile Mode"])$t(n,(e===xl?"\u2713 ":"")+e,()=>{xl=e,localStorage.setItem("odd.layout",e),dialog.close(),mf()}).className="chip"}function mf(){let n=xl==="Mobile Mode"||xl==="Auto Detect"&&kd.matches;document.body.classList.toggle("mobileWorld",n),n&&!Oe&&(ce=68/23),Vs()}function j2(n){let t=je.find(i=>qt.uid(i)===qt.current());if(!t)return ee("mine").click();let e=t.root.position;pn(),co=t,en(e.x,-.6*e.z+.8*e.y+1.4,18),n&&(Yo++,_n=t,ce=68/18,ls(1),$e(0))}function Z2(){openPanel(),add(content,"h2","Explore");for(let n of ff)$t(content,n[0],()=>{dialog.close(),ee("office").scrollIntoView(),Ld(n)}).className="chip";add(content,"h3","Map views"),$t(content,"Reset to Office",()=>{dialog.close(),ee("reset").click(),ee("office").scrollIntoView()}).className="chip";for(let n of ni.querySelectorAll(".districts button"))$t(content,n.textContent,()=>{dialog.close(),n.click(),n.dataset.zone!=null&&ee("office").scrollIntoView()}).className="chip";add(content,"h3","Little Japan");for(let[n,[t,,e,i]]of Object.entries(zi))$t(content,t,()=>{dialog.close(),ee("office").scrollIntoView(),en(e,1-i*.6,27,!0)}).className="chip";for(let[n,t,e]of uf.filter(([,i])=>typeof i=="number").slice(-9))$t(content,n,()=>{dialog.close();let i=oe();i?sa(i,{dest:{x:t,z:e}}):en(t,-e*.6,52)}).className="chip";$t(content,"Shops",xf).className="chip",add(content,"h3","Play together");for(let n of Object.keys(as))$t(content,as[n],()=>{dialog.close(),bl(n)}).className="chip";for(let n of Object.values(nn))$t(content,n.title,()=>{dialog.close(),ee("office").scrollIntoView(),mi(n.id)}).className="chip"}var Bd=add(ni,"div","","worldDock"),gf=add(ni,"div","","worldQuick");ni.prepend(gf);for(let[n,t]of[["World",Z2],["Profile",()=>ee("mine").click()],["Backpack",()=>qt.backpack()],["Chat",()=>ee("mail").click()],["Feed",()=>ee("feedBtn").click()]])$t(Bd,n,t);function J2(){pn(),Ti(),ce=68/23,Un()}for(let[n,t]of[["Reset",J2],["Shops",xf],["Follow Me",()=>j2(!0)],["Find",()=>ee("find").click()],["Options",()=>ee("settings").click()]])$t(gf,n,t);kd.onchange=mf;mf();for(let n of[hn,Bd,gf]){let t;n.addEventListener("touchstart",e=>{let i=e.touches[0];t=e.touches.length===1&&e.target.closest("button")?{x:i.clientX,y:i.clientY,b:e.target.closest("button")}:null},{passive:!0}),n.addEventListener("touchend",e=>{let i=e.changedTouches[0],s=t;t=null,!(!s||e.touches.length||Math.hypot(s.x-i.clientX,s.y-i.clientY)>9||!s.b.isConnected)&&(e.preventDefault(),s.b.click())},{passive:!1})}var qe=Object.fromEntries(Object.entries(as).map(([n,t])=>[n,{id:n,title:t,players:[],classic:!0,cap:yn.filter(e=>e.kind===n&&e.ride?.g).length}])),Ke=()=>qt.current(),$o=n=>je.find(t=>qt.uid(t)===n),oe=()=>qt.member()?$o(Ke()):null,yl=document.createElement("div");yl.id="invites";ni.before(yl);var Vd=0,nd=-1,id,sd="",rd=!1,Ve=()=>Date.now()+Vd;function Hd(n){let t=n.room,e=n.running;n.running=!!t?.start&&Ve()>=t.start&&(!t.end||Ve()<t.end),n.t=n.running?(Ve()-t.start)/1e3:0,!e&&n.running&&(n.id==="claw"&&(n.grabTime=0,n.hookStart=t.hook),n.id==="mystery"&&(n.winner=$o(t.owner)),n.id==="cake"&&(n.blown=0,Bs(n,0,6,0,40)),n.id==="fans"&&Bs(n,0,4,1,21),Oe===n&&!n.classic&&(n.saved=[Ie,Xe,68/ce],ra(n),ur(550))),e&&!n.running&&(n.holding=null,n.grabTime=null,kn===n&&(kn=null))}function $2(n){if(n.now<nd)return;nd=n.now,Vd=n.now-Date.now(),window.witchSync?.(n),window.twSync?.(n),window.jpSync?.(n);let t=new Map(n.rooms.map(i=>[i.id,i]));for(let i of je){let s=qt.uid(i),r=n.rooms.find(o=>o.seats.some(l=>l.uid===s)),a=n.moves[s];i.liveGate&&!r&&i.root.position.set(i.cell.x,.1,i.cell.z),i.liveGate=null,i.liveRoom=r?.id,i.play&&i.play.id!==r?.id&&df(i),i.sharedSeat&&(i.sharedSeat.kind!==r?.id||!r.start||r.start>n.now)&&(["tuk","dino"].includes(i.sharedSeat.kind)&&(i.lastCab={x:i.sharedSeat.x,z:i.sharedSeat.z}),rs(i),i.sharedSeat=null,Jo(i),i.action="idle",i.wait=12,i.root.position.set(i.cell.x,.1,i.cell.z)),(r||i.manual)&&(i.parked=!1),!r&&a&&a.stamp!==i.walkStamp&&(i.walkStamp=a.stamp,a.exit||a.jump?od(i,a):(a.from&&od(i,{ride:a.from}),T2(i,{...a}))),i.liveState=r?r.start&&r.start<=n.now?"Playing":"Waiting":a?.exit&&n.now-a.stamp<600?"Exiting":n.online.includes(s)?i.manual?"Walking":"Idle":"Offline"}for(let i of[...Object.values(nn),...Object.values(qe)]){let s=t.get(i.id);if(!s&&!i.room)continue;let r=s?.seats||[],a=[];for(let o of r){let l=$o(o.uid);if(l)if(a.push(l),i.classic){let c=yn.filter(f=>f.kind===i.id&&f.ride?.g)[o.slot];!s.start||s.start>n.now?c&&(l.next&&(l.next.owner=null),rs(l),Object.assign(l,{wait:10,next:null,path:[],manual:null,goal:null,action:"idle",leaving:!1,liveGate:c.gate}),Jo(l)):c&&l.sharedSeat!==c&&(rs(l),l.next&&(l.next.owner=null),Object.assign(l,{manual:null,next:null,path:[],goal:null,leaving:!1,action:i.id,sharedSeat:c,seat:c,boarded:!0}),c.owner=l)}else l.play||(un===l&&(un=null,jt.classList.remove("choosing")),V2(l,i.id,!0)),Object.assign(l.play,{slot:o.slot,order:o.order,mode:o.mode,alienMode:o.alien}),i.room?.round!==s.round&&(l.play.drift=null,l.play.splashed=!1,l.play.origin=null)}i.room=s,i.players=a,i.selected=a.includes(oe())?oe():a[0],s?.start&&Object.assign(i,{col:s.col,row:s.row,hookX:s.hook}),Hd(i)}ny(),n.win&&id!==n.win.round&&(id=n.win.round,rd&&n.now-n.win.stamp<15e3&&qt.sync().then(()=>{oe()&&qt.toast("Mystery Collection \xB7 "+tf[n.win.pick])})),rd=!0,yl.replaceChildren();for(let i of n.invites){let s=add(yl,"div",($o(i.from)?.name||"A colleague")+" invited you to join "+(nn[i.game]||qe[i.game]).title+"! ");$t(s,"JOIN",async()=>{await Ce("accept",i.id)&&Gd(i.game)}),$t(s,"DECLINE",()=>Ce("decline",i.id))}let e=JSON.stringify([Ke(),n.rooms]);(e!==sd||n.moves[Ke()]?.stamp===n.now)&&(sd=e,Vi(),$e(0))}function Gd(n){nn[n]?ro(n,!0):bl(n)}async function Ce(n,t="",e={},i=""){let s=Ke();try{let r=await qt.rpc("arena",{id:t,to:i,data:{action:n,...e}});return s!==Ke()?void 0:($2(r),n==="invite"&&qt.toast("Invitation sent"),(n==="join"||n==="accept"||n==="play")&&Ti(),["start","accept","join","play","move"].includes(n)&&Dn&&ee("pause").click(),!0)}catch(r){["pulse","snapshot"].includes(n)?Oe&&(hn.dataset.connection="offline"):qt.toast(r.message)}}window.pullWorld=n=>Ce(n&&qt.member()?"pulse":"snapshot");setInterval(()=>{document.hidden||window.pullWorld(!0)},24e3);document.addEventListener("visibilitychange",()=>{document.hidden||window.pullWorld(!0)});setInterval(()=>{document.hidden||(!qt.member()||!window.socketReady?.())&&window.pullWorld()},5e3);function K2(n){openPanel(),add(content,"small",n.title),add(content,"h2","Invite to play");let t=add(content,"input");t.placeholder="Search colleagues";let e=add(content,"div");e.id="results",t.oninput=()=>{e.replaceChildren();for(let i of je)if(i!==oe()&&i.name.toLowerCase().includes(t.value.toLowerCase())){let s=$t(e,i.name+(i.liveRoom?" \xB7 Busy":" \xB7 Invite"),()=>{dialog.close(),Ce("invite",n.id,{},qt.uid(i))});s.disabled=!!i.liveRoom}},t.oninput()}function Vi(){let n=Oe;if(!n||hn.hidden)return;let t=n.room,e=t?.seats.find(o=>o.uid===Ke()),i=!!e&&t.seats[0]===e,s=(o,l)=>$t(hn,o,l);function r(o,l,c,f){let h=add(hn,"select");h.setAttribute("aria-label",o),l.forEach((u,p)=>h.add(new Option(u,p))),h.value=c,h.onchange=()=>f(+h.value)}hn.replaceChildren(),n.status=add(hn,"strong"),Wd(n);let a=oe()?.liveRoom;if(!qt.member())add(hn,"span","Spectating \xB7 Use your personal link to join");else if(!e)a?s("Back to my ride",()=>Gd(a)):s("Play",()=>mi(n.id));else{if(i&&!t.start){if(["claw","mystery"].includes(n.id))for(let[o,l,c]of[["\u2190",-1,0],["\u2192",1,0],["\u2191",0,-1],["\u2193",0,1]])c&&n.id==="claw"||s(o,()=>{n.col=Hh((n.col||0)+l,2),n.row=Hh((n.row||0)+c,1),n.hookX=Hh((n.hookX||0)+l,4),$e(0)});s(["claw","mystery"].includes(n.id)?"GRAB!":"Play",()=>Ce("start",n.id,{round:t.round,col:n.col,row:n.row,hook:n.hookX})).className="startPlay"}else(!t.start||n.id==="mystery")&&add(hn,"span","Queue \xB7 "+(t.seats.indexOf(e)+1));n.players.length<n.cap&&s("Invite",()=>K2(n)),(n.id==="space"||n.id==="disco")&&r("Movement",n.id==="space"?["Zero Gravity","Moon Gravity","Normal Gravity","Space Dance","Black Hole","Planet Orbit"]:["Twist","Shuffle","Wave"],e.mode,o=>Ce("mode",n.id,{mode:o})),n.id==="ufo"&&(s(n.inside?"Exterior":"Interior",()=>{n.inside=!n.inside,Vi(),$e(0)}),s("Alien "+(e.alien?"\u2713":""),()=>Ce("mode",n.id,{mode:0,alien:!e.alien,transfer:e.transfer})),s(e.transfer?"Return to ground":"To Zero Gravity",()=>Ce("mode",n.id,{mode:0,alien:e.alien,transfer:!e.transfer}))),n.id==="space"&&s("Catch a prop",()=>{let o=oe(),l=n.props[o.play.slot%n.props.length];l.userData.fly=o,l.userData.until=n.t+3}),n.id==="disco"&&s("Lights",()=>{n.theme=(n.theme+1)%3,$e(0)}),n.id==="mystery"&&s("Collection",()=>window.mysteryShelf(oe()))}if(!n.classic){let o=["Follow","Overview","Rider View"];r("Camera",o,Math.max(0,o.indexOf(n.view)),l=>{n.view=o[l],ra(n)})}s(fi?"Mute":"Sound",()=>{Od(),Vi()}),s("\xD7",()=>{Oe=null,kn=null,hn.hidden=!0})}function Wd(n){let t=n.room,e=Math.ceil((t?.start-Ve())/1e3),i=n.title+" \xB7 "+(e>0?"Starting in "+e:t?.start?"Playing":"Ready")+" \xB7 "+n.players.length+"/"+n.cap;n.status&&n.status.textContent!==i&&(n.status.textContent=i)}setInterval(()=>{Oe&&Wd(Oe);for(let n of Object.values(qe))n.room?.start&&!n.running&&Ve()>=n.room.start&&(n.running=!0,window.pullWorld())},300);window.parkTime=()=>Ve()/1e3;function xf(){openPanel(),add(content,"h2","Shopping District"),window.shopNames.forEach((n,t)=>$t(content,n,()=>qt.storeView(t)).className="chip")}ee("shops").onclick=xf;document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&ni.contains(dialog)&&document.body.append(dialog)});function Q2(){let n=oe();if(!n)return ee("mine").click();pn(),co=n,_n=n,Si=!0;let t=n.root.position;Ie=t.x,Xe=-.6*t.z+.8*t.y+1.35,ce=68/(document.body.classList.contains("mobileWorld")?16:26),ee("follow").textContent="Follow \u2713",ee("follow").setAttribute("aria-pressed","true"),Un(),n.tag.animate?.([{outline:"3px solid #ffce62"},{outline:"3px solid transparent"}],{duration:1100})}var ty=$t(jt,"Find me",Q2);ty.id="findMeNow";var Ko=$t(jt,"Leave \xB7 \u96E2\u958B",()=>{let n=oe()?.liveRoom;n&&Ce("leave",n)});Ko.id="quitRide";Ko.hidden=!0;var $r,Wh=!1;function ey(n){let t={x:n.clientX,y:n.clientY,t:performance.now()};if($r&&t.t-$r.t<440&&Math.hypot(t.x-$r.x,t.y-$r.y)<19){$r=null;let e=oe();e&&sa(e,{walk:!0,clientX:n.clientX,clientY:n.clientY})}else $r=t}function ny(){let n=oe()?.liveRoom;Ko.hidden=!n||!!zi[n]||!!(window.twSite?.(n)||window.witchSite?.(n)),pr(),n?zi[n]||window.twSite?.(n)||window.witchSite?.(n)?(hn.hidden=!0,Oe=null,kn=null):Oe&&Oe.id!==n&&(nn[n]?ro(n):(Oe=qe[n],hn.hidden=!1,Vi())):Oe?.mine&&(Oe.mine=!1,Oe=null,hn.hidden=!0,kn=null),n&&Oe&&(Oe.mine=!0)}async function mi(n,t){let e=oe(),i=nn[n]||qe[n];if(!e)return nn[n]?ro(n,!0):(Oe=i,hn.hidden=!1,Vi()),qt.toast("Open your personal link to play");if(!Wh&&!(e.liveRoom&&e.liveRoom!==n&&!confirm("Leave your current activity?"))){Wh=!0;try{if(Ti(),pn(),nn[n]&&ho(),n==="tuk"&&t==null&&(t=yn.filter(s=>s.kind==="tuk"&&s.ride?.g).map((s,r)=>({i:r,d:Math.hypot(s.x-Ie,s.z+Xe/.6)})).sort((s,r)=>s.d-r.d)[0]?.i),!await Ce("play",n,{slot:t}))return;Oe=i,i.mine=!0,hn.hidden=!0,pr(),i.classic?(_n=e,ce=68/(document.body.classList.contains("mobileWorld")?21:44),ls(1),Un()):(pf(i),i.running&&ra(i)),$e(0)}finally{Wh=!1}}}var Sl={dino:[136,4],ship:[-84,4],cars:[-53,25],pool:[-84,25],coaster:[-51,4],boat:[0,cs(0)-2],tuk:[136,6]};function od(n,t){let e=nn[t.ride],i=t.landing?[92,103]:Sl[t.ride]||(e?[e.x,Math.min(e.z+e.d+1,e.x<-170?75:73)]:[t.x,t.z]),s=["tuk","dino"].includes(t.ride)&&n.lastCab?{...n.lastCab,z:n.lastCab.z+2.8}:{x:i[0],z:i[1]};e&&ho(),n.next&&(n.next.owner=null),rs(n),n.cell.owner=null;let r=bn.filter(o=>!o.owner&&!o.station).sort((o,l)=>Ln(o,s)-Ln(l,s))[0];r.owner=n,Object.assign(n,{cell:r,manual:null,next:null,path:[],goal:null,leaving:!1,action:"idle",wait:300,parked:!0,angle:0}),Jo(n),n.root.quaternion.identity();let a=e?s:r;if(n.root.position.set(a.x,ui(a.x,a.z),a.z),n===oe()){if(pn(),un=null,co=n,t.jump&&n.pendingDrop&&Ln(n.pendingDrop,t)<.01){$e(0);return}Ie=a.x,Xe=1.4-a.z*.6,ce=68/(document.body.classList.contains("mobileWorld")?22:46),Un(!1),$e(0)}}var iy={dino:"Ride",pool:"Swim",boat:"Board",tuk:"Ride",mystery:"Grab!",claw:"Grab!",disco:"Dance",run:"Walk",fans:"Cheer",king:"Sit",cannon:"Fire!",bounce:"Jump",space:"Float",cake:"Celebrate",keys:"Play",sumo:"Battle",racer:"Slide",spiral:"Slide",raft:"Slide",ufo:"Fly"};window.positionRide=n=>{let t=n.node.dataset.ride||n.node.dataset.play;if(!t)return!1;if(!n.strip){let r=n.strip=add(he,"div","","rideStrip");r.dataset.facility=t,r.append(n.node),n.startBtn=$t(r,iy[t]||"Start Ride",()=>mi(t)),n.startBtn.className="rideStart",n.more=$t(r,"\xB7\xB7\xB7",()=>{Oe=nn[t]||qe[t],hn.hidden=!hn.hidden,Vi()}),n.more.setAttribute("aria-label","Ride options"),n.more.className="rideOptions"}let e=n.strip,i=oe()?.liveRoom===t;n.on!==i&&(n.on=i,e.classList.toggle("inRide",i),n.more.hidden=!i,n.startBtn.hidden=i,i&&(e.insertBefore(Ko,n.more),Ko.hidden=!1));let s=qe[t]||nn[t];if(s){let r=s.players.length+"/"+s.cap;n.count!==r&&(n.count=r,n.node.title=s.title+" \xB7 "+r,n.node.dataset.seats=r)}if(jn(e,n.x,n.y,n.z),i){let[r,a]=di(n.x,n.y,n.z);e.style.left="clamp(min(48%, 144px), "+r+"%, max(52%, 100% - 144px))",e.style.top="clamp(34px, "+a+"%, 100% - 82px)"}return!0};pr();{let c=function(f){if(!s||!r||o&&Je)return;o=Je,a+=f,i.clearRect(0,0,s,r),i.lineCap="round";let h=Math.min(76,r*.32,s*.125);for(let u=0;u<2;u++){let p=o?.68:a+(u?1.94:.38),m=Math.floor(p/3.1),y=p%3.1;if(y>2.48)continue;let g=.14+.065*(1+Math.sin(m*4.1+u)),d=s*(u?1-g:g),x=r*(.39+.065*Math.cos(m*3+u)),_=l[(m*3+u)%l.length];if(i.shadowColor="#572323",i.shadowBlur=2,y<.42){let F=y/.42;i.strokeStyle="#fff0a3",i.lineWidth=2,i.beginPath(),i.moveTo(d,x+(1-F)*r*.54),i.lineTo(d,x+(1-F)*r*.54+12),i.stroke();continue}let v=(y-.42)/2.06,k=h*(1-(1-v)**3),P=io==="Low"?18:32;for(let F=0;F<P;F++){let V=F*Math.PI*2/P+m*.56,S=F%2?1:.68,b=Math.cos(V)*S,N=Math.sin(V)*S,K=d+k*b,w=x+k*N+v*v*h*.62;i.globalAlpha=Math.min(1,(1-v)*1.65),i.strokeStyle=F%3?_:"#fff3bc",i.lineWidth=F%2?2.5:1.7,i.beginPath(),i.moveTo(K,w),i.lineTo(K-b*k*.22,w-N*k*.22-v*4),i.stroke(),i.fillStyle="#fff9d9",i.fillRect(K-1,w-1,2.6,2.6),F%4===0&&v>.18&&(i.globalAlpha*=.6+.4*Math.sin(F+v*19),i.fillRect(K-4,w,9,1.5),i.fillRect(K,w-4,1.5,9))}i.globalAlpha=1}},n=add(jt,"div","","festiveSky"),t=add(n,"canvas");t.setAttribute("aria-hidden","true");let e=add(n,"div","","yearRibbon");e.innerHTML='<i aria-hidden="true">\u2726</i> Happy New Year <b>2027</b> <i aria-hidden="true">\u2726</i>';let i=t.getContext("2d"),s=0,r=0,a=0,o=!1;new ResizeObserver(()=>{s=t.clientWidth,r=t.clientHeight;let f=Math.min(1.6,devicePixelRatio);t.width=Math.round(s*f),t.height=Math.round(r*f),i.setTransform(f,0,0,f,0,0),o=!1,c(0)}).observe(t);let l=["#ffc242","#ff547c","#4dfaea","#ffa041","#b995ff"];window.newYearFrame=c}var Xd={},qd=["Maneki-neko","Sakura crown","Kitsune mask","Indigo yukata","Samurai crest","Matsuri coat","Fuji cap","Daruma","Paper lantern","Petal wings","Firefly halo","Sushi buddy","Ramen hat"],sy=[["\u5927\u5409","Great Blessing","Your kindness will come back to you twice over."],["\u4E2D\u5409","Middle Blessing","A small detour brings a welcome surprise."],["\u5C0F\u5409","Small Blessing","A shared snack will brighten your afternoon."],["\u5409","Blessing","Someone will remember your thoughtful words."],["\u672B\u5409","Future Blessing","Give a good idea one more day to bloom."]],zs={},ad="",no=!0,Go="Auto",Xh=!1,wl=add(jt,"div","","jpTitle");add(wl,"strong","LITTLE JAPAN");add(wl,"span","The Land of Surprises");var ry=$t(wl,"Auto",()=>{Go={Auto:"Day",Day:"Night",Night:"Auto"}[Go],ry.textContent=Go,$e(0)}),qh=add(jt,"div","","jpTimer");function yf(){openPanel(),add(content,"small","LITTLE JAPAN \u2022 GACHAPON"),add(content,"h2","Japan Collection");let n=qt.all("japan").filter(e=>e.author===Ke());add(content,"p",n.length+" / 13 \xB7 Collect all thirteen keepsakes.");let t=add(content,"div","","jpList");qd.forEach((e,i)=>add(t,"div",(n.some(s=>s.data.pick===i)?"\u{1F381}  ":"\u25CB  ")+e))}window.japanShelf=yf;function Yd(n,t){if(openPanel(),add(content,"small",n==="fortune"?"\u4ECA\u65E5\u306E\u904B\u52E2  /  BANGKOK TIME":"LITTLE JAPAN \u2022 GACHAPON"),n==="fortune"){let[e,i,s]=sy[t];add(content,"div",e,"jpPaper"),add(content,"h2",i),add(content,"p",s)}else add(content,"div",["\u{1F408}","\u{1F338}","\u{1F98A}","\u{1F458}","\u2694\uFE0F","\u{1F3EE}","\u{1F5FB}","\u{1F38E}","\u{1F3EE}","\u{1FABD}","\u2728","\u{1F363}","\u{1F35C}"][t],"jpPaper"),add(content,"h2",qd[t]),$t(content,"Japan Collection",yf).className="chip";$t(content,"Back to Japan",()=>dialog.close()).className="chip"}window.jpSync=n=>{zs=n,dl=(n.storm||0)+12e3;for(let t of["fortune","japanWin"]){let e=n[t];e&&e.at>n.now-7e3&&ad!==e.at&&!dialog.open&&(ad=e.at,Yd(t,e.pick),t==="japanWin"&&qt.sync())}};function oy(){openPanel(),add(content,"small","\u9B54\u6CD5\u3089\u30FC\u3081\u3093 \u2022 30 SECOND TRANSFORMATIONS"),add(content,"h2","Magical Ramen Shop"),["Tonkotsu","Spicy Miso","Shoyu"].forEach((t,e)=>{let i=$t(content,"",()=>{dialog.close(),jd("ramen",e)});i.className="jpDish";let s=add(i,"canvas");s.width=160,s.height=128;let r=s.getContext("2d");function a(l,c,f,h,u){r.fillStyle=u,r.beginPath(),r.ellipse(l,c,f,h,0,0,Math.PI*2),r.fill()}a(80,78,62,43,["#294564","#8b3132","#463327"][e]),a(80,59,69,46,"#f9ebd7"),a(80,58,63,40,["#eaba7b","#cb4c21","#9e542c"][e]);for(let l=0;l<8;l++)r.strokeStyle="#ffdc86",r.lineWidth=3,r.beginPath(),r.moveTo(32,44+l*4),r.bezierCurveTo(52,12+l*6,81,90+l*2,127,38+l*5),r.stroke();for(let l=0;l<=e;l++)a(46+24*l,44,17,14,"#f6b3a0"),a(46+24*l,44,11,9,"#ab5847");a(106,68,21,16,"#fff6d9"),a(107,68,11,10,"#ffa229");for(let l=0;l<9;l++)a(42+l*4,70+Math.sin(l)*6,4,3,e===1?"#a71914":"#54813d");let o=add(i,"span");add(o,"strong",t+" Ramen"),add(o,"small",["Creamy broth \xB7 Bouncy mochi","Chilli and miso \xB7 Fiery cheeks","Soy broth \xB7 Sumo swagger"][e])})}async function jd(n,t){let e=oe();if(!e)return qt.toast("Use your personal link to play.");if(!Xh){if(n==="taiko"&&_f(),n==="fortune"&&zs.fortune?.day===new Date(Ve()+252e5).toISOString().slice(0,10))return Yd(n,zs.fortune.pick);if(n==="ramen"&&t==null)return oy();if(e.liveRoom!==n){Xh=!0;try{if(e.liveRoom&&(!confirm("Leave your current activity?")||!await Ce("leave",e.liveRoom)))return;if(await Ce("play",n,{item:t,turn:n==="capsule"?crypto.randomUUID():void 0})){let[,,i,s]=zi[n];Oe=null,hn.hidden=!0,n==="bullet"?(pn(),_n=e,Si=!0,ce=68/Math.max(30,Qe*20),ls(1),Un()):en(i,1.6-s*.6,Math.max(30,Qe*20),!0)}}finally{Xh=!1}}}}var ay=["Salmon","Tuna","Tamago","Shrimp","Cucumber","Wasabi","Matcha"],Fi,Rs=0,ld=0,lr;function _f(){!no||!window.AudioContext||(Fi??=new AudioContext,lr||(lr=Fi.createGain(),lr.connect(Fi.destination)),Fi.resume().catch(()=>{}))}function ll(n,t,e,i=!1,s=Fi.currentTime){let r=Fi.createOscillator(),a=Fi.createGain();r.type=i?"sine":"triangle",r.frequency.setValueAtTime(n,s),i&&r.frequency.exponentialRampToValueAtTime(52,s+.16),a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(e,s+.008),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(a),a.connect(lr),r.start(s),r.stop(s+t+.01)}function Zd(){if(!Fi)return;let n=no&&!Dn&&!document.hidden&&lo&&oe()?.liveRoom==="taiko"&&ge.left<46&&ge.right>24&&ge.bottom<-53&&ge.top>-74,t=Fi.currentTime;if(lr.gain.setTargetAtTime(n?so:0,t,.018),!n){Rs=0,ld=0;return}Rs<t-.1&&(Rs=t+.02);let e=[392,440,523,659,587,523,440,0,392,523,587,784,659,587,523,440];for(;Rs<t+.12;){let i=ld++%16,s=e[i];s&&ll(s,.29,.12,!1,Rs),i%2===0&&(ll(i%4?138:196,.24,.17,!0,Rs),ll(i<8?196:261.63,.4,.07,!1,Rs)),Rs+=.21}}document.addEventListener("visibilitychange",()=>{document.hidden&&lr&&(lr.gain.value=0)});function Is(n,t){oe()?.liveRoom===n&&(n==="taiko"&&no&&(_f(),Fi&&ll(217,.38,.62,!0)),Ce("interact",n,{item:t}))}window.addEventListener("keydown",n=>{n.code==="Space"&&!n.repeat&&!dialog.open&&!n.target.closest("input,textarea,button,select,[contenteditable]")&&["taiko","dohyo"].includes(oe()?.liveRoom)&&(n.preventDefault(),Is(oe().liveRoom))});for(let[n,[t,e,i,s,r]]of Object.entries(zi)){qe[n]={id:n,title:t,classic:!0,players:[],cap:r},Sl[n]=[i,s+5];for(let u=0;u<r;u++)yn.push({kind:n,ride:{g:Pt(Wn,i,0,s),h:0},gate:{x:i,z:s},x:i,z:s,height:.1});let a=add(he,"div","","jpRow");a.dataset.jp=n;let o=add(a,"span"),l=$t(a,e,()=>jd(n)),c=add(a,"div","","jpTools");l.className="jpStart";let f=$t(a,"EXIT",()=>Ce("leave",n));f.className="jpExit";let h=(u,p)=>$t(c,u,p);if(n==="picnic"&&(h("Feed koi",()=>Is(n,1)),h("Tea break",()=>Is(n,2)),h("SAKURA STORM!",()=>Is(n))),n==="taiko"){h("BEAT \u2022 Space",()=>Is(n));let u=h("\u266B Music on",()=>{no=!no,_f(),Zd(),u.textContent=no?"\u266B Music on":"Music off"})}n==="dohyo"&&h("PUSH!",()=>Is(n)),n==="sushi"&&ay.forEach((u,p)=>h(u,()=>Is(n,p))),n==="capsule"&&($t(a,"Collection",yf).className="jpShelf"),Xd[n]={row:a,caption:o,start:l,tools:c,exit:f,x:i,z:s}}function ly(n){Zd();let t=ge.bottom<-35&&ge.left<60&&ge.right>-60;(t||Object.keys(zi).includes(oe()?.liveRoom))&&x2(),Wn.visible=t,wl.hidden=Ie>58||!t||Xe>-42||!!zi[oe()?.liveRoom],Jh=Go==="Night"||Go==="Auto"&&((new Date(Ve()).getUTCHours()+7)%24>=18||(new Date(Ve()).getUTCHours()+7)%24<6),jt.classList.toggle("jpNight",Jh&&Ie<58&&t&&Xe<-42);let e=Ve(),i=oe(),s=zs.forms?.[Ke()];if(qh.hidden=!(s?.end>e),qh.hidden||(qh.textContent=["Mochi","Spicy","Sumo"][s.flavour]+" \xB7 "+Math.ceil((s.end-e)/1e3)+"s"),!Zh)return;if(t){Je||(td+=n);for(let a of ns)a(td)}let r=qe.bullet.room;(t||r)&&yd(r?Math.max(0,Math.min(1,(e-r.depart)/38e3)):0);for(let[a,o]of Object.entries(Xd)){let{row:l,start:c,tools:f,caption:h,exit:u,x:p,z:m}=o,y=qe[a],g=y.room,d=g?.seats.find(V=>V.uid===Ke()),x=!!d,_=p,v=m+1;if(a==="bullet"&&x&&e>g.depart){let V=Vo[Math.floor(d.slot/2)];_=V.position.x,v=V.position.z+5}let[k,P]=di(_,0,v),F=!t||k<0||k>100||P<0||P>105;if(l.hidden=!x&&(F||68/ce>158),x&&F&&(k=100,P=18),!l.hidden){let V=jt.clientHeight<430&&!x;V&&Xe<-58&&Xe>-66&&68/ce>=98&&(P=30+(m-91)*1.21),l.style.left="clamp(103px,"+k+"%,calc(100% - 103px))",l.style.top="clamp(4px,"+P+"%,calc(100% - "+(x&&a==="sushi"?225:x&&a==="picnic"?202:x?160:V?66:jt.clientWidth<700?156:105)+"px))",c.hidden=x,u.hidden=!x,f.hidden=!x||F,l.classList.toggle("jpActive",x);let S=y.players.length+"/"+y.cap;x&&(e<d.at?S="Arriving":a==="dohyo"?S=g.bell?g.winner?g.winner===d.uid?"Winner!":"Good match":e<g.bell?Math.ceil((g.bell-e)/1e3):"Push! "+g.score:"Waiting for a rival":a==="taiko"?S=(d.beats||0)+"/8 "+(Math.floor(e/420)%2?"\u25CF":"\u25CB"):a==="picnic"?S=dl-12e3>Math.max(d.feed||0,d.tea||0)&&e<dl?"Petal shower":e-d.tea<5e3&&d.tea>(d.feed||0)?"Matcha time":e-d.feed<5e3?"Koi feeding":"Picnic by the pond":a==="bullet"&&(S=e<g.depart?"Leaving in "+Math.ceil((g.depart-e)/1e3)+"s":["Festival","Hot springs","Shrine","Mt Fuji","Food Street","Station"][Math.min(5,Math.floor((e-g.depart)/6500))]+" \xB7 "+Math.max(0,Math.ceil((g.end-e)/1e3))+"s"));let b=y.title+" \xB7 "+S;h.textContent!==b&&(h.textContent=b)}if(g)for(let V of g.seats){let S=yn.find(q=>q.kind===a&&q.owner&&qt.uid(q.owner)===V.uid)?.ride.g;if(!S)continue;let b=V.slot,N=(b-(y.cap-1)*.5)*3.6,K=0,w=.18;if(a==="ramen"&&(K=-1,w=.91),a==="sushi"&&(K=-1,w=.74),(a==="onsen"||a==="picnic")&&(N=(b%3-1)*4,K=Math.floor(b/3)*3-2,w=a==="onsen"?-.24:.35),a==="taiko"&&(N=(b-1.5)*4,K=-2,w=1,xd[b].rotation.z=e-V.beat<200?.13:0),a==="dohyo"&&(N=(b?1:-1)*2+(g.score||0)*1.58,K=-2,w=.88),a==="bullet"){let W=Vo[Math.floor(b/2)].localToWorld(Kt(b%2?1.5:-1.5,.84,0));N=W.x-p,K=W.z-m,w=W.y,Ke()===V.uid&&e>=g.depart&&i.jpDepart!==g.depart&&(i.jpDepart=g.depart,_n=i)}let C=Math.max(0,Math.min(1,1+(e-V.at)/1800));S.position.set(p+N*C,.1+(w-.1)*C,m+5+(K-5)*C)}}}window.japanTick=ly;var cy=new qr(1,16,12);function Ui(n,t,e,i,s,r,a,o){let l=new Be(cy,Mn[o]??=new ei({color:o}));return l.position.set(t,e,i),l.scale.set(s,r,a),n.add(l),l}function hy(n,t){let e=Pt(n.root,0,0,0),i=(...o)=>Ui(e,...o),s=[16774630,15680821,15972235,3439764][t],r=i(0,.82,0,t===3?.55:.85,.75,.66,s);t===3&&(r.scale.z=.44);for(let o of[-1,1])i(o*.27,.18,.05,.225,.19,.27,t===3?2248821:s),i(o*(t===3?.51:.78),.95,.04,.2,.32,.22,s).rotation.z=o*.55,t===3&&(it(e,o*.15,1.16,.36,.1,.62,.09,dt).rotation.z=-o*.54);let a=Pt(e,0,.02,.07);for(let o of n.body.children.slice(4))o.visible&&o.name!=="garment"&&o.name!=="expression"&&o.position.y>1.33&&a.add(o.clone());for(let o of[-1,1])i(o*.17,1.61,.49,.055,t===3?.018:.065,.026,vt),i(o*.294,1.5,.47,.096,.046,.023,16746627);if(i(0,1.465,.501,.096,t===1?.088:.039,.022,9647176),t===0&&(i(0,2.13,0,.25,.17,.24,16750373),i(.12,2.3,0,.13,.052,.082,Tn)),t===1)for(let o of[-1,1])it(e,o*.18,1.74,.49,.2,.043,.06,vt).rotation.z=o*.36;return t===2&&(i(0,2.18,0,.27,.21,.26,vt),i(0,.52,0,.85,.18,.681,2963803),it(e,0,.43,.652,.41,.53,.081,2963803)),t===3&&(it(e,0,2.18,0,.68,.18,.53,dt,.08),i(0,.79,0,.592,.14,.49,1519180)),e}function fy(n,t){let e=Pt(n.root,0,0,0);if(t==="ramen"){Ui(e,0,0,0,.66,.36,.63,dt),Ui(e,0,.18,0,.63,.14,.6,13930821);for(let i of[-1,1])it(e,.3+i*.092,.64,0,.05,1.26,.05,ie).rotation.z=-.39}if(t==="picnic"&&(Ui(e,0,0,0,.32,.28,.32,dt),Ui(e,0,.21,0,.28,.05,.28,6394951)),t==="taiko")for(let i of[-1,1])it(e,i*.54,1.27,.64,.12,.12,1.34,ie);if(t==="fortune"&&(it(e,0,1.1,.74,.52,.74,.52,ie),it(e,0,1.64,.74,.12,.76,.13,dt)),t==="capsule")for(let i of[-1,1])Ui(e,0,0,0,.63,.36,.63,i<0?dt:15880039);if(t==="sushi"){it(e,0,0,0,.94,.36,.52,dt),it(e,0,.26,0,1.14,.23,.65,16740183);for(let i of[-1,1])Ui(e,i*.31,0,0,.112,.084,.04,16007730),Ui(e,i*.19,-.11,.05,.047,.13,.05,6413050)}return e}window.jpPose=n=>{let t=Ve(),e=qt.uid(n),i=zi[n.liveRoom]?n.liveRoom:"",s=qe[i]?.room,r=s?.seats.find(h=>h.uid===e),a=zs.forms?.[e],o=r?(t-r.at)/1e3:0,l=i==="onsen"?3:i==="dohyo"?2:i==="ramen"&&o>4?r.flavour:!i&&a?.end>t&&!n.play&&!n.seat?a.flavour:-1;l!==n.jpKind&&(n.jpSuit&&(n.jpSuit.removeFromParent(),n.jpSuit=null,n.body.visible=!0),n.jpKind=l,l>=0&&(n.jpSuit=hy(n,l),n.body.visible=!1)),n.jpID!==i&&(n.jpProp?.removeFromParent(),n.jpID=i,n.jpProp=i?fy(n,i):null,!i&&n.jpMarked&&(n.icon.textContent="",n.jpMarked=!1));let c="",f=Je?0:pi;if(n.jpSuit){let h=n.jpSuit,u=n.next?1:.24,p=[5,11,6,2][l],m=Math.sin(f*p);h.scale.setScalar((n.profile.manager?1.64:1.43)*(i==="ramen"?Math.min(1,.65+(o-4)*.25):1)),h.rotation.y=i==="dohyo"?(r.slot?-1:1)*1.2:i?0:n.body.rotation.y,h.rotation.z=m*.14*u,h.position.y=Math.abs(m)*.19*u,l===1&&(c=Math.sin(f*4)>.47?"\u{1F525}":"\u{1F4A8}"),l===2&&n.next&&(c="\u{1F4A5}",h.position.x=.052*Math.sin(f*18)),l===3&&(h.position.y+=.19*Math.sin(f*2),c="\u2668")}if(r){let h=n.jpProp;if(h.visible=o>=0,o<0)n.legs[0].rotation.x=Math.sin(o*11)*.61,n.legs[1].rotation.x=-n.legs[0].rotation.x;else if(i==="ramen")h.position.set(0,1.43+.36*Math.sin(o*6),.83),h.rotation.x=.42*Math.sin(o*6),o<4&&(n.body.scale.x*=1+Math.max(0,o-1)*.14),n.arms[0].rotation.x=n.arms[1].rotation.x=-1.3-.38*Math.sin(o*6),c=o>4?"\u2728":"\u2668";else if(i==="fortune")n.body.rotation.x=.55*Math.abs(Math.sin(o*2)),h.rotation.z=.36*Math.sin(o*14),c="\u{1F38B}";else if(i==="capsule")h.position.set(0,1.14+Math.max(0,2-o*2),.9),h.rotation.y=o*5,h.children.forEach((u,p)=>u.position.y=(p?1:-1)*(.16+Math.max(0,o-2)*.62)),c=o>2?"\u{1F381}":"";else if(i==="sushi"){let u=(t-r.bite)/1e3;if(h.visible=u<1,h.visible&&(h.position.set(0,1.34+.47*u,.86),n.arms[0].rotation.x=-1.45),u<3&&r.food===5)h.visible=!0,h.children.forEach((p,m)=>p.visible=m>1),h.position.set(0,1.59,.56);else for(let[p,m]of h.children.entries())m.visible=p<2;u<3&&(c=r.food===5?"\u{1F975}\u{1F4A8}":r.food===6?"\u{1F3B5}":"\u{1F495}",n.body.rotation.z=Math.sin(o*11)*.19,r.food===6&&(n.body.position.y+=.45*Math.abs(Math.sin(o*8))))}else if(i==="taiko"){let u=Math.max(0,1-(t-(r.beat||0))/320);for(let p=0;p<2;p++)h.children[p].rotation.x=u*1.44-1,n.arms[p].rotation.x=-1.65+u;c=r.beats>=8?"\u{1F386}\u2728":u?"\u266B":""}else i==="dohyo"&&n.jpSuit?(n.jpSuit.rotation.z=s.winner&&s.winner!==e?1.32:t-r.push<240?.3:0,c=s.winner===e?"\u{1F3C6}":s.bell>t?String(Math.ceil((s.bell-t)/1e3)):""):i==="picnic"&&(n.body.rotation.z=.08*Math.sin(o*1.6+r.slot),h.visible=t-r.tea<4900&&r.tea>(r.feed||0),h.position.set(.4,1.23+.25*Math.sin(o*4),.71),(h.visible||t-r.feed<5e3)&&(n.arms[0].rotation.x=-1.41+.31*Math.sin(o*4)),c=h.visible?"\u{1F375}":t-r.feed<5e3?"\u{1F41F}":Math.sin(o*1.3+r.slot)>.68?"\u{1F4AC}":"")}e===Ke()&&zs.fortune?.pick===0&&t-zs.fortune.at<3600&&(c="\u{1F31F}\u2728"),(c||n.jpMarked)&&(n.icon.textContent=c,n.jpMarked=!!c,c&&jn(n.icon,n.root.position.x+1.45,n.root.position.y+3.2,n.root.position.z))};window.pickSushi=n=>{if(oe()?.liveRoom!=="sushi")return!1;let t=he.getBoundingClientRect(),e=new Uo;e.setFromCamera({x:2*(n.clientX-t.left)/t.width-1,y:1-2*(n.clientY-t.top)/t.height},ge);let i=e.intersectObjects(jh,!0)[0];return i?(Is("sushi",jh.indexOf(i.object.parent)%7),!0):!1};setInterval(()=>{Dn&&!document.hidden&&lo&&(Object.keys(zs.forms||{}).length||je.some(n=>n.jpSuit||n.jpID))&&$e(0)},700);window.reframeJapan=()=>{let n=oe()?.liveRoom,t=zi[n];!t||n==="bullet"&&_n||(pn(),Ie=t[2],Xe=1.6-t[3]*.6,ce=68/Math.max(30,Qe*20))};{let W=function(Y=117,O=97,ht=126){en(Y,1-O*.6,ht,!0)},nt=function(){dialog.close(),ee("office").scrollIntoView(),_&&W(...jt.clientWidth<760?[91,102,39]:[117,106,126])},st=function(){openPanel();let Y=add(content,"div","","twBanner");if(add(Y,"small","TAIWAN   \u2022   \u53F0 \u7063"),add(Y,"h2","LITTLE TAIWAN \u{1F1F9}\u{1F1FC}"),add(Y,"p","The Island of Endless Fun"),!_){add(Y,"strong","Connecting\u2026"),add(Y,"p","Please reopen Little Taiwan once the world is connected.");return}$t(Y,_.private?"PRIVATE PREVIEW \u2014 ENTER TAIWAN":"ENTER TAIWAN",nt).className="chip";for(let[O,ht,gt,rt]of[["Night Market",91,102,44],["Taipei City",141,94,48],["Jiufen & Pingxi",139,117,49],["Alishan",138,155,74]])$t(content,O,()=>{nt(),W(ht,gt,jt.clientWidth<760||jt.clientHeight<425?Math.min(40,rt):rt)}).className="chip";$t(content,"Pingxi \u2022 All wishes",Dt).className="chip",add(content,"h3","Explore Taiwan");for(let[O,,ht,gt]of Object.values(_.sites))$t(content,O,()=>{nt(),W(ht,gt-2,Math.max(26,Qe*20))}).className="chip"},St=function(){let Y=[];for(let O=57;O<=166.5;O+=1.5)for(let ht=79.5;ht<=187.5;ht+=1.5){if(O<69&&Math.abs(ht-106.5)>1.6||Object.values(_.sites).some(([,,rt,Ct])=>Math.abs(O-rt)<8.4&&ht<Ct+1&&ht>Ct-10))continue;let gt={x:O,z:ht,tw:!0};bn.push(gt),Y.push(gt),Bi.set(ki(O,ht),gt)}for(let O of[...Y,...bn.filter(ht=>ht.x===55.5&&ht.z>100)])O.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([ht,gt])=>Bi.get(ki(O.x+ht,O.z+gt))).filter(Boolean)},Lt=function(Y,O,ht){openPanel(),add(content,"small","LITTLE TAIWAN   \u2022   \u53F0\u7063"),add(content,"h2",Y),O.forEach((gt,rt)=>$t(content,gt,()=>{dialog.close(),ht(rt)}).className="chip")},ae=function(Y,O){qe[Y].room?.seats.find(gt=>gt.uid===Ke())&&Ce("interact",Y,{item:O})},Te=function(){St();for(let[Y,[O,ht,gt,rt,Ct]]of Object.entries(_.sites)){qe[Y]={id:Y,title:O,classic:!0,players:[],cap:Ct},Sl[Y]=[gt,rt+3];for(let et=0;et<Ct;et++)yn.push({kind:Y,ride:{g:Pt(i,gt,0,rt),h:0},gate:{x:gt,z:rt},x:gt,z:rt,height:.1});let wt=add(he,"div","","jpRow twSite"),Gt=add(wt,"span"),G=$t(wt,ht,()=>kt(Y)),I=add(wt,"div","","twTools");Y==="wish"&&($t(wt,"All wishes",Dt).className="skyRead"),wt.dataset.tw=Y,G.className="jpStart";let D=$t(wt,"EXIT",()=>Ce("leave",Y));D.className="jpExit";let j=(et,ct)=>$t(I,et,ct);if((Y==="sky101"||Y==="ali")&&(j("ENJOY THE VIEW",()=>{b=!b,b?W(118,148,Math.max(106,Qe*40)):(pn(),_n=oe(),ce=68/Math.max(26,Qe*22),ls(1),Un())}),Y==="sky101"&&j("SKY ADVENTURE",()=>{_n=oe(),b=!1,ce=68/Math.max(29,Qe*23),ae(Y,1)})),Y==="lion"){let et=j("\u266B On",()=>{S=!S,S&&E(),et.textContent=S?"\u266B On":"Muted"})}a[Y]={row:wt,name:Gt,go:G,tools:I,exit:D,x:gt,z:rt}}},Qt=function(){let Y=Pt(i,0,0,0),O=Pt(Y,0,0,0),ht=[],gt=[],rt=2306652,Ct=16775149,wt=1644326;Y.scale.setScalar(2.25),N(O,0,.89,0,.7,.68,.48,rt,.07),N(O,0,1.07,.25,.23,.29,.04,Ct),N(O,0,1.07,.29,.09,.23,.04,l),N(O,0,1.57,0,.91,.78,.77,Ct,.15),N(O,0,1.93,-.03,1,.35,.87,6830375,.14),N(O,.22,1.8,.35,.51,.19,.19,6830375,.06).rotation.z=-.22;let Gt=N(O,0,1.37,.4,.14,.1,.05,8857146,.02);for(let G of[-1,1]){let I=Pt(O,G*.17,.6,0);ht.push(I),N(I,0,-.23,0,.3,.48,.36,rt),N(I,0,-.49,.04,.32,.2,.46,wt),N(O,G*.18,1.55,.39,.08,.12,.04,wt),N(O,G*.16,1.05,.27,.09,.33,.04,c).rotation.z=-G*.42,N(O,G*.44,.99,G>0?.22:0,.23,.47,.32,rt,.08).rotation.x=G>0?-1.45:0,N(O,G*.43,G>0?1.06:.7,G>0?.49:0,.23,.23,.25,Ct,.08);let D=Pt(Y,G*.72,2,0);gt.push(D),N(D,0,0,0,.21,.16,.1,h,.04),N(D,.075,.15,0,.06,.34,.08,h),N(D,.14,.3,0,.17,.08,.08,h)}N(O,.32,1.17,.54,.085,.5,.09,wt).rotation.z=.65,K(O,.17,1.35,.54,.12,.12,.12,h),ye=G=>{let I=Math.sin(G*7),D=Math.sin(G*.13);Y.position.set(105+29*D,.56+Math.abs(I)*.12,99.5),jn(pe,Y.position.x,Y.position.y+5.45,Y.position.z),Y.rotation.y=.85*Math.tanh(5*Math.cos(G*.13)),ht[0].rotation.x=I*.5,ht[1].rotation.x=-I*.5,Gt.scale.y=1+.65*Math.sin(G*12),gt.forEach((j,et)=>{j.position.y=1.8+(G+et*.7)%1.4,j.rotation.z=.23*Math.sin(G*4+et)})}},Ne=function(){Qt(),k=!0;let Y=Pt(i,0,0,0),O=(...I)=>N(Y,...I),ht=(...I)=>K(Y,...I),gt=(I,D,j,et=.14)=>dn(Y,Kt(...I),Kt(...D),et,j);function rt(I,D,j){O(I,D,j,.84,1.2,.84,l,.24),O(I,D-.68,j,.34,.54,.35,h),O(I,D+.63,j,.53,.18,.55,h)}function Ct(I,D,j,et,ct){for(let lt=0;lt<5;lt++){O(I,D+lt*.38,j,et-lt*1.25,.48,6-lt*1.07,ct);for(let Xt of[-1,1])O(I+Xt*(et/2+lt*.32-.4),D+lt*.28,j,1,.45,5-lt*.88,ct)}O(I,D+1.9,j,et-3,.24,.53,h)}function wt(I,D,j){O(I,j*.33,D,.56,j*.68,.56,m);for(let et=0;et<3;et++)O(I,j*(.55+et*.19),D,3.1-et*.71,1.78,3.1-et*.71,[2381641,3437148,5477740][et],.37)}function Gt(I,D,j){O(I,j+2,D,5.2,4,4,m);for(let et=-1;et<=1;et++)O(I+et*1.44,j+2.4,D+2,1.1,1.85,.12,et?h:l);O(I,j+4.34,D,5.9,.69,4.7,c),rt(I+2,j+3.26,D+2.47)}O(118,-.52,110,104,1,66,7575153),O(91,.04,100,46,.14,42,4538968),O(141,.04,90,53,.16,21,7902362),O(140,.05,113,52,.16,24,12290920);for(let I of[100,121])O(117,.16,I,99,.25,4.2,14599318);for(let I of[91,115,140])O(I,.18,101,3.9,.28,42,14334607);for(let I=0;I<=19;I++){let D=51+I,j=.32+4.3*Math.max(0,1-((I-7)/7)**2);O(D,j,106.5,1.02,.39,4.8,m);for(let et of[-1,1])O(D,j+.9,106.5+2.18*et,1.1,.18,.21,l),O(D,j+.4,106.5+2.18*et,.14,.85,.14,l)}for(let I=0;I<22;I++)O(69+I*2,.23,100,1.38,.06,.16,f),I%3===0&&rt(69+I*2,5.35+Math.cos(I*.31),99);for(let I=0;I<4;I++)for(let D=0;D<2;D++)Gt(118+I*5.5,106+D*3.1,2.85-D*1.42);for(let I=0;I<10;I++)O(115,.41+I*.45,114-I,3,.55,1,f),rt(113,2+I*.45,114-I);for(let[I,D]of["pearl","tofu","cutlet"].entries()){let[,,j,et]=C(D),ct=[9915529,13586729,13580593][I];O(j,2.6,et-6,16,5,2,c);for(let lt of[-1,1])O(j+lt*7.6,3,et-2,.47,6,.5,m),rt(j+lt*6.9,4,et-1.9);for(let lt=-6;lt<=6;lt++)O(j+lt*1.27,5.7,et-4,1.29,.45,6,lt%2?ct:f),O(j+lt*1.27,5.26,et-1,1.29,1,.54,lt%2?ct:f,.17);if(O(j,1.05,et-2,15.7,1.9,1.72,ct),O(j,2,et-2,16,.3,2,f),w(Y,j,6.54,et-1.3,12,2.12,["\u73CD\u73E0\u5976\u8336","\u9165\u70B8\u81ED\u8C46\u8150","\u8D85\u5927\u96DE\u6392"][I],["#7c3265","#ac4422","#ab3026"][I]),I===0){O(j,8.2,et-4,3.74,4.76,3.74,14788709,.54),O(j,10.62,et-4,4.22,.46,4.2,f),O(j+.58,11.9,et-4,.46,2.8,.46,l).rotation.z=-.29;for(let lt=-2;lt<3;lt++)ht(j+lt*.69,8.3+.37*Math.cos(lt*4),et-2.11,.32,.33,.33,3745083),O(j+lt*1.9,2.77,et-2,.89,1.25,.84,y[(lt+2)%4],.2)}else if(I===1){for(let lt=-2;lt<3;lt++)O(j+lt*1.49,2.63,et-2,1.37,.93,1.1,15772497,.14),O(j+lt*1.49,3.13,et-2,.41,.17,.53,p);for(let lt=-1;lt<=1;lt++)O(j+lt*2,7.6,et-4,1.93,2.51,2.58,h,.22).rotation.z=lt*.3}else for(let lt=0;lt<3;lt++)ht(j+lt-1,8+lt*.59,et-4,2.4,1.45,.86,15830052).rotation.z=lt*.52}for(let I=0;I<8;I++){let D=3+I*3.31;for(let j=0;j<4;j++){let et=6.9+j*.57;O(128,D+j*.77,92,et,.81,et,2653051),O(128,D+j*.77+.35,92,et+.2,.16,et+.2,9492685)}for(let j of[-1,1])O(128+4.36*j,D+2.43,96,.71,.83,.71,h)}O(128,1.53,92,12,3,10,c),O(128,30,92,3,5,3,o),O(128,35,92,.4,7,.4,f),O(128,28.19,94,11,.49,10,f),w(Y,128,26.72,98,6,2,"TAIPEI 101","#215652"),on=Pt(i,128,0,98),N(on,0,0,0,9,.45,3,h);for(let I of[121,135])for(let D=0;D<4;D++)O(I,2+D*1.35,90,3,1.24,4,D%2?o:c);for(let I=0;I<4;I++)O(152,.38+I*.34,115,18-I,.48,8-I,9866113);for(let I=-2;I<=2;I++)O(152+I*3,4,115,.71,6,.72,l),rt(152+I*3,5,117);Ct(152,6.5,113,17,p),Ct(152,9.1,113,11,l),w(Y,152,7.6,117,8,2,"\u7948 \u798F \u5BAE","#572834");for(let I of[143,161])ht(I,1.3,117,1,1.37,.9,10724762),ht(I,2.53,117,1,1,1,12567471);for(let I=0;I<15;I++){let D=Pt(i,0,0,0);N(D,0,0,0,1,1.52,1,y[I%4],.18),N(D,0,-.75,0,.76,.25,.7,h),re.push(D)}for(let I=0;I<14;I++){let D=Pt(i,0,0,0);if(K(D,0,0,0,1.11,1.02,1.02,I%2?h:l),N(D,0,.91,0,.6,.41,.77,h),!I){N(D,0,0,0,2.89,2.11,2.29,l,.49);for(let j of[-1,1])K(D,j*.77,.55,1.18,.43,.46,.24,f),K(D,j*.77,.6,1.4,.18,.22,.12,c),N(D,j*.94,1.23,0,.34,1.4,.38,h).rotation.z=-j*.48;N(D,0,-.52,1.19,1.89,.42,.37,f)}Yt.push(D)}for(let I=0;I<42;I++)le.push(N(i,0,0,0,.27,.63,.29,I%2?h:l));for(let I=0;I<9;I++)rt(92+I*3,5,126),O(92+I*3,2.5,126,.12,5,.15,m);function G(I,D,j,et=0){let ct=new Di(I.map(([De,_e,Se])=>Kt(De,Se||.42,_e)),!0),lt=ct.getLength(),Xt=Math.ceil(lt/.93);for(let De=0;De<Xt;De++){let _e=De/Xt,Se=ct.getPointAt(_e),sn=ct.getTangentAt(_e),Zn=Math.atan2(-sn.z,sn.x);if(O(Se.x,Se.y,Se.z,1.15,.25,D,j).rotation.y=Zn,et){for(let si of[-1,1])O(Se.x+sn.z*si,Se.y+.19,Se.z-sn.x*si,1.2,.16,.16,11183512).rotation.y=Zn;De%4===0&&O(Se.x,Se.y*.5,Se.z,1.25,Se.y,1.5,m)}else De%3===0&&(O(Se.x,Se.y+.14,Se.z,1.29,.06,.21,h).rotation.y=Zn)}return ct}O(118,-.74,166,104,1.42,48,5801322),O(80,.21,112,20,.34,18,6391395);for(let I=0;I<4;I++)for(let D=0;D<5;D++)O(75+2.5*I,.5+I*.24,106+D*2,2.27,.93,1.65,D%2?8760657:6330168,.25);for(let I=0;I<5;I++)wt(72+I*3,117,4+I%3);w(Y,80,3.6,115,10,1.88,"\u963F\u91CC\u5C71\u8336\u5712","#245541");for(let I=0;I<20;I++){let D=70+4.98*I,j=4.1+Math.cos(I*2)*2.2+Math.sin(I)*1.36;for(let et=0;et<5;et++)O(D,j*(et/5),184,9.3-1.68*et,j*.34,9.7-1.7*et,[3298893,4286808,5669985,7445106,11321736][et],.42);wt(D,178+I%2,4+I%4)}for(let I=0;I<3;I++)for(let D=0;D<8;D++)wt(75+D*3.6,147+I*4.2,4+Math.sin(D)*1.6+I),wt(130+D*3.5,158+I*3.55,5.4+I+Math.cos(D));for(let I=0;I<6;I++)for(let D=0;D<10;D++)O(97+D*2.84,.44+.19*I,161+I*1.74+.88*Math.sin(D*.6),2.74,1.13,1.48,I%2?10271048:6923077,.25);for(let I=0;I<8;I++)O(112+Math.sin(I*.65)*1.4,.13,143+I*2.15,4,.23,2.33,7650744);for(let I of[119,124,129])Gt(I,146,0),wt(I,151,4);for(let I=0;I<4;I++)O(144,1.8,147,15,3.6,4.3,11619894),O(139+I*3.3,2,149.2,2.15,2.4,.23,f);Ct(144,3.91,147,16,c),w(Y,144,5.1,150,13,2,"\u963F\u91CC\u5C71 \u2022 ALISHAN","#763332"),xe=G([[153,96],[141,100],[117,100],[91,100],[73,100],[69.5,109],[69.5,139],[70,166],[76,175],[103,175],[141,175],[161,174],[167,165],[166,129],[166,102],[164,89],[154,85],[144,88],[145,94]],4.35,4277586),be=G([[149,153],[158,151],[161,137,2],[155,127,3],[126,125,2],[99,123,3],[78,124,4],[75,134,4],[83,140,3],[98,141,1],[104,149],[94,157,1],[80,159,2],[76,165,3],[89,170,2],[124,170],[155,169],[158,163],[150,158]],3.32,4863536,1);for(let I=0;I<6;I++){let D=145+I*2.86;O(D,.74,91,2.57,.73,1.28,c);for(let j of[-1,1])ht(D+j*.83,.46,91,.46,.46,.42,vt);O(D+.73,1.4,91,.54,1.24,1.14,y[I%4])}w(Y,153,3.87,91,12,1.82,"\u74B0\u5CF6 \u2022 SCOOTERS","#165448");for(let I=0;I<4;I++){let D=Pt(i,0,0,0);xt.push(D),N(D,0,.68,0,6.3,1.31,3.5,l,.16),N(D,0,1.27,0,6.34,.28,3.56,f),N(D,0,1.94,-1.55,6.22,1.88,.29,l);for(let j of[-1,1]){N(D,j*1.51,2,-1.34,2.45,1.17,.24,16763508);for(let et of[-1,1])K(D,j*1.91,.26,et*1.61,.55,.55,.28,c)}I||(N(D,2.31,2,0,1.9,2.33,3.46,l),N(D,2.38,3.31,0,2.19,.34,3.73,c),K(D,3.32,1.59,0,.23,.48,.48,f))}for(let I=0;I<12;I++)wt(70+I*1.66,129+I%3*2,4+I%4),wt(121+I*1.72,128+I%2*2,4+I%5);for(let I=0;I<5;I++)for(let D=0;D<6;D++)O(93+I*2,.56,128+D*1.39,1.79,.92,1.2,D%2?5275971:8956237,.29);for(let I of[-1,1])O(80,4,138+2.7*I,5,7,1.65,c);O(80,8,138,6,2,7,4677975,.48),Ee=K(i,140,5,164,4,4,1,16758098),tt=new On({color:16758360,transparent:!0,opacity:.35}),Ee.material=tt;for(let I=0;I<6;I++){let D=Pt(i,0,0,0),j=[o,u,l,c,h,m][I];Mt.push(D),N(D,0,.94,0,2.7,.97,1.09,j,.3),N(D,.9,1.53,0,.51,1.6,1.02,j),N(D,.88,2.19,0,.32,.27,1.9,c),K(D,1.24,1.83,0,.26,.35,.38,f);for(let et of[-1,1])K(D,et*1.04,.46,0,.54,.54,.52,c)}for(let I=0;I<6;I++){let D=Pt(i,0,0,0);Et.push(D),N(D,0,0,0,1.64,2.38,1.64,l,.36),N(D,0,-1.22,0,1.2,.37,1.16,h)}for(let I=0;I<6;I++){let D=144+I*3.72;O(D,2,80,3.57,3.9,3.4,I%2?p:c),O(D,4.16,80,3.82,.42,3.81,m);for(let j=0;j<3;j++)O(D+(j-1)*.92,2.46,81.78,.64,1.35,.2,h)}for(let I=0;I<8;I++)wt(117+I*1.54,135+I%2*1.2,3.1+I%4);for(let I=0;I<12;I++){let D=70+I%6*7.2,j=I<6?79:102;O(D,1.56,j,.18,3,.18,m),rt(D,3.29,j)}for(let[I,D,j,et]of[[69.5,92,"\u5976 \u8336","#722662"],[112,92,"\u8C46 \u8150","#ac3026"],[69.5,113,"\u591C \u5E02","#225652"],[112,113,"\u96DE \u6392","#8f2520"]])O(I,2.5,D,.27,5,.27,m),w(Y,I,4.7,D,3.66,1.8,j,et);for(let I=0;I<3;I++){let D=124+I*5;O(D,.35,116,3.1,.48,1.7,m),O(D,.95,116,2.1,1.1,1.4,l);for(let j of[-1,1])O(D+j*.84,1.7,116,.23,2.6,.23,m);O(D,3.02,116,3.26,.35,2,h),rt(D,2.21,117)}for(let I of[-1,1])O(150+I*6,.81,135,.38,1.78,.38,m),O(150+I*6,1.6,135,1.11,.35,1.24,h);for(let I=0;I<7;I++){let D=71+I*3.2,j=3+Math.sin(I*2)*2;for(let et=0;et<4;et++)O(D,j*et*.32,121.2,5.6-et,.98,3.7-et*.7,[3237464,4683621,6655344,9152121][et],.32)}oo(Y)},E=function(){window.AudioContext&&(Wt??=new AudioContext,Wt.resume().catch(()=>{}))},at=function(Y){if(!S||!Wt||document.hidden||!lo||Y-z<.32)return;z=Y;let O=Wt.createOscillator(),ht=Wt.createGain(),gt=Wt.currentTime;O.frequency.value=Math.floor(Y*3)%2?193:290,O.frequency.exponentialRampToValueAtTime(60,gt+.2),ht.gain.value=Math.max(.001,so*.4),ht.gain.exponentialRampToValueAtTime(.001,gt+.29),O.connect(ht),ht.connect(Wt.destination),O.start(),O.stop(gt+.3)},bt=function(Y,O,ht,gt=0){ht=(ht%1+1)%1;let rt=O.getTangentAt(ht);Y.position.copy(O.getPointAt(ht)),Y.position.x+=rt.z*gt,Y.position.z-=rt.x*gt,Y.rotation.y=Math.atan2(-rt.z,rt.x)},Dt=function(){openPanel(),add(content,"h2","Pingxi \u2022 \u5929\u71C8\u5FC3\u9858");let Y=(_?.lanterns||[]).filter(O=>O.end>Ve()).reverse();Y.length||add(content,"p","The sky is waiting for its first wish.");for(let O of Y){let ht=add(content,"p",O.text,"skyLine");ht.dataset.until=O.end,add(ht,"small",new Date(O.at).toLocaleString("en-GB",{timeZone:"Asia/Bangkok"})+" \xB7 Bangkok")}},Ot=function(Y){let O=_.lanterns;if(!O?.length)return;let[ht,gt]=di(129,0,121),rt=jt.clientWidth,Ct=jt.clientHeight;if(ht<0||ht>100||gt<0||gt>110)return;let wt=Math.min(O.length,rt<680?1:rt<1100?2:3),Gt=Math.floor(Y/8500)*wt;for(let G=0;G<wt;G++){let I=O[(Gt+G)%O.length],D=e[G];I.end<=Y||(D.hidden=!1,D.textContent!==I.text&&(D.textContent=I.text),D.style.setProperty("--glow",["#a83329","#905000","#11645e","#983758"][I.color]),D.style.left=Math.max(92*wt/2,Math.min(rt-92*wt/2,ht*rt/100))+(G-(wt-1)/2)*184+"px",D.style.top=Math.max(43,Math.min(Ct-145,gt*Ct/100-157))+(Je?0:Math.sin(V+G)*6)+"px")}},fe=function(Y,O){let ht=(...rt)=>K(Y,...rt),gt=(...rt)=>N(Y,...rt);if([0,1,11].includes(O)){let rt=Pt(Y,1.93,.7,.19);Y.pet=rt,N(rt,0,0,0,1.26,1.24,1.04,O===0?h:O===1?2368310:l,.3);for(let Ct of[-1,1])K(rt,Ct*.24,.09,.52,.097,.1,.067,f),O===1&&K(rt,Ct*.46,.61,0,.21,.22,.21,c),O===11&&K(rt,Ct*.46,-.51,.53,.26,.26,.12,c);if(O===1)for(let Ct of[-1,1])N(rt,Ct*.15,-.31,.54,.39,.11,.11,f).rotation.z=Ct*.5;if(!O){N(rt,0,.87,0,.13,.87,.16,l);for(let Ct=-1;Ct<=1;Ct++)ht(1.93+Ct*.24,.36,.72,.1,.1,.1,m)}O===11&&N(rt,0,.56,0,1.7,.29,1.15,f)}else if(O===2)gt(0,3.56,0,1.78,.69,1.38,h,.15),gt(0,3.94,0,.89,.13,.8,m);else if(O===3)ht(0,1.89,-.72,1.27,1.49,.46,h).rotation.z=.42;else if(O===4){gt(0,1.64,0,1.48,1.25,1.01,l);for(let rt=0;rt<9;rt++)ht((rt%3-1)*.47,1.31+Math.floor(rt/3)*.36,.53,.18,.14,.07,rt%2?u:f)}else if(O===5)for(let rt of[-1,1])gt(rt*.42,.19,.22,.81,.42,1.28,f),gt(rt*.42,.42,.41,.81,.14,.54,3239105);else if(O===6)ht(0,3.06,0,1.12,.76,1,l),gt(0,3,.81,1.9,.28,.59,h);else if(O===7){for(let rt=0;rt<5;rt++)gt(0,3.42+rt*.28,0,1-rt*.07,.23,1-rt*.07,o);gt(0,4.83,0,.13,.46,.13,c)}else if(O===10)for(let rt of[-1,1])for(let Ct=0;Ct<6;Ct++)ht(rt*(1+Ct*.29),1.5+Ct*.28,-.33,.26,.96,.22,h).rotation.z=-rt*.61;else for(let rt=0;rt<12;rt++)gt(Math.cos(rt*ke/12)*1.47,O===8?4.06:.31,Math.sin(rt*ke/12)*1.47,.32,O===8?.59:.27,.32,O===8?l:y[rt%4])},n=ee("taiwanGate"),t=$t(he,"LITTLE TAIWAN \u{1F1F9}\u{1F1FC} \xB7 Connecting\u2026",st);t.className="jpRow twGate";let e=Array.from({length:6},()=>{let Y=add(he,"div","","twWish");return Y.hidden=!0,Y}),i=Pt(Me,0,0,0),s=[],r={},a={},o=5880233,l=14036537,c=2507612,f=16772036,h=16759364,u=16090267,p=3635300,m=9916473,y=[l,h,o,u],g=["Bubble Tea Pet","Formosan Black Bear Pet","Pineapple Cake Hat","Giant Fried Chicken Backpack","Taiwanese Floral Outfit","Blue & White Slippers","Retro Scooter Helmet","Mini Taipei 101 Hat","Sky Lantern Halo","Night Market Neon Aura","Golden Dragon Wings","Mini Forest Train Pet"],d=["Write my own wish","May we all be happy and healthy.","Good luck to our team!","More adventures together.","May our dreams take flight."],x=["Good things are coming your way.","May your day be filled with happiness.","New opportunities are waiting for you.","Wishing you peace, friendship, and good fortune."],_,v=!1,k=!1,P=0,F=!1,V=0,S=!0,b=!1,N=(Y,...O)=>it(Y,...O),K=(Y,O,ht,gt,rt,Ct,wt,Gt)=>Ui(Y,O,ht,gt,rt,Ct,wt,Gt),w=(Y,O,ht,gt,rt,Ct,wt,Gt="#87263a")=>fn(Y,O,ht,gt,rt,Ct,[wt],Gt,"#fff2cb"),C=Y=>_?.sites?.[Y],q=()=>oe()?.liveRoom;window.twSite=C,n.onclick=st,window.taiwanBag=Y=>{if(!_)return;let O=add(Y,"details");add(O,"summary","Taiwan Collection \xB7 "+_.bag.length+" / 12");for(let[ht,gt]of g.entries()){if(!_.bag.includes(ht)){add(O,"p","\u25C7 "+gt);continue}let rt=_.gear[Ke()]===ht;$t(O,(rt?"Remove \u2022 ":"Equip \u2022 ")+gt,async()=>{await Ce("twWear","",{item:rt?-1:ht})&&(qt.backpack(),content.querySelector("details").open=!0,$e(0))}).className="chip"}};async function kt(Y,O,ht=0){if(!C(Y)||F)return;let gt=oe(),[rt,,Ct,wt]=C(Y);if(!gt)return qt.toast("Open your personal link to play.");if(O==null){if(Y==="pearl")return Lt(rt,["Classic Pearl Milk Tea","Brown Sugar Bubble Tea","Taro Bubble Tea"],Gt=>kt(Y,Gt));if(Y==="wish"){openPanel(),add(content,"h2","Pingxi \u2022 Make a wish");let Gt=add(content,"select");d.forEach((I,D)=>Gt.add(new Option(I,D)));let G=add(content,"textarea");G.maxLength=120,G.placeholder="Write your wish\u2026  \u5BEB\u4E0B\u4F60\u7684\u9858\u671B",G.rows=3,Gt.onchange=()=>{G.value=d[Gt.selectedIndex]&&Gt.selectedIndex?d[Gt.selectedIndex]:""},add(content,"p","Anyone, including visitors, can read your wish for 24 hours. Choose a colour to publish. \u9078\u8272\u5373\u516C\u958B 24 \u5C0F\u6642\uFF0C\u8ACB\u52FF\u586B\u5BEB\u79C1\u4EBA\u8CC7\u6599\u3002"),["Vermilion","Golden","Jade","Rose"].forEach((I,D)=>$t(content,I,()=>{if(!G.value.trim()){G.focus();return}dialog.close(),kt(Y,D,G.value.trim())}).className="chip");return}}F=!0;try{if(gt.liveRoom&&(!confirm("Leave your current activity?")||!await Ce("leave",gt.liveRoom))||(Y==="lion"&&S&&E(),!await Ce("play",Y,{item:O||0,message:ht,publish:Y==="wish"})))return;b=!1,pn(),_n=gt,Si=!0,ce=68/Math.max(26,Qe*21),ls(1),Un()}finally{F=!1}}window.twSync=Y=>{if(_=Y.tw,!_){t.textContent="LITTLE TAIWAN \u{1F1F9}\u{1F1FC} \xB7 Connecting\u2026",i.visible=!1;for(let ht of Object.values(a))ht.row.hidden=!0;return}v||(v=!0,Te(),t.textContent="\u{1F1F9}\u{1F1FC} ENTER LITTLE TAIWAN");let O=_.news;O&&O.at!==P&&Y.now-O.at<5e3&&(P=O.at,qt.toast(O.id==="temple"?x[O.pick]:"Alishan \u2022 "+g[O.pick]+" \xB7 Backpack"))};let xt=[],_t=[],Mt=[],Et=[],Yt=[],re=[],le=[],be,xe,Ee,tt,on,pe=add(he,"div","\u4E03\u91CC\u9999","twSingerName");pe.hidden=!0;let ye,Wt,z=0,yt=Y=>Math.max(0,Math.min(1,Y)),pt=add(jt,"div","","twDawn");pt.hidden=!0,pt.innerHTML="<i></i><b></b><em></em><small>\u963F \u91CC \u5C71\u3000 \u2022\u3000 FIRST LIGHT</small>";let Ht=$t(jt,"TAIWAN \u2022 EXPLORE",st);Ht.className="jpTitle twExplore",Ht.hidden=!0,setInterval(()=>{if(dialog.open)for(let Y of content.querySelectorAll(".skyLine"))+Y.dataset.until<=Ve()&&Y.remove()},1e3),window.twTick=Y=>{let O=Ve(),ht=q(),gt=C(ht),rt=!!_&&ge.right>51&&ge.left<171&&ge.bottom<-42,[Ct,wt]=di(60,5,106.5);t.hidden=Ct<0||Ct>100||wt<0||wt>100||68/ce>155,t.hidden||(t.style.left=Ct+"%",t.style.top=wt+"%"),Ht.hidden=!rt||Ie<59||Xe>-41||!!gt,pt.hidden=!(rt&&ht==="ali"&&qe.ali.room&&O-qe.ali.room.start>34700),pe.hidden=!rt;for(let ct of e)ct.hidden=!0;if(!_)return;if(i.visible=rt,!rt&&!gt){for(let ct of Object.values(a))ct.row.hidden=!0;return}k||Ne(),rt&&Ot(O),Je||(V+=Y),ye(V);let Gt=qe.ali.room,G=Gt?(O-Gt.start)/48e3:O%48e3/48e3;xt.forEach((ct,lt)=>bt(ct,be,G+(1.5-lt)*6.61/be.getLength()));let I=yt((G-.74)*4);pt.hidden||pt.style.setProperty("--rise",I.toFixed(2)),Ee.position.y=4+I*7,tt.opacity=.44+I*.56,tt.color.setHex(I>.4?16766585:15041883),re.forEach((ct,lt)=>{ct.position.set(118+lt*1.45+Math.sin(V+lt),3+(V*1.2+lt*5.1)%13,107+lt%3),ct.rotation.z=.13*Math.sin(lt+V)});let D=qe.lion.room,j=D?(O-D.start)/18e3:0;function et(ct){let lt=j*ke-ct*.124;return[103+13*Math.sin(lt),132+4*Math.cos(lt)]}Yt.forEach((ct,lt)=>{let[Xt,De]=et(lt);ct.visible=lt<(D?.seats.length===1?3:14),ct.position.set(Xt,5+Math.sin(V*6-lt*.65),De),ct.rotation.y=1.54-j*ke+lt*.124}),ht==="lion"&&at(V),le.forEach((ct,lt)=>{if(ct.visible=j>.81,ct.visible){let Xt=(j-.81)*38;ct.position.set(103+Math.cos(lt*2)*Xt+(lt%3-1)*9,9+Math.sin(lt*2)*Xt,131+lt%3),ct.rotation.z=lt*2}}),Mt.forEach((ct,lt)=>{ct.visible=!1}),Et.forEach(ct=>ct.visible=!1),on.position.y=.3;for(let[ct,lt]of Object.entries(a)){let{row:Xt,name:De,go:_e,tools:Se,exit:sn,x:Zn,z:si}=lt,En=qe[ct],Gi=En.room,Ai=Gi?.seats.find(ft=>ft.uid===Ke()),A=!!Ai;for(let ft of Gi?.seats||[]){let ut=$o(ft.uid),ot=ut?.sharedSeat?.ride.g;if(!ot||ut.liveRoom!==ct)continue;let M=ft.slot,H=(O-ft.at)/1e3;if(ot.position.set(Zn+(M-(En.cap-1)/2)*2.45,.42,si),ct==="ali"){let X=xt[M>>1];ot.position.copy(X.localToWorld(Kt(M%2?1.12:-1.42,1.4,0)))}if(ct==="scoot"){let X=Mt[M];X.visible=!0,bt(X,xe,H/62+M*.009,(M%3-1)*.67),X.children[0].material=Mn[[o,u,l,c,h,m][ft.item]],X.scale.setScalar(ft.item===2?1.55:1),ot.position.copy(X.position),ot.position.y+=X.scale.x*1.19,ot.rotation.y=X.rotation.y}if(ct==="lion"){let[X,Q]=et(M*1.45);ot.position.set(X,.48,Q)}if(ct==="wish"){let X=Et[M];X.visible=!0,X.children[0].material=Mn[y[ft.item]],X.position.set(ot.position.x+Math.sin(H),3.6+H*1.32,si-H*.43)}if(ct==="sky101"){let X=ft.glide?yt((O-ft.glide)/9200):0,Q=28*yt(H/3)*(1-X);on.position.y=Math.max(on.position.y,Q),ot.position.set(Zn+(M-2.5)*1.47-36*X+Math.sin(X*ke)*7,.63+Q,98+5*X)}}let[R,U]=di(Zn,0,si+2),L=jt.clientWidth<760||jt.clientHeight<425;if(Xt.hidden=!A&&(!rt||R<0||R>100||U<0||U>100||68/ce>(L?52:128)),Xt.hidden)continue;Xt.classList.toggle("jpActive",A),_e.hidden=A,Se.hidden=sn.hidden=!A,Xt.style.left=A?"50%":"clamp(80px,"+R+"%,calc(100% - 80px))",Xt.style.top=A?"auto":"clamp(8px,"+U+"%,calc(100% - 82px))",!A&&L&&ct==="ali"&&(Xt.style.top="clamp(10px,"+U+"%,calc(100% - 132px))"),Xt.style.bottom=A?L?"60px":"14px":"auto";let T=En.players.length+"/"+En.cap;if(A){let ft=(O-Ai.at)/1e3;ct==="sky101"?(Se.hidden=ft<3||!!Ai.glide,T=Ai.glide?"Gliding":ft<3?"Ascending":"Observation deck"):ct==="wish"?T="Wish released \u2022 24h":ct==="ali"?T=G>.74?"Sunrise":G>.48?"Tea terraces":"Forest line":ct==="lion"?T=Gi.seats.length===1?"Lion dance":"Dragon dance":ct==="scoot"?T="Island tour \xB7 "+Math.max(0,Math.ceil((Ai.until-O)/1e3))+"s":T="Enjoy!"}let Z=En.title+" \xB7 "+T;De.textContent!==Z&&(De.textContent=Z)}},window.twPose=Y=>{let O=qt.uid(Y),ht=C(Y.liveRoom)?Y.liveRoom:"",gt=qe[ht]?.room?.seats.find(j=>j.uid===O),rt=Ve(),Ct=_?.effects[O],wt=Ct?.end>rt&&!Y.play&&!Y.seat?Ct.id:"",Gt=_?.gear[O],G=gt?(rt-gt.at)/1e3:V;Y.twGear!==Gt&&(Y.twObj?.removeFromParent(),Y.twGear=Gt,Y.twObj=null,Gt!=null&&(Y.twObj=Pt(Y.root,0,0,0),fe(Y.twObj,Gt))),Y.twObj?.pet&&(Y.twObj.pet.position.y=.85+.19*Math.sin(V*4));let I=ht+wt+(wt?Ct.item:"")+(gt?.glide?"glide":"");if(I!==Y.twKey&&(Y.twKey==="tofu0"&&!Y.play&&(Y.arms[0].rotation.x=0),Y.twKey==="cutlet0"&&!Y.play&&(Y.body.position.y=0),Y.twHide&&!Y.jpSuit&&(Y.body.visible=!0),Y.twHide=!1,Y.twKey=I,Y.tw?.removeFromParent(),Y.tw=null,I)){let j=Y.tw=Pt(Y.root,0,0,0),et=(...lt)=>K(j,...lt),ct=(...lt)=>N(j,...lt);if(wt==="pearl"){Y.twHide=!0,Y.body.visible=!1;let lt=[4531768,13333807,11239638][Ct.item];et(0,1.46,0,1.46,1.45,1.33,lt);for(let Xt of[-1,1])et(Xt*.54,.25,.2,.47,.28,.48,lt),et(Xt*1.37,1.44,0,.32,.45,.32,lt),et(Xt*.45,1.77,1.26,.19,.26,.12,f),et(Xt*.45,1.77,1.35,.12,.18,.08,c),et(Xt*.81,1.37,1.09,.21,.12,.12,u);if(et(0,1.27,1.32,.32,.12,.1,l),Ct.item||(ct(0,2.89,0,1.74,.23,1.91,f),ct(.27,3.24,0,.22,.98,.22,l).rotation.z=.32),Ct.item===1){et(0,2.56,0,1.2,.44,1.09,m);for(let Xt=-1;Xt<=1;Xt++)et(Xt*.66,2.47,1,.19,.54,.21,m)}if(Ct.item===2)for(let Xt of[-1,1])et(Xt*.72,2.97,0,.41,.81,.39,lt).rotation.z=-Xt*.32}if(wt==="tofu"||wt==="pearl"){j.bits=[];for(let lt=0;lt<8;lt++)j.bits.push(et(0,0,0,.18,.18,.18,wt==="tofu"?10075752:[m,h,14522362][Ct.item]))}if(wt==="cutlet"){j.plumes=[];for(let lt=0;lt<8;lt++)j.plumes.push(et(0,0,0,.1,.33,.12,f))}if(wt==="cutlet")for(let lt of[-1,1])for(let Xt=0;Xt<6;Xt++)et(lt*(1+Xt*.33),1.85+Xt*.26,-.26,.36,1,.24,f).rotation.z=-lt*.66;if(ht==="pearl"&&(ct(.55,1.89,.91,1,.99,.83,[m,h,10516151][gt.item]),ct(.52,2.6,.83,.12,.59,.14,f)),ht==="tofu"&&ct(.24,1.87,.95,1.1,.91,.95,h),ht==="cutlet"&&(et(.79,1.91,1.12,1.71,2.24,.58,h).rotation.z=.5),ht==="temple")for(let lt of[-1,1])et(lt*.48,.4,1.26,.32,.18,.69,l).rotation.z=lt*.87;if(ht==="scoot"){if(fe(j,6),gt.item===5)for(let lt of[-1,1])et(lt*.73,3.66,0,.39,.38,.33,m);if(gt.item===4)for(let lt=-1;lt<2;lt++)ct(lt*.47,3.8,0,.25,.64,.27,h);gt.item===3&&ct(0,2.92,.91,1.99,.34,.34,o)}if(gt?.glide)for(let lt=-3;lt<=3;lt++)et(lt*.88,6.1-.14*lt*lt,0,.81,.87,1.83,y[(lt+3)%4]),Math.abs(lt)===3&&(ct(lt*.55,3.52,0,.06,3.66,.08,f).rotation.z=-lt*.19)}let D=Y.tw;if(D){if(wt==="tofu"&&(Y.arms[0].rotation.x=-.5+.25*Math.sin(G*6)),wt==="pearl"&&(D.position.y=Math.abs(Math.sin(G*(Ct.item===0?6:3)))*.68,D.rotation.z=Math.sin(G*5)*(Ct.item===2?.37:.1)),D.bits&&D.bits.forEach((j,et)=>{let ct=G+et*ke/8;if(j.position.set(1.87*Math.sin(ct),wt==="tofu"?(G*2+et)%4:.55+Math.sin(ct*3)*.31,1.85*Math.cos(ct)),wt==="pearl"&&Ct.item===1){let lt=(G+et*.25)%2;j.position.z=-lt*1.7,j.position.y=.24,j.position.x=Math.sin(et)*.78}j.scale.setScalar(wt==="tofu"?.22+.14*Math.sin(ct):.17)}),wt==="cutlet"){D.plumes.forEach((et,ct)=>{et.position.set((ct%2?1:-1)*(1.1+(ct+G)%2),2-(ct*.65+G*1.7)%3,.6),et.rotation.z=ct+G});let j=1.89+Math.sin(G*3);D.position.y=j,Y.body.position.y=j,D.rotation.z=.16*Math.sin(G*8)}ht==="temple"&&(D.position.y=Math.abs(Math.sin(G*4))*1.31,D.rotation.x=G*4,Y.body.rotation.x=.39*Math.abs(Math.sin(G*3))),["cutlet","pearl","tofu"].includes(ht)&&(D.position.y=.43*Math.sin(G*7),Y.arms[0].rotation.x=-1.32,ht==="tofu"&&(Y.body.rotation.z=.24*Math.sin(G*13))),ht==="lion"&&(Y.arms[0].rotation.x=Y.arms[1].rotation.x=-2.46),ht==="scoot"&&(Y.arms[0].rotation.x=Y.arms[1].rotation.x=-1.3,Y.body.rotation.y=D.rotation.y=Mt[gt.slot].rotation.y+Math.PI/2)}}}{let _t=function(A,R,U,L,T,Z,ft){let ut=kt(A,R,U,L,ae,ft);return ut.scale.set(T,Z,T),ut},Mt=function(A,R,U,L,T,Z,ft){let ut=kt(A,R,U,L,Te,ft);return ut.scale.set(T,Z,T),ut},Et=function(A,R,U,L,T,Z,ft=!1){let ut=kt(A,R,U,L,xt,Z);return ut.scale.setScalar(T),ft&&(ut.rotation.x=o/2),ut},Yt=function(A,R,U=1){let L=[];for(let T of[-1,1])for(let Z=0;Z<U;Z++){let ft=r(A,T*.46,.62,-.23);ft.rotation.z=T*(.58-Z*.56),L.push(ft);for(let ut=0;ut<3;ut++)s(ft,T*(.58-ut*.1),.28-ut*.21,0,1.24-ut*.26,.23,.17,ut===0?h:R,.08)}return L},re=function(A,R){a(A,0,.48,0,.32,.61,.32,g),a(A,0,1,0,.94,.48,.94,R);for(let U=0;U<6;U++)a(A,.64*c(U*1.047),1.31,.64*f(U*1.047),.14,.08,.14,g)},le=function(A,R,U=2){s(A,0,.62,0,1.13,1.02,.94,R,.21);for(let L=0;L<U;L++){let T=(L-(U-1)/2)*.62/(U-1);s(A,T,.65,.48,.135,.22,.08,x),s(A,T,.707,.53,.056,.065,.03,g)}s(A,0,.42,.49,.18,.06,.045,m)},be=function(A,R){let U=k[R],L=[-1,1];if(le(A,U,R===6?3:2),[0,1,2,3,5,9,12].includes(R)&&(A.flap=Yt(A,R===2?p:U)),R<=2||R===12){s(A,0,.4,.61,.7,.32,.51,g,.1);for(let T=0;T<4;T++)Mt(A,0,1.21-T*.2,-T*.33,.2,.32,R===2?v[T]:h)}if([0,1,2,4,5,8,9,13,14].includes(R))for(let T of L)_t(A,T*.35,R===13?1.53:1.19,0,.21,R===13?1.16:.61,R<3?h:U).rotation.z=-T*.24;if(R===4&&_t(A,0,1.42,.26,.15,.85,h),(R===8||R===14)&&(Mt(A,.66,.42,-.33,.27,.72,U).rotation.z=-.7),[3,9,12].includes(R)&&Mt(A,0,.47,.58,.2,.17,h),R===10&&(_t(A,0,1.52,0,.66,1.22,x),s(A,0,1.1,0,1.54,.11,1.45,y)),R===11&&re(r(A,0,.17,0),_),R===15&&(Et(A,0,.6,0,.94,h),Mt(A,0,1.4,0,.2,.48,g)),R===7||R===6)for(let T=-1;T<=1;T++)a(A,T*.36,.1,0,.21,.27,.34,U);if(R===9)for(let T of L)Et(A,T*.31,.67,.54,.24,h);for(let T of L)s(A,T*.33,.08,.19,.24,.21,.32,R===13?u:h)},xe=function(A,R){be(A,R%3);let U=[_,p,u,h,m,16755762][R];s(A,0,.17,-1.25,1.32,1.08,2.14,U,.29);for(let T=0;T<7;T++)Mt(A,0,.1+T*.09,-2-T*.36,.52-T*.06,.65-T*.06,R===2?v[T]:U);let L=r(A,0,.1,-1.4);L.scale.set(2.35,2.3,2),A.flap=Yt(L,U,R===3?2:1),A.flap.forEach((T,Z)=>T.userData.side=Z<A.flap.length/2?-1:1);for(let T=0;T<5;T++)s(A,0,.34,-.34-T*.36,1.24,.91,.68,U,.19);for(let T of[-1,1])_t(A,T*.49,1.4,0,.17,.72+R*.1,R===4?u:h);for(let T=0;T<5;T++)Mt(A,c(T)*.22,.35,.97+T*.29,.2,.27,R===2?v[T]:U)},Ee=function(A,R,U,L){let T=[];for(let ut=0;ut<R;ut++)T.push((Math.random()-.5)*U,Math.random()*L,(Math.random()-.5)*U);let Z=new ln;Z.setAttribute("position",new Re(T,3));let ft=new Io(Z,new Vr({color:16768918,size:.19,transparent:!0,opacity:.85}));return A.add(ft),ft},tt=function(A,R,U,L,T){s(A,R,L/2,U,4.1,L,4.1,T,.32);for(let Z=3;Z<L;Z+=3)for(let ft of[-1,1])s(A,R+ft*.78,Z,U+2.08,.56,1.5,.13,Z%2?h:p,.06);s(A,R,L,U,4.65,.61,4.65,h),_t(A,R,L+3.3,U,3.7,7.1,m),_t(A,R,L+5,U,2.25,4.97,y),Mt(A,R,L+7.8,U,.49,1.37,h)},on=function(){let A=document.createElement("canvas");A.width=2048,A.height=1024;let R=A.getContext("2d");R.scale(2048/272,1024/66),R.translate(340,-79);let U=(ot,M,H,X)=>{let Q=R.createRadialGradient(ot,M,0,ot,M,H);Q.addColorStop(0,X),Q.addColorStop(1,"transparent"),R.fillStyle=Q,R.fillRect(ot-H,M-H,H*2,H*2)},L=319,T=()=>(L=L*16807%2147483647)/2147483647;R.fillStyle="#171537",R.fillRect(-340,79,272,66);for(let ot=0;ot<83;ot++)U(-340+T()*272,79+T()*66,6+T()*27,["#64388f88","#219ba666","#385fc590"][ot%3]);for(let ot=0;ot<2100;ot++){R.fillStyle=ot%5?"#d8cdff88":"#ffed98";let M=-340+T()*272,H=79+T()*66;R.fillRect(M,H,.18,.18),ot%17===0&&(R.fillRect(M-.35,H,.9,.12),R.fillRect(M,H-.35,.12,.9))}function Z(ot,M,H,X){R.save(),R.beginPath(),R.rect(ot,M,H,X),R.clip(),R.fillStyle="#282052",R.fillRect(ot,M,H,X);for(let Q=0;Q<X;Q+=1.25)for(let B=-(Q%2.5);B<H;B+=2.5)R.fillStyle=["#4c4476","#514577","#463e6a","#554978"][Math.floor(T()*4)],R.fillRect(ot+B,M+Q,2.42,1.17);R.strokeStyle="#c59962",R.lineWidth=.38,R.strokeRect(ot,M,H,X),R.restore()}for(let ot of[-306,-269,-232,-194,-156,-117,-78])Z(ot-2,79,4,66);for(let ot of[117,143])Z(-340,ot-3,272,6);for(let[ot,[,,M,H]]of Object.values(n).entries()){U(M,H-7,18,["#935eff","#db478d","#327bd6","#08a593"][ot%4]),R.strokeStyle="#edcd7c",R.lineWidth=.13;for(let X of[11,12,12.5])R.beginPath(),R.arc(M,H-7,X,0,l),R.stroke();for(let X=0;X<24;X++)R.save(),R.translate(M,H-7),R.rotate(X*l/24),R.fillStyle="#fddf91",R.font=".9px serif",R.fillText(X%3?"\u2727":"\u25C6",-.36,12),R.restore()}let ft=new Hr(A);ft.colorSpace=Rn;let ut=new Be(new Es(272,66),new On({map:ft}));ut.rotation.x=-o/2,ut.position.set(-204,.12,112),i.add(ut)},pe=function(){on();let A=r(i,0,0,0);for(let T=0;T<62;T++){let Z=-336+T*41%261,ft=[84,113,142][T%3];for(let ut=0;ut<3;ut++)Mt(A,Z+ut*.67,.75,ft+.27*ut,.34,1.22-ut*.23,ut%2?p:y).rotation.z=.41-ut*.38}for(let T of[-274,-251,-233,-213,-194,-172,-155,-132,-111,-86,-72])for(let Z of[114,143])s(A,T,1.42,Z,.24,2.8,.24,m),s(A,T,.3,Z,.87,.5,.87,h),s(A,T,3,Z,.77,1.06,.77,h),_t(A,T,3.91,Z,.78,.89,y);for(let[T,[,,Z,ft]]of Object.entries(n)){let ut=r(A,Z,0,ft-7);if(K(T)){for(let ot of[-1,1])for(let M=0;M<3;M++)s(ut,ot*(2+M*1.56),3.2,4.77,.21,4,.22,h),Mt(ut,ot*(2.78+M*1.49),3.5,4.91,.46,.82,v[(+T[1]+M)%7]);for(let ot=0;ot<3;ot++)s(ut,0,.71-ot*.22,5.3+ot*.76,8+ot,.4,.8,ot===1?h:y)}if(T==="we"){for(let ot of[-1,1])tt(ut,ot*8,-3,5,4281246),dn(ut,Kt(ot*8,7,-3),Kt(0,12,-3),.31,h);Et(ut,0,7,-3,6.7,p),Mt(ut,0,12,-3,1,2,u)}if(T==="wp"){a(ut,0,7,-.45,8,8,.35,1051688);for(let ot=0;ot<16;ot++){let M=8.92;Mt(ut,c(ot*o/8)*M,7+f(ot*o/8)*M,0,.62,.94,ot%2?p:h)}}}oo(A);let R=r(i,-165,21,106);be(R,10),fe(R,3),R.scale.setScalar(3);let U=Ee(r(i,-147,10,100),150,36,21),L=Et(i,-147,1,98,16,h,!0);V.push((T,Z)=>{R.visible=U.visible=L.visible=Z,Z&&(R.position.x=-167+c(T*.36)*74,R.position.y=22+c(T)*4,U.rotation.y=T,L.scale.setScalar(10+6*c(T*2)))})},ye=function(A,R,U,L){let T=r(A,R,U,L);for(let Z=0;Z<17;Z++){let ft=Z*l/17;Mt(T,c(ft)*4,f(ft)*4,.2*c(3*ft),.19,.47,v[Z%7]).rotation.z=-ft}return T},Qt=function(){let A=s(i,-204,.154,112,271,.02,65,x,0);A.material=new On({transparent:!0,opacity:0,color:590617,depthWrite:!1});let R=r(i,-146,16,99);for(let Z=0;Z<4;Z++)dn(R,Kt(Z%2,8-Z*3,0),Kt((Z+1)%2,5-Z*3,0),.4,p);let U=[-210,-154,-96].map((Z,ft)=>ye(i,Z,14+ft*3,118)),L=r(i,-165,0,103);fe(L,1);let T=r(i,-63,1,118.5);for(let Z=0;Z<8;Z++){let ft=a(T,c(Z)*6,2,f(Z)*2,1.75,.52,1.16,p);ft.material=Mn.fogW??=new On({color:10786559,transparent:!0,opacity:.18,depthWrite:!1})}V.push((Z,ft)=>{L.position.set(-160+c(Z*.28)*28,8+c(Z),110),T.position.y=.3*c(Z),A.material.opacity=ft?.34:0,R.visible=ft&&!Je&&c(Z*1.7)>.92,U.forEach((ut,ot)=>{ut.visible=ft,ut.scale.setScalar(.24+(Z+ot*.6)%2),ut.rotation.z=Z*.42})});for(let[Z,ft]of Object.entries(b)){if(K(Z)){let ut=+Z[1];if(fn(ft,0,5.88,6.6,14.8,1.68,[["SKY MOTORS","MOON ATELIER","STAR WANDS","FAMILIARS"][ut]],"#251538","#ffdf92"),ut===1)for(let ot of[-1,1])tt(ft,ot*7,-2,5,m);if(ut===2)for(let ot=0;ot<7;ot++){let M=r(ft,0,6,-1);M.rotation.z=(ot-3)*.31,s(M,0,4,0,.33,8,.33,h),Mt(M,0,8.2,0,.62,1.5,v[ot])}if(ut===3)for(let ot of[-1,1])_t(ft,6*ot,8,0,2,4,u)}if(Z==="wk"){let ut=s(ft,3,7,-.7,1,1,6,y);V.push(ot=>ut.rotation.y=.45*c(ot*3))}if(Z==="wb")for(let ut=0;ut<8;ut++){let ot=c(ut*o/4)*10,M=f(ut*o/4)*10;s(ft,ot,1.35,M,.56,3,.56,m),Mt(ft,ot,3.7,M,.68,1.21,ut%2?u:p)}}},z=function(A,R){if(A==="wt"){let U=r(R,0,8,0);for(let L=0;L<24;L++){let T=r(U,0,0,0);T.rotation.z=l*L/24,s(T,0,4,.2,1,7.7,.55,v[L%6]),Mt(T,0,7.52,.61,.4,.68,g)}Et(R,0,8,0,8.33,h),a(R,0,8,1,2,2,.61,m),Mt(R,0,8,1.67,1,1.65,h),_t(R,0,16,1,1,2.7,_).rotation.z=o;for(let L of[-1,1])s(R,L*5,3,0,.97,8,1,h).rotation.z=-L*.45;V.push(L=>{let T=W.spin,Z=T?N((Ve()-T.at)/3e3):0;U.rotation.z=T?(l*6-l*T.i/24)*(1-(1-Z)**3):L*.27})}if(A==="wg"||A==="wcl"){let U=A==="wcl";for(let L=-1;L<=1;L++){let T=r(R,L*6,0,0),Z=U?p:v[2*L+3];for(let ft of[1,10])s(T,0,ft,0,5.45,1.5,5.45,m),Et(T,0,ft+.34,0,2.98,h,!0);for(let ft of[-1,1])s(T,2.5*ft,5.4,0,.39,9,.46,Z);if(s(T,0,5.42,-1.5,4.89,8,1,2629703),U){let ft=r(T,0,3,0);be(ft,5),ft.scale.setScalar(2.54),V.push(ut=>{ft.position.y=3.9+c(ut*2+L),ft.rotation.y=ut})}else{let ft=r(T,0,2,0);for(let ut=0;ut<10;ut++){let ot=r(ft,0,ut*.76,0);ot.rotation.y=ut*.54,s(ot,0,0,0,2.84,.14,.12,g);for(let M of[-1,1])a(ot,M*1.42,0,0,.34,.34,.34,M<0?u:d)}V.push(ut=>ft.rotation.y=ut*1.7+L)}}fn(R,0,11.9,2.5,18,2.16,[U?"MINI \u2022 ME":"GENE LAB"],"#351a48","#ffd572")}if(A==="ww"||A==="wmc"){for(let L of[-1,1])s(R,L*7,3,0,.7,6,.7,ie),Mt(R,L*7,6.8,0,.84,1.6,p);for(let L=0;L<8;L++)s(R,0,.37+L*.1,6-L,15,.4,.94,L%2?10056281:ie);fn(R,0,5.8,0,14,2,[A==="ww"?"STAR WHALE":"SKY EXPRESS"],"#202445","#ffe7a0");let U=Ne[A]=r(Me,0,0,0);if(A==="ww"){a(U,0,0,0,14,5.85,7,5656760),a(U,-1,-1.86,1,12.6,4.58,6.45,9561589),a(U,-4,.78,0,10,5.13,7.12,5260477);for(let T of[-1,1])a(U,-9,.17,5.86*T,1.04,1.17,.61,vt),a(U,-9.32,.58,6.32*T,.36,.4,.22,g),a(U,-1,-2,6.74*T,4.7,1.16,2.2,8484078).rotation.z=-.46;let L=U.tail=r(U,10,0,0);a(L,4,1,0,6.1,2.8,3.1,4802986);for(let T of[-1,1])a(L,10,2.89,3*T,3,.98,4.95,7433181).rotation.y=-T*.53;for(let T=0;T<26;T++)Mt(U,-9+T*.71,1.5+c(T*.64),5.91-T*.015,.12,.34,T%3?p:h);a(U,0,5.33,0,8,.89,4.6,d);for(let T of[-1,1])s(U,T*6,7,-2,.4,2.7,.4,ie),a(U,T*6,8.47,-2,1.88,1.76,1.72,u);for(let T=0;T<5;T++)Et(U,-9,6.1,0,2.85-T*.31,v[T]);U.spray=Ee(r(U,-9,5,0),42,5,6)}else{s(U,0,0,0,13,.29,9,11347270);for(let L=0;L<3;L++)s(U,0,.18+L*.06,0,12-L,.11,8-L,[h,m,9778774][L]);for(let L of[-1,1])for(let T=-4;T<=4;T++)s(U,L*6.75,.16,T,.97,.25,.27,h);for(let L=-2;L<=2;L++)s(U,L*2,.37,0,1.34,.11,1.34,h).rotation.y=o/4;Ee(U,52,13,2)}}},E=function(A,R){let U=Ne[A];if(!U)return;let L=qe[A].room,T=A==="ww",Z=(L?Math.max(0,R-L.start)/1e3/n[A][4]:R/58e3)%1;if(U.visible=!!L||i.visible,!!U.visible)if(T)U.position.set(-210+88*c(l*Z),10+6*c(o*Z)+1.5*f(l*Z*4),98+19*c(l*Z*2)),U.tail.rotation.z=.21*c(4*l*Z),U.spray.rotation.y=l*Z*7;else{let ft=L?Wt.getPointAt(Z):Kt(-213,0,130);U.position.set(ft.x,L?12+5*c(o*Z)+1.3*c(l*Z*5):3+.43*c(q),ft.z),U.rotation.z=L?.13*c(l*Z*8):0}},at=function(A,R,U,L,T){let Z=Ne[R];if(!Z)return;let ft=U.slot,ut=R==="ww",ot=Kt((ft%4-1.5)*2.45,ut?6.2:.49,(Math.floor(ft/4)-1)*2);L.copy(Z.localToWorld(ot)),A.body.rotation.z=Z.rotation.z;for(let M of A.legs)M.rotation.x=-1.25},yt=function(){let A=r(i,-174,0,115);for(let R=-2;R<=2;R++)s(A,R*2,.36,0,1.94,.65,3.5,ie);s(A,0,1.8,0,4,3,3.5,12546896),_t(A,0,4.2,0,3.87,3.64,y),s(A,0,1.46,1.8,1.68,2.57,.13,m),Mt(A,0,3,1.95,.4,.62,h),fn(A,0,4,2.4,5,1.1,["PET HOUSE"],"#211531","#ffecd5")},pt=function(A,R){let U=(...X)=>s(A,...X),L=(...X)=>a(A,...X),Z=[7964578,11228971,15440199,2696249,u,4274508,g,10051901,16759621,d,g,12747871,p,13529907,h,_,9071562,13600839,m,u,g,h,4470860,g,m,p,g,y][R],ft=A.feet=[],ut=A.tails=[],ot=[-1,1];function M(X,Q,B,mt){for(let Rt of ot)s(A,X+Rt*mt,Q,B,.18,.24,.11,x,.04),s(A,X+Rt*mt+.03,Q+.06,B+.06,.065,.065,.025,g)}function H(X,Q,B,mt=2){for(let Rt of ot)for(let Tt=0;Tt<mt;Tt++){let At=r(A,X*Rt,B,(Tt*2-mt+1)*Q);ft.push(At),s(At,0,-B*.43,0,.32,B,.37,R===14?u:Z),s(At,0,-B+.14,.1,.4,.27,.57,R===14?_:x)}}if(R<10||R>=20){let X=R===1,Q=R===8,B=R===27,mt=X?2.15:1.13;if(L(0,1.29,0,1.14,.91,mt,Z),H(.64,mt*.6,.85),Q){U(0,2.8,.2,.72,3.6,.85,Z);for(let Tt=0;Tt<4;Tt++)U(.17*c(Tt*3),1.55+Tt*.72,.64,.37,.39,.04,ie)}let Rt=Q?4.72:R===6?3.2:2.12;R===6&&U(0,2.17,.53,.62,2,.67,g);for(let Tt of R===22?[-1,0,1]:[0]){let At=Tt*1.27,Bt=mt*.83,Vt=Rt-.33*Math.abs(Tt);U(At,Vt,Bt,1.56,1.35,1.34,Z,.32),M(At,Vt+.09,Bt+.67,.37),U(At,Vt-.26,Bt+.84,R===9?1.21:.86,.46,.55,[6,21,26].includes(R)?h:[3,22].includes(R)?7889015:g,.15),[6,21,26].includes(R)||U(At,Vt-.1,Bt+1.12,.31,.19,.13,x);for(let It of ot)[1,7].includes(R)?L(At+.76*It,Vt-.16,Bt,.3,.69,.32,ie):R===4?(L(At+.4*It,Vt+1.34,Bt,.27,1.13,.24,u).rotation.z=-It*.2,L(At+.4*It,Vt+1.34,Bt+.19,.15,.82,.1,g).rotation.z=-It*.2):[6,21,26].includes(R)||(_t(A,At+It*.51,Vt+.76,Bt,.34,.86,R===8?ie:Z).rotation.z=-It*.28),R===3&&(U(At+It*.4,Vt+.13,Bt+.78,.72,.49,.16,vt),U(At+It*.4,Vt+.27,Bt+.88,.36,.05,.04,p)),R===5&&(U(It*.77,1.27,1,.39,1.5,.46,x),U(It*.42,1.34,1.03,.28,.83,.18,g).rotation.z=-It*.35)}if(R===5&&U(0,1.38,1.2,.27,.69,.1,_),R===2&&L(0,.99,1.02,.67,.6,.4,g),R===23&&_t(A,0,3.33,1.19,.23,1.36,h),R===26&&Et(A,0,3.33,1,.88,h,!0),[21,24,25,26,27].includes(R)){let Tt=r(A,0,.42,0);Tt.scale.setScalar(1.91),A.flap=Yt(Tt,R===21?_:R===26?h:Z,R===26?3:1)}if(R===25||R===9)for(let Tt=0;Tt<6;Tt++)Mt(A,0,2-Tt*.14,-Tt*.43,.3,.62-Tt*.045,R===25?g:d);if(B&&Et(A,0,1.86,0,2.45,p,!0),[0,1,2,3,4,20,21,24].includes(R))for(let Tt=0;Tt<(R===20?9:1);Tt++){let At=r(A,0,1,-mt*.73);ut.push(At),At.rotation.z=R===20?(Tt-4)*.38:.43;let Bt=R===20?2.77:1.36;a(At,0,Bt*.5,0,.33,Bt*.57,.44,R===20?u:Z),Mt(At,0,Bt,0,.33,.57,g)}R===7&&L(0,2.98,1,.34,.3,.31,16748544);return}if(H(.65,0,.81,1),R===10&&(U(0,2,-.61,2,2.7,.64,g),L(0,1.1,.43,1.14,.73,1.29,g),L(0,1.72,.57,.85,.14,.96,p),U(0,3.41,-.62,2.17,.15,.72,p),M(0,2.66,-.26,.43)),R===11){U(0,1.81,0,2,2.54,1.64,Z,.2),U(0,3.12,0,2.24,.25,1.92,g),U(.24,3.67,0,.28,1.34,.3,u).rotation.z=-.3;for(let X=0;X<9;X++)L((X%5-2)*.37,.91+Math.floor(X/5)*.37,.83,.17,.17,.17,x);M(0,2.33,.86,.46)}if(R===12&&(U(0,2.45,0,2.21,3.66,1.8,Z,.19),U(0,2.87,0,2.22,.12,1.86,x),U(.8,1.97,.92,.14,1.13,.17,g),M(0,3.62,.92,.42)),R===13||R===17){L(0,1.76,0,1.34,1.28,1,Z);for(let Q of ot)R===13&&(L(Q*1.2,1.17,.67,.51,.88,.61,ie),U(Q*1.3,1.96,.7,.31,.83,.31,g));M(0,2,1,.43);let X=r(A,0,.56,-.45);X.scale.setScalar(2),A.flap=Yt(X,g)}if(R===14){for(let X=-4;X<=4;X++)L(X*.39,1.3+.12*X*X,0,.55,.62,.55,Math.abs(X)===4?ie:h);M(0,1.42,.56,.42)}if(R===15){U(0,1.25,0,3,1.26,1.9,g,.32),U(0,2,0,3.56,.56,2.14,16742749,.22);for(let X=-2;X<=2;X++)U(.65*X,2.3,0,.18,.05,2,g).rotation.y=.36;M(0,1.29,.97,.52)}if(R===16&&(U(0,1,0,3.6,.53,2.24,ie),U(0,1.36,0,3.48,.48,2.17,g),U(.63,1.7,0,2.23,.4,2.29,y),L(-1,1.76,0,.6,.26,.9,u),M(.63,1.69,1.16,.45)),R===18){U(0,1.31,0,2.1,.5,1.8,p),U(0,2.37,-.7,2.1,2.42,.41,p);for(let X of ot)U(1.08*X,1.64,0,.28,.71,1.78,x);M(0,2.73,-.48,.38)}if(R===19){U(0,2,0,2.44,2.6,1.12,u,.27);for(let X of ot)U(.82*X,2,.57,.21,2.52,.12,h),U(.48*X,3.8,0,.13,1.4,.18,g);U(0,4.5,0,1.21,.23,.36,x),M(0,2.29,.62,.42)}},Ht=function(A,R,U){let L=R.body.clone();if(L.visible=!0,L.position.set(0,0,0),L.rotation.set(0,0,0),L.scale.setScalar(1.55),A.add(L),(U===0||U===5)&&(L.children.slice().forEach((T,Z)=>{Z<6?T.visible=U!==5:(T.scale.multiplyScalar(2.46),T.position.y=(T.position.y-1.55)*2.46+(U===5?1.32:2.62))}),U===5&&(L.visible=!1),U===5)){let T=r(A,0,0,0);le(T,g),T.scale.setScalar(3.4),s(T,0,1.17,0,1.22,.33,1,ie)}if(U===1){L.position.y=2;for(let T of[-1,1])s(A,T*.32,1.3,0,.43,2.6,.5,m)}if(U===2)for(let T of[2,3])L.children[T].scale.y=3.6,L.children[T].rotation.x=-.4;if(U===3&&(L.scale.z=.12,L.scale.x=3),U===4)for(let T of[-1,1])a(A,1.27*T,1.6,0,.81,.82,.68,_);if(U===6)for(let T=0;T<8;T++){let Z=r(A,0,1.2,0);Z.rotation.y=l*T/8,s(Z,1,0,0,2,.22,.24,y),s(Z,2,-.55,0,.24,1.55,.24,x).rotation.z=.34}if(U===7){L.position.y=2;for(let T=0;T<7;T++)Et(A,0,.26+T*.3,0,.79,v[T],!0)}},Dt=function(A,R){let U=Math.floor(R/2),L=[h,p,_,10353407,y,g,u,d,g,x,p,_,h,y,u,h,p,d,u,y,_,h,p,d][R];if(U===0||R===18){let T=r(A,0,.18,-.56);T.scale.setScalar(2.3),Yt(T,L,3)}if(U===1||U===8){Et(A,0,3.23,0,1.04,L,!0);for(let T of[-1,1])for(let Z=0;Z<4;Z++)Mt(A,T*(.39+Z*.24),3.6+(U===8?Z*.51:0),0,.22,.56+Z*.14,L).rotation.z=T*(U===8?-.56:.12)}if(U===2||U===6||R===19){for(let T=0;T<(R===12?6:2);T++)Et(A,0,2.36+T*.085,-.82,2.25+T*.16,R===12?v[T]:L,U===2).rotation.z=T*.22;for(let T=0;T<7;T++)a(A,2.42*c(T*.9),2.42+2.42*f(T*.9),-.8,.22,.22,.22,R===5?g:v[T])}if(U===3){s(A,0,1.6,-.9,3.1,3,.22,L);for(let T=-3;T<=3;T++)s(A,T*.42,1.6,-.75,.32,2.84,.13,R===6?v[T+3]:g)}if(U===4)for(let T of[-1,1])_t(A,1*T,3.94,0,.6,R===8?2.8:1.46,L).rotation.z=-T*.37,Mt(A,T,3.89,.23,.27,.84,u);if(U===5||R===20)for(let T=-4;T<=4;T++){let Z=r(A,0,.67,-.89);Z.rotation.z=.41*T,a(Z,0,2.1,0,.4,2.12,.36,L),Mt(Z,0,4,0,.34,.54,R===10?d:h)}if(U===7||R===21)for(let T=0;T<7;T++){let Z=r(A,2.6*c(T*.9),2.7+1.62*f(T*.9),.5*c(T));R===14?(a(Z,-.17,0,0,.26,.28,.22,L),a(Z,.17,0,0,.26,.28,.22,L),Mt(Z,0,-.2,0,.4,.36,L)):R===21?(s(Z,0,0,0,.6,.8,.6,_),s(Z,0,-.52,0,.12,.47,.12,L)):Mt(Z,0,0,0,.38,.65,L)}if(R===16)for(let T of[-1,1])for(let Z=0;Z<3;Z++)s(A,T*(1.94+Z*.24),1+Z,.1,.44,1.53,.32,L).rotation.z=Z%2?.55:-.55;if(U===11)for(let T=0;T<10;T++)Mt(A,c(T*.54),1+.47*c(T),-1-T*.48,.63-T*.043,1-T*.063,R===22?v[T%7]:L)},Ot=function(){C=!0,s(i,-204,-.7,112,272,1.3,66,2367559);for(let L=0;L<15;L++){let T=-55-L,Z=ui(T,118.5);s(i,T,Z-.44,118.5,.93,.75,6.2,L%2?6838178:8549306);for(let ft of[-1,1])s(i,T,Z,118.5+ft*3,.98,.25,.3,h),L%3===1&&Mt(i,T,Z+.88,118.5+ft*3,.54,1.24,L%2?p:u)}let A=Et(i,-69,3,118.5,6.2,h);A.rotation.y=.9;for(let L of[-1,1]){let T=r(i,-71,.32,118.5+L*5.4);T.scale.setScalar(2.8),be(T,9)}Ee(r(i,-64,1,118.5),70,12,8);let R=a(i,-259,14,94,7,7,3,h);a(i,-256,15,96,5.9,5.9,3,x);let U=Ee(r(i,-176,.7,135),660,180,17);V.push((L,T)=>{R.scale.setScalar(T?9:7),U.position.y=c(L),U.material.size=T?.48:.18});for(let L=0;L<46;L++){let T=-336+L*47%261,Z=[83,112,142][L%3],ft=r(i,T,.1,Z);ft.scale.setScalar(1+L%4*.42),L%3?(s(ft,0,1,0,.45,2,.45,m),_t(ft,0,2,0,1.56,3,1402213),_t(ft,0,3.3,0,1.13,2.6,2525572),Mt(ft,0,4.65,0,.23,.47,p)):(Mt(ft,0,1,0,.69,1.84,v[L%7]),Et(ft,0,1,0,1.2,h,!0))}for(let L=0;L<8;L++){let T=r(i,-91-L*24,6,87);_t(T,0,0,0,4,5,5391999).rotation.x=o,a(T,0,2.5,0,4.1,.7,4,d),Mt(T,0,4.7,0,1.4,3,v[L%7]),V.push(Z=>T.position.y=6+c(Z+L))}for(let[L,[T,Z,ft,ut]]of Object.entries(n)){let ot=b[L]=r(i,ft,0,ut-7);if(z(L,ot),Et(ot,0,.19,0,10.1,h,!0),a(ot,0,0,0,10,.32,10,4733040),L==="wk"){let M=r(ot,0,2,-2);be(M,10),M.scale.setScalar(6),_t(ot,0,4,-2,6,9,y),a(ot,0,3,4,5,3,4,x),a(ot,0,5,4,4.4,.85,3.5,d),Et(ot,0,5,4,4.6,h,!0);let H=s(ot,2,7,4,.46,7,.46,h);V.push(X=>{H.position.x=2*c(X*3),H.rotation.z=.52*c(X*3),M.rotation.y=c(X)*.4}),Ee(r(ot,0,5,4),60,6,6)}else if(L==="wd"){let M=r(ot,0,7,0);xe(M,0),M.scale.setScalar(4),V.push((H,X)=>{M.position.set(X?-45+c(H*.5)*38:0,8+2*c(H)+(X?14:0),0),M.flap.forEach((Q,B)=>Q.rotation.z=(B?1:-1)*(.5+c(H*3)*.56))})}else if(L==="we"){for(let M=-1;M<=1;M++){let H=M*5;s(ot,H,1.2,0,4.8,2,5,m),Et(ot,H,2.24,0,2.45,h,!0);let X=a(ot,H,5,0,2.2,3,2.2,v[2*M+3]);V.push(Q=>X.position.y=6+c(Q*2+M)),Mt(ot,H,10,0,.5,1,h)}Ee(ot,85,16,11)}else if(K(L)){let M=+L[1],H=v[M+1];s(ot,0,3,0,15,6,9,m),s(ot,0,3,4.6,13,4,.2,H),s(ot,0,2.1,4.85,3,4,.3,x);for(let X=-4;X<=4;X++)s(ot,X*1.7,6,5,1.7,.65,3,X%2?g:H).rotation.x=.3;if(M===0&&fe(r(ot,0,9,0),0).scale.setScalar(2.4),M===1&&_t(ot,0,10,0,6,9,y),M===2&&Mt(ot,0,10,0,3,5,p),M===3){let X=r(ot,0,7,0);be(X,5),X.scale.setScalar(4)}}else if(L==="wp"||L==="wb"){for(let M=0;M<4;M++){let H=Et(ot,0,L==="wb"?1+M*.52:7,M*.48,9-M*1.55,v[M],L==="wb");L!=="wb"&&V.push(X=>H.rotation.y=X*.64+M)}if(L==="wb"){let M=ot.dummy=r(ot,0,2,0);be(M,6),M.scale.setScalar(3)}}}pe(),Qt(),yt()},fe=function(A,R){let U=r(A,0,0,0),L=[h,p,u,_,g,d,u,y,g,h][R];if(R<5){s(U,0,0,0,4.7,.16,.19,L);for(let T=-2;T<=2;T++)s(U,-2,-.05,T*.17,1.22,.32,.16,R===2?v[T+2]:T%2?h:L).rotation.y=.15*T}if(R===5&&(s(U,0,0,0,2,.68,1,d),s(U,1.3,.44,0,.18,1.5,.18,g).rotation.z=-.6,s(U,-1.3,0,0,1,.3,1.64,x)),R===6||R===8){s(U,0,0,0,3.2,.6,1.6,L,.27),s(U,0,.55,-.74,3.2,1.4,.26,L);for(let T of[-1,1])s(U,T*1.48,.4,0,.34,1,1.6,L);R===8&&a(U,0,.35,0,1.38,.18,.65,p)}if(R===7)for(let T=-4;T<=4;T++)s(U,T*.47,Math.abs(T)**2*.03,0,.48,.17,2,T%3?L:h);if(R===9)for(let T=-4;T<=4;T++)a(U,T*.42,T*T*.069,0,.44,.42,.54,Math.abs(T)===4?x:L);for(let T=0;T<7;T++)Mt(U,-2.3-T*.41,.16*c(T),.37*f(T),.1,.19,v[R===2?T:5]);return U},Y=function(A,R,U){let L=v[(U+2)%7];if(R===1)if(U===0)_t(A,0,3.9,0,.94,1.65,m),s(A,0,3.18,0,2.36,.15,2.3,y);else if(U===6)for(let T=0;T<6;T++)Mt(A,.63*c(T),3.35,.63*f(T),.23,.56,p);else if(U===8)for(let T of[-1,1])s(A,T*.29,.39,.15,.54,.72,.83,m);else s(A,0,1,-.58,1.6,2,.2,U===5?h:L),U!==2&&_t(A,0,.93,0,U===3?1.18:.87,1.9,U===4?x:U===5?h:L),Mt(A,0,1.58,.49,.16,.21,h);else if(R===2)s(A,.9,1.65,.49,.1,2,.1,h).rotation.z=-.26,U===4?a(A,1.2,2.8,.49,.5,.5,.18,u):U===5?Et(A,1.2,2.8,.49,.39,h):Mt(A,1.2,2.8,.49,.32,.63,[p,_,u,h,g,g,d,h][U]),Ee(r(A,1.2,2.56,.5),12,1,1);else if(R===3)if(U===0||U===6){let T=r(A,0,1,-.58);T.scale.setScalar(1.5),Yt(T,U?u:p,2)}else if(U===4||U===5)be(r(A,-2,1,0),U===4?7:5);else{Et(A,0,U===3?.1:3.8,0,1.14,U===9?h:L,!0);for(let T=0;T<8;T++)Mt(A,c(T*o/4),U===3?.24:3.96,f(T*o/4),.14,U===1?.49:.23,h)}},ht=function(A){openPanel(),add(content,"small","THE WITCHING WORLD   \u2726   Where Magic Has No Limits."),add(content,"h2",A)},gt=function(A){dialog.close(),ee("office").scrollIntoView();let[,,R,U]=n[A];en(R,(A==="wc"?9:5)-U*.6,w()?Math.max(32,Qe*22):A==="wc"?83:62,!0)},rt=function(){ht("The Witching World"),add(content,"p","One magical companion, for life. Visit the Creature Hatchery to choose an egg."),O(content,"Cross the bridge",()=>{dialog.close(),ee("office").scrollIntoView(),en(-63,-67,36,!0)}),O(content,"Overview",()=>{dialog.close(),en(-204,-65,272,!0)}),O(content,fi?"Sound on":"Sound off",()=>{fi=!fi,fi&&(St??=new AudioContext,St.resume(),Gt()),rt()});for(let[A,[R]]of Object.entries(n))O(content,R,()=>gt(A))},Gt=function(){if(fi){St??=new AudioContext,St.state==="suspended"&&St.resume();for(let A=0;A<4;A++){let R=St.currentTime+A*.13,U=St.createOscillator(),L=St.createGain();U.frequency.value=[392,494,587,784][A],L.gain.setValueAtTime(.046,R),L.gain.exponentialRampToValueAtTime(1e-4,R+.55),U.connect(L),L.connect(St.destination),U.start(R),U.stop(R+.6)}}},G=function(A,R){let U=async(L,T)=>{await Ce("petCare","",{item:L,hat:T})&&(dialog.close(),L===6&&gt("we"),(L===5||L===6)&&(_n=oe(),Si=!0,Un()))};["Feed","Pet \u2665","Dance","Nap","Dress up","Giant ride","Pet house","Stop"].forEach((L,T)=>O(A,L,()=>T===4?Se("Dress up",["Bare","Crown","Wizard hat","Blossom"],Z=>U(T,Z)):U(T))),R.evolved?add(A,"p","\u2726 Evolved"):R.at+864e5<=Ve()?O(A,"Evolve \u2726",()=>U(8)):add(A,"p","Evolution opens 24 hours after hatching.")},I=function(A){ht("\u2726 "+t[4][A.i]),add(content,"p","Saved to Backpack \xB7 Magic Collection. Next spin at midnight in Bangkok."),O(content,"Wear now",async()=>{await Ce("equipMagic","w4",{slot:4,item:A.i})&&dialog.close()}),O(content,"Close",()=>dialog.close())},ct=function(A){let R=Ke(),U=W.fx[R],L=W.pets[R]?.act;if(!R||oe()?.liveRoom){D.hidden=!0;return}let T=U?.end>A?U:L?.i===5&&L.end>A?L:null;if(D.hidden=!T,!T)return;D.style.top=wt.hidden?"99px":"150px",j.hidden=T.kind!=="wcl";let Z=(T.kind==="wk"?Bh.forms[T.type]:T.kind==="wg"?bt[T.type]:T.kind==="wcl"?"Mini Me":"Dismount")+" \xB7 "+Math.ceil((T.end-A)/1e3)+"s \xD7 Restore";et.textContent!==Z&&(et.textContent=Z)},lt=function(A,R,U,L,T){let Z=R.act?.end>Ve()?R.act.i:-1,ft=[R.hat,R.evolved,Z].join("/");if(A.look!==ft){A.look=ft,A.acc?.removeFromParent();let ut=A.acc=r(A,0,0,0);if(R.hat===1)for(let ot=-1;ot<=1;ot++)_t(ut,ot*.4,1.56,0,.36,1,h);if(R.hat===2&&(s(ut,0,1.3,0,2,.15,1.6,m),_t(ut,0,1.95,0,.88,1.54,y)),R.hat===3)for(let ot=0;ot<6;ot++)a(ut,.4+.35*c(ot*o/3),1.62+.35*f(ot*o/3),.5,.27,.27,.24,u);if(R.evolved&&Yt(ut,h,1.35),Z===0&&(a(ut,0,.25,1.2,.5,.5,.5,_),Mt(ut,0,.83,1.2,.12,.27,d)),Z===1){for(let ot of[-1,1])a(ut,ot*.25,2.4,0,.34,.34,.28,u);_t(ut,0,2.04,0,.54,.8,u).rotation.z=o}Z===3&&fn(ut,0,2,.4,2,.9,["Zzz"],"#221942","#fffaff")}A.scale.setScalar(T?2.72:R.evolved?1.18:.91),T&&A.position.set(L.x,L.y-3,L.z+.2),Z===2&&(A.rotation.y=U*6,A.position.y+=.31*Math.abs(c(U*6))),Z===3&&(A.rotation.z=1.46),A.acc&&(A.acc.position.y=Z===0?.45*c(U*6):Z===1?.28*c(U*3):0)},Xt=function(A,R,U,L,T){A.minis||(A.path=[],A.minis=Array.from({length:U.type},()=>{let ft=R.clone();return ft.visible=!0,ft.scale.setScalar(.8),A.group.add(ft),ft}));let Z=A.path;(!Z.length||Z[0].distanceTo(T)>.45)&&(Z.unshift(T.clone()),Z.length=Math.min(Z.length,48)),A.minis.forEach((ft,ut)=>{let ot=L*.84+l*ut/U.type,M=(ut+1)*1.65,H=.2*c(L*6+ut),X=Z[Math.min(Z.length-1,ut*3+3)];if(ft.position.set(0,H,M),ft.rotation.set(0,R.rotation.y,0),!U.mode&&Z.length>ut*3+3&&ft.position.copy(X).sub(T),U.mode===1&&ft.position.set(4*c(ot),H,4*f(ot)),U.mode>=2&&ft.position.set((ut%5-2)*1.7,U.mode===2?Math.abs(c(L*6+ut)):0,2+2*Math.floor(ut/5)),U.mode===2&&(ft.rotation.z=.6*c(L*5+ut)),U.mode===3)for(let Q of[0,1])ft.children[Q].rotation.x=-1.48;U.mode===4&&(ft.position.z+=Math.abs(ut%5-2)+H)})},De=function(A,R=!1){ht(R?"Magic Collection":n["w"+A][0]),t.forEach((U,L)=>U.forEach((T,Z)=>{let ft=W.bag.includes(L+":"+Z),ut=W.gear[Ke()]?.[L]===Z;(R?!ft:L!==A||L===3&&Z>=8)||O(content,(ut?"Remove \xB7 ":ft?"Equip \xB7 ":"Wear free \xB7 ")+T,async()=>{await Ce("equipMagic","w"+L,{slot:L,item:ut?-1:Z})&&(qt.toast(ut?"Removed":T+" \xB7 Backpack"),dialog.close())})})),O(content,"LEAVE",()=>dialog.close())},_e=function(){ht("Your Magical Companion"),window.petInfo(content,Ke(),!0),O(content,"LEAVE HATCHERY",()=>dialog.close())},Se=function(A,R,U){ht(A),R.forEach((L,T)=>O(content,L,()=>{dialog.close(),U(T)})),O(content,"Cancel",()=>dialog.close())},En=function(A,R){if(R===0&&(le(A,h),s(A,0,.37,.63,.61,.2,.32,_),A.scale.setScalar(2)),R===1||R===3){let U=a(A,0,1.5,0,2,2,2,u);R===1&&(U.material=Mn.bubbleW??=new ei({color:p,transparent:!0,opacity:.42}))}if(R===2)for(let U=0;U<7;U++)s(A,c(U*3)*2,U*.91,f(U),.8,.28,.27,h,.12).rotation.z=U;if(R===4)for(let U=0;U<7;U++)Et(A,0,U*.65,0,.5+U*.33,v[U],!0);if(R===6){let U=r(A,0,2,0);le(U,g),U.scale.setScalar(3)}R===8&&fe(A,6)},Gi=function(A,R,U,L,T){if(R==="wd"){let Z=A.mount=r(A,0,-1.1,2.45);xe(Z,U),Z.scale.setScalar(1.95)}if(R==="we"){A.egg=r(A,0,0,1.3);for(let Z of[-1,1])a(A.egg,Z*.42,1.4,0,.77,1.52,1,v[1+T.egg*2]);Mt(A.egg,0,1.6,1,.15,.71,g),Ee(A,66,5,5)}R==="wb"&&(U>=0&&En(A,U),T.dummy?.until>Ve()&&En(r(A,3,0,0),T.dummy.i))},Ai=function(A,R,U,L){if(!R)return;let T=Je?0:pi,Z=R.type,ft=A.root.position;if(!A.familiar){let H=A.familiar=r(Me,ft.x,ft.y,ft.z);be(H,Z),H.scale.setScalar(.91),Mt(H,0,1.82,0,.1,.22,k[Z])}let ut=A.familiar;if(ut.visible=!L&&A.root.visible,!ut.visible)return;let ot=Kt(ft.x+1.97,ft.y+.8+.32*c(T*(2+Z*.1)+Z),ft.z+.41),M=ut.position.distanceTo(ot);ut.position.lerp(ot,M>9||!U?1:Math.min(1,U*(4+M))),ut.rotation.y=.37*c(T+Z),ut.rotation.z=.11*c(T*3+Z),ut.flap?.forEach((H,X)=>H.rotation.z=(X?1:-1)*(.53+.51*c(T*6)))},{sites:n,goods:t,pets:e}=Bh,i=Pt(Me,0,0,0),s=it,r=Pt,a=Ui,o=Math.PI,l=2*o,c=Math.sin,f=Math.cos,h=16764517,u=16735657,p=5696250,m=3155025,y=8473820,g=16773594,d=3464365,x=1577778,_=15684942,v=[_,p,y,d,u,h,g],k=[_,p,u,16749111,g,12945919,d,13430271,8900351,13472630,y,_,h,16762843,7627692,16772497],P=["Fire","Ice","Rainbow","Thunder","Shadow","Golden"],F=["Duck","Bubble","Banana Rain","Ball","Tornado","Tiny","Big Head","Dance","Flying Chair"],V=[],S={},b={},N=A=>Math.min(1,Math.max(0,A)),K=A=>/^w[0-3]$/.test(A),w=()=>jt.clientWidth<760||jt.clientHeight<430,C=!1,q=0,W={pets:{},gear:{},bag:[],fx:{}},nt=!1,st=!1,St,Lt=-1,kt=(A,R,U,L,T,Z)=>{let ft=new Be(T,Mn[Z]??=new ei({color:Z}));return A.add(ft),ft.position.set(R,U,L),ft},ae=new Xr(1,1,8),Te=new Ja(1),xt=new nr(1,.055,6,32),Ne={},Wt=new Di([[-213,136],[-297,112],[-245,25],[-136,0],[-60,0],[0,0],[62,0],[136,8],[108,44],[94,105],[0,118],[-98,114]].map(([A,R])=>Kt(A,0,R)),!0),bt=["Mega Head","Stilts","Gorilla Arms","Paper Cutout","Muscle Mania","Rolling Head","Spider Legs","Slinky"],O=(A,R,U)=>{let L=$t(A,R,U);return L.className="chip",L};ee("witchGate").onclick=rt;let Ct=$t(jt,"\u2726 Witching World",rt);Ct.className="jpTitle witchAtlas",Ct.hidden=!0;let wt=$t(jt,"",async()=>{Ve()%9e5>=6e4||await Ce("hour")&&qt.toast("Witching Hour Halo \xB7 Backpack")});wt.className="jpTitle witchHour",wt.hidden=!0;let D=add(jt,"div","","magicTools");D.style.cssText="position:absolute;top:99px;right:6px;z-index:19;max-width:62%;text-align:right;pointer-events:auto";let j=O(D,"Formation",()=>Se("Mini Me",["Follow","Circle","Dance","Sit","Army"],A=>Ce("cloneMode","",{item:A}))),et=O(D,"Restore",()=>W.fx[Ke()]?.end>Ve()?Ce("restoreW",""):Ce("petCare","",{item:7}));window.petInfo=(A,R,U)=>{let L=W.pets[R];if(L?.at&&(add(A,"h3","\u2726 "+(L.name||e[L.type])),add(A,"p",e[L.type]+" \xB7 "+new Date(L.at).toLocaleDateString("en-GB",{timeZone:"Asia/Bangkok"})),U)){G(A,L);let T=add(A,"input");T.maxLength=24,T.placeholder="Companion name",T.value=L.name,O(A,"Save pet name",async()=>{T.value.trim()&&await Ce("namePet","",{name:T.value.trim()})&&(qt.toast("Companion name saved"),dialog.close())})}},window.witchBag=A=>{window.petInfo(A,Ke(),!0),O(A,"\u2726 Magic Collection \xB7 "+W.bag.length,()=>De(0,!0))};async function sn(A,R){let U=oe();if(!U)return qt.toast("Use your personal link to play");if(!nt){if(A==="we"&&W.pets[Ke()])return _e();if(!R){if(fi&&(St??=new AudioContext,St.resume()),U.liveRoom&&(!confirm("Leave your current game?")||!await Ce("leave",U.liveRoom)))return;if(K(A)){let[,,L,T]=n[A];await Ce("jump","",{x:L,z:T+2})&&De(+A[1]);return}if(A==="wt"&&W.spin?.day===Math.floor((Ve()+252e5)/864e5))return I(W.spin);if(A==="we")return Se("One egg, one permanent companion",["Rose Quartz","Jade","Sunstone"],L=>sn(A,{item:L}));if(A==="wd")return Se("Choose a dragon",P,L=>sn(A,{item:L}));if(A==="wb"&&!confirm("Join the arena? Other participants can cast temporary spells on you until you leave."))return;if(A==="wk"){ht("Choose three ingredients");let L=new Set;for(let[T,Z]of["Dragon Tears","Moon Dust","Frog Slime","Rainbow Mushrooms","Ghost Candy","Golden Feathers","Monster Hair","Crystal Powder"].entries()){let ft=O(content,Z,()=>{L.has(T)?L.delete(T):L.size<3&&L.add(T),ft.textContent=(L.has(T)?"\u2713 ":"")+Z,L.size===3&&(dialog.close(),sn(A,{recipe:[...L]}))})}O(content,"Cancel",()=>dialog.close());return}}nt=!0;try{if(await Ce("play",A,R||{consent:A==="wb"})){if(A==="wt"){Gt();let L=W.spin;setTimeout(()=>{L&&!dialog.open&&I(L)},3050);return}A==="wp"&&qt.toast("Welcome \xB7 "+W.destination),pn(),_n=U,Si=!0,ce=68/(w()?24:46),ls(1),Un(),Gt()}}finally{nt=!1}}}window.witchSite=A=>n[A];let Zn;window.witchSync=A=>{if(!A.magic)return;W=A.magic,clearTimeout(Zn);let R=Object.values(W.fx).map(U=>U.end).filter(U=>U>A.now);R.length&&(Zn=setTimeout(()=>{$e(0),window.pullWorld()},Math.max(0,Math.min(...R)-Ve()+50)))};for(let[A,[R,U,L,T]]of Object.entries(n)){if(!K(A)){qe[A]={id:A,title:R,classic:!0,players:[],cap:12},Sl[A]=[L,T+3];for(let Q=0;Q<12;Q++)yn.push({kind:A,ride:{g:r(i,L,0,T)},gate:{x:L,z:T},x:L,z:T,height:1})}let Z=add(he,"div","","jpRow witchRow"),ft=add(Z,"span",R),ut=$t(Z,U,()=>sn(A)),ot=add(Z,"div","","twTools"),M=$t(Z,"EXIT",()=>Ce("leave",A));Z.hidden=!0,Z.dataset.magic=A,ut.className="jpStart",M.className="jpExit";let H=Q=>Ce("interact",A,{item:Q});if(A==="wb"&&$t(ot,"Cast spell",()=>Se(R,F,H)),A==="wd")for(let[Q,B]of[[-1,"\u25C0"],[0,"Boost"],[1,"\u25B6"]])$t(ot,B,()=>H(Q));let X=$t(he,R,()=>gt(A));X.className="jpRow witchPin",X.hidden=!0,S[A]={row:Z,name:ft,go:ut,tools:ot,exit:M,pin:X}}let si=[];for(let A=-339;A<=-57;A+=1.5)for(let R=82.5;R<=144;R+=1.5){if(A>-69&&Math.abs(R-118.5)>1.5)continue;let U={x:A,z:R,witch:!0};bn.push(U),si.push(U),Bi.set(ki(A,R),U)}for(let A of[...si,...bn.filter(R=>R.x===-55.5&&Math.abs(R.z-118.5)<3)])A.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([R,U])=>Bi.get(ki(A.x+R,A.z+U))).filter(Boolean);window.witchFrame=A=>{let R=Ve(),U=oe()?.liveRoom,L=n[U],T=ge.left<-54&&ge.right>-340&&ge.bottom<-43;i.visible=T,Ct.hidden=!T||Ie>-54||!!L;let Z=R%9e5,ft=Z<6e4;if(wt.hidden=Ct.hidden||!ft&&Z<89e4,wt.hidden||(wt.textContent=ft?"\u2726 THE WITCHING HOUR \xB7 JOIN":"Witching Hour \xB7 "+Math.ceil((9e5-Z)/1e3)),(T||L||qe.ww.room||qe.wmc.room)&&!C&&Ot(),E("ww",R),E("wmc",R),ct(R),!(!T&&!L&&!st)){st=T||!!L,T&&(C||Ot(),Je||(q+=A),ft&&Lt!==Math.floor(R/9e5)&&(Gt(),Lt=Math.floor(R/9e5)),V.forEach(ut=>ut(q,ft)));for(let[ut,{row:ot,name:M,go:H,tools:X,exit:Q,pin:B}]of Object.entries(S)){let[mt,Rt,Tt,At]=n[ut],Bt=qe[ut]?.room,Vt=U===ut,[It,se]=di(Tt,0,At+1),we=oe()?.root.position;!Vt&&we&&Math.abs(we.x-Tt)<6&&Math.abs(we.z-At)<8&&(se-=Math.min(23,12500/jt.clientHeight)),ot.hidden=!Vt&&(!T||It<0||It>100||se<0||se>100||68/ce>(w()?56:158)),B.hidden=!ot.hidden||!T||!!L||It<0||It>100||se<0||se>100||jt.clientWidth*ce/68<4.6;let Fe=It*jt.clientWidth<18400;if(B.hidden||(B.style.left="clamp(58px,"+It+"%,calc(100% - 58px))",B.style.top="clamp(12px,"+se+"%,calc(100% - "+(Fe?106:52)+"px))"),ot.hidden)continue;ot.classList.toggle("jpActive",Vt),H.hidden=Vt,X.hidden=Q.hidden=!Vt,ot.style.left=Vt?"50%":"clamp(95px,"+It+"%,calc(100% - 95px))",ot.style.top=Vt?"auto":"clamp(20px,"+se+"%,calc(100% - "+(Fe?150:112)+"px))",ot.style.bottom=Vt?w()?"63px":"15px":"auto",ut==="we"&&!W.pets[Ke()]&&(H.textContent=Rt),ut==="we"&&W.pets[Ke()]&&(H.textContent="YOUR MAGICAL COMPANION");let Zt=mt+(Bt?" \xB7 "+Bt.seats.length+"/12":"");if(Vt&&Bt){let zt=Bt.seats.find(Nn=>Nn.uid===Ke());if(zt){let Nn={wd:P,we:zt.until-R<3500?e:[]}[ut]?.[zt.type];Zt=(zt.found?"Mansion Jewel \xB7 Backpack":Nn||mt)+" \xB7 "+Math.max(0,Math.ceil((zt.until-R)/1e3))+"s"}}M.textContent!==Zt&&(M.textContent=Zt)}}},window.witchPose=(A,R)=>{let U=qt.uid(A),L=n[A.liveRoom]?A.liveRoom:"",T=qe[L]?.room?.seats.find(ne=>ne.uid===U),Z=A.root.position,ft=Ve(),ut=A.body,ot=W.gear[U],M=W.pets[U],H=W.fx[U],X=Z.x<=-58&&Z.z>=81&&(!A.liveRoom||L),Q=!!T||X;if(!Q&&!M&&!ot&&!A.witchData&&!H)return;let B=A.witchData??={};B.hidden&&(!A.jpSuit&&!A.twHide&&(ut.visible=!0),B.hidden=!1),B.inverted&&!L&&(ut.rotation.z=0,B.inverted=!1);let mt=T?Math.max(0,(ft-T.at)/1e3):0,Rt=T?N(mt/n[L][4]):0,Tt=Je?0:pi,At=T?.type??0;L==="wb"&&(At=T.spell?.until>ft?T.spell.i:-1);let Bt=!A.liveRoom&&!A.play&&!A.seat,Vt=H?.end>ft&&Bt,It=Bt&&M?.act?.i===5&&M.act.end>ft,se=Vt&&H.kind!=="wcl"?H.type:-1;if(T){let[,,ne,Zt]=n[L],zt=T.slot,Nn=(zt%4-1.5)*2,Ue=c(o*Rt),Bn=T.boost&&ft-T.boost<1800;if(Z.set(ne+(zt===0?0:Nn),1.1+Math.floor(zt/4)*.7,Zt-1+Math.floor(zt/4)*2),ut.rotation.set(0,0,0),L==="wd"){let Ci=Rt-.25*c(l*Rt)/l+(Bn?.022*c(o*(ft-T.boost)/1800):0),Sn=[ne-103*(1-f(l*Ci))*.5,2+Ue*(22+c(mt*.8)*4),Zt+16*c(o*Ci)**2+c(l*Ci)*11];Z.set(Sn[0]+(T.lane||0)*2+zt%4*1.5,Sn[1]+(Bn?3:0)+Math.floor(zt/4)*2,Sn[2]),ut.rotation.z=.23*c(mt*1.5)}(L==="ww"||L==="wmc")&&at(A,L,T,Z,ft),L==="wb"&&(Z.y+=At===3||At===8?Math.abs(c(mt*4))*4:0,At===5&&ut.scale.multiplyScalar(.4),At===7&&(ut.rotation.z=.45*c(mt*8))),B.inverted=!0}let we=se<0&&!It&&Q&&!L;if(we&&!L){let ne=N((-Z.x-56)/11);Z.y=ui(Z.x,Z.z)+ne*(3.5+.37*c(Tt*2.6+A.i));for(let Zt of A.legs)Zt.rotation.x=-1.1}if(!we&&B.wasFlying&&!A.liveRoom&&!A.seat){Z.y=ui(Z.x,Z.z);for(let ne of A.legs)ne.rotation.x=0}It&&(Z.y=ui(Z.x,Z.z)+3.7+.16*c(Tt*3)),B.wasFlying=we||It;let Fe=[L,At,se,we,Vt,H?.at,ot?.[4],T?.at,T?.tap,T?.dummy?.until>ft,ot?.[0],ot?.[1],ot?.[2],ot?.[3]].join("/");if(B.sig!==Fe){B.sig=Fe;for(let ne of[B.group?.set,B.group])ne&&(ne.traverse(Zt=>{Zt.isPoints&&(Zt.geometry.dispose(),Zt.material.dispose())}),ne.removeFromParent());if(B.group=r(A.root,0,0,0),B.broom=null,B.form=null,B.minis=null,we&&(B.broom=fe(B.group,ot?.[0]??0)),T&&Gi(B.group,L,At,A,T),se>=0&&(B.form=r(B.group,0,0,0),H.kind==="wk"?pt(B.form,se):Ht(B.form,A,se)),ot&&se<0&&!(L==="wb"&&[0,3].includes(At)))for(let ne=1;ne<=4;ne++)ot[ne]!=null&&ot[ne]>=0&&(ne===4?Dt(B.group,ot[ne]):Y(B.group,ne,ot[ne]))}if((se>=0||L==="wb"&&[0,3].includes(At))&&(ut.visible=!1,B.hidden=!0),Vt&&H.kind==="wcl"&&Xt(B,ut,H,Tt,Z),B.form&&(B.form.rotation.y=ut.rotation.y,B.form.flap?.forEach((ne,Zt)=>ne.rotation.z=(Zt<B.form.flap.length/2?-1:1)*(.5+.26*c(Tt*5)-.53*(Zt%(B.form.flap.length/2)))),B.form.feet?.forEach((ne,Zt)=>ne.rotation.x=.55*c(Tt*7+Zt*o)),B.form.tails?.forEach((ne,Zt)=>ne.rotation.y=.23*c(Tt*3+Zt)),B.form.position.y=.53*Math.abs(c(Tt*(2+se*.25))),B.form.rotation.z=.17*c(Tt*4)),B.broom&&(B.broom.position.y=.52+.12*c(Tt*(2+(ot?.[0]||0)*.33)),B.broom.rotation.z=.09*c(Tt*3),B.broom.rotation.y=ut.rotation.y,L==="wr"&&B.broom.scale.setScalar(1+Math.max(0,c(mt*2))*.42)),B.group.set?.tick?.(mt),B.group.mount&&B.group.mount.flap.forEach((ne,Zt)=>ne.rotation.z=ne.userData.side*(.51+c(mt*(3+At*.35))*.48)),B.group.finish&&(B.group.finish.visible=Rt>.91,B.group.finish.scale.setScalar(Math.max(.1,(Rt-.91)*22))),B.group.egg){let ne=B.group.egg;ne.visible=mt<4,ne.rotation.z=.16*c(mt*14);for(let Zt=0;Zt<2;Zt++)ne.children[Zt].position.x=(Zt?1:-1)*(.42+N(mt-2.7)*2)}L==="wk"&&(A.arms[1].rotation.x=-Math.min(mt,2.5),B.group.position.y=N(mt/2)*.85),L==="we"&&B.group.egg&&(B.group.egg.position.y=.3*Math.sin(mt*4)),B.group.mount&&(B.group.mount.rotation.z=.11*c(mt*(At+1)),B.group.mount.position.y=-1.1+.21*c(mt*3)),L==="wb"&&At===2&&(B.group.position.y=2-mt*5%6),L==="wb"&&At===4&&(B.group.rotation.y=mt*8),L==="we"&&mt>=3.6&&!B.hatched&&(B.hatched=!0,A===oe()&&(Gt(),qt.toast("Welcome \xB7 "+e[At]))),L!=="we"&&(B.hatched=!1),Ai(A,M,R,!!A.liveRoom&&(!T||L==="we"&&mt<3.5)),M&&A.familiar?.visible&&lt(A.familiar,M,Tt,Z,It)}}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
