(function(){"use strict";function Ti(n,t){return t.forEach(function(e){e&&typeof e!="string"&&!Array.isArray(e)&&Object.keys(e).forEach(function(r){if(r!=="default"&&!(r in n)){var a=Object.getOwnPropertyDescriptor(e,r);Object.defineProperty(n,r,a.get?a:{enumerable:!0,get:function(){return e[r]}})}})}),Object.freeze(n)}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Bm=1e-7,Pm=1e-4;class Lm{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}}class Ei{refCount(t){return qt("refCount")}incRef(t){return qt("incRef")}timerAvailable(){return!0}time(t){return qt("time")}read(t){return qt("read")}readSync(t){return qt("readSync")}readToGPU(t,e){return qt("readToGPU")}numDataIds(){return qt("numDataIds")}disposeData(t,e){return qt("disposeData")}write(t,e,r){return qt("write")}move(t,e,r,a,s){return qt("move")}createTensorFromGPUData(t,e,r){return qt("createTensorFromGPUData")}memory(){return qt("memory")}floatPrecision(){return qt("floatPrecision")}epsilon(){return this.floatPrecision()===32?Bm:Pm}dispose(){return qt("dispose")}}function qt(n){throw new Error(`'${n}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function w(n,t){if(!n)throw new Error(typeof t=="string"?t:t())}function te(n,t,e=""){w(ke(n,t),()=>e+` Shapes ${n} and ${t} must match`)}function An(n){w(n!=null,()=>"The input to the tensor constructor must be a non-null value.")}function P(n){if(n.length===0)return 1;let t=n[0];for(let e=1;e<n.length;e++)t*=n[e];return t}function Wm(n,t){if(n===t)return!0;if(n==null||t==null||n.length!==t.length)return!1;for(let e=0;e<n.length;e++)if(n[e]!==null&&t[e]!==null&&n[e]!==t[e])return!1;return!0}function ke(n,t){if(n===t)return!0;if(n==null||t==null||n.length!==t.length)return!1;for(let e=0;e<n.length;e++)if(n[e]!==t[e])return!1;return!0}function rr(n){return n%1===0}function Pr(n,t){return t<=n.length?n:n+" ".repeat(t-n.length)}function zm(n,t){let e=1,r=-1;for(let s=0;s<n.length;++s)if(n[s]>=0)e*=n[s];else if(n[s]===-1){if(r!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${r} and dim ${s}`);r=s}else if(n[s]<0)throw Error(`Shapes can not be < 0. Found ${n[s]} at dim ${s}`);if(r===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${n}`);return n}if(e===0)throw Error(`Cannot infer the missing size in [${n}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);const a=n.slice();return a[r]=t/e,a}function _e(n,t){const e=t.length;return n=n==null?t.map((r,a)=>a):[].concat(n),w(n.every(r=>r>=-e&&r<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${n}`),w(n.every(r=>rr(r)),()=>`All values in axis param must be integers but got axis ${n}`),n.map(r=>r<0?e+r:r)}function Vm(n,t){const e=[],r=[],a=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||a?null:_e(t,n).sort();let o=0;for(let u=0;u<n.length;++u){if(s!=null){if(s[o]===u&&n[u]!==1)throw new Error(`Can't squeeze axis ${u} since its dim '${n[u]}' is not 1`);(s[o]==null||s[o]>u)&&n[u]===1&&(e.push(n[u]),r.push(u)),s[o]<=u&&o++}n[u]!==1&&(e.push(n[u]),r.push(u))}return{newShape:e,keptDims:r}}function Hm(n,t){return Dn(n,t)}function Dn(n,t){let e=null;if(n==null||n==="float32")e=new Float32Array(t);else if(n==="int32")e=new Int32Array(t);else if(n==="bool")e=new Uint8Array(t);else if(n==="string")e=new Array(t);else throw new Error(`Unknown data type ${n}`);return e}function Um(n,t){for(let e=0;e<n.length;e++){const r=n[e];if(isNaN(r)||!isFinite(r))throw Error(`A tensor of type ${t} being uploaded contains ${r}.`)}}function jm(n){return n==="bool"||n==="complex64"||n==="float32"||n==="int32"||n==="string"}function sr(n){if(n==="float32"||n==="int32")return 4;if(n==="complex64")return 8;if(n==="bool")return 1;throw new Error(`Unknown dtype ${n}`)}function Gm(n){if(n==null)return 0;let t=0;return n.forEach(e=>t+=e.length),t}function Vs(n){return typeof n=="string"||n instanceof String}function qm(n){return typeof n=="boolean"}function Km(n){return typeof n=="number"}function ar(n){return Array.isArray(n)?ar(n[0]):n instanceof Float32Array?"float32":n instanceof Int32Array||n instanceof Uint8Array||n instanceof Uint8ClampedArray?"int32":Km(n)?"float32":Vs(n)?"string":qm(n)?"bool":"float32"}function Hs(n){return!!(n&&n.constructor&&n.call&&n.apply)}function $t(n){const t=n.length;if(t<2)return[];const e=new Array(t-1);e[t-2]=n[t-1];for(let r=t-3;r>=0;--r)e[r]=e[r+1]*n[r+1];return e}function xi(n,t,e,r=!1){const a=new Array;if(t.length===1){const s=t[0]*(r?2:1);for(let o=0;o<s;o++)a[o]=e[n+o]}else{const s=t[0],o=t.slice(1),u=o.reduce((c,l)=>c*l)*(r?2:1);for(let c=0;c<s;c++)a[c]=xi(n+c*u,o,e,r)}return a}function Us(n,t,e=!1){if(n.length===0)return t[0];const r=n.reduce((a,s)=>a*s)*(e?2:1);if(r===0)return[];if(r!==t.length)throw new Error(`[${n}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return xi(0,n,t,e)}function $i(n,t){const e=or(n,t);for(let r=0;r<e.length;r++)e[r]=1;return e}function or(n,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(n);if(t==="int32")return new Int32Array(n);if(t==="bool")return new Uint8Array(n);throw new Error(`Unknown data type ${t}`)}function ee(n){n.forEach(t=>{w(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${n}].`)})}function nn(n){return n&&n.then&&typeof n.then=="function"}/**
 * @license
 * Copyright 2017 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ai="tfjsflags";class Xm{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=Jm,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(Z().getBool("IS_TEST")||Z().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,r){if(this.flagRegistry[t]={evaluationFn:e,setHook:r},this.urlFlags[t]!=null){const a=this.urlFlags[t];Z().getBool("IS_TEST")||Z().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${a}.`),this.set(t,a)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];const e=this.evaluateFlag(t);if(nn(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getString(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;const t=this.getQueryParams(this.global.location.search);Ai in t&&t[Ai].split(",").forEach(r=>{const[a,s]=r.split(":");this.urlFlags[a]=Zm(a,s)})}}function Jm(n){const t={};return n.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...r)=>(Ym(t,r[0],r[1]),r.join("="))),t}function Ym(n,t,e){n[decodeURIComponent(t)]=decodeURIComponent(e||"")}function Zm(n,t){const e=t.toLowerCase();return e==="true"||e==="false"?e==="true":`${+e}`===e?+e:t}function Z(){return Di}let Di=null;function Qm(n){Di=n}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let js;function Fi(){if(js==null){let n;if(typeof window<"u")n=window;else if(typeof global<"u")n=global;else if(typeof process<"u")n=process;else if(typeof self<"u")n=self;else throw new Error("Could not find a global object");js=n}return js}function th(){const n=Fi();return n._tfGlobals==null&&(n._tfGlobals=new Map),n._tfGlobals}function Gs(n,t){const e=th();if(e.has(n))return e.get(n);{const r=t();return e.set(n,r),e.get(n)}}const Oi="Abs",Ci="Acos",Ri="Acosh",qs="Add",Ks="AddN",Xs="All",Js="Any",Mi="ArgMax",Bi="ArgMin",Pi="Asin",Li="Asinh",Wi="Atan",zi="Atanh",Vi="Atan2",Ys="AvgPool",eh="AvgPoolGrad",Hi="AvgPool3D",nh="AvgPool3DGrad",Zs="BatchMatMul",Ui="BatchToSpaceND",Qs="Bincount",ji="BitwiseAnd",Gi="BroadcastArgs",ta="Cast",qi="Ceil",ea="ClipByValue",rh="Complex",sh="ComplexAbs",Ki="Concat",na="Conv2D",ah="Conv2DBackpropFilter",ra="Conv2DBackpropInput",sa="Conv3D",Xi="Conv3DBackpropFilterV2",aa="Conv3DBackpropInputV2",Ji="Cos",Yi="Cosh",oa="Cumprod",ia="Cumsum",ua="CropAndResize",Zi="DenseBincount",ca="DepthToSpace",la="DepthwiseConv2dNative",oh="DepthwiseConv2dNativeBackpropFilter",ih="DepthwiseConv2dNativeBackpropInput",Qi="Diag",pa="Dilation2D",tu="Dilation2DBackpropInput",eu="Dilation2DBackpropFilter",nu="RealDiv",uh="Einsum",ru="Elu",su="EluGrad",au="Erf",ou="Equal",iu="Exp",uu="ExpandDims",cu="Expm1",ch="FFT",lu="Fill",da="FlipLeftRight",pu="Floor",du="FloorDiv",ma="FusedBatchNorm",mu="GatherV2",ha="GatherNd",hu="Greater",fu="GreaterEqual",fa="Identity",lh="IFFT",ph="Imag",gu="IsFinite",yu="IsInf",bu="IsNan",ga="LeakyRelu",wu="Less",_u="LessEqual",ya="LinSpace",Iu="Log",Nu="Log1p",Su="LogicalAnd",ku="LogicalNot",vu="LogicalOr",dh="LogicalXor",ba="LRN",Tu="LRNGrad",wa="Max",Eu="Maximum",_a="MaxPool",mh="MaxPoolGrad",xu="MaxPool3D",hh="MaxPool3DGrad",$u="MaxPoolWithArgmax",Ia="Mean",Na="Min",Au="Minimum",Sa="MirrorPad",Du="Mod",ka="Multinomial",Fu="Multiply",Ou="Neg",Cu="NotEqual",va="NonMaxSuppressionV3",Ta="NonMaxSuppressionV4",Ea="NonMaxSuppressionV5",Ru="OnesLike",xa="OneHot",Mu="Pack",$a="PadV2",Bu="Pow",Aa="Prelu",Da="Prod",fh="RaggedGather",gh="RaggedRange",yh="RaggedTensorToTensor",Pu="Range",bh="Real",Lu="Reciprocal",Wu="Relu",zu="Reshape",Fa="ResizeNearestNeighbor",Vu="ResizeNearestNeighborGrad",Oa="ResizeBilinear",Hu="ResizeBilinearGrad",Uu="Relu6",Ca="Reverse",ju="Round",Gu="Rsqrt",Ra="ScatterNd",Ma="TensorScatterUpdate",Ba="SearchSorted",qu="Select",Ku="Selu",Xu="Slice",Ju="Sin",Yu="Sinh",Zu="Sign",Qu="Sigmoid",tc="Softplus",ec="Sqrt",Pa="Sum",nc="SpaceToBatchND",rc="SplitV",La="Softmax",sc="SparseFillEmptyRows",Wa="SparseReshape",ac="SparseSegmentMean",oc="SparseSegmentSum",za="SparseToDense",ic="SquaredDifference",wh="Square",_h="StaticRegexReplace",Va="StridedSlice",uc="StringNGrams",cc="StringSplit",lc="StringToHashBucketFast",pc="Sub",dc="Tan",mc="Tanh",Lr="Tile",Ha="TopK",Ua="Transform",ir="Transpose",hc="Unique",fc="Unpack",Ih="UnsortedSegmentSum",gc="ZerosLike",ja="Step",Ga="RotateWithOffset",Wr="_FusedMatMul",zr="FusedConv2D",Vr="FusedDepthwiseConv2D";/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Fn(...n){Z().getBool("IS_TEST")||Z().getBool("PROD")||console.warn(...n)}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Hr=Gs("kernelRegistry",()=>new Map),Nh=Gs("gradRegistry",()=>new Map);function yc(n,t){const e=_c(n,t);return Hr.get(e)}function bc(n){return Nh.get(n)}function wc(n){const t=Hr.entries(),e=[];for(;;){const{done:r,value:a}=t.next();if(r)break;const[s,o]=a,[u]=s.split("_");u===n&&e.push(o)}return e}function Sh(n){const{kernelName:t,backendName:e}=n,r=_c(t,e);Hr.has(r)&&Fn(`The kernel '${t}' for backend '${e}' is already registered`),Hr.set(r,n)}function _c(n,t){return`${t}_${n}`}/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ic(n){return n instanceof Float32Array||n instanceof Int32Array||n instanceof Uint8Array||n instanceof Uint8ClampedArray}var ve=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function qa(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}function kh(n){if(n.__esModule)return n;var t=n.default;if(typeof t=="function"){var e=function r(){return this instanceof r?Reflect.construct(t,arguments,this.constructor):t.apply(this,arguments)};e.prototype=t.prototype}else e={};return Object.defineProperty(e,"__esModule",{value:!0}),Object.keys(n).forEach(function(r){var a=Object.getOwnPropertyDescriptor(n,r);Object.defineProperty(e,r,a.get?a:{enumerable:!0,get:function(){return n[r]}})}),e}var Nc=ht,oe=null;try{oe=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function ht(n,t,e){this.low=n|0,this.high=t|0,this.unsigned=!!e}ht.prototype.__isLong__,Object.defineProperty(ht.prototype,"__isLong__",{value:!0});function Kt(n){return(n&&n.__isLong__)===!0}ht.isLong=Kt;var Sc={},kc={};function rn(n,t){var e,r,a;return t?(n>>>=0,(a=0<=n&&n<256)&&(r=kc[n],r)?r:(e=ft(n,(n|0)<0?-1:0,!0),a&&(kc[n]=e),e)):(n|=0,(a=-128<=n&&n<128)&&(r=Sc[n],r)?r:(e=ft(n,n<0?-1:0,!1),a&&(Sc[n]=e),e))}ht.fromInt=rn;function ie(n,t){if(isNaN(n))return t?sn:ue;if(t){if(n<0)return sn;if(n>=Tc)return Dc}else{if(n<=-Ec)return Xt;if(n+1>=Ec)return Ac}return n<0?ie(-n,t).neg():ft(n%On|0,n/On|0,t)}ht.fromNumber=ie;function ft(n,t,e){return new ht(n,t,e)}ht.fromBits=ft;var Ur=Math.pow;function Ka(n,t,e){if(n.length===0)throw Error("empty string");if(n==="NaN"||n==="Infinity"||n==="+Infinity"||n==="-Infinity")return ue;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var r;if((r=n.indexOf("-"))>0)throw Error("interior hyphen");if(r===0)return Ka(n.substring(1),t,e).neg();for(var a=ie(Ur(e,8)),s=ue,o=0;o<n.length;o+=8){var u=Math.min(8,n.length-o),c=parseInt(n.substring(o,o+u),e);if(u<8){var l=ie(Ur(e,u));s=s.mul(l).add(ie(c))}else s=s.mul(a),s=s.add(ie(c))}return s.unsigned=t,s}ht.fromString=Ka;function de(n,t){return typeof n=="number"?ie(n,t):typeof n=="string"?Ka(n,t):ft(n.low,n.high,typeof t=="boolean"?t:n.unsigned)}ht.fromValue=de;var vc=65536,vh=1<<24,On=vc*vc,Tc=On*On,Ec=Tc/2,xc=rn(vh),ue=rn(0);ht.ZERO=ue;var sn=rn(0,!0);ht.UZERO=sn;var Cn=rn(1);ht.ONE=Cn;var $c=rn(1,!0);ht.UONE=$c;var Xa=rn(-1);ht.NEG_ONE=Xa;var Ac=ft(-1,2147483647,!1);ht.MAX_VALUE=Ac;var Dc=ft(-1,-1,!0);ht.MAX_UNSIGNED_VALUE=Dc;var Xt=ft(0,-2147483648,!1);ht.MIN_VALUE=Xt;var L=ht.prototype;L.toInt=function(){return this.unsigned?this.low>>>0:this.low},L.toNumber=function(){return this.unsigned?(this.high>>>0)*On+(this.low>>>0):this.high*On+(this.low>>>0)},L.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Xt)){var e=ie(t),r=this.div(e),a=r.mul(e).sub(this);return r.toString(t)+a.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=ie(Ur(t,6),this.unsigned),o=this,u="";;){var c=o.div(s),l=o.sub(c.mul(s)).toInt()>>>0,i=l.toString(t);if(o=c,o.isZero())return i+u;for(;i.length<6;)i="0"+i;u=""+i+u}},L.getHighBits=function(){return this.high},L.getHighBitsUnsigned=function(){return this.high>>>0},L.getLowBits=function(){return this.low},L.getLowBitsUnsigned=function(){return this.low>>>0},L.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Xt)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&!(t&1<<e);e--);return this.high!=0?e+33:e+1},L.isZero=function(){return this.high===0&&this.low===0},L.eqz=L.isZero,L.isNegative=function(){return!this.unsigned&&this.high<0},L.isPositive=function(){return this.unsigned||this.high>=0},L.isOdd=function(){return(this.low&1)===1},L.isEven=function(){return(this.low&1)===0},L.equals=function(t){return Kt(t)||(t=de(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low},L.eq=L.equals,L.notEquals=function(t){return!this.eq(t)},L.neq=L.notEquals,L.ne=L.notEquals,L.lessThan=function(t){return this.comp(t)<0},L.lt=L.lessThan,L.lessThanOrEqual=function(t){return this.comp(t)<=0},L.lte=L.lessThanOrEqual,L.le=L.lessThanOrEqual,L.greaterThan=function(t){return this.comp(t)>0},L.gt=L.greaterThan,L.greaterThanOrEqual=function(t){return this.comp(t)>=0},L.gte=L.greaterThanOrEqual,L.ge=L.greaterThanOrEqual,L.compare=function(t){if(Kt(t)||(t=de(t)),this.eq(t))return 0;var e=this.isNegative(),r=t.isNegative();return e&&!r?-1:!e&&r?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1},L.comp=L.compare,L.negate=function(){return!this.unsigned&&this.eq(Xt)?Xt:this.not().add(Cn)},L.neg=L.negate,L.add=function(t){Kt(t)||(t=de(t));var e=this.high>>>16,r=this.high&65535,a=this.low>>>16,s=this.low&65535,o=t.high>>>16,u=t.high&65535,c=t.low>>>16,l=t.low&65535,i=0,p=0,d=0,m=0;return m+=s+l,d+=m>>>16,m&=65535,d+=a+c,p+=d>>>16,d&=65535,p+=r+u,i+=p>>>16,p&=65535,i+=e+o,i&=65535,ft(d<<16|m,i<<16|p,this.unsigned)},L.subtract=function(t){return Kt(t)||(t=de(t)),this.add(t.neg())},L.sub=L.subtract,L.multiply=function(t){if(this.isZero())return ue;if(Kt(t)||(t=de(t)),oe){var e=oe.mul(this.low,this.high,t.low,t.high);return ft(e,oe.get_high(),this.unsigned)}if(t.isZero())return ue;if(this.eq(Xt))return t.isOdd()?Xt:ue;if(t.eq(Xt))return this.isOdd()?Xt:ue;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(xc)&&t.lt(xc))return ie(this.toNumber()*t.toNumber(),this.unsigned);var r=this.high>>>16,a=this.high&65535,s=this.low>>>16,o=this.low&65535,u=t.high>>>16,c=t.high&65535,l=t.low>>>16,i=t.low&65535,p=0,d=0,m=0,f=0;return f+=o*i,m+=f>>>16,f&=65535,m+=s*i,d+=m>>>16,m&=65535,m+=o*l,d+=m>>>16,m&=65535,d+=a*i,p+=d>>>16,d&=65535,d+=s*l,p+=d>>>16,d&=65535,d+=o*c,p+=d>>>16,d&=65535,p+=r*i+a*l+s*c+o*u,p&=65535,ft(m<<16|f,p<<16|d,this.unsigned)},L.mul=L.multiply,L.divide=function(t){if(Kt(t)||(t=de(t)),t.isZero())throw Error("division by zero");if(oe){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?oe.div_u:oe.div_s)(this.low,this.high,t.low,t.high);return ft(e,oe.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?sn:ue;var r,a,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return sn;if(t.gt(this.shru(1)))return $c;s=sn}else{if(this.eq(Xt)){if(t.eq(Cn)||t.eq(Xa))return Xt;if(t.eq(Xt))return Cn;var o=this.shr(1);return r=o.div(t).shl(1),r.eq(ue)?t.isNegative()?Cn:Xa:(a=this.sub(t.mul(r)),s=r.add(a.div(t)),s)}else if(t.eq(Xt))return this.unsigned?sn:ue;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=ue}for(a=this;a.gte(t);){r=Math.max(1,Math.floor(a.toNumber()/t.toNumber()));for(var u=Math.ceil(Math.log(r)/Math.LN2),c=u<=48?1:Ur(2,u-48),l=ie(r),i=l.mul(t);i.isNegative()||i.gt(a);)r-=c,l=ie(r,this.unsigned),i=l.mul(t);l.isZero()&&(l=Cn),s=s.add(l),a=a.sub(i)}return s},L.div=L.divide,L.modulo=function(t){if(Kt(t)||(t=de(t)),oe){var e=(this.unsigned?oe.rem_u:oe.rem_s)(this.low,this.high,t.low,t.high);return ft(e,oe.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))},L.mod=L.modulo,L.rem=L.modulo,L.not=function(){return ft(~this.low,~this.high,this.unsigned)},L.and=function(t){return Kt(t)||(t=de(t)),ft(this.low&t.low,this.high&t.high,this.unsigned)},L.or=function(t){return Kt(t)||(t=de(t)),ft(this.low|t.low,this.high|t.high,this.unsigned)},L.xor=function(t){return Kt(t)||(t=de(t)),ft(this.low^t.low,this.high^t.high,this.unsigned)},L.shiftLeft=function(t){return Kt(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?ft(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):ft(0,this.low<<t-32,this.unsigned)},L.shl=L.shiftLeft,L.shiftRight=function(t){return Kt(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?ft(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):ft(this.high>>t-32,this.high>=0?0:-1,this.unsigned)},L.shr=L.shiftRight,L.shiftRightUnsigned=function(t){if(Kt(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var r=this.low;return ft(r>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?ft(e,0,this.unsigned):ft(e>>>t-32,0,this.unsigned)},L.shru=L.shiftRightUnsigned,L.shr_u=L.shiftRightUnsigned,L.toSigned=function(){return this.unsigned?ft(this.low,this.high,!1):this},L.toUnsigned=function(){return this.unsigned?this:ft(this.low,this.high,!0)},L.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()},L.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]},L.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]},ht.fromBytes=function(t,e,r){return r?ht.fromBytesLE(t,e):ht.fromBytesBE(t,e)},ht.fromBytesLE=function(t,e){return new ht(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)},ht.fromBytesBE=function(t,e){return new ht(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)};var Fc=qa(Nc),Th=Ti({__proto__:null,default:Fc},[Nc]);/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const an=Fc||Th;function jr(n){return an.fromString(n,!0,16)}const Oc=jr("c3a5c85c97cb3127"),on=jr("b492b66fbe98f273"),Bt=jr("9ae16a3b2f90404f");function Ja(n){return n.xor(n.shru(47))}function Cc(n,t,e){const r=n.slice(t,t+e);return an.fromBytes(Array.from(r),!0,!0)}function pt(n,t){return Cc(n,t,8)}function Rc(n,t){return Cc(n,t,4)}function xt(n,t){return t===0?n:n.shru(t).or(n.shl(64-t))}function ze(n,t,e=jr("9ddfea08eb382d69")){let r=n.xor(t).mul(e);r=r.xor(r.shru(47));let a=t.xor(r).mul(e);return a=a.xor(a.shru(47)),a=a.mul(e),a}function Eh(n,t,e,r,a,s){a=a.add(n),s=xt(s.add(a).add(r),21);const o=a;return a=a.add(t),a=a.add(e),s=s.add(xt(a,44)),[a.add(r),s.add(o)]}function Gr(n,t,e,r){return Eh(pt(n,t),pt(n,t+8),pt(n,t+16),pt(n,t+24),e,r)}function xh(n,t=n.length){if(t>=8){const e=Bt.add(t*2),r=pt(n,0).add(Bt),a=pt(n,t-8),s=xt(a,37).mul(e).add(r),o=xt(r,25).add(a).mul(e);return ze(s,o,e)}if(t>=4){const e=Bt.add(t*2),r=Rc(n,0);return ze(r.shl(3).add(t),Rc(n,t-4),e)}if(t>0){const e=n[0],r=n[t>>1],a=n[t-1],s=e+(r<<8),o=t+(a<<2);return Ja(Bt.mul(s).xor(Oc.mul(o))).mul(Bt)}return Bt}function $h(n,t=n.length){const e=Bt.add(t*2),r=pt(n,0).mul(on),a=pt(n,8),s=pt(n,t-8).mul(e),o=pt(n,t-16).mul(Bt);return ze(xt(r.add(a),43).add(xt(s,30)).add(o),r.add(xt(a.add(Bt),18)).add(s),e)}function Ah(n,t=n.length){const e=Bt.add(t*2),r=pt(n,0).mul(Bt),a=pt(n,8),s=pt(n,t-8).mul(e),o=pt(n,t-16).mul(Bt),u=xt(r.add(a),43).add(xt(s,30)).add(o),c=ze(u,r.add(xt(a.add(Bt),18)).add(s),e),l=pt(n,16).mul(e),i=pt(n,24),p=u.add(pt(n,t-32)).mul(e),d=c.add(pt(n,t-24)).mul(e);return ze(xt(l.add(i),43).add(xt(p,30)).add(d),l.add(xt(i.add(r),18)).add(p),e)}function Dh(n,t=n.length){const e=an.fromNumber(81,!0);if(t<=32)return t<=16?xh(n,t):$h(n,t);if(t<=64)return Ah(n,t);let r=e,a=e.mul(on).add(113),s=Ja(a.mul(Bt).add(113)).mul(Bt),o=[an.UZERO,an.UZERO],u=[an.UZERO,an.UZERO];r=r.mul(Bt).add(pt(n,0));let c=0;const l=(t-1>>6)*64,i=l+(t-1&63)-63;do r=xt(r.add(a).add(o[0]).add(pt(n,c+8)),37).mul(on),a=xt(a.add(o[1]).add(pt(n,c+48)),42).mul(on),r=r.xor(u[1]),a=a.add(o[0]).add(pt(n,c+40)),s=xt(s.add(u[0]),33).mul(on),o=Gr(n,c,o[1].mul(on),r.add(u[0])),u=Gr(n,c+32,s.add(u[1]),a.add(pt(n,c+16))),[s,r]=[r,s],c+=64;while(c!==l);const p=on.add(s.and(255).shl(1));return c=i,u[0]=u[0].add(t-1&63),o[0]=o[0].add(u[0]),u[0]=u[0].add(o[0]),r=xt(r.add(a).add(o[0]).add(pt(n,c+8)),37).mul(p),a=xt(a.add(o[1]).add(pt(n,c+48)),42).mul(p),r=r.xor(u[1].mul(9)),a=a.add(o[0].mul(9).add(pt(n,c+40))),s=xt(s.add(u[0]),33).mul(p),o=Gr(n,c,o[1].mul(p),r.add(u[0])),u=Gr(n,c+32,s.add(u[1]),a.add(pt(n,c+16))),[s,r]=[r,s],ze(ze(o[0],u[0],p).add(Ja(a).mul(Oc)).add(s),ze(o[1],u[1],p).add(r),p)}/**
 * @license
 * Copyright 2017 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Fh(n,t){return n instanceof Float32Array&&t==="float32"||n instanceof Int32Array&&t==="int32"||n instanceof Uint8Array&&t==="bool"}function Mc(n,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(n)&&(n=cr(n)),Z().getBool("DEBUG")&&Um(n,t),Fh(n,t))return n;if(t==null||t==="float32"||t==="complex64")return new Float32Array(n);if(t==="int32")return new Int32Array(n);if(t==="bool"){const e=new Uint8Array(n.length);for(let r=0;r<e.length;++r)Math.round(n[r])!==0&&(e[r]=1);return e}else throw new Error(`Unknown data type ${t}`)}function Rn(){return Z().platform.now()}function Oh(n,t){return Z().platform.fetch(n,t)}function ur(n,t="utf-8"){return t=t||"utf-8",Z().platform.encode(n,t)}function Ya(n,t="utf-8"){return t=t||"utf-8",Z().platform.decode(n,t)}function ce(n){return Z().platform.isTypedArray!=null?Z().platform.isTypedArray(n):Ic(n)}function cr(n,t=[],e=!1){if(t==null&&(t=[]),typeof n=="boolean"||typeof n=="number"||typeof n=="string"||nn(n)||n==null||ce(n)&&e)t.push(n);else if(Array.isArray(n)||ce(n))for(let r=0;r<n.length;++r)cr(n[r],t,e);else{let r=-1;for(const a of Object.keys(n))/^([1-9]+[0-9]*|0)$/.test(a)&&(r=Math.max(r,Number(a)));for(let a=0;a<=r;a++)cr(n[a],t,e)}return t}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class Ch{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new Mh)}profileKernel(t,e,r){let a;const s=()=>{a=r()};let o;const u=Rn();if(this.backendTimer.timerAvailable())o=this.backendTimer.time(s);else{s();for(const l of a)l.dataSync();o=Promise.resolve({kernelMs:Rn()-u})}if(Z().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let l=0;l<a.length;l++){const i=a[l];i.data().then(p=>{Rh(p,i.dtype,t)})}return{kernelName:t,outputs:a,inputs:e,timeMs:o.then(l=>l.kernelMs),extraInfo:o.then(l=>l.getExtraProfileInfo!=null?l.getExtraProfileInfo():"")}}logKernelProfile(t){const{kernelName:e,outputs:r,timeMs:a,inputs:s,extraInfo:o}=t;r.forEach(u=>{Promise.all([u.data(),a,o]).then(c=>{this.logger.logKernelProfile(e,u,c[0],c[1],s,c[2])})})}}function Rh(n,t,e){if(t!=="float32")return!1;for(let r=0;r<n.length;r++){const a=n[r];if(isNaN(a)||!isFinite(a))return console.warn(`Found ${a} in the result of '${e}'`),!0}return!1}class Mh{logKernelProfile(t,e,r,a,s,o){const u=typeof a=="number"?Pr(`${a}ms`,9):a.error,c=Pr(t,25),l=e.rank,i=e.size,p=Pr(e.shape.toString(),14);let d="";for(const m in s){const f=s[m];if(f!=null){const g=f.shape||e.shape,y=g.length;d+=`${m}: ${y}D ${y>0?g:""} `}}console.log(`%c${c}	%c${u}	%c${l}D ${p}	%c${i}	%c${d}	%c${o}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}}/**
 * @license
 * Copyright 2017 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Bh(n,t,e){const r={},a={};for(let c=0;c<t.length;c++)r[t[c].id]=!0;for(let c=0;c<n.length;c++){const l=n[c],i=l.inputs;for(const p in i){const d=i[p];let m=!1;for(let f=0;f<t.length;f++)if(r[d.id]){l.outputs.forEach(g=>r[g.id]=!0),m=!0,a[l.id]=!0;break}if(m)break}}const s={};s[e.id]=!0;const o={};for(let c=n.length-1;c>=0;c--){const l=n[c],i=l.inputs;for(let p=0;p<l.outputs.length;p++)if(s[l.outputs[p].id]){for(const d in i)s[i[d].id]=!0,o[l.id]=!0;break}}const u=[];for(let c=0;c<n.length;c++){const l=n[c];if(a[l.id]&&o[l.id]){const i={};for(const d in l.inputs){const m=l.inputs[d];r[m.id]&&(i[d]=m)}const p=Object.assign({},l);p.inputs=i,p.outputs=l.outputs,u.push(p)}}return u}function Ph(n,t,e,r){for(let a=t.length-1;a>=0;a--){const s=t[a],o=[];if(s.outputs.forEach(c=>{const l=n[c.id];l!=null?o.push(l):o.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);const u=s.gradient(o);for(const c in s.inputs){if(!(c in u))throw new Error(`Cannot backprop through input ${c}. Available gradients found: ${Object.keys(u)}.`);const l=e(()=>u[c]());if(l.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${c} must have 'float32' dtype, but has '${l.dtype}'`);const i=s.inputs[c];if(!ke(l.shape,i.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${c}' has shape '${l.shape}', which does not match the shape of the input '${i.shape}'`);if(n[i.id]==null)n[i.id]=l;else{const p=n[i.id];n[i.id]=r(p,l),p.dispose()}}}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Bc=20,lr=3,Za=7;function Lh(n,t,e,r){const a=$t(t),s=Wh(n,t,e,a),o=t.length,u=qr(n,t,e,a,s),c=["Tensor"];return r&&(c.push(`  dtype: ${e}`),c.push(`  rank: ${o}`),c.push(`  shape: [${t}]`),c.push("  values:")),c.push(u.map(l=>"    "+l).join(`
`)),c.join(`
`)}function Wh(n,t,e,r){const a=P(t),s=r[r.length-1],o=new Array(s).fill(0),u=t.length,c=e==="complex64"?dr(n):n;if(u>1)for(let l=0;l<a/s;l++){const i=l*s;for(let p=0;p<s;p++)o[p]=Math.max(o[p],pr(c[i+p],0,e).length)}return o}function pr(n,t,e){let r;return Array.isArray(n)?r=`${parseFloat(n[0].toFixed(Za))} + ${parseFloat(n[1].toFixed(Za))}j`:Vs(n)?r=`'${n}'`:e==="bool"?r=Pc(n):r=parseFloat(n.toFixed(Za)).toString(),Pr(r,t)}function Pc(n){return n===0?"false":"true"}function qr(n,t,e,r,a,s=!0){const o=e==="complex64"?2:1,u=t[0],c=t.length;if(c===0){if(e==="complex64"){const g=dr(n);return[pr(g[0],0,e)]}return e==="bool"?[Pc(n[0])]:[n[0].toString()]}if(c===1){if(u>Bc){const y=lr*o;let _=Array.from(n.slice(0,y)),S=Array.from(n.slice((u-lr)*o,u*o));return e==="complex64"&&(_=dr(_),S=dr(S)),["["+_.map((I,T)=>pr(I,a[T],e)).join(", ")+", ..., "+S.map((I,T)=>pr(I,a[u-lr+T],e)).join(", ")+"]"]}return["["+(e==="complex64"?dr(n):Array.from(n)).map((y,_)=>pr(y,a[_],e)).join(", ")+"]"]}const l=t.slice(1),i=r.slice(1),p=r[0]*o,d=[];if(u>Bc){for(let g=0;g<lr;g++){const y=g*p,_=y+p;d.push(...qr(n.slice(y,_),l,e,i,a,!1))}d.push("...");for(let g=u-lr;g<u;g++){const y=g*p,_=y+p;d.push(...qr(n.slice(y,_),l,e,i,a,g===u-1))}}else for(let g=0;g<u;g++){const y=g*p,_=y+p;d.push(...qr(n.slice(y,_),l,e,i,a,g===u-1))}const m=c===2?",":"";d[0]="["+(u>0?d[0]+m:"");for(let g=1;g<d.length-1;g++)d[g]=" "+d[g]+m;let f=`,
`;for(let g=2;g<c;g++)f+=`
`;return d[d.length-1]=" "+d[d.length-1]+"]"+(s?"":f),d}function dr(n){const t=[];for(let e=0;e<n.length;e+=2)t.push([n[e],n[e+1]]);return t}/**
 * @license
 * Copyright 2017 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class mr{constructor(t,e,r){if(this.dtype=e,this.shape=t.slice(),this.size=P(t),r!=null){const a=r.length;w(a===this.size,()=>`Length of values '${a}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=r||Dn(e,this.size),this.strides=$t(t)}set(t,...e){e.length===0&&(e=[0]),w(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);const r=this.locToIndex(e);this.values[r]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(const a of t){if(a<0||a>=this.shape[e]){const s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let r=t[t.length-1];for(let a=0;a<t.length-1;++a)r+=this.strides[a]*t[a];return this.values[r]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let r=0;r<t.length-1;++r)e+=this.strides[r]*t[r];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];const e=new Array(this.shape.length);for(let r=0;r<e.length-1;++r)e[r]=Math.floor(t/this.strides[r]),t-=e[r]*this.strides[r];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return me().makeTensor(this.values,this.shape,this.dtype)}}let me=null,Mn=null;function zh(n){me=n}function Vh(n){Mn=n}class Pt{constructor(t,e,r,a){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=P(t),this.strides=$t(t),this.dataId=r,this.id=a,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){const t=await this.data();return Mn.buffer(this.shape,this.dtype,t)}bufferSync(){return Mn.buffer(this.shape,this.dtype,this.dataSync())}async array(){const t=await this.data();return Us(this.shape,t,this.dtype==="complex64")}arraySync(){return Us(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();const t=me().read(this.dataId);if(this.dtype==="string"){const e=await t;try{return e.map(r=>Ya(r))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),me().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();const t=me().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>Ya(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();const t=await me().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),me().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return Mn.print(this,t)}clone(){return this.throwIfDisposed(),Mn.clone(this)}toString(t=!1){const e=this.dataSync();return Lh(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),Mn.cast(this,t)}variable(t=!0,e,r){return this.throwIfDisposed(),me().makeVariable(this,t,e,r)}}Object.defineProperty(Pt,Symbol.hasInstance,{value:n=>!!n&&n.data!=null&&n.dataSync!=null&&n.throwIfDisposed!=null});function Lc(){return Gs("Tensor",()=>Pt)}Lc();class Kr extends Pt{constructor(t,e,r,a){super(t.shape,t.dtype,t.dataId,a),this.trainable=e,this.name=r}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!ke(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);me().disposeTensor(this),this.dataId=t.dataId,me().incRef(this,null)}dispose(){me().disposeVariable(this),this.isDisposedInternal=!0}}Object.defineProperty(Kr,Symbol.hasInstance,{value:n=>n instanceof Pt&&n.assign!=null&&n.assign instanceof Function});/**
 * @license
 * Copyright 2017 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var Wc;(function(n){n.R0="R0",n.R1="R1",n.R2="R2",n.R3="R3",n.R4="R4",n.R5="R5",n.R6="R6"})(Wc||(Wc={}));var Qa;(function(n){n.float32="float32",n.int32="int32",n.bool="int32",n.complex64="complex64"})(Qa||(Qa={}));var to;(function(n){n.float32="float32",n.int32="int32",n.bool="bool",n.complex64="complex64"})(to||(to={}));var eo;(function(n){n.float32="float32",n.int32="float32",n.bool="float32",n.complex64="complex64"})(eo||(eo={}));var no;(function(n){n.float32="complex64",n.int32="complex64",n.bool="complex64",n.complex64="complex64"})(no||(no={}));const Hh={float32:eo,int32:Qa,bool:to,complex64:no};function Uh(n,t){if(n==="string"||t==="string"){if(n==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${n} with ${t}`)}return Hh[n][t]}function zc(n){return n!=null&&typeof n=="object"&&"texture"in n&&n.texture instanceof WebGLTexture}function Vc(n){return typeof GPUBuffer<"u"&&n!=null&&typeof n=="object"&&"buffer"in n&&n.buffer instanceof GPUBuffer}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function It(n,t){if(n.dtype===t.dtype)return[n,t];const e=Uh(n.dtype,t.dtype);return[n.cast(e),t.cast(e)]}function jh(n,t){w(n.dtype===t.dtype,()=>`The dtypes of the first(${n.dtype}) and second(${t.dtype}) input must match`)}function Hc(n){const t=[];return Uc(n,t,new Set),t}function Uc(n,t,e){if(n==null)return;if(n instanceof Pt){t.push(n);return}if(!Gh(n))return;const r=n;for(const a in r){const s=r[a];e.has(s)||(e.add(s),Uc(s,t,e))}}function Gh(n){return Array.isArray(n)||typeof n=="object"}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ro(n){return n.kernelName!=null}class jc{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(const t in this.registeredVariables)this.registeredVariables[t].dispose()}}class Bn{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new jc}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;const t=this.getSortedBackends();for(let e=0;e<t.length;e++){const r=t[e];if(await this.initializeBackend(r).success){await this.setBackend(r);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){const{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){const{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,r=1){return t in this.registryFactory?(Fn(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:r},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;const{success:e,asyncInit:r}=this.initializeBackend(t);if(!(r?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new Ch(this.backendInstance),!0}setupRegisteredKernels(){wc(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){wc(t).forEach(r=>{r.disposeFunc!=null&&r.disposeFunc(this.registry[t])})}initializeBackend(t){const e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{const r=e.factory();if(r&&!(r instanceof Ei)&&typeof r.then=="function"){const a=++this.pendingBackendInitId,s=r.then(o=>a<this.pendingBackendInitId?!1:(this.registry[t]=o,this.pendingBackendInit=null,!0)).catch(o=>(a<this.pendingBackendInitId||(this.pendingBackendInit=null,Fn(`Initialization of backend ${t} failed`),Fn(o.stack||o.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=r,{success:!0,asyncInit:!1}}catch(r){return Fn(`Initialization of backend ${t} failed`),Fn(r.stack||r.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){const t=this.getSortedBackends();for(let e=0;e<t.length;e++){const r=t[e],{success:a,asyncInit:s}=this.initializeBackend(r);if(s||a)return{name:r,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){const r=this.state.tensorInfo.get(e),a=r.backend,s=this.readSync(e),o=a.refCount(e);a.disposeData(e,!0),r.backend=t,t.move(e,s,r.shape,r.dtype,o),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let r=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");r=t}let a;return this.scopedRun(()=>this.startScope(r),()=>this.endScope(a),()=>(a=e(),a instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),a))}scopedRun(t,e,r){t();try{const a=r();return e(),a}catch(a){throw e(),a}}nextTensorId(){return Bn.nextTensorId++}nextVariableId(){return Bn.nextVariableId++}clone(t){const e=v.runKernel(fa,{x:t}),r={x:t},a=o=>({x:()=>{const u="float32",c={x:o},l={dtype:u};return v.runKernel(ta,c,l)}}),s=[];return this.addTapeNode(this.state.activeScope.name,r,[e],a,s,{}),e}runKernel(t,e,r){if(this.backendName==null&&this.backend,!(yc(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:r})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,r){const a=this.backend.numDataIds();let s=0;r.forEach(c=>{s+=c.dtype==="complex64"?3:1});const o=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],u=a-e-s-o;if(u>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${u} data ids) after running '${t}'`)}runKernelFunc(t){let e,r=[];const a=this.isTapeOn(),s=this.state.numBytes,o=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let u;this.backendName==null&&this.backend;let c;const l=ro(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(ro(t)){const{kernelName:f,inputs:g,attrs:y}=t;this.backendName==null&&this.backend;const _=yc(f,this.backendName);w(_!=null,()=>`Cannot find registered kernel '${f}' for backend '${this.backendName}'`),u=()=>{const S=this.backend.numDataIds();c=_.kernelFunc({inputs:g,attrs:y,backend:this.backend});const I=Array.isArray(c)?c:[c];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(f,S,I);const T=I.map(x=>x.rank!=null?x:this.makeTensorFromTensorInfo(x));if(a){const x=this.getTensorsForGradient(f,g,T);r=this.saveTensorsForBackwardMode(x)}return T}}else{const{forwardFunc:f}=t,g=y=>{a&&(r=y.map(_=>this.keep(this.clone(_))))};u=()=>{const y=this.backend.numDataIds();c=this.tidy(()=>f(this.backend,g));const _=Array.isArray(c)?c:[c];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(l,y,_),_}}const{inputs:i,attrs:p}=t,d=ro(t)?null:t.backwardsFunc;let m;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=u():(m=this.profiler.profileKernel(l,i,()=>u()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(m),e=m.outputs)}),a&&this.addTapeNode(l,i,e,d,r,p),this.state.profiling&&this.state.activeProfile.kernels.push({name:l,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-o,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(i).map(f=>i[f]!=null?i[f].shape:null),outputShapes:e.map(f=>f.shape),kernelTimeMs:m.timeMs,extraInfo:m.extraInfo}),Array.isArray(c)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(r=>this.keep(this.clone(r)))}getTensorsForGradient(t,e,r){const a=bc(t);if(a!=null){const s=a.inputsToSave||[],o=a.outputsToSave||[];let u;a.saveAllInputs?(w(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),u=Object.keys(e).map(l=>e[l])):u=s.map(l=>e[l]);const c=r.filter((l,i)=>o[i]);return u.concat(c)}return[]}makeTensor(t,e,r,a){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");r=r||"float32",a=a||this.backend;let s=t;r==="string"&&Vs(t[0])&&(s=t.map(c=>ur(c)));const o=a.write(s,e,r),u=new Pt(e,r,o,this.nextTensorId());if(this.trackTensor(u,a),r==="string"){const c=this.state.tensorInfo.get(o),l=Gm(s);this.state.numBytes+=l-c.bytes,c.bytes=l}return u}makeTensorFromDataId(t,e,r,a){r=r||"float32";const s={dataId:t,shape:e,dtype:r};return this.makeTensorFromTensorInfo(s,a)}makeTensorFromTensorInfo(t,e){const{dataId:r,shape:a,dtype:s}=t,o=new Pt(a,s,r,this.nextTensorId());return this.trackTensor(o,e),o}makeVariable(t,e=!0,r,a){r=r||this.nextVariableId().toString(),a!=null&&a!==t.dtype&&(t=t.cast(a));const s=new Kr(t,e,r,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let r=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(r=t.size*sr(t.dtype)),this.state.numBytes+=r,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:r})),t instanceof Kr||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;const e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){const r=t.size*sr(t.dtype);this.state.numBytes-=r}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(const t in this.state.registeredVariables){const e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){const t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;const e=this.state.numBytes,r=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(a=>a.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-r;for(const a of this.state.activeProfile.kernels)a.kernelTimeMs=await a.kernelTimeMs,a.extraInfo=await a.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,r,a,s,o){const u={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:r,saved:s},c=bc(t);c!=null&&(a=c.gradFunc),a!=null&&(u.gradient=l=>(l=l.map((i,p)=>{if(i==null){const d=r[p],m=or(d.size,d.dtype);return this.makeTensor(m,d.shape,d.dtype)}return i}),a(l.length>1?l:l[0],s,o))),this.state.activeTape.push(u)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){const e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){const e=Hc(t),r=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){const o=this.state.activeScope.track[s];!o.kept&&!r.has(o.id)&&o.dispose()}const a=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===a.id&&this.track(s)})}gradients(t,e,r,a=!1){if(w(e.length>0,()=>"gradients() received an empty list of xs."),r!=null&&r.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${r.dtype}'`);const s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));w(s instanceof Pt,()=>"The result y returned by f() must be a tensor.");const o=Bh(this.state.activeTape,e,s);if(!a&&o.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{const u={};u[s.id]=r??qh(s.shape),Ph(u,o,l=>this.tidy(l),Kh);const c=e.map(l=>u[l.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(l=>{for(const i of l.saved)i.dispose()}),this.state.activeTape=null),{value:s,grads:c}})}customGrad(t){return w(Hs(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{w(e.every(u=>u instanceof Pt),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let r;const a={};e.forEach((u,c)=>{a[c]=u});const s=(u,c)=>(r=t(...e,c),w(r.value instanceof Pt,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),w(Hs(r.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),r.value),o=(u,c)=>{const l=r.gradFunc(u,c),i=Array.isArray(l)?l:[l];w(i.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),w(i.every(d=>d instanceof Pt),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");const p={};return i.forEach((d,m)=>{p[m]=()=>d}),p};return this.runKernelFunc({forwardFunc:s,backwardsFunc:o,inputs:a})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){const e=Rn(),r=await this.backend.time(t);return r.wallMs=Rn()-e,r}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new jc;for(const t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}}Bn.nextTensorId=0,Bn.nextVariableId=0;function qh(n){const t=$i(P(n),"float32");return v.makeTensor(t,n,"float32")}function Gc(){const n=Fi();if(n._tfengine==null){const t=new Xm(n);n._tfengine=new Bn(t)}return Qm(n._tfengine.ENV),zh(()=>n._tfengine),n._tfengine}const v=Gc();function Kh(n,t){const e={a:n,b:t};return v.runKernel(qs,e)}/**
 * @license
 * Copyright 2017 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Xh(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ht=Z();Ht.registerFlag("DEBUG",()=>!1,n=>{n&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")}),Ht.registerFlag("IS_BROWSER",()=>Xh()),Ht.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u"),Ht.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor)),Ht.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor)),Ht.registerFlag("PROD",()=>!1),Ht.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>Ht.getBool("DEBUG")),Ht.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0),Ht.registerFlag("IS_TEST",()=>!1),Ht.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>Ht.getBool("DEBUG")),Ht.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1),Ht.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1),Ht.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ve(n,t){let e=n;if(ce(n))return t==="string"?[]:[n.length];if(zc(n)){const a=n.channels||"RGBA";return[n.height,n.width*a.length]}else if(Vc(n))return[n.buffer.size/(t==null?4:sr(t))];if(!Array.isArray(n))return[];const r=[];for(;Array.isArray(e)||ce(e)&&t!=="string";)r.push(e.length),e=e[0];return Array.isArray(n)&&Z().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&qc(n,r,[]),r}function qc(n,t,e){if(e=e||[],!Array.isArray(n)&&!ce(n)){w(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}w(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${n.length} elements`),w(n.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${n.length} elements`);const r=t.slice(1);for(let a=0;a<n.length;++a)qc(n[a],r,e.concat(a))}function Kc(n,t,e,r){if(n!=="string_or_numeric"){if(n==null)throw new Error("Expected dtype cannot be null.");if(n!=="numeric"&&n!==t||n==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${r}' must be ${n} tensor, but got ${t} tensor`)}}function b(n,t,e,r="numeric"){if(n instanceof Lc())return Kc(r,n.dtype,t,e),n;let a=ar(n);if(a!=="string"&&["bool","int32","float32"].indexOf(r)>=0&&(a=r),Kc(r,a,t,e),n==null||!ce(n)&&!Array.isArray(n)&&typeof n!="number"&&typeof n!="boolean"&&typeof n!="string"){const c=n==null?"null":n.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${c}'`)}const s=Ve(n,a);!ce(n)&&!Array.isArray(n)&&(n=[n]);const u=a!=="string"?Mc(n,a):cr(n,[],!0);return v.makeTensor(u,s,a)}function Xr(n,t,e,r="numeric"){if(!Array.isArray(n))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return n.map((s,o)=>b(s,`${t}[${o}]`,e,r))}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Xc="__op";function k(n){const t=Object.keys(n);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0];const r=n[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+Xc;const a=(...s)=>{v.startScope(e);try{const o=r(...s);return nn(o)&&console.error("Cannot return a Promise inside of tidy."),v.endScope(o),o}catch(o){throw v.endScope(null),o}};return Object.defineProperty(a,"name",{value:e,configurable:!0}),a}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Jh(n,t){const e=b(n,"real","complex"),r=b(t,"imag","complex");te(e.shape,r.shape,`real and imag shapes, ${e.shape} and ${r.shape}, must match in call to tf.complex().`);const a={real:e,imag:r};return v.runKernel(rh,a)}const He=k({complex_:Jh});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ue(n,t,e,r){if(r==null)r=ar(n);else if(r==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(Vc(n)||zc(n)){if(r!=="float32"&&r!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${r}.`);return v.backend.createTensorFromGPUData(n,t||e,r)}if(!ce(n)&&!Array.isArray(n)&&typeof n!="number"&&typeof n!="boolean"&&typeof n!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){ee(t);const a=P(t),s=P(e);w(a===s,()=>`Based on the provided shape, [${t}], the tensor should have ${a} values but has ${s}`);for(let o=0;o<e.length;++o){const u=e[o],c=o===e.length-1?u!==P(t.slice(o)):!0;w(e[o]===t[o]||!c,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!ce(n)&&!Array.isArray(n)&&(n=[n]),t=t||e,n=r!=="string"?Mc(n,r):cr(n,[],!0),v.makeTensor(n,t,r)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function he(n,t,e){const r=Ve(n,e);return Ue(n,t,r,e)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const un={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};class fe{static join(t){return new fe(t).slice()}constructor(t){if(this.shards=[],this.previousShardIndex=0,t==null||(t instanceof Array||(t=[t]),t=t.map(r=>ce(r)?r.buffer:r),t.length===0))return;this.bufferUniformSize=t[0].byteLength;let e=0;for(let r=0;r<t.length;r++){const a=t[r];r!==t.length-1&&a.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);const s=e+a.byteLength;this.shards.push({buffer:a,start:e,end:s}),e=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(t=0,e=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(t=isNaN(Number(t))?0:t,e=isNaN(Number(e))?0:e,t=Math.max(0,t),e=Math.min(this.byteLength,e),e<=t)return new ArrayBuffer(0);const r=this.findShardForByte(t);if(r===-1)throw new Error(`Could not find start shard for byte ${t}`);const a=e-t,s=new ArrayBuffer(a),o=new Uint8Array(s);let u=0;for(let c=r;c<this.shards.length;c++){const l=this.shards[c],p=t+u-l.start,d=u,f=Math.min(e,l.end)-l.start,g=new Uint8Array(l.buffer,p,f-p);if(o.set(g,d),u+=g.length,e<l.end)break}return s}findShardForByte(t){if(this.shards.length===0||t<0||t>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(t/this.bufferUniformSize),this.previousShardIndex;function e(a){return t<a.start?-1:t>=a.end?1:0}if(e(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;const r=Yh(this.shards,e);return r===-1?-1:(this.previousShardIndex=r,this.previousShardIndex)}}function Yh(n,t){let e=0,r=n.length;for(;e<=r;){const a=Math.floor((r-e)/2)+e,s=t(n[a]);if(s===0)return a;s<0?r=a:e=a+1}return-1}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Zh(){return v}function ct(n,t){return v.tidy(n,t)}function Ut(n){Hc(n).forEach(e=>e.dispose())}function Ie(n){return v.keep(n)}function Qh(n){return v.setBackend(n)}function tf(){return v.backendName}function ef(n,t,e=1){return v.registerBackend(n,t,e)}function nf(){return v.backend}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const je=4;async function rf(n,t){const e=[],r=[],a=Array.isArray(n)?n.map(o=>o.name):Object.keys(n);for(let o=0;o<a.length;++o){const u=a[o],c=Array.isArray(n)?n[o].tensor:n[u];if(c.dtype!=="float32"&&c.dtype!=="int32"&&c.dtype!=="bool"&&c.dtype!=="string"&&c.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${u}': ${c.dtype}`);const l={name:u,shape:c.shape,dtype:c.dtype};if(c.dtype==="string"){const i=new Promise(async p=>{const d=await c.bytes(),m=d.reduce((y,_)=>y+_.length,0)+je*d.length,f=new Uint8Array(m);let g=0;for(let y=0;y<d.length;y++){const _=d[y],S=new Uint8Array(new Uint32Array([_.length]).buffer);f.set(S,g),g+=je,f.set(_,g),g+=_.length}p(f)});r.push(i)}else r.push(c.data());t!=null&&(l.group=t),e.push(l)}const s=await Promise.all(r);return{data:of(s),specs:e}}function Jc(n,t){const e=new fe(n),r={};let a=0;for(const s of t){const o=sf(s,(u,c)=>e.slice(a+u,a+c));r[s.name]=Yc(s,e.slice(a,a+o)),a+=o}return r}function sf(n,t){const e=P(n.shape);let r;if("quantization"in n){const a=n.quantization;r=un[a.dtype]}else if(n.dtype==="string"){let a=0;for(let s=0;s<e;s++)a+=je+new Uint32Array(t(a,a+je))[0];return a}else r=un[n.dtype];return e*r}async function af(n,t){const e=P(n.shape);let r;if("quantization"in n){const a=n.quantization;r=un[a.dtype]}else if(n.dtype==="string"){let a=0;for(let s=0;s<e;s++)a+=je+new Uint32Array(await t(a,a+je))[0];return a}else r=un[n.dtype];return e*r}function Yc(n,t){const e=n.name,r=n.dtype,a=n.shape,s=P(a);let o,u=0;if("quantization"in n){const c=n.quantization;if(c.dtype==="uint8"||c.dtype==="uint16"){if(!("min"in c&&"scale"in c))throw new Error(`Weight ${n.name} with quantization ${c.dtype} doesn't have corresponding metadata min and scale.`)}else if(c.dtype==="float16"){if(r!=="float32")throw new Error(`Weight ${n.name} is quantized with ${c.dtype} which only supports weights of type float32 not ${r}.`)}else throw new Error(`Weight ${n.name} has unknown quantization dtype ${c.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);const l=un[c.dtype],i=c.dtype==="uint8"?new Uint8Array(t):new Uint16Array(t);if(r==="float32")if(c.dtype==="uint8"||c.dtype==="uint16"){o=new Float32Array(i.length);for(let p=0;p<i.length;p++){const d=i[p];o[p]=d*c.scale+c.min}}else if(c.dtype==="float16")o=hf()(i);else throw new Error(`Unsupported quantization type ${c.dtype} for weight type float32.`);else if(r==="int32"){if(c.dtype!=="uint8"&&c.dtype!=="uint16")throw new Error(`Unsupported quantization type ${c.dtype} for weight type int32.`);o=new Int32Array(i.length);for(let p=0;p<i.length;p++){const d=i[p];o[p]=Math.round(d*c.scale+c.min)}}else throw new Error(`Unsupported dtype in weight '${e}': ${r}`);u+=s*l}else if(r==="string"){const c=P(n.shape);o=[];for(let l=0;l<c;l++){const i=new Uint32Array(t.slice(u,u+je))[0];u+=je;const p=new Uint8Array(t.slice(u,u+i));o.push(p),u+=i}}else{const c=un[r];if(r==="float32")o=new Float32Array(t);else if(r==="int32")o=new Int32Array(t);else if(r==="bool")o=new Uint8Array(t);else if(r==="complex64"){o=new Float32Array(t);const l=new Float32Array(o.length/2),i=new Float32Array(o.length/2);for(let f=0;f<l.length;f++)l[f]=o[f*2],i[f]=o[f*2+1];const p=he(l,a,"float32"),d=he(i,a,"float32"),m=He(p,d);return p.dispose(),d.dispose(),m}else throw new Error(`Unsupported dtype in weight '${e}': ${r}`);u+=s*c}return he(o,a,r)}async function Zc(n,t,e){let r=new Uint8Array(t);for(;r.byteLength<e;){const{done:a,value:s}=await n.read();if(a&&s==null){const u=e-r.byteLength;throw new Error(`Reader is done but ${u} bytes are still expected`)}const o=new Uint8Array(r.length+s.byteLength);o.set(r,0),o.set(new Uint8Array(s),r.length),r=o}return r.buffer}async function Qc(n,t){const e={},r=n.getReader();let a=new ArrayBuffer(0);for(const s of t){const o=await af(s,async(l,i)=>(a=await Zc(r,a,i),a.slice(l,i)));a=await Zc(r,a,o);const u=a.slice(0,o);a=a.slice(o);const c=Yc(s,u);if(e[s.name]=c,tf()==="webgpu"){const l=nf();"uploadToGPU"in l&&P(c.shape)>=Z().get("WEBGPU_CPU_HANDOFF_SIZE_THRESHOLD")&&l.uploadToGPU(c.dataId)}}return e}function of(n){if(n===null)throw new Error(`Invalid input value: ${JSON.stringify(n)}`);let t=0;const e=[];n.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});const r=new Uint8Array(t);let a=0;return e.forEach(s=>{r.set(new Uint8Array(s.buffer),a),a+=s.byteLength}),r.buffer}const so=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function tl(n){return so?Buffer.byteLength(n,"utf8"):new Blob([n]).size}function uf(n){if(so)return Buffer.from(n).toString("base64");const t=new Uint8Array(n);let e="";for(let r=0,a=t.length;r<a;r++)e+=String.fromCharCode(t[r]);return btoa(e)}function cf(n){if(so){const r=Buffer.from(n,"base64");return r.buffer.slice(r.byteOffset,r.byteOffset+r.byteLength)}const t=atob(n),e=new Uint8Array(t.length);for(let r=0;r<t.length;++r)e.set([t.charCodeAt(r)],r);return e.buffer}function lf(n){return fe.join(n)}function el(n){const t="/";for(n=n.trim();n.endsWith(t);)n=n.slice(0,n.length-1);const e=n.split(t);return e[e.length-1]}function nl(n,t){const e={modelTopology:n.modelTopology,format:n.format,generatedBy:n.generatedBy,convertedBy:n.convertedBy,weightsManifest:t};return n.signature!=null&&(e.signature=n.signature),n.userDefinedMetadata!=null&&(e.userDefinedMetadata=n.userDefinedMetadata),n.modelInitializer!=null&&(e.modelInitializer=n.modelInitializer),n.initializerSignature!=null&&(e.initializerSignature=n.initializerSignature),n.trainingConfig!=null&&(e.trainingConfig=n.trainingConfig),e}function rl(n,t,e){const r={modelTopology:n.modelTopology,format:n.format,generatedBy:n.generatedBy,convertedBy:n.convertedBy};if(n.trainingConfig!=null&&(r.trainingConfig=n.trainingConfig),n.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");r.weightSpecs=t,r.weightData=e}return n.signature!=null&&(r.signature=n.signature),n.userDefinedMetadata!=null&&(r.userDefinedMetadata=n.userDefinedMetadata),n.modelInitializer!=null&&(r.modelInitializer=n.modelInitializer),n.initializerSignature!=null&&(r.initializerSignature=n.initializerSignature),r}async function ao(n,t){let e,r;return n.weightsManifest!=null&&([e,r]=await t(n.weightsManifest)),rl(n,e,r)}function hr(n){if(n.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:n.modelTopology==null?0:tl(JSON.stringify(n.modelTopology)),weightSpecsBytes:n.weightSpecs==null?0:tl(JSON.stringify(n.weightSpecs)),weightDataBytes:n.weightData==null?0:new fe(n.weightData).byteLength}}function oo(n){const t=[];for(const e of n)t.push(...e.weights);return t}function pf(){const n=e=>{let r=e<<13,a=0;for(;!(r&8388608);)a-=8388608,r<<=1;return r&=-8388609,a+=947912704,r|a},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=n(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function df(){const n=new Uint32Array(64);n[0]=0,n[31]=1199570944,n[32]=2147483648,n[63]=3347054592;for(let t=1;t<31;t++)n[t]=t<<23;for(let t=33;t<63;t++)n[t]=2147483648+(t-32<<23);return n}function mf(){const n=new Uint32Array(64);for(let t=0;t<64;t++)n[t]=1024;return n[0]=n[32]=0,n}function hf(){const n=pf(),t=df(),e=mf();return r=>{const a=new ArrayBuffer(4*r.length),s=new Uint32Array(a);for(let o=0;o<r.length;o++){const u=r[o],c=n[e[u>>10]+(u&1023)]+t[u>>10];s[o]=c}return new Float32Array(a)}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class wt{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return wt.instance==null&&(wt.instance=new wt),wt.instance}static registerSaveRouter(t){wt.getInstance().saveRouters.push(t)}static registerLoadRouter(t){wt.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return wt.getHandlers(t,"save")}static getLoadHandlers(t,e){return wt.getHandlers(t,"load",e)}static getHandlers(t,e,r){const a=[];return(e==="load"?wt.getInstance().loadRouters:wt.getInstance().saveRouters).forEach(o=>{const u=o(t,r);u!==null&&a.push(u)}),a}}const ff=n=>wt.registerSaveRouter(n),gf=n=>wt.registerLoadRouter(n),yf=n=>wt.getSaveHandlers(n),bf=(n,t)=>wt.getLoadHandlers(n,t);/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const io="tensorflowjs",uo=1,cn="models_store",Ge="model_info_store";function sl(){if(!Z().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");const n=typeof window>"u"?self:window,t=n.indexedDB||n.mozIndexedDB||n.webkitIndexedDB||n.msIndexedDB||n.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function co(n){const t=n.result;t.createObjectStore(cn,{keyPath:"modelPath"}),t.createObjectStore(Ge,{keyPath:"modelPath"})}class ln{constructor(t){if(this.indexedDB=sl(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((r,a)=>{const s=this.indexedDB.open(io,uo);s.onupgradeneeded=()=>co(s),s.onsuccess=()=>{const o=s.result;if(e==null){const u=o.transaction(cn,"readonly"),l=u.objectStore(cn).get(this.modelPath);l.onsuccess=()=>{if(l.result==null)return o.close(),a(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));r(l.result.modelArtifacts)},l.onerror=i=>(o.close(),a(l.error)),u.oncomplete=()=>o.close()}else{e.weightData=fe.join(e.weightData);const u=hr(e),c=o.transaction(Ge,"readwrite");let l=c.objectStore(Ge),i;try{i=l.put({modelPath:this.modelPath,modelArtifactsInfo:u})}catch(d){return a(d)}let p;i.onsuccess=()=>{p=o.transaction(cn,"readwrite");const d=p.objectStore(cn);let m;try{m=d.put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:u})}catch(f){return a(f)}m.onsuccess=()=>r({modelArtifactsInfo:u}),m.onerror=f=>{l=c.objectStore(Ge);const g=l.delete(this.modelPath);g.onsuccess=()=>(o.close(),a(m.error)),g.onerror=y=>(o.close(),a(m.error))}},i.onerror=d=>(o.close(),a(i.error)),c.oncomplete=()=>{p==null?o.close():p.oncomplete=()=>o.close()}}},s.onerror=o=>a(s.error)})}}ln.URL_SCHEME="indexeddb://";const al=n=>Z().getBool("IS_BROWSER")&&!Array.isArray(n)&&n.startsWith(ln.URL_SCHEME)?wf(n.slice(ln.URL_SCHEME.length)):null;wt.registerSaveRouter(al),wt.registerLoadRouter(al);function wf(n){return new ln(n)}function _f(n){return n.startsWith(ln.URL_SCHEME)?n.slice(ln.URL_SCHEME.length):n}class If{constructor(){this.indexedDB=sl()}async listModels(){return new Promise((t,e)=>{const r=this.indexedDB.open(io,uo);r.onupgradeneeded=()=>co(r),r.onsuccess=()=>{const a=r.result,s=a.transaction(Ge,"readonly"),u=s.objectStore(Ge).getAll();u.onsuccess=()=>{const c={};for(const l of u.result)c[l.modelPath]=l.modelArtifactsInfo;t(c)},u.onerror=c=>(a.close(),e(u.error)),s.oncomplete=()=>a.close()},r.onerror=a=>e(r.error)})}async removeModel(t){return t=_f(t),new Promise((e,r)=>{const a=this.indexedDB.open(io,uo);a.onupgradeneeded=()=>co(a),a.onsuccess=()=>{const s=a.result,o=s.transaction(Ge,"readwrite"),u=o.objectStore(Ge),c=u.get(t);let l;c.onsuccess=()=>{if(c.result==null)return s.close(),r(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{const i=u.delete(t),p=()=>{l=s.transaction(cn,"readwrite");const m=l.objectStore(cn).delete(t);m.onsuccess=()=>e(c.result.modelArtifactsInfo),m.onerror=f=>r(c.error)};i.onsuccess=p,i.onerror=d=>(p(),s.close(),r(c.error))}},c.onerror=i=>(s.close(),r(c.error)),o.oncomplete=()=>{l==null?s.close():l.oncomplete=()=>s.close()}},a.onerror=s=>r(a.error)})}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Te="/",Pn="tensorflowjs_models",ol="info",Nf="model_topology",Sf="weight_specs",kf="weight_data",vf="model_metadata";function il(n){return{info:[Pn,n,ol].join(Te),topology:[Pn,n,Nf].join(Te),weightSpecs:[Pn,n,Sf].join(Te),weightData:[Pn,n,kf].join(Te),modelMetadata:[Pn,n,vf].join(Te)}}function ul(n){for(const t of Object.values(n))window.localStorage.removeItem(t)}function Tf(n){const t=n.split(Te);if(t.length<3)throw new Error(`Invalid key format: ${n}`);return t.slice(1,t.length-1).join(Te)}function Ef(n){return n.startsWith(pn.URL_SCHEME)?n.slice(pn.URL_SCHEME.length):n}class pn{constructor(t){if(!Z().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=il(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{const e=JSON.stringify(t.modelTopology),r=JSON.stringify(t.weightSpecs),a=hr(t),s=fe.join(t.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(a)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,r),this.LS.setItem(this.keys.weightData,uf(s));const o={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,initializerSignature:t.initializerSignature!=null?t.initializerSignature:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(o)),{modelArtifactsInfo:a}}catch{throw ul(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${a.modelTopologyBytes}, weightSpecsBytes=${a.weightSpecsBytes}, weightDataBytes=${a.weightDataBytes}.`)}}}async load(){const t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");const e={},r=JSON.parse(this.LS.getItem(this.keys.topology));if(r==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=r;const a=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(a==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=a;const s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){const u=JSON.parse(s);e.format=u.format,e.generatedBy=u.generatedBy,e.convertedBy=u.convertedBy,u.signature!=null&&(e.signature=u.signature),u.userDefinedMetadata!=null&&(e.userDefinedMetadata=u.userDefinedMetadata),u.modelInitializer!=null&&(e.modelInitializer=u.modelInitializer),u.initializerSignature!=null&&(e.initializerSignature=u.initializerSignature),u.trainingConfig!=null&&(e.trainingConfig=u.trainingConfig)}const o=this.LS.getItem(this.keys.weightData);if(o==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=cf(o),e}}pn.URL_SCHEME="localstorage://";const cl=n=>Z().getBool("IS_BROWSER")&&!Array.isArray(n)&&n.startsWith(pn.URL_SCHEME)?xf(n.slice(pn.URL_SCHEME.length)):null;wt.registerSaveRouter(cl),wt.registerLoadRouter(cl);function xf(n){return new pn(n)}class $f{constructor(){w(Z().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),w(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){const t={},e=Pn+Te,r=Te+ol;for(let a=0;a<this.LS.length;++a){const s=this.LS.key(a);if(s.startsWith(e)&&s.endsWith(r)){const o=Tf(s);t[o]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=Ef(t);const e=il(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);const r=JSON.parse(this.LS.getItem(e.info));return ul(e),r}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ln="://";class Lt{constructor(){this.managers={}}static getInstance(){return Lt.instance==null&&(Lt.instance=new Lt),Lt.instance}static registerManager(t,e){w(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(Ln)&&(t=t.slice(0,t.indexOf(Ln))),w(t.length>0,()=>"scheme must not be an empty string.");const r=Lt.getInstance();w(r.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),r.managers[t]=e}static getManager(t){const e=Lt.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(Lt.getInstance().managers)}}function Jr(n){if(n.indexOf(Ln)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${Lt.getSchemes().join(",")}`);return{scheme:n.split(Ln)[0],path:n.split(Ln)[1]}}async function ll(n,t,e=!1){w(n!==t,()=>`Old path and new path are the same: '${n}'`);const r=wt.getLoadHandlers(n);w(r.length>0,()=>`Copying failed because no load handler is found for source URL ${n}.`),w(r.length<2,()=>`Copying failed because more than one (${r.length}) load handlers for source URL ${n}.`);const a=r[0],s=wt.getSaveHandlers(t);w(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),w(s.length<2,()=>`Copying failed because more than one (${r.length}) save handlers for destination URL ${t}.`);const o=s[0],u=Jr(n).scheme,c=Jr(n).path,l=u===Jr(n).scheme,i=await a.load();e&&l&&await Lt.getManager(u).removeModel(c);const p=await o.save(i);return e&&!l&&await Lt.getManager(u).removeModel(c),p.modelArtifactsInfo}async function Af(){const n=Lt.getSchemes(),t={};for(const e of n){const r=await Lt.getManager(e).listModels();for(const a in r){const s=e+Ln+a;t[s]=r[a]}}return t}async function Df(n){const t=Jr(n);return Lt.getManager(t.scheme).removeModel(t.path)}async function Ff(n,t){return ll(n,t,!1)}async function Of(n,t){return ll(n,t,!0)}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class Cf{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(typeof window>"u"||!Z().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",r=>{if(r.source===window&&r.data.name===this.messageName){r.stopPropagation();const a=this.functionRefs[r.data.index];a(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(t){return Ic(t)}}if(Z().get("IS_BROWSER")){Z().setPlatform("browser",new Cf);try{Lt.registerManager(pn.URL_SCHEME,new $f)}catch{}try{Lt.registerManager(ln.URL_SCHEME,new If)}catch{}}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Rf={importFetch:()=>require("node-fetch")};let lo;class Mf{constructor(){this.util=require("util"),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return Z().global.fetch!=null?Z().global.fetch(t,e):(lo==null&&(lo=Rf.importFetch()),lo(t,e))}now(){const t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}isTypedArray(t){return this.util.types.isFloat32Array(t)||this.util.types.isInt32Array(t)||this.util.types.isUint8Array(t)||this.util.types.isUint8ClampedArray(t)}}Z().get("IS_NODE")&&!Z().get("IS_BROWSER")&&Z().setPlatform("node",new Mf);/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ge(n,t="float32",e){return t=t||"float32",ee(n),new mr(n,t,e)}/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Bf(n,t){const e=b(n,"x","cast");if(!jm(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");const r={x:e},a={dtype:t};return v.runKernel(ta,r,a)}const vt=k({cast_:Bf});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Pf(n){const e={x:b(n,"x","clone","string_or_numeric")};return v.runKernel(fa,e)}const qe=k({clone_:Pf});/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function pl(n,t=!1){console.log(n.toString(t))}/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */Gc(),Vh({buffer:ge,cast:vt,clone:qe,print:pl});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Lf(n,t){let e=b(n,"a","add"),r=b(t,"b","add");[e,r]=It(e,r);const a={a:e,b:r};return v.runKernel(qs,a)}const X=k({add_:Lf});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Wf(n,t){let e=b(n,"a","floorDiv"),r=b(t,"b","floorDiv");[e,r]=It(e,r);const a={a:e,b:r};return v.runKernel(du,a)}const dl=k({floorDiv_:Wf});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function zf(n,t){let e=b(n,"a","div"),r=b(t,"b","div");if([e,r]=It(e,r),e.dtype==="int32"&&r.dtype==="int32")return dl(e,r);const a={a:e,b:r},s={};return v.runKernel(nu,a,s)}const gt=k({div_:zf});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Vf(n,t){let e=b(n,"a","mul"),r=b(t,"b","mul");[e,r]=It(e,r);const a={a:e,b:r};return v.runKernel(Fu,a)}const W=k({mul_:Vf});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Hf(n){const t=b(n,"x","abs");if(t.dtype==="complex64"){const e={x:t};return v.runKernel(sh,e)}else{const e={x:t};return v.runKernel(Oi,e)}}const ne=k({abs_:Hf});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Uf(n){const e={x:b(n,"x","acos")};return v.runKernel(Ci,e)}const jf=k({acos_:Uf});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Gf(n){const e={x:b(n,"x","acosh")};return v.runKernel(Ri,e)}const qf=k({acosh_:Gf});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Kf(n){w(Array.isArray(n),()=>"The argument passed to tf.addN() must be a list of tensors"),w(n.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${n.length}`);const t=n.map((a,s)=>b(a,`tensors${s}`,"addN")),e=t[0];t.forEach(a=>{if(a.dtype!==e.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),t.forEach(a=>{if(!ke(a.shape,e.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});const r=t;return v.runKernel(Ks,r)}const Xf=k({addN_:Kf});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Jf(n,t=null,e=!1){const a={x:b(n,"x","all","bool")},s={axis:t,keepDims:e};return v.runKernel(Xs,a,s)}const Yf=k({all_:Jf});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Zf(n,t=null,e=!1){const a={x:b(n,"x","any","bool")},s={axis:t,keepDims:e};return v.runKernel(Js,a,s)}const Qf=k({any_:Zf});/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function tg(n,t=0){const r={x:b(n,"x","argMax")},a={axis:t};return v.runKernel(Mi,r,a)}const eg=k({argMax_:tg});/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ng(n,t=0){const r={x:b(n,"x","argMin")},a={axis:t};return v.runKernel(Bi,r,a)}const rg=k({argMin_:ng});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function sg(n){const e={x:b(n,"x","asin")};return v.runKernel(Pi,e)}const ag=k({asin_:sg});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function og(n){const e={x:b(n,"x","asinh")};return v.runKernel(Li,e)}const ig=k({asinh_:og});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ug(n){const e={x:b(n,"x","atan")};return v.runKernel(Wi,e)}const cg=k({atan_:ug});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function lg(n,t){let e=b(n,"a","atan2"),r=b(t,"b","atan2");[e,r]=It(e,r);const a={a:e,b:r};return v.runKernel(Vi,a)}const pg=k({atan2_:lg});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function dg(n){const e={x:b(n,"x","atanh")};return v.runKernel(zi,e)}const mg=k({atanh_:dg});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function po(n,t,e,r,a="NHWC",s){const o=n[3],u=[...t,o],c=ho(a);return Ee(n,u,e,s,r,null,null,c)}function Wn(n,t,e,r,a,s,o="channelsLast"){const[u,c]=fr(t);let l;if(o==="channelsLast")l=[u,c,n[3],n[3]];else if(o==="channelsFirst")l=[u,c,n[1],n[1]];else throw new Error(`Unknown dataFormat ${o}`);return Ee(n,l,e,r,a,s,!1,o)}function Yr(n,t,e,r,a,s,o="NDHWC"){const[u,c,l]=mo(t);let i,p;if(o==="NDHWC")p="channelsLast",i=[u,c,l,n[4],n[4]];else if(o==="NCDHW")p="channelsFirst",i=[u,c,l,n[1],n[1]];else throw new Error(`Unknown dataFormat ${o}`);return Zr(n,i,e,r,a,!1,p,s)}function Ee(n,t,e,r,a,s,o=!1,u="channelsLast"){let[c,l,i,p]=[-1,-1,-1,-1];if(u==="channelsLast")[c,l,i,p]=n;else if(u==="channelsFirst")[c,p,l,i]=n;else throw new Error(`Unknown dataFormat ${u}`);const[d,m,,f]=t,[g,y]=fr(e),[_,S]=fr(r),I=zn(d,_),T=zn(m,S),{padInfo:x,outHeight:A,outWidth:F}=gg(a,l,i,g,y,I,T,s,u),C=o?f*p:f;let M;return u==="channelsFirst"?M=[c,C,A,F]:u==="channelsLast"&&(M=[c,A,F,C]),{batchSize:c,dataFormat:u,inHeight:l,inWidth:i,inChannels:p,outHeight:A,outWidth:F,outChannels:C,padInfo:x,strideHeight:g,strideWidth:y,filterHeight:d,filterWidth:m,effectiveFilterHeight:I,effectiveFilterWidth:T,dilationHeight:_,dilationWidth:S,inShape:n,outShape:M,filterShape:t}}function Zr(n,t,e,r,a,s=!1,o="channelsLast",u){let[c,l,i,p,d]=[-1,-1,-1,-1,-1];if(o==="channelsLast")[c,l,i,p,d]=n;else if(o==="channelsFirst")[c,d,l,i,p]=n;else throw new Error(`Unknown dataFormat ${o}`);const[m,f,g,,y]=t,[_,S,I]=mo(e),[T,x,A]=mo(r),F=zn(m,T),C=zn(f,x),M=zn(g,A),{padInfo:B,outDepth:V,outHeight:j,outWidth:q}=yg(a,l,i,p,_,S,I,F,C,M,u),et=s?y*d:y;let J;return o==="channelsFirst"?J=[c,et,V,j,q]:o==="channelsLast"&&(J=[c,V,j,q,et]),{batchSize:c,dataFormat:o,inDepth:l,inHeight:i,inWidth:p,inChannels:d,outDepth:V,outHeight:j,outWidth:q,outChannels:et,padInfo:B,strideDepth:_,strideHeight:S,strideWidth:I,filterDepth:m,filterHeight:f,filterWidth:g,effectiveFilterDepth:F,effectiveFilterHeight:C,effectiveFilterWidth:M,dilationDepth:T,dilationHeight:x,dilationWidth:A,inShape:n,outShape:J,filterShape:t}}function hg(n,t,e,r,a){r==null&&(r=ml(n,t,e));const s=n[0],o=n[1],u=gr((s-t+2*r)/e+1,a),c=gr((o-t+2*r)/e+1,a);return[u,c]}function fg(n,t,e,r,a,s){a==null&&(a=ml(n,t[0],r[0]));const o=[0,0,0,e];for(let u=0;u<3;u++)n[u]+2*a>=t[u]&&(o[u]=gr((n[u]-t[u]+2*a)/r[u]+1,s));return o}function ml(n,t,e,r=1){const a=zn(t,r);return Math.floor((n[0]*(e-1)-e+a)/2)}function fr(n){return typeof n=="number"?[n,n,n]:n.length===2?[n[0],n[1],1]:n}function mo(n){return typeof n=="number"?[n,n,n]:n}function zn(n,t){return t<=1?n:n+(n-1)*(t-1)}function gg(n,t,e,r,a,s,o,u,c){let l,i,p;if(typeof n=="number"){l={top:n,bottom:n,left:n,right:n,type:n===0?"VALID":"NUMBER"};const m=hg([t,e],s,r,n,u);i=m[0],p=m[1]}else if(n==="same"){i=Math.ceil(t/r),p=Math.ceil(e/a);const d=Math.max(0,(i-1)*r+s-t),m=Math.max(0,(p-1)*a+o-e),f=Math.floor(d/2),g=d-f,y=Math.floor(m/2),_=m-y;l={top:f,bottom:g,left:y,right:_,type:"SAME"}}else if(n==="valid")l={top:0,bottom:0,left:0,right:0,type:"VALID"},i=Math.ceil((t-s+1)/r),p=Math.ceil((e-o+1)/a);else if(typeof n=="object"){const d=c==="channelsLast"?n[1][0]:n[2][0],m=c==="channelsLast"?n[1][1]:n[2][1],f=c==="channelsLast"?n[2][0]:n[3][0],g=c==="channelsLast"?n[2][1]:n[3][1];l={top:d,bottom:m,left:f,right:g,type:d===0&&m===0&&f===0&&g===0?"VALID":"EXPLICIT"},i=gr((t-s+d+m)/r+1,u),p=gr((e-o+f+g)/a+1,u)}else throw Error(`Unknown padding parameter: ${n}`);return{padInfo:l,outHeight:i,outWidth:p}}function yg(n,t,e,r,a,s,o,u,c,l,i){let p,d,m,f;if(n==="valid"&&(n=0),typeof n=="number"){p={top:n,bottom:n,left:n,right:n,front:n,back:n,type:n===0?"VALID":"NUMBER"};const y=fg([t,e,r,1],[u,c,l],1,[a,s,o],n,i);d=y[0],m=y[1],f=y[2]}else if(n==="same"){d=Math.ceil(t/a),m=Math.ceil(e/s),f=Math.ceil(r/o);const g=(d-1)*a+u-t,y=(m-1)*s+c-e,_=(f-1)*o+l-r,S=Math.floor(g/2),I=g-S,T=Math.floor(y/2),x=y-T,A=Math.floor(_/2),F=_-A;p={top:T,bottom:x,left:A,right:F,front:S,back:I,type:"SAME"}}else throw Error(`Unknown padding parameter: ${n}`);return{padInfo:p,outDepth:d,outHeight:m,outWidth:f}}function gr(n,t){if(!t)return Math.trunc(n);switch(t){case"round":return Math.round(n);case"ceil":return Math.ceil(n);case"floor":return Math.floor(n);default:throw new Error(`Unknown roundingMode ${t}`)}}function Qr(n){const[t,e,r]=fr(n);return t===1&&e===1&&r===1}function xe(n,t){return Qr(n)||Qr(t)}function Vn(n){return fr(n).every(t=>t>0)}function ho(n){if(n==="NHWC")return"channelsLast";if(n==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${n}`)}function ye(n,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${n}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")w(rr(t),()=>`Error in ${n}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(r=>{r.forEach(a=>{w(rr(a),()=>`Error in ${n}: pad must be an integer when using dimRoundingMode ${e} but got pad ${a}.`)})});else throw Error(`Error in ${n}: Unknown padding parameter: ${t}`)}}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function bg(n,t){const r={x:b(n,"x","reshape","string_or_numeric")},a={shape:t};return v.runKernel(zu,r,a)}const D=k({reshape_:bg});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function wg(n,t,e,r,a){const s=b(n,"x","avgPool","float32"),o=1;w(xe(e,o),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${o}'`);let u=s,c=!1;s.rank===3&&(c=!0,u=D(s,[1,s.shape[0],s.shape[1],s.shape[2]])),w(u.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${u.rank}.`),ye("avgPool",r,a);const l={x:u},i={filterSize:t,strides:e,pad:r,dimRoundingMode:a};let p=v.runKernel(Ys,l,i);return p=vt(p,s.dtype),c?D(p,[p.shape[1],p.shape[2],p.shape[3]]):p}const hl=k({avgPool_:wg});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function _g(n,t,e,r,a,s="NDHWC"){const o=b(n,"x","avgPool3d","float32");let u=o,c=!1;o.rank===4&&(c=!0,u=D(o,[1,o.shape[0],o.shape[1],o.shape[2],o.shape[3]])),w(u.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${u.rank}.`),w(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),w(typeof e=="number"&&e>0||Array.isArray(e)&&e[0]>0&&e[1]>0&&e[2]>0,()=>`Error in avgPool3d: Stride must be > 0, but got '${e}'`),ye("avgPool3d",r,a);const l={x:u},i={filterSize:t,strides:e,pad:r,dimRoundingMode:a,dataFormat:s};let p=v.runKernel(Hi,l,i);return p=vt(p,u.dtype),c?D(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}const Ig=k({avgPool3d_:_g});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ng(n,t=0){w(n.length>=1,()=>"Pass at least one tensor to concat");const e=Xr(n,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return qe(e[0]);const r=e,a={axis:t};return v.runKernel(Ki,r,a)}const Wt=k({concat_:Ng});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Sg(n,t,e=!1,r=!1){let a=b(n,"a","matMul"),s=b(t,"b","matMul");[a,s]=It(a,s);const o={a,b:s},u={transposeA:e,transposeB:r};return v.runKernel(Zs,o,u)}const lt=k({matMul_:Sg});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function kg(n){const e={x:b(n,"x","sigmoid","float32")};return v.runKernel(Qu,e)}const Hn=k({sigmoid_:kg});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function vg(n,t,e){const r=b(n,"x","slice","string_or_numeric");if(r.rank===0)throw new Error("Slicing scalar is not possible");const a={x:r},s={begin:t,size:e};return v.runKernel(Xu,a,s)}const dt=k({slice_:vg});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Tg(n){const e={x:b(n,"x","tanh","float32")};return v.runKernel(mc,e)}const fo=k({tanh_:Tg});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Eg(n,t,e,r,a,s){const o=b(n,"forgetBias","basicLSTMCell"),u=b(t,"lstmKernel","basicLSTMCell"),c=b(e,"lstmBias","basicLSTMCell"),l=b(r,"data","basicLSTMCell"),i=b(a,"c","basicLSTMCell"),p=b(s,"h","basicLSTMCell"),d=Wt([l,p],1),m=lt(d,u),f=X(m,c),g=f.shape[0],y=f.shape[1]/4,_=[g,y],S=dt(f,[0,0],_),I=dt(f,[0,y],_),T=dt(f,[0,y*2],_),x=dt(f,[0,y*3],_),A=X(W(Hn(S),fo(I)),W(i,Hn(X(o,T)))),F=W(fo(A),Hn(x));return[A,F]}const xg=k({basicLSTMCell_:Eg});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function $g(n,t,e){const r=b(n,"x","batchToSpaceND"),a=t.reduce((u,c)=>u*c);w(r.rank>=1+t.length,()=>`input rank is ${r.rank} but should be > than blockShape.length ${t.length}`),w(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),w(r.shape[0]%a===0,()=>`input tensor batch is ${r.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${a}`);const s={x:r},o={blockShape:t,crops:e};return v.runKernel(Ui,s,o)}const fl=k({batchToSpaceND_:$g});function Ag(n){let t;return n.rank===0||n.rank===1?t=D(n,[1,1,1,n.size]):n.rank===2?t=D(n,[1,1,n.shape[0],n.shape[1]]):n.rank===3?t=D(n,[1,n.shape[0],n.shape[1],n.shape[2]]):t=n,t}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Dg(n,t,e,r,a,s){s==null&&(s=.001);const o=b(n,"x","batchNorm"),u=b(t,"mean","batchNorm"),c=b(e,"variance","batchNorm");let l;a!=null&&(l=b(a,"scale","batchNorm"));let i;r!=null&&(i=b(r,"offset","batchNorm")),w(u.rank===c.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),w(i==null||u.rank===i.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),w(l==null||u.rank===l.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");const d={x:Ag(o),scale:l,offset:i,mean:u,variance:c},m={varianceEpsilon:s},f=v.runKernel(ma,d,m);return D(f,o.shape)}const ts=k({batchNorm_:Dg});function Fg(n,t,e,r,a,s){const o=b(n,"x","batchNorm"),u=b(t,"mean","batchNorm"),c=b(e,"variance","batchNorm");let l;a!=null&&(l=b(a,"scale","batchNorm"));let i;return r!=null&&(i=b(r,"offset","batchNorm")),w(o.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${o.rank}.`),w(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${u.rank}.`),w(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${c.rank}.`),l!=null&&w(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${l.rank}.`),i!=null&&w(i.rank===2||i.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${i.rank}.`),ts(o,u,c,i,l,s)}const Og=k({batchNorm2d_:Fg});function Cg(n,t,e,r,a,s){const o=b(n,"x","batchNorm"),u=b(t,"mean","batchNorm"),c=b(e,"variance","batchNorm");let l;a!=null&&(l=b(a,"scale","batchNorm"));let i;return r!=null&&(i=b(r,"offset","batchNorm")),w(o.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${o.rank}.`),w(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${u.rank}.`),w(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${c.rank}.`),l!=null&&w(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${l.rank}.`),i!=null&&w(i.rank===3||i.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${i.rank}.`),ts(o,u,c,i,l,s)}const Rg=k({batchNorm3d_:Cg});function Mg(n,t,e,r,a,s){const o=b(n,"x","batchNorm"),u=b(t,"mean","batchNorm"),c=b(e,"variance","batchNorm");let l;a!=null&&(l=b(a,"scale","batchNorm"));let i;return r!=null&&(i=b(r,"offset","batchNorm")),w(o.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${o.rank}.`),w(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${u.rank}.`),w(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${c.rank}.`),l!=null&&w(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${l.rank}.`),i!=null&&w(i.rank===4||i.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${i.rank}.`),ts(o,u,c,i,l,s)}const Bg=k({batchNorm4d_:Mg});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Pg(n,t,e){const r=b(n,"x","bincount"),a=b(t,"weights","bincount");w(r.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${r.dtype}`),w(e>=0,()=>`size must be non-negative, but got ${e}.`),w(a.size===r.size||a.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${r.shape}, weights shape: ${a.shape}.`);const s={x:r,weights:a},o={size:e};return v.runKernel(Qs,s,o)}const gl=k({bincount_:Pg});/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Lg(n,t){const e=b(n,"x","bitwiseAnd"),r=b(t,"y","bitwiseAnd");if(!ke(e.shape,r.shape))throw new Error(`BitwiseAnd: Tensors must have the same shape. x: ${e.shape}, y: ${r.shape}`);if(e.dtype!=="int32"||r.dtype!=="int32")throw new Error(`BitwiseAnd: Only supports 'int32' values in tensor, found type of x: ${e.dtype} and type of y: ${r.dtype}`);const a={a:e,b:r};return v.runKernel(ji,a)}const Wg=k({bitwiseAnd_:Lg});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function zg(n,t){const e=b(n,"s0","broadcastArgs","int32"),r=b(t,"s1","broadcastArgs","int32");if(e.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${e.rank}`);if(r.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${r.rank}`);const a={s0:e,s1:r};return v.runKernel(Gi,a)}const Vg=k({broadcastArgs_:zg});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Hg(n,t){let e=b(n,"broadcastTo","x");const r=e.shape;if(ee(t),t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){const l=e.shape.slice();for(;l.length<t.length;)l.unshift(1);e=D(e,l)}const a=e.shape,s=Array.from(t);for(let l=t.length-1;l>=0;l--)if(a[l]===t[l])s[l]=1;else if(e.shape[l]!==1)throw new Error(`broadcastTo(): [${r}] cannot be broadcast to [${t}].`);if(s.map((l,i)=>l>1?i:-1).filter(l=>l>=0).length===0)return qe(e);const u={x:e},c={reps:s};return v.runKernel(Lr,u,c)}const es=k({broadcastTo_:Hg});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ug(n){const e={x:b(n,"x","ceil","float32")};return v.runKernel(qi,e)}const jg=k({ceil_:Ug});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function yr(n,t,e){ee(n),e=e||ar(t);const r={shape:n,value:t,dtype:e};return v.runKernel(lu,{},r)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Gg(n,t,e){const r=b(n,"x","clipByValue");if(w(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return yr(r.shape,t,r.dtype);const a={x:r},s={clipValueMin:t,clipValueMax:e};return v.runKernel(ea,a,s)}const qg=k({clipByValue_:Gg});function Kg(n){return Wt(n,0)}const Xg=k({concat1d_:Kg});function Jg(n,t){return Wt(n,t)}const Yg=k({concat2d_:Jg});function Zg(n,t){return Wt(n,t)}const Qg=k({concat3d_:Zg});function ty(n,t){return Wt(n,t)}const ey=k({concat4d_:ty});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ny(n,t,e,r,a="NHWC",s=[1,1],o){const u=b(n,"x","conv2d","float32"),c=b(t,"filter","conv2d","float32");let l=u,i=!1;u.rank===3&&(i=!0,l=D(u,[1,u.shape[0],u.shape[1],u.shape[2]])),w(l.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${l.rank}.`),w(c.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${c.rank}.`),ye("conv2d",r,o);const p=a==="NHWC"?l.shape[3]:l.shape[1];w(p===c.shape[2],()=>`Error in conv2d: depth of input (${p}) must match input depth for filter ${c.shape[2]}.`),w(xe(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),w(Vn(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),w(Vn(e),()=>"Error in conv2D: Strides should be larger than 0.");const d={x:l,filter:c},m={strides:e,pad:r,dataFormat:a,dilations:s,dimRoundingMode:o},f=v.runKernel(na,d,m);return i?D(f,[f.shape[1],f.shape[2],f.shape[3]]):f}const ns=k({conv2d_:ny});function ry(n,t,e,r,a="NWC",s=1,o){const u=b(n,"x","conv1d"),c=b(t,"filter","conv1d");let l=u,i=!1;u.rank===2&&(i=!0,l=D(u,[1,u.shape[0],u.shape[1]])),w(l.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${l.rank}.`),w(c.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${c.rank}.`),ye("conv1d",r,o),w(l.shape[2]===c.shape[1],()=>`Error in conv1d: depth of input (${l.shape[2]}) must match input depth for filter ${c.shape[1]}.`),w(xe(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),w(Vn(s),()=>"Error in conv1D: Dilated rates should be larger than 0."),w(Vn(e),()=>"Error in conv1D: Stride should be larger than 0."),w(a==="NWC",()=>`Error in conv1d: got dataFormat of ${a} but only NWC is currently supported.`);const p=D(c,[1,c.shape[0],c.shape[1],c.shape[2]]),d=D(l,[l.shape[0],1,l.shape[1],l.shape[2]]),y=ns(d,p,[1,e],r,"NHWC",[1,s],o);return i?D(y,[y.shape[2],y.shape[3]]):D(y,[y.shape[0],y.shape[2],y.shape[3]])}const sy=k({conv1d_:ry});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ay(n,t,e,r,a,s="NHWC",o){w(n.length===t.rank,()=>`Length of inShape (${n.length}) and rank of dy (${t.rank}) must match`);let u=n,c=t,l=!1;t.rank===3&&(l=!0,c=D(t,[1,t.shape[0],t.shape[1],t.shape[2]]),u=[1,n[0],n[1],n[2]]),w(u.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${u.length}.`),w(c.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${c.rank}`),w(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);const i=s==="NHWC"?u[3]:u[1],p=s==="NHWC"?c.shape[3]:c.shape[1];w(i===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${i}) must match input depth for filter ${e.shape[2]}.`),w(p===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${p}) must match output depth for filter ${e.shape[3]}.`),ye("conv2dDerInput",a,o);const d={dy:c,filter:e},m={strides:r,pad:a,dataFormat:s,dimRoundingMode:o,inputShape:u},f=v.runKernel(ra,d,m);return l?D(f,[f.shape[1],f.shape[2],f.shape[3]]):f}const yl=k({conv2DBackpropInput_:ay});function oy(n,t,e,r,a,s){const o=b(n,"x","conv2dTranspose"),u=b(t,"filter","conv2dTranspose");return yl(e,o,u,r,a,"NHWC",s)}const iy=k({conv2dTranspose_:oy});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function uy(n,t,e,r,a="NDHWC",s=[1,1,1]){const o=b(n,"x","conv3d"),u=b(t,"filter","conv3d");let c=o,l=!1;o.rank===4&&(l=!0,c=D(o,[1,o.shape[0],o.shape[1],o.shape[2],o.shape[3]])),w(c.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${c.rank}.`),w(u.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${u.rank}.`),w(c.shape[4]===u.shape[3],()=>`Error in conv3d: depth of input (${c.shape[4]}) must match input depth for filter ${u.shape[3]}.`),w(xe(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),w(a==="NDHWC",()=>`Error in conv3d: got dataFormat of ${a} but only NDHWC is currently supported.`),w(Vn(s),()=>"Error in conv3D: Dilated rates should be larger than 0."),w(Vn(e),()=>"Error in conv3D: Strides should be larger than 0.");const i={x:c,filter:u},p={strides:e,pad:r,dataFormat:a,dilations:s},d=v.runKernel(sa,i,p);return l?D(d,[d.shape[1],d.shape[2],d.shape[3],d.shape[4]]):d}const cy=k({conv3d_:uy});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ly(n,t,e,r,a){w(n.length===t.rank,()=>`Length of inShape (${n.length}) and rank of dy (${t.rank}) must match`);let s=n,o=t,u=!1;t.rank===4&&(u=!0,o=D(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,n[0],n[1],n[2],n[3]]);const c=s[4],l=o.shape[4];w(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),w(o.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${o.rank}`),w(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),w(c===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${c}) must match input depth for filter ${e.shape[3]}.`),w(l===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${l}) must match output depth for filter ${e.shape[4]}.`);const i={dy:o,filter:e},p={pad:a,strides:r,inputShape:s},d=v.runKernel(aa,i,p);return u?D(d,[d.shape[1],d.shape[2],d.shape[3],d.shape[4]]):d}const py=k({conv3DBackpropInput_:ly});function dy(n,t,e,r,a){const s=b(n,"x","conv3dTranspose"),o=b(t,"filter","conv3dTranspose");return py(e,s,o,r,a)}const my=k({conv3dTranspose_:dy});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function hy(n){const e={x:b(n,"x","cos","float32")};return v.runKernel(Ji,e)}const fy=k({cos_:hy});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function gy(n){const e={x:b(n,"x","cosh","float32")};return v.runKernel(Yi,e)}const yy=k({cosh_:gy});/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the 'License');
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an 'AS IS' BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function by(n,t=0,e=!1,r=!1){const s={x:b(n,"x","cumprod")},o={axis:t,exclusive:e,reverse:r};return v.runKernel(oa,s,o)}const wy=k({cumprod_:by});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function _y(n,t=0,e=!1,r=!1){const s={x:b(n,"x","cumsum")},o={axis:t,exclusive:e,reverse:r};return v.runKernel(ia,s,o)}const Iy=k({cumsum_:_y});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ny(n,t,e,r=!1){const a=b(n,"x","denseBincount"),s=b(t,"weights","denseBincount");w(a.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${a.dtype}`),w(a.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${a.rank}.`),w(e>=0,()=>`size must be non-negative, but got ${e}.`),w(s.size===a.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${a.shape}, weights shape: ${s.shape}.`);const o={x:a,weights:s},u={size:e,binaryOutput:r};return v.runKernel(Zi,o,u)}const Sy=k({denseBincount_:Ny});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ky(n,t,e="NHWC"){const r=b(n,"x","depthToSpace","float32"),a=e==="NHWC"?r.shape[1]:r.shape[2],s=e==="NHWC"?r.shape[2]:r.shape[3],o=e==="NHWC"?r.shape[3]:r.shape[1];w(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),w(a*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${a} and ${t}  for depthToSpace with input shape
    ${r.shape}`),w(s*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${t} for depthToSpace with input shape
        ${r.shape}`),w(o%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${o} for depthToSpace with input shape ${r.shape}`);const u={x:r},c={blockSize:t,dataFormat:e};return v.runKernel(ca,u,c)}const vy=k({depthToSpace_:ky});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ty(n,t,e,r,a="NHWC",s=[1,1],o){const u=b(n,"x","depthwiseConv2d","float32"),c=b(t,"filter","depthwiseConv2d","float32");let l=u,i=!1;u.rank===3&&(i=!0,l=D(u,[1,u.shape[0],u.shape[1],u.shape[2]])),w(l.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${l.rank}.`),w(c.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${c.rank}.`);const p=a==="NHWC"?l.shape[3]:l.shape[1];w(p===c.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${p}) must match the inChannels dimension in filter ${c.shape[2]}.`),ye("depthwiseConv2d",r,o);const d={x:l,filter:c},m={strides:e,pad:r,dataFormat:a,dilations:s,dimRoundingMode:o},f=v.runKernel(la,d,m);return i?D(f,[f.shape[1],f.shape[2],f.shape[3]]):f}const go=k({depthwiseConv2d_:Ty});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ey(n){const e={x:b(n,"x","diag")};return v.runKernel(Qi,e)}const xy=k({diag_:Ey});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function $y(n,t,e,r,a=[1,1],s="NHWC"){const o=b(n,"x","dilation2d"),u=b(t,"filter","dilation2d");w(o.rank===3||o.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${o.rank}.`),w(u.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${u.rank}.`),w(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let c=o,l=!1;o.rank===3&&(c=D(o,[1,o.shape[0],o.shape[1],o.shape[2]]),l=!0),w(c.shape[3]===u.shape[2],()=>`Error in dilation2d:  input and filter must have the same depth: ${c.shape[3]} vs ${u.shape[2]}`);const i={x:c,filter:u},p={strides:e,pad:r,dilations:a},d=v.runKernel(pa,i,p);return l?D(d,[d.shape[1],d.shape[2],d.shape[3]]):d}const Ay=k({dilation2d_:$y});/**
 * @license
 * Copyright 2017 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Dy(n,t){const e=[];for(let r=0;r<t.length;r++){const a=n[n.length-r-1],s=t.length-r-1,o=t[s];(a==null||a===1&&o>1)&&e.unshift(s)}return e}function Nt(n,t){const e=Math.max(n.length,t.length),r=new Array(e);for(let a=0;a<e;a++){let s=n[n.length-a-1];s==null&&(s=1);let o=t[t.length-a-1];if(o==null&&(o=1),s===1)r[e-a-1]=o;else if(o===1)r[e-a-1]=s;else if(s!==o){const u=`Operands could not be broadcast together with shapes ${n} and ${t}.`;throw Error(u)}else r[e-a-1]=s}return r}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Fy(n,t){let e=b(n,"a","equal","string_or_numeric"),r=b(t,"b","equal","string_or_numeric");[e,r]=It(e,r),Nt(e.shape,r.shape);const a={a:e,b:r};return v.runKernel(ou,a)}const bl=k({equal_:Fy});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Oy(n,t,e){const r=b(t,"a","where"),a=b(e,"b","where"),s=b(n,"condition","where","bool"),o=Nt(Nt(s.shape,r.shape),a.shape),u=es(s,o),c=es(r,o),l=es(a,o),i={condition:u,t:c,e:l};return v.runKernel(qu,i)}const Ke=k({where_:Oy});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Cy(n){const e={x:b(n,"x","zerosLike")};return v.runKernel(gc,e)}const re=k({zerosLike_:Cy});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ry(n,t){let e=b(n,"a","div"),r=b(t,"b","div");[e,r]=It(e,r);const a=gt(e,r),s=re(a),o=bl(r,s);return Ke(o,s,a)}const My=k({divNoNan_:Ry});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function By(n,t){const e=b(n,"t1","dot"),r=b(t,"t2","dot");w((e.rank===1||e.rank===2)&&(r.rank===1||r.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${e.rank} and ${r.rank}.`);const a=e.rank===1?e.size:e.shape[1],s=r.rank===1?r.size:r.shape[0];if(w(a===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${a} and ${s}.`),e.rank===1&&r.rank===1){const o=D(e,[1,-1]),u=D(r,[-1,1]),c=lt(o,u);return D(c,[])}else if(e.rank===1&&r.rank===2){const o=D(e,[1,-1]),u=D(r,[r.shape[0],r.shape[1]]),c=lt(o,u);return D(c,[c.size])}else if(e.rank===2&&r.rank===1){const o=D(r,[-1,1]),u=lt(e,o);return D(u,[u.size])}else{const o=D(r,[r.shape[0],r.shape[1]]);return lt(e,o)}}const Py=k({dot_:By});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ly(n,...t){const e=t.map((a,s)=>b(a,`tensors${s}`,"einsum")),r={equation:n};return v.runKernel(uh,e,r)}const Un=k({einsum_:Ly});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Wy(n){const e={x:b(n,"x","elu","float32")};return v.runKernel(ru,e)}const wl=k({elu_:Wy});/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function zy(n,t){const e=b(n,"x","ensureShape","string_or_numeric");if(!Wm(e.shape,t))throw new Error(`EnsureShape: Shape of tensor ${e.shape} is not compatible with expected shape ${t}`);return n}const Vy=k({ensureShape_:zy});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Hy(n){let t=b(n,"x","erf");w(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=vt(t,"float32"));const e={x:t};return v.runKernel(au,e)}const Uy=k({erf_:Hy});/**
 * @license
 * Copyright 2017 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function _l(n,t){for(let e=0;e<n.length;++e)if(n[n.length-e-1]!==t-1-e)return!1;return!0}function jy(n,t,e){const r=n.length+t.length,a=[];let s=0,o=0;for(let u=0;u<r;u++)e.indexOf(u)===-1?a.push(n[s++]):a.push(t[o++]);return a}function dn(n,t){const e=[],r=n.length;for(let s=0;s<r;s++)t.indexOf(s)===-1&&e.push(n[s]);const a=t.map(s=>n[s]);return[e,a]}function be(n,t){const e=t.map(r=>1);return jy(n,e,t)}function $e(n,t,e){w(_l(t,e),()=>`${n} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function yo(n,t){if(_l(n,t))return null;const e=[];for(let r=0;r<t;++r)n.indexOf(r)===-1&&e.push(r);return n.forEach(r=>e.push(r)),e}function Il(n){return n.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function jn(n,t){const e=[];for(let r=t-n;r<t;++r)e.push(r);return e}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Gy(n,t=null,e=!1){const a={x:b(n,"x","max")},s={reductionIndices:t,keepDims:e};return v.runKernel(wa,a,s)}const Gn=k({max_:Gy});/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function qy(n,t=null,e=!1){const a={x:b(n,"x","min")},s={axis:t,keepDims:e};return v.runKernel(Na,a,s)}const bo=k({min_:qy});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ky(n,t){let e=b(n,"base","pow"),r=b(t,"exp","pow");[e,r]=It(e,r);const a={a:e,b:r};return v.runKernel(Bu,a)}const br=k({pow_:Ky});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ot(n,t){if((ce(n)&&t!=="string"||Array.isArray(n))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&ce(n)&&!(n instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return Ue(n,[],[],t)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Xy(n){const e={x:b(n,"x","sqrt","float32")};return v.runKernel(ec,e)}const Ae=k({sqrt_:Xy});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Jy(n){const t=b(n,"x","square"),e={};return v.runKernel("Square",{x:t},e)}const we=k({square_:Jy});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Yy(n,t=null,e=!1){let r=b(n,"x","sum");r.dtype==="bool"&&(r=vt(r,"int32"));const a={x:r},s={axis:t,keepDims:e};return v.runKernel(Pa,a,s)}const yt=k({sum_:Yy});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Zy(n,t="euclidean",e=null,r=!1){n=b(n,"x","norm");const a=Nl(n,t,e);let s=a.shape;if(r){const o=_e(e,n.shape);s=be(a.shape,o)}return D(a,s)}function Nl(n,t,e=null){if(n.rank===0)return ne(n);if(n.rank!==1&&e===null)return Nl(D(n,[-1]),t,e);if(n.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return yt(ne(n),e);if(t===1/0)return Gn(ne(n),e);if(t===-1/0)return bo(ne(n),e);if(t==="euclidean"||t===2)return Ae(yt(br(ne(n),ot(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return Gn(yt(ne(n),e[0]),e[1]-1);if(t===1/0)return Gn(yt(ne(n),e[1]),e[0]);if(t===-1/0)return bo(yt(ne(n),e[1]),e[0]);if(t==="fro"||t==="euclidean")return Ae(yt(we(n),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}const rs=k({norm_:Zy});/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Qy(n,t=null,e=!1){return rs(n,"euclidean",t,e)}const tb=k({euclideanNorm_:Qy});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function eb(n){const e={x:b(n,"x","exp")};return v.runKernel(iu,e)}const mn=k({exp_:eb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function nb(n,t=0){const e=b(n,"x","expandDims","string_or_numeric");w(t<=e.rank,()=>"Axis must be <= rank of the tensor");const r={input:e},a={dim:t};return v.runKernel(uu,r,a)}const Xe=k({expandDims_:nb});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function rb(n){const e={x:b(n,"x","expm1")};return v.runKernel(cu,e)}const sb=k({expm1_:rb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ab(n,t){const e=b(n,"x","tile","string_or_numeric");w(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);const r={x:e},a={reps:t};return v.runKernel(Lr,r,a)}const wr=k({tile_:ab});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ob(n,t,e,r="float32"){t==null&&(t=n);const a=ge([n,t],r),s=n<=t?n:t;for(let u=0;u<s;++u)a.set(1,u,u);const o=D(a.toTensor(),[n,t]);if(e==null)return o;if(e.length===1)return wr(Xe(o,0),[e[0],1,1]);if(e.length===2)return wr(Xe(Xe(o,0),0),[e[0],e[1],1,1]);if(e.length===3)return wr(Xe(Xe(Xe(o,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}const Sl=k({eye_:ob});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ib(n){const e={x:b(n,"x","floor","float32")};return v.runKernel(pu,e)}const kl=k({floor_:ib});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ub(n,t,e=0,r=0){const a=b(n,"x","gather"),s=b(t,"indices","gather","int32"),o={x:a,indices:s},u={axis:e,batchDims:r};return v.runKernel(mu,o,u)}const vl=k({gather_:ub});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function cb(n,t){let e=b(n,"a","greater","string_or_numeric"),r=b(t,"b","greater","string_or_numeric");[e,r]=It(e,r),Nt(e.shape,r.shape);const a={a:e,b:r};return v.runKernel(hu,a)}const ss=k({greater_:cb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function lb(n,t){let e=b(n,"a","greaterEqual","string_or_numeric"),r=b(t,"b","greaterEqual","string_or_numeric");[e,r]=It(e,r),Nt(e.shape,r.shape);const a={a:e,b:r};return v.runKernel(fu,a)}const Tl=k({greaterEqual_:lb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function pb(n){const e={input:b(n,"input","imag")};return v.runKernel(ph,e)}const as=k({imag_:pb});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function db(n){const e={x:b(n,"x","isFinite")};return v.runKernel(gu,e)}const mb=k({isFinite_:db});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function hb(n){const e={x:b(n,"x","isInf")};return v.runKernel(yu,e)}const fb=k({isInf_:hb});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function gb(n){const e={x:b(n,"x","isNaN")};return v.runKernel(bu,e)}const yb=k({isNaN_:gb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function bb(n,t=.2){const r={x:b(n,"x","leakyRelu")},a={alpha:t};return v.runKernel(ga,r,a)}const El=k({leakyRelu_:bb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function wb(n,t){let e=b(n,"a","less","string_or_numeric"),r=b(t,"b","less","string_or_numeric");[e,r]=It(e,r),Nt(e.shape,r.shape);const a={a:e,b:r};return v.runKernel(wu,a)}const wo=k({less_:wb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function _b(n,t){let e=b(n,"a","lessEqual","string_or_numeric"),r=b(t,"b","lessEqual","string_or_numeric");[e,r]=It(e,r),Nt(e.shape,r.shape);const a={a:e,b:r};return v.runKernel(_u,a)}const _o=k({lessEqual_:_b});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ib(n,t,e){if(e<=0)throw new Error("The number of values should be positive.");const r={start:n,stop:t,num:e};return v.runKernel(ya,{},r)}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Nb(n,t=5,e=1,r=1,a=.5){const s=b(n,"x","localResponseNormalization");w(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),w(rr(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let o=s,u=!1;s.rank===3&&(u=!0,o=D(s,[1,s.shape[0],s.shape[1],s.shape[2]]));const c={x:o},l={depthRadius:t,bias:e,alpha:r,beta:a},i=v.runKernel(ba,c,l);return u?D(i,[i.shape[1],i.shape[2],i.shape[3]]):i}const Sb=k({localResponseNormalization_:Nb});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function kb(n){const e={x:b(n,"x","log","float32")};return v.runKernel(Iu,e)}const _r=k({log_:kb});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function vb(n){const e={x:b(n,"x","log1p")};return v.runKernel(Nu,e)}const xl=k({log1p_:vb});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Tb(n,t){w(Hs(n),()=>"The f passed in variableGrads(f) must be a function"),w(t==null||Array.isArray(t)&&t.every(l=>l instanceof Kr),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");const e=t!=null;if(!e){t=[];for(const l in v.registeredVariables)t.push(v.registeredVariables[l])}const r=e?t.filter(l=>!l.trainable):null,a=t.length;t=t.filter(l=>l.trainable),w(t.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${a} variables is trainable.`);const s=!0,{value:o,grads:u}=v.gradients(n,t,null,s);w(u.some(l=>l!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),w(o.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${o.rank} tensor`);const c={};return t.forEach((l,i)=>{u[i]!=null&&(c[l.name]=u[i])}),r!=null&&r.forEach(l=>c[l.name]=null),{value:o,grads:c}}function De(n){return v.customGrad(n)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Eb(n){const e={x:b(n,"x","neg")};return v.runKernel(Ou,e)}const Ne=k({neg_:Eb});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function xb(n){const e={x:b(n,"x","softplus")};return v.runKernel(tc,e)}const $l=k({softplus_:xb});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function $b(n){const t=b(n,"x","logSigmoid");return De(r=>({value:Ne($l(Ne(r))),gradFunc:o=>W(o,Hn(Ne(r)))}))(t)}const Ab=k({logSigmoid_:$b});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Db(n,t){let e=b(n,"a","sub"),r=b(t,"b","sub");[e,r]=It(e,r);const a={a:e,b:r};return v.runKernel(pc,a)}const rt=k({sub_:Db});/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Fb(n,t=-1){const e=b(n,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return De((a,s)=>{const u=Gn(a,t,!0),c=rt(a,u),l=rt(vt(c,"float32"),_r(yt(mn(c),t,!0)));return s([l]),{value:l,gradFunc:(p,d)=>{const[m]=d,f=!0,g=mn(m);return rt(p,W(yt(p,t,f),g))}}})(e)}const Ob=k({logSoftmax_:Fb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Cb(n,t=null,e=!1){const r=b(n,"x","logSumExp"),a=_e(t,r.shape),s=Gn(r,a,!0),o=rt(r,s),u=mn(o),c=yt(u,a),l=_r(c),i=X(D(s,l.shape),l);if(e){const p=be(i.shape,a);return D(i,p)}return i}const Al=k({logSumExp_:Cb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Rb(n,t){const e=b(n,"a","logicalAnd","bool"),r=b(t,"b","logicalAnd","bool");Nt(e.shape,r.shape);const a={a:e,b:r};return v.runKernel(Su,a)}const os=k({logicalAnd_:Rb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Mb(n){const e={x:b(n,"x","logicalNot","bool")};return v.runKernel(ku,e)}const Dl=k({logicalNot_:Mb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Bb(n,t){const e=b(n,"a","logicalOr","bool"),r=b(t,"b","logicalOr","bool");Nt(e.shape,r.shape);const a={a:e,b:r};return v.runKernel(vu,a)}const Fl=k({logicalOr_:Bb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Pb(n,t){const e=b(n,"a","logicalXor","bool"),r=b(t,"b","logicalXor","bool");return Nt(e.shape,r.shape),os(Fl(n,t),Dl(os(n,t)))}const Lb=k({logicalXor_:Pb});/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const is=2147483648;function Wb(n,t,e="left"){const r=b(n,"sortedSequence","searchSorted"),a=b(t,"values","searchSorted"),s=r.shape[r.shape.length-1],o=a.shape[a.shape.length-1],u=D(r,[-1,s]),c=D(a,[-1,o]);if(u.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(u.shape[0]!==c.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(P(c.shape)>=is)throw new Error(`values tensor size must less than ${is}`);if(u.shape[1]>=is)throw new Error(`trailing dim_size must less than ${is} for int32 output type, was ${u.shape[1]}`);const l={sortedSequence:u,values:c},i={side:e};return v.runKernel(Ba,l,i)}const Io=k({searchSorted_:Wb});/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function zb(n,t){return Io(n,t,"left")}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Vb(n,t,e,r,a){const s=b(n,"x","maxPool"),o=1;let u=s,c=!1;s.rank===3&&(c=!0,u=D(s,[1,s.shape[0],s.shape[1],s.shape[2]])),w(u.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${u.rank}.`),w(xe(e,o),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${o}'`),ye("maxPool",r,a);const l={x:u},i={filterSize:t,strides:e,pad:r,dimRoundingMode:a},p=v.runKernel(_a,l,i);return c?D(p,[p.shape[1],p.shape[2],p.shape[3]]):p}const Ol=k({maxPool_:Vb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Hb(n,t=[1,1,1],e,r,a,s="NDHWC"){const o=b(n,"x","maxPool3d");let u=o,c=!1;o.rank===4&&(c=!0,u=D(o,[1,o.shape[0],o.shape[1],o.shape[2],o.shape[3]])),w(u.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${u.rank}.`),w(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),ye("maxPool3d",r,a);const l={x:u},i={filterSize:t,strides:e,pad:r,dimRoundingMode:a,dataFormat:s},p=v.runKernel(xu,l,i);return c?D(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}const Ub=k({maxPool3d_:Hb});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function jb(n,t,e,r,a=!1){const o={x:b(n,"x","maxPoolWithArgmax")},u={filterSize:t,strides:e,pad:r,includeBatchInIndex:a},c=v.runKernel($u,o,u);return{result:c[0],indexes:c[1]}}const Gb=k({maxPoolWithArgmax_:jb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function qb(n,t){let e=b(n,"a","maximum"),r=b(t,"b","maximum");[e,r]=It(e,r),e.dtype==="bool"&&(e=vt(e,"int32"),r=vt(r,"int32")),Nt(e.shape,r.shape);const a={a:e,b:r};return v.runKernel(Eu,a)}const Cl=k({maximum_:qb});/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Kb(n,t=null,e=!1){const a={x:b(n,"x","mean")},s={axis:t,keepDims:e};return v.runKernel(Ia,a,s)}const us=k({mean_:Kb});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function qn(n,t="float32"){if(ee(n),t==="complex64"){const r=qn(n,"float32"),a=qn(n,"float32");return He(r,a)}const e=or(P(n),t);return v.makeTensor(e,n,t)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function hn(n,t="float32"){if(ee(n),t==="complex64"){const r=hn(n,"float32"),a=qn(n,"float32");return He(r,a)}const e=$i(P(n),t);return v.makeTensor(e,n,t)}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Xb(n,t,{indexing:e="xy"}={}){if(e!=="xy"&&e!=="ij")throw new TypeError(`${e} is not a valid third argument to meshgrid`);if(n===void 0)return[];let r=b(n,"x","meshgrid",n instanceof Pt?n.dtype:"float32");if(t===void 0)return[r];let a=b(t,"y","meshgrid",t instanceof Pt?t.dtype:"float32");const s=P(r.shape),o=P(a.shape);return e==="xy"?(r=D(r,[1,-1]),a=D(a,[-1,1]),[lt(hn([o,1],r.dtype),r),lt(a,hn([1,s],a.dtype))]):(r=D(r,[-1,1]),a=D(a,[1,-1]),[lt(r,hn([1,o],r.dtype)),lt(hn([s,1],a.dtype),a)])}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Jb(n,t){let e=b(n,"a","minimum"),r=b(t,"b","minimum");[e,r]=It(e,r),e.dtype==="bool"&&(e=vt(e,"int32"),r=vt(r,"int32")),Nt(e.shape,r.shape);const a={a:e,b:r};return v.runKernel(Au,a)}const cs=k({minimum_:Jb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Yb(n,t,e){w(e==="reflect"||e==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${e}.`);const r=b(n,"x","mirrorPad");if(r.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");w(t.length===r.rank,()=>`Padding doesn't match input. Must be ${r.rank}. Got ${t.length}.`);const a=e==="reflect"?1:0;for(let u=0;u<r.rank;u++)w(t[u].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),w(t[u][0]>=0&&t[u][0]<=r.shape[u]-a&&t[u][1]>=0&&t[u][1]<=r.shape[u]-a,()=>`Padding in dimension ${u} cannot be greater than or equal to ${r.shape[u]-a} or less than 0 for input of shape ${r.shape}`);const s={paddings:t,mode:e},o={x:r};return v.runKernel(Sa,o,s)}const Zb=k({mirrorPad_:Yb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Qb(n,t){let e=b(n,"a","mod"),r=b(t,"b","mod");[e,r]=It(e,r);const a={a:e,b:r};return v.runKernel(Du,a)}const tw=k({mod_:Qb});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ew(n,t=null,e=!1){n=b(n,"x","moments");const r=_e(t,n.shape),a=us(n,r,e);let s=a.shape;e||(s=be(a.shape,r));const o=we(rt(vt(n,"float32"),D(a,s))),u=us(o,r,e);return{mean:a,variance:u}}const nw=k({moments_:ew});function rw(n,t,e,r){const a=b(t,"data","multiRNNCell"),s=Xr(e,"c","multiRNNCell"),o=Xr(r,"h","multiRNNCell");let u=a;const c=[];for(let p=0;p<n.length;p++){const d=n[p](u,s[p],o[p]);c.push(d[0]),c.push(d[1]),u=d[1]}const l=[],i=[];for(let p=0;p<c.length;p+=2)l.push(c[p]),i.push(c[p+1]);return[l,i]}const sw=k({multiRNNCell_:rw});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function aw(n,t,e,r=!1){const a=b(n,"logits","multinomial"),s=a.size,o=a.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(o>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${o}`);e=e||Math.random();const c={logits:o===1?D(a,[1,-1]):a},l={numSamples:t,seed:e,normalized:r},i=v.runKernel(ka,c,l);return o===1?D(i,[i.size]):i}const ow=k({multinomial_:aw});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function iw(n,t){let e=b(n,"a","notEqual","string_or_numeric"),r=b(t,"b","notEqual","string_or_numeric");[e,r]=It(e,r),Nt(e.shape,r.shape);const a={a:e,b:r};return v.runKernel(Cu,a)}const Rl=k({notEqual_:iw});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function uw(n,t,e=1,r=0,a="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);const o={indices:b(n,"indices","oneHot","int32")},u={dtype:a,depth:t,onValue:e,offValue:r};return v.runKernel(xa,o,u)}const cw=k({oneHot_:uw});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function lw(n){const e={x:b(n,"x","onesLike")};return v.runKernel(Ru,e)}const pw=k({onesLike_:lw});function dw(n,t){const e=b(n,"v1","outerProduct"),r=b(t,"v2","outerProduct");w(e.rank===1&&r.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${e.rank} and ${r.rank}.`);const a=D(e,[-1,1]),s=D(r,[1,-1]);return lt(a,s)}const mw=k({outerProduct_:dw});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function hw(n,t,e=0){const r=b(n,"x","pad");if(r.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");const a={paddings:t,constantValue:e},s={x:r};return v.runKernel($a,s,a)}const Ir=k({pad_:hw});function fw(n,t,e=0){return w(t.length===2,()=>"Invalid number of paddings. Must be length of 2."),Ir(n,[t],e)}const gw=k({pad1d_:fw});function yw(n,t,e=0){return w(t.length===2&&t[0].length===2&&t[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Ir(n,t,e)}const bw=k({pad2d_:yw});function ww(n,t,e=0){return w(t.length===3&&t[0].length===2&&t[1].length===2&&t[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Ir(n,t,e)}const _w=k({pad3d_:ww});function Iw(n,t,e=0){return w(t.length===4&&t[0].length===2&&t[1].length===2&&t[2].length===2&&t[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Ir(n,t,e)}const Nw=k({pad4d_:Iw});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Sw(n,t,e){const r=b(n,"x","spaceToBatchND");w(r.rank>=1+t.length,()=>`input rank ${r.rank} should be > than [blockShape] ${t.length}`),w(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),w(r.shape.reduce((o,u,c)=>c>0&&c<=t.length?o&&(u+e[c-1][0]+e[c-1][1])%t[c-1]===0:o,!0),()=>`input spatial dimensions ${r.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);const a={x:r},s={blockShape:t,paddings:e};return v.runKernel(nc,a,s)}const Ml=k({spaceToBatchND_:Sw});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function kw(n,t,e,r,a,s,o){a==null&&(a=[1,1]),s==null&&(s=1),r===0&&(r="valid");const u=b(n,"x","maxPool");let c=u,l=!1;u.rank===3&&(l=!0,c=D(u,[1,u.shape[0],u.shape[1],u.shape[2]])),w(xe(s,a),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${a}'`);const i=Wn(c.shape,t,s,a,r),p=[i.dilationHeight,i.dilationWidth];let d;r==="same"?d=Tw([i.filterHeight,i.filterWidth],p):d=[[0,0],[0,0]];const m=p[0]===1&&p[1]===1,[f,g]=vw([i.inHeight,i.inWidth],p,d),y=m?r:"valid",_=m?c:Ml(c,p,f),I=(e==="avg"?()=>hl(_,t,s,y,o):()=>Ol(_,t,s,y,o))(),T=m?I:fl(I,p,g);return l?D(T,[T.shape[1],T.shape[2],T.shape[3]]):T}function vw(n,t,e){const r=e.map(i=>i[0]),a=e.map(i=>i[1]),s=n.concat(r,a),o=t.map((i,p)=>(i-s[p]%i)%i),u=a.map((i,p)=>i+o[p]),c=t.map((i,p)=>[r[p],u[p]]),l=t.map((i,p)=>[0,o[p]]);return[c,l]}function Tw(n,t){const r=n.map((o,u)=>o+(o-1)*(t[u]-1)).map(o=>o-1),a=r.map(o=>Math.floor(o/2)),s=r.map((o,u)=>o-a[u]);return r.map((o,u)=>[a[u],s[u]])}const Ew=k({pool_:kw});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function xw(n,t){const e=b(n,"x","prelu"),r=b(t,"alpha","prelu"),a={x:e,alpha:r};return v.runKernel(Aa,a)}const Bl=k({prelu_:xw});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function $w(n,t=null,e=!1){let r=b(n,"x","prod");r.dtype==="bool"&&(r=vt(r,"int32"));const a={x:r},s={axis:t,keepDims:e};return v.runKernel(Da,a,s)}const Aw=k({prod_:$w});/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Dw(n,t,e,r){const a=n.map((i,p)=>b(i,`tensors${p}`,"raggedGather","int32")),s=b(t,"paramsDenseValues","raggedGather"),o=b(e,"indices","raggedGather","int32"),u={paramsNestedSplits:a,paramsDenseValues:s,indices:o},c={outputRaggedRank:r},l=v.runKernel(fh,u,c);return{outputNestedSplits:l.slice(0,l.length-1),outputDenseValues:l[l.length-1]}}const Fw=k({raggedGather_:Dw});/**
 * @license
 * Copyright 2022 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ow(n,t,e){const r=b(n,"starts","raggedRange"),a=b(t,"limits","raggedRange",r.dtype),s=b(e,"deltas","raggedRange",r.dtype),o={starts:r,limits:a,deltas:s},u=v.runKernel(gh,o);return{rtNestedSplits:u[0],rtDenseValues:u[1]}}const Cw=k({raggedRange_:Ow});/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Rw(n,t,e,r,a){const s=b(n,"shape","raggedTensorToTensor","int32"),o=b(t,"values","raggedTensorToTensor"),u=b(e,"defaultValue","raggedTensorToTensor",o.dtype),c=r.map((p,d)=>b(p,`tensors${d}`,"raggedTensorToTensor","int32")),l={shape:s,values:o,defaultValue:u,rowPartitionTensors:c},i={rowPartitionTypes:a};return v.runKernel(yh,l,i)}const Mw=k({raggedTensorToTensor_:Rw});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Bw(n,t,e){ee(n);const r=P(n);let a=null;if(e==null||e==="float32")a=new Float32Array(r);else if(e==="int32")a=new Int32Array(r);else if(e==="bool")a=new Uint8Array(r);else throw new Error(`Unknown data type ${e}`);for(let s=0;s<r;s++)a[s]=t();return v.makeTensor(a,n,e)}const Pw=k({rand_:Bw});var No={exports:{}};No.exports,function(n){(function(t,e,r){function a(c){var l=this,i=u();l.next=function(){var p=2091639*l.s0+l.c*23283064365386963e-26;return l.s0=l.s1,l.s1=l.s2,l.s2=p-(l.c=p|0)},l.c=1,l.s0=i(" "),l.s1=i(" "),l.s2=i(" "),l.s0-=i(c),l.s0<0&&(l.s0+=1),l.s1-=i(c),l.s1<0&&(l.s1+=1),l.s2-=i(c),l.s2<0&&(l.s2+=1),i=null}function s(c,l){return l.c=c.c,l.s0=c.s0,l.s1=c.s1,l.s2=c.s2,l}function o(c,l){var i=new a(c),p=l&&l.state,d=i.next;return d.int32=function(){return i.next()*4294967296|0},d.double=function(){return d()+(d()*2097152|0)*11102230246251565e-32},d.quick=d,p&&(typeof p=="object"&&s(p,i),d.state=function(){return s(i,{})}),d}function u(){var c=4022871197,l=function(i){i=String(i);for(var p=0;p<i.length;p++){c+=i.charCodeAt(p);var d=.02519603282416938*c;c=d>>>0,d-=c,d*=c,c=d>>>0,d-=c,c+=d*4294967296}return(c>>>0)*23283064365386963e-26};return l}e&&e.exports?e.exports=o:this.alea=o})(ve,n)}(No);var Lw=No.exports,So={exports:{}};So.exports,function(n){(function(t,e,r){function a(u){var c=this,l="";c.x=0,c.y=0,c.z=0,c.w=0,c.next=function(){var p=c.x^c.x<<11;return c.x=c.y,c.y=c.z,c.z=c.w,c.w^=c.w>>>19^p^p>>>8},u===(u|0)?c.x=u:l+=u;for(var i=0;i<l.length+64;i++)c.x^=l.charCodeAt(i)|0,c.next()}function s(u,c){return c.x=u.x,c.y=u.y,c.z=u.z,c.w=u.w,c}function o(u,c){var l=new a(u),i=c&&c.state,p=function(){return(l.next()>>>0)/4294967296};return p.double=function(){do var d=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(d+m)/(1<<21);while(f===0);return f},p.int32=l.next,p.quick=p,i&&(typeof i=="object"&&s(i,l),p.state=function(){return s(l,{})}),p}e&&e.exports?e.exports=o:this.xor128=o})(ve,n)}(So);var Ww=So.exports,ko={exports:{}};ko.exports,function(n){(function(t,e,r){function a(u){var c=this,l="";c.next=function(){var p=c.x^c.x>>>2;return c.x=c.y,c.y=c.z,c.z=c.w,c.w=c.v,(c.d=c.d+362437|0)+(c.v=c.v^c.v<<4^(p^p<<1))|0},c.x=0,c.y=0,c.z=0,c.w=0,c.v=0,u===(u|0)?c.x=u:l+=u;for(var i=0;i<l.length+64;i++)c.x^=l.charCodeAt(i)|0,i==l.length&&(c.d=c.x<<10^c.x>>>4),c.next()}function s(u,c){return c.x=u.x,c.y=u.y,c.z=u.z,c.w=u.w,c.v=u.v,c.d=u.d,c}function o(u,c){var l=new a(u),i=c&&c.state,p=function(){return(l.next()>>>0)/4294967296};return p.double=function(){do var d=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(d+m)/(1<<21);while(f===0);return f},p.int32=l.next,p.quick=p,i&&(typeof i=="object"&&s(i,l),p.state=function(){return s(l,{})}),p}e&&e.exports?e.exports=o:this.xorwow=o})(ve,n)}(ko);var zw=ko.exports,vo={exports:{}};vo.exports,function(n){(function(t,e,r){function a(u){var c=this;c.next=function(){var i=c.x,p=c.i,d,m;return d=i[p],d^=d>>>7,m=d^d<<24,d=i[p+1&7],m^=d^d>>>10,d=i[p+3&7],m^=d^d>>>3,d=i[p+4&7],m^=d^d<<7,d=i[p+7&7],d=d^d<<13,m^=d^d<<9,i[p]=m,c.i=p+1&7,m};function l(i,p){var d,m=[];if(p===(p|0))m[0]=p;else for(p=""+p,d=0;d<p.length;++d)m[d&7]=m[d&7]<<15^p.charCodeAt(d)+m[d+1&7]<<13;for(;m.length<8;)m.push(0);for(d=0;d<8&&m[d]===0;++d);for(d==8?m[7]=-1:m[d],i.x=m,i.i=0,d=256;d>0;--d)i.next()}l(c,u)}function s(u,c){return c.x=u.x.slice(),c.i=u.i,c}function o(u,c){u==null&&(u=+new Date);var l=new a(u),i=c&&c.state,p=function(){return(l.next()>>>0)/4294967296};return p.double=function(){do var d=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(d+m)/(1<<21);while(f===0);return f},p.int32=l.next,p.quick=p,i&&(i.x&&s(i,l),p.state=function(){return s(l,{})}),p}e&&e.exports?e.exports=o:this.xorshift7=o})(ve,n)}(vo);var Vw=vo.exports,To={exports:{}};To.exports,function(n){(function(t,e,r){function a(u){var c=this;c.next=function(){var i=c.w,p=c.X,d=c.i,m,f;return c.w=i=i+1640531527|0,f=p[d+34&127],m=p[d=d+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=p[d]=f^m,c.i=d,f+(i^i>>>16)|0};function l(i,p){var d,m,f,g,y,_=[],S=128;for(p===(p|0)?(m=p,p=null):(p=p+"\0",m=0,S=Math.max(S,p.length)),f=0,g=-32;g<S;++g)p&&(m^=p.charCodeAt((g+32)%p.length)),g===0&&(y=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,g>=0&&(y=y+1640531527|0,d=_[g&127]^=m+y,f=d==0?f+1:0);for(f>=128&&(_[(p&&p.length||0)&127]=-1),f=127,g=4*128;g>0;--g)m=_[f+34&127],d=_[f=f+1&127],m^=m<<13,d^=d<<17,m^=m>>>15,d^=d>>>12,_[f]=m^d;i.w=y,i.X=_,i.i=f}l(c,u)}function s(u,c){return c.i=u.i,c.w=u.w,c.X=u.X.slice(),c}function o(u,c){u==null&&(u=+new Date);var l=new a(u),i=c&&c.state,p=function(){return(l.next()>>>0)/4294967296};return p.double=function(){do var d=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(d+m)/(1<<21);while(f===0);return f},p.int32=l.next,p.quick=p,i&&(i.X&&s(i,l),p.state=function(){return s(l,{})}),p}e&&e.exports?e.exports=o:this.xor4096=o})(ve,n)}(To);var Hw=To.exports,Eo={exports:{}};Eo.exports,function(n){(function(t,e,r){function a(u){var c=this,l="";c.next=function(){var p=c.b,d=c.c,m=c.d,f=c.a;return p=p<<25^p>>>7^d,d=d-m|0,m=m<<24^m>>>8^f,f=f-p|0,c.b=p=p<<20^p>>>12^d,c.c=d=d-m|0,c.d=m<<16^d>>>16^f,c.a=f-p|0},c.a=0,c.b=0,c.c=-1640531527,c.d=1367130551,u===Math.floor(u)?(c.a=u/4294967296|0,c.b=u|0):l+=u;for(var i=0;i<l.length+20;i++)c.b^=l.charCodeAt(i)|0,c.next()}function s(u,c){return c.a=u.a,c.b=u.b,c.c=u.c,c.d=u.d,c}function o(u,c){var l=new a(u),i=c&&c.state,p=function(){return(l.next()>>>0)/4294967296};return p.double=function(){do var d=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(d+m)/(1<<21);while(f===0);return f},p.int32=l.next,p.quick=p,i&&(typeof i=="object"&&s(i,l),p.state=function(){return s(l,{})}),p}e&&e.exports?e.exports=o:this.tychei=o})(ve,n)}(Eo);var Uw=Eo.exports,Pl={exports:{}},jw={},Gw=Object.freeze({__proto__:null,default:jw}),Je=kh(Gw);(function(n){(function(t,e,r){var a=256,s=6,o=52,u="random",c=r.pow(a,s),l=r.pow(2,o),i=l*2,p=a-1,d;function m(T,x,A){var F=[];x=x==!0?{entropy:!0}:x||{};var C=_(y(x.entropy?[T,I(e)]:T??S(),3),F),M=new f(F),B=function(){for(var V=M.g(s),j=c,q=0;V<l;)V=(V+q)*a,j*=a,q=M.g(1);for(;V>=i;)V/=2,j/=2,q>>>=1;return(V+q)/j};return B.int32=function(){return M.g(4)|0},B.quick=function(){return M.g(4)/4294967296},B.double=B,_(I(M.S),e),(x.pass||A||function(V,j,q,et){return et&&(et.S&&g(et,M),V.state=function(){return g(M,{})}),q?(r[u]=V,j):V})(B,C,"global"in x?x.global:this==r,x.state)}function f(T){var x,A=T.length,F=this,C=0,M=F.i=F.j=0,B=F.S=[];for(A||(T=[A++]);C<a;)B[C]=C++;for(C=0;C<a;C++)B[C]=B[M=p&M+T[C%A]+(x=B[C])],B[M]=x;(F.g=function(V){for(var j,q=0,et=F.i,J=F.j,ut=F.S;V--;)j=ut[et=p&et+1],q=q*a+ut[p&(ut[et]=ut[J=p&J+j])+(ut[J]=j)];return F.i=et,F.j=J,q})(a)}function g(T,x){return x.i=T.i,x.j=T.j,x.S=T.S.slice(),x}function y(T,x){var A=[],F=typeof T,C;if(x&&F=="object")for(C in T)try{A.push(y(T[C],x-1))}catch{}return A.length?A:F=="string"?T:T+"\0"}function _(T,x){for(var A=T+"",F,C=0;C<A.length;)x[p&C]=p&(F^=x[p&C]*19)+A.charCodeAt(C++);return I(x)}function S(){try{var T;return d&&(T=d.randomBytes)?T=T(a):(T=new Uint8Array(a),(t.crypto||t.msCrypto).getRandomValues(T)),I(T)}catch{var x=t.navigator,A=x&&x.plugins;return[+new Date,t,A,t.screen,I(e)]}}function I(T){return String.fromCharCode.apply(0,T)}if(_(r.random(),e),n.exports){n.exports=m;try{d=Je}catch{}}else r["seed"+u]=m})(typeof self<"u"?self:ve,[],Math)})(Pl);var qw=Pl.exports,Kw=Lw,Xw=Ww,Jw=zw,Yw=Vw,Zw=Hw,Qw=Uw,fn=qw;fn.alea=Kw,fn.xor128=Xw,fn.xorwow=Jw,fn.xorshift7=Yw,fn.xor4096=Zw,fn.tychei=Qw;var xo=fn;/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class $o{constructor(t,e,r,a,s){this.mean=t,this.stdDev=e,this.dtype=r,this.nextVal=NaN,this.truncated=a,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);const o=s||Math.random();this.random=xo.alea(o.toString())}nextValue(){if(!isNaN(this.nextVal)){const a=this.nextVal;return this.nextVal=NaN,a}let t,e,r=!1;for(;!r;){let a,s,o;do a=2*this.random()-1,s=2*this.random()-1,o=a*a+s*s;while(o>=1||o===0);const u=Math.sqrt(-2*Math.log(o)/o);t=this.mean+this.stdDev*a*u,e=this.mean+this.stdDev*s*u,(!this.truncated||this.isValidTruncated(t))&&(r=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}}class t_{constructor(t,e,r,a){this.alpha=t,this.beta=1/e,this.dtype=r;const s=a||Math.random();this.randu=xo.alea(s.toString()),this.randn=new $o(0,1,r,!1,this.randu()),t<1?this.d=t+2/3:this.d=t-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let t,e,r,a,s,o;for(;;){do a=this.randn.nextValue(),o=1+this.c*a;while(o<=0);if(o*=o*o,t=a*a,e=1-.331*t*t,r=.5*t+this.d*(1-o+Math.log(o)),s=this.randu(),s<e||Math.log(s)<r)break}return o=1/this.beta*this.d*o,this.alpha<1&&(o*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(o)}convertValue(t){return this.dtype==="float32"?t:Math.round(t)}}class e_{constructor(t=0,e=1,r,a){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=r,a==null&&(a=Math.random()),typeof a=="number"&&(a=a.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=xo.alea(a)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function n_(n,t,e=1,r="float32",a){if(ee(n),e==null&&(e=1),r==null&&(r="float32"),r!=="float32"&&r!=="int32")throw new Error(`Unsupported data type ${r}`);const s=new t_(t,e,r,a),o=ge(n,r);for(let u=0;u<o.values.length;u++)o.values[u]=s.nextValue();return o.toTensor()}const r_=k({randomGamma_:n_});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function s_(n,t=0,e=1,r,a){if(ee(n),r!=null&&r==="bool")throw new Error(`Unsupported data type ${r}`);const s=new $o(t,e,r,!1,a),o=ge(n,r);for(let u=0;u<o.values.length;u++)o.values[u]=s.nextValue();return o.toTensor()}const Ll=k({randomNormal_:s_});/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function a_(n,t,e){if(t!=null&&t==="bool")throw new Error(`Unsupported data type ${t}`);return Ll(n,0,1,t,e)}const o_=k({randomStandardNormal_:a_});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function i_(n,t=0,e=1,r="float32",a){ee(n);const s=ge(n,r),o=new e_(t,e,null,a);for(let u=0;u<s.values.length;u++)s.values[u]=o.nextValue();return s.toTensor()}const Ao=k({randomUniform_:i_});/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function u_(n,t,e,r){return Ao(n,t,e,"int32",r)}const c_=k({randomUniformInt_:u_});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Nr(n,t,e=1,r="float32"){if(e===0)throw new Error("Cannot have a step of zero");const a={start:n,stop:t,step:e,dtype:r};return v.runKernel(Pu,{},a)}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function l_(n){const e={input:b(n,"input","real")};return v.runKernel(bh,e)}const Sr=k({real_:l_});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function p_(n){const e={x:b(n,"x","reciprocal")};return v.runKernel(Lu,e)}const d_=k({reciprocal_:p_});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function m_(n){const e={x:b(n,"x","relu")};return v.runKernel(Wu,e)}const ls=k({relu_:m_});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function h_(n){const e={x:b(n,"x","relu6")};return v.runKernel(Uu,e)}const Wl=k({relu6_:h_});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function f_(n,t){const r={x:b(n,"x","reverse")},a={dims:t};return v.runKernel(Ca,r,a)}const gn=k({reverse_:f_});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function g_(n){const t=b(n,"x","reverse");return w(t.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${t.rank}.`),gn(t,0)}const y_=k({reverse1d_:g_});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function b_(n,t){const e=b(n,"x","reverse");return w(e.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${e.rank}.`),gn(e,t)}const w_=k({reverse2d_:b_});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function __(n,t){const e=b(n,"x","reverse");return w(e.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${e.rank}.`),gn(e,t)}const I_=k({reverse3d_:__});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function N_(n,t){const e=b(n,"x","reverse");return w(e.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${e.rank}.`),gn(e,t)}const S_=k({reverse4d_:N_});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function k_(n){const e={x:b(n,"x","round")};return v.runKernel(ju,e)}const zl=k({round_:k_});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function v_(n){const e={x:b(n,"x","rsqrt","float32")};return v.runKernel(Gu,e)}const T_=k({rsqrt_:v_});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function E_(n){const e={x:b(n,"x","selu")};return v.runKernel(Ku,e)}const x_=k({selu_:E_});function $_(n,t,e,r,a,s=[1,1],o="NHWC"){const u=b(n,"x","separableConv2d"),c=b(t,"depthwiseFilter","separableConv2d"),l=b(e,"pointwiseFilter","separableConv2d");let i=u,p=!1;if(u.rank===3&&(p=!0,i=D(u,[1,u.shape[0],u.shape[1],u.shape[2]])),o==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");w(i.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${i.rank}.`),w(c.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${c.rank}.`),w(l.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${c.rank}.`),w(l.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${l.shape[0]}.`),w(l.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${l.shape[1]}.`);const d=c.shape[2],m=c.shape[3];w(l.shape[2]===d*m,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${d*m}, but got ${l.shape[2]}.`);const f=go(i,c,r,a,o,s),y=ns(f,l,1,"valid",o);return p?D(y,[y.shape[1],y.shape[2],y.shape[3]]):y}const A_=k({separableConv2d_:$_});/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */async function D_(n,t){const e=b(n,"x","setdiff1d"),r=b(t,"y","setdiff1d");w(e.dtype===r.dtype,()=>`x and y should have the same dtype, but got x (${e.dtype}) and y (${r.dtype}).`),w(e.rank===1,()=>`x should be 1D tensor, but got x (${e.shape}).`),w(r.rank===1,()=>`y should be 1D tensor, but got y (${r.shape}).`);const a=await e.data(),s=await r.data(),o=new Set(s);let u=0;for(let i=0;i<a.length;i++)o.has(a[i])||u++;const c=new mr([u],e.dtype),l=new mr([u],"int32");for(let i=0,p=0;i<a.length;i++)o.has(a[i])||(c.values[p]=a[i],l.values[p]=i,p++);return[c.toTensor(),l.toTensor()]}const F_=D_;/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function O_(n){const e={x:b(n,"x","sign")};return v.runKernel(Zu,e)}const C_=k({sign_:O_});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function R_(n){const e={x:b(n,"x","sin","float32")};return v.runKernel(Ju,e)}const M_=k({sin_:R_});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function B_(n){const e={x:b(n,"x","sinh")};return v.runKernel(Yu,e)}const P_=k({sinh_:B_});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function L_(n,t,e){const r=b(n,"x","slice1d");return w(r.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${r.rank} tensor`),dt(r,[t],[e])}const W_=k({slice1d_:L_});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function z_(n,t,e){const r=b(n,"x","slice2d");return w(r.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${r.rank} tensor`),dt(r,t,e)}const V_=k({slice2d_:z_});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function H_(n,t,e){const r=b(n,"x","slice3d");return w(r.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${r.rank} tensor`),dt(r,t,e)}const U_=k({slice3d_:H_});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function j_(n,t,e){const r=b(n,"x","slice4d");return w(r.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${r.rank} tensor`),dt(r,t,e)}const G_=k({slice4d_:j_});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function q_(n,t=-1){const e=b(n,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);const r={logits:e},a={dim:t};return v.runKernel(La,r,a)}const K_=k({softmax_:q_});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function X_(n){w(n.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${n.dtype}.`);const t={input:n};return v.runKernel(ch,t)}const Do=k({fft_:X_});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function J_(n){w(n.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${n.dtype}.`);const t={input:n};return v.runKernel(lh,t)}const ps=k({ifft_:J_});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Y_(n){const t=n.shape[n.shape.length-1],e=n.size/t;let r;if(t<=2){const a=D(n,[e,t]);r=ps(a)}else{const a=[e,2*(t-1)],s=D(Sr(n),[e,t]),o=D(as(n),[e,t]),u=gn(dt(s,[0,1],[e,t-2]),1),c=W(gn(dt(o,[0,1],[e,t-2]),1),ot(-1)),l=Wt([s,u],1),i=Wt([o,c],1),p=D(He(l,i),[a[0],a[1]]);r=ps(p)}if(r=Sr(r),n.rank===3&&n.shape[0]!==0){const a=r,s=n.shape[0];r=D(r,[s,r.shape[0]/s,r.shape[1]]),a.dispose()}return r}const Vl=k({irfft_:Y_});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Z_(n,t,e=0){const a={x:b(n,"x","split")},s={numOrSizeSplits:t,axis:e};return v.runKernel(rc,a,s)}const kr=k({split_:Z_});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Q_(n,t){w(n.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${n.dtype}`);let e=n.shape[n.shape.length-1];const r=n.size/e;let a;if(t!=null&&t<e){const f=n.shape.map(y=>0),g=n.shape.map(y=>y);g[n.shape.length-1]=t,a=dt(n,f,g),e=t}else if(t!=null&&t>e){const f=n.shape.map(g=>g);f[n.shape.length-1]=t-e,a=Wt([n,qn(f)],n.shape.length-1),e=t}else a=n;const s=re(a),o=D(He(a,s),[r,e]),u=Do(o),c=Math.floor(e/2)+1,l=Sr(u),i=as(u),p=kr(l,[c,e-c],l.shape.length-1),d=kr(i,[c,e-c],i.shape.length-1),m=a.shape.slice();return m[a.shape.length-1]=c,D(He(p[0],d[0]),m)}const Fo=k({rfft_:Q_});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function t0(n,t){let e=b(n,"a","squaredDifference"),r=b(t,"b","squaredDifference");[e,r]=It(e,r),Nt(e.shape,r.shape);const a={a:e,b:r},s={};return v.runKernel(ic,a,s)}const Hl=k({squaredDifference_:t0});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function e0(n,t){const e=b(n,"x","squeeze","string_or_numeric");return D(e,Vm(e.shape,t).newShape)}const Oo=k({squeeze_:e0});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function n0(n,t=0){const e=Xr(n,"tensors","stack","string_or_numeric");w(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&w(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");const r=e,a={axis:t};return v.runKernel(Mu,r,a)}const Fe=k({stack_:n0});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function r0(n,t=0){const r={x:b(n,"x","step")},a={alpha:t};return v.runKernel(ja,r,a)}const Ul=k({step_:r0});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function s0(n,t,e,r,a=0,s=0,o=0,u=0,c=0){const i={x:b(n,"x","stridedSlice","string_or_numeric")},p={begin:t,end:e,strides:r,beginMask:a,endMask:s,ellipsisMask:o,newAxisMask:u,shrinkAxisMask:c};return v.runKernel(Va,i,p)}const a0=k({stridedSlice_:s0});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function o0(n){const e={x:b(n,"x","tan","float32")};return v.runKernel(dc,e)}const i0=k({tan_:o0});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function le(n,t){An(n);const e=Ve(n,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return Ue(n,null,e,t)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function vr(n,t,e){if(An(n),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");const r=Ve(n,e);if(r.length!==2&&r.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(r.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return Ue(n,t,r,e)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function jl(n,t,e){if(An(n),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");const r=Ve(n,e);if(r.length!==3&&r.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(r.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return Ue(n,t,r,e)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function u0(n,t,e){if(An(n),t!=null&&t.length!==4)throw new Error("tensor4d() requires shape to have four numbers");const r=Ve(n,e);if(r.length!==4&&r.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(r.length===1&&t==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return Ue(n,t,r,e)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function c0(n,t,e){if(An(n),t!=null&&t.length!==5)throw new Error("tensor5d() requires shape to have five numbers");const r=Ve(n,e);if(r.length!==5&&r.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(r.length===1&&t==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return Ue(n,t,r,e)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function l0(n,t,e){if(An(n),t!=null&&t.length!==6)throw new Error("tensor6d() requires shape to have six numbers");const r=Ve(n,e);if(r.length!==6&&r.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(r.length===1&&t==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return t=t||r,Ue(n,t,r,e)}function p0(n,t,e){const r=t.rank>1?t.shape[t.rank-1]:1,a=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${n}, sliceDim: ${r}, and batchDim: ${a}.`;if(e.rank<a)throw new Error(s+` update.rank < ${a}. `);if(n.length<r+(e.rank-a))throw new Error(s+` Output shape length < ${r+(e.rank-a)}`);if(e.rank!==a+n.length-r)throw new Error(s+` update.rank != ${a+n.length-r}`);for(let o=0;o<a;++o)if(e.shape[o]!==t.shape[o])throw new Error(s+` updates.shape[${o}] (${e.shape[o]}) != indices.shape[${o}] (${t.shape[o]}).`);for(let o=0;o<e.rank-a;++o)if(e.shape[o+a]!==n[o+r])throw new Error(s+` updates.shape[${o+a}] (${e.shape[o+a]}) != shape[${o+a}] (${n[o+a]})`)}function Gl(n,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(n.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${n.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(n.size===0)throw new Error(`Updates specified for empty output. updates shape: ${n.shape}`)}p0(e,t,n)}function Co(n,t,e){const r=t.shape.length,a=r>1?t.shape[r-1]:1,s=e.length;let o=1;for(let p=a;p<s;++p)o*=e[p];const u=a<1?1:a,c=P(t.shape)/u,l=[...$t(e.slice(0,a)),1],i=P(e);return{sliceRank:a,numUpdates:c,sliceSize:o,strides:l,outputSize:i}}/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function d0(n,t,e){const r=b(n,"tensor","tensorScatterupdate"),a=b(t,"indices","tensorScatterupdate","int32"),s=b(e,"updates","tensorScatterupdate");if(Gl(s,a,r.shape),r.dtype!==s.dtype)throw new Error(`tensor and updates must have the same dtype, instead they are ${r.dtype} and ${s.dtype}.`);const o={tensor:r,indices:a,updates:s},u={};return v.runKernel(Ma,o,u)}const m0=k({tensorScatterUpdate_:d0});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function h0(n,t=1,e=!0){const r=b(n,"x","topk");if(r.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");const a=r.shape[r.shape.length-1];if(t<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>a)throw new Error(`'k' passed to topk() must be <= the last dimension (${a}) but got ${t}`);const s={x:r},o={k:t,sorted:e},[u,c]=v.runKernel(Ha,s,o);return{values:u,indices:c}}const f0=k({topk_:h0});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function g0(n,t=0,e=1,r,a){if(ee(n),r!=null&&r==="bool")throw new Error("Unsupported data type $ { dtype }");const s=new $o(t,e,r,!0,a),o=ge(n,r);for(let u=0;u<o.values.length;u++)o.values[u]=s.nextValue();return o.toTensor()}const y0=k({truncatedNormal_:g0});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function b0(n,t=0){const e=b(n,"x","unique","string_or_numeric");w(e.rank>0,()=>"The input tensor must be at least 1D");const r={x:e},a={axis:t},[s,o]=v.runKernel(hc,r,a);return{values:s,indices:o}}const w0=k({unique_:b0});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function _0(n,t,e){const r=b(n,"x","unsortedSegmentSum"),a=b(t,"segmentIds","unsortedSegmentSum","int32");w(rr(e),()=>"numSegments must be of dtype int");const s={x:r,segmentIds:a},o={numSegments:e};return v.runKernel(Ih,s,o)}const I0=k({unsortedSegmentSum_:_0});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function N0(n,t=0){const e=b(n,"x","unstack","string_or_numeric");w(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);const r={value:e},a={axis:t};return v.runKernel(fc,r,a)}const yn=k({unstack_:N0});/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function S0(n,t){return Io(n,t,"right")}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function k0(n,t=!0,e,r){return v.makeVariable(n,t,e,r)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function v0(n,t){const e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);const r=ge(n,"int32"),a=ge([e.length,n.length],"int32");for(let s=0;s<e.length;s++){const o=r.indexToLoc(e[s]),u=s*n.length;a.values.set(o,u)}return a.toTensor()}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */async function T0(n){const t=b(n,"condition","whereAsync","bool"),e=await t.data(),r=v0(t.shape,e);return n!==t&&t.dispose(),r}const ql=T0;/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */async function E0(n,t,e){const r=b(n,"tensor","boolMask"),a=b(t,"mask","boolMask","bool"),s=e??0,o=a.rank,u=r.shape;w(o>0,()=>"mask cannot be scalar"),te(u.slice(s,s+o),a.shape,"mask's shape must match the first K dimensions of tensor's shape,");let c=1;for(let g=s;g<s+o;g++)c*=u[g];const l=u.slice(0,s).concat([c],u.slice(s+o)),i=D(r,l),p=D(a,[-1]),d=await ql(p),m=Oo(d,[1]),f=vl(i,m,s);return n!==r&&r.dispose(),t!==a&&a.dispose(),m.dispose(),i.dispose(),p.dispose(),d.dispose(),f}const x0=E0;/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function $0(n,t,e){const r=b(n,"x","transpose");if(t==null&&(t=r.shape.map((o,u)=>u).reverse()),w(r.rank===t.length,()=>`Error in transpose: rank of input ${r.rank} must match length of perm ${t}.`),t.forEach(o=>{w(o>=0&&o<r.rank,()=>`All entries in 'perm' must be between 0 and ${r.rank-1} but got ${t}`)}),r.rank<=1)return r.clone();const a={x:r},s={perm:t};return r.dtype==="complex64"?ct(()=>{let o=Sr(r),u=as(r);return o=v.runKernel(ir,{x:o},s),u=v.runKernel(ir,{x:u},s),e&&(u=Ne(u)),He(o,u)}):v.runKernel(ir,a,s)}const Ro=k({transpose_:$0});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function A0(n,t,e,r,a=!0){const s=b(n,"v","movingAverage"),o=b(t,"x","movingAverage"),u=b(e,"decay","movingAverage");jh(s,o),w(ke(s.shape,o.shape),()=>"Shape mismatch in v and x");const c=ot(1),l=rt(c,u);let i=W(rt(o,s),l);if(a){w(r!=null,()=>"When using zeroDebias: true, step is required.");const p=b(r,"step","movingAverage");i=gt(i,rt(c,br(u,p)))}return X(s,i)}const D0=k({movingAverage_:A0});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function F0(n,t,e){ee(e);const r=b(n,"indices","scatterND","int32"),a=b(t,"updates","scatterND");Gl(a,r,e);const s={indices:r,updates:a},o={shape:e};return v.runKernel(Ra,s,o)}const O0=k({scatterND_:F0});function C0(n,t,e,r){if(n.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${n.dtype}.`);if(n.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${n.shape}.`);const a=n.rank>0?n.shape[0]:1,s=n.rank>1?n.shape[1]:1;if(e.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${e.length}, should be: ${s}.`);const o=t.size;if(!(t.rank===0||t.rank===1&&o===a))throw new Error(`sparseValues has incorrect shape ${t.shape}, should be [] or [${a}]`);if(t.dtype!==r.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function R0(n,t,e,r=0){ee(e);const a=b(n,"sparseIndices","sparseToDense","int32"),s=b(t,"sparseValues","sparseToDense","string_or_numeric"),o=b(r,"defaultValue","sparseToDense",s.dtype);C0(a,s,e,o);const u={sparseIndices:a,sparseValues:s,defaultValue:o},c={outputShape:e};return v.runKernel(za,u,c)}const M0=k({sparseToDense_:R0});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function B0(n,t){const e=b(t,"indices","gatherND","int32"),a={params:b(n,"x","gatherND","string_or_numeric"),indices:e};return v.runKernel(ha,a)}const P0=k({gatherND_:B0});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function L0(n,t){if(t==null)return n.shape.slice();if(ke(n.shape,t))return t;if(n.shape.length===t.length){const e=[];for(let r=0;r<n.shape.length;r++)t[r]==null&&n.shape[r]!=null?e.push(n.shape[r]):e.push(t[r]);return e}return t}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function W0(n,t,e,r){const a=b(n,"x","dropout");if(w(a.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${a.dtype} tensor instead.`),w(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return n instanceof Pt?a.clone():a;const s=L0(a,e),o=1-t,u=gt(kl(X(Ao(s,0,1,"float32",r),o)),o);return W(a,u)}const z0=k({dropout_:W0});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Kl(n){return Math.floor(Math.pow(2,Math.ceil(Math.log(n)/Math.log(2))))}function Mo(n,t,e){const r=1-n%2,a=new Float32Array(n);for(let s=0;s<n;++s){const o=2*Math.PI*s/(n+r-1);a[s]=t-e*Math.cos(o)}return le(a,"float32")}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */async function V0(n,t,e=1){const r=b(n,"predictions","inTopK"),a=b(t,"targets","inTopK");w(r.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${r.rank}`),w(r.rank-1===a.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${r.rank} and targets rank ${a.rank}`),te(r.shape.slice(0,r.shape.length-1),a.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");const s=r.shape[r.shape.length-1];w(e>0&&e<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${e}`);const o=await r.data(),u=await a.data(),[c,l]=[o.length/s,s],i=Hm("bool",c);for(let p=0;p<c;p++){const d=p*l,m=o.subarray(d,d+l),f=[];for(let g=0;g<m.length;g++)f.push({value:m[g],index:g});f.sort((g,y)=>y.value-g.value),i[p]=0;for(let g=0;g<e;g++)if(f[g].index===u[p]){i[p]=1;break}}return n!==r&&r.dispose(),t!==a&&a.dispose(),he(i,a.shape,"bool")}const H0=V0;/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function U0(n,t,e,r,a,s="NHWC",o){let u=n;n.rank===3&&(u=D(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let c=t;c.rank===3&&(c=D(t,[1,t.shape[0],t.shape[1],t.shape[2]])),w(u.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${u.shape}.`),w(c.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${c.shape}.`),w(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);const l=s==="NHWC"?u.shape[3]:u.shape[1],i=s==="NHWC"?c.shape[3]:c.shape[1];w(l===e[2],()=>`Error in conv2dDerFilter: depth of input ${l}) must match input depth in filter (${e[2]}.`),w(i===e[3],()=>`Error in conv2dDerFilter: depth of dy (${i}) must match output depth for filter (${e[3]}).`),ye("conv2dDerFilter",a,o);const p={x:u,dy:c},d={strides:r,pad:a,dataFormat:s,dimRoundingMode:o,filterShape:e};return v.runKernel(ah,p,d)}const j0=k({conv2DBackpropFilter_:U0});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Bo(n,t,e){if(e==null||e==="linear")return n;if(e==="relu")return W(n,Ul(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function Po(n,t){let e=t;const r=Dy(n.shape,t.shape);return r.length>0&&(e=yt(e,r)),D(e,n.shape)}function Lo(n,t,e,r){if(t==="linear")return n;if(t==="relu")return ls(n);if(t==="elu")return wl(n);if(t==="relu6")return Wl(n);if(t==="prelu")return Bl(n,e);if(t==="leakyrelu")return El(n,r);if(t==="sigmoid")return Hn(n);throw new Error(`Unknown fused activation ${t}.`)}const Wo=(n,t)=>!(n>0)||t==="linear";/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function G0({x:n,filter:t,strides:e,pad:r,dataFormat:a="NHWC",dilations:s=[1,1],dimRoundingMode:o,bias:u,activation:c="linear",preluActivationWeights:l,leakyreluAlpha:i}){if(c=c||"linear",Wo(v.state.gradientDepth,c)===!1){w(a==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${a} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let A=ns(n,t,e,r,a,s,o);return u!=null&&(A=X(A,u)),Lo(A,c,l,i)}const p=b(n,"x","conv2d","float32"),d=b(t,"filter","conv2d","float32");let m=p,f=!1;p.rank===3&&(f=!0,m=D(p,[1,p.shape[0],p.shape[1],p.shape[2]])),w(m.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${m.rank}.`),w(d.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${d.rank}.`),ye("fused conv2d",r,o);const g=a==="NHWC"?m.shape[3]:m.shape[1];w(d.shape[2]===g,()=>`Error in conv2d: depth of input (${g}) must match input depth for filter ${d.shape[2]}.`),w(xe(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);const y=Ee(m.shape,d.shape,e,s,r,o);let _;u!=null&&(_=b(u,"bias","fused conv2d"),[_]=It(_,p),a==="NHWC"?Nt(y.outShape,_.shape):(w(_.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${_.shape.length}.`),w(_.shape.length===0||_.shape[0]===y.outChannels||_.shape[0]===1,()=>`Error in fused conv2d: bias shape (${_.shape}) is not compatible with the number of output channels (${y.outChannels})`)));let S;if(l!=null){const A=l.shape;if(w(A.length<=1||A.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${A.length}.`),A.length===1)w(A[0]===1||A[0]===y.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${A}) is not compatible with the number of output channels (${y.outChannels}).`);else if(A.length===3)try{Nt(A,y.outShape)}catch{const C=`Error in fused conv2d: PReLU activation weights (${A}) is not compatible with the output shape of the conv2d (${y.outShape}).`;throw Error(C)}S=b(l,"prelu weights","fused conv2d")}const I=(A,F)=>{w(a==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${a} but only NHWC is currently supported.`);const[C,M,B,V]=F,j=Bo(A,B,c);w(Qr(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);const q=yl(M.shape,j,C,e,r),et=j0(M,j,C.shape,e,r),J=[q,et];if(V!=null){const ut=Po(V,j);J.push(ut)}return J},T={x:m,filter:d,bias:_,preluActivationWeights:S},x={strides:e,pad:r,dataFormat:a,dilations:s,dimRoundingMode:o,activation:c,leakyreluAlpha:i};return u==null?De((F,C,M)=>{let B=v.runKernel(zr,T,x);return M([C,F,B]),f&&(B=D(B,[B.shape[1],B.shape[2],B.shape[3]])),{value:B,gradFunc:I}})(m,d):De((F,C,M,B)=>{let V=v.runKernel(zr,T,x);return B([C,F,V,M]),f&&(V=D(V,[V.shape[1],V.shape[2],V.shape[3]])),{value:V,gradFunc:I}})(m,d,_)}const q0=k({fusedConv2d_:G0});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function K0(n,t,e,r,a,s=[1,1],o){let u=n;n.rank===3&&(u=D(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let c=t;c.rank===3&&(c=D(t,[1,t.shape[0],t.shape[1],t.shape[2]]));const l={x:u,dy:c},i={strides:r,pad:a,dimRoundingMode:o,dilations:s,filterShape:e};return v.runKernel(oh,l,i)}const X0=k({depthwiseConv2dNativeBackpropFilter_:K0});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function J0(n,t,e,r,a,s=[1,1],o){let u=t,c=!1;t.rank===3&&(c=!0,u=D(t,[1,t.shape[0],t.shape[1],t.shape[2]]));const l={dy:u,filter:e},i={strides:r,pad:a,dimRoundingMode:o,dilations:s,inputShape:n},p=v.runKernel(ih,l,i);return c?D(p,[p.shape[1],p.shape[2],p.shape[3]]):p}const Y0=k({depthwiseConv2dNativeBackpropInput_:J0});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Z0({x:n,filter:t,strides:e,pad:r,dataFormat:a="NHWC",dilations:s=[1,1],dimRoundingMode:o,bias:u,activation:c="linear",preluActivationWeights:l,leakyreluAlpha:i}){if(Wo(v.state.gradientDepth,c)===!1){let x=go(n,t,e,r,a,s,o);return u!=null&&(x=X(x,u)),Lo(x,c,l,i)}const p=b(n,"x","depthwiseConv2d","float32"),d=b(t,"filter","depthwiseConv2d","float32");let m=p,f=!1;p.rank===3&&(f=!0,m=D(p,[1,p.shape[0],p.shape[1],p.shape[2]])),w(m.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${m.rank}.`),w(d.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${d.rank}.`),w(m.shape[3]===d.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${m.shape[3]}) must match the inChannels dimension in filter ${d.shape[2]}.`),s==null&&(s=[1,1]),w(xe(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),ye("fused depthwiseConv2d",r,o);const g=Ee(m.shape,d.shape,e,s,r,o,!0);let y;u!=null&&(y=b(u,"bias","fused conv2d"),[y]=It(y,p),Nt(g.outShape,y.shape));let _;l!=null&&(_=b(l,"prelu weights","fused depthwiseConv2d"));const S=(x,A)=>{w(Qr(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);const[F,C,M,B]=A,V=Bo(x,M,c),j=Y0(C.shape,V,F,e,r,s,o),q=X0(C,V,F.shape,e,r,s,o);if(B!=null){const et=Po(y,V);return[j,q,et]}return[j,q]},I={x:m,filter:d,bias:y,preluActivationWeights:_},T={strides:e,pad:r,dataFormat:a,dilations:s,dimRoundingMode:o,activation:c,leakyreluAlpha:i};return u==null?De((A,F,C)=>{let M=v.runKernel(Vr,I,T);return C([F,A,M]),f&&(M=D(M,[M.shape[1],M.shape[2],M.shape[3]])),{value:M,gradFunc:S}})(m,d):De((A,F,C,M)=>{let B=v.runKernel(Vr,I,T);return M([F,A,B,C]),f&&(B=D(B,[B.shape[1],B.shape[2],B.shape[3]])),{value:B,gradFunc:S}})(m,d,y)}const Q0=k({fusedDepthwiseConv2d_:Z0});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function t1({a:n,b:t,transposeA:e=!1,transposeB:r=!1,bias:a,activation:s="linear",preluActivationWeights:o,leakyreluAlpha:u=.2}){if(Wo(v.state.gradientDepth,s)===!1){let V=lt(n,t,e,r);return a!=null&&(V=X(V,a)),Lo(V,s,o,u)}let c=b(n,"a","fused matMul"),l=b(t,"b","fused matMul");[c,l]=It(c,l);const i=e?c.shape[c.rank-2]:c.shape[c.rank-1],p=r?l.shape[l.rank-1]:l.shape[l.rank-2],d=e?c.shape[c.rank-1]:c.shape[c.rank-2],m=r?l.shape[l.rank-2]:l.shape[l.rank-1],f=c.shape.slice(0,-2),g=l.shape.slice(0,-2),y=P(f),_=P(g);w(i===p,()=>`Error in fused matMul: inner shapes (${i}) and (${p}) of Tensors with shapes ${c.shape} and ${l.shape} and transposeA=${e} and transposeB=${r} must match.`);const I=Nt(c.shape.slice(0,-2),l.shape.slice(0,-2)).concat([d,m]),T=e?D(c,[y,i,d]):D(c,[y,d,i]),x=r?D(l,[_,m,p]):D(l,[_,p,m]);let A;a!=null&&(A=b(a,"bias","fused matMul"),[A]=It(A,c),Nt(I,A.shape));let F;o!=null&&(F=b(o,"prelu weights","fused matMul"));const C=(V,j)=>{const[q,et,J,ut]=j,St=Bo(D(V,J.shape),J,s);let st,Ot;if(!e&&!r?(st=lt(St,et,!1,!0),Ot=lt(q,St,!0,!1)):!e&&r?(st=lt(St,et,!1,!1),Ot=lt(St,q,!0,!1)):e&&!r?(st=lt(et,St,!1,!0),Ot=lt(q,St,!1,!1)):(st=lt(et,St,!0,!0),Ot=lt(St,q,!0,!0)),a!=null){const zt=Po(ut,St);return[st,Ot,zt]}else return[st,Ot]},M={a:T,b:x,bias:A,preluActivationWeights:F},B={transposeA:e,transposeB:r,activation:s,leakyreluAlpha:u};return a==null?De((j,q,et)=>{const J=v.runKernel(Wr,M,B);return et([j,q,J]),{value:D(J,I),gradFunc:C}})(T,x):De((j,q,et,J)=>{const ut=v.runKernel(Wr,M,B);return J([j,q,ut,et]),{value:D(ut,I),gradFunc:C}})(T,x,A)}const e1=k({fusedMatMul_:t1});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var n1=Object.freeze({__proto__:null,conv2d:q0,depthwiseConv2d:Q0,matMul:e1});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function r1(n){return Mo(n,.54,.46)}const s1=k({hammingWindow_:r1});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function a1(n){return Mo(n,.5,.5)}const Xl=k({hannWindow_:a1});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function o1(n,t,e,r=!1,a=0){let s=0;const o=[];for(;s+t<=n.size;)o.push(dt(n,s,t)),s+=e;if(r)for(;s<n.size;){const u=s+t-n.size,c=Wt([dt(n,s,t-u),yr([u],a)]);o.push(c),s+=e}return o.length===0?vr([],[0,t]):D(Wt(o),[o.length,t])}const Jl=k({frame_:o1});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function i1(n,t,e,r,a=Xl){r==null&&(r=Kl(t));const s=Jl(n,t,e),o=W(s,a(t));return Fo(o,r)}const u1=k({stft_:i1});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function c1(n,t,e,r,a="bilinear",s=0){const o=b(n,"image","cropAndResize"),u=b(t,"boxes","cropAndResize","float32"),c=b(e,"boxInd","cropAndResize","int32"),l=u.shape[0];w(o.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${o.rank}.`),w(u.rank===2&&u.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${l},4] but had shape ${u.shape}.`),w(c.rank===1&&c.shape[0]===l,()=>`Error in cropAndResize: boxInd must be have size [${l}] but had shape ${u.shape}.`),w(r.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${r.length}.`),w(r[0]>=1&&r[1]>=1,()=>`cropSize must be atleast [1,1], but was ${r}`),w(a==="bilinear"||a==="nearest",()=>`method must be bilinear or nearest, but was ${a}`);const i={image:o,boxes:u,boxInd:c},p={method:a,extrapolationValue:s,cropSize:r};return v.runKernel(ua,i,p)}const l1=k({cropAndResize_:c1});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function p1(n){const t=b(n,"image","flipLeftRight","float32");w(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);const e={image:t};return v.runKernel(da,e,{})}const d1=k({flipLeftRight_:p1});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function m1(n){const t=b(n,"image","grayscaleToRGB"),e=t.rank-1,r=t.shape[e];w(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),w(r===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${r}.`);const a=new Array(t.rank);return a.fill(1,0,e),a[e]=3,wr(t,a)}const h1=k({grayscaleToRGB_:m1});/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function f1(n){const t=b(n,"image","RGBToGrayscale"),e=t.rank-1,r=t.shape[e];w(t.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${t.rank}.`),w(r===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${r}.`);const a=t.dtype,s=vt(t,"float32"),o=le([.2989,.587,.114]);let u;switch(t.rank){case 2:u=Un("ij,j->i",s,o);break;case 3:u=Un("ijk,k->ij",s,o);break;case 4:u=Un("ijkl,l->ijk",s,o);break;case 5:u=Un("ijklm,m->ijkl",s,o);break;case 6:u=Un("ijklmn,n->ijklm",s,o);break;default:throw new Error("Not a valid tensor rank.")}return u=Xe(u,-1),vt(u,a)}const g1=k({rgbToGrayscale_:f1});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function y1(n,t,e=0,r=.5){const a=b(n,"image","rotateWithOffset","float32");w(a.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${a.rank}.`);const s={image:a},o={radians:t,fillValue:e,center:r};return v.runKernel(Ga,s,o)}const b1=k({rotateWithOffset_:y1});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Kn(n,t,e,r,a,s){r==null&&(r=.5),a==null&&(a=Number.NEGATIVE_INFINITY),s==null&&(s=0);const o=n.shape[0];return e=Math.min(e,o),w(0<=r&&r<=1,()=>`iouThreshold must be in [0, 1], but was '${r}'`),w(n.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${n.rank}'`),w(n.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${n.shape[1]}`),w(t.rank===1,()=>"scores must be a 1D tensor"),w(t.shape[0]===o,()=>`scores has incompatible shape with boxes. Expected ${o}, but was ${t.shape[0]}`),w(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:r,scoreThreshold:a,softNmsSigma:s}}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function w1(n,t,e,r=.5,a=Number.NEGATIVE_INFINITY){const s=b(n,"boxes","nonMaxSuppression","float32"),o=b(t,"scores","nonMaxSuppression","float32"),u=Kn(s,o,e,r,a);e=u.maxOutputSize,r=u.iouThreshold,a=u.scoreThreshold;const c={maxOutputSize:e,iouThreshold:r,scoreThreshold:a};return v.runKernel(va,{boxes:s,scores:o},c)}const _1=k({nonMaxSuppression_:w1});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function I1(n,t,e){const r=N1(n,t,e),a=r<0?-(r+1):r;n.splice(a,0,t)}function N1(n,t,e){return k1(n,t,e||S1)}function S1(n,t){return n>t?1:n<t?-1:0}function k1(n,t,e){let r=0,a=n.length,s=0,o=!1;for(;r<a;){s=r+(a-r>>>1);const u=e(t,n[s]);u>0?r=s+1:(a=s,o=!u)}return o?r:-r-1}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function v1(n,t,e,r,a){return zo(n,t,e,r,a,0)}function T1(n,t,e,r,a,s){return zo(n,t,e,r,a,0,!1,s,!0)}function E1(n,t,e,r,a,s){return zo(n,t,e,r,a,s,!0)}function zo(n,t,e,r,a,s,o=!1,u=!1,c=!1){const l=[];for(let y=0;y<t.length;y++)t[y]>a&&l.push({score:t[y],boxIndex:y,suppressBeginIndex:0});l.sort(Yl);const i=s>0?-.5/s:0,p=[],d=[];for(;p.length<e&&l.length>0;){const y=l.pop(),{score:_,boxIndex:S,suppressBeginIndex:I}=y;if(_<a)break;let T=!1;for(let x=p.length-1;x>=I;--x){const A=x1(n,S,p[x]);if(A>=r){T=!0;break}if(y.score=y.score*$1(r,i,A),y.score<=a)break}y.suppressBeginIndex=p.length,T||(y.score===_?(p.push(S),d.push(y.score)):y.score>a&&I1(l,y,Yl))}const m=p.length,f=e-m;u&&f>0&&(p.push(...new Array(f).fill(0)),d.push(...new Array(f).fill(0)));const g={selectedIndices:p};return o&&(g.selectedScores=d),c&&(g.validOutputs=m),g}function x1(n,t,e){const r=n.subarray(t*4,t*4+4),a=n.subarray(e*4,e*4+4),s=Math.min(r[0],r[2]),o=Math.min(r[1],r[3]),u=Math.max(r[0],r[2]),c=Math.max(r[1],r[3]),l=Math.min(a[0],a[2]),i=Math.min(a[1],a[3]),p=Math.max(a[0],a[2]),d=Math.max(a[1],a[3]),m=(u-s)*(c-o),f=(p-l)*(d-i);if(m<=0||f<=0)return 0;const g=Math.max(s,l),y=Math.max(o,i),_=Math.min(u,p),S=Math.min(c,d),I=Math.max(_-g,0)*Math.max(S-y,0);return I/(m+f-I)}function $1(n,t,e){const r=Math.exp(t*e*e);return e<=n?r:0}function Yl(n,t){return n.score-t.score||n.score===t.score&&t.boxIndex-n.boxIndex}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */async function A1(n,t,e,r=.5,a=Number.NEGATIVE_INFINITY){const s=b(n,"boxes","nonMaxSuppressionAsync"),o=b(t,"scores","nonMaxSuppressionAsync"),u=Kn(s,o,e,r,a);e=u.maxOutputSize,r=u.iouThreshold,a=u.scoreThreshold;const c=await Promise.all([s.data(),o.data()]),l=c[0],i=c[1],{selectedIndices:p}=v1(l,i,e,r,a);return s!==n&&s.dispose(),o!==t&&o.dispose(),le(p,"int32")}const D1=A1;/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function F1(n,t,e,r=.5,a=Number.NEGATIVE_INFINITY,s=0){const o=b(n,"boxes","nonMaxSuppression"),u=b(t,"scores","nonMaxSuppression"),c=Kn(o,u,e,r,a,s);e=c.maxOutputSize,r=c.iouThreshold,a=c.scoreThreshold,s=c.softNmsSigma;const l={boxes:o,scores:u},i={maxOutputSize:e,iouThreshold:r,scoreThreshold:a,softNmsSigma:s},p=v.runKernel(Ea,l,i);return{selectedIndices:p[0],selectedScores:p[1]}}const O1=k({nonMaxSuppressionWithScore_:F1});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */async function C1(n,t,e,r=.5,a=Number.NEGATIVE_INFINITY,s=0){const o=b(n,"boxes","nonMaxSuppressionAsync"),u=b(t,"scores","nonMaxSuppressionAsync"),c=Kn(o,u,e,r,a,s);e=c.maxOutputSize,r=c.iouThreshold,a=c.scoreThreshold,s=c.softNmsSigma;const l=await Promise.all([o.data(),u.data()]),i=l[0],p=l[1],{selectedIndices:d,selectedScores:m}=E1(i,p,e,r,a,s);return o!==n&&o.dispose(),u!==t&&u.dispose(),{selectedIndices:le(d,"int32"),selectedScores:le(m)}}const R1=C1;/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function M1(n,t,e,r=.5,a=Number.NEGATIVE_INFINITY,s=!1){const o=b(n,"boxes","nonMaxSuppression"),u=b(t,"scores","nonMaxSuppression"),c=Kn(o,u,e,r,a,null),l=c.maxOutputSize,i=c.iouThreshold,p=c.scoreThreshold,d={boxes:o,scores:u},m={maxOutputSize:l,iouThreshold:i,scoreThreshold:p,padToMaxOutputSize:s},f=v.runKernel(Ta,d,m);return{selectedIndices:f[0],validOutputs:f[1]}}const B1=k({nonMaxSuppressionPadded_:M1});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */async function P1(n,t,e,r=.5,a=Number.NEGATIVE_INFINITY,s=!1){const o=b(n,"boxes","nonMaxSuppressionAsync"),u=b(t,"scores","nonMaxSuppressionAsync"),c=Kn(o,u,e,r,a,null),l=c.maxOutputSize,i=c.iouThreshold,p=c.scoreThreshold,[d,m]=await Promise.all([o.data(),u.data()]),{selectedIndices:f,validOutputs:g}=T1(d,m,l,i,p,s);return o!==n&&o.dispose(),u!==t&&u.dispose(),{selectedIndices:le(f,"int32"),validOutputs:ot(g,"int32")}}const L1=P1;/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function W1(n,t,e=!1,r=!1){const a=b(n,"images","resizeBilinear");w(a.rank===3||a.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${a.rank}.`),w(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),w(r===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=a,o=!1;a.rank===3&&(o=!0,s=D(a,[1,a.shape[0],a.shape[1],a.shape[2]]));const u={images:s},c={alignCorners:e,halfPixelCenters:r,size:t},l=v.runKernel(Oa,u,c);return o?D(l,[l.shape[1],l.shape[2],l.shape[3]]):l}const z1=k({resizeBilinear_:W1});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function V1(n,t,e=!1,r=!1){const a=b(n,"images","resizeNearestNeighbor");w(a.rank===3||a.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${a.rank}.`),w(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),w(a.dtype==="float32"||a.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),w(r===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=a,o=!1;a.rank===3&&(o=!0,s=D(a,[1,a.shape[0],a.shape[1],a.shape[2]]));const u={images:s},c={alignCorners:e,halfPixelCenters:r,size:t},l=v.runKernel(Fa,u,c);return o?D(l,[l.shape[1],l.shape[2],l.shape[3]]):l}const H1=k({resizeNearestNeighbor_:V1});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function U1(n,t="binary",e=!1,r=.5){const a=b(n,"image","threshold"),s=.2989,o=.587,u=.114,c=a.shape[0]*a.shape[1];let l=W(le([r]),255),i,p,d,m;if(w(a.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${a.rank}.`),w(a.shape[2]===3||a.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${a.shape[2]}.`),w(a.dtype==="int32"||a.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${a.dtype}.`),w(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),a.shape[2]===3){[i,p,d]=kr(a,[1,1,1],-1);const y=W(i,s),_=W(p,o),S=W(d,u);m=X(X(y,_),S)}else m=n;if(t==="otsu"){const y=gl(vt(zl(m),"int32"),he([]),256);l=j1(y,c)}const f=e?_o(m,l):ss(m,l);return vt(W(f,255),"int32")}function j1(n,t){let e=le([-1]),r=le([0]),a=le([0]),s,o,u,c,l,i;for(let p=0;p<n.size-1;p++){s=dt(n,0,p+1),o=dt(n,p+1),l=gt(yt(s),t),i=gt(yt(o),t);const d=yt(W(s,Nr(0,s.size)));u=gt(d,yt(s));const m=yr(o.shape,s.size),f=X(Nr(0,o.size),m),g=W(o,f);c=gt(yt(g),yt(o));const y=rt(u,c),_=rt(u,c),S=W(l,i);a=W(W(S,y),_);const I=ss(a,r);r=Ke(I,a,r),e=Ke(I,le([p]),e)}return e}const G1=k({threshold_:U1});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function q1(n,t,e="nearest",r="constant",a=0,s){const o=b(n,"image","transform","float32"),u=b(t,"transforms","transform","float32");w(o.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${o.rank}.`),w(u.rank===2&&(u.shape[0]===o.shape[0]||u.shape[0]===1)&&u.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),w(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);const c={image:o,transforms:u},l={interpolation:e,fillMode:r,fillValue:a,outputShape:s};return v.runKernel(Ua,c,l)}const K1=k({transform_:q1});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function X1(n,t,e){const r=b(n,"a","bandPart");w(r.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${r.rank}.`);const a=r.shape,[s,o]=r.shape.slice(-2);let u,c;typeof t=="number"?(w(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),w(t<=s,()=>`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`),u=b(t<0?s:t,"numLower","bandPart")):(w(t.dtype==="int32",()=>"bandPart(): numLower's dtype must be an int32."),u=Ke(wo(t,0),s,cs(t,s))),typeof e=="number"?(w(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`),w(e<=o,()=>`bandPart(): numUpper (${e}) must not be greater than the number of columns (${o}).`),c=b(e<0?o:e,"numUpper","bandPart")):(w(e.dtype==="int32",()=>"bandPart(): numUpper's dtype must be an int32."),c=Ke(wo(e,0),o,cs(e,o)));const l=D(Nr(0,s,1,"int32"),[-1,1]),i=Nr(0,o,1,"int32"),p=rt(l,i),d=os(_o(p,u),Tl(p,Ne(c))),m=qn([s,o],r.dtype);return D(Fe(yn(D(r,[-1,s,o])).map(f=>Ke(d,f,m))),a)}const J1=k({bandPart_:X1});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Y1(n){let t;if(Array.isArray(n)){t=!1,w(n!=null&&n.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");const a=n[0].shape[0];for(let s=1;s<n.length;++s)w(n[s].shape[0]===a,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${n[s].shape[0]} vs. ${a})`)}else t=!0,n=kr(n,n.shape[0],0).map(a=>Oo(a,[0]));w(n.length<=n[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${n.length}) exceeds number of dimensions (${n[0].shape[0]}).`);const e=[],r=n;for(let a=0;a<n.length;++a)e.push(v.tidy(()=>{let s=r[a];if(a>0)for(let o=0;o<a;++o){const u=W(yt(W(e[o],s)),e[o]);s=rt(s,u)}return gt(s,rs(s,"euclidean"))}));return t?Fe(e,0):e}const Z1=k({gramSchmidt_:Y1});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Q1(n,t=!1){if(w(n.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${n.rank}`),n.rank===2)return Zl(n,t);{const e=n.shape.slice(0,n.shape.length-2).reduce((c,l)=>c*l),r=yn(D(n,[e,n.shape[n.shape.length-2],n.shape[n.shape.length-1]]),0),a=[],s=[];r.forEach(c=>{const[l,i]=Zl(c,t);a.push(l),s.push(i)});const o=D(Fe(a,0),n.shape),u=D(Fe(s,0),n.shape);return[o,u]}}function Zl(n,t=!1){return v.tidy(()=>{w(n.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${n.shape.length}D Tensor.`);const e=n.shape[0],r=n.shape[1];let a=Sl(e),s=qe(n);const o=vr([[1]],[1,1]);let u=qe(o);const c=e>=r?r:e;for(let l=0;l<c;++l){const i=s,p=u,d=a;[u,s,a]=v.tidy(()=>{const m=dt(s,[l,l],[e-l,1]),f=rs(m),g=dt(s,[l,l],[1,1]),y=Ke(ss(g,0),vr([[-1]]),vr([[1]])),_=rt(g,W(y,f)),S=gt(m,_);S.shape[0]===1?u=qe(o):u=Wt([o,dt(S,[1,0],[S.shape[0]-1,S.shape[1]])],0);const I=Ne(gt(lt(y,_),f)),T=dt(s,[l,0],[e-l,r]),x=W(I,u),A=Ro(u);if(l===0)s=rt(T,lt(x,lt(A,T)));else{const M=rt(T,lt(x,lt(A,T)));s=Wt([dt(s,[0,0],[l,r]),M],0)}const F=Ro(x),C=dt(a,[0,l],[e,a.shape[1]-l]);if(l===0)a=rt(C,lt(lt(C,u),F));else{const M=rt(C,lt(lt(C,u),F));a=Wt([dt(a,[0,0],[e,l]),M],1)}return[u,s,a]}),Ut([i,p,d])}return!t&&e>r&&(a=dt(a,[0,0],[e,r]),s=dt(s,[0,0],[r,r])),[a,s]})}const tI=k({qr_:Q1});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var jt;(function(n){n[n.NONE=0]="NONE",n[n.MEAN=1]="MEAN",n[n.SUM=2]="SUM",n[n.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(jt||(jt={}));function eI(n,t,e=jt.SUM_BY_NONZERO_WEIGHTS){const r=b(n,"losses","computeWeightedLoss");let a=null;t!=null&&(a=b(t,"weights","computeWeightedLoss"));const s=a==null?r:W(r,a);if(e===jt.NONE)return s;if(e===jt.SUM)return yt(s);if(e===jt.MEAN){if(a==null)return us(s);{const o=r.size/a.size,u=gt(yt(s),yt(a));return o>1?gt(u,ot(o)):u}}if(e===jt.SUM_BY_NONZERO_WEIGHTS){if(a==null)return gt(yt(s),ot(r.size));{const o=W(a,hn(r.shape)),u=vt(yt(Rl(o,ot(0))),"float32");return gt(yt(s),u)}}throw Error(`Unknown reduction: ${e}`)}const Oe=k({computeWeightedLoss_:eI});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function nI(n,t,e,r=jt.SUM_BY_NONZERO_WEIGHTS){const a=b(n,"labels","absoluteDifference"),s=b(t,"predictions","absoluteDifference");let o=null;e!=null&&(o=b(e,"weights","absoluteDifference")),te(a.shape,s.shape,"Error in absoluteDifference: ");const u=ne(rt(a,s));return Oe(u,o,r)}const rI=k({absoluteDifference_:nI});function sI(n,t,e,r,a=jt.SUM_BY_NONZERO_WEIGHTS){const s=b(n,"labels","cosineDistance"),o=b(t,"predictions","cosineDistance");let u=null;r!=null&&(u=b(r,"weights","cosineDistance")),te(s.shape,o.shape,"Error in cosineDistance: ");const c=ot(1),l=rt(c,yt(W(s,o),e,!0));return Oe(l,u,a)}const aI=k({cosineDistance_:sI});function oI(n,t,e,r=jt.SUM_BY_NONZERO_WEIGHTS){let a=b(n,"labels","hingeLoss");const s=b(t,"predictions","hingeLoss");let o=null;e!=null&&(o=b(e,"weights","hingeLoss")),te(a.shape,s.shape,"Error in hingeLoss: ");const u=ot(1);a=rt(W(ot(2),a),u);const c=ls(rt(u,W(a,s)));return Oe(c,o,r)}const iI=k({hingeLoss_:oI});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function uI(n,t,e,r=1,a=jt.SUM_BY_NONZERO_WEIGHTS){const s=b(n,"labels","huberLoss"),o=b(t,"predictions","huberLoss");let u=null;e!=null&&(u=b(e,"weights","huberLoss")),te(s.shape,o.shape,"Error in huberLoss: ");const c=ot(r),l=ne(rt(o,s)),i=cs(l,c),p=rt(l,i),d=X(W(ot(.5),we(i)),W(c,p));return Oe(d,u,a)}const cI=k({huberLoss_:uI});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function lI(n,t,e,r=1e-7,a=jt.SUM_BY_NONZERO_WEIGHTS){const s=b(n,"labels","logLoss"),o=b(t,"predictions","logLoss");let u=null;e!=null&&(u=b(e,"weights","logLoss")),te(s.shape,o.shape,"Error in logLoss: ");const c=ot(1),l=ot(r),i=Ne(W(s,_r(X(o,l)))),p=W(rt(c,s),_r(X(rt(c,o),l))),d=rt(i,p);return Oe(d,u,a)}const pI=k({logLoss_:lI});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function dI(n,t,e,r=jt.SUM_BY_NONZERO_WEIGHTS){const a=b(n,"labels","meanSquaredError"),s=b(t,"predictions","meanSquaredError");let o=null;e!=null&&(o=b(e,"weights","meanSquaredError")),te(a.shape,s.shape,"Error in meanSquaredError: ");const u=Hl(a,s);return Oe(u,o,r)}const mI=k({meanSquaredError_:dI});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function hI(n,t){const e=b(n,"labels","sigmoidCrossEntropyWithLogits"),r=b(t,"logits","sigmoidCrossEntropyWithLogits");te(e.shape,r.shape,"Error in sigmoidCrossEntropyWithLogits: ");const a=ls(r),s=W(r,e),o=xl(mn(Ne(ne(r))));return X(rt(a,s),o)}function fI(n,t,e,r=0,a=jt.SUM_BY_NONZERO_WEIGHTS){let s=b(n,"multiClassLabels","sigmoidCrossEntropy");const o=b(t,"logits","sigmoidCrossEntropy");let u=null;if(e!=null&&(u=b(e,"weights","sigmoidCrossEntropy")),te(s.shape,o.shape,"Error in sigmoidCrossEntropy: "),r>0){const l=ot(r),i=ot(1),p=ot(.5);s=X(W(s,rt(i,l)),W(p,l))}const c=hI(s,o);return Oe(c,u,a)}const gI=k({sigmoidCrossEntropy_:fI});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function yI(n,t,e=-1){if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${t.rank} and dim was ${e}`);return De((a,s,o)=>{const c=Al(s,[e],!0),l=rt(vt(s,"float32"),c);o([a,l]);const i=Ne(W(l,a));return{value:yt(i,[e]),gradFunc:(m,f)=>{const[g,y]=f,_=be(m.shape,[e]);return[W(D(m,_),rt(vt(g,"float32"),mn(y))),W(D(m,_),rt(mn(y),vt(g,"float32")))]}}})(n,t)}function bI(n,t,e,r=0,a=jt.SUM_BY_NONZERO_WEIGHTS){let s=b(n,"onehotLabels","softmaxCrossEntropy");const o=b(t,"logits","softmaxCrossEntropy");let u=null;if(e!=null&&(u=b(e,"weights","softmaxCrossEntropy")),te(s.shape,o.shape,"Error in softmaxCrossEntropy: "),r>0){const l=ot(r),i=ot(1),p=ot(s.shape[1]);s=X(W(s,rt(i,l)),gt(l,p))}const c=yI(s,o);return Oe(c,u,a)}const wI=k({softmaxCrossEntropy_:bI});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function _I(n,t,e,r){const a=b(n,"indices","sparseFillEmptyRows","int32"),s=b(t,"values","sparseFillEmptyRows"),o=b(e,"denseShape","sparseFillEmptyRows","int32"),u=b(r,"defaultValue","sparseFillEmptyRows",s.dtype);if(a.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${a.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(o.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${o.shape}`);if(u.rank!==0)throw new Error(`Default value should be a scalar but received shape ${u.shape}`);const c={indices:a,values:s,denseShape:o,defaultValue:u},l=v.runKernel(sc,c);return{outputIndices:l[0],outputValues:l[1],emptyRowIndicator:l[2],reverseIndexMap:l[3]}}const II=k({sparseFillEmptyRows_:_I});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function NI(n,t,e){const r=b(n,"inputIndices","sparseReshape","int32"),a=b(t,"inputShape","sparseReshape","int32"),s=b(e,"newShape","sparseReshape","int32");if(r.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${r.shape}`);if(a.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${a.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);const o={inputIndices:r,inputShape:a,newShape:s},u=v.runKernel(Wa,o);return{outputIndices:u[0],outputShape:u[1]}}const SI=k({sparseReshape_:NI});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function kI(n,t,e){const r=b(n,"data","sparseSegmentMean"),a=b(t,"indices","sparseSegmentMean","int32"),s=b(e,"segmentIds","sparseSegmentMean","int32");if(r.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(a.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${a.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);const o={data:r,indices:a,segmentIds:s};return v.runKernel(ac,o)}const vI=k({sparseSegmentMean_:kI});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function TI(n,t,e){const r=b(n,"data","sparseSegmentSum"),a=b(t,"indices","sparseSegmentSum","int32"),s=b(e,"segmentIds","sparseSegmentSum","int32");if(r.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(a.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${a.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);const o={data:r,indices:a,segmentIds:s};return v.runKernel(oc,o)}const EI=k({sparseSegmentSum_:TI});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function xI(n,t,e,r,a,s,o,u){const c=b(n,"data","stringNGrams","string");if(c.dtype!=="string")throw new Error("Data must be of datatype string");if(c.shape.length!==1)throw new Error(`Data must be a vector, saw: ${c.shape}`);const l=b(t,"dataSplits","stringNGrams");if(l.dtype!=="int32")throw new Error("Data splits must be of datatype int32");const i={separator:e,nGramWidths:r,leftPad:a,rightPad:s,padWidth:o,preserveShortSequences:u},p={data:c,dataSplits:l},d=v.runKernel(uc,p,i);return{nGrams:d[0],nGramsSplits:d[1]}}const $I=k({stringNGrams_:xI});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function AI(n,t,e=!0){const r=b(n,"input","stringSplit","string"),a=b(t,"delimiter","stringSplit","string");if(r.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${r.shape}`);if(a.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${a.shape}`);const s={skipEmpty:e},o={input:r,delimiter:a},u=v.runKernel(cc,o,s);return{indices:u[0],values:u[1],shape:u[2]}}const DI=k({stringSplit_:AI});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function FI(n,t){const e=b(n,"input","stringToHashBucketFast","string"),r={numBuckets:t};if(t<=0)throw new Error("Number of buckets must be at least 1");const a={input:e};return v.runKernel(lc,a,r)}const OI=k({stringToHashBucketFast_:FI});/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function CI(n,t,e,r=!0){const a=b(n,"input","staticRegexReplace","string"),s={pattern:t,rewrite:e,replaceGlobal:r};return v.runKernel(_h,{x:a},s)}const RI=k({staticRegexReplace_:CI});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const MI={fft:Do,ifft:ps,rfft:Fo,irfft:Vl},BI={hammingWindow:s1,hannWindow:Xl,frame:Jl,stft:u1},PI={flipLeftRight:d1,grayscaleToRGB:h1,resizeNearestNeighbor:H1,resizeBilinear:z1,rgbToGrayscale:g1,rotateWithOffset:b1,cropAndResize:l1,nonMaxSuppression:_1,nonMaxSuppressionAsync:D1,nonMaxSuppressionWithScore:O1,nonMaxSuppressionWithScoreAsync:R1,nonMaxSuppressionPadded:B1,nonMaxSuppressionPaddedAsync:L1,threshold:G1,transform:K1},LI={bandPart:J1,gramSchmidt:Z1,qr:tI},WI={absoluteDifference:rI,computeWeightedLoss:Oe,cosineDistance:aI,hingeLoss:iI,huberLoss:cI,logLoss:pI,meanSquaredError:mI,sigmoidCrossEntropy:gI,softmaxCrossEntropy:wI},zI={sparseFillEmptyRows:II,sparseReshape:SI,sparseSegmentMean:vI,sparseSegmentSum:EI},VI={stringNGrams:$I,stringSplit:DI,stringToHashBucketFast:OI,staticRegexReplace:RI};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const HI=new Map,UI=new Map;class jI{getClassName(){return this.constructor.className}static fromConfig(t,e){return new t(e)}}class bn{constructor(){this.classNameMap={}}static getMap(){return bn.instance==null&&(bn.instance=new bn),bn.instance}static register(t){bn.getMap().classNameMap[t.className]=[t,t.fromConfig]}}function GI(n,t,e){w(n.className!=null,()=>"Class being registered does not have the static className property defined."),w(typeof n.className=="string",()=>"className is required to be a string, but got type "+typeof n.className),w(n.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof t>"u"&&(t="Custom"),typeof e>"u"&&(e=n.className);const r=e,a=t+">"+r;return bn.register(n),HI.set(a,n),UI.set(n,a),n}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class wn extends jI{minimize(t,e=!1,r){const{value:a,grads:s}=this.computeGradients(t,r);if(r!=null){const o=r.map(u=>({name:u.name,tensor:s[u.name]}));this.applyGradients(o)}else this.applyGradients(s);return Ut(s),e?a:(a.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(t,e){return Tb(t,e)}dispose(){this.iterations_!=null&&Ut(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:ot(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(t){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(t){return this.iterations_=(await t[0].tensor.data())[0],t.slice(1)}}Object.defineProperty(wn,Symbol.hasInstance,{value:n=>n.minimize!=null&&n.computeGradients!=null&&n.applyGradients!=null});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class qI extends wn{static get className(){return"Adadelta"}constructor(t,e,r=null){super(),this.learningRate=t,this.rho=e,this.epsilon=r,this.accumulatedGrads=[],this.accumulatedUpdates=[],r==null&&(this.epsilon=v.backend.epsilon())}applyGradients(t){(Array.isArray(t)?t.map(r=>r.name):Object.keys(t)).forEach((r,a)=>{const s=v.registeredVariables[r],o=!1;this.accumulatedGrads[a]==null&&(this.accumulatedGrads[a]={originalName:`${r}/accum_grad`,variable:ct(()=>re(s).variable(o))}),this.accumulatedUpdates[a]==null&&(this.accumulatedUpdates[a]={originalName:`${r}/accum_var`,variable:ct(()=>re(s).variable(o))});const u=Array.isArray(t)?t[a].tensor:t[r];if(u==null)return;const c=this.accumulatedGrads[a].variable,l=this.accumulatedUpdates[a].variable;ct(()=>{const i=X(W(c,this.rho),W(we(u),1-this.rho)),p=W(gt(Ae(X(l,this.epsilon)),Ae(X(c,this.epsilon))),u),d=X(W(l,this.rho),W(we(p),1-this.rho));c.assign(i),l.assign(d);const m=X(W(p,-this.learningRate),s);s.assign(m)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(Ut(this.accumulatedGrads.map(t=>t.variable)),Ut(this.accumulatedUpdates.map(t=>t.variable)))}async getWeights(){const t=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);const e=t.length/2,r=!1;this.accumulatedGrads=t.slice(0,e).map(a=>({originalName:a.name,variable:a.tensor.variable(r)})),this.accumulatedUpdates=t.slice(e,e*2).map(a=>({originalName:a.name,variable:a.tensor.variable(r)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.rho,e.epsilon)}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class KI extends wn{static get className(){return"Adagrad"}constructor(t,e=.1){super(),this.learningRate=t,this.initialAccumulatorValue=e,this.accumulatedGrads=[]}applyGradients(t){(Array.isArray(t)?t.map(r=>r.name):Object.keys(t)).forEach((r,a)=>{const s=v.registeredVariables[r];this.accumulatedGrads[a]==null&&(this.accumulatedGrads[a]={originalName:`${r}/accumulator`,variable:ct(()=>yr(s.shape,this.initialAccumulatorValue).variable(!1))});const o=Array.isArray(t)?t[a].tensor:t[r];if(o==null)return;const u=this.accumulatedGrads[a].variable;ct(()=>{const c=X(u,we(o));u.assign(c);const l=X(W(gt(o,Ae(X(c,v.backend.epsilon()))),-this.learningRate),s);s.assign(l)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&Ut(this.accumulatedGrads.map(t=>t.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);const e=!1;this.accumulatedGrads=t.map(r=>({originalName:r.name,variable:r.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(t,e){return new t(e.learningRate,e.initialAccumulatorValue)}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class XI extends wn{static get className(){return"Adam"}constructor(t,e,r,a=null){super(),this.learningRate=t,this.beta1=e,this.beta2=r,this.epsilon=a,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],ct(()=>{this.accBeta1=ot(e).variable(),this.accBeta2=ot(r).variable()}),a==null&&(this.epsilon=v.backend.epsilon())}applyGradients(t){const e=Array.isArray(t)?t.map(r=>r.name):Object.keys(t);ct(()=>{const r=rt(1,this.accBeta1),a=rt(1,this.accBeta2);e.forEach((s,o)=>{const u=v.registeredVariables[s],c=!1;this.accumulatedFirstMoment[o]==null&&(this.accumulatedFirstMoment[o]={originalName:`${s}/m`,variable:ct(()=>re(u).variable(c))}),this.accumulatedSecondMoment[o]==null&&(this.accumulatedSecondMoment[o]={originalName:`${s}/v`,variable:ct(()=>re(u).variable(c))});const l=Array.isArray(t)?t[o].tensor:t[s];if(l==null)return;const i=this.accumulatedFirstMoment[o].variable,p=this.accumulatedSecondMoment[o].variable,d=X(W(i,this.beta1),W(l,1-this.beta1)),m=X(W(p,this.beta2),W(we(l),1-this.beta2)),f=gt(d,r),g=gt(m,a);i.assign(d),p.assign(m);const y=X(W(gt(f,X(Ae(g),this.epsilon)),-this.learningRate),u);u.assign(y)}),this.accBeta1.assign(W(this.accBeta1,this.beta1)),this.accBeta2.assign(W(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&Ut(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedSecondMoment!=null&&Ut(this.accumulatedSecondMoment.map(t=>t.variable))}async getWeights(){const t=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t),ct(()=>{this.accBeta1.assign(br(this.beta1,this.iterations_+1)),this.accBeta2.assign(br(this.beta2,this.iterations_+1))});const e=t.length/2,r=!1;this.accumulatedFirstMoment=t.slice(0,e).map(a=>({originalName:a.name,variable:a.tensor.variable(r)})),this.accumulatedSecondMoment=t.slice(e,e*2).map(a=>({originalName:a.name,variable:a.tensor.variable(r)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon)}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class JI extends wn{static get className(){return"Adamax"}constructor(t,e,r,a=null,s=0){super(),this.learningRate=t,this.beta1=e,this.beta2=r,this.epsilon=a,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],ct(()=>{this.iteration=ot(0).variable(),this.accBeta1=ot(e).variable()}),a==null&&(this.epsilon=v.backend.epsilon())}applyGradients(t){const e=Array.isArray(t)?t.map(r=>r.name):Object.keys(t);ct(()=>{const r=rt(1,this.accBeta1),a=gt(-this.learningRate,X(W(this.iteration,this.decay),1));e.forEach((s,o)=>{const u=v.registeredVariables[s],c=!1;this.accumulatedFirstMoment[o]==null&&(this.accumulatedFirstMoment[o]={originalName:`${s}/m`,variable:re(u).variable(c)}),this.accumulatedWeightedInfNorm[o]==null&&(this.accumulatedWeightedInfNorm[o]={originalName:`${s}/v`,variable:re(u).variable(c)});const l=Array.isArray(t)?t[o].tensor:t[s];if(l==null)return;const i=this.accumulatedFirstMoment[o].variable,p=this.accumulatedWeightedInfNorm[o].variable,d=X(W(i,this.beta1),W(l,1-this.beta1)),m=W(p,this.beta2),f=ne(l),g=Cl(m,f);i.assign(d),p.assign(g);const y=X(W(gt(a,r),gt(d,X(g,this.epsilon))),u);u.assign(y)}),this.iteration.assign(X(this.iteration,1)),this.accBeta1.assign(W(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&Ut(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedWeightedInfNorm!=null&&Ut(this.accumulatedWeightedInfNorm.map(t=>t.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(t){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon,e.decay)}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class Ql extends wn{static get className(){return"SGD"}constructor(t){super(),this.learningRate=t,this.setLearningRate(t)}applyGradients(t){(Array.isArray(t)?t.map(r=>r.name):Object.keys(t)).forEach((r,a)=>{const s=Array.isArray(t)?t[a].tensor:t[r];if(s==null)return;const o=v.registeredVariables[r];ct(()=>{const u=X(W(this.c,s),o);o.assign(u)})}),this.incrementIterations()}setLearningRate(t){this.learningRate=t,this.c!=null&&this.c.dispose(),this.c=Ie(ot(-t))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(t){if(t=await this.extractIterations(t),t.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(t,e){return new t(e.learningRate)}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class YI extends Ql{static get className(){return"Momentum"}constructor(t,e,r=!1){super(t),this.learningRate=t,this.momentum=e,this.useNesterov=r,this.accumulations=[],this.m=ot(this.momentum)}applyGradients(t){(Array.isArray(t)?t.map(r=>r.name):Object.keys(t)).forEach((r,a)=>{const s=v.registeredVariables[r];this.accumulations[a]==null&&(this.accumulations[a]={originalName:`${r}/momentum`,variable:ct(()=>re(s).variable(!1))});const o=this.accumulations[a].variable,u=Array.isArray(t)?t[a].tensor:t[r];u!=null&&ct(()=>{let c;const l=X(W(this.m,o),u);this.useNesterov?c=X(W(this.c,X(u,W(l,this.m))),s):c=X(W(this.c,l),s),o.assign(l),s.assign(c)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&Ut(this.accumulations.map(t=>t.variable))}setMomentum(t){this.momentum=t}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);const e=!1;this.accumulations=t.map(r=>({originalName:r.name,variable:r.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(t,e){return new t(e.learningRate,e.momentum,e.useNesterov)}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class ZI extends wn{static get className(){return"RMSProp"}constructor(t,e=.9,r=0,a=null,s=!1){if(super(),this.learningRate=t,this.decay=e,this.momentum=r,this.epsilon=a,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,a==null&&(this.epsilon=v.backend.epsilon()),t==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(t){(Array.isArray(t)?t.map(r=>r.name):Object.keys(t)).forEach((r,a)=>{const s=v.registeredVariables[r],o=!1;this.accumulatedMeanSquares[a]==null&&(this.accumulatedMeanSquares[a]={originalName:`${r}/rms`,variable:ct(()=>re(s).variable(o))}),this.accumulatedMoments[a]==null&&(this.accumulatedMoments[a]={originalName:`${r}/momentum`,variable:ct(()=>re(s).variable(o))}),this.accumulatedMeanGrads[a]==null&&this.centered&&(this.accumulatedMeanGrads[a]={originalName:`${r}/mg`,variable:ct(()=>re(s).variable(o))});const u=Array.isArray(t)?t[a].tensor:t[r];if(u==null)return;const c=this.accumulatedMeanSquares[a].variable,l=this.accumulatedMoments[a].variable;ct(()=>{const i=X(W(c,this.decay),W(we(u),1-this.decay));if(this.centered){const p=this.accumulatedMeanGrads[a].variable,d=X(W(p,this.decay),W(u,1-this.decay)),m=gt(W(u,this.learningRate),Ae(rt(i,X(we(d),this.epsilon)))),f=X(W(l,this.momentum),m);c.assign(i),p.assign(d),l.assign(f);const g=rt(s,f);s.assign(g)}else{const p=X(W(c,this.decay),W(we(u),1-this.decay)),d=X(W(l,this.momentum),gt(W(u,this.learningRate),Ae(X(p,this.epsilon))));c.assign(p),l.assign(d);const m=rt(s,d);s.assign(m)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&Ut(this.accumulatedMeanSquares.map(t=>t.variable)),this.accumulatedMeanGrads!=null&&this.centered&&Ut(this.accumulatedMeanGrads.map(t=>t.variable)),this.accumulatedMoments!=null&&Ut(this.accumulatedMoments.map(t=>t.variable))}async getWeights(){const t=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&t.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);const e=this.centered?t.length/3:t.length/2,r=!1;this.accumulatedMeanSquares=t.slice(0,e).map(a=>({originalName:a.name,variable:a.tensor.variable(r)})),this.accumulatedMoments=t.slice(e,e*2).map(a=>({originalName:a.name,variable:a.tensor.variable(r)})),this.centered&&(this.accumulatedMeanGrads=t.slice(e*2,e*3).map(a=>({originalName:a.name,variable:a.tensor.variable(r)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(t,e){return new t(e.learningRate,e.decay,e.momentum,e.epsilon,e.centered)}}/**
 * @license
 * Copyright 2022 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const QI=[qI,KI,XI,JI,YI,ZI,Ql];function tN(){for(const n of QI)GI(n)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const eN="model",nN=".json",rN=".weights.bin";function tp(n){return new Promise(t=>setTimeout(t)).then(n)}class _n{constructor(t){if(!Z().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(_n.URL_SCHEME)&&(t=t.slice(_n.URL_SCHEME.length)),(t==null||t.length===0)&&(t=eN),this.modelJsonFileName=t+nN,this.weightDataFileName=t+rN}async save(t){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");const e=fe.join(t.weightData),r=window.URL.createObjectURL(new Blob([e],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{const a=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],s=nl(t,a),o=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),u=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(u.download=this.modelJsonFileName,u.href=o,await tp(()=>u.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){const c=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;c.download=this.weightDataFileName,c.href=r,await tp(()=>c.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:hr(t)}}}}_n.URL_SCHEME="downloads://";class sN{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{const r=new FileReader;r.onload=a=>{const s=JSON.parse(a.target.result),o=s.modelTopology;if(o==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:o});return}const c=ao(s,l=>this.loadWeights(l));t(c)},r.onerror=a=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),r.readAsText(this.jsonFile)})}loadWeights(t){const e=[],r=[];for(const o of t)e.push(...o.weights),r.push(...o.paths);const a=this.checkManifestAndWeightFiles(t),s=r.map(o=>this.loadWeightsFile(o,a[o]));return Promise.all(s).then(o=>[e,o])}loadWeightsFile(t,e){return new Promise((r,a)=>{const s=new FileReader;s.onload=o=>{const u=o.target.result;r(u)},s.onerror=o=>a(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){const e=[],r=this.weightsFiles.map(s=>el(s.name)),a={};for(const s of t)s.paths.forEach(o=>{const u=el(o);if(e.indexOf(u)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${u}'`);if(e.push(u),r.indexOf(u)===-1)throw new Error(`Weight file with basename '${u}' is not provided.`);a[o]=this.weightsFiles[r.indexOf(u)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return a}}const aN=n=>Z().getBool("IS_BROWSER")&&!Array.isArray(n)&&n.startsWith(_n.URL_SCHEME)?oN(n.slice(_n.URL_SCHEME.length)):null;wt.registerSaveRouter(aN);function oN(n="model"){return new _n(n)}function iN(n){return new sN(n)}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ep(n,t,e,r){o(n),e=e??0,r=r??1,u(e,r);let a=0;const s=c=>(c.then(l=>{const i=e+ ++a/n.length*(r-e);return t(i),l}),c);function o(c){w(c!=null&&Array.isArray(c)&&c.length>0,()=>"promises must be a none empty array")}function u(c,l){w(c>=0&&c<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${c}`),w(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${l}`),w(l>=c,()=>`startFraction must be no more than endFraction, but got startFraction ${c} and endFraction ${l}`)}return Promise.all(n.map(s))}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */async function np(n,t){t==null&&(t={});const e=t.fetchFunc==null?Z().platform.fetch:t.fetchFunc,r=n.map(p=>e(p,t.requestInit,{isBinary:!0})),u=(t.onProgress==null?await Promise.all(r):await ep(r,t.onProgress,0,.5)).map(p=>p.arrayBuffer());return t.onProgress==null?await Promise.all(u):await ep(u,t.onProgress,.5,1)}function uN(n,t){var e;const r=t.fetchFunc==null?Z().platform.fetch:t.fetchFunc;let a=0,s;return(e=t.onProgress)===null||e===void 0||e.call(t,0),new ReadableStream({pull:async o=>{for(var u;a<n.length;){s||(s=(await r(n[a],t.requestInit,{isBinary:!0})).body.getReader());const{done:c,value:l}=await s.read();if(c){a++,s=void 0,(u=t.onProgress)===null||u===void 0||u.call(t,a/n.length);continue}o.enqueue(l);return}o.close()}})}async function cN(n,t="",e,r){return rp(o=>np(o,{requestInit:r}))(n,t,e)}function rp(n){return async(t,e="",r)=>{const a=t.map(()=>!1),s={},o=r!=null?r.map(()=>!1):[],u=[];if(t.forEach((m,f)=>{let g=0;m.weights.forEach(y=>{const _="quantization"in y?y.quantization.dtype:y.dtype,S=un[_]*P(y.shape),I=()=>{a[f]=!0,s[f]==null&&(s[f]=[]),s[f].push({manifestEntry:y,groupOffset:g,sizeBytes:S})};r!=null?r.forEach((T,x)=>{T===y.name&&(I(),o[x]=!0)}):I(),u.push(y.name),g+=S})}),!o.every(m=>m)){const m=r.filter((f,g)=>!o[g]);throw new Error(`Could not find weights in manifest with names: ${m.join(", ")}. 
Manifest JSON has weights with names: ${u.join(", ")}.`)}const c=a.reduce((m,f,g)=>(f&&m.push(g),m),[]),l=[];c.forEach(m=>{t[m].paths.forEach(f=>{const g=e+(e.endsWith("/")?"":"/")+f;l.push(g)})});const i=await n(l),p={};let d=0;return c.forEach(m=>{const f=t[m].paths.length,g=new fe(i.slice(d,d+f));s[m].forEach(_=>{const S=g.slice(_.groupOffset,_.groupOffset+_.sizeBytes),I=Jc(S,[_.manifestEntry]);for(const T in I)p[T]=I[T]}),d+=f}),p}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const lN="application/octet-stream",pN="application/json";class Vo{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(w(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=Z().platform.fetch,w(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&w(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{},this.loadOptions=e}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");const e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;const r=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],a=nl(t,r);if(e.body.append("model.json",new Blob([JSON.stringify(a)],{type:pN}),"model.json"),t.weightData!=null){const o=fe.join(t.weightData);e.body.append("model.weights.bin",new Blob([o],{type:lN}),"model.weights.bin")}const s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:hr(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){const t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let o=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?o+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":o+=" Please make sure the server is serving valid JSON for this request.",new Error(o)}const r=e.modelTopology,a=e.weightsManifest;if(r==null&&a==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return e}async load(){if(this.loadOptions.streamWeights)return this.loadStream();const t=await this.loadModelJSON();return ao(t,e=>this.loadWeights(e))}async loadStream(){const t=await this.loadModelJSON(),e=await this.getWeightUrls(t.weightsManifest),r=oo(t.weightsManifest),a=()=>uN(e,this.loadOptions);return Object.assign(Object.assign({},t),{weightSpecs:r,getWeightStream:a})}async getWeightUrls(t){const e=Array.isArray(this.path)?this.path[1]:this.path,[r,a]=dN(e),s=this.weightPathPrefix||r,o=[],u=[];for(const c of t)for(const l of c.paths)this.weightUrlConverter!=null?u.push(this.weightUrlConverter(l)):o.push(s+l+a);return this.weightUrlConverter&&o.push(...await Promise.all(u)),o}async loadWeights(t){const e=await this.getWeightUrls(t),r=oo(t),a=await np(e,this.loadOptions);return[r,a]}}Vo.URL_SCHEME_REGEX=/^https?:\/\//;function dN(n){const t=n.lastIndexOf("/"),e=n.lastIndexOf("?"),r=n.substring(0,t),a=e>t?n.substring(e):"";return[r+"/",a]}function Ho(n){return n.match(Vo.URL_SCHEME_REGEX)!=null}const sp=(n,t)=>{if(typeof fetch>"u"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(n)?e=n.every(r=>Ho(r)):e=Ho(n),e)return Uo(n,t)}return null};wt.registerSaveRouter(sp),wt.registerLoadRouter(sp);function Uo(n,t){return new Vo(n,t)}function mN(n,t){return Uo(n,t)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class jo{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}}class ap{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}}class hN{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}}function fN(n,t,e,r){const a=arguments;return new hN(op(...a))}function op(n,t,e,r){return arguments.length===1?n.modelTopology!=null||n.weightSpecs!=null?new jo(n):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new jo({modelTopology:n})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new jo({modelTopology:n,weightSpecs:t,weightData:e,trainingConfig:r}))}function gN(n){return new ap(n)}function yN(n){return new ap(n)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var ip=Object.freeze({__proto__:null,CompositeArrayBuffer:fe,browserFiles:iN,browserHTTPRequest:mN,concatenateArrayBuffers:lf,copyModel:Ff,decodeWeights:Jc,decodeWeightsStream:Qc,encodeWeights:rf,fromMemory:fN,fromMemorySync:op,getLoadHandlers:bf,getModelArtifactsForJSON:ao,getModelArtifactsForJSONSync:rl,getModelArtifactsInfoForJSON:hr,getSaveHandlers:yf,getWeightSpecs:oo,http:Uo,isHTTPScheme:Ho,listModels:Af,loadWeights:cN,moveModel:Of,registerLoadRouter:gf,registerSaveRouter:ff,removeModel:Df,weightsLoaderFactory:rp,withSaveHandler:gN,withSaveHandlerSync:yN});function bN(n,t){const e=n.shape.length,r=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(r<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${r}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[r-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[r-1]} vs. ${e}`);if(P(n.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${n.shape}.`);const a=t.shape,s=a[a.length-1];let o=1;for(let p=0;p<a.length-1;++p)o*=a[p];const u=n.shape,c=a.slice();c.pop();let l=1;for(let p=s;p<e;++p)l*=u[p],c.push(u[p]);const i=[...$t(n.shape).map(p=>p/l),1].slice(0,s);return[c,o,l,i]}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Go=-2,wN=-1;function _N(n,t,e){const r=[];for(let a=0;a<n.length;a++)r[a]=Math.ceil((t[a]-n[a])/e[a]);return r}function up(n,t,e){let r=e.length;for(let a=0;a<e.length;a++)if(e[a]>1){r=a;break}for(let a=r+1;a<e.length;a++)if(t[a]>0||e[a]!==n[a])return!1;return!0}function cp(n,t){let e=n.length>0?n[n.length-1]:1;for(let r=0;r<n.length-1;r++)e+=n[r]*t[r];return e}function IN(n,t,e){let r;const a=n.shape.length;typeof t=="number"?r=[t,...new Array(a-1).fill(0)]:t.length<a?r=t.concat(new Array(a-t.length).fill(0)):r=t.slice(),r.forEach(o=>{w(o!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(a).fill(-1):typeof e=="number"?s=[e,...new Array(a-1).fill(-1)]:e.length<a?s=e.concat(new Array(a-e.length).fill(-1)):s=e,s=s.map((o,u)=>o>=0?o:(w(o===-1,()=>`Negative size values should be exactly -1 but got ${o} for the slice() size at index ${u}.`),n.shape[u]-r[u])),[r,s]}function NN(n,t,e,r,a,s,o,u,c){let l;if(r==null?(l=new Array(t.length),l.fill(1)):l=r,o!=null&&o&o-1)throw new Error("Multiple ellipses in slice is not allowed.");let i=!1;const p={dims:l.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:l.slice(),beginMask:a,endMask:s,ellipsisMask:o,newAxisMask:u,shrinkAxisMask:c};for(let I=0;I<p.dims;I++)i&&1<<I&u&&p.numAddAxisAfterEllipsis++,1<<I&o&&(i=!0);i||(p.ellipsisMask|=1<<p.dims,p.dims++);const d={dims:n.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};SN(p,d);let m=!0,f=!0,g=!0;const y=[],_=[];for(let I=0;I<n.length;++I){if(d.strides[I]===0)throw Error(`strides[${I}] must be non-zero`);const T=!!(d.shrinkAxisMask&1<<I),x=n[I];if(x===-1){y.push(T?1:-1);continue}const A=[d.beginMask&1<<I,d.endMask&1<<I],F=[d.strides[I]>0?0:-1,d.strides[I]>0?x:x-1];if(T&&d.strides[I]<=0)throw Error("only stride 1 allowed on non-range indexing.");g=g&&d.strides[I]===1;const C=!!(d.beginMask&1<<I&&d.endMask&1<<I);if(d.beginValid&&d.endValid){if(T){const j=d.begin[I]<0?x+d.begin[I]:d.begin[I];if(d.begin[I]=j,d.end[I]=d.begin[I]+1,j<0||j>=x)throw Error(`slice index ${d.begin[I]} of dimension ${I} out of bounds.`)}else d.begin[I]=lp(d.begin[I],0,d.strides[I],x,A,F),d.end[I]=lp(d.end[I],1,d.strides[I],x,A,F);const V=d.strides[I]===1&&d.begin[I]===0&&d.end[I]===x;m=m&&V,f=f&&(I===0&&d.strides[I]===1||V)}else m=m&&d.strides[I]===1&&C,f=f&&(I===0&&d.strides[I]===1||C);let M,B=!1;if(d.beginValid&&d.endValid?(M=d.end[I]-d.begin[I],B=!0):T?(M=1,B=!0):C&&x>=0&&(d.strides[I]<0?M=-x:M=x,B=!0),B){let V;M===0||M<0!=d.strides[I]<0?V=0:V=Math.trunc(M/d.strides[I])+(M%d.strides[I]!==0?1:0),y.push(V)}else y.push(-1)}for(let I=0;I<d.finalShapeGatherIndices.length;++I){const T=d.finalShapeGatherIndices[I];T>=0?_.push(y[T]):T===Go&&_.push(1)}return{finalShapeSparse:_.filter((I,T)=>d.finalShapeGatherIndices[T]!==Go),finalShape:_,isIdentity:m,sliceDim0:f,isSimpleSlice:g,begin:d.begin,end:d.end,strides:d.strides}}function SN(n,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=n.begin!=null,t.endValid=n.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let r=0;r<n.dims;r++)if(1<<r&n.ellipsisMask){const a=Math.min(t.dims-(n.dims-r)+1+n.numAddAxisAfterEllipsis,t.dims);for(;e<a;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=r}else if(1<<r&n.newAxisMask)t.finalShapeGatherIndices.push(Go),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);n.begin!=null&&(t.begin[e]=n.begin[r]),n.end!=null&&(t.end[e]=n.end[r]),t.strides[e]=n.strides[r],n.beginMask&1<<r&&(t.beginMask|=1<<e),n.endMask&1<<r&&(t.endMask|=1<<e),n.shrinkAxisMask&1<<r?(t.finalShapeGatherIndices.push(wN),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(r)),t.inputShapeGatherIndicesSparse[e]=r,e++}}function lp(n,t,e,r,a,s){if(a[t])return e>0?s[t]:s[t+1&1];{const o=n<0?r+n:n;return o<s[0]?s[0]:o>s[1]?s[1]:o}}/**
 * @license
 * Copyright 2017 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function kN(n,t){const e=n[0].length;n.forEach((a,s)=>{w(a.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),w(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);const r=n[0];n.forEach((a,s)=>{for(let o=0;o<e;o++)w(o===t||a[o]===r[o],()=>`Error in concat${e}D: Shape of tensors[${s}] (${a}) does not match the shape of the rest (${r}) along the non-concatenated axis ${s}.`)})}function qo(n,t){const e=n[0].slice();for(let r=1;r<n.length;r++)e[t]+=n[r][t];return e}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function vN(n,t,e){const r=e*(typeof n=="number"?n:n[0]),a=t*(typeof n=="number"?n:n[1]);return[r,a]}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function pp(n,t,e,r=!0){let a=[];if(r)a=a.concat(t.slice(0)),a.push(n[0]/e),a=a.concat(n.slice(1));else{a=a.concat(n[0]);const s=t.length;for(let o=0;o<s;++o)a=a.concat([n[o+1]/t[o],t[o]]);a=a.concat(n.slice(s+1))}return a}function dp(n,t,e=!0){const r=[];if(e){r.push(t);for(let a=t+1;a<n;++a)a<=2*t?(r.push(a),r.push(a-(t+1))):r.push(a)}else{const a=[],s=[];for(let o=1;o<n;++o)o>=t*2+1||o%2===1?s.push(o):a.push(o);r.push(...a),r.push(0),r.push(...s)}return r}function mp(n,t,e,r=!0){const a=[];r?a.push(n[0]/e):a.push(n[0]*e);for(let s=1;s<n.length;++s)s<=t.length?r?a.push(t[s-1]*n[s]):a.push(n[s]/t[s-1]):a.push(n[s]);return a}function TN(n,t){const e=[0];for(let r=0;r<t;++r)e.push(n[r][0]);return e}function EN(n,t,e){const r=n.slice(0,1);for(let a=0;a<e;++a)r.push(n[a+1]-t[a][0]-t[a][1]);return r}function xN(n,t,e=0){let r=[];if(typeof t=="number")w(n.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),r=new Array(t).fill(n.shape[e]/t);else{const a=t.reduce((o,u)=>(u===-1&&(o+=1),o),0);w(a<=1,()=>"There should be only one negative value in split array.");const s=t.indexOf(-1);if(s!==-1){const o=t.reduce((u,c)=>c>0?u+c:u);t[s]=n.shape[e]-o}w(n.shape[e]===t.reduce((o,u)=>o+u),()=>"The sum of sizes must match the size of the axis dimension."),r=t}return r}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function $N(n){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${n}`}function AN(n,t){return`indices(${n}, 0) is invalid: ${t} < 0`}function DN(n,t,e){return`indices(${n}, 0) is invalid: ${t} >= ${e}`}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function FN(n,t){return`only one output dimension may be -1, not both ${n} and ${t}`}function ON(n,t){return`size ${n} must be non-negative, not ${t}`}function CN(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function RN(n,t){const e=P(n),r=P(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${r}. inputShape=${n} outputShape= ${t}`}function MN(n,t){const e=P(n),r=P(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${r}. inputShape=${n} outputShape=${t}`}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function hp(){return"segment ids must be >= 0"}function BN(){return"segment ids are not increasing"}function PN(n,t){return`Segment id ${n} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function LN(n,t,e){return`Bad: indices[${n}] == ${t} out of range [0, ${e})`}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function WN(n,t,e,r){const a=t.shape.length,s=n.shape.length;if(r!==0&&(r<-a||r>a))throw new Error(`Expect batchDims in the range of [-${a}, ${a}], but got ${r}`);if(r<0&&(r+=a),r>s)throw new Error(`batchDims (${r}) must be less than rank(x) (
    ${s}).`);if(e<r)throw new Error(`batchDims (${r}) must be less than or equal to axis (${e}).`);for(let p=0;p<r;++p)if(n.shape[p]!==t.shape[p])throw new Error(`x.shape[${p}]: ${n.shape[p]} should be equal to indices.shape[${p}]: ${t.shape[p]}.`);const o=n.shape[e],u=[];let c=1,l=1,i=1;for(let p=0;p<r;++p)u.push(n.shape[p]),c*=n.shape[p];for(let p=r;p<e;p++)u.push(n.shape[p]),l*=n.shape[p];for(let p=r;p<a;p++)u.push(t.shape[p]);for(let p=e+1;p<s;p++)u.push(n.shape[p]),i*=n.shape[p];return{batchSize:c,sliceSize:i,outerSize:l,dimSize:o,outputShape:u}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function fp(n){try{return n.map(t=>Ya(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function gp(n){return n.map(t=>ur(t))}/**
 * @license
 * Copyright 2017 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */tN();/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */Z().registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,n=>{n&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */var Jt;(function(n){n[n.DT_INVALID=0]="DT_INVALID",n[n.DT_FLOAT=1]="DT_FLOAT",n[n.DT_DOUBLE=2]="DT_DOUBLE",n[n.DT_INT32=3]="DT_INT32",n[n.DT_UINT8=4]="DT_UINT8",n[n.DT_INT16=5]="DT_INT16",n[n.DT_INT8=6]="DT_INT8",n[n.DT_STRING=7]="DT_STRING",n[n.DT_COMPLEX64=8]="DT_COMPLEX64",n[n.DT_INT64=9]="DT_INT64",n[n.DT_BOOL=10]="DT_BOOL",n[n.DT_QINT8=11]="DT_QINT8",n[n.DT_QUINT8=12]="DT_QUINT8",n[n.DT_QINT32=13]="DT_QINT32",n[n.DT_BFLOAT16=14]="DT_BFLOAT16",n[n.DT_QINT16=15]="DT_QINT16",n[n.DT_QUINT16=16]="DT_QUINT16",n[n.DT_UINT16=17]="DT_UINT16",n[n.DT_COMPLEX128=18]="DT_COMPLEX128",n[n.DT_HALF=19]="DT_HALF",n[n.DT_RESOURCE=20]="DT_RESOURCE",n[n.DT_VARIANT=21]="DT_VARIANT",n[n.DT_UINT32=22]="DT_UINT32",n[n.DT_UINT64=23]="DT_UINT64",n[n.DT_FLOAT_REF=101]="DT_FLOAT_REF",n[n.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",n[n.DT_INT32_REF=103]="DT_INT32_REF",n[n.DT_UINT8_REF=104]="DT_UINT8_REF",n[n.DT_INT16_REF=105]="DT_INT16_REF",n[n.DT_INT8_REF=106]="DT_INT8_REF",n[n.DT_STRING_REF=107]="DT_STRING_REF",n[n.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",n[n.DT_INT64_REF=109]="DT_INT64_REF",n[n.DT_BOOL_REF=110]="DT_BOOL_REF",n[n.DT_QINT8_REF=111]="DT_QINT8_REF",n[n.DT_QUINT8_REF=112]="DT_QUINT8_REF",n[n.DT_QINT32_REF=113]="DT_QINT32_REF",n[n.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",n[n.DT_QINT16_REF=115]="DT_QINT16_REF",n[n.DT_QUINT16_REF=116]="DT_QUINT16_REF",n[n.DT_UINT16_REF=117]="DT_UINT16_REF",n[n.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",n[n.DT_HALF_REF=119]="DT_HALF_REF",n[n.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",n[n.DT_VARIANT_REF=121]="DT_VARIANT_REF",n[n.DT_UINT32_REF=122]="DT_UINT32_REF",n[n.DT_UINT64_REF=123]="DT_UINT64_REF"})(Jt||(Jt={}));var yp;(function(n){(function(t){t[t.LEGACY=0]="LEGACY",t[t.V1=1]="V1",t[t.V2=2]="V2"})(n.CheckpointFormatVersion||(n.CheckpointFormatVersion={}))})(yp||(yp={}));/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const zN={};function bp(n){return zN[n]}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function h(n,t,e,r,a){const s=t.inputParams[n];if(s&&s.inputIndexStart!==void 0){const u=s.inputIndexStart,c=s.inputIndexEnd===0?void 0:s.inputIndexEnd===void 0?u+1:s.inputIndexEnd,l=u<0?t.inputNames.length+u:u;if(s.type==="tensor")return At(t.inputNames[l],e,r,a);if(s.type==="tensors"){const d=t.inputs.slice(u,c);return t.inputNames.slice(u,c).filter((f,g)=>{var y;return((y=d[g])===null||y===void 0?void 0:y.op)!=="NoOp"}).map(f=>At(f,e,r,a))}const i=At(t.inputNames[l],e,r,a),p=i.dataSync();return s.type==="number"?p[0]:Us(i.shape,p)}const o=t.attrParams[n];return o&&o.value}function At(n,t,e,r){const[a,s]=Yt(n,e);if(r!=null){const u=r.getHashTableHandleByName(a);if(u!=null)return u}const o=e.currentContextIds.find(u=>!!t[ds(a,u)]);return o!==void 0?t[ds(a,o)][s]:void 0}function wp(n,t,e){return t[ds(n,e.currentContextId)]}function Ce(n,t){const[e,r,a]=Yt(n,t);return[ds(e,t&&t.currentContextId),r,a]}function ds(n,t){return t?`${n}-${t}`:n}function Yt(n,t){if(n==="")return["",0,void 0];const e=t!=null&&t.parseNodeNameCache!=null;if(e){const s=t.parseNodeNameCache.get(n);if(s!=null)return s}const r=n.split(":");let a;if(r.length===1)a=[n,0,void 0];else{const s=r[0],o=r.length===3?r[1]:void 0,u=Number(r[r.length-1]);a=[s,u,o]}return e&&t.parseNodeNameCache.set(n,a),a}function ms(n,t,e){let r=h("pad",n,t,e);if(r==="explicit"){r=h("explicitPaddings",n,t,e);const a=[[0,0],[0,0],[0,0],[0,0]];for(let s=0;s<4;s++)a[s][0]=r[s*2],a[s][1]=r[s*2+1];return a}return r}function Re(n){return n.kept?n:qe(n)}/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var VN=Object.freeze({__proto__:null,json:[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var HN=Object.freeze({__proto__:null,json:[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsFinite",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsInf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var UN=Object.freeze({__proto__:null,json:[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var jN=Object.freeze({__proto__:null,json:[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var GN=Object.freeze({__proto__:null,json:[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniformInt",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number"},{tfName:"maxval",name:"maxval",type:"number"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var qN=Object.freeze({__proto__:null,json:[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var KN=Object.freeze({__proto__:null,json:[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var XN=Object.freeze({__proto__:null,json:[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var JN=Object.freeze({__proto__:null,json:[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"InitializeTable",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]},{tfOpName:"InitializeTableV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var YN=Object.freeze({__proto__:null,json:[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var ZN=Object.freeze({__proto__:null,json:[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BitwiseAnd",category:"logical",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var QN=Object.freeze({__proto__:null,json:[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"MatrixBandPart",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"numLower",type:"tensor"},{start:1,name:"numUpper",type:"tensor"}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var tS=Object.freeze({__proto__:null,json:[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var eS=Object.freeze({__proto__:null,json:[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var nS=Object.freeze({__proto__:null,json:[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]},{tfOpName:"TensorScatterUpdate",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"values",type:"tensor"}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var rS=Object.freeze({__proto__:null,json:[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var sS=Object.freeze({__proto__:null,json:[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var aS=Object.freeze({__proto__:null,json:[{tfOpName:"StaticRegexReplace",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"pattern",name:"pattern",type:"string"},{tfName:"rewrite",name:"rewrite",type:"string"},{tfName:"replace_global",name:"replaceGlobal",type:"bool"}]},{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}]});/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var oS=Object.freeze({__proto__:null,json:[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"EnsureShape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}]});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class _p{static get Instance(){return this._instance||(this._instance=new this)}constructor(){const t=[VN,HN,UN,jN,GN,qN,KN,XN,JN,YN,ZN,QN,tS,eS,nS,rS,sS,aS,oS],e=[].concat(...t.map(r=>r.json));this.opMappers=e.reduce((r,a)=>(r[a.tfOpName]=a,r),{})}transformGraph(t,e={}){const r=t.node,a=[],s=[],o=[],u=r.reduce((g,y)=>(g[y.name]=this.mapNode(y),y.op.startsWith("Placeholder")?a.push(g[y.name]):y.op==="Const"?s.push(g[y.name]):(y.input==null||y.input.length===0)&&o.push(g[y.name]),g),{});let c=[];const l=[];let i={},p={};e!=null&&(i=this.mapSignatureEntries(e.inputs),p=this.mapSignatureEntries(e.outputs));const d=Object.keys(u);d.forEach(g=>{const y=u[g];y.inputNames.forEach((_,S)=>{const[I,,T]=Ce(_),x=u[I];if(x.outputs!=null){const A=x.outputs.indexOf(T);if(A!==-1){const F=`${I}:${A}`;y.inputNames[S]=F}}y.inputs.push(x),x.children.push(y)})}),Object.keys(p).length===0?d.forEach(g=>{const y=u[g];y.children.length===0&&l.push(y)}):Object.keys(p).forEach(g=>{const[y]=Ce(g),_=u[y];_!=null&&(_.signatureKey=p[g],l.push(_))}),Object.keys(i).length>0?Object.keys(i).forEach(g=>{const[y]=Ce(g),_=u[y];_&&(_.signatureKey=i[g],c.push(_))}):c=a;let m={};t.library!=null&&t.library.function!=null&&(m=t.library.function.reduce((g,y)=>(g[y.signature.name]=this.mapFunction(y),g),{}));const f={nodes:u,inputs:c,outputs:l,weights:s,placeholders:a,signature:e,functions:m};return o.length>0&&(f.initNodes=o),f}mapSignatureEntries(t){return Object.keys(t||{}).reduce((e,r)=>(e[t[r].name]=r,e),{})}mapNode(t){const e=bp(t.op)||this.opMappers[t.op]||{};t.attr==null&&(t.attr={});const r={name:t.name,op:t.op,category:e.category,inputNames:(t.input||[]).map(a=>a.startsWith("^")?a.slice(1):a),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:t.attr,outputs:e.outputs};return e.inputs!=null&&(r.inputParams=e.inputs.reduce((a,s)=>(a[s.name]={type:s.type,inputIndexStart:s.start,inputIndexEnd:s.end},a),{})),e.attrs!=null&&(r.attrParams=e.attrs.reduce((a,s)=>{const o=s.type;let u;switch(s.type){case"string":u=Ko(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Ko(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"string[]":u=ni(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=ni(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number":u=Jo(t.attr,s.tfName,s.defaultValue||0),u===void 0&&s.tfDeprecatedName&&(u=Jo(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number[]":u=ei(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=ei(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool":u=Xo(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Xo(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool[]":u=si(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=si(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape":u=ti(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=ti(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape[]":u=ri(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=ri(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype":u=Zo(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Zo(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype[]":u=Qo(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Qo(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"func":u=Np(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Np(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${s.type} for op: ${t.op}`)}return a[s.name]={value:u,type:o},a},{})),r}mapFunction(t){const e=t.nodeDef,r=[],a=[];let s={};e!=null&&(s=e.reduce((p,d)=>(p[d.name]=this.mapNode(d),d.op==="Const"&&a.push(p[d.name]),p),{}));const o=[],u=[];t.signature.inputArg.forEach(p=>{const[d]=Ce(p.name),m={name:d,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:Yo(p.type),type:"dtype"}},children:[]};m.signatureKey=p.name,o.push(m),s[d]=m}),Object.keys(s).forEach(p=>{const d=s[p];d.inputNames.forEach((m,f)=>{const[g,,y]=Ce(m),_=s[g];if(_.outputs!=null){const S=_.outputs.indexOf(y);if(S!==-1){const I=`${g}:${S}`;d.inputNames[f]=I}}d.inputs.push(_),_.children.push(d)})});const l=t.ret;t.signature.outputArg.forEach(p=>{const[d,m]=Ce(l[p.name]),f=s[d];f!=null&&(f.defaultOutput=m,u.push(f))});const i=this.mapArgsToSignature(t);return{nodes:s,inputs:o,outputs:u,weights:a,placeholders:r,signature:i}}mapArgsToSignature(t){return{methodName:t.signature.name,inputs:t.signature.inputArg.reduce((e,r)=>(e[r.name]=this.mapArgToTensorInfo(r),e),{}),outputs:t.signature.outputArg.reduce((e,r)=>(e[r.name]=this.mapArgToTensorInfo(r,t.ret),e),{})}}mapArgToTensorInfo(t,e){let r=t.name;return e!=null&&(r=e[r]),{name:r,dtype:t.type}}}function iS(n){const t=Z().global;if(typeof t.atob<"u")return t.atob(n);if(typeof Buffer<"u")return new Buffer(n,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function Ip(n,t){const e=Array.isArray(n)?String.fromCharCode.apply(null,n):iS(n);return t?e:e.toLowerCase()}function Ko(n,t,e,r=!1){const a=n[t];return a!=null?Ip(a.s,r):e}function Xo(n,t,e){const r=n[t];return r?r.b:e}function Jo(n,t,e){const r=n[t]||{},a=r.i!=null?r.i:r.f!=null?r.f:e;return typeof a=="number"?a:parseInt(a,10)}function Yo(n){switch(typeof n=="string"&&(n=Jt[n]),n){case Jt.DT_FLOAT:case Jt.DT_HALF:return"float32";case Jt.DT_INT32:case Jt.DT_INT64:case Jt.DT_INT8:case Jt.DT_UINT8:return"int32";case Jt.DT_BOOL:return"bool";case Jt.DT_DOUBLE:return"float32";case Jt.DT_STRING:return"string";case Jt.DT_COMPLEX64:case Jt.DT_COMPLEX128:return"complex64";default:return null}}function Np(n,t,e){const r=n[t];return r&&r.func?r.func.name:e}function Zo(n,t,e){const r=n[t];return r&&r.type?Yo(r.type):e}function Qo(n,t,e){const r=n[t];return r&&r.list&&r.list.type?r.list.type.map(a=>Yo(a)):e}function Sp(n){if(!n.unknownRank)return n.dim!=null?n.dim.map(t=>typeof t.size=="number"?t.size:parseInt(t.size,10)):[]}function ti(n,t,e){const r=n[t];return r&&r.shape?Sp(r.shape):e}function ei(n,t,e){const r=n[t];return r?((r.list.f&&r.list.f.length?r.list.f:r.list.i)||[]).map(a=>typeof a=="number"?a:parseInt(a,10)):e}function ni(n,t,e,r=!1){const a=n[t];return a&&a.list&&a.list.s?a.list.s.map(s=>Ip(s,r)):e}function ri(n,t,e){const r=n[t];return r&&r.list&&r.list.shape?r.list.shape.map(a=>Sp(a)):e}function si(n,t,e){const r=n[t];return r&&r.list&&r.list.b?r.list.b:e}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class uS{constructor(t,e,r){this.node=t,this.tensorMap=e,this.context=r,this.inputs=[],this.attrs={},this.inputs=t.inputNames.map(a=>this.getInput(a)),t.rawAttrs!=null&&(this.attrs=Object.keys(t.rawAttrs).reduce((a,s)=>(a[s]=this.getAttr(s),a),{}))}getInput(t){return At(t,this.tensorMap,this.context)}getAttr(t,e){const r=this.node.rawAttrs[t];if(r.tensor!=null)return At(t,this.tensorMap,this.context);if(r.i!=null||r.f!=null)return Jo(this.node.rawAttrs,t,e);if(r.s!=null)return Ko(this.node.rawAttrs,t,e);if(r.b!=null)return Xo(this.node.rawAttrs,t,e);if(r.shape!=null)return ti(this.node.rawAttrs,t,e);if(r.type!=null)return Zo(this.node.rawAttrs,t,e);if(r.list!=null){if(r.list.i!=null||r.list.f!=null)return ei(this.node.rawAttrs,t,e);if(r.list.s!=null)return ni(this.node.rawAttrs,t,e);if(r.list.shape!=null)return ri(this.node.rawAttrs,t,e);if(r.list.b!=null)return si(this.node.rawAttrs,t,e);if(r.list.type!=null)return Qo(this.node.rawAttrs,t,e)}return e}}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var Dt=Object.freeze({__proto__:null,OP_SCOPE_SUFFIX:Xc,abs:ne,acos:jf,acosh:qf,add:X,addN:Xf,all:Yf,any:Qf,argMax:eg,argMin:rg,asin:ag,asinh:ig,atan:cg,atan2:pg,atanh:mg,avgPool:hl,avgPool3d:Ig,basicLSTMCell:xg,batchNorm:ts,batchNorm2d:Og,batchNorm3d:Rg,batchNorm4d:Bg,batchToSpaceND:fl,bincount:gl,bitwiseAnd:Wg,booleanMaskAsync:x0,broadcastArgs:Vg,broadcastTo:es,buffer:ge,cast:vt,ceil:jg,clipByValue:qg,clone:qe,complex:He,concat:Wt,concat1d:Xg,concat2d:Yg,concat3d:Qg,concat4d:ey,conv1d:sy,conv2d:ns,conv2dTranspose:iy,conv3d:cy,conv3dTranspose:my,cos:fy,cosh:yy,cosineWindow:Mo,cumprod:wy,cumsum:Iy,denseBincount:Sy,depthToSpace:vy,depthwiseConv2d:go,diag:xy,dilation2d:Ay,div:gt,divNoNan:My,dot:Py,dropout:z0,einsum:Un,elu:wl,enclosingPowerOfTwo:Kl,ensureShape:Vy,equal:bl,erf:Uy,euclideanNorm:tb,exp:mn,expandDims:Xe,expm1:sb,eye:Sl,fft:Do,fill:yr,floor:kl,floorDiv:dl,fused:n1,gather:vl,gatherND:P0,greater:ss,greaterEqual:Tl,ifft:ps,imag:as,image:PI,inTopKAsync:H0,irfft:Vl,isFinite:mb,isInf:fb,isNaN:yb,leakyRelu:El,less:wo,lessEqual:_o,linalg:LI,linspace:Ib,localResponseNormalization:Sb,log:_r,log1p:xl,logSigmoid:Ab,logSoftmax:Ob,logSumExp:Al,logicalAnd:os,logicalNot:Dl,logicalOr:Fl,logicalXor:Lb,losses:WI,lowerBound:zb,matMul:lt,max:Gn,maxPool:Ol,maxPool3d:Ub,maxPoolWithArgmax:Gb,maximum:Cl,mean:us,meshgrid:Xb,min:bo,minimum:cs,mirrorPad:Zb,mod:tw,moments:nw,movingAverage:D0,mul:W,multiRNNCell:sw,multinomial:ow,neg:Ne,norm:rs,notEqual:Rl,oneHot:cw,ones:hn,onesLike:pw,op:k,outerProduct:mw,pad:Ir,pad1d:gw,pad2d:bw,pad3d:_w,pad4d:Nw,pool:Ew,pow:br,prelu:Bl,print:pl,prod:Aw,raggedGather:Fw,raggedRange:Cw,raggedTensorToTensor:Mw,rand:Pw,randomGamma:r_,randomNormal:Ll,randomStandardNormal:o_,randomUniform:Ao,randomUniformInt:c_,range:Nr,real:Sr,reciprocal:d_,relu:ls,relu6:Wl,reshape:D,reverse:gn,reverse1d:y_,reverse2d:w_,reverse3d:I_,reverse4d:S_,rfft:Fo,round:zl,rsqrt:T_,scalar:ot,scatterND:O0,searchSorted:Io,selu:x_,separableConv2d:A_,setdiff1dAsync:F_,sigmoid:Hn,sign:C_,signal:BI,sin:M_,sinh:P_,slice:dt,slice1d:W_,slice2d:V_,slice3d:U_,slice4d:G_,softmax:K_,softplus:$l,spaceToBatchND:Ml,sparse:zI,sparseToDense:M0,spectral:MI,split:kr,sqrt:Ae,square:we,squaredDifference:Hl,squeeze:Oo,stack:Fe,step:Ul,stridedSlice:a0,string:VI,sub:rt,sum:yt,tan:i0,tanh:fo,tensor:he,tensor1d:le,tensor2d:vr,tensor3d:jl,tensor4d:u0,tensor5d:c0,tensor6d:l0,tensorScatterUpdate:m0,tile:wr,topk:f0,transpose:Ro,truncatedNormal:y0,unique:w0,unsortedSegmentSum:I0,unstack:yn,upperBound:S0,variable:k0,where:Ke,whereAsync:ql,zeros:qn,zerosLike:re});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const cS=(n,t,e,r=Dt)=>{switch(n.op){case"BiasAdd":case"AddV2":case"Add":return[r.add(h("a",n,t,e),h("b",n,t,e))];case"AddN":return[r.addN(h("tensors",n,t,e))];case"FloorMod":case"Mod":return[r.mod(h("a",n,t,e),h("b",n,t,e))];case"Mul":return[r.mul(h("a",n,t,e),h("b",n,t,e))];case"RealDiv":case"Div":return[r.div(h("a",n,t,e),h("b",n,t,e))];case"DivNoNan":return[r.divNoNan(h("a",n,t,e),h("b",n,t,e))];case"FloorDiv":return[r.floorDiv(h("a",n,t,e),h("b",n,t,e))];case"Sub":return[r.sub(h("a",n,t,e),h("b",n,t,e))];case"Minimum":return[r.minimum(h("a",n,t,e),h("b",n,t,e))];case"Maximum":return[r.maximum(h("a",n,t,e),h("b",n,t,e))];case"Pow":return[r.pow(h("a",n,t,e),h("b",n,t,e))];case"SquaredDifference":return[r.squaredDifference(h("a",n,t,e),h("b",n,t,e))];default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const lS=(n,t,e,r=Dt)=>{switch(n.op){case"Abs":case"ComplexAbs":return[r.abs(h("x",n,t,e))];case"Acos":return[r.acos(h("x",n,t,e))];case"Acosh":return[r.acosh(h("x",n,t,e))];case"Asin":return[r.asin(h("x",n,t,e))];case"Asinh":return[r.asinh(h("x",n,t,e))];case"Atan":return[r.atan(h("x",n,t,e))];case"Atan2":return[r.atan2(h("x",n,t,e),h("y",n,t,e))];case"Atanh":return[r.atanh(h("x",n,t,e))];case"Ceil":return[r.ceil(h("x",n,t,e))];case"Complex":return[r.complex(h("real",n,t,e),h("imag",n,t,e))];case"Cos":return[r.cos(h("x",n,t,e))];case"Cosh":return[r.cosh(h("x",n,t,e))];case"Elu":return[r.elu(h("x",n,t,e))];case"Erf":return[r.erf(h("x",n,t,e))];case"Exp":return[r.exp(h("x",n,t,e))];case"Expm1":return[r.expm1(h("x",n,t,e))];case"Floor":return[r.floor(h("x",n,t,e))];case"Log":return[r.log(h("x",n,t,e))];case"Log1p":return[r.log1p(h("x",n,t,e))];case"Imag":return[r.imag(h("x",n,t,e))];case"Neg":return[r.neg(h("x",n,t,e))];case"Reciprocal":return[r.reciprocal(h("x",n,t,e))];case"Real":return[r.real(h("x",n,t,e))];case"Relu":return[r.relu(h("x",n,t,e))];case"Round":return[r.round(h("x",n,t,e))];case"Selu":return[r.selu(h("x",n,t,e))];case"Sigmoid":return[r.sigmoid(h("x",n,t,e))];case"Sin":return[r.sin(h("x",n,t,e))];case"Sign":return[r.sign(h("x",n,t,e))];case"Sinh":return[r.sinh(h("x",n,t,e))];case"Softplus":return[r.softplus(h("x",n,t,e))];case"Sqrt":return[r.sqrt(h("x",n,t,e))];case"Square":return[r.square(h("x",n,t,e))];case"Tanh":return[r.tanh(h("x",n,t,e))];case"Tan":return[r.tan(h("x",n,t,e))];case"ClipByValue":return[r.clipByValue(h("x",n,t,e),h("clipValueMin",n,t,e),h("clipValueMax",n,t,e))];case"Relu6":return[r.relu6(h("x",n,t,e))];case"Rsqrt":return[r.rsqrt(At(n.inputNames[0],t,e))];case"LeakyRelu":return[r.leakyRelu(h("x",n,t,e),h("alpha",n,t,e))];case"Prelu":return[r.prelu(h("x",n,t,e),h("alpha",n,t,e))];case"IsNan":return[r.isNaN(At(n.inputNames[0],t,e))];case"IsInf":return[r.isInf(At(n.inputNames[0],t,e))];case"IsFinite":return[r.isFinite(At(n.inputNames[0],t,e))];default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function pe(n,t,e=""){if(!(typeof n=="number"||typeof t=="number")){w(n.length===t.length,()=>e+` Shapes ${n} and ${t} must match`);for(let r=0;r<n.length;r++){const a=n[r],s=t[r];w(a<0||s<0||a===s,()=>e+` Shapes ${n} and ${t} must match`)}}}function kp(n){return!(typeof n=="number"||n.some(t=>t<0))}function Tr(n,t,e){let r=ai(n,e);const a=!kp(r);if(a&&t.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${r}`);if(a&&t.forEach(s=>{r=ai(s.shape,r)}),!kp(r))throw new Error(`Non-fully-defined elementShape: ${r}`);return r}function ai(n,t){if(typeof n=="number")return t;if(typeof t=="number")return n;if(n.length!==t.length)throw new Error(`Incompatible ranks during merge: ${n} vs. ${t}`);const e=[];for(let r=0;r<n.length;++r){const a=n[r],s=t[r];if(a>=0&&s>=0&&a!==s)throw new Error(`Incompatible shape during merge: ${n} vs. ${t}`);e[r]=a>=0?a:s}return e}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class pS{constructor(t,e,r,a,s,o,u){this.name=t,this.dtype=e,this.maxSize=r,this.elementShape=a,this.identicalElementShapes=s,this.dynamicSize=o,this.clearAfterRead=u,this.tensors=[],this.closed_=!1,this.idTensor=ot(0),Ie(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.tensor.id))&&e.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||t>=this.size())throw new Error(`Tried to read from index ${t}, but array size is: ${this.size()}`);const e=this.tensors[t];if(e.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${t} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(e.cleared=!0),e.read=!0,e.tensor}readMany(t){return t.map(e=>this.read(e))}write(t,e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||!this.dynamicSize&&t>=this.maxSize)throw new Error(`Tried to write to index ${t}, but array is not resizeable and size is: ${this.maxSize}`);const r=this.tensors[t]||{};if(e.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t},
          because the value dtype is ${e.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=e.shape),pe(this.elementShape,e.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${t}.`),r.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been read.`);if(r.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been written.`);r.tensor=e,Ie(e),r.written=!0,this.tensors[t]=r}writeMany(t,e){if(t.length!==e.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${t.length} is not the same as tensors size: ${e.length}.`);t.forEach((r,a)=>this.write(r,e[a]))}gather(t,e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${e}`);if(t)t=t.slice(0,this.size());else{t=[];for(let a=0;a<this.size();a++)t.push(a)}if(t.length===0)return he([],[0].concat(this.elementShape));const r=this.readMany(t);return pe(this.elementShape,r[0].shape,"TensorArray shape mismatch: "),Fe(r,0)}concat(t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${t}`);if(this.size()===0)return he([],[0].concat(this.elementShape));const e=[];for(let a=0;a<this.size();a++)e.push(a);const r=this.readMany(e);return pe(this.elementShape,r[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${r[0].shape})`),Wt(r,0)}scatter(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);if(t.length!==e.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${e.shape[0]}`);const r=Math.max(...t);if(!this.dynamicSize&&r>=this.maxSize)throw new Error(`Max index must be < array size (${r}  vs. ${this.maxSize})`);this.writeMany(t,yn(e,0))}split(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);let r=0;const a=t.map(c=>(r+=c,r));if(r!==e.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${r}, and tensor's shape is: ${e.shape}`);if(!this.dynamicSize&&t.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${t.length}), and the TensorArray is not marked as dynamically resizeable`);const s=r===0?0:e.size/r,o=[];ct(()=>{e=D(e,[1,r,s]);for(let c=0;c<t.length;++c){const i=[0,c===0?0:a[c-1],0],p=[1,t[c],s];o[c]=D(dt(e,i,p),this.elementShape)}return o});const u=[];for(let c=0;c<t.length;c++)u[c]=c;this.writeMany(u,o)}}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class In{get id(){return this.idTensor.id}constructor(t,e,r,a=-1){this.tensors=t,this.elementShape=e,this.elementDtype=r,t!=null&&t.forEach(s=>{if(r!==s.dtype)throw new Error(`Invalid data types; op elements ${r}, but list elements ${s.dtype}`);pe(e,s.shape,"TensorList shape mismatch: "),Ie(s)}),this.idTensor=ot(0),this.maxNumElements=a,Ie(this.idTensor)}copy(){return new In([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.id))&&e.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(t,e,r=-1){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(r!==-1&&this.tensors.length!==r)throw new Error(`Operation expected a list with ${r} elements but got a list with ${this.tensors.length} elements.`);pe(t,this.elementShape,"TensorList shape mismatch: ");const a=Tr(this.elementShape,this.tensors,t);return ct(()=>{const s=this.tensors.map(o=>D(o,a));return Fe(s,0)})}popBack(t,e){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");const r=Tr(this.elementShape,this.tensors,t),a=this.tensors.pop();return a.kept=!1,pe(a.shape,t,"TensorList shape mismatch: "),D(a,r)}pushBack(t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(pe(t.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");Ie(t),this.tensors.push(t)}resize(t){if(t<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${t}`);if(this.maxNumElements!==-1&&t>this.maxNumElements)throw new Error(`TensorListResize input size ${t} is greater maxNumElement ${this.maxNumElements}.`);const e=new In([],this.elementShape,this.elementDtype,this.maxNumElements);e.tensors.length=t;for(let r=0;r<Math.min(this.tensors.length,t);++r)e.tensors[r]=this.tensors[r];return e}getItem(t,e,r){if(r!==this.elementDtype)throw new Error(`Invalid data types; op elements ${r}, but list elements ${this.elementDtype}`);if(t<0||t>this.tensors.length)throw new Error(`Trying to access element ${t} in a list with ${this.tensors.length} elements.`);if(this.tensors[t]==null)throw new Error(`element at index ${t} is null.`);pe(this.tensors[t].shape,e,"TensorList shape mismatch: ");const a=Tr(this.elementShape,this.tensors,e);return D(this.tensors[t],a)}setItem(t,e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(t<0||this.maxNumElements!==-1&&t>=this.maxNumElements)throw new Error(`Trying to set element ${t} in a list with max ${this.maxNumElements} elements.`);pe(this.elementShape,e.shape,"TensorList shape mismatch: "),Ie(e),this.tensors[t]!=null&&(this.tensors[t].kept=!1),this.tensors[t]=e}gather(t,e,r){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);pe(this.elementShape,r,"TensorList shape mismatch: "),t=t.slice(0,this.size());const a=Tr(this.elementShape,this.tensors,r);return t.length===0?he([],[0].concat(a)):ct(()=>{const s=t.map(o=>D(this.tensors[o],a));return Fe(s,0)})}concat(t,e){if(t&&t!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${t}`);pe(this.elementShape,e,"TensorList shape mismatch: ");const r=Tr(this.elementShape,this.tensors,e);return this.size()===0?he([],[0].concat(r)):ct(()=>{const a=this.tensors.map(s=>D(s,r));return Wt(a,0)})}}function dS(n,t,e){const r=n.dtype;if(n.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${n.shape}`);if(n.dtype!==e)throw new Error(`Invalid data types; op elements ${n.dtype}, but list elements ${e}`);const a=n.shape.slice(1);pe(a,t,"TensorList shape mismatch: ");const s=yn(n);return new In(s,t,r)}function mS(n,t,e,r){return new In([],n,t,r)}function hS(n,t,e,r){if(t.length!==n.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${n.shape[0]}`);const a=Math.max(...t);if(r!=null&&r!==-1&&a>=r)throw new Error(`Max index must be < array size (${a}  vs. ${r})`);const s=new In([],e,n.dtype,r),o=yn(n,0);return t.forEach((u,c)=>{s.setItem(u,o[c])}),s}function fS(n,t,e){let r=0;const a=t.map(i=>(r+=i,r));if(r!==n.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${r}, and tensor's shape is: ${n.shape}`);const s=n.shape.slice(1),o=ai(s,e),u=r===0?0:n.size/r,c=ct(()=>{const i=[];n=D(n,[1,r,u]);for(let p=0;p<t.length;++p){const m=[0,p===0?0:a[p-1],0],f=[1,t[p],u];i[p]=D(dt(n,m,f),o)}return n.dispose(),i}),l=new In([],e,n.dtype,t.length);for(let i=0;i<c.length;i++)l.setItem(i,c[i]);return l}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const gS=async(n,t,e)=>{switch(n.op){case"If":case"StatelessIf":{const r=h("thenBranch",n,t,e),a=h("elseBranch",n,t,e),s=h("cond",n,t,e),o=h("args",n,t,e);return(await s.data())[0]?e.functionMap[r].executeFunctionAsync(o,e.tensorArrayMap,e.tensorListMap):e.functionMap[a].executeFunctionAsync(o,e.tensorArrayMap,e.tensorListMap)}case"While":case"StatelessWhile":{const r=h("body",n,t,e),a=h("cond",n,t,e),s=h("args",n,t,e),o=await e.functionMap[a].executeFunctionAsync(s,e.tensorArrayMap,e.tensorListMap),u=s.map(i=>i.id);let c=await o[0].data();o.forEach(i=>{!i.kept&&u.indexOf(i.id)===-1&&i.dispose()});let l=s;for(;c[0];){const i=l;l=await e.functionMap[r].executeFunctionAsync(l,e.tensorArrayMap,e.tensorListMap);const p=l.map(m=>m.id);i.forEach(m=>{!m.kept&&u.indexOf(m.id)===-1&&p.indexOf(m.id)===-1&&m.dispose()});const d=await e.functionMap[a].executeFunctionAsync(l,e.tensorArrayMap,e.tensorListMap);c=await d[0].data(),d.forEach(m=>{!m.kept&&u.indexOf(m.id)===-1&&p.indexOf(m.id)===-1&&m.dispose()})}return l}case"LoopCond":{const r=h("pred",n,t,e);return[Re(r)]}case"Switch":{const r=h("pred",n,t,e);let a=h("data",n,t,e);return a.kept||(a=Re(a)),(await r.data())[0]?[void 0,a]:[a,void 0]}case"Merge":{const r=n.inputNames.find(a=>At(a,t,e)!==void 0);if(r){const a=At(r,t,e);return[Re(a)]}return}case"Enter":{const r=h("frameName",n,t,e),a=h("tensor",n,t,e);return e.enterFrame(r),[Re(a)]}case"Exit":{const r=h("tensor",n,t,e);return e.exitFrame(),[Re(r)]}case"NextIteration":{const r=h("tensor",n,t,e);return e.nextIteration(),[Re(r)]}case"TensorArrayV3":{const r=h("size",n,t,e),a=h("dtype",n,t,e),s=h("elementShape",n,t,e),o=h("dynamicSize",n,t,e),u=h("clearAfterRead",n,t,e),c=h("identicalElementShapes",n,t,e),l=h("name",n,t,e),i=new pS(l,a,r,s,c,o,u);return e.addTensorArray(i),[i.idTensor,ot(1)]}case"TensorArrayWriteV3":{const r=h("tensorArrayId",n,t,e),a=h("index",n,t,e),s=h("tensor",n,t,e),o=e.getTensorArray(r.id);return o.write(a,s),[o.idTensor]}case"TensorArrayReadV3":{const r=h("tensorArrayId",n,t,e),a=h("index",n,t,e);return[e.getTensorArray(r.id).read(a)]}case"TensorArrayGatherV3":{const r=h("tensorArrayId",n,t,e),a=h("indices",n,t,e),s=h("dtype",n,t,e);return[e.getTensorArray(r.id).gather(a,s)]}case"TensorArrayScatterV3":{const r=h("tensorArrayId",n,t,e),a=h("indices",n,t,e),s=h("tensor",n,t,e),o=e.getTensorArray(r.id);return o.scatter(a,s),[o.idTensor]}case"TensorArrayConcatV3":{const r=h("tensorArrayId",n,t,e),a=e.getTensorArray(r.id),s=h("dtype",n,t,e);return[a.concat(s)]}case"TensorArraySplitV3":{const r=h("tensorArrayId",n,t,e),a=h("tensor",n,t,e),s=h("lengths",n,t,e),o=e.getTensorArray(r.id);return o.split(s,a),[o.idTensor]}case"TensorArraySizeV3":{const r=h("tensorArrayId",n,t,e),a=e.getTensorArray(r.id);return[ot(a.size(),"int32")]}case"TensorArrayCloseV3":{const r=h("tensorArrayId",n,t,e),a=e.getTensorArray(r.id);return a.clearAndClose(),[a.idTensor]}case"TensorListSetItem":{const r=h("tensorListId",n,t,e),a=h("index",n,t,e),s=h("tensor",n,t,e),o=e.getTensorList(r.id);return o.setItem(a,s),[o.idTensor]}case"TensorListGetItem":{const r=h("tensorListId",n,t,e),a=h("index",n,t,e),s=h("elementShape",n,t,e),o=h("elementDType",n,t,e);return[e.getTensorList(r.id).getItem(a,s,o)]}case"TensorListScatterV2":case"TensorListScatter":{const r=h("indices",n,t,e),a=h("tensor",n,t,e),s=h("elementShape",n,t,e),o=h("numElements",n,t,e),u=hS(a,r,s,o);return e.addTensorList(u),[u.idTensor]}case"TensorListReserve":case"EmptyTensorList":{const r=h("elementShape",n,t,e),a=h("elementDType",n,t,e);let s;n.op==="TensorListReserve"?s="numElements":s="maxNumElements";const o=h(s,n,t,e),u=n.op==="TensorListReserve"?-1:o,c=mS(r,a,o,u);return e.addTensorList(c),[c.idTensor]}case"TensorListGather":{const r=h("tensorListId",n,t,e),a=h("indices",n,t,e),s=h("elementShape",n,t,e),o=h("elementDType",n,t,e);return[e.getTensorList(r.id).gather(a,o,s)]}case"TensorListStack":{const r=h("tensorListId",n,t,e),a=h("elementShape",n,t,e),s=h("elementDType",n,t,e),o=h("numElements",n,t,e);return[e.getTensorList(r.id).stack(a,s,o)]}case"TensorListFromTensor":{const r=h("tensor",n,t,e),a=h("elementShape",n,t,e),s=h("elementDType",n,t,e),o=dS(r,a,s);return e.addTensorList(o),[o.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{const r=h("tensorListId",n,t,e),a=e.getTensorList(r.id),s=h("dtype",n,t,e),o=h("elementShape",n,t,e);return[a.concat(s,o)]}case"TensorListPushBack":{const r=h("tensorListId",n,t,e),a=h("tensor",n,t,e),s=e.getTensorList(r.id);return s.pushBack(a),[s.idTensor]}case"TensorListPopBack":{const r=h("tensorListId",n,t,e),a=h("elementShape",n,t,e),s=h("elementDType",n,t,e);return[e.getTensorList(r.id).popBack(a,s)]}case"TensorListSplit":{const r=h("tensor",n,t,e),a=h("elementShape",n,t,e),s=h("lengths",n,t,e),o=fS(r,s,a);return e.addTensorList(o),[o.idTensor]}case"TensorListLength":{const r=h("tensorListId",n,t,e),a=e.getTensorList(r.id);return[ot(a.size(),"int32")]}case"TensorListResize":{const r=h("tensorListId",n,t,e),a=h("size",n,t,e),o=e.getTensorList(r.id).resize(a);return e.addTensorList(o),[o.idTensor]}default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function vp(n,t,e){const[r,a]=h("fusedOps",n,t,e),s=r==="biasadd",o=!s,u=a==="prelu",c=r==="fusedbatchnorm",l=h("numArgs",n,t,e);if(s){if(u&&l!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!u&&s&&l!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(c)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");const i=h("strides",n,t,e),p=ms(n,t,e),d=h("dataFormat",n,t,e).toUpperCase(),m=h("dilations",n,t,e);let[f,g]=h("args",n,t,e);o&&(g=f,f=void 0);const y=h("leakyreluAlpha",n,t,e);return{stride:i,pad:p,dataFormat:d,dilations:m,biasArg:f,preluArg:g,activationFunc:a,leakyreluAlpha:y}}const yS=(n,t,e,r=Dt)=>{switch(n.op){case"Conv1D":{const a=h("stride",n,t,e),s=h("pad",n,t,e),o=h("dataFormat",n,t,e).toUpperCase(),u=h("dilation",n,t,e);return[r.conv1d(h("x",n,t,e),h("filter",n,t,e),a,s,o,u)]}case"Conv2D":{const a=h("strides",n,t,e),s=ms(n,t,e),o=h("dataFormat",n,t,e).toUpperCase(),u=h("dilations",n,t,e);return[r.conv2d(h("x",n,t,e),h("filter",n,t,e),[a[1],a[2]],s,o,[u[1],u[2]])]}case"_FusedConv2D":{const{stride:a,pad:s,dataFormat:o,dilations:u,biasArg:c,preluArg:l,activationFunc:i,leakyreluAlpha:p}=vp(n,t,e);return[r.fused.conv2d({x:h("x",n,t,e),filter:h("filter",n,t,e),strides:[a[1],a[2]],pad:s,dataFormat:o,dilations:[u[1],u[2]],bias:c,activation:i,preluActivationWeights:l,leakyreluAlpha:p})]}case"FusedDepthwiseConv2dNative":{const{stride:a,pad:s,dataFormat:o,dilations:u,biasArg:c,preluArg:l,activationFunc:i,leakyreluAlpha:p}=vp(n,t,e);return[r.fused.depthwiseConv2d({x:h("x",n,t,e),filter:h("filter",n,t,e),strides:[a[1],a[2]],pad:s,dataFormat:o,dilations:[u[1],u[2]],bias:c,activation:i,preluActivationWeights:l,leakyreluAlpha:p})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{const a=h("outputShape",n,t,e),s=h("strides",n,t,e),o=ms(n,t,e);return[r.conv2dTranspose(h("x",n,t,e),h("filter",n,t,e),a,[s[1],s[2]],o)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{const a=h("strides",n,t,e),s=ms(n,t,e),o=h("dilations",n,t,e),u=h("dataFormat",n,t,e).toUpperCase();return[r.depthwiseConv2d(h("input",n,t,e),h("filter",n,t,e),[a[1],a[2]],s,u,[o[1],o[2]])]}case"Conv3D":{const a=h("strides",n,t,e),s=h("pad",n,t,e),o=h("dataFormat",n,t,e).toUpperCase(),u=h("dilations",n,t,e);return[r.conv3d(h("x",n,t,e),h("filter",n,t,e),[a[1],a[2],a[3]],s,o,[u[1],u[2],u[3]])]}case"AvgPool":{const a=h("strides",n,t,e),s=h("pad",n,t,e),o=h("kernelSize",n,t,e);return[r.avgPool(h("x",n,t,e),[o[1],o[2]],[a[1],a[2]],s)]}case"MaxPool":{const a=h("strides",n,t,e),s=h("pad",n,t,e),o=h("kernelSize",n,t,e);return[r.maxPool(h("x",n,t,e),[o[1],o[2]],[a[1],a[2]],s)]}case"MaxPoolWithArgmax":{const a=h("strides",n,t,e),s=h("pad",n,t,e),o=h("kernelSize",n,t,e),u=h("includeBatchInIndex",n,t,e),{result:c,indexes:l}=r.maxPoolWithArgmax(h("x",n,t,e),[o[1],o[2]],[a[1],a[2]],s,u);return[c,l]}case"AvgPool3D":{const a=h("strides",n,t,e),s=h("pad",n,t,e),o=h("kernelSize",n,t,e);return[r.avgPool3d(h("x",n,t,e),[o[1],o[2],o[3]],[a[1],a[2],a[3]],s)]}case"MaxPool3D":{const a=h("strides",n,t,e),s=h("pad",n,t,e),o=h("kernelSize",n,t,e);return[r.maxPool3d(h("x",n,t,e),[o[1],o[2],o[3]],[a[1],a[2],a[3]],s)]}case"Dilation2D":{const a=h("strides",n,t,e),s=h("pad",n,t,e),o=h("dilations",n,t,e),u=a[1],c=a[2],l=o[1],i=o[2];return[r.dilation2d(h("x",n,t,e),h("filter",n,t,e),[u,c],s,[l,i],"NHWC")]}default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const bS=(n,t,e,r=Dt)=>{switch(n.op){case"Fill":{const a=h("shape",n,t,e),s=h("dtype",n,t,e),o=h("value",n,t,e);return[r.fill(a,o,s)]}case"LinSpace":{const a=h("start",n,t,e),s=h("stop",n,t,e),o=h("num",n,t,e);return[r.linspace(a,s,o)]}case"Multinomial":{const a=h("logits",n,t,e),s=h("numSamples",n,t,e),o=h("seed",n,t,e);return[r.multinomial(a,s,o)]}case"OneHot":{const a=h("indices",n,t,e),s=h("depth",n,t,e),o=h("onValue",n,t,e),u=h("offValue",n,t,e),c=h("dtype",n,t,e);return[r.oneHot(a,s,o,u,c)]}case"Ones":return[r.ones(h("shape",n,t,e),h("dtype",n,t,e))];case"OnesLike":return[r.onesLike(h("x",n,t,e))];case"RandomStandardNormal":return[r.randomStandardNormal(h("shape",n,t,e),h("dtype",n,t,e),h("seed",n,t,e))];case"RandomUniform":return[r.randomUniform(h("shape",n,t,e),h("minval",n,t,e),h("maxval",n,t,e),h("dtype",n,t,e))];case"RandomUniformInt":return[r.randomUniformInt(h("shape",n,t,e),h("minval",n,t,e),h("maxval",n,t,e),h("seed",n,t,e))];case"Range":{const a=h("start",n,t,e),s=h("stop",n,t,e),o=h("step",n,t,e);return[r.range(a,s,o,h("dtype",n,t,e))]}case"TruncatedNormal":{const a=h("shape",n,t,e),s=h("mean",n,t,e),o=h("stdDev",n,t,e),u=h("seed",n,t,e);return[r.truncatedNormal(a,s,o,h("dtype",n,t,e),u)]}case"Zeros":return[r.zeros(h("shape",n,t,e),h("dtype",n,t,e))];case"ZerosLike":return[r.zerosLike(h("x",n,t,e))];default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function oi(n,t,e){const r=h("boxes",n,t,e),a=h("scores",n,t,e),s=h("maxOutputSize",n,t,e),o=h("iouThreshold",n,t,e),u=h("scoreThreshold",n,t,e),c=h("softNmsSigma",n,t,e);return{boxes:r,scores:a,maxOutputSize:s,iouThreshold:o,scoreThreshold:u,softNmsSigma:c}}const wS=async(n,t,e,r,a=Dt)=>{switch(n.op){case"NonMaxSuppressionV5":{const{boxes:s,scores:o,maxOutputSize:u,iouThreshold:c,scoreThreshold:l,softNmsSigma:i}=oi(n,t,e),p=await a.image.nonMaxSuppressionWithScoreAsync(s,o,u,c,l,i);return[p.selectedIndices,p.selectedScores]}case"NonMaxSuppressionV4":{const{boxes:s,scores:o,maxOutputSize:u,iouThreshold:c,scoreThreshold:l}=oi(n,t,e),i=h("padToMaxOutputSize",n,t,e),p=await a.image.nonMaxSuppressionPaddedAsync(s,o,u,c,l,i);return[p.selectedIndices,p.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{const{boxes:s,scores:o,maxOutputSize:u,iouThreshold:c,scoreThreshold:l}=oi(n,t,e);return[await a.image.nonMaxSuppressionAsync(s,o,u,c,l)]}case"Where":{const s=a.cast(h("condition",n,t,e),"bool"),o=[await a.whereAsync(s)];return s.dispose(),o}case"ListDiff":return a.setdiff1dAsync(h("x",n,t,e),h("y",n,t,e));default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const _S=(n,t,e,r=Dt)=>{switch(n.op){case"LowerBound":{const a=h("sortedSequence",n,t,e),s=h("values",n,t,e);return[r.lowerBound(a,s)]}case"TopKV2":{const a=h("x",n,t,e),s=h("k",n,t,e),o=h("sorted",n,t,e),u=r.topk(a,s,o);return[u.values,u.indices]}case"UpperBound":{const a=h("sortedSequence",n,t,e),s=h("values",n,t,e);return[r.upperBound(a,s)]}case"Unique":{const a=h("x",n,t,e),s=r.unique(a);return[s.values,s.indices]}case"UniqueV2":{const a=h("x",n,t,e),s=h("axis",n,t,e),o=r.unique(a,s);return[o.values,o.indices]}default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const IS=(n,t,e,r=Dt)=>{switch(n.op){case"Const":return t[n.name];case"PlaceholderWithDefault":const a=h("default",n,t,e);return[At(n.name,t,e)||a];case"Placeholder":return[At(n.name,t,e)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{const i=h("x",n,t,e);return[Re(i)]}case"IdentityN":return h("x",n,t,e).map(i=>Re(i));case"Snapshot":const s=h("x",n,t,e);return[Re(s)];case"Shape":return[r.tensor1d(h("x",n,t,e).shape,"int32")];case"ShapeN":return h("x",n,t,e).map(i=>r.tensor1d(i.shape));case"Size":return[r.scalar(h("x",n,t,e).size,"int32")];case"Rank":return[r.scalar(h("x",n,t,e).rank,"int32")];case"NoOp":return[r.scalar(1)];case"Print":const o=h("x",n,t,e),u=h("data",n,t,e),c=h("message",n,t,e),l=h("summarize",n,t,e);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(c);for(let i=0;i<u.length;i++)console.log(Array.prototype.slice.call(u[i].dataSync()).slice(0,l));return[o];default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class NS{get id(){return this.handle.id}constructor(t,e){this.keyDType=t,this.valueDType=e,this.handle=ot(0),this.tensorMap=new Map,Ie(this.handle)}clearAndClose(){this.tensorMap.forEach(t=>t.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return ot(this.size(),"int32")}async import(t,e){this.checkKeyAndValueTensor(t,e);const r=await t.data();return this.tensorMap.forEach(a=>a.dispose()),this.tensorMap.clear(),ct(()=>{const a=yn(e),s=r.length,o=a.length;w(s===o,()=>`The number of elements doesn't match, keys has ${s} elements, the values has ${o} elements.`);for(let u=0;u<s;u++){const c=r[u],l=a[u];Ie(l),this.tensorMap.set(c,l)}return this.handle})}async find(t,e){this.checkKeyAndValueTensor(t,e);const r=await t.data();return ct(()=>{const a=[];for(let s=0;s<r.length;s++){const o=r[s],u=this.findWithDefault(o,e);a.push(u)}return Fe(a)})}findWithDefault(t,e){const r=this.tensorMap.get(t);return r??e}checkKeyAndValueTensor(t,e){if(t.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${t.dtype}`);if(e.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${e.dtype}`)}}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const SS=async(n,t,e,r)=>{switch(n.op){case"HashTable":case"HashTableV2":{const a=r.getHashTableHandleByName(n.name);if(a!=null)return[a];{const s=h("keyDType",n,t,e),o=h("valueDType",n,t,e),u=new NS(s,o);return r.addHashTable(n.name,u),[u.handle]}}case"InitializeTable":case"InitializeTableV2":case"LookupTableImport":case"LookupTableImportV2":{const a=h("tableHandle",n,t,e,r),s=h("keys",n,t,e),o=h("values",n,t,e);return[await r.getHashTableById(a.id).import(s,o)]}case"LookupTableFind":case"LookupTableFindV2":{const a=h("tableHandle",n,t,e,r),s=h("keys",n,t,e),o=h("defaultValue",n,t,e);return[await r.getHashTableById(a.id).find(s,o)]}case"LookupTableSize":case"LookupTableSizeV2":{const a=h("tableHandle",n,t,e,r);return[r.getHashTableById(a.id).tensorSize()]}default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const kS=(n,t,e,r=Dt)=>{switch(n.op){case"ResizeBilinear":{const a=h("images",n,t,e),s=h("size",n,t,e),o=h("alignCorners",n,t,e),u=h("halfPixelCenters",n,t,e);return[r.image.resizeBilinear(a,[s[0],s[1]],o,u)]}case"ResizeNearestNeighbor":{const a=h("images",n,t,e),s=h("size",n,t,e),o=h("alignCorners",n,t,e),u=h("halfPixelCenters",n,t,e);return[r.image.resizeNearestNeighbor(a,[s[0],s[1]],o,u)]}case"CropAndResize":{const a=h("image",n,t,e),s=h("boxes",n,t,e),o=h("boxInd",n,t,e),u=h("cropSize",n,t,e),c=h("method",n,t,e),l=h("extrapolationValue",n,t,e);return[r.image.cropAndResize(a,s,o,u,c,l)]}case"ImageProjectiveTransformV3":{const a=h("images",n,t,e),s=h("transforms",n,t,e),o=h("outputShape",n,t,e),u=h("fillValue",n,t,e),c=h("interpolation",n,t,e),l=h("fillMode",n,t,e);return[r.image.transform(a,s,c.toLowerCase(),l.toLowerCase(),u,o)]}default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const vS=(n,t,e,r=Dt)=>{switch(n.op){case"Equal":return[r.equal(h("a",n,t,e),h("b",n,t,e))];case"NotEqual":return[r.notEqual(h("a",n,t,e),h("b",n,t,e))];case"Greater":return[r.greater(h("a",n,t,e),h("b",n,t,e))];case"GreaterEqual":return[r.greaterEqual(h("a",n,t,e),h("b",n,t,e))];case"Less":return[r.less(h("a",n,t,e),h("b",n,t,e))];case"LessEqual":return[r.lessEqual(h("a",n,t,e),h("b",n,t,e))];case"LogicalAnd":return[r.logicalAnd(h("a",n,t,e),h("b",n,t,e))];case"LogicalNot":return[r.logicalNot(h("a",n,t,e))];case"LogicalOr":return[r.logicalOr(h("a",n,t,e),h("b",n,t,e))];case"Select":case"SelectV2":return[r.where(h("condition",n,t,e),h("a",n,t,e),h("b",n,t,e))];case"BitwiseAnd":return[r.bitwiseAnd(h("a",n,t,e),h("b",n,t,e))];default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const TS=(n,t,e,r=Dt)=>{switch(n.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[r.matMul(h("a",n,t,e),h("b",n,t,e),h("transposeA",n,t,e),h("transposeB",n,t,e))];case"Einsum":return[r.einsum(h("equation",n,t,e),...h("tensors",n,t,e))];case"Transpose":return[r.transpose(h("x",n,t,e),h("perm",n,t,e))];case"_FusedMatMul":const[a,s]=h("fusedOps",n,t,e),o=a==="biasadd",u=s==="prelu",c=h("numArgs",n,t,e),l=h("leakyreluAlpha",n,t,e);if(o){if(u&&c!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!u&&c!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}const[i,p]=h("args",n,t,e);return[r.fused.matMul({a:h("a",n,t,e),b:h("b",n,t,e),transposeA:h("transposeA",n,t,e),transposeB:h("transposeB",n,t,e),bias:i,activation:s,preluActivationWeights:p,leakyreluAlpha:l})];case"MatrixBandPart":return[r.linalg.bandPart(h("a",n,t,e),h("numLower",n,t,e),h("numUpper",n,t,e))];default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ES=(n,t,e,r=Dt)=>{switch(n.op){case"EuclideanNorm":return[r.euclideanNorm(h("x",n,t,e),h("axis",n,t,e),h("keepDims",n,t,e))];case"FusedBatchNorm":case"FusedBatchNormV2":return[r.batchNorm(h("x",n,t,e),h("mean",n,t,e),h("variance",n,t,e),h("offset",n,t,e),h("scale",n,t,e),h("epsilon",n,t,e))];case"FusedBatchNormV3":return[r.batchNorm(h("x",n,t,e),h("mean",n,t,e),h("variance",n,t,e),h("offset",n,t,e),h("scale",n,t,e),h("epsilon",n,t,e))];case"LRN":return[r.localResponseNormalization(h("x",n,t,e),h("radius",n,t,e),h("bias",n,t,e),h("alpha",n,t,e),h("beta",n,t,e))];case"Softmax":return[r.softmax(h("x",n,t,e))];case"LogSoftmax":return[r.logSoftmax(h("x",n,t,e))];default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const xS=(n,t,e,r=Dt)=>{switch(n.op){case"RaggedGather":{const{outputNestedSplits:a,outputDenseValues:s}=r.raggedGather(h("paramsNestedSplits",n,t,e),h("paramsDenseValues",n,t,e),h("indices",n,t,e),h("outputRaggedRank",n,t,e));return a.concat(s)}case"RaggedRange":{const{rtNestedSplits:a,rtDenseValues:s}=r.raggedRange(h("starts",n,t,e),h("limits",n,t,e),h("splits",n,t,e));return[a,s]}case"RaggedTensorToTensor":return[r.raggedTensorToTensor(h("shape",n,t,e),h("values",n,t,e),h("defaultValue",n,t,e),h("rowPartitionTensors",n,t,e),h("rowPartitionTypes",n,t,e))];default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const $S=(n,t,e,r=Dt)=>{switch(n.op){case"Max":{const u=h("axis",n,t,e),c=h("keepDims",n,t,e);return[r.max(h("x",n,t,e),u,c)]}case"Mean":{const u=h("axis",n,t,e),c=h("keepDims",n,t,e);return[r.mean(h("x",n,t,e),u,c)]}case"Min":{const u=h("axis",n,t,e),c=h("keepDims",n,t,e);return[r.min(h("x",n,t,e),u,c)]}case"Sum":{const u=h("axis",n,t,e),c=h("keepDims",n,t,e);return[r.sum(h("x",n,t,e),u,c)]}case"All":{const u=h("axis",n,t,e),c=h("keepDims",n,t,e);return[r.all(h("x",n,t,e),u,c)]}case"Any":{const u=h("axis",n,t,e),c=h("keepDims",n,t,e);return[r.any(h("x",n,t,e),u,c)]}case"ArgMax":{const u=h("axis",n,t,e);return[r.argMax(h("x",n,t,e),u)]}case"ArgMin":{const u=h("axis",n,t,e);return[r.argMin(h("x",n,t,e),u)]}case"Prod":{const u=h("axis",n,t,e),c=h("keepDims",n,t,e);return[r.prod(h("x",n,t,e),u,c)]}case"Cumprod":{const u=h("axis",n,t,e),c=h("exclusive",n,t,e),l=h("reverse",n,t,e);return[r.cumprod(h("x",n,t,e),u,c,l)]}case"Cumsum":{const u=h("axis",n,t,e),c=h("exclusive",n,t,e),l=h("reverse",n,t,e);return[r.cumsum(h("x",n,t,e),u,c,l)]}case"Bincount":const a=h("x",n,t,e),s=h("weights",n,t,e),o=h("size",n,t,e);return[r.bincount(a,s,o)];case"DenseBincount":{const u=h("x",n,t,e),c=h("weights",n,t,e),l=h("size",n,t,e),i=h("binaryOutput",n,t,e);return[r.denseBincount(u,c,l,i)]}default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const AS=(n,t,e,r=Dt)=>{switch(n.op){case"ConcatV2":case"Concat":{const a=h("n",n,t,e),s=h("axis",n,t,e);let o=h("tensors",n,t,e);return o=o.slice(0,a),[r.concat(o,s)]}case"Gather":{const a=h("x",n,t,e),s=h("indices",n,t,e);return[r.gather(a,r.cast(s,"int32"),0)]}case"GatherV2":{const a=h("axis",n,t,e),s=h("batchDims",n,t,e),o=h("x",n,t,e),u=h("indices",n,t,e);return[r.gather(o,r.cast(u,"int32"),a,s)]}case"Reverse":{const a=h("dims",n,t,e),s=[];for(let u=0;u<a.length;u++)a[u]&&s.push(u);const o=h("x",n,t,e);return[r.reverse(o,s)]}case"ReverseV2":{const a=h("axis",n,t,e),s=h("x",n,t,e);return[r.reverse(s,a)]}case"Slice":{const a=h("begin",n,t,e),s=h("size",n,t,e);return[r.slice(h("x",n,t,e),a,s)]}case"StridedSlice":{const a=h("begin",n,t,e),s=h("end",n,t,e),o=h("strides",n,t,e),u=h("beginMask",n,t,e),c=h("endMask",n,t,e),l=h("ellipsisMask",n,t,e),i=h("newAxisMask",n,t,e),p=h("shrinkAxisMask",n,t,e),d=h("x",n,t,e);return[r.stridedSlice(d,a,s,o,u,c,l,i,p)]}case"Pack":return ct(()=>{const a=h("axis",n,t,e),s=h("tensors",n,t,e),o=s[0].shape,u=r.squeeze(s[0]).shape,c=s.map(l=>{const i=ke(l.shape,o);if(!i&&!ke(r.squeeze(l).shape,u))throw new Error("the input tensors shape does not match");return i?l:r.reshape(l,o)});return[r.stack(c,a)]});case"Unpack":{const a=h("axis",n,t,e),s=h("tensor",n,t,e);return r.unstack(s,a)}case"Tile":{const a=h("reps",n,t,e);return[r.tile(h("x",n,t,e),a)]}case"Split":case"SplitV":{const a=h("axis",n,t,e),s=h("numOrSizeSplits",n,t,e),o=h("x",n,t,e);return r.split(o,s,a)}case"ScatterNd":{const a=h("indices",n,t,e),s=h("values",n,t,e),o=h("shape",n,t,e);return[r.scatterND(a,s,o)]}case"GatherNd":{const a=h("x",n,t,e),s=h("indices",n,t,e);return[r.gatherND(a,s)]}case"SparseToDense":{const a=h("sparseIndices",n,t,e),s=h("outputShape",n,t,e),o=h("sparseValues",n,t,e),u=h("defaultValue",n,t,e);return[r.sparseToDense(a,o,s,o.dtype===u.dtype?u:r.cast(u,o.dtype))]}case"TensorScatterUpdate":{const a=h("indices",n,t,e),s=h("values",n,t,e),o=h("tensor",n,t,e);return[r.tensorScatterUpdate(o,a,s)]}default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const DS=(n,t,e,r=Dt)=>{switch(n.op){case"SparseFillEmptyRows":{const{outputIndices:a,outputValues:s,emptyRowIndicator:o,reverseIndexMap:u}=r.sparse.sparseFillEmptyRows(h("indices",n,t,e),h("values",n,t,e),h("denseShape",n,t,e),h("defaultValue",n,t,e));return[a,s,o,u]}case"SparseReshape":{const{outputIndices:a,outputShape:s}=r.sparse.sparseReshape(h("inputIndices",n,t,e),h("inputShape",n,t,e),h("newShape",n,t,e));return[a,s]}case"SparseSegmentMean":return[r.sparse.sparseSegmentMean(h("data",n,t,e),h("indices",n,t,e),h("segmentIds",n,t,e))];case"SparseSegmentSum":return[r.sparse.sparseSegmentSum(h("data",n,t,e),h("indices",n,t,e),h("segmentIds",n,t,e))];default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const FS=(n,t,e,r=Dt)=>{switch(n.op){case"FFT":return[r.fft(h("x",n,t,e))];case"IFFT":return[r.ifft(h("x",n,t,e))];case"RFFT":return[r.rfft(h("x",n,t,e))];case"IRFFT":return[r.irfft(h("x",n,t,e))];default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const OS=(n,t,e,r=Dt)=>{switch(n.op){case"StaticRegexReplace":return[r.string.staticRegexReplace(h("input",n,t,e),h("pattern",n,t,e),h("rewrite",n,t,e),h("replaceGlobal",n,t,e))];case"StringNGrams":{const{nGrams:a,nGramsSplits:s}=r.string.stringNGrams(h("data",n,t,e),h("dataSplits",n,t,e),h("separator",n,t,e),h("nGramWidths",n,t,e),h("leftPad",n,t,e),h("rightPad",n,t,e),h("padWidth",n,t,e),h("preserveShortSequences",n,t,e));return[a,s]}case"StringSplit":{const{indices:a,values:s,shape:o}=r.string.stringSplit(h("input",n,t,e),h("delimiter",n,t,e),h("skipEmpty",n,t,e));return[a,s,o]}case"StringToHashBucketFast":return[r.string.stringToHashBucketFast(h("input",n,t,e),h("numBuckets",n,t,e))];default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const CS=(n,t,e,r=Dt)=>{switch(n.op){case"Cast":return[r.cast(h("x",n,t,e),h("dtype",n,t,e))];case"ExpandDims":{const a=h("axis",n,t,e);return[r.expandDims(h("x",n,t,e),a)]}case"Squeeze":{const a=h("axis",n,t,e);return[r.squeeze(h("x",n,t,e),a)]}case"Reshape":return[r.reshape(h("x",n,t,e),h("shape",n,t,e))];case"EnsureShape":return[r.ensureShape(h("x",n,t,e),h("shape",n,t,e))];case"MirrorPad":return[r.mirrorPad(h("x",n,t,e),h("padding",n,t,e),h("mode",n,t,e))];case"PadV2":case"Pad":return[r.pad(h("x",n,t,e),h("padding",n,t,e),h("constantValue",n,t,e))];case"SpaceToBatchND":{const a=h("blockShape",n,t,e),s=h("paddings",n,t,e);return[r.spaceToBatchND(h("x",n,t,e),a,s)]}case"BatchToSpaceND":{const a=h("blockShape",n,t,e),s=h("crops",n,t,e);return[r.batchToSpaceND(h("x",n,t,e),a,s)]}case"DepthToSpace":{const a=h("blockSize",n,t,e),s=h("dataFormat",n,t,e).toUpperCase();return[r.depthToSpace(h("x",n,t,e),a,s)]}case"BroadcastTo":return[r.broadcastTo(h("x",n,t,e),h("shape",n,t,e))];case"BroadcastArgs":return[r.broadcastArgs(h("s0",n,t,e),h("s1",n,t,e))];default:throw TypeError(`Node type ${n.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Tp(n,t,e,r,a=ct){const s=((o,u,c)=>{switch(o.category){case"arithmetic":return a(()=>cS(o,u,c));case"basic_math":return a(()=>lS(o,u,c));case"control":return gS(o,u,c);case"convolution":return a(()=>yS(o,u,c));case"creation":return a(()=>bS(o,u,c));case"dynamic":return wS(o,u,c);case"evaluation":return a(()=>_S(o,u,c));case"image":return a(()=>kS(o,u,c));case"graph":return a(()=>IS(o,u,c));case"logical":return a(()=>vS(o,u,c));case"matrices":return a(()=>TS(o,u,c));case"normalization":return a(()=>ES(o,u,c));case"ragged":return a(()=>xS(o,u,c));case"reduction":return a(()=>$S(o,u,c));case"slice_join":return a(()=>AS(o,u,c));case"sparse":return a(()=>DS(o,u,c));case"spectral":return a(()=>FS(o,u,c));case"string":return a(()=>OS(o,u,c));case"transformation":return a(()=>CS(o,u,c));case"hash_table":return SS(o,u,c,r);case"custom":const l=bp(o.op);if(l&&l.customExecutor)return l.customExecutor(new uS(o,u,c));throw TypeError(`Custom op ${o.op} is not registered.`);default:throw TypeError(`Unknown op '${o.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(n,t,e);return nn(s)?s.then(o=>[].concat(o)):[].concat(s)}class Ep{constructor(t={},e={},r={},a={},s){this.weightMap=t,this.tensorArrayMap=e,this.tensorListMap=r,this.functionMap=a,this.parseNodeNameCache=s,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(t,e){return{id:t,frameName:e,iterationId:0}}set currentContext(t){this.contexts!==t&&(this.contexts=t,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){const t=[];for(let e=0;e<this.contexts.length-1;e++){const r=this.contexts.slice(0,this.contexts.length-e);t.push(this.contextIdforContexts(r))}t.push(""),this._currentContextIds=t}contextIdforContexts(t){return t?t.map(e=>e.id===0&&e.iterationId===0?"":`${e.frameName}-${e.iterationId}`).join("/"):""}enterFrame(t){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,t)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;const t=Object.assign({},this.contexts[this.contexts.length-1]);t.iterationId+=1,t.id=this.lastId,this.contexts.splice(-1,1,t),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(t){return this.weightMap[t]}addTensorArray(t){this.tensorArrayMap[t.id]=t}getTensorArray(t){return this.tensorArrayMap[t]}addTensorList(t){this.tensorListMap[t.id]=t}getTensorList(t){return this.tensorListMap[t]}dispose(t){for(const e in this.tensorArrayMap)this.tensorArrayMap[e].clearAndClose(t);for(const e in this.tensorListMap)this.tensorListMap[e].clearAndClose(t)}}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function xp(n,t,e,r){const a=new Set,s=[];let o=null,u=null;const c=new Set,l=new Set(Object.keys(n).map(d=>Yt(d)[0]));r=r||[];const i=new Set(r.map(d=>Yt(d.name)[0])),p=[...t];for(;p.length>0;){const d=p.pop();if((Nn(d)||VS(d)||HS(d))&&o==null&&(o=d,u=o.children.map(m=>m.name).filter(m=>a.has(m))),a.add(d.name),e[d.name]==null&&!l.has(d.name)&&!i.has(d.name)){if(d.inputs.length===0){s.push(d.name);continue}d.inputs.forEach(m=>{c.has(m.name)||(c.add(m.name),p.push(m))})}}return{inputs:n,outputs:t,usedNodes:a,missingInputs:s,dynamicNode:o,syncInputs:u}}function RS(n,t){const{usedNodes:e,inputs:r}=t,a=Object.keys(r).map(y=>Yt(y)[0]).map(y=>n.nodes[y]),s=n.initNodes||[],o=y=>e.has(typeof y=="string"?y:y.name);function u(y){return[...new Map(y.map(_=>[_.name,_])).values()]}const c=u([...a,...n.weights,...s]).filter(o),l=u([...c,...Object.values(n.nodes)]).filter(o),i=new Map(l.map(y=>[y.name,y])),p={};for(const y of l){p[y.name]=p[y.name]||0;for(const _ of y.children)o(_)||(p[_.name]=Number.POSITIVE_INFINITY),p[_.name]=(p[_.name]||0)+1}const d=Object.entries(p).filter(([,y])=>y===0).map(([y])=>y),m=[...d];for(;d.length>0;){const y=d.pop(),_=i.get(y);for(const S of _.children.filter(o))--p[S.name]===0&&(m.push(S.name),d.push(S.name))}const f=m.map(y=>i.get(y)),g=MS(f,c);return BS(g,c),g}function MS(n,t){const e=new Map(n.map(o=>[o.name,o])),r=t.map(o=>o.name),a=new Set(r);for(;r.length>0;){const o=r.pop(),u=e.get(o);for(const c of u.children)!e.has(c.name)||a.has(c.name)||(a.add(c.name),r.push(c.name))}return n.filter(o=>a.has(o.name))}class hs extends Error{constructor(t){super(`NodesExecutionOrderError: ${t}`)}}function BS(n,t){const e=new Map(n.map((u,c)=>[u.name,c])),r=new Set(t.map(u=>u.name)),a=u=>r.has(typeof u=="string"?u:u.name),s=new Set(n.map(u=>u.name)),o=u=>s.has(typeof u=="string"?u:u.name);for(const u of n){for(const c of u.children.filter(o)){if(!e.has(c.name))throw new hs(`Child ${c.name} of node ${u.name} is unreachable.`);if(e.get(u.name)>e.get(c.name))throw new hs(`Node ${u.name} is scheduled to run after its child ${c.name}.`)}if(!a(u))for(const c of u.inputs){if(!e.has(c.name))throw new hs(`Input ${c.name} of node ${u.name} is unreachable.`);if(e.get(c.name)>e.get(u.name))throw new hs(`Node ${u.name} is scheduled to run before its input ${c.name}.`)}}}function PS(n){const t=new Map(n.map((u,c)=>[u.name,c])),e=Number.MAX_SAFE_INTEGER,r=n.map((u,c)=>Nn(u)?e:c),a=u=>{const c=r[t.get(u.name)];return c??-1},s=n.map((u,c)=>u.children.map(a).reduce((l,i)=>Math.max(l,i),r[c])),o=new Map;for(let u=0;u<n.length;++u){const c=s[u];if(c===e)continue;const l=n[u],i=n[c];o.has(i.name)||o.set(i.name,[]),o.get(i.name).push(l)}return o}const LS=new Set(["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"]),WS=new Set(["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"]),zS=new Set(["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"]);function Nn(n){return LS.has(n.op)}function VS(n){return WS.has(n.op)}function HS(n){return zS.has(n.op)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class fs{get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(t){const e=Object.keys(t).map(r=>t[r].map(a=>a.id));this._weightIds=[].concat(...e),this._weightMap=t}set resourceManager(t){this._resourceManager=t}get inputs(){return this._inputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(t=>t.signatureKey||t.name)}get outputNodes(){return this._outputs.map(t=>{const e=t.signatureKey||t.name;return t.defaultOutput?`${e}:${t.defaultOutput}`:e})}get functions(){return Object.keys(this._functions).reduce((t,e)=>(t[e]=this._functions[e].signature,t),{})}constructor(t,e){this.graph=t,this.parent=e,this.compiledMap=new Map,this.parseNodeNameCache=new Map,this._weightMap={},this.SEPARATOR=",",this._functions={},this._functionExecutorMap={},this.keepIntermediateTensors=!1,this._outputs=t.outputs,this._inputs=t.inputs,this._initNodes=t.initNodes,this._signature=t.signature,this._functions=t.functions,t.functions!=null&&Object.keys(t.functions).forEach(r=>{this._functionExecutorMap[r]=new fs(t.functions[r],this)})}getCompilationKey(t,e){const r=t.map(s=>s.name).sort(),a=e.map(s=>s.name).sort();return r.join(this.SEPARATOR)+"--"+a.join(this.SEPARATOR)}compile(t,e){const r=xp(t,e,this.weightMap,this._initNodes),{missingInputs:a,dynamicNode:s,syncInputs:o}=r;if(s!=null)throw new Error(`This execution contains the node '${s.name}', which has the dynamic op '${s.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${o}]`);if(a.length>0){const l=e.map(p=>p.name),i=Object.keys(t);throw new Error(`Cannot compute the outputs [${l}] from the provided inputs [${i}]. Missing the following inputs: [${a}]`)}const u=RS(this.graph,r),c=PS(u);return{orderedNodes:u,nodeLiveUntilMap:c}}cloneAndKeepTensor(t){if(t==null)return null;const e=t.clone();return Ie(e),e}cloneTensorList(t){return t?t.map(r=>this.cloneAndKeepTensor(r)):null}cloneTensorMap(t){return Object.fromEntries(Object.entries(t).map(([e,r])=>[e,this.cloneTensorList(r)]))}execute(t,e){this.disposeIntermediateTensors(),t=this.mapInputs(t);const r=Object.keys(t).sort();this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e);const a=r.map(d=>this.graph.nodes[Yt(d)[0]]),s=e.map(d=>Yt(d)[0]),o=new Set(s);let u=s.map(d=>this.graph.nodes[d]);u.length===0&&(u=this._outputs);const c=this.getCompilationKey(a,u);let l=this.compiledMap.get(c);l==null&&(l=this.compile(t,u),this.compiledMap.set(c,l));try{this.keepIntermediateTensors=Z().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(d){this.keepIntermediateTensors=!1,console.warn(d.message)}const i={},p={};return ct(()=>{const d=new Ep(this.weightMap,i,p,this.functionExecutorMap,this.parseNodeNameCache),m=Object.assign({},this.weightMap);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap)),Object.keys(t).forEach(_=>{const[S,I]=Yt(_,d),T=[];T[I]=t[_],m[S]=T,this.keepIntermediateTensors&&(this.clonedTensorsMap[S]=this.cloneTensorList(T))});const f=this.getFrozenTensorIds(m),{orderedNodes:g,nodeLiveUntilMap:y}=l;for(const _ of g){if(m[_.name])continue;const S=Tp(_,m,d,this._resourceManager);if(nn(S))throw new Error(`The execution of the op '${_.op}' returned a promise. Please use model.executeAsync() instead.`);m[_.name]=S,this.keepIntermediateTensors&&(this.clonedTensorsMap[_.name]=this.cloneTensorList(S)),this.checkTensorForDisposalWithNodeLiveUntilInfo(_,m,d,f,o,y.get(_.name))}return this.parent==null&&d.dispose(f),e.map(_=>At(_,m,d))})}getFrozenTensorIds(t){const e=[].concat.apply([],Object.keys(t).map(r=>t[r]).map(r=>r.map(a=>a.id)));return new Set(e)}checkTensorForDisposal(t,e,r,a,s,o,u){if(!(Nn(e)||o.has(t))){for(const c of r[t])c!=null&&(u[c.id]=(u[c.id]||0)+e.children.length);for(const c of e.inputs){if(Nn(c))continue;const l=wp(c.name,r,a);if(l!=null)for(const i of l){if(!i||i.kept||s.has(i.id))continue;const p=u[i.id];p===1?(i.dispose(),delete u[i.id]):p!=null&&u[i.id]--}}}}checkTensorForDisposalWithNodeLiveUntilInfo(t,e,r,a,s,o){function u(c){return Nn(c)||s.has(c.name)}if(!(Nn(t)||o==null))for(const c of o){if(u(c))continue;const l=wp(c.name,e,r);for(const i of l)!i||i.kept||a.has(i.id)||i.dispose()}}async executeAsync(t,e){return this._executeAsync(t,e)}disposeIntermediateTensors(){this.clonedTensorsMap&&(Object.values(this.clonedTensorsMap).forEach(t=>{for(const e of t)e&&!e.isDisposed&&e.dispose()}),this.clonedTensorsMap=null)}getIntermediateTensors(){return this.clonedTensorsMap}async _executeAsync(t,e,r=!1,a={},s={}){this.disposeIntermediateTensors(),r||(t=this.mapInputs(t),this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e));try{this.keepIntermediateTensors=Z().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(d){this.keepIntermediateTensors=!1,console.warn(d.message)}const o=new Ep(this.weightMap,a,s,this.functionExecutorMap,this.parseNodeNameCache);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap));const u=await this.executeWithControlFlow(t,o,e,r),c=e.map(d=>At(d,u,o)),l=c.map(d=>d.id),i=Object.keys(t).map(d=>t[d].id),p=new Set([...l,...i,...this.weightIds]);return Object.values(u).forEach(d=>{d.forEach(m=>{m&&!m.isDisposed&&!p.has(m.id)&&m.dispose()})}),this.parent==null&&o.dispose(p),c}async executeFunctionAsync(t,e,r){const a=t.reduce((s,o,u)=>(s[this.inputs[u].name]=o,s),{});return this._executeAsync(a,this.outputNodes,!0,e,r)}async executeWithControlFlow(t,e,r,a){const s=Object.keys(t),o=s.map(T=>this.graph.nodes[Yt(T)[0]]),u=r.map(T=>Yt(T)[0]),c=new Set(u);let l=u.map(T=>this.graph.nodes[T]);l.length===0&&(l=this._outputs);const{usedNodes:i,missingInputs:p,dynamicNode:d,syncInputs:m}=xp(t,l,this.weightMap,this._initNodes),f=[...o,...this.graph.weights,...this._initNodes||[]].map(T=>({node:T,contexts:e.currentContext})),g=Object.assign({},this.weightMap);Object.keys(t).forEach(T=>{const[x,A]=Yt(T),F=[];F[A]=t[T],g[x]=F});const y={},_=this.getFrozenTensorIds(g),S={};for(;f.length>0;){const T=this.processStack(o,f,e,g,S,_,c,y,i);await Promise.all(T)}d==null&&!a&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");const I=l.filter(T=>!Nn(T)&&!At(T.name,g,e)).map(T=>T.name);if(I.length>0){let T="";throw d!=null&&(T=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${m}]`),new Error(`Cannot compute the outputs [${I}] from the provided inputs [${s}]. Consider providing the following inputs: [${p}]. ${T}`)}return g}processStack(t,e,r,a,s,o,u,c,l){const i=[];for(;e.length>0;){const p=e.pop();r.currentContext=p.contexts;let d="";if(p.node.op==="Enter"&&h("isConstant",p.node,a,r)&&([d]=Ce(p.node.name,r)),a[p.node.name]==null){const m=Tp(p.node,a,r,this._resourceManager);d||([d]=Ce(p.node.name,r));const f=r.currentContext;nn(m)?i.push(m.then(g=>(a[d]=g,this.keepIntermediateTensors&&(this.clonedTensorsMap[d]=this.cloneTensorList(g)),r.currentContext=f,this.checkTensorForDisposal(d,p.node,a,r,o,u,c),this.processChildNodes(p.node,e,r,a,s,l),g))):(a[d]=m,this.keepIntermediateTensors&&(this.clonedTensorsMap[d]=this.cloneTensorList(m)),this.checkTensorForDisposal(d,p.node,a,r,o,u,c),this.processChildNodes(p.node,e,r,a,s,l))}else this.processChildNodes(p.node,e,r,a,s,l)}return i}processChildNodes(t,e,r,a,s,o){t.children.forEach(u=>{const[c]=Ce(u.name,r);s[c]||!o.has(u.name)||(u.op==="Merge"?u.inputNames.some(l=>!!At(l,a,r))&&(s[c]=!0,e.push({contexts:r.currentContext,node:u})):u.inputNames.every(l=>!!At(l,a,r))&&(s[c]=!0,e.push({contexts:r.currentContext,node:u})))})}dispose(){Object.keys(this.weightMap).forEach(t=>this.weightMap[t].forEach(e=>e.dispose()))}checkInputShapeAndType(t){Object.keys(t).forEach(e=>{const r=t[e],[a]=Yt(e),s=this.graph.nodes[a];if(s.attrParams.shape&&s.attrParams.shape.value){const o=s.attrParams.shape.value,u=o.length===r.shape.length&&r.shape.every((c,l)=>o[l]===-1||o[l]===c);w(u,()=>`The shape of dict['${s.name}'] provided in model.execute(dict) must be [${o}], but was [${r.shape}]`)}s.attrParams.dtype&&s.attrParams.dtype.value&&w(r.dtype===s.attrParams.dtype.value,()=>`The dtype of dict['${s.name}'] provided in model.execute(dict) must be ${s.attrParams.dtype.value}, but was ${r.dtype}`)})}mapInputs(t){var e,r;const a={};for(const s in t){const o=(r=(e=this._signature)===null||e===void 0?void 0:e.inputs)===null||r===void 0?void 0:r[s];o!=null?a[o.name]=t[s]:a[s]=t[s]}return a}checkInputs(t){const e=Object.keys(t).filter(r=>{const[a]=Yt(r);return this.graph.nodes[a]==null});if(e.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${e}] that are not part of graph`)}mapOutputs(t){return t.map(e=>{var r,a;const s=(a=(r=this._signature)===null||r===void 0?void 0:r.outputs)===null||a===void 0?void 0:a[e];return s!=null?s.name:e},{})}checkOutputs(t){t.forEach(e=>{const[r]=Yt(e);if(!this.graph.nodes[r])throw new Error(`The output '${e}' is not found in the graph`)})}}class US{constructor(t={},e={}){this.hashTableNameToHandle=t,this.hashTableMap=e}addHashTable(t,e){this.hashTableNameToHandle[t]=e.handle,this.hashTableMap[e.id]=e}getHashTableHandleByName(t){return this.hashTableNameToHandle[t]}getHashTableById(t){return this.hashTableMap[t]}dispose(){for(const t in this.hashTableMap)this.hashTableMap[t].clearAndClose(),delete this.hashTableMap[t];for(const t in this.hashTableNameToHandle)this.hashTableNameToHandle[t].dispose(),delete this.hashTableNameToHandle[t]}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const jS="?tfjs-format=file",GS="model.json";class qS{get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}constructor(t,e={},r=ip){this.modelUrl=t,this.loadOptions=e,this.version="n/a",this.io=r,e==null&&(this.loadOptions={}),this.resourceManager=new US}findIOHandler(){const t=this.modelUrl;if(t.load!=null)this.handler=t;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(t,this.loadOptions);else{const e=this.io.getLoadHandlers(t,this.loadOptions);if(e.length===0)e.push(this.io.browserHTTPRequest(t,this.loadOptions));else if(e.length>1)throw new Error(`Found more than one (${e.length}) load handlers for URL '${[t]}'`);this.handler=e[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");const t=this.handler.load();return nn(t)?t.then(e=>e.getWeightStream==null?this.loadSync(e):this.loadStreaming(e)):this.loadSync(t)}loadSync(t){const e=this.io.decodeWeights(t.weightData,t.weightSpecs);return this.loadWithWeightMap(t,e)}async loadStreaming(t){if(t.getWeightStream==null)throw new Error("Model artifacts missing streamWeights function");const e=await Qc(t.getWeightStream(),t.weightSpecs);return this.loadWithWeightMap(t,e)}loadWithWeightMap(t,e){this.artifacts=t;const r=this.artifacts.modelTopology;let a=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){const s=this.artifacts.userDefinedMetadata;s.signature!=null&&(a=s.signature),s.structuredOutputKeys!=null&&(this.structuredOutputKeys=s.structuredOutputKeys)}if(this.signature=a,this.version=`${r.versions.producer}.${r.versions.minConsumer}`,this.executor=new fs(_p.Instance.transformGraph(r,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(e),this.executor.resourceManager=this.resourceManager,t.modelInitializer!=null&&t.modelInitializer.node!=null){const s=_p.Instance.transformGraph(t.modelInitializer);this.initializer=new fs(s),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializerSignature=t.initializerSignature}return!0}async save(t,e){if(typeof t=="string"){const r=this.io.getSaveHandlers(t);if(r.length===0)throw new Error(`Cannot find any save handlers for URL '${t}'`);if(r.length>1)throw new Error(`Found more than one (${r.length}) save handlers for URL '${t}'`);t=r[0]}if(t.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return t.save(this.artifacts)}addStructuredOutputNames(t){if(this.structuredOutputKeys){const e=t instanceof Pt?[t]:t,r={};return e.forEach((a,s)=>r[this.structuredOutputKeys[s]]=a),r}return t}predict(t,e){const r=this.execute(t,this.outputNodes);return this.addStructuredOutputNames(r)}async predictAsync(t,e){const r=await this.executeAsync(t,this.outputNodes);return this.addStructuredOutputNames(r)}normalizeInputs(t){var e;if(!(t instanceof Pt)&&!Array.isArray(t)){const s=(e=this.signature)===null||e===void 0?void 0:e.inputs;if(s!=null)for(const o in s){const u=s[o];u.resourceId!=null&&(t[o]=this.resourceIdToCapturedInput[u.resourceId])}return t}t=Array.isArray(t)?t:[t];const r=Object.keys(this.resourceIdToCapturedInput).length;if(t.length+r!==this.inputNodes.length)throw new Error(`Input tensor count mismatch, the graph model has ${this.inputNodes.length-r} non-resource placeholders, while there are ${t.length} input tensors provided.`);let a=0;return this.inputNodes.reduce((s,o)=>{var u,c,l;const i=(l=(c=(u=this.signature)===null||u===void 0?void 0:u.inputs)===null||c===void 0?void 0:c[o])===null||l===void 0?void 0:l.resourceId;return i!=null?s[o]=this.resourceIdToCapturedInput[i]:s[o]=t[a++],s},{})}normalizeOutputs(t){return t=t||this.outputNodes,Array.isArray(t)?t:[t]}executeInitializerGraph(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.execute({},[]):this.initializer.execute({},Object.keys(this.initializerSignature.outputs))}async executeInitializerGraphAsync(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.executeAsync({},[]):this.initializer.executeAsync({},Object.keys(this.initializerSignature.outputs))}setResourceIdToCapturedInput(t){if(this.resourceIdToCapturedInput={},this.initializerSignature){const e=this.initializerSignature.outputs,r=Object.keys(e);for(let a=0;a<r.length;a++){const s=r[a],o=e[s];this.resourceIdToCapturedInput[o.resourceId]=t[a]}}}execute(t,e){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(this.executeInitializerGraph()),t=this.normalizeInputs(t),e=this.normalizeOutputs(e);const r=this.executor.execute(t,e);return r.length>1?r:r[0]}async executeAsync(t,e){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(await this.executeInitializerGraphAsync()),t=this.normalizeInputs(t),e=this.normalizeOutputs(e);const r=await this.executor.executeAsync(t,e);return r.length>1?r:r[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(t){return Object.keys(t).reduce((e,r)=>(e[r]=[t[r]],e),{})}dispose(){this.executor.dispose(),this.initializer&&(this.initializer.dispose(),this.resourceIdToCapturedInput&&Ut(this.resourceIdToCapturedInput)),this.resourceManager.dispose()}}async function KS(n,t={},e=ip){if(n==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");t==null&&(t={}),t.fromTFHub&&typeof n=="string"&&(n=XS(n));const r=new qS(n,t,e);return await r.load(),r}function XS(n){return n.endsWith("/")||(n=n+"/"),`${n}${GS}${jS}`}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var it;(function(n){n[n.float32=0]="float32",n[n.int32=1]="int32",n[n.bool=2]="bool",n[n.string=3]="string",n[n.complex64=4]="complex64"})(it||(it={}));var Er;(function(n){n[n.linear=0]="linear",n[n.relu=1]="relu",n[n.relu6=2]="relu6",n[n.prelu=3]="prelu",n[n.leakyrelu=4]="leakyrelu",n[n.sigmoid=5]="sigmoid",n[n.elu=6]="elu"})(Er||(Er={}));/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let $p;function JS(n){$p=n.wasm.cwrap(Wr,null,["number","array","number","number","array","number","number","number","number","number","number","number","number"])}function YS(n){const{inputs:t,backend:e,attrs:r}=n,{a,b:s,bias:o,preluActivationWeights:u}=t;if(a.dtype!=="float32"||s.dtype!=="float32")throw new Error("_FusedMatMul for non non-float32 tensors not yet supported.");const{transposeA:c,transposeB:l,activation:i,leakyreluAlpha:p}=r,d=e.dataIdMap.get(a.dataId).id,m=e.dataIdMap.get(s.dataId).id;let f=0;if(o!=null){const C=e.dataIdMap.get(o.dataId);if(C.shape.length!==1)throw new Error(`_FusedMatMul only supports rank-1 bias but got rank ${C.shape.length}.`);f=C.id}const g=u==null?0:e.dataIdMap.get(u.dataId).id,y=Er[i];if(y==null)throw new Error(`${i} activation not yet supported for FusedConv2D in the wasm backend.`);const _=c?a.shape[2]:a.shape[1],S=l?s.shape[1]:s.shape[2],I=Nt(a.shape.slice(0,-2),s.shape.slice(0,-2)),T=e.makeOutput([...I,_,S],a.dtype),x=e.dataIdMap.get(T.dataId).id,A=new Uint8Array(new Int32Array(a.shape).buffer),F=new Uint8Array(new Int32Array(s.shape).buffer);return $p(d,A,a.shape.length,m,F,s.shape.length,c,l,y,f,g,p||0,x),T}const ZS={kernelName:Wr,backendName:"wasm",setupFunc:JS,kernelFunc:YS};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function at(n,t){let e;function r(s){e=s.wasm.cwrap(n,null,["number","number","number"])}function a(s){const{backend:o,inputs:{x:u}}=s,c=o.dataIdMap.get(u.dataId).id,l=o.makeOutput(u.shape,t||u.dtype),i=o.dataIdMap.get(l.dataId).id;return P(l.shape)===0||e(c,it[u.dtype],i),l}return{kernelName:n,backendName:"wasm",setupFunc:r,kernelFunc:a}}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const QS=at(Oi);/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const tk=at(Ci);/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ek=at(Ri);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Tt(n,t,e){let r;function a(o){r=o.wasm.cwrap(n,null,["number","array","number","number","array","number","number","number"])}function s(o){const{backend:u,inputs:c}=o,{a:l,b:i}=c,p=u.dataIdMap.get(l.dataId).id,d=u.dataIdMap.get(i.dataId).id,m=e??l.dtype,f=Nt(l.shape,i.shape),g=u.makeOutput(f,m);if(P(f)===0)return g;const y=new Uint8Array(new Int32Array(l.shape).buffer),_=new Uint8Array(new Int32Array(i.shape).buffer),S=u.dataIdMap.get(g.dataId).id;return r(p,y,l.shape.length,d,_,i.shape.length,it[l.dtype],S),g}return{kernelName:n,backendName:"wasm",setupFunc:a,kernelFunc:s}}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const nk=Tt(qs);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Ap;function rk(n){Ap=n.wasm.cwrap(Ks,null,["array","number","number","number"])}function sk(n){const{inputs:t,backend:e}=n,r=e.makeOutput(t[0].shape,t[0].dtype);if(P(r.shape)===0)return r;const a=t.map(u=>e.dataIdMap.get(u.dataId).id),s=new Uint8Array(new Int32Array(a).buffer),o=e.dataIdMap.get(r.dataId).id;return Ap(s,a.length,it[r.dtype],o),r}const ak={kernelName:Ks,backendName:"wasm",setupFunc:rk,kernelFunc:sk};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function gs(n){const{inputs:{x:t},backend:e}=n;if(t.dtype==="string")return he(e.readSync(t.dataId),t.shape,t.dtype);const r=e.makeOutput(t.shape,t.dtype),a=e.typedArrayFromHeap(t);return e.typedArrayFromHeap(r).set(a),r}const ok={kernelName:fa,backendName:"wasm",kernelFunc:gs};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Dp;function ik(n){Dp=n.wasm.cwrap(ir,null,["number","array","number","number","number","array","number"])}function Ye(n){const{inputs:t,backend:e,attrs:r}=n,[a,s]=ck(t.x.shape,r.perm);let o=!0;for(let f=0;f<s.length;f++)s[f]!==f&&(o=!1);const u=uk(t.x.shape,r.perm),c={dataId:t.x.dataId,shape:a,dtype:t.x.dtype};if(o){const f=gs({inputs:t,backend:e});return f.shape=u,f}const l=e.makeOutput(u,c.dtype),i=e.dataIdMap.get(c.dataId).id,p=e.dataIdMap.get(l.dataId).id,d=new Uint8Array(new Int32Array(s).buffer),m=new Uint8Array(new Int32Array(c.shape).buffer);return Dp(i,m,c.shape.length,it[c.dtype],p,d,s.length),l}function uk(n,t){const e=new Array(n.length);for(let r=0;r<e.length;r++)e[r]=n[t[r]];return e}function ck(n,t){const e=[],r=[];for(let a=0;a<n.length;++a)n[a]!==1&&e.push(n[a]),n[t[a]]!==1&&r.push(t[a]);for(let a=0;a<r.length;++a){let s=-1;for(let o=0;o<r.length;++o)r[o]>=a&&(s===-1||r[s]>r[o])&&(s=o);r[s]=a}return[e,r]}const lk={kernelName:ir,backendName:"wasm",kernelFunc:Ye,setupFunc:ik};/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ze(n,t,e){const r=n.shape,a=n.shape.length,s=_e(t,r);let o=s;const u=yo(o,a);let c=null,l=!1;if(u!=null){const i=new Array(a);for(let m=0;m<i.length;m++)i[m]=r[u[m]];o=jn(o.length,a),c=Ye({inputs:{x:n},attrs:{perm:u},backend:e});const p=e.dataIdMap.get(n.dataId).id;e.dataIdMap.get(c.dataId).id!==p&&(l=!0)}return{transposed:c,originalAxes:s,axes:o,inputWasTransposed:l}}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Fp;function pk(n){Fp=n.wasm.cwrap(Xs,null,["number, number, number"])}function dk(n){const{backend:t,inputs:e,attrs:r}=n,{axis:a,keepDims:s}=r,{x:o}=e;let c=t.dataIdMap.get(o.dataId).id,l=o;const{transposed:i,axes:p,originalAxes:d,inputWasTransposed:m}=Ze(o,a,t);if(m){const I=t.dataIdMap.get(i.dataId).id;l=i,c=I}const f=l.shape.length;$e("all",p,f);const[g,y]=dn(l.shape,p),_=P(y),S=t.makeOutput(g,o.dtype);if(P(l.shape)!==0){const I=t.dataIdMap.get(S.dataId).id;Fp(c,_,I)}if(m&&t.disposeData(i.dataId),s){const I=be(S.shape,d);S.shape=I}return S}const mk={kernelName:Xs,backendName:"wasm",setupFunc:pk,kernelFunc:dk};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Op;function hk(n){Op=n.wasm.cwrap(Js,null,["number, number, number"])}function fk(n){const{backend:t,inputs:e,attrs:r}=n,{axis:a,keepDims:s}=r,{x:o}=e;let c=t.dataIdMap.get(o.dataId).id,l=o;const{transposed:i,axes:p,originalAxes:d,inputWasTransposed:m}=Ze(o,a,t);if(m){const I=t.dataIdMap.get(i.dataId).id;l=i,c=I}const f=l.shape.length;$e("any",p,f);const[g,y]=dn(l.shape,p),_=P(y),S=t.makeOutput(g,o.dtype);if(P(l.shape)!==0){const I=t.dataIdMap.get(S.dataId).id;Op(c,_,I)}if(m&&t.disposeData(i.dataId),s){const I=be(S.shape,d);S.shape=I}return S}const gk={kernelName:Js,backendName:"wasm",setupFunc:hk,kernelFunc:fk};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Cp(n){let t;function e(a){t=a.wasm.cwrap(n,null,["number","number","number","number","number"])}function r(a){const{backend:s,inputs:o,attrs:u}=a,{axis:c}=u,{x:l}=o,i=s.dataIdMap.get(l.dataId).id;let p=i,d=l;const{transposed:m,axes:f,inputWasTransposed:g}=Ze(l,c,s);if(g){const x=s.dataIdMap.get(m.dataId).id;x!==i&&(d=m,p=x)}const y=d.shape.slice(0,-1),_=s.makeOutput(y,"int32"),S=s.dataIdMap.get(_.dataId).id,I=P(_.shape),T=d.shape[f[0]];return t(p,it[d.dtype],I,T,S),g&&s.disposeData(m.dataId),_}return{kernelName:n,backendName:"wasm",setupFunc:e,kernelFunc:r}}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const yk=Cp(Mi);/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const bk=Cp(Bi);/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const wk=at(Pi);/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const _k=at(Li);/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ik=at(Wi);/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Nk=Tt(Vi);/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Sk=at(zi);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Rp;function kk(n){Rp=n.wasm.cwrap(Ys,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function vk(n){const{inputs:t,attrs:e,backend:r}=n,a=t.x,s=r.dataIdMap.get(a.dataId).id,{filterSize:o,strides:u,pad:c,dimRoundingMode:l}=e,i=Wn(a.shape,o,u,1,c,l),p=i.filterHeight,d=i.filterWidth,m=i.padInfo.top,f=i.padInfo.right,g=i.padInfo.bottom,y=i.padInfo.left,_=i.strideHeight,S=i.strideWidth,I=i.inChannels;if(i.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${i.dataFormat}'. Please use 'channelsLast'.`);if(i.dilationWidth!==1||i.dilationHeight!==1)throw new Error(`was backend only supports average pooling with dilation = [1, 1], got [${i.dilationHeight}, ${i.dilationWidth}].`);const T=r.makeOutput(i.outShape,"float32"),x=r.dataIdMap.get(T.dataId).id;return Rp(s,a.shape[0],a.shape[1],a.shape[2],p,d,m,f,g,y,_,S,I,x),T}const Tk={kernelName:Ys,backendName:"wasm",setupFunc:kk,kernelFunc:vk};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Mp;function Ek(n){Mp=n.wasm.cwrap("AvgPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function xk(n){const{inputs:t,backend:e,attrs:r}=n,{x:a}=t,{filterSize:s,strides:o,pad:u,dimRoundingMode:c,dataFormat:l}=r,i=Yr(a.shape,s,o,1,u,c,l),p=e.makeOutput(i.outShape,a.dtype);return Mp(e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(p.dataId).id,i.batchSize,i.inChannels,i.inDepth,i.inHeight,i.inWidth,i.outDepth,i.outHeight,i.outWidth,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.effectiveFilterDepth,i.effectiveFilterHeight,i.effectiveFilterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),p}const $k={kernelName:Hi,backendName:"wasm",setupFunc:Ek,kernelFunc:xk};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Bp;function Ak(n){Bp=n.wasm.cwrap("AvgPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Dk(n){const{inputs:t,backend:e,attrs:r}=n,{dy:a,input:s}=t,{filterSize:o,strides:u,pad:c,dimRoundingMode:l}=r,i=Yr(s.shape,o,u,1,c,l),p=e.makeOutput(s.shape,s.dtype);return Bp(e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(p.dataId).id,i.batchSize,i.inChannels,i.inDepth,i.inHeight,i.inWidth,i.outDepth,i.outHeight,i.outWidth,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.effectiveFilterDepth,i.effectiveFilterHeight,i.effectiveFilterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left,i.filterDepth,i.filterHeight,i.filterWidth),p}const Fk={kernelName:nh,backendName:"wasm",setupFunc:Ak,kernelFunc:Dk};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Pp;function Ok(n){Pp=n.wasm.cwrap("AvgPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Ck(n){const{inputs:t,backend:e,attrs:r}=n,{dy:a,input:s}=t,{filterSize:o,strides:u,pad:c}=r,l=Wn(s.shape,o,u,1,c),i=e.makeOutput(s.shape,s.dtype);return Pp(e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(i.dataId).id,l.batchSize,l.inChannels,l.inHeight,l.inWidth,l.outHeight,l.outWidth,l.strideHeight,l.strideWidth,l.dilationHeight,l.dilationWidth,l.effectiveFilterHeight,l.effectiveFilterWidth,l.padInfo.top,l.padInfo.left,l.filterHeight,l.filterWidth),i}const Rk={kernelName:eh,backendName:"wasm",setupFunc:Ok,kernelFunc:Ck};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Gt(n){const{inputs:t,attrs:e}=n,{x:r}=t,{shape:a}=e,s=P(r.shape),o=zm(a,s);return w(s===P(o),()=>`new shape: ${o}, old shape: ${r.shape}. New shape and old shape must have the same number of elements.`),n.backend.incRef(r.dataId),{dataId:r.dataId,shape:o,dtype:r.dtype}}const Mk={kernelName:zu,backendName:"wasm",kernelFunc:Gt};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Lp;function Bk(n){Lp=n.wasm.cwrap(Zs,null,["number","array","number","number","array","number","number","number","number"])}function Pk(n){const{inputs:t,backend:e,attrs:r}=n,{a,b:s}=t,{transposeA:o,transposeB:u}=r;if(a.dtype!=="float32"||s.dtype!=="float32")throw new Error("BatchMatMul for non non-float32 tensors not yet supported.");const c=a.shape.length,l=s.shape.length,i=o?a.shape[c-2]:a.shape[c-1],p=u?s.shape[l-1]:s.shape[l-2],d=o?a.shape[c-1]:a.shape[c-2],m=u?s.shape[l-2]:s.shape[l-1],f=a.shape.slice(0,-2),g=s.shape.slice(0,-2),y=P(f),_=P(g),I=Nt(a.shape.slice(0,-2),s.shape.slice(0,-2)).concat([d,m]);w(i===p,()=>`Error in matMul: inner shapes (${i}) and (${p}) of Tensors with shapes ${a.shape} and ${s.shape} and transposeA=${o} and transposeB=${u} must match.`);const T=o?[y,i,d]:[y,d,i],x=u?[_,m,p]:[_,p,m],A=Gt({inputs:{x:a},backend:e,attrs:{shape:T}}),F=Gt({inputs:{x:s},backend:e,attrs:{shape:x}}),C=e.dataIdMap.get(A.dataId).id,M=e.dataIdMap.get(F.dataId).id,B=o?A.shape[2]:A.shape[1],V=u?F.shape[1]:F.shape[2],j=Math.max(y,_),q=e.makeOutput([j,B,V],A.dtype),et=e.dataIdMap.get(q.dataId).id,J=new Uint8Array(new Int32Array(A.shape).buffer),ut=new Uint8Array(new Int32Array(F.shape).buffer);return Lp(C,J,A.shape.length,M,ut,F.shape.length,o,u,et),e.disposeData(A.dataId),e.disposeData(F.dataId),q.shape=I,q}const Lk={kernelName:Zs,backendName:"wasm",setupFunc:Bk,kernelFunc:Pk};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Wk(n,t,e,r){const a=Dn(e,P(t));if(r&&e!=="string"){let s=0;n.forEach(o=>{const u=P(o.shape);a.set(o.vals,s),s+=u})}else{let s=0;n.forEach(o=>{const u=e==="string"?fp(o.vals):o.vals;let c=0;for(let l=0;l<o.shape[0];++l){const i=l*t[1]+s;for(let p=0;p<o.shape[1];++p)a[i+p]=u[c++]}s+=o.shape[1]})}return a}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function zk(n,t,e,r){const a=n===t,s=n<t&&e<0,o=t<n&&e>1;if(a||s||o)return or(0,r);const u=Math.abs(Math.ceil((t-n)/e)),c=or(u,r);t<n&&e===1&&(e=-1),c[0]=n;for(let l=1;l<c.length;l++)c[l]=c[l-1]+e;return c}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Wp(n,t,e,r,a){const s=up(r,t,e),o=P(e),u=$t(r);if(s){const p=cp(t,u);return a==="string"?n.slice(p,p+o):n.subarray(p,p+o)}const c=a==="string"?fp(n):n,l=ge(r,a,c),i=ge(e,a);for(let p=0;p<i.size;++p){const d=i.indexToLoc(p),m=d.map((f,g)=>f+t[g]);i.set(l.get(...m),...d)}return a==="string"?gp(i.values):i.values}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class Vk{constructor(t,e,r,a,s,o){this.separator=ur(t),this.nGramWidths=e,this.leftPad=ur(r),this.rightPad=ur(a),this.padWidth=s,this.preserveShort=o}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){const r=this.getPadWidth(e);return Math.max(0,t+2*r-e+1)}createNGrams(t,e,r,a,s,o){for(let u=0;u<s;++u){const c=this.getPadWidth(o),l=Math.max(0,c-u),i=Math.max(0,c-(s-(u+1))),p=o-(l+i),d=e+(l>0?0:u-c);let m=0;m+=l*this.leftPad.length;for(let S=0;S<p;++S)m+=t[d+S].length;m+=i*this.rightPad.length;const f=l+i+p-1;m+=f*this.separator.length,r[a+u]=new Uint8Array(m);const g=r[a+u];let y=0;const _=S=>S.forEach(I=>g[y++]=I);for(let S=0;S<l;++S)_(this.leftPad),_(this.separator);for(let S=0;S<p-1;++S)_(t[d+S]),_(this.separator);if(p>0){_(t[d+p-1]);for(let S=0;S<i;++S)_(this.separator),_(this.rightPad)}else{for(let S=0;S<i-1;++S)_(this.rightPad),_(this.separator);_(this.rightPad)}}}compute(t,e){const r=t.length,a=e.length;if(a>0){let c=e[0];if(c!==0)throw new Error(`First split value must be 0, got ${c}`);for(let l=1;l<a;++l){let i=e[l]>=c;if(i=i&&e[l]<=r,!i)throw new Error(`Invalid split value ${e[l]}, must be in [${c}, ${r}]`);c=e[l]}if(c!==r)throw new Error(`Last split value must be data size. Expected ${r}, got ${c}`)}const s=a-1,o=Dn("int32",a);if(r===0||a===0){const c=new Array(r);for(let l=0;l<=s;++l)o[l]=0;return[c,o]}o[0]=0;for(let c=1;c<=s;++c){const l=e[c]-e[c-1];let i=0;this.nGramWidths.forEach(p=>{i+=this.getNumNGrams(l,p)}),this.preserveShort&&l>0&&i===0&&(i=1),o[c]=o[c-1]+i}const u=new Array(o[s]);for(let c=0;c<s;++c){const l=e[c];let i=o[c];if(this.nGramWidths.forEach(p=>{const d=e[c+1]-e[c],m=this.getNumNGrams(d,p);this.createNGrams(t,l,u,i,m,p),i+=m}),this.preserveShort&&i===o[c]){const p=e[c+1]-e[c];if(p===0)continue;const d=p+2*this.padWidth;this.createNGrams(t,l,u,i,1,d)}}return[u,o]}}function Hk(n,t,e,r,a,s,o,u){return new Vk(e,r,a,s,o,u).compute(n,t)}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Uk(n,t,e,r){if(!n.length)return;if(t.length===0){for(let s=0;s<n.length;++s)r.push(n.subarray(s,s+1));return}if(t.length===1){const s=t[0];let o=n.indexOf(s);for(;o!==-1;){const u=n.subarray(0,o);(!e||u.length!==0)&&r.push(u),n=n.subarray(o+1),o=n.indexOf(s)}(!e||n.length!==0)&&r.push(n);return}let a=0;for(let s=0;s<n.length+1;s++)if(s===n.length||t.indexOf(n[s])!==-1){const o=n.subarray(a,s);(!e||o.length!==0)&&r.push(o),a=s+1}}function jk(n,t,e){const r=n.length,a=[];let s=0,o=0;const u=new Array(r);for(let d=0;d<r;++d){const m=a.length;Uk(n[d],t,e,a);const f=a.length-m;u[d]=f,s+=f,o=Math.max(o,f)}const c=Dn("int32",s*2),l=new Array(s),i=[r,o];let p=0;for(let d=0;d<r;++d)for(let m=0;m<u[d];++m)c[p*2]=d,c[p*2+1]=m,l[p]=a[p],++p;return[c,l,i]}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Gk(n,t){const e=Dn("int32",n.length);for(let r=0;r<n.length;++r)e[r]=Dh(n[r]).modulo(t).getLowBitsUnsigned();return e}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function qk(n,t,e,r){const a=_e(t,e)[0],s=[1,e[0],1];for(let f=0;f<a;f++)s[0]*=e[f];s[1]=e[a];for(let f=a+1;f<e.length;f++)s[2]*=e[f];const o=new Map,u=new Int32Array(e[a]),c=new mr(s,r,n),l=[],i=s[0]===1&&s[2]===1;for(let f=0;f<e[a];f++){let g;if(i)g=n[f].toString();else{const _=[];for(let S=0;S<s[0];S++)for(let I=0;I<s[2];I++)_.push(c.get(S,f,I));g=_.join(",")}const y=o.get(g);if(y!=null)u[f]=y;else{const _=o.size;o.set(g,_),u[f]=_,l.push(f)}}const p=s.slice();p[1]=o.size;const d=new mr(p,r);l.forEach((f,g)=>{for(let y=0;y<s[0];y++)for(let _=0;_<s[2];_++)d.set(c.get(y,f,_),y,g,_)});const m=e.slice();return m[a]=p[1],{outputValues:d.values,outputShape:m,indices:u}}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Sn(n){const{inputs:{x:t},attrs:{begin:e,size:r},backend:a}=n,[s,o]=IN(t,e,r),u=up(t.shape,s,o),c=a.readSync(t.dataId),l=a.makeOutput(o,t.dtype),i=$t(t.shape),p=a.dataIdMap.get(l.dataId);if(u){const f=cp(s,i);return t.dtype==="string"?p.stringBytes=c.slice(f,f+P(o)):a.typedArrayFromHeap(l).set(c.subarray(f,f+P(o))),l}if(t.dtype==="string"){const f=Wp(c,s,o,t.shape,t.dtype);return p.stringBytes=f,l}const d=a.typedArrayFromHeap(l),m=t.shape.length;if(m===2)Kk(c,i[0],d,s,o);else if(m===3)Xk(c,i[0],i[1],d,s,o);else if(m===4)Jk(c,i[0],i[1],i[2],d,s,o);else{const f=Wp(c,s,o,t.shape,t.dtype);d.set(f)}return l}function Kk(n,t,e,r,a){let s=0;const o=r[0],u=r[1],c=o+a[0];for(let l=o;l<c;l++){const i=l*t+u;e.set(n.subarray(i,i+a[1]),s),s+=a[1]}}function Xk(n,t,e,r,a,s){let o=0;const u=a[0],c=a[1],l=a[2],i=u+s[0],p=c+s[1];for(let d=u;d<i;d++)for(let m=c;m<p;m++){const f=d*t+m*e+l;r.set(n.subarray(f,f+s[2]),o),o+=s[2]}}function Jk(n,t,e,r,a,s,o){let u=0;const c=s[0],l=s[1],i=s[2],p=c+o[0],d=l+o[1],m=i+o[2],f=s[3];for(let g=c;g<p;g++)for(let y=l;y<d;y++)for(let _=i;_<m;_++){const S=g*t+y*e+_*r+f;a.set(n.subarray(S,S+o[3]),u),u+=o[3]}}const Yk={kernelName:Xu,backendName:"wasm",kernelFunc:Sn};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Zk(n){const{inputs:t,backend:e,attrs:r}=n,{x:a}=t,{blockShape:s,crops:o}=r,u=s.reduce((_,S)=>_*S),c=pp(a.shape,s,u),l=dp(c.length,s.length),i=mp(a.shape,s,u),p=TN(o,s.length),d=EN(i,o,s.length),m=Gt({inputs:{x:a},backend:e,attrs:{shape:c}}),f=Ye({inputs:{x:m},backend:e,attrs:{perm:l}}),g=Gt({inputs:{x:f},backend:e,attrs:{shape:i}}),y=Sn({inputs:{x:g},backend:e,attrs:{begin:p,size:d}});return e.disposeData(m.dataId),e.disposeData(f.dataId),e.disposeData(g.dataId),y}const Qk={kernelName:Ui,backendName:"wasm",kernelFunc:Zk};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let zp;function tv(n){zp=n.wasm.cwrap(Qs,null,["number","number","boolean","number","number","number"])}function ev(n){const{backend:t,inputs:e,attrs:r}=n,{x:a,weights:s}=e,{size:o}=r,u=s.shape.reduce((p,d)=>p*d,1)!==0,c=a.shape.length===1?[o]:[a.shape[0],o],l=t.makeOutput(c,s.dtype);function i(p){return t.dataIdMap.get(p.dataId).id}return zp(i(a),o,u,i(s),it[s.dtype],i(l)),l}const nv={kernelName:Qs,backendName:"wasm",setupFunc:tv,kernelFunc:ev};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const rv=Tt(ji);/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function sv(n){const{inputs:t,backend:e}=n,{s0:r,s1:a}=t,s=e.typedArrayFromHeap(r),o=e.typedArrayFromHeap(a),u=Nt(Array.from(s),Array.from(o));return e.makeOutput([u.length],"int32",void 0,new Int32Array(u))}const av={kernelName:Gi,backendName:"wasm",kernelFunc:sv};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Qe(n){const{inputs:{x:t},attrs:{dtype:e},backend:r}=n,a=r.makeOutput(t.shape,e),s=r.typedArrayFromHeap(t);return r.typedArrayFromHeap(a).set(s),a}const ov={kernelName:ta,backendName:"wasm",kernelFunc:Qe};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const iv=at(qi);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Vp;function uv(n){Vp=n.wasm.cwrap(ea,null,["number","number","number","number"])}function cv(n){const{inputs:t,backend:e,attrs:r}=n,{x:a}=t,{clipValueMin:s,clipValueMax:o}=r,u=e.dataIdMap.get(a.dataId).id,c=e.makeOutput(a.shape,a.dtype),l=e.dataIdMap.get(c.dataId).id;return Vp(u,s,o,l),c}const lv={kernelName:ea,backendName:"wasm",setupFunc:uv,kernelFunc:cv};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Hp(n){const{inputs:t,backend:e}=n,r=_e(n.attrs.axis,t[0].shape)[0],a=t.map(m=>m.shape);kN(a,r);let s=qo(t.map(m=>m.shape),r);const o=t.filter(m=>P(m.shape)>0);if(o.length===1)return gs({inputs:{x:o[0]},backend:e});const u=e.makeOutput(s,t[0].dtype);if(P(s)===0)return u;if(o[0].dtype==="string"){const m=o.map(I=>{const x=[-1,P(I.shape.slice(r))];return Gt({inputs:{x:I},backend:e,attrs:{shape:x}})}),f=m.map(I=>({vals:e.readSync(I.dataId),shape:I.shape}));s=qo(m.map(I=>I.shape),1);const g=m[0].shape[0]===1,y=Wk(f,s,t[0].dtype,g),_=qo(o.map(I=>I.shape),r);u.shape=_;const S=e.dataIdMap.get(u.dataId);return S.stringBytes=gp(y),m.forEach(I=>e.disposeData(I.dataId)),u}const c=P(o[0].shape.slice(0,r));let l=0;const i=o.map(m=>{const f=P(m.shape.slice(r));return l+=f,f}),p=o.map(m=>e.typedArrayFromHeap(m)),d=e.typedArrayFromHeap(u);for(let m=0;m<c;m++){let f=m*l;for(let g=0;g<p.length;g++){const y=i[g],_=m*y,S=p[g].subarray(_,_+y);d.set(S,f),f+=y}}return u}const pv={kernelName:Ki,backendName:"wasm",kernelFunc:Hp};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Up;function dv(n){Up=n.wasm.cwrap(na,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function mv(n){const{inputs:t,attrs:e,backend:r}=n,{x:a,filter:s}=t,o=r.dataIdMap.get(a.dataId).id,u=r.dataIdMap.get(s.dataId).id,{strides:c,dilations:l,pad:i,dimRoundingMode:p,dataFormat:d}=e,m=ho(d),f=Ee(a.shape,s.shape,c,l,i,p,!1,m),g=f.filterHeight,y=f.filterWidth,_=f.padInfo.top,S=f.padInfo.right,I=f.padInfo.bottom,T=f.padInfo.left,x=f.dilationHeight,A=f.dilationWidth,F=f.strideHeight,C=f.strideWidth,M=f.inChannels,B=f.outChannels,V=f.padInfo.type==="SAME"?1:0;if(f.dataFormat!=="channelsLast")throw new Error(`wasm backend Conv2D does not support dataFormat:'${f.dataFormat}'. Please use 'channelsLast'.`);const j=r.makeOutput(f.outShape,"float32"),q=r.dataIdMap.get(j.dataId).id;return Up(o,a.shape[0],a.shape[1],a.shape[2],u,g,y,_,S,I,T,V,x,A,F,C,M,B,q),j}const hv={kernelName:na,backendName:"wasm",setupFunc:dv,kernelFunc:mv};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let jp;function fv(n){jp=n.wasm.cwrap(ra,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function gv(n){const{backend:t,inputs:e,attrs:r}=n,{dy:a,filter:s}=e,{strides:o,pad:u,dataFormat:c,dimRoundingMode:l,inputShape:i}=r,p=1,d=ho(c),m=Ee(i,s.shape,o,p,u,l,!1,d),{batchSize:f,filterHeight:g,filterWidth:y,inChannels:_,inHeight:S,inWidth:I,outChannels:T,outHeight:x,outWidth:A,strideHeight:F,strideWidth:C}=m,M=g-1-m.padInfo.top,B=y-1-m.padInfo.left,V=m.dataFormat==="channelsLast",j=$t(m.inShape),q=$t(a.shape),[et,J,ut]=$t(s.shape),St=j[0],st=V?j[1]:j[2],Ot=V?j[2]:1,zt=V?1:j[1],Zt=q[0],Me=V?q[1]:q[2],Ct=V?q[2]:1,Jn=V?1:q[1],Yn=t.makeOutput(m.inShape,"float32"),Dr=t.dataIdMap.get(Yn.dataId).id,Fr=t.dataIdMap.get(a.dataId).id,kt=t.dataIdMap.get(s.dataId).id;return jp(Fr,kt,f,g,y,S,I,_,x,A,T,F,C,M,B,et,J,ut,St,st,Ot,zt,Zt,Me,Ct,Jn,Dr),Yn}const yv={kernelName:ra,backendName:"wasm",setupFunc:fv,kernelFunc:gv};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Gp;function bv(n){Gp=n.wasm.cwrap(sa,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function wv(n){const{inputs:t,backend:e,attrs:r}=n,{x:a,filter:s}=t,{strides:o,pad:u,dilations:c}=r;if(a.dtype!=="float32")throw new Error(`Tensor x must have dtype float32, got ${a.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);const l=Zr(a.shape,s.shape,o,c,u),i=e.makeOutput(l.outShape,a.dtype);return Gp(e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(i.dataId).id,l.batchSize,l.inDepth,l.inHeight,l.inWidth,l.inChannels,l.outDepth,l.outHeight,l.outWidth,l.outChannels,l.strideDepth,l.strideHeight,l.strideWidth,l.dilationDepth,l.dilationHeight,l.dilationWidth,l.filterDepth,l.filterHeight,l.filterWidth,l.padInfo.front,l.padInfo.top,l.padInfo.left),i}const _v={kernelName:sa,backendName:"wasm",setupFunc:bv,kernelFunc:wv};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let qp;function Iv(n){qp=n.wasm.cwrap(Xi,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Nv(n){const{inputs:t,backend:e,attrs:r}=n,{x:a,dy:s}=t,{strides:o,pad:u,filterShape:c}=r;if(a.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${a.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);const l=Zr(a.shape,c,o,1,u),i=e.makeOutput(l.filterShape,s.dtype);return qp(e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(i.dataId).id,l.batchSize,l.inDepth,l.inHeight,l.inWidth,l.inChannels,l.outDepth,l.outHeight,l.outWidth,l.outChannels,l.strideDepth,l.strideHeight,l.strideWidth,l.dilationDepth,l.dilationHeight,l.dilationWidth,l.filterDepth,l.filterHeight,l.filterWidth,l.padInfo.front,l.padInfo.top,l.padInfo.left),i}const Sv={kernelName:Xi,backendName:"wasm",setupFunc:Iv,kernelFunc:Nv};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Kp;function kv(n){Kp=n.wasm.cwrap(aa,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function vv(n){const{inputs:t,backend:e,attrs:r}=n,{dy:a,filter:s}=t,{pad:o,strides:u,inputShape:c}=r;if(a.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${a.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);const l=Zr(c,s.shape,u,1,o),i=e.makeOutput(l.inShape,a.dtype);return Kp(e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(i.dataId).id,l.batchSize,l.inDepth,l.inHeight,l.inWidth,l.inChannels,l.outDepth,l.outHeight,l.outWidth,l.outChannels,l.strideDepth,l.strideHeight,l.strideWidth,l.dilationDepth,l.dilationHeight,l.dilationWidth,l.filterDepth,l.filterHeight,l.filterWidth,l.padInfo.front,l.padInfo.top,l.padInfo.left),i}const Tv={kernelName:aa,backendName:"wasm",setupFunc:kv,kernelFunc:vv};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ev=at(Ji);/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const xv=at(Yi);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var ii;(function(n){n[n.bilinear=0]="bilinear",n[n.nearest=1]="nearest"})(ii||(ii={}));let Xp;function $v(n){Xp=n.wasm.cwrap(ua,null,["number","number","number","number","array","number","number","number","number","number"])}function Av(n){const{backend:t,inputs:e,attrs:r}=n,{method:a,extrapolationValue:s,cropSize:o}=r,{image:u,boxes:c,boxInd:l}=e,i=c.shape[0],[p,d]=o,m=[i,p,d,u.shape[3]];let f=t.dataIdMap.get(u.dataId),g;u.dtype!=="float32"&&(g=Qe({backend:t,inputs:{x:u},attrs:{dtype:"float32"}}),f=t.dataIdMap.get(g.dataId));const y=f.id,_=t.dataIdMap.get(c.dataId).id,S=t.dataIdMap.get(l.dataId).id,I=t.makeOutput(m,"float32"),T=t.dataIdMap.get(I.dataId).id,x=new Uint8Array(new Int32Array(u.shape).buffer);return Xp(y,_,S,i,x,p,d,ii[a],s,T),g!=null&&t.disposeData(g.dataId),I}const Dv={kernelName:ua,backendName:"wasm",setupFunc:$v,kernelFunc:Av};/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Jp;function Fv(n){Jp=n.wasm.cwrap(oa,null,["number","number","number","number","number","number"])}function Ov(n){const{inputs:t,backend:e,attrs:r}=n,{x:a}=t,{axis:s,exclusive:o,reverse:u}=r,c=a.shape.length;w(a.dtype==="float32"||a.dtype==="int32",()=>`cumprod does not support ${a.dtype} tensors in the WASM backend`);const l=yo([s],c);let i=a;l!==null&&(i=Ye({inputs:{x:a},attrs:{perm:l},backend:e}));const p=jn(1,c)[0];$e("cumprod",[p],c);const d=e.makeOutput(i.shape,i.dtype),m=i.shape[p],f=e.dataIdMap.get(i.dataId).id,g=e.dataIdMap.get(d.dataId).id;Jp(f,o?1:0,u?1:0,m,g,it[a.dtype]);let y=d;if(l!==null){const _=Il(l);y=Ye({inputs:{x:d},attrs:{perm:_},backend:e}),e.disposeData(i.dataId),e.disposeData(d.dataId)}return y}const Cv={kernelName:oa,backendName:"wasm",setupFunc:Fv,kernelFunc:Ov};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Yp;function Rv(n){Yp=n.wasm.cwrap(ia,null,["number","number","number","number","number","number"])}function Mv(n){const{inputs:t,backend:e,attrs:r}=n,{x:a}=t,{axis:s,exclusive:o,reverse:u}=r,c=a.shape.length;w(a.dtype==="float32"||a.dtype==="int32",()=>`cumsum does not support ${a.dtype} tensors in the WASM backend`);const l=yo([s],c);let i=a;l!==null&&(i=Ye({inputs:{x:a},attrs:{perm:l},backend:e}));const p=jn(1,c)[0];$e("cumsum",[p],c);const d=e.makeOutput(i.shape,i.dtype),m=i.shape[p],f=e.dataIdMap.get(i.dataId).id,g=e.dataIdMap.get(d.dataId).id;Yp(f,o?1:0,u?1:0,m,g,it[a.dtype]);let y=d;if(l!==null){const _=Il(l);y=Ye({inputs:{x:d},attrs:{perm:_},backend:e}),e.disposeData(i.dataId),e.disposeData(d.dataId)}return y}const Bv={kernelName:ia,backendName:"wasm",setupFunc:Rv,kernelFunc:Mv};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Zp;function Pv(n){Zp=n.wasm.cwrap("DenseBincount",null,["number","array","number","number","boolean","number","number","boolean","number"])}function Lv(n){const{backend:t,inputs:e,attrs:r}=n,{x:a,weights:s}=e,{size:o,binaryOutput:u}=r,c=s.shape.reduce((d,m)=>d*m,1)!==0,l=a.shape.length===1?[o]:[a.shape[0],o],i=t.makeOutput(l,s.dtype);function p(d){return t.dataIdMap.get(d.dataId).id}return Zp(p(a),new Uint8Array(new Int32Array(a.shape).buffer),a.shape.length,o,c,p(s),it[s.dtype],u,p(i)),i}const Wv={kernelName:Zi,backendName:"wasm",setupFunc:Pv,kernelFunc:Lv};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Qp;function zv(n){Qp=n.wasm.cwrap(ca,null,["number","number","number","array","number","array","array","number","number"])}function Vv(n){const{backend:t,inputs:e,attrs:r}=n,{x:a}=e,{blockSize:s,dataFormat:o}=r,u=a.shape[0],c=o==="NHWC"?a.shape[1]:a.shape[2],l=o==="NHWC"?a.shape[2]:a.shape[3],i=o==="NHWC"?a.shape[3]:a.shape[1],p=c*s,d=l*s,m=i/(s*s),f=o==="NHWC"?[u,p,d,m]:[u,m,p,d],g=t.makeOutput(f,"float32"),_=t.dataIdMap.get(a.dataId).id,S=new Uint8Array(new Int32Array($t(a.shape)).buffer),I=new Uint8Array(new Int32Array(f).buffer),T=new Uint8Array(new Int32Array($t(f)).buffer),x=t.dataIdMap.get(g.dataId).id;return Qp(_,s,o==="NHWC"?1:0,S,a.shape.length-1,I,T,f.length,x),g}const Hv={kernelName:ca,backendName:"wasm",setupFunc:zv,kernelFunc:Vv};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let td;function Uv(n){td=n.wasm.cwrap(la,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function jv(n){const{inputs:t,attrs:e,backend:r}=n,{x:a,filter:s}=t,o=r.dataIdMap.get(a.dataId).id,u=r.dataIdMap.get(s.dataId).id,{strides:c,dilations:l,pad:i,dimRoundingMode:p}=e,d=l??[1,1],m=Ee(a.shape,s.shape,c,d,i,p,!0),f=m.filterHeight,g=m.filterWidth,y=m.padInfo.top,_=m.padInfo.right,S=m.padInfo.bottom,I=m.padInfo.left,T=m.dilationHeight,x=m.dilationWidth,A=m.strideHeight,F=m.strideWidth,C=m.inChannels,M=m.outChannels,B=m.padInfo.type==="SAME"?1:0;if(m.dataFormat!=="channelsLast")throw new Error(`wasm backend DepthwiseConv2dNative does not support dataFormat:'${m.dataFormat}'. Please use 'channelsLast'.`);const V=r.makeOutput(m.outShape,"float32"),j=r.dataIdMap.get(V.dataId).id;return td(o,a.shape[0],a.shape[1],a.shape[2],u,f,g,y,_,S,I,B,T,x,A,F,C,M,j),V}const Gv={kernelName:la,backendName:"wasm",setupFunc:Uv,kernelFunc:jv};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let ed;function qv(n){ed=n.wasm.cwrap("Diag",null,["number","number","number","number"])}function Kv(n){const{inputs:t,backend:e}=n,{x:r}=t,a=P(r.shape),s=e.makeOutput([...r.shape,...r.shape],r.dtype);return ed(e.dataIdMap.get(r.dataId).id,it[r.dtype],a,e.dataIdMap.get(s.dataId).id),s}const Xv={kernelName:Qi,backendName:"wasm",setupFunc:qv,kernelFunc:Kv};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let nd;function Jv(n){nd=n.wasm.cwrap(pa,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Yv(n){const{inputs:t,backend:e,attrs:r}=n,{x:a,filter:s}=t,{strides:o,pad:u,dilations:c}=r;if(a.dtype!==s.dtype)throw new Error(`Dilation2D error: x must have the same dtype as filter. Got ${a.dtype} and ${s.dtype}`);const l=po(a.shape,s.shape,o,u,"NHWC",c),i=e.makeOutput(l.outShape,a.dtype);return nd(e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(i.dataId).id,it[a.dtype],l.batchSize,l.inChannels,l.inHeight,l.inWidth,l.outHeight,l.outWidth,l.strideHeight,l.strideWidth,l.dilationHeight,l.dilationWidth,l.filterHeight,l.filterWidth,l.padInfo.top,l.padInfo.left),i}const Zv={kernelName:pa,backendName:"wasm",setupFunc:Jv,kernelFunc:Yv};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let rd;function Qv(n){rd=n.wasm.cwrap(eu,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function t2(n){const{inputs:t,backend:e,attrs:r}=n,{x:a,filter:s,dy:o}=t,{strides:u,pad:c,dilations:l}=r;if(a.dtype!==s.dtype||a.dtype!==o.dtype)throw new Error(`Dilation2DBackpropFilter error: x must have the same dtype as filter and dy. Got ${a.dtype}, ${s.dtype}, and ${o.dtype}`);const i=po(a.shape,s.shape,u,c,"NHWC",l),p=e.makeOutput(s.shape,s.dtype);return rd(e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(p.dataId).id,it[a.dtype],i.batchSize,i.inChannels,i.inHeight,i.inWidth,i.outHeight,i.outWidth,i.strideHeight,i.strideWidth,i.dilationHeight,i.dilationWidth,i.filterHeight,i.filterWidth,i.padInfo.top,i.padInfo.left),p}const e2={kernelName:eu,backendName:"wasm",setupFunc:Qv,kernelFunc:t2};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let sd;function n2(n){sd=n.wasm.cwrap(tu,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function r2(n){const{inputs:t,backend:e,attrs:r}=n,{x:a,filter:s,dy:o}=t,{strides:u,pad:c,dilations:l}=r;if(a.dtype!==s.dtype||a.dtype!==o.dtype)throw new Error(`Dilation2DBackpropInput error: x must have the same dtype as filter and dy. Got ${a.dtype}, ${s.dtype}, and ${o.dtype}`);const i=po(a.shape,s.shape,u,c,"NHWC",l),p=e.makeOutput(a.shape,a.dtype);return sd(e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(p.dataId).id,it[a.dtype],i.batchSize,i.inChannels,i.inHeight,i.inWidth,i.outHeight,i.outWidth,i.strideHeight,i.strideWidth,i.dilationHeight,i.dilationWidth,i.filterHeight,i.filterWidth,i.padInfo.top,i.padInfo.left),p}const s2={kernelName:tu,backendName:"wasm",setupFunc:n2,kernelFunc:r2};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const a2=at(ru);/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let ad;function o2(n){ad=n.wasm.cwrap(su,null,["number","number","number"])}function i2(n){const{inputs:t,backend:e}=n,{dy:r,y:a}=t,s=e.makeOutput(a.shape,"float32"),o=u=>e.dataIdMap.get(u.dataId).id;return ad(o(a),o(r),o(s)),s}const u2={kernelName:su,backendName:"wasm",setupFunc:o2,kernelFunc:i2};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const c2=Tt(ou,!1,"bool");/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const l2=at(au);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const p2=at(iu,"float32");/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ui(n){const{inputs:t,attrs:e,backend:r}=n,{input:a}=t,{dim:s}=e,o=a.shape.length,u=a.shape.slice();let c=s;return s<0&&(w(-(o+1)<=s,()=>`Axis must be in the interval [${-(o+1)}, ${o}]`),c=o+s+1),u.splice(c,0,1),Gt({inputs:{x:a},backend:r,attrs:{shape:u}})}const d2={kernelName:uu,backendName:"wasm",kernelFunc:ui};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const m2=at(cu,"float32");/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function od(n){const{attrs:{shape:t,value:e},backend:r}=n;let{attrs:{dtype:a}}=n;a=a||ar(e);const s=r.makeOutput(t,a);return r.typedArrayFromHeap(s).fill(e),s}const h2={kernelName:lu,backendName:"wasm",kernelFunc:od};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let id;function f2(n){id=n.wasm.cwrap(da,null,["number","number","number","number","number","number"])}function g2(n){const{inputs:t,backend:e}=n,{image:r}=t,a=e.makeOutput(r.shape,r.dtype),s=e.dataIdMap.get(r.dataId).id,o=e.dataIdMap.get(a.dataId).id,[u,c,l,i]=r.shape;return id(s,u,c,l,i,o),a}const y2={kernelName:da,backendName:"wasm",kernelFunc:g2,setupFunc:f2};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const b2=at(pu);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const w2=Tt(du);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let ud;function _2(n){ud=n.wasm.cwrap(ma,null,["number","number","number","number","number","number","number"])}function I2(n){const{backend:t,inputs:e,attrs:r}=n,{varianceEpsilon:a}=r,{x:s,mean:o,variance:u,offset:c,scale:l}=e,i=t.dataIdMap.get(s.dataId).id,p=t.dataIdMap.get(o.dataId).id,d=t.dataIdMap.get(u.dataId).id,m=c!=null?t.dataIdMap.get(c.dataId).id:0,f=l!=null?t.dataIdMap.get(l.dataId).id:0,g=t.makeOutput(s.shape,s.dtype);if(P(s.shape)===0)return g;const y=t.dataIdMap.get(g.dataId).id;return ud(i,p,d,m,f,a,y),g}const N2={kernelName:ma,backendName:"wasm",setupFunc:_2,kernelFunc:I2};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let cd;function S2(n){cd=n.wasm.cwrap(zr,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function k2(n){const{inputs:t,attrs:e,backend:r}=n,{x:a,filter:s,bias:o,preluActivationWeights:u}=t,{strides:c,pad:l,dilations:i,dataFormat:p,dimRoundingMode:d,activation:m,leakyreluAlpha:f}=e,g=Ee(a.shape,s.shape,c,i,l,d),y=Er[m];if(y==null)throw new Error(`${m} activation not yet supported for FusedConv2D in the wasm backend.`);const _=r.dataIdMap.get(a.dataId).id,S=r.dataIdMap.get(s.dataId).id,I=g.outChannels;let T=0;if(o!=null){const Ct=r.dataIdMap.get(o.dataId);if(Ct.shape.length!==1)throw new Error(`FusedConv2D only supports rank-1 bias but got rank ${Ct.shape.length}.`);if(Ct.shape[0]!==I)throw new Error(`FusedConv2D bias shape (${Ct.shape}) does not match the number of output channels (${I})`);T=Ct.id}const x=g.filterHeight,A=g.filterWidth,F=g.padInfo.top,C=g.padInfo.right,M=g.padInfo.bottom,B=g.padInfo.left,V=g.dilationHeight,j=g.dilationWidth,q=g.strideHeight,et=g.strideWidth,J=g.inChannels,ut=g.padInfo.type==="SAME"?1:0,St=g.batchSize,st=g.inHeight,Ot=g.inWidth;if(p!=="NHWC")throw new Error(`wasm backend FusedConv2D does not support dataFormat:'${p}'. Please use 'NHWC'.`);const zt=r.makeOutput(g.outShape,"float32"),Zt=r.dataIdMap.get(zt.dataId).id,Me=u==null?0:r.dataIdMap.get(u.dataId).id;return cd(_,St,st,Ot,S,x,A,T,F,C,M,B,ut,V,j,q,et,J,I,y,Me,f||0,Zt),zt}const v2={kernelName:zr,backendName:"wasm",setupFunc:S2,kernelFunc:k2};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let ld;function T2(n){ld=n.wasm.cwrap(Vr,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function E2(n){const{inputs:t,attrs:e,backend:r}=n,{x:a,filter:s,bias:o,preluActivationWeights:u}=t,{strides:c,pad:l,dilations:i,dataFormat:p,dimRoundingMode:d,activation:m,leakyreluAlpha:f}=e,g=Ee(a.shape,s.shape,c,i,l,d,!0),y=Er[m];if(y==null)throw new Error(`${m} activation not yet supported for FusedDepthwiseConv2D in the wasm backend.`);const _=r.dataIdMap.get(a.dataId).id,S=r.dataIdMap.get(s.dataId).id,I=g.outChannels;let T=0;if(o!=null){const Ct=r.dataIdMap.get(o.dataId);if(Ct.shape.length!==1)throw new Error(`FusedDepthwiseConv2D only supports rank-1 bias but got rank ${Ct.shape.length}.`);if(Ct.shape[0]!==I)throw new Error(`FusedDepthwiseConv2D bias shape (${Ct.shape}) does not match the number of output channels (${I})`);T=Ct.id}const x=g.filterHeight,A=g.filterWidth,F=g.padInfo.top,C=g.padInfo.right,M=g.padInfo.bottom,B=g.padInfo.left,V=g.dilationHeight,j=g.dilationWidth,q=g.strideHeight,et=g.strideWidth,J=g.inChannels,ut=g.padInfo.type==="SAME"?1:0,St=g.batchSize,st=g.inHeight,Ot=g.inWidth;if(p!=="NHWC")throw new Error(`wasm backend FusedDepthwiseConv2D does not support dataFormat:'${p}'. Please use 'NHWC'.`);const zt=r.makeOutput(g.outShape,"float32"),Zt=r.dataIdMap.get(zt.dataId).id,Me=u==null?0:r.dataIdMap.get(u.dataId).id;return ld(_,St,st,Ot,S,x,A,T,F,C,M,B,ut,V,j,q,et,J,I,y,Me,f||0,Zt),zt}const x2={kernelName:Vr,backendName:"wasm",setupFunc:T2,kernelFunc:E2};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let pd;function $2(n){pd=n.wasm.cwrap(ha,null,["number","number","number","number","number","number","array","number"])}function A2(n){const{backend:t,inputs:e}=n,{params:r,indices:a}=e,[s,o,u,c]=bN(r,a),l=t.makeOutput(s,r.dtype);if(o===0)return l;const i=a.shape,p=i[i.length-1],m=t.dataIdMap.get(r.dataId).id,g=t.dataIdMap.get(a.dataId).id,y=new Uint8Array(new Int32Array(c).buffer),_=t.dataIdMap.get(l.dataId).id;return pd(m,it[r.dtype],g,o,p,u,y,_),l}const D2={kernelName:ha,backendName:"wasm",setupFunc:$2,kernelFunc:A2};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let dd;function F2(n){dd=n.wasm.cwrap("Gather",null,["number","number","array","number","number","number","array","number"])}function O2(n){const{backend:t,inputs:e,attrs:r}=n,{x:a,indices:s}=e,{axis:o,batchDims:u}=r,c=_e(o,a.shape)[0],l=t.readSync(s.dataId),i=a.shape[c];for(let M=0;M<l.length;++M){const B=l[M];w(B<=i-1&&B>=0,()=>`GatherV2: the index value ${B} is not in [0, ${i-1}]`)}const p=WN(a,s,c,u),d=Gt({inputs:{x:a},attrs:{shape:[p.batchSize,p.outerSize,p.dimSize,p.sliceSize]},backend:t}),m=P(s.shape),f=Gt({inputs:{x:s},attrs:{shape:[p.batchSize,m/p.batchSize]},backend:t}),g=[p.batchSize,p.outerSize,m/p.batchSize,p.sliceSize],y=t.makeOutput(g,a.dtype);if(P(a.shape)===0)return y;const _=d.shape.length-1,I=t.dataIdMap.get(d.dataId).id,x=t.dataIdMap.get(f.dataId).id,A=t.dataIdMap.get(y.dataId).id,F=new Uint8Array(new Int32Array($t(d.shape)).buffer),C=new Uint8Array(new Int32Array($t(g)).buffer);return dd(I,it[a.dtype],F,_,x,p.batchSize,C,A),t.disposeData(d.dataId),t.disposeData(f.dataId),y.shape=p.outputShape,y}const C2={kernelName:mu,backendName:"wasm",setupFunc:F2,kernelFunc:O2};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const R2=Tt(hu,!1,"bool");/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const M2=Tt(fu,!1,"bool");/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const B2=at(gu,"bool");/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const P2=at(yu,"bool");/**
 * @license
 * Copyright 2022 The TensorFlow Authors. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the License);
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an AS IS BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const L2=at(bu,"bool");/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let md;function W2(n){md=n.wasm.cwrap(ga,null,["number","number","number","number"])}function z2(n){const{inputs:{x:t},attrs:{alpha:e},backend:r}=n,a=r.dataIdMap.get(t.dataId).id,s=r.makeOutput(t.shape,"float32");if(P(t.shape)!==0){const o=r.dataIdMap.get(s.dataId).id;md(a,it[t.dtype],e,o)}return s}const V2={kernelName:ga,backendName:"wasm",setupFunc:W2,kernelFunc:z2};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const H2=Tt(wu,!1,"bool");/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const U2=Tt(_u,!1,"bool");/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let hd;function j2(n){hd=n.wasm.cwrap(ya,null,["number","number","number","number"])}function G2(n){const{attrs:t,backend:e}=n,{start:r,stop:a,num:s}=t,o=Math.floor(s),u=e.makeOutput([o],"float32");return hd(e.dataIdMap.get(u.dataId).id,r,a,o),u}const q2={kernelName:ya,backendName:"wasm",setupFunc:j2,kernelFunc:G2};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const K2=at(Iu);/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const X2=at(Nu);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const J2=Tt(Su,!1,"bool");/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Y2=at(ku);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Z2=Tt(vu,!1,"bool");/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Q2=Tt(dh,!1,"bool");/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let fd;function tT(n){fd=n.wasm.cwrap(ba,null,["number","number","number","number","number","number","number"])}function eT(n){const{inputs:t,backend:e,attrs:r}=n,{x:a}=t,{depthRadius:s,bias:o,alpha:u,beta:c}=r;if(a.dtype!=="float32")throw new Error("LRN error: x must have dtype float32");const l=e.makeOutput(a.shape,a.dtype);return fd(e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(l.dataId).id,a.shape[3],s,o,u,c),l}const nT={kernelName:ba,backendName:"wasm",setupFunc:tT,kernelFunc:eT};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let gd;function rT(n){gd=n.wasm.cwrap(Tu,null,["number","number","number","number","number","number","number","number","number"])}function sT(n){const{inputs:t,backend:e,attrs:r}=n,{x:a,y:s,dy:o}=t,{depthRadius:u,bias:c,alpha:l,beta:i}=r;if(a.dtype!=="float32"||s.dtype!=="float32"||o.dtype!=="float32")throw new Error("LRNGrad error: x, y, and dy must have dtype float32");const p=e.makeOutput(a.shape,a.dtype);return gd(e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(p.dataId).id,o.shape[3],u,c,l,i),p}const aT={kernelName:Tu,backendName:"wasm",setupFunc:rT,kernelFunc:sT};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let yd;function oT(n){yd=n.wasm.cwrap(wa,null,["number","number","number","number"])}function iT(n){const{backend:t,inputs:e,attrs:r}=n,{reductionIndices:a,keepDims:s}=r,{x:o}=e;let c=t.dataIdMap.get(o.dataId).id,l=o;const{transposed:i,axes:p,originalAxes:d,inputWasTransposed:m}=Ze(o,a,t);if(m){const I=t.dataIdMap.get(i.dataId).id;l=i,c=I}const f=l.shape.length;$e("max",p,f);const[g,y]=dn(l.shape,p),_=P(y),S=t.makeOutput(g,o.dtype);if(P(l.shape)!==0){const I=t.dataIdMap.get(S.dataId).id;yd(c,it[o.dtype],_,I)}if(m&&t.disposeData(i.dataId),s){const I=be(S.shape,d);S.shape=I}return S}const uT={kernelName:wa,backendName:"wasm",setupFunc:oT,kernelFunc:iT};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const cT=Tt(Eu);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let bd;function lT(n){bd=n.wasm.cwrap(_a,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function pT(n){const{inputs:t,attrs:e,backend:r}=n,a=t.x,s=r.dataIdMap.get(a.dataId).id;w(a.dtype==="float32",()=>`Error in MaxPool: only float32 input is supported. Got ${a.dtype}.`);const{filterSize:o,strides:u,pad:c,dimRoundingMode:l}=e,i=Wn(a.shape,o,u,1,c,l),p=i.filterHeight,d=i.filterWidth,m=i.padInfo.top,f=i.padInfo.right,g=i.padInfo.bottom,y=i.padInfo.left,_=i.dilationHeight,S=i.dilationWidth,I=i.strideHeight,T=i.strideWidth,x=i.inChannels,A=i.outChannels;if(i.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${i.dataFormat}'. Please use 'channelsLast'.`);const F=r.makeOutput(i.outShape,"float32"),C=r.dataIdMap.get(F.dataId).id;return bd(s,a.shape[0],a.shape[1],a.shape[2],p,d,m,f,g,y,_,S,I,T,x,A,C),F}const dT={kernelName:_a,backendName:"wasm",setupFunc:lT,kernelFunc:pT};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let wd;function mT(n){wd=n.wasm.cwrap("MaxPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function hT(n){const{inputs:t,backend:e,attrs:r}=n,{x:a}=t,{filterSize:s,strides:o,pad:u,dimRoundingMode:c,dataFormat:l}=r,i=Yr(a.shape,s,o,1,u,c,l),p=e.makeOutput(i.outShape,a.dtype);return wd(e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(p.dataId).id,i.batchSize,i.inChannels,i.inDepth,i.inHeight,i.inWidth,i.outDepth,i.outHeight,i.outWidth,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.effectiveFilterDepth,i.effectiveFilterHeight,i.effectiveFilterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),p}const fT={kernelName:xu,backendName:"wasm",setupFunc:mT,kernelFunc:hT};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let _d;function gT(n){_d=n.wasm.cwrap("MaxPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function yT(n){const{inputs:t,backend:e,attrs:r}=n,{dy:a,input:s}=t,{filterSize:o,strides:u,pad:c,dimRoundingMode:l}=r,i=Yr(s.shape,o,u,1,c,l),p=e.makeOutput(s.shape,s.dtype);return _d(e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(p.dataId).id,i.batchSize,i.inChannels,i.inDepth,i.inHeight,i.inWidth,i.outDepth,i.outHeight,i.outWidth,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.effectiveFilterDepth,i.effectiveFilterHeight,i.effectiveFilterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),p}const bT={kernelName:hh,backendName:"wasm",setupFunc:gT,kernelFunc:yT};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Id;function wT(n){Id=n.wasm.cwrap("MaxPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function _T(n){const{inputs:t,backend:e,attrs:r}=n,{dy:a,input:s}=t,{filterSize:o,strides:u,pad:c,dimRoundingMode:l}=r,i=Wn(s.shape,o,u,1,c,l),p=e.makeOutput(s.shape,s.dtype);return Id(e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(p.dataId).id,i.batchSize,i.inChannels,i.inHeight,i.inWidth,i.outHeight,i.outWidth,i.strideHeight,i.strideWidth,i.dilationHeight,i.dilationWidth,i.effectiveFilterHeight,i.effectiveFilterWidth,i.padInfo.top,i.padInfo.left),p}const IT={kernelName:mh,backendName:"wasm",setupFunc:wT,kernelFunc:_T};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Nd;function NT(n){Nd=n.wasm.cwrap("MaxPoolWithArgmax",null,["number","number","number","number","boolean","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function ST(n){const{inputs:t,backend:e,attrs:r}=n,{x:a}=t,{filterSize:s,strides:o,pad:u,includeBatchInIndex:c}=r;w(a.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${a.shape.length}.`);const l=[1,1];w(xe(o,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${o} and dilations '${l}'`);const i=Wn(a.shape,s,o,[1,1],u),p=e.makeOutput(i.outShape,a.dtype),d=e.makeOutput(i.outShape,"int32");return Nd(e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(p.dataId).id,e.dataIdMap.get(d.dataId).id,it[a.dtype],c,i.batchSize,i.inChannels,i.inHeight,i.inWidth,i.outHeight,i.outWidth,i.strideHeight,i.strideWidth,i.dilationHeight,i.dilationWidth,i.effectiveFilterHeight,i.effectiveFilterWidth,i.padInfo.top,i.padInfo.left),[p,d]}const kT={kernelName:$u,backendName:"wasm",setupFunc:NT,kernelFunc:ST};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Sd;function vT(n){Sd=n.wasm.cwrap(Ia,null,["number, number, number"])}function TT(n){const{backend:t,inputs:e,attrs:r}=n,{axis:a,keepDims:s}=r,{x:o}=e,u=t.dataIdMap.get(o.dataId).id;let c=u,l=o;const{transposed:i,axes:p,originalAxes:d,inputWasTransposed:m}=Ze(o,a,t);let f=p;if(m){const T=t.dataIdMap.get(i.dataId).id;T!==u&&(l=i,c=T,f=jn(f.length,l.shape.length))}$e("mean",f,l.shape.length);const[g,y]=dn(l.shape,f),_=P(y);let S=l;l.dtype!=="float32"&&(S=Qe({backend:t,inputs:{x:l},attrs:{dtype:"float32"}}),c=t.dataIdMap.get(S.dataId).id);const I=t.makeOutput(g,"float32");if(P(l.shape)!==0){const T=t.dataIdMap.get(I.dataId).id;Sd(c,_,T)}if(m&&t.disposeData(i.dataId),s){const T=be(I.shape,d);I.shape=T}return l.dtype!=="float32"&&t.disposeData(S.dataId),I}const ET={kernelName:Ia,backendName:"wasm",setupFunc:vT,kernelFunc:TT};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let kd;function xT(n){kd=n.wasm.cwrap(Na,null,["number","number","number","number"])}function $T(n){const{backend:t,inputs:e,attrs:r}=n,{axis:a,keepDims:s}=r,{x:o}=e,u=t.dataIdMap.get(o.dataId).id;let c=u,l=o;const{transposed:i,axes:p,originalAxes:d,inputWasTransposed:m}=Ze(o,a,t);if(m){const I=t.dataIdMap.get(i.dataId).id;I!==u&&(l=i,c=I)}const f=l.shape.length;$e("min",p,f);const[g,y]=dn(l.shape,p),_=P(y),S=t.makeOutput(g,l.dtype);if(P(l.shape)!==0){const I=t.dataIdMap.get(S.dataId).id;kd(c,it[o.dtype],_,I)}if(m&&t.disposeData(i.dataId),s){const I=be(S.shape,d);S.shape=I}return S}const AT={kernelName:Na,backendName:"wasm",setupFunc:xT,kernelFunc:$T};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const DT=Tt(Au);/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var ci;(function(n){n[n.reflect=0]="reflect",n[n.symmetric=1]="symmetric"})(ci||(ci={}));let vd;function FT(n){vd=n.wasm.cwrap(Sa,null,["number","array","number","number","array","array","number","number"])}function OT(n){const{inputs:{x:t},backend:e,attrs:{paddings:r,mode:a}}=n,s=r.map((f,g)=>f[0]+t.shape[g]+f[1]),o=e.dataIdMap.get(t.dataId).id,u=e.makeOutput(s,t.dtype),c=e.dataIdMap.get(u.dataId).id,l=new Uint8Array(new Int32Array(t.shape).buffer),i=r.map(f=>f[0]),p=r.map(f=>f[1]),d=new Uint8Array(new Int32Array(i).buffer),m=new Uint8Array(new Int32Array(p).buffer);return vd(o,l,t.shape.length,it[t.dtype],d,m,ci[a],c),u}const CT={kernelName:Sa,backendName:"wasm",kernelFunc:OT,setupFunc:FT};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Td;function RT(n){Td=n.wasm.cwrap(La,null,["number","number","number","number"])}function Ed(n){const{backend:t,inputs:{logits:e},attrs:{dim:r}}=n,a=t.dataIdMap.get(e.dataId).id,s=t.makeOutput(e.shape,e.dtype),o=t.dataIdMap.get(s.dataId).id,u=e.shape[r],c=P(e.shape)/u;return P(s.shape)===0||Td(a,o,u,c),s}const MT={kernelName:La,backendName:"wasm",setupFunc:RT,kernelFunc:Ed};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let xd;function BT(n){xd=n.wasm.cwrap(ka,null,["number","number","number","number","number","number"])}function PT(n){const{inputs:t,backend:e,attrs:r}=n,{logits:a}=t,{numSamples:s,seed:o,normalized:u}=r;if(a.dtype!=="float32")throw new Error(`Tensor logits must have dtype float32, got ${a.dtype}`);const c=u?a:Ed({inputs:{logits:a},backend:e,attrs:{dim:a.shape.length-1}}),[l,i]=c.shape,p=e.makeOutput([l,s],"int32");return xd(e.dataIdMap.get(c.dataId).id,l,i,s,o,e.dataIdMap.get(p.dataId).id),u||e.disposeData(c.dataId),p}const LT={kernelName:ka,backendName:"wasm",setupFunc:BT,kernelFunc:PT};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const WT=Tt(Du);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const zT=Tt(Fu);/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const VT=at(Ou);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function li(n,t){const e=new Int32Array(n.wasm.HEAPU8.buffer,t,4),r=e[0],a=e[1],s=e[2],o=e[3];return n.wasm._free(t),{pSelectedIndices:r,selectedSize:a,pSelectedScores:s,pValidOutputs:o}}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let $d;function HT(n){$d=n.wasm.cwrap(va,"number",["number","number","number","number","number"])}function UT(n){const{backend:t,inputs:e,attrs:r}=n,{iouThreshold:a,maxOutputSize:s,scoreThreshold:o}=r,{boxes:u,scores:c}=e,l=t.dataIdMap.get(u.dataId).id,i=t.dataIdMap.get(c.dataId).id,p=$d(l,i,s,a,o),{pSelectedIndices:d,selectedSize:m,pSelectedScores:f,pValidOutputs:g}=li(t,p);return t.wasm._free(f),t.wasm._free(g),t.makeOutput([m],"int32",d)}const jT={kernelName:va,backendName:"wasm",setupFunc:HT,kernelFunc:UT};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Ad;function GT(n){Ad=n.wasm.cwrap(Ta,"number",["number","number","number","number","number","bool"])}function qT(n){const{backend:t,inputs:e,attrs:r}=n,{iouThreshold:a,maxOutputSize:s,scoreThreshold:o,padToMaxOutputSize:u}=r,{boxes:c,scores:l}=e,i=t.dataIdMap.get(c.dataId).id,p=t.dataIdMap.get(l.dataId).id,d=Ad(i,p,s,a,o,u),{pSelectedIndices:m,selectedSize:f,pSelectedScores:g,pValidOutputs:y}=li(t,d);t.wasm._free(g);const _=t.makeOutput([f],"int32",m),S=t.makeOutput([],"int32",y);return[_,S]}const KT={kernelName:Ta,backendName:"wasm",setupFunc:GT,kernelFunc:qT};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Dd;function XT(n){Dd=n.wasm.cwrap(Ea,"number",["number","number","number","number","number","number"])}function JT(n){const{backend:t,inputs:e,attrs:r}=n,{iouThreshold:a,maxOutputSize:s,scoreThreshold:o,softNmsSigma:u}=r,{boxes:c,scores:l}=e,i=t.dataIdMap.get(c.dataId).id,p=t.dataIdMap.get(l.dataId).id,d=Dd(i,p,s,a,o,u),{pSelectedIndices:m,selectedSize:f,pSelectedScores:g,pValidOutputs:y}=li(t,d);t.wasm._free(y);const _=t.makeOutput([f],"int32",m),S=t.makeOutput([f],"float32",g);return[_,S]}const YT={kernelName:Ea,backendName:"wasm",setupFunc:XT,kernelFunc:JT};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ZT=Tt(Cu,!1,"bool");/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Fd;function QT(n){Fd=n.wasm.cwrap(xa,null,["number","number","number","number","number"])}function tE(n){const{inputs:t,backend:e,attrs:r}=n,{indices:a}=t,{dtype:s,depth:o,onValue:u,offValue:c}=r,l=e.makeOutput([...a.shape,o],s),i=e.dataIdMap.get(l.dataId).id,d=e.dataIdMap.get(a.dataId).id;return Fd(d,o,u,c,i),l}const eE={kernelName:xa,backendName:"wasm",setupFunc:QT,kernelFunc:tE};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function nE(n){const{inputs:{x:t},backend:e}=n,r=e.makeOutput(t.shape,t.dtype);return e.typedArrayFromHeap(r).fill(1),r}const rE={kernelName:Ru,backendName:"wasm",kernelFunc:nE};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function sE(n){const{inputs:t,backend:e,attrs:r}=n,{axis:a}=r;if(t.length===1)return ui({inputs:{input:t[0]},backend:e,attrs:{dim:a}});const s=t[0].shape,o=t[0].dtype;t.forEach(i=>{te(s,i.shape,"All tensors passed to stack must have matching shapes"),w(o===i.dtype,()=>"All tensors passed to stack must have matching dtypes")});const u=[],c=t.map(i=>{const p=ui({inputs:{input:i},backend:e,attrs:{dim:a}});return u.push(p),p}),l=Hp({inputs:c,backend:e,attrs:{axis:a}});return u.forEach(i=>e.disposeData(i.dataId)),l}const aE={kernelName:Mu,backendName:"wasm",kernelFunc:sE};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Od;function oE(n){Od=n.wasm.cwrap($a,null,["number","array","number","number","array","array","number","number"])}function iE(n){const{inputs:{x:t},backend:e,attrs:{paddings:r,constantValue:a}}=n,s=r.map((g,y)=>g[0]+t.shape[y]+g[1]);if(P(t.shape)===0)return od({backend:e,attrs:{shape:s,value:a,dtype:t.dtype}});const o=e.dataIdMap.get(t.dataId).id,u=e.makeOutput(s,t.dtype),l=e.dataIdMap.get(u.dataId).id,i=new Uint8Array(new Int32Array(t.shape).buffer),p=r.map(g=>g[0]),d=r.map(g=>g[1]),m=new Uint8Array(new Int32Array(p).buffer),f=new Uint8Array(new Int32Array(d).buffer);return Od(o,i,t.shape.length,it[t.dtype],m,f,a,l),u}const Cd={kernelName:$a,backendName:"wasm",kernelFunc:iE,setupFunc:oE};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const uE=Tt(Bu);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Rd;function cE(n){Rd=n.wasm.cwrap(Aa,null,["number","number","number"])}function lE(n){const{inputs:t,backend:e}=n,{x:r,alpha:a}=t,s=e.dataIdMap.get(r.dataId).id,o=e.dataIdMap.get(a.dataId).id;let u=s;const c=r;let l=c;c.dtype!=="float32"&&(l=Qe({backend:e,inputs:{x:r},attrs:{dtype:"float32"}}),u=e.dataIdMap.get(l.dataId).id);const i=e.makeOutput(r.shape,"float32"),p=e.dataIdMap.get(i.dataId).id;return Rd(u,o,p),c.dtype!=="float32"&&e.disposeData(l.dataId),i}const pE={kernelName:Aa,backendName:"wasm",setupFunc:cE,kernelFunc:lE};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Md;function dE(n){Md=n.wasm.cwrap(Da,null,["number","number","number","number"])}function mE(n){const{backend:t,inputs:e,attrs:r}=n,{axis:a,keepDims:s}=r,{x:o}=e,u=t.dataIdMap.get(o.dataId).id;let c=u,l=o;const{transposed:i,axes:p,originalAxes:d,inputWasTransposed:m}=Ze(o,a,t);let f=p;if(m){const I=t.dataIdMap.get(i.dataId).id;I!==u&&(l=i,c=I,f=jn(f.length,l.shape.length))}$e("prod",f,l.shape.length);const[g,y]=dn(l.shape,f),_=P(y),S=t.makeOutput(g,l.dtype);if(P(l.shape)!==0){const I=t.dataIdMap.get(S.dataId).id;Md(c,_,it[S.dtype],I)}if(m&&t.disposeData(i.dataId),s){const I=be(S.shape,d);S.shape=I}return S}const hE={kernelName:Da,backendName:"wasm",setupFunc:dE,kernelFunc:mE};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const fE={kernelName:Pu,backendName:"wasm",kernelFunc:n=>{const{backend:t,attrs:e}=n,{start:r,stop:a,step:s,dtype:o}=e,u=zk(r,a,s,o),c=t.makeOutput([u.length],o);return t.typedArrayFromHeap(c).set(u),c}};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const gE=Tt(nu);/**
 * @license
 * Copyright 2022 The TensorFlow Authors. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const yE=at(Lu);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const bE=at(Wu);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const wE=at(Uu);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Bd;function _E(n){Bd=n.wasm.cwrap(Oa,null,["number","number","number","number","number","number","number","number","number","number"])}function IE(n){const{backend:t,inputs:e,attrs:r}=n,{images:a}=e,{alignCorners:s,halfPixelCenters:o,size:u}=r,[c,l]=u,[i,p,d,m]=a.shape,f=[i,c,l,m];let g=t.dataIdMap.get(a.dataId),y;g.dtype!=="float32"&&(y=Qe({backend:t,inputs:{x:a},attrs:{dtype:"float32"}}),g=t.dataIdMap.get(y.dataId));const _=g.id,S=t.makeOutput(f,"float32");if(P(a.shape)===0)return S;const I=t.dataIdMap.get(S.dataId).id;return Bd(_,i,p,d,m,c,l,s?1:0,o?1:0,I),y!=null&&t.disposeData(y.dataId),S}const NE={kernelName:Oa,backendName:"wasm",setupFunc:_E,kernelFunc:IE};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Pd;function SE(n){Pd=n.wasm.cwrap(Hu,null,["number","number","number","array","array","boolean"])}function kE(n){const{inputs:t,backend:e,attrs:r}=n,{images:a,dy:s}=t,{alignCorners:o}=r,u=e.makeOutput(a.shape,"float32");let c=e.dataIdMap.get(a.dataId),l;return c.dtype!=="float32"&&(l=Qe({backend:e,inputs:{x:a},attrs:{dtype:"float32"}}),c=e.dataIdMap.get(l.dataId)),Pd(e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(u.dataId).id,new Uint8Array(new Int32Array(a.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),o),l!=null&&e.disposeData(l.dataId),u}const vE={kernelName:Hu,backendName:"wasm",setupFunc:SE,kernelFunc:kE};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the 'License');
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an 'AS IS' BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Ld;function TE(n){Ld=n.wasm.cwrap(Fa,null,["number","number","number","number","number","number","number","number","number","number"])}function EE(n){const{backend:t,inputs:e,attrs:r}=n,{images:a}=e,{alignCorners:s,halfPixelCenters:o,size:u}=r,[c,l]=u,[i,p,d,m]=a.shape,f=[i,c,l,m],g=t.makeOutput(f,"float32");if(P(a.shape)===0)return g;let y=t.dataIdMap.get(a.dataId),_;y.dtype!=="float32"&&(_=Qe({backend:t,inputs:{x:a},attrs:{dtype:"float32"}}),y=t.dataIdMap.get(_.dataId));const S=y.id,I=t.dataIdMap.get(g.dataId).id;return Ld(S,i,p,d,m,c,l,s?1:0,o?1:0,I),_!=null&&t.disposeData(_.dataId),g}const xE={kernelName:Fa,backendName:"wasm",setupFunc:TE,kernelFunc:EE};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Wd;function $E(n){Wd=n.wasm.cwrap(Vu,null,["number","number","number","array","array","boolean"])}function AE(n){const{inputs:t,backend:e,attrs:r}=n,{images:a,dy:s}=t,{alignCorners:o}=r,u=e.makeOutput(a.shape,"float32");let c=e.dataIdMap.get(a.dataId),l;return c.dtype!=="float32"&&(l=Qe({backend:e,inputs:{x:a},attrs:{dtype:"float32"}}),c=e.dataIdMap.get(l.dataId)),Wd(e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(u.dataId).id,new Uint8Array(new Int32Array(a.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),o),l!=null&&e.disposeData(l.dataId),u}const DE={kernelName:Vu,backendName:"wasm",setupFunc:$E,kernelFunc:AE};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let zd;function FE(n){zd=n.wasm.cwrap(Ca,null,["number","array","number","array","number","number"])}function OE(n){const{inputs:t,backend:e,attrs:r}=n,{x:a}=t,{dims:s}=r,o=_e(s,a.shape);if(a.shape.length===0)return gs({inputs:{x:a},backend:e});const u=e.makeOutput(a.shape,a.dtype),c=e.dataIdMap.get(a.dataId).id,l=e.dataIdMap.get(u.dataId).id,i=new Uint8Array(new Int32Array(o).buffer),p=new Uint8Array(new Int32Array(a.shape).buffer);zd(c,i,o.length,p,a.shape.length,l);const d=Gt({inputs:{x:u},attrs:{shape:a.shape},backend:e});return e.disposeData(u.dataId),d}const CE={kernelName:Ca,backendName:"wasm",kernelFunc:OE,setupFunc:FE};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Vd;function RE(n){Vd=n.wasm.cwrap(Ga,null,["number","number","number","number","number","number","number","number","array","number","number"])}function ME(n){const{inputs:t,backend:e,attrs:r}=n,{image:a}=t,{radians:s,fillValue:o,center:u}=r,c=e.makeOutput(a.shape,a.dtype),l=e.dataIdMap.get(a.dataId).id,i=e.dataIdMap.get(c.dataId).id,[p,d,m,f]=a.shape,[g,y]=vN(u,d,m),_=o===0,S=255,I=typeof o=="number"?[o,o,o,_?0:S]:[...o,S],T=new Uint8Array(new Int32Array(I).buffer);return Vd(l,p,d,m,f,s,g,y,T,I.length,i),c}const BE={kernelName:Ga,backendName:"wasm",kernelFunc:ME,setupFunc:RE};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const PE=at(ju);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const LE=at(Gu);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Hd;function WE(n){Hd=n.wasm.cwrap(Ra,null,["number","number","number","number","number","number","array","number","number"])}function zE(n){const{backend:t,inputs:e,attrs:r}=n,{indices:a,updates:s}=e,{shape:o}=r,u=t.makeOutput(o,s.dtype);if(P(o)===0)return u;const{sliceRank:c,numUpdates:l,sliceSize:i,strides:p,outputSize:d}=Co(s,a,o),f=t.dataIdMap.get(a.dataId).id,y=t.dataIdMap.get(s.dataId).id,_=new Uint8Array(new Int32Array(p).buffer),S=t.dataIdMap.get(u.dataId).id;return Hd(f,y,it[s.dtype],c,l,i,_,d,S),u}const VE={kernelName:Ra,backendName:"wasm",setupFunc:WE,kernelFunc:zE};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Ud;function HE(n){Ud=n.wasm.cwrap(Ba,null,["number","number","number","number","number","number","bool","number"])}function UE(n){const{inputs:t,backend:e,attrs:r}=n,{sortedSequence:a,values:s}=t,{side:o}=r;if(a.dtype!==s.dtype)throw new Error(`SearchSorted error: sorted_sequence must have the same dtype as values. Got ${a.dtype} and ${s.dtype}`);const u=e.makeOutput(s.shape,"int32");function c(l){return e.dataIdMap.get(l.dataId).id}return Ud(c(a),c(s),a.shape[0],a.shape[1],s.shape[1],it[a.dtype],o==="left",c(u)),u}const jE={kernelName:Ba,backendName:"wasm",setupFunc:HE,kernelFunc:UE};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let jd;function GE(n){jd=n.wasm.cwrap("SelectV2",null,["number","number","number","number","number"])}function qE(n){const{inputs:t,backend:e}=n,{condition:r,t:a,e:s}=t,o=e.dataIdMap.get(r.dataId).id,u=e.dataIdMap.get(a.dataId).id,c=e.dataIdMap.get(s.dataId).id,l=e.makeOutput(a.shape,a.dtype),i=e.dataIdMap.get(l.dataId).id,p=r.shape.length,d=a.shape.length,m=p===0||p>1||d===1?1:P(a.shape.slice(1));return jd(o,u,c,m,i),l}const KE={kernelName:qu,backendName:"wasm",kernelFunc:qE,setupFunc:GE};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const XE=at(Ku);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Gd;function JE(n){Gd=n.wasm.cwrap(Qu,null,["number","number"])}function YE(n){const{backend:t,inputs:{x:e}}=n,r=t.dataIdMap.get(e.dataId).id,a=t.makeOutput(e.shape,e.dtype),s=t.dataIdMap.get(a.dataId).id;return P(a.shape)===0||Gd(r,s),a}const ZE={kernelName:"Sigmoid",backendName:"wasm",setupFunc:JE,kernelFunc:YE};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const QE=at(Zu);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const tx=at(Ju);/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ex=at(Yu);/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const nx=at(tc);/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function rx(n){const{inputs:t,backend:e,attrs:r}=n,{x:a}=t,{blockShape:s,paddings:o}=r,u=P(s),c=[[0,0]];c.push(...o);for(let A=1+s.length;A<a.shape.length;++A)c.push([0,0]);const l=Cd.kernelFunc({inputs:{x:a},backend:e,attrs:{paddings:c,constantValue:0}}),i=pp(l.shape,s,u,!1),p=dp(i.length,s.length,!1),d=mp(l.shape,s,u,!1),g=Gt({inputs:{x:l},backend:e,attrs:{shape:i}}),S=Ye({inputs:{x:g},backend:e,attrs:{perm:p}}),x=Gt({inputs:{x:S},backend:e,attrs:{shape:d}});return e.disposeData(l.dataId),e.disposeData(g.dataId),e.disposeData(S.dataId),x}const sx={kernelName:nc,backendName:"wasm",kernelFunc:rx};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let qd;function ax(n){qd=n.wasm.cwrap("SparseFillEmptyRows","number",["number","number","number","number","number","number","number","number","number","number","number","number"])}function ox(n){const{backend:t,inputs:e}=n,{indices:r,values:a,denseShape:s,defaultValue:o}=e,u=r.shape[0],c=r.shape[1],l=t.readSync(s.dataId)[0],i=[u+l,c],p=t.dataIdMap.get(r.dataId).id,d=t.dataIdMap.get(a.dataId).id,m=t.dataIdMap.get(o.dataId).id,f=t.makeOutput(i,r.dtype),g=t.dataIdMap.get(f.dataId).id,y=t.makeOutput(i.slice(0,1),a.dtype),_=t.dataIdMap.get(y.dataId).id,S=t.makeOutput([l],"bool"),I=t.dataIdMap.get(S.dataId).id,T=t.makeOutput([u],r.dtype),x=t.dataIdMap.get(T.dataId).id,A=t.makeOutput([4],"int32"),F=t.dataIdMap.get(A.dataId).id,C=qd(p,d,it[a.dtype],u,l,c,m,g,_,I,x,F),M=t.readSync(A.dataId);let B;switch(M[0]){case 1:{B=$N(M[1]);break}case 2:{B=AN(M[1],M[2]);break}case 3:B=DN(M[1],M[2],M[3]);break;default:B=""}if(t.disposeData(A.dataId),B)throw t.disposeData(f.dataId),t.disposeData(y.dataId),t.disposeData(S.dataId),t.disposeData(T.dataId),new Error(B);let V=f,j=y;return C!==i[0]&&(V=Sn({inputs:{x:f},attrs:{begin:0,size:[C,c]},backend:t}),j=Sn({inputs:{x:y},attrs:{begin:0,size:C},backend:t}),t.disposeData(f.dataId),t.disposeData(y.dataId)),[V,j,S,T]}const ix={kernelName:sc,backendName:"wasm",setupFunc:ax,kernelFunc:ox};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Kd;function ux(n){Kd=n.wasm.cwrap(Wa,null,["number","number","number","number","number","number","number"])}function cx(n){const{backend:t,inputs:e}=n,{inputIndices:r,inputShape:a,newShape:s}=e;if(r.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${r.shape}`);if(a.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${a.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);const o=t.dataIdMap.get(r.dataId).id,u=t.dataIdMap.get(a.dataId).id,c=t.dataIdMap.get(s.dataId).id,l=r.shape[0],i=P(s.shape),p=t.makeOutput([l,i],r.dtype),d=t.dataIdMap.get(p.dataId).id,m=t.makeOutput([i],s.dtype),f=t.dataIdMap.get(m.dataId).id,g=t.makeOutput([3],"int32"),y=t.dataIdMap.get(g.dataId).id;Kd(o,u,c,l,d,f,y);const _=t.readSync(g.dataId);let S;switch(_[0]){case 0:{S=FN(_[1],_[2]);break}case 1:{S=ON(_[1],_[2]);break}case 2:S=CN();break;case 3:{const I=Array.from(t.readSync(a.dataId)),T=Array.from(t.readSync(m.dataId));S=RN(I,T);break}case 4:{const I=Array.from(t.readSync(a.dataId)),T=Array.from(t.readSync(m.dataId));S=MN(I,T);break}default:S=""}if(t.disposeData(g.dataId),S)throw t.disposeData(p.dataId),t.disposeData(m.dataId),new Error(S);return[p,m]}const lx={kernelName:Wa,backendName:"wasm",setupFunc:ux,kernelFunc:cx};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Xd;function Jd(n){Xd=n.wasm.cwrap("SparseSegmentReduction",null,["number","number","number","number","number","number","number","number","number"])}function Yd(n,t){const{backend:e,inputs:r}=n,{data:a,indices:s,segmentIds:o}=r,u=s.shape[0],c=e.readSync(o.dataId,u-1,u)[0],i=u>0?c+1:0;if(i<0)throw new Error(hp());const p=a.shape.slice();p[0]=i;const d=e.dataIdMap.get(a.dataId).id,m=e.dataIdMap.get(s.dataId).id,f=e.dataIdMap.get(o.dataId).id,g=e.makeOutput(p,a.dtype),y=e.dataIdMap.get(g.dataId).id,_=e.makeOutput([4],"int32"),S=e.dataIdMap.get(_.dataId).id;Xd(d,it[a.dtype],a.shape[0],m,f,y,S,t,0);const I=e.readSync(_.dataId);let T;switch(I[0]){case 0:{T=hp();break}case 1:{T=BN();break}case 2:T=PN(I[1],I[2]);break;case 3:T=LN(I[1],I[2],I[3]);break;default:T=""}if(e.disposeData(_.dataId),T)throw e.disposeData(g.dataId),new Error(T);return g}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function px(n){return Yd(n,!0)}const dx={kernelName:ac,backendName:"wasm",setupFunc:Jd,kernelFunc:px};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function mx(n){return Yd(n,!1)}const hx={kernelName:oc,backendName:"wasm",setupFunc:Jd,kernelFunc:mx};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Zd;function fx(n){Zd=n.wasm.cwrap(za,null,["number","number","number","number","number","number","number","number","array","number","number"])}function gx(n){const{backend:t,inputs:e,attrs:r}=n,{sparseIndices:a,sparseValues:s,defaultValue:o}=e,{outputShape:u}=r,c=t.makeOutput(u,o.dtype);if(P(u)===0)return c;const{sliceRank:l,numUpdates:i,sliceSize:p,strides:d,outputSize:m}=Co(s,a,u),f=t.dataIdMap.get(a.dataId).id,g=t.dataIdMap.get(s.dataId).id,y=t.dataIdMap.get(o.dataId).id,_=new Uint8Array(new Int32Array(d).buffer),S=t.dataIdMap.get(c.dataId).id;return Zd(f,g,s.shape.length,y,it[o.dtype],l,i,p,_,m,S),c}const yx={kernelName:za,backendName:"wasm",setupFunc:fx,kernelFunc:gx};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function bx(n){const{inputs:t,attrs:e,backend:r}=n,{x:a}=t,{numOrSizeSplits:s,axis:o}=e,u=_e(o,a.shape)[0],c=xN(a,s,u),l=new Array(a.shape.length).fill(0),i=a.shape.slice();return c.map(p=>{const d=[...i];d[u]=p;const m=Sn({inputs:{x:a},attrs:{begin:l,size:d},backend:r});return l[u]+=p,m})}const wx={kernelName:rc,backendName:"wasm",kernelFunc:bx};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const _x=at(ec);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ix=at(wh);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Nx=Tt(ic);/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Qd;function Sx(n){Qd=n.wasm.cwrap(ja,null,["number","number","number","number"])}function kx(n){const{backend:t,inputs:e,attrs:r}=n,{alpha:a}=r,{x:s}=e,o=t.dataIdMap.get(s.dataId).id,u=t.makeOutput(s.shape,s.dtype),c=t.dataIdMap.get(u.dataId).id;return Qd(o,a,it[s.dtype],c),u}const vx={kernelName:ja,backendName:"wasm",setupFunc:Sx,kernelFunc:kx};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let tm;function Tx(n){tm=n.wasm.cwrap(Va,null,["number","array","number","array","array","array","array","array","number","number"])}function Ex(n){const{backend:t,inputs:e,attrs:r}=n,{x:a}=e,{begin:s,end:o,strides:u,beginMask:c,endMask:l,ellipsisMask:i,newAxisMask:p,shrinkAxisMask:d}=r,{finalShapeSparse:m,finalShape:f,isIdentity:g,sliceDim0:y,isSimpleSlice:_,begin:S,end:I,strides:T}=NN(a.shape,s,o,u,c,l,i,p,d);let x;if(g)x=Gt({inputs:{x:a},backend:t,attrs:{shape:f}});else if(y||_){w(a.shape.length>=1,()=>`Input must have rank at least 1, got: ${a.shape.length}`);const A=_N(S,I,T),F=Sn({inputs:{x:a},backend:t,attrs:{begin:S,size:A}});x=Gt({inputs:{x:F},backend:t,attrs:{shape:f}}),t.disposeData(F.dataId)}else{const A=t.makeOutput(m,"float32"),F=t.dataIdMap.get(a.dataId).id,C=new Uint8Array(new Int32Array($t(a.shape)).buffer),M=new Uint8Array(new Int32Array(S).buffer),B=new Uint8Array(new Int32Array(I).buffer),V=new Uint8Array(new Int32Array(T).buffer),j=new Uint8Array(new Int32Array(m).buffer),q=new Uint8Array(new Int32Array($t(m)).buffer),et=t.dataIdMap.get(A.dataId).id;tm(F,C,a.shape.length,M,B,V,j,q,m.length,et),x=Gt({inputs:{x:A},backend:t,attrs:{shape:f}}),t.disposeData(A.dataId)}return x}const xx={kernelName:Va,backendName:"wasm",setupFunc:Tx,kernelFunc:Ex};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function $x(n){const{backend:t,inputs:e,attrs:r}=n,{data:a,dataSplits:s}=e,{separator:o,nGramWidths:u,leftPad:c,rightPad:l,padWidth:i,preserveShortSequences:p}=r,d=t.readSync(a.dataId),m=t.readSync(s.dataId),[f,g]=Hk(d,m,o,u,c,l,i,p),y=t.makeOutput([f.length],"string"),_=t.dataIdMap.get(y.dataId);_.stringBytes=f;const S=t.makeOutput(s.shape,"int32");return t.typedArrayFromHeap(S).set(g),[y,S]}const Ax={kernelName:uc,backendName:"wasm",kernelFunc:$x};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Dx(n){const{backend:t,inputs:e,attrs:r}=n,{input:a,delimiter:s}=e,{skipEmpty:o}=r,u=t.readSync(a.dataId),c=t.readSync(s.dataId),[l,i,p]=jk(u,c[0],o),d=i.length,m=t.makeOutput([d,2],"int32");t.typedArrayFromHeap(m).set(l);const g=t.makeOutput([d],"string"),y=t.dataIdMap.get(g.dataId);y.stringBytes=i;const _=t.makeOutput([2],"int32");return t.typedArrayFromHeap(_).set(p),[m,g,_]}const Fx={kernelName:cc,backendName:"wasm",kernelFunc:Dx};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ox(n){const{backend:t,inputs:e,attrs:r}=n,{input:a}=e,{numBuckets:s}=r,o=t.readSync(a.dataId),u=Gk(o,s),c=t.makeOutput(a.shape,"int32");return t.typedArrayFromHeap(c).set(u),c}const Cx={kernelName:lc,backendName:"wasm",kernelFunc:Ox};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Rx=Tt(pc);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let em;function Mx(n){em=n.wasm.cwrap(Pa,null,["number","number","number","number"])}function Bx(n){const{backend:t,inputs:e,attrs:r}=n,{axis:a,keepDims:s}=r,{x:o}=e,u=t.dataIdMap.get(o.dataId).id;let c=u,l=o;const{transposed:i,axes:p,originalAxes:d,inputWasTransposed:m}=Ze(o,a,t);let f=p;if(m){const I=t.dataIdMap.get(i.dataId).id;I!==u&&(l=i,c=I,f=jn(f.length,l.shape.length))}$e("sum",f,l.shape.length);const[g,y]=dn(l.shape,f),_=P(y),S=t.makeOutput(g,l.dtype);if(P(l.shape)!==0){const I=t.dataIdMap.get(S.dataId).id;em(c,_,it[S.dtype],I)}if(m&&t.disposeData(i.dataId),s){const I=be(S.shape,d);S.shape=I}return S}const Px={kernelName:Pa,backendName:"wasm",setupFunc:Mx,kernelFunc:Bx};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Lx=at(dc);/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Wx=at(mc);/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let nm;function zx(n){nm=n.wasm.cwrap(Ma,null,["number","number","number","number","number","number","array","number","number","number"])}function Vx(n){const{backend:t,inputs:e,attrs:r}=n,{tensor:a,indices:s,updates:o}=e,u=t.makeOutput(a.shape,a.dtype);if(P(a.shape)===0)return u;const{sliceRank:c,numUpdates:l,sliceSize:i,strides:p,outputSize:d}=Co(o,s,a.shape),f=t.dataIdMap.get(s.dataId).id,y=t.dataIdMap.get(o.dataId).id,S=t.dataIdMap.get(a.dataId).id,I=new Uint8Array(new Int32Array(p).buffer),T=t.dataIdMap.get(u.dataId).id;return nm(f,y,it[o.dtype],c,l,i,I,d,T,S),u}const Hx={kernelName:Ma,backendName:"wasm",setupFunc:zx,kernelFunc:Vx};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let rm;function Ux(n){rm=n.wasm.cwrap(Lr,null,["number","array","number","array","number","number"])}function jx(n){const{inputs:t,backend:e,attrs:r}=n,{x:a}=t,s=e.dataIdMap.get(a.dataId).id,{reps:o}=r,u=new Array(a.shape.length);for(let d=0;d<u.length;d++)u[d]=a.shape[d]*o[d];const c=new Uint8Array(new Int32Array(a.shape).buffer),l=new Uint8Array(new Int32Array(u).buffer),i=e.makeOutput(u,a.dtype),p=e.dataIdMap.get(i.dataId).id;return rm(s,c,a.shape.length,l,u.length,it[i.dtype],p),i}const Gx={kernelName:Lr,backendName:"wasm",setupFunc:Ux,kernelFunc:jx};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let sm;function qx(n){sm=n.wasm.cwrap(Ha,null,["number","array","number","number","number","bool","number","number"])}const Kx={kernelName:Ha,backendName:"wasm",setupFunc:qx,kernelFunc:({inputs:n,backend:t,attrs:e})=>{const{x:r}=n,{k:a,sorted:s}=e,o=t.dataIdMap.get(r.dataId).id,u=new Uint8Array(new Int32Array(r.shape).buffer),c=r.shape.slice();c[c.length-1]=a;const l=t.makeOutput(c,r.dtype),i=t.dataIdMap.get(l.dataId).id,p=t.makeOutput(c,"int32"),d=t.dataIdMap.get(p.dataId).id;return sm(o,u,r.shape.length,it[r.dtype],a,s,i,d),[l,p]}};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let am;function Xx(n){am=n.wasm.cwrap(Ua,null,["number","number","bool","number","number","number","number","number","number","array","number","array","number","number","number","number","number"])}function Jx(n){const{backend:t,inputs:e,attrs:r}=n,{image:a,transforms:s}=e,{interpolation:o,fillMode:u,fillValue:c,outputShape:l}=r,[i,p,d,m]=a.shape,[f,g]=l??[p,d],y=[i,f,g,m],_=new Uint8Array(new Int32Array($t(a.shape)).buffer),S=new Uint8Array(new Int32Array($t(y)).buffer),I=t.makeOutput(y,a.dtype),T=t.dataIdMap.get(I.dataId).id,A=t.dataIdMap.get(a.dataId).id,C=t.dataIdMap.get(s.dataId).id,M=o==="nearest"?1:2;let B;switch(u){case"constant":B=1;break;case"reflect":B=2;break;case"wrap":B=3;break;case"nearest":B=4;break;default:B=1;break}return am(A,C,s.shape[0]>1,i,f,g,m,d,p,_,a.shape.length-1,S,y.length-1,M,B,c,T),I}const Yx={kernelName:Ua,backendName:"wasm",setupFunc:Xx,kernelFunc:Jx};/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Zx(n){const{inputs:t,attrs:e,backend:r}=n,{axis:a}=e,{x:s}=t,{outputValues:o,outputShape:u,indices:c}=qk(r.readSync(s.dataId),a,s.shape,s.dtype);return[r.makeOutput(u,s.dtype,void 0,o),r.makeOutput([c.length],"int32",void 0,c)]}const Qx={kernelName:hc,backendName:"wasm",kernelFunc:Zx};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function t$(n){const{inputs:t,backend:e,attrs:r}=n,{value:a}=t;let{axis:s}=r;s<0&&(s+=a.shape.length);const o=a.shape[s],u=a.shape.length,c=new Array(u-1);let l=0;for(let m=0;m<u;m++)m!==s&&(c[l++]=a.shape[m]);const i=new Array(o),p=new Array(u).fill(0),d=a.shape.slice();d[s]=1;for(let m=0;m<i.length;m++)p[s]=m,i[m]=Sn({inputs:{x:a},attrs:{begin:p,size:d},backend:e});return i.map(({dataId:m,dtype:f})=>({dataId:m,dtype:f,shape:c}))}const e$={kernelName:fc,backendName:"wasm",kernelFunc:t$};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function n$(n){const{inputs:{x:t},backend:e}=n,r=e.makeOutput(t.shape,t.dtype);return e.typedArrayFromHeap(r).fill(0),r}const r$={kernelName:gc,backendName:"wasm",kernelFunc:n$};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const s$=[ZS,QS,tk,ek,nk,ak,mk,gk,yk,bk,wk,_k,Ik,Nk,Sk,Tk,Rk,$k,Fk,Lk,Qk,nv,rv,av,ov,iv,lv,pv,hv,yv,_v,Sv,Tv,Ev,xv,Dv,Cv,Bv,Wv,Hv,Gv,Xv,Zv,e2,s2,a2,u2,c2,l2,p2,d2,m2,h2,y2,b2,w2,N2,v2,x2,D2,C2,R2,M2,ok,B2,P2,L2,V2,H2,U2,q2,X2,K2,J2,Y2,Z2,Q2,nT,aT,uT,cT,dT,fT,bT,IT,kT,ET,AT,DT,CT,LT,WT,zT,VT,jT,KT,YT,ZT,eE,rE,aE,Cd,uE,pE,hE,fE,gE,yE,bE,wE,Mk,NE,vE,xE,DE,CE,BE,PE,LE,VE,jE,KE,XE,ZE,QE,tx,ex,Yk,MT,nx,sx,ix,lx,dx,hx,yx,wx,_x,Ix,Nx,vx,xx,Ax,Fx,Cx,Rx,Px,Lx,Wx,Hx,Gx,Kx,Yx,lk,Qx,e$,r$];for(const n of s$)Sh(n);/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const pi=Z();pi.registerFlag("WASM_HAS_SIMD_SUPPORT",async()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,9,1,7,0,65,0,253,15,26,11]))}catch{return!1}}),pi.registerFlag("WASM_HAS_MULTITHREAD_SUPPORT",async()=>{if(pi.get("IS_NODE"))return!1;try{return new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}});var om={exports:{}};(function(n,t){var e=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),function(a){a=a||{};function s(){return st.buffer!=kt&&Se(st.buffer),tn}function o(){return st.buffer!=kt&&Se(st.buffer),_s}function u(){return st.buffer!=kt&&Se(st.buffer),Is}function c(){return st.buffer!=kt&&Se(st.buffer),kn}function l(){return st.buffer!=kt&&Se(st.buffer),Ns}var i=typeof a<"u"?a:{},p,d;i.ready=new Promise(function(N,E){p=N,d=E});var m;typeof process<"u"&&process.listeners&&(m={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var f=Object.assign({},i),g=(N,E)=>{throw E},y=typeof window=="object",_=typeof importScripts=="function",S=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",I=i.ENVIRONMENT_IS_PTHREAD||!1,T="";function x(N){return i.locateFile?i.locateFile(N,T):T+N}var A,F,C;function M(N){if(N instanceof Pe)return;J("exiting due to exception: "+N)}if(S){var B=Je,V=Je;_?T=V.dirname(T)+"/":T=__dirname+"/",A=(E,R)=>(E=Qn(E)?new URL(E):V.normalize(E),B.readFileSync(E,R?void 0:"utf8")),C=E=>{var R=A(E,!0);return R.buffer||(R=new Uint8Array(R)),R},F=(E,R,K)=>{E=Qn(E)?new URL(E):V.normalize(E),B.readFile(E,function(Y,tt){Y?K(Y):R(tt.buffer)})},process.argv.length>1&&process.argv[1].replace(/\\/g,"/"),process.argv.slice(2),process.on("uncaughtException",function(E){if(!(E instanceof Pe))throw E}),process.on("unhandledRejection",function(E){throw E}),g=(E,R)=>{if(Zn())throw process.exitCode=E,R;M(R),process.exit(E)},i.inspect=function(){return"[Emscripten Module object]"};let N;try{N=Je}catch(E){throw console.error('The "worker_threads" module is not supported in this node.js build - perhaps a newer version is needed?'),E}ve.Worker=N.Worker}else(y||_)&&(_?T=self.location.href:typeof document<"u"&&document.currentScript&&(T=document.currentScript.src),typeof r<"u"&&r&&(T=r),T.indexOf("blob:")!==0?T=T.substr(0,T.replace(/[?#].*/,"").lastIndexOf("/")+1):T="",S||(A=N=>{var E=new XMLHttpRequest;return E.open("GET",N,!1),E.send(null),E.responseText},_&&(C=N=>{var E=new XMLHttpRequest;return E.open("GET",N,!1),E.responseType="arraybuffer",E.send(null),new Uint8Array(E.response)}),F=(N,E,R)=>{var K=new XMLHttpRequest;K.open("GET",N,!0),K.responseType="arraybuffer",K.onload=()=>{if(K.status==200||K.status==0&&K.response){E(K.response);return}R()},K.onerror=R,K.send(null)}));S&&typeof performance>"u"&&(ve.performance=Je.performance);var j=console.log.bind(console),q=console.warn.bind(console);S&&(j=N=>B.writeSync(1,N+`
`),q=N=>B.writeSync(2,N+`
`));var et=i.print||j,J=i.printErr||q;Object.assign(i,f),f=null,i.arguments&&i.arguments,i.thisProgram&&i.thisProgram,i.quit&&(g=i.quit);var ut;i.wasmBinary&&(ut=i.wasmBinary);var St=i.noExitRuntime||!0;typeof WebAssembly!="object"&&En("no native wasm support detected");var st,Ot,zt=!1,Zt;function Me(N,E){N||En(E)}var Ct=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function Jn(N,E,R){E>>>=0;for(var K=E+R,Y=E;N[Y]&&!(Y>=K);)++Y;if(Y-E>16&&N.buffer&&Ct)return Ct.decode(N.buffer instanceof SharedArrayBuffer?N.slice(E,Y):N.subarray(E,Y));for(var tt="";E<Y;){var H=N[E++];if(!(H&128)){tt+=String.fromCharCode(H);continue}var U=N[E++]&63;if((H&224)==192){tt+=String.fromCharCode((H&31)<<6|U);continue}var _t=N[E++]&63;if((H&240)==224?H=(H&15)<<12|U<<6|_t:H=(H&7)<<18|U<<12|_t<<6|N[E++]&63,H<65536)tt+=String.fromCharCode(H);else{var ae=H-65536;tt+=String.fromCharCode(55296|ae>>10,56320|ae&1023)}}return tt}function Yn(N,E){return N>>>=0,N?Jn(o(),N,E):""}function Dr(N,E,R,K){if(R>>>=0,!(K>0))return 0;for(var Y=R,tt=R+K-1,H=0;H<N.length;++H){var U=N.charCodeAt(H);if(U>=55296&&U<=57343){var _t=N.charCodeAt(++H);U=65536+((U&1023)<<10)|_t&1023}if(U<=127){if(R>=tt)break;E[R++>>>0]=U}else if(U<=2047){if(R+1>=tt)break;E[R++>>>0]=192|U>>6,E[R++>>>0]=128|U&63}else if(U<=65535){if(R+2>=tt)break;E[R++>>>0]=224|U>>12,E[R++>>>0]=128|U>>6&63,E[R++>>>0]=128|U&63}else{if(R+3>=tt)break;E[R++>>>0]=240|U>>18,E[R++>>>0]=128|U>>12&63,E[R++>>>0]=128|U>>6&63,E[R++>>>0]=128|U&63}}return E[R>>>0]=0,R-Y}function Fr(N,E,R){return Dr(N,o(),E,R)}var kt,tn,_s,Is,kn,Ns;I&&(kt=i.buffer);function Se(N){kt=N,i.HEAP8=tn=new Int8Array(N),i.HEAP16=new Int16Array(N),i.HEAP32=Is=new Int32Array(N),i.HEAPU8=_s=new Uint8Array(N),i.HEAPU16=new Uint16Array(N),i.HEAPU32=kn=new Uint32Array(N),i.HEAPF32=new Float32Array(N),i.HEAPF64=Ns=new Float64Array(N)}var vn=i.INITIAL_MEMORY||16777216;if(I)st=i.wasmMemory,kt=i.buffer;else if(i.wasmMemory)st=i.wasmMemory;else if(st=new WebAssembly.Memory({initial:vn/65536,maximum:65536,shared:!0}),!(st.buffer instanceof SharedArrayBuffer))throw J("requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag"),S&&J("(on node you may need: --experimental-wasm-threads --experimental-wasm-bulk-memory and/or recent version)"),Error("bad memory");st&&(kt=st.buffer),vn=kt.byteLength,Se(kt);var Rt,Or=[],Ss=[],ks=[];function Zn(){return St}function Cr(){if(i.preRun)for(typeof i.preRun=="function"&&(i.preRun=[i.preRun]);i.preRun.length;)hi(i.preRun.shift());mt(Or)}function vs(){I||mt(Ss)}function Ts(){if(!I){if(i.postRun)for(typeof i.postRun=="function"&&(i.postRun=[i.postRun]);i.postRun.length;)gi(i.postRun.shift());mt(ks)}}function hi(N){Or.unshift(N)}function fi(N){Ss.unshift(N)}function gi(N){ks.unshift(N)}var Be=0,Tn=null;function yi(N){Be++,i.monitorRunDependencies&&i.monitorRunDependencies(Be)}function bi(N){if(Be--,i.monitorRunDependencies&&i.monitorRunDependencies(Be),Be==0&&Tn){var E=Tn;Tn=null,E()}}function En(N){i.onAbort&&i.onAbort(N),N="Aborted("+N+")",J(N),zt=!0,Zt=1,N+=". Build with -sASSERTIONS for more info.";var E=new WebAssembly.RuntimeError(N);throw d(E),E}var wi="data:application/octet-stream;base64,";function Rr(N){return N.startsWith(wi)}function Qn(N){return N.startsWith("file://")}var Vt;Vt="tfjs-backend-wasm-threaded-simd.wasm",Rr(Vt)||(Vt=x(Vt));function Es(N){try{if(N==Vt&&ut)return new Uint8Array(ut);if(C)return C(N);throw"both async and sync fetching of the wasm failed"}catch(E){En(E)}}function xs(){if(!ut&&(y||_)){if(typeof fetch=="function"&&!Qn(Vt))return fetch(Vt,{credentials:"same-origin"}).then(function(N){if(!N.ok)throw"failed to load wasm binary file at '"+Vt+"'";return N.arrayBuffer()}).catch(function(){return Es(Vt)});if(F)return new Promise(function(N,E){F(Vt,function(R){N(new Uint8Array(R))},E)})}return Promise.resolve().then(function(){return Es(Vt)})}function $s(){var N={env:xm,wasi_snapshot_preview1:xm};function E(H,U){var _t=H.exports;if(i.asm=_t,Le(i.asm._emscripten_tls_init),Rt=i.asm.__indirect_function_table,fi(i.asm.__wasm_call_ctors),Ot=U,!I){var ae=z.unusedWorkers.length;z.unusedWorkers.forEach(function(We){z.loadWasmModuleToWorker(We,function(){--ae||bi()})})}}I||yi();function R(H){E(H.instance,H.module)}function K(H){return xs().then(function(U){return WebAssembly.instantiate(U,N)}).then(function(U){return U}).then(H,function(U){J("failed to asynchronously prepare wasm: "+U),En(U)})}function Y(){return!ut&&typeof WebAssembly.instantiateStreaming=="function"&&!Rr(Vt)&&!Qn(Vt)&&!S&&typeof fetch=="function"?fetch(Vt,{credentials:"same-origin"}).then(function(H){var U=WebAssembly.instantiateStreaming(H,N);return U.then(R,function(_t){return J("wasm streaming compile failed: "+_t),J("falling back to ArrayBuffer instantiation"),K(R)})}):K(R)}if(i.instantiateWasm)try{var tt=i.instantiateWasm(N,E);return tt}catch(H){J("Module.instantiateWasm callback failed with error: "+H),d(H)}return Y().catch(d),{}}var As={};function Pe(N){this.name="ExitStatus",this.message="Program terminated with exit("+N+")",this.status=N}function tr(N){var E=z.pthreads[N];delete z.pthreads[N],E.terminate(),Si(N),z.runningWorkers.splice(z.runningWorkers.indexOf(E),1),E.pthread_ptr=0}function Ds(N){var E=z.pthreads[N];E.postMessage({cmd:"cancel"})}function xn(N){var E=z.pthreads[N];Me(E),z.returnWorkerToPool(E)}function $n(N){var E=z.getNewWorker();if(!E)return 6;z.runningWorkers.push(E),z.pthreads[N.pthread_ptr]=E,E.pthread_ptr=N.pthread_ptr;var R={cmd:"run",start_routine:N.startRoutine,arg:N.arg,pthread_ptr:N.pthread_ptr};return E.runPthread=()=>{S&&E.ref(),E.postMessage(R,N.transferList),delete E.runPthread},E.loaded&&E.runPthread(),0}function Fs(N){if(I)return er(1,1,N);Zt=N,Zn()||(z.terminateAllThreads(),i.onExit&&i.onExit(N),zt=!0),g(N,new Pe(N))}function $(N,E){if(Zt=N,!E&&I)throw nt(N),"unwind";Fs(N)}var O=$;function G(N){if(N instanceof Pe||N=="unwind")return Zt;g(1,N)}var z={unusedWorkers:[],runningWorkers:[],tlsInitFunctions:[],pthreads:{},init:function(){I?z.initWorker():z.initMainThread()},initMainThread:function(){for(var N=8;N--;)z.allocateUnusedWorker()},initWorker:function(){St=!1},setExitStatus:function(N){Zt=N},terminateAllThreads:function(){for(var N of Object.values(z.pthreads))z.returnWorkerToPool(N);for(var N of z.unusedWorkers)N.terminate();z.unusedWorkers=[]},returnWorkerToPool:function(N){var E=N.pthread_ptr;delete z.pthreads[E],z.unusedWorkers.push(N),z.runningWorkers.splice(z.runningWorkers.indexOf(N),1),N.pthread_ptr=0,S&&N.unref(),Si(E)},receiveObjectTransfer:function(N){},threadInitTLS:function(){z.tlsInitFunctions.forEach(N=>N())},loadWasmModuleToWorker:function(N,E){N.onmessage=tt=>{var H=tt.data,U=H.cmd;if(N.pthread_ptr&&(z.currentProxiedOperationCallerThread=N.pthread_ptr),H.targetThread&&H.targetThread!=Ms()){var _t=z.pthreads[H.targetThread];_t?_t.postMessage(H,H.transferList):J('Internal error! Worker sent a message "'+U+'" to target pthread '+H.targetThread+", but that thread no longer exists!"),z.currentProxiedOperationCallerThread=void 0;return}U==="processProxyingQueue"?_i(H.queue):U==="spawnThread"?$n(H):U==="cleanupThread"?xn(H.thread):U==="killThread"?tr(H.thread):U==="cancelThread"?Ds(H.thread):U==="loaded"?(N.loaded=!0,S&&N.unref(),E&&E(N),N.runPthread&&N.runPthread()):U==="print"?et("Thread "+H.threadId+": "+H.text):U==="printErr"?J("Thread "+H.threadId+": "+H.text):U==="alert"?alert("Thread "+H.threadId+": "+H.text):H.target==="setimmediate"?N.postMessage(H):U==="callHandler"?i[H.handler](...H.args):U&&J("worker sent an unknown command "+U),z.currentProxiedOperationCallerThread=void 0},N.onerror=tt=>{var H="worker sent an error!";throw J(H+" "+tt.filename+":"+tt.lineno+": "+tt.message),tt},S&&(N.on("message",function(tt){N.onmessage({data:tt})}),N.on("error",function(tt){N.onerror(tt)}),N.on("detachedExit",function(){}));var R=[],K=["onExit","onAbort","print","printErr"];for(var Y of K)i.hasOwnProperty(Y)&&R.push(Y);N.postMessage({cmd:"load",handlers:R,urlOrBlob:i.mainScriptUrlOrBlob||r,wasmMemory:st,wasmModule:Ot})},allocateUnusedWorker:function(){var N,E=x("tfjs-backend-wasm-threaded-simd.worker.js");N=new Worker(E),z.unusedWorkers.push(N)},getNewWorker:function(){return z.unusedWorkers.length==0&&(z.allocateUnusedWorker(),z.loadWasmModuleToWorker(z.unusedWorkers[0])),z.unusedWorkers.pop()}};i.PThread=z;function mt(N){for(;N.length>0;)N.shift()(i)}function bt(){var N=Ms(),E=u()[N+52>>>2],R=u()[N+56>>>2],K=E-R;Om(E,K),Bs(E)}i.establishStackSpace=bt;function nt(N){if(I)return er(2,0,N);try{O(N)}catch(E){G(E)}}var Q=[];function Et(N){var E=Q[N];return E||(N>=Q.length&&(Q.length=N+1),Q[N]=E=Rt.get(N)),E}function se(N,E){var R=Et(N)(E);Zn()?z.setExitStatus(R):Fm(R)}i.invokeEntryPoint=se;function Le(N){z.tlsInitFunctions.push(N)}function Os(N){$m(N,!_,1,!y),z.threadInitTLS()}function Mr(N){I?postMessage({cmd:"cleanupThread",thread:N}):xn(N)}function Cs(N,E,R,K){return I?er(3,1,N,E,R,K):Mt(N,E,R,K)}function Mt(N,E,R,K){if(typeof SharedArrayBuffer>"u")return J("Current environment does not support SharedArrayBuffer, pthreads are not available!"),6;var Y=[],tt=0;if(I&&(Y.length===0||tt))return Cs(N,E,R,K);var H={startRoutine:R,pthread_ptr:N,arg:K,transferList:Y};return I?(H.cmd="spawnThread",postMessage(H,Y),0):$n(H)}function en(){return 65536}var Rs=!0;function X$(){return Rs}function _i(N){Atomics.store(u(),N>>2,1),Ms()&&Dm(N),Atomics.compareExchange(u(),N>>2,1,0)}i.executeNotifiedProxyingQueue=_i;function J$(N,E,R,K){if(N==E)setTimeout(()=>_i(K));else if(I)postMessage({targetThread:N,cmd:"processProxyingQueue",queue:K});else{var Y=z.pthreads[N];if(!Y)return;Y.postMessage({cmd:"processProxyingQueue",queue:K})}return 1}function Y$(N,E,R){return-1}function Z$(){En("")}function Br(N){Br.shown||(Br.shown={}),Br.shown[N]||(Br.shown[N]=1,S&&(N="warning: "+N),J(N))}function Q$(){S||_||Br("Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread")}function tA(){return Date.now()}function Sm(){return 4294901760}function eA(){return Sm()}var Ii;S?Ii=()=>{var N=process.hrtime();return N[0]*1e3+N[1]/1e6}:Ii=()=>performance.timeOrigin+performance.now();function nA(N,E,R){o().copyWithin(N>>>0,E>>>0,E+R>>>0)}function rA(){return S?Je.cpus().length:navigator.hardwareConcurrency}function sA(N){var E=ki(),R=N();return Bs(E),R}function er(N,E){var R=arguments.length-2,K=arguments;return sA(()=>{for(var Y=R,tt=Ps(Y*8),H=tt>>3,U=0;U<R;U++){var _t=K[2+U];l()[H+U>>>0]=_t}return Am(N,Y,tt,E)})}var Ni=[];function aA(N,E,R){Ni.length=E;for(var K=R>>3,Y=0;Y<E;Y++)Ni[Y]=l()[K+Y>>>0];var tt=N<0,H=tt?As[-N-1]:hA[N];return H.apply(null,Ni)}function oA(N){try{return st.grow(N-kt.byteLength+65535>>>16),Se(st.buffer),1}catch{}}function iA(N){var E=o().length;if(N=N>>>0,N<=E)return!1;var R=Sm();if(N>R)return!1;let K=(_t,ae)=>_t+(ae-_t%ae)%ae;for(var Y=1;Y<=4;Y*=2){var tt=E*(1+.2/Y);tt=Math.min(tt,N+100663296);var H=Math.min(R,K(Math.max(N,tt),65536)),U=oA(H);if(U)return!0}return!1}function uA(){throw"unwind"}function km(N){return I?er(4,1,N):52}function vm(N,E,R,K,Y){return I?er(5,1,N,E,R,K,Y):70}var cA=[null,[],[]];function lA(N,E){var R=cA[N];E===0||E===10?((N===1?et:J)(Jn(R,0)),R.length=0):R.push(E)}function Tm(N,E,R,K){if(I)return er(6,1,N,E,R,K);for(var Y=0,tt=0;tt<R;tt++){var H=c()[E>>>2],U=c()[E+4>>>2];E+=8;for(var _t=0;_t<U;_t++)lA(N,o()[H+_t>>>0]);Y+=U}return c()[K>>>2]=Y,0}function Em(N){var E=i["_"+N];return E}function pA(N,E){s().set(N,E>>>0)}function dA(N,E,R,K,Y){var tt={string:Qt=>{var nr=0;if(Qt!=null&&Qt!==0){var Mm=(Qt.length<<2)+1;nr=Ps(Mm),Fr(Qt,nr,Mm)}return nr},array:Qt=>{var nr=Ps(Qt.length);return pA(Qt,nr),nr}};function H(Qt){return E==="string"?Yn(Qt):E==="boolean"?!!Qt:Qt}var U=Em(N),_t=[],ae=0;if(K)for(var We=0;We<K.length;We++){var Rm=tt[R[We]];Rm?(ae===0&&(ae=ki()),_t[We]=Rm(K[We])):_t[We]=K[We]}var vi=U.apply(null,_t);function gA(Qt){return ae!==0&&Bs(ae),H(Qt)}return vi=gA(vi),vi}function mA(N,E,R,K){R=R||[];var Y=R.every(H=>H==="number"||H==="boolean"),tt=E!=="string";return tt&&Y&&!K?Em(N):function(){return dA(N,E,R,arguments)}}z.init();var hA=[null,Fs,nt,Cs,km,vm,Tm],xm={__emscripten_init_main_thread_js:Os,__emscripten_thread_cleanup:Mr,__pthread_create_js:Mt,_emscripten_default_pthread_stack_size:en,_emscripten_get_now_is_monotonic:X$,_emscripten_notify_task_queue:J$,_emscripten_set_offscreencanvas_size:Y$,abort:Z$,emscripten_check_blocking_allowed:Q$,emscripten_date_now:tA,emscripten_get_heap_max:eA,emscripten_get_now:Ii,emscripten_memcpy_big:nA,emscripten_num_logical_cores:rA,emscripten_receive_on_main_thread_js:aA,emscripten_resize_heap:iA,emscripten_unwind_to_js_event_loop:uA,exit:O,fd_close:km,fd_seek:vm,fd_write:Tm,memory:st||i.wasmMemory};$s(),i.___wasm_call_ctors=function(){return(i.___wasm_call_ctors=i.asm.__wasm_call_ctors).apply(null,arguments)},i._init=function(){return(i._init=i.asm.init).apply(null,arguments)},i._init_with_threads_count=function(){return(i._init_with_threads_count=i.asm.init_with_threads_count).apply(null,arguments)},i._get_threads_count=function(){return(i._get_threads_count=i.asm.get_threads_count).apply(null,arguments)},i._register_tensor=function(){return(i._register_tensor=i.asm.register_tensor).apply(null,arguments)},i._dispose_data=function(){return(i._dispose_data=i.asm.dispose_data).apply(null,arguments)},i._dispose=function(){return(i._dispose=i.asm.dispose).apply(null,arguments)},i._Abs=function(){return(i._Abs=i.asm.Abs).apply(null,arguments)},i._Acos=function(){return(i._Acos=i.asm.Acos).apply(null,arguments)},i._Acosh=function(){return(i._Acosh=i.asm.Acosh).apply(null,arguments)},i._Add=function(){return(i._Add=i.asm.Add).apply(null,arguments)},i._AddN=function(){return(i._AddN=i.asm.AddN).apply(null,arguments)},i._All=function(){return(i._All=i.asm.All).apply(null,arguments)},i._Any=function(){return(i._Any=i.asm.Any).apply(null,arguments)},i._ArgMax=function(){return(i._ArgMax=i.asm.ArgMax).apply(null,arguments)},i._ArgMin=function(){return(i._ArgMin=i.asm.ArgMin).apply(null,arguments)},i._Asin=function(){return(i._Asin=i.asm.Asin).apply(null,arguments)},i._Asinh=function(){return(i._Asinh=i.asm.Asinh).apply(null,arguments)},i._Atan=function(){return(i._Atan=i.asm.Atan).apply(null,arguments)},i._Atan2=function(){return(i._Atan2=i.asm.Atan2).apply(null,arguments)},i._Atanh=function(){return(i._Atanh=i.asm.Atanh).apply(null,arguments)},i._AvgPool=function(){return(i._AvgPool=i.asm.AvgPool).apply(null,arguments)},i._AvgPool3D=function(){return(i._AvgPool3D=i.asm.AvgPool3D).apply(null,arguments)},i._AvgPool3DGrad=function(){return(i._AvgPool3DGrad=i.asm.AvgPool3DGrad).apply(null,arguments)},i._AvgPoolGrad=function(){return(i._AvgPoolGrad=i.asm.AvgPoolGrad).apply(null,arguments)},i._BatchMatMul=function(){return(i._BatchMatMul=i.asm.BatchMatMul).apply(null,arguments)},i._Bincount=function(){return(i._Bincount=i.asm.Bincount).apply(null,arguments)},i._BitwiseAnd=function(){return(i._BitwiseAnd=i.asm.BitwiseAnd).apply(null,arguments)},i._Ceil=function(){return(i._Ceil=i.asm.Ceil).apply(null,arguments)},i._ClipByValue=function(){return(i._ClipByValue=i.asm.ClipByValue).apply(null,arguments)},i._Conv2D=function(){return(i._Conv2D=i.asm.Conv2D).apply(null,arguments)},i._Conv2DBackpropInput=function(){return(i._Conv2DBackpropInput=i.asm.Conv2DBackpropInput).apply(null,arguments)},i._Conv3D=function(){return(i._Conv3D=i.asm.Conv3D).apply(null,arguments)},i._Conv3DBackpropFilterV2=function(){return(i._Conv3DBackpropFilterV2=i.asm.Conv3DBackpropFilterV2).apply(null,arguments)},i._Conv3DBackpropInputV2=function(){return(i._Conv3DBackpropInputV2=i.asm.Conv3DBackpropInputV2).apply(null,arguments)},i._Cos=function(){return(i._Cos=i.asm.Cos).apply(null,arguments)},i._Cosh=function(){return(i._Cosh=i.asm.Cosh).apply(null,arguments)},i._CropAndResize=function(){return(i._CropAndResize=i.asm.CropAndResize).apply(null,arguments)},i._Cumprod=function(){return(i._Cumprod=i.asm.Cumprod).apply(null,arguments)},i._Cumsum=function(){return(i._Cumsum=i.asm.Cumsum).apply(null,arguments)},i._DenseBincount=function(){return(i._DenseBincount=i.asm.DenseBincount).apply(null,arguments)},i._DepthToSpace=function(){return(i._DepthToSpace=i.asm.DepthToSpace).apply(null,arguments)},i._DepthwiseConv2dNative=function(){return(i._DepthwiseConv2dNative=i.asm.DepthwiseConv2dNative).apply(null,arguments)},i._Diag=function(){return(i._Diag=i.asm.Diag).apply(null,arguments)},i._Dilation2D=function(){return(i._Dilation2D=i.asm.Dilation2D).apply(null,arguments)},i._Dilation2DBackpropFilter=function(){return(i._Dilation2DBackpropFilter=i.asm.Dilation2DBackpropFilter).apply(null,arguments)},i._Dilation2DBackpropInput=function(){return(i._Dilation2DBackpropInput=i.asm.Dilation2DBackpropInput).apply(null,arguments)},i._Elu=function(){return(i._Elu=i.asm.Elu).apply(null,arguments)},i._EluGrad=function(){return(i._EluGrad=i.asm.EluGrad).apply(null,arguments)},i._Equal=function(){return(i._Equal=i.asm.Equal).apply(null,arguments)},i._Erf=function(){return(i._Erf=i.asm.Erf).apply(null,arguments)},i._Exp=function(){return(i._Exp=i.asm.Exp).apply(null,arguments)},i._Expm1=function(){return(i._Expm1=i.asm.Expm1).apply(null,arguments)},i._FlipLeftRight=function(){return(i._FlipLeftRight=i.asm.FlipLeftRight).apply(null,arguments)},i._Floor=function(){return(i._Floor=i.asm.Floor).apply(null,arguments)},i._FloorDiv=function(){return(i._FloorDiv=i.asm.FloorDiv).apply(null,arguments)},i._FusedBatchNorm=function(){return(i._FusedBatchNorm=i.asm.FusedBatchNorm).apply(null,arguments)},i._FusedConv2D=function(){return(i._FusedConv2D=i.asm.FusedConv2D).apply(null,arguments)},i._FusedDepthwiseConv2D=function(){return(i._FusedDepthwiseConv2D=i.asm.FusedDepthwiseConv2D).apply(null,arguments)},i._Gather=function(){return(i._Gather=i.asm.Gather).apply(null,arguments)},i._GatherNd=function(){return(i._GatherNd=i.asm.GatherNd).apply(null,arguments)},i._Greater=function(){return(i._Greater=i.asm.Greater).apply(null,arguments)},i._GreaterEqual=function(){return(i._GreaterEqual=i.asm.GreaterEqual).apply(null,arguments)},i._IsFinite=function(){return(i._IsFinite=i.asm.IsFinite).apply(null,arguments)},i._IsInf=function(){return(i._IsInf=i.asm.IsInf).apply(null,arguments)},i._IsNan=function(){return(i._IsNan=i.asm.IsNan).apply(null,arguments)},i._LRN=function(){return(i._LRN=i.asm.LRN).apply(null,arguments)},i._LRNGrad=function(){return(i._LRNGrad=i.asm.LRNGrad).apply(null,arguments)},i._LeakyRelu=function(){return(i._LeakyRelu=i.asm.LeakyRelu).apply(null,arguments)},i._Less=function(){return(i._Less=i.asm.Less).apply(null,arguments)},i._LessEqual=function(){return(i._LessEqual=i.asm.LessEqual).apply(null,arguments)},i._LinSpace=function(){return(i._LinSpace=i.asm.LinSpace).apply(null,arguments)},i._Log=function(){return(i._Log=i.asm.Log).apply(null,arguments)},i._Log1p=function(){return(i._Log1p=i.asm.Log1p).apply(null,arguments)},i._LogicalAnd=function(){return(i._LogicalAnd=i.asm.LogicalAnd).apply(null,arguments)},i._LogicalNot=function(){return(i._LogicalNot=i.asm.LogicalNot).apply(null,arguments)},i._LogicalOr=function(){return(i._LogicalOr=i.asm.LogicalOr).apply(null,arguments)},i._LogicalXor=function(){return(i._LogicalXor=i.asm.LogicalXor).apply(null,arguments)},i._Max=function(){return(i._Max=i.asm.Max).apply(null,arguments)},i._MaxPool=function(){return(i._MaxPool=i.asm.MaxPool).apply(null,arguments)},i._MaxPool3D=function(){return(i._MaxPool3D=i.asm.MaxPool3D).apply(null,arguments)},i._MaxPool3DGrad=function(){return(i._MaxPool3DGrad=i.asm.MaxPool3DGrad).apply(null,arguments)},i._MaxPoolGrad=function(){return(i._MaxPoolGrad=i.asm.MaxPoolGrad).apply(null,arguments)},i._MaxPoolWithArgmax=function(){return(i._MaxPoolWithArgmax=i.asm.MaxPoolWithArgmax).apply(null,arguments)},i._Maximum=function(){return(i._Maximum=i.asm.Maximum).apply(null,arguments)},i._Mean=function(){return(i._Mean=i.asm.Mean).apply(null,arguments)},i._Min=function(){return(i._Min=i.asm.Min).apply(null,arguments)},i._Minimum=function(){return(i._Minimum=i.asm.Minimum).apply(null,arguments)},i._MirrorPad=function(){return(i._MirrorPad=i.asm.MirrorPad).apply(null,arguments)},i._Mod=function(){return(i._Mod=i.asm.Mod).apply(null,arguments)},i._Multinomial=function(){return(i._Multinomial=i.asm.Multinomial).apply(null,arguments)},i._Multiply=function(){return(i._Multiply=i.asm.Multiply).apply(null,arguments)},i._Neg=function(){return(i._Neg=i.asm.Neg).apply(null,arguments)},i._NonMaxSuppressionV3=function(){return(i._NonMaxSuppressionV3=i.asm.NonMaxSuppressionV3).apply(null,arguments)},i._NonMaxSuppressionV4=function(){return(i._NonMaxSuppressionV4=i.asm.NonMaxSuppressionV4).apply(null,arguments)},i._NonMaxSuppressionV5=function(){return(i._NonMaxSuppressionV5=i.asm.NonMaxSuppressionV5).apply(null,arguments)},i._NotEqual=function(){return(i._NotEqual=i.asm.NotEqual).apply(null,arguments)},i._OneHot=function(){return(i._OneHot=i.asm.OneHot).apply(null,arguments)},i._PadV2=function(){return(i._PadV2=i.asm.PadV2).apply(null,arguments)},i._Pow=function(){return(i._Pow=i.asm.Pow).apply(null,arguments)},i._Prelu=function(){return(i._Prelu=i.asm.Prelu).apply(null,arguments)},i._Prod=function(){return(i._Prod=i.asm.Prod).apply(null,arguments)},i._RealDiv=function(){return(i._RealDiv=i.asm.RealDiv).apply(null,arguments)},i._Reciprocal=function(){return(i._Reciprocal=i.asm.Reciprocal).apply(null,arguments)},i._Relu=function(){return(i._Relu=i.asm.Relu).apply(null,arguments)},i._Relu6=function(){return(i._Relu6=i.asm.Relu6).apply(null,arguments)},i._ResizeBilinear=function(){return(i._ResizeBilinear=i.asm.ResizeBilinear).apply(null,arguments)},i._ResizeBilinearGrad=function(){return(i._ResizeBilinearGrad=i.asm.ResizeBilinearGrad).apply(null,arguments)},i._ResizeNearestNeighbor=function(){return(i._ResizeNearestNeighbor=i.asm.ResizeNearestNeighbor).apply(null,arguments)},i._ResizeNearestNeighborGrad=function(){return(i._ResizeNearestNeighborGrad=i.asm.ResizeNearestNeighborGrad).apply(null,arguments)},i._Reverse=function(){return(i._Reverse=i.asm.Reverse).apply(null,arguments)},i._RotateWithOffset=function(){return(i._RotateWithOffset=i.asm.RotateWithOffset).apply(null,arguments)},i._Round=function(){return(i._Round=i.asm.Round).apply(null,arguments)},i._Rsqrt=function(){return(i._Rsqrt=i.asm.Rsqrt).apply(null,arguments)},i._ScatterNd=function(){return(i._ScatterNd=i.asm.ScatterNd).apply(null,arguments)},i._SearchSorted=function(){return(i._SearchSorted=i.asm.SearchSorted).apply(null,arguments)},i._SelectV2=function(){return(i._SelectV2=i.asm.SelectV2).apply(null,arguments)},i._Selu=function(){return(i._Selu=i.asm.Selu).apply(null,arguments)},i._Sigmoid=function(){return(i._Sigmoid=i.asm.Sigmoid).apply(null,arguments)},i._Sign=function(){return(i._Sign=i.asm.Sign).apply(null,arguments)},i._Sin=function(){return(i._Sin=i.asm.Sin).apply(null,arguments)},i._Sinh=function(){return(i._Sinh=i.asm.Sinh).apply(null,arguments)},i._Softmax=function(){return(i._Softmax=i.asm.Softmax).apply(null,arguments)},i._Softplus=function(){return(i._Softplus=i.asm.Softplus).apply(null,arguments)},i._SparseFillEmptyRows=function(){return(i._SparseFillEmptyRows=i.asm.SparseFillEmptyRows).apply(null,arguments)},i._SparseReshape=function(){return(i._SparseReshape=i.asm.SparseReshape).apply(null,arguments)},i._SparseSegmentReduction=function(){return(i._SparseSegmentReduction=i.asm.SparseSegmentReduction).apply(null,arguments)},i._SparseToDense=function(){return(i._SparseToDense=i.asm.SparseToDense).apply(null,arguments)},i._Sqrt=function(){return(i._Sqrt=i.asm.Sqrt).apply(null,arguments)},i._Square=function(){return(i._Square=i.asm.Square).apply(null,arguments)},i._SquaredDifference=function(){return(i._SquaredDifference=i.asm.SquaredDifference).apply(null,arguments)},i._Step=function(){return(i._Step=i.asm.Step).apply(null,arguments)},i._StridedSlice=function(){return(i._StridedSlice=i.asm.StridedSlice).apply(null,arguments)},i._Sub=function(){return(i._Sub=i.asm.Sub).apply(null,arguments)},i._Sum=function(){return(i._Sum=i.asm.Sum).apply(null,arguments)},i._Tan=function(){return(i._Tan=i.asm.Tan).apply(null,arguments)},i._Tanh=function(){return(i._Tanh=i.asm.Tanh).apply(null,arguments)},i._TensorScatterUpdate=function(){return(i._TensorScatterUpdate=i.asm.TensorScatterUpdate).apply(null,arguments)},i._Tile=function(){return(i._Tile=i.asm.Tile).apply(null,arguments)},i._TopK=function(){return(i._TopK=i.asm.TopK).apply(null,arguments)},i._Transform=function(){return(i._Transform=i.asm.Transform).apply(null,arguments)},i._Transpose=function(){return(i._Transpose=i.asm.Transpose).apply(null,arguments)},i.__FusedMatMul=function(){return(i.__FusedMatMul=i.asm._FusedMatMul).apply(null,arguments)},i._malloc=function(){return(i._malloc=i.asm.malloc).apply(null,arguments)},i._free=function(){return(i._free=i.asm.free).apply(null,arguments)},i.__emscripten_tls_init=function(){return(i.__emscripten_tls_init=i.asm._emscripten_tls_init).apply(null,arguments)};var Ms=i._pthread_self=function(){return(Ms=i._pthread_self=i.asm.pthread_self).apply(null,arguments)};i.___errno_location=function(){return(i.___errno_location=i.asm.__errno_location).apply(null,arguments)};var $m=i.__emscripten_thread_init=function(){return($m=i.__emscripten_thread_init=i.asm._emscripten_thread_init).apply(null,arguments)};i.__emscripten_thread_crashed=function(){return(i.__emscripten_thread_crashed=i.asm._emscripten_thread_crashed).apply(null,arguments)},i._emscripten_main_thread_process_queued_calls=function(){return(i._emscripten_main_thread_process_queued_calls=i.asm.emscripten_main_thread_process_queued_calls).apply(null,arguments)},i._emscripten_main_browser_thread_id=function(){return(i._emscripten_main_browser_thread_id=i.asm.emscripten_main_browser_thread_id).apply(null,arguments)};var Am=i._emscripten_run_in_main_runtime_thread_js=function(){return(Am=i._emscripten_run_in_main_runtime_thread_js=i.asm.emscripten_run_in_main_runtime_thread_js).apply(null,arguments)};i._emscripten_dispatch_to_thread_=function(){return(i._emscripten_dispatch_to_thread_=i.asm.emscripten_dispatch_to_thread_).apply(null,arguments)};var Dm=i.__emscripten_proxy_execute_task_queue=function(){return(Dm=i.__emscripten_proxy_execute_task_queue=i.asm._emscripten_proxy_execute_task_queue).apply(null,arguments)},Si=i.__emscripten_thread_free_data=function(){return(Si=i.__emscripten_thread_free_data=i.asm._emscripten_thread_free_data).apply(null,arguments)},Fm=i.__emscripten_thread_exit=function(){return(Fm=i.__emscripten_thread_exit=i.asm._emscripten_thread_exit).apply(null,arguments)},Om=i._emscripten_stack_set_limits=function(){return(Om=i._emscripten_stack_set_limits=i.asm.emscripten_stack_set_limits).apply(null,arguments)},ki=i.stackSave=function(){return(ki=i.stackSave=i.asm.stackSave).apply(null,arguments)},Bs=i.stackRestore=function(){return(Bs=i.stackRestore=i.asm.stackRestore).apply(null,arguments)},Ps=i.stackAlloc=function(){return(Ps=i.stackAlloc=i.asm.stackAlloc).apply(null,arguments)};i.dynCall_iijjiiii=function(){return(i.dynCall_iijjiiii=i.asm.dynCall_iijjiiii).apply(null,arguments)},i.dynCall_jiji=function(){return(i.dynCall_jiji=i.asm.dynCall_jiji).apply(null,arguments)},i.keepRuntimeAlive=Zn,i.wasmMemory=st,i.cwrap=mA,i.ExitStatus=Pe,i.PThread=z;var Ls;Tn=function N(){Ls||Cm(),Ls||(Tn=N)};function Cm(N){if(Be>0)return;if(I){p(i),vs(),startWorker(i);return}if(Cr(),Be>0)return;function E(){Ls||(Ls=!0,i.calledRun=!0,!zt&&(vs(),p(i),i.onRuntimeInitialized&&i.onRuntimeInitialized(),Ts()))}i.setStatus?(i.setStatus("Running..."),setTimeout(function(){setTimeout(function(){i.setStatus("")},1),E()},1)):E()}if(i.preInit)for(typeof i.preInit=="function"&&(i.preInit=[i.preInit]);i.preInit.length>0;)i.preInit.pop()();Cm();var Ws;m&&(Ws={uncaughtException:process.listeners("uncaughtException").filter(function(N){return!m.uncaughtException.indexOf(N)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(N){return!m.unhandledRejection.indexOf(N)>-1})});var zs;if(typeof WasmBackendModule<"u")zs=WasmBackendModule;else if(typeof a<"u")zs=a;else throw new Error("Could not find wasm module in post.js");if(Ws){var fA=zs._dispose;zs._dispose=function(){fA(),Ws.uncaughtException.forEach(function(N){process.removeListener("uncaughtException",N)}),Ws.unhandledRejection.forEach(function(N){process.removeListener("unhandledRejection",N)})}}return a.ready}})();n.exports=e})(om);var im=om.exports,um=qa(im),a$=Ti({__proto__:null,default:um},[im]),o$=`"use strict";var Module={};var ENVIRONMENT_IS_NODE=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string";if(ENVIRONMENT_IS_NODE){var nodeWorkerThreads=require("worker_threads");var parentPort=nodeWorkerThreads.parentPort;parentPort.on("message",data=>onmessage({data:data}));var fs=require("fs");Object.assign(global,{self:global,require:require,Module:Module,location:{href:__filename},Worker:nodeWorkerThreads.Worker,importScripts:function(f){(0,eval)(fs.readFileSync(f,"utf8")+"//# sourceURL="+f)},postMessage:function(msg){parentPort.postMessage(msg)},performance:global.performance||{now:function(){return Date.now()}}})}var initializedJS=false;var pendingNotifiedProxyingQueues=[];function threadPrintErr(){var text=Array.prototype.slice.call(arguments).join(" ");if(ENVIRONMENT_IS_NODE){fs.writeSync(2,text+"
");return}console.error(text)}function threadAlert(){var text=Array.prototype.slice.call(arguments).join(" ");postMessage({cmd:"alert",text:text,threadId:Module["_pthread_self"]()})}var err=threadPrintErr;self.alert=threadAlert;Module["instantiateWasm"]=(info,receiveInstance)=>{var instance=new WebAssembly.Instance(Module["wasmModule"],info);receiveInstance(instance);Module["wasmModule"]=null;return instance.exports};self.onunhandledrejection=e=>{throw e.reason??e};self.startWorker=instance=>{Module=instance;postMessage({"cmd":"loaded"})};self.onmessage=e=>{try{if(e.data.cmd==="load"){Module["wasmModule"]=e.data.wasmModule;for(const handler of e.data.handlers){Module[handler]=function(){postMessage({cmd:"callHandler",handler:handler,args:[...arguments]})}}Module["wasmMemory"]=e.data.wasmMemory;Module["buffer"]=Module["wasmMemory"].buffer;Module["ENVIRONMENT_IS_PTHREAD"]=true;if(typeof e.data.urlOrBlob=="string"){importScripts(e.data.urlOrBlob)}else{var objectUrl=URL.createObjectURL(e.data.urlOrBlob);importScripts(objectUrl);URL.revokeObjectURL(objectUrl)}WasmBackendModuleThreadedSimd(Module)}else if(e.data.cmd==="run"){Module["__emscripten_thread_init"](e.data.pthread_ptr,0,0,1);Module["establishStackSpace"]();Module["PThread"].receiveObjectTransfer(e.data);Module["PThread"].threadInitTLS();if(!initializedJS){pendingNotifiedProxyingQueues.forEach(queue=>{Module["executeNotifiedProxyingQueue"](queue)});pendingNotifiedProxyingQueues=[];initializedJS=true}try{Module["invokeEntryPoint"](e.data.start_routine,e.data.arg)}catch(ex){if(ex!="unwind"){if(ex instanceof Module["ExitStatus"]){if(Module["keepRuntimeAlive"]()){}else{Module["__emscripten_thread_exit"](ex.status)}}else{throw ex}}}}else if(e.data.cmd==="cancel"){if(Module["_pthread_self"]()){Module["__emscripten_thread_exit"](-1)}}else if(e.data.target==="setimmediate"){}else if(e.data.cmd==="processProxyingQueue"){if(initializedJS){Module["executeNotifiedProxyingQueue"](e.data.queue)}else{pendingNotifiedProxyingQueues.push(e.data.queue)}}else if(e.data.cmd){err("worker.js received unknown command "+e.data.cmd);err(e.data)}}catch(ex){if(Module["__emscripten_thread_crashed"]){Module["__emscripten_thread_crashed"]()}throw ex}};`,cm={exports:{}};(function(n,t){var e=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),function(a){a=a||{};var s=typeof a<"u"?a:{},o,u;s.ready=new Promise(function($,O){o=$,u=O});var c;typeof process<"u"&&process.listeners&&(c={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var l=Object.assign({},s),i=typeof window=="object",p=typeof importScripts=="function",d=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",m="";function f($){return s.locateFile?s.locateFile($,m):m+$}var g,y,_;if(d){var S=Je,I=Je;p?m=I.dirname(m)+"/":m=__dirname+"/",g=($,O)=>($=vn($)?new URL($):I.normalize($),S.readFileSync($,O?void 0:"utf8")),_=$=>{var O=g($,!0);return O.buffer||(O=new Uint8Array(O)),O},y=($,O,G)=>{$=vn($)?new URL($):I.normalize($),S.readFile($,function(z,mt){z?G(z):O(mt.buffer)})},process.argv.length>1&&process.argv[1].replace(/\\/g,"/"),process.argv.slice(2),process.on("uncaughtException",function($){if(!($ instanceof Zn))throw $}),process.on("unhandledRejection",function($){throw $}),s.inspect=function(){return"[Emscripten Module object]"}}else(i||p)&&(p?m=self.location.href:typeof document<"u"&&document.currentScript&&(m=document.currentScript.src),r&&(m=r),m.indexOf("blob:")!==0?m=m.substr(0,m.replace(/[?#].*/,"").lastIndexOf("/")+1):m="",g=$=>{var O=new XMLHttpRequest;return O.open("GET",$,!1),O.send(null),O.responseText},p&&(_=$=>{var O=new XMLHttpRequest;return O.open("GET",$,!1),O.responseType="arraybuffer",O.send(null),new Uint8Array(O.response)}),y=($,O,G)=>{var z=new XMLHttpRequest;z.open("GET",$,!0),z.responseType="arraybuffer",z.onload=()=>{if(z.status==200||z.status==0&&z.response){O(z.response);return}G()},z.onerror=G,z.send(null)});var T=s.print||console.log.bind(console),x=s.printErr||console.warn.bind(console);Object.assign(s,l),l=null,s.arguments&&s.arguments,s.thisProgram&&s.thisProgram,s.quit&&s.quit;var A;s.wasmBinary&&(A=s.wasmBinary),s.noExitRuntime,typeof WebAssembly!="object"&&kn("no native wasm support detected");var F,C=!1,M=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function B($,O,G){O>>>=0;for(var z=O+G,mt=O;$[mt]&&!(mt>=z);)++mt;if(mt-O>16&&$.buffer&&M)return M.decode($.subarray(O,mt));for(var bt="";O<mt;){var nt=$[O++];if(!(nt&128)){bt+=String.fromCharCode(nt);continue}var Q=$[O++]&63;if((nt&224)==192){bt+=String.fromCharCode((nt&31)<<6|Q);continue}var Et=$[O++]&63;if((nt&240)==224?nt=(nt&15)<<12|Q<<6|Et:nt=(nt&7)<<18|Q<<12|Et<<6|$[O++]&63,nt<65536)bt+=String.fromCharCode(nt);else{var se=nt-65536;bt+=String.fromCharCode(55296|se>>10,56320|se&1023)}}return bt}function V($,O){return $>>>=0,$?B(ut,$,O):""}function j($,O,G,z){if(G>>>=0,!(z>0))return 0;for(var mt=G,bt=G+z-1,nt=0;nt<$.length;++nt){var Q=$.charCodeAt(nt);if(Q>=55296&&Q<=57343){var Et=$.charCodeAt(++nt);Q=65536+((Q&1023)<<10)|Et&1023}if(Q<=127){if(G>=bt)break;O[G++>>>0]=Q}else if(Q<=2047){if(G+1>=bt)break;O[G++>>>0]=192|Q>>6,O[G++>>>0]=128|Q&63}else if(Q<=65535){if(G+2>=bt)break;O[G++>>>0]=224|Q>>12,O[G++>>>0]=128|Q>>6&63,O[G++>>>0]=128|Q&63}else{if(G+3>=bt)break;O[G++>>>0]=240|Q>>18,O[G++>>>0]=128|Q>>12&63,O[G++>>>0]=128|Q>>6&63,O[G++>>>0]=128|Q&63}}return O[G>>>0]=0,G-mt}function q($,O,G){return j($,ut,O,G)}var et,J,ut,St;function st($){et=$,s.HEAP8=J=new Int8Array($),s.HEAP16=new Int16Array($),s.HEAP32=new Int32Array($),s.HEAPU8=ut=new Uint8Array($),s.HEAPU16=new Uint16Array($),s.HEAPU32=St=new Uint32Array($),s.HEAPF32=new Float32Array($),s.HEAPF64=new Float64Array($)}s.INITIAL_MEMORY;var Ot=[],zt=[],Zt=[];function Me(){if(s.preRun)for(typeof s.preRun=="function"&&(s.preRun=[s.preRun]);s.preRun.length;)Yn(s.preRun.shift());Cr(Ot)}function Ct(){Cr(zt)}function Jn(){if(s.postRun)for(typeof s.postRun=="function"&&(s.postRun=[s.postRun]);s.postRun.length;)Fr(s.postRun.shift());Cr(Zt)}function Yn($){Ot.unshift($)}function Dr($){zt.unshift($)}function Fr($){Zt.unshift($)}var kt=0,tn=null;function _s($){kt++,s.monitorRunDependencies&&s.monitorRunDependencies(kt)}function Is($){if(kt--,s.monitorRunDependencies&&s.monitorRunDependencies(kt),kt==0&&tn){var O=tn;tn=null,O()}}function kn($){s.onAbort&&s.onAbort($),$="Aborted("+$+")",x($),C=!0,$+=". Build with -sASSERTIONS for more info.";var O=new WebAssembly.RuntimeError($);throw u(O),O}var Ns="data:application/octet-stream;base64,";function Se($){return $.startsWith(Ns)}function vn($){return $.startsWith("file://")}var Rt;Rt="tfjs-backend-wasm.wasm",Se(Rt)||(Rt=f(Rt));function Or($){try{if($==Rt&&A)return new Uint8Array(A);if(_)return _($);throw"both async and sync fetching of the wasm failed"}catch(O){kn(O)}}function Ss(){if(!A&&(i||p)){if(typeof fetch=="function"&&!vn(Rt))return fetch(Rt,{credentials:"same-origin"}).then(function($){if(!$.ok)throw"failed to load wasm binary file at '"+Rt+"'";return $.arrayBuffer()}).catch(function(){return Or(Rt)});if(y)return new Promise(function($,O){y(Rt,function(G){$(new Uint8Array(G))},O)})}return Promise.resolve().then(function(){return Or(Rt)})}function ks(){var $={env:xs,wasi_snapshot_preview1:xs};function O(nt,Q){var Et=nt.exports;s.asm=Et,F=s.asm.memory,st(F.buffer),s.asm.__indirect_function_table,Dr(s.asm.__wasm_call_ctors),Is()}_s();function G(nt){O(nt.instance)}function z(nt){return Ss().then(function(Q){return WebAssembly.instantiate(Q,$)}).then(function(Q){return Q}).then(nt,function(Q){x("failed to asynchronously prepare wasm: "+Q),kn(Q)})}function mt(){return!A&&typeof WebAssembly.instantiateStreaming=="function"&&!Se(Rt)&&!vn(Rt)&&!d&&typeof fetch=="function"?fetch(Rt,{credentials:"same-origin"}).then(function(nt){var Q=WebAssembly.instantiateStreaming(nt,$);return Q.then(G,function(Et){return x("wasm streaming compile failed: "+Et),x("falling back to ArrayBuffer instantiation"),z(G)})}):z(G)}if(s.instantiateWasm)try{var bt=s.instantiateWasm($,O);return bt}catch(nt){x("Module.instantiateWasm callback failed with error: "+nt),u(nt)}return mt().catch(u),{}}function Zn($){this.name="ExitStatus",this.message="Program terminated with exit("+$+")",this.status=$}function Cr($){for(;$.length>0;)$.shift()(s)}function vs(){kn("")}function Ts(){return 4294901760}function hi(){return Ts()}function fi($,O,G){ut.copyWithin($>>>0,O>>>0,O+G>>>0)}function gi($){try{return F.grow($-et.byteLength+65535>>>16),st(F.buffer),1}catch{}}function Be($){var O=ut.length;$=$>>>0;var G=Ts();if($>G)return!1;let z=(Et,se)=>Et+(se-Et%se)%se;for(var mt=1;mt<=4;mt*=2){var bt=O*(1+.2/mt);bt=Math.min(bt,$+100663296);var nt=Math.min(G,z(Math.max($,bt),65536)),Q=gi(nt);if(Q)return!0}return!1}function Tn($){return 52}function yi($,O,G,z,mt){return 70}var bi=[null,[],[]];function En($,O){var G=bi[$];O===0||O===10?(($===1?T:x)(B(G,0)),G.length=0):G.push(O)}function wi($,O,G,z){for(var mt=0,bt=0;bt<G;bt++){var nt=St[O>>>2],Q=St[O+4>>>2];O+=8;for(var Et=0;Et<Q;Et++)En($,ut[nt+Et>>>0]);mt+=Q}return St[z>>>2]=mt,0}function Rr($){var O=s["_"+$];return O}function Qn($,O){J.set($,O>>>0)}function Vt($,O,G,z,mt){var bt={string:Mt=>{var en=0;if(Mt!=null&&Mt!==0){var Rs=(Mt.length<<2)+1;en=Pe(Rs),q(Mt,en,Rs)}return en},array:Mt=>{var en=Pe(Mt.length);return Qn(Mt,en),en}};function nt(Mt){return O==="string"?V(Mt):O==="boolean"?!!Mt:Mt}var Q=Rr($),Et=[],se=0;if(z)for(var Le=0;Le<z.length;Le++){var Os=bt[G[Le]];Os?(se===0&&(se=$s()),Et[Le]=Os(z[Le])):Et[Le]=z[Le]}var Mr=Q.apply(null,Et);function Cs(Mt){return se!==0&&As(se),nt(Mt)}return Mr=Cs(Mr),Mr}function Es($,O,G,z){G=G||[];var mt=G.every(nt=>nt==="number"||nt==="boolean"),bt=O!=="string";return bt&&mt&&!z?Rr($):function(){return Vt($,O,G,arguments)}}var xs={abort:vs,emscripten_get_heap_max:hi,emscripten_memcpy_big:fi,emscripten_resize_heap:Be,fd_close:Tn,fd_seek:yi,fd_write:wi};ks(),s.___wasm_call_ctors=function(){return(s.___wasm_call_ctors=s.asm.__wasm_call_ctors).apply(null,arguments)},s._init=function(){return(s._init=s.asm.init).apply(null,arguments)},s._init_with_threads_count=function(){return(s._init_with_threads_count=s.asm.init_with_threads_count).apply(null,arguments)},s._get_threads_count=function(){return(s._get_threads_count=s.asm.get_threads_count).apply(null,arguments)},s._register_tensor=function(){return(s._register_tensor=s.asm.register_tensor).apply(null,arguments)},s._dispose_data=function(){return(s._dispose_data=s.asm.dispose_data).apply(null,arguments)},s._dispose=function(){return(s._dispose=s.asm.dispose).apply(null,arguments)},s._Abs=function(){return(s._Abs=s.asm.Abs).apply(null,arguments)},s._Acos=function(){return(s._Acos=s.asm.Acos).apply(null,arguments)},s._Acosh=function(){return(s._Acosh=s.asm.Acosh).apply(null,arguments)},s._Add=function(){return(s._Add=s.asm.Add).apply(null,arguments)},s._AddN=function(){return(s._AddN=s.asm.AddN).apply(null,arguments)},s._All=function(){return(s._All=s.asm.All).apply(null,arguments)},s._Any=function(){return(s._Any=s.asm.Any).apply(null,arguments)},s._ArgMax=function(){return(s._ArgMax=s.asm.ArgMax).apply(null,arguments)},s._ArgMin=function(){return(s._ArgMin=s.asm.ArgMin).apply(null,arguments)},s._Asin=function(){return(s._Asin=s.asm.Asin).apply(null,arguments)},s._Asinh=function(){return(s._Asinh=s.asm.Asinh).apply(null,arguments)},s._Atan=function(){return(s._Atan=s.asm.Atan).apply(null,arguments)},s._Atan2=function(){return(s._Atan2=s.asm.Atan2).apply(null,arguments)},s._Atanh=function(){return(s._Atanh=s.asm.Atanh).apply(null,arguments)},s._AvgPool=function(){return(s._AvgPool=s.asm.AvgPool).apply(null,arguments)},s._AvgPool3D=function(){return(s._AvgPool3D=s.asm.AvgPool3D).apply(null,arguments)},s._AvgPool3DGrad=function(){return(s._AvgPool3DGrad=s.asm.AvgPool3DGrad).apply(null,arguments)},s._AvgPoolGrad=function(){return(s._AvgPoolGrad=s.asm.AvgPoolGrad).apply(null,arguments)},s._BatchMatMul=function(){return(s._BatchMatMul=s.asm.BatchMatMul).apply(null,arguments)},s._Bincount=function(){return(s._Bincount=s.asm.Bincount).apply(null,arguments)},s._BitwiseAnd=function(){return(s._BitwiseAnd=s.asm.BitwiseAnd).apply(null,arguments)},s._Ceil=function(){return(s._Ceil=s.asm.Ceil).apply(null,arguments)},s._ClipByValue=function(){return(s._ClipByValue=s.asm.ClipByValue).apply(null,arguments)},s._Conv2D=function(){return(s._Conv2D=s.asm.Conv2D).apply(null,arguments)},s._Conv2DBackpropInput=function(){return(s._Conv2DBackpropInput=s.asm.Conv2DBackpropInput).apply(null,arguments)},s._Conv3D=function(){return(s._Conv3D=s.asm.Conv3D).apply(null,arguments)},s._Conv3DBackpropFilterV2=function(){return(s._Conv3DBackpropFilterV2=s.asm.Conv3DBackpropFilterV2).apply(null,arguments)},s._Conv3DBackpropInputV2=function(){return(s._Conv3DBackpropInputV2=s.asm.Conv3DBackpropInputV2).apply(null,arguments)},s._Cos=function(){return(s._Cos=s.asm.Cos).apply(null,arguments)},s._Cosh=function(){return(s._Cosh=s.asm.Cosh).apply(null,arguments)},s._CropAndResize=function(){return(s._CropAndResize=s.asm.CropAndResize).apply(null,arguments)},s._Cumprod=function(){return(s._Cumprod=s.asm.Cumprod).apply(null,arguments)},s._Cumsum=function(){return(s._Cumsum=s.asm.Cumsum).apply(null,arguments)},s._DenseBincount=function(){return(s._DenseBincount=s.asm.DenseBincount).apply(null,arguments)},s._DepthToSpace=function(){return(s._DepthToSpace=s.asm.DepthToSpace).apply(null,arguments)},s._DepthwiseConv2dNative=function(){return(s._DepthwiseConv2dNative=s.asm.DepthwiseConv2dNative).apply(null,arguments)},s._Diag=function(){return(s._Diag=s.asm.Diag).apply(null,arguments)},s._Dilation2D=function(){return(s._Dilation2D=s.asm.Dilation2D).apply(null,arguments)},s._Dilation2DBackpropFilter=function(){return(s._Dilation2DBackpropFilter=s.asm.Dilation2DBackpropFilter).apply(null,arguments)},s._Dilation2DBackpropInput=function(){return(s._Dilation2DBackpropInput=s.asm.Dilation2DBackpropInput).apply(null,arguments)},s._Elu=function(){return(s._Elu=s.asm.Elu).apply(null,arguments)},s._EluGrad=function(){return(s._EluGrad=s.asm.EluGrad).apply(null,arguments)},s._Equal=function(){return(s._Equal=s.asm.Equal).apply(null,arguments)},s._Erf=function(){return(s._Erf=s.asm.Erf).apply(null,arguments)},s._Exp=function(){return(s._Exp=s.asm.Exp).apply(null,arguments)},s._Expm1=function(){return(s._Expm1=s.asm.Expm1).apply(null,arguments)},s._FlipLeftRight=function(){return(s._FlipLeftRight=s.asm.FlipLeftRight).apply(null,arguments)},s._Floor=function(){return(s._Floor=s.asm.Floor).apply(null,arguments)},s._FloorDiv=function(){return(s._FloorDiv=s.asm.FloorDiv).apply(null,arguments)},s._FusedBatchNorm=function(){return(s._FusedBatchNorm=s.asm.FusedBatchNorm).apply(null,arguments)},s._FusedConv2D=function(){return(s._FusedConv2D=s.asm.FusedConv2D).apply(null,arguments)},s._FusedDepthwiseConv2D=function(){return(s._FusedDepthwiseConv2D=s.asm.FusedDepthwiseConv2D).apply(null,arguments)},s._Gather=function(){return(s._Gather=s.asm.Gather).apply(null,arguments)},s._GatherNd=function(){return(s._GatherNd=s.asm.GatherNd).apply(null,arguments)},s._Greater=function(){return(s._Greater=s.asm.Greater).apply(null,arguments)},s._GreaterEqual=function(){return(s._GreaterEqual=s.asm.GreaterEqual).apply(null,arguments)},s._IsFinite=function(){return(s._IsFinite=s.asm.IsFinite).apply(null,arguments)},s._IsInf=function(){return(s._IsInf=s.asm.IsInf).apply(null,arguments)},s._IsNan=function(){return(s._IsNan=s.asm.IsNan).apply(null,arguments)},s._LRN=function(){return(s._LRN=s.asm.LRN).apply(null,arguments)},s._LRNGrad=function(){return(s._LRNGrad=s.asm.LRNGrad).apply(null,arguments)},s._LeakyRelu=function(){return(s._LeakyRelu=s.asm.LeakyRelu).apply(null,arguments)},s._Less=function(){return(s._Less=s.asm.Less).apply(null,arguments)},s._LessEqual=function(){return(s._LessEqual=s.asm.LessEqual).apply(null,arguments)},s._LinSpace=function(){return(s._LinSpace=s.asm.LinSpace).apply(null,arguments)},s._Log=function(){return(s._Log=s.asm.Log).apply(null,arguments)},s._Log1p=function(){return(s._Log1p=s.asm.Log1p).apply(null,arguments)},s._LogicalAnd=function(){return(s._LogicalAnd=s.asm.LogicalAnd).apply(null,arguments)},s._LogicalNot=function(){return(s._LogicalNot=s.asm.LogicalNot).apply(null,arguments)},s._LogicalOr=function(){return(s._LogicalOr=s.asm.LogicalOr).apply(null,arguments)},s._LogicalXor=function(){return(s._LogicalXor=s.asm.LogicalXor).apply(null,arguments)},s._Max=function(){return(s._Max=s.asm.Max).apply(null,arguments)},s._MaxPool=function(){return(s._MaxPool=s.asm.MaxPool).apply(null,arguments)},s._MaxPool3D=function(){return(s._MaxPool3D=s.asm.MaxPool3D).apply(null,arguments)},s._MaxPool3DGrad=function(){return(s._MaxPool3DGrad=s.asm.MaxPool3DGrad).apply(null,arguments)},s._MaxPoolGrad=function(){return(s._MaxPoolGrad=s.asm.MaxPoolGrad).apply(null,arguments)},s._MaxPoolWithArgmax=function(){return(s._MaxPoolWithArgmax=s.asm.MaxPoolWithArgmax).apply(null,arguments)},s._Maximum=function(){return(s._Maximum=s.asm.Maximum).apply(null,arguments)},s._Mean=function(){return(s._Mean=s.asm.Mean).apply(null,arguments)},s._Min=function(){return(s._Min=s.asm.Min).apply(null,arguments)},s._Minimum=function(){return(s._Minimum=s.asm.Minimum).apply(null,arguments)},s._MirrorPad=function(){return(s._MirrorPad=s.asm.MirrorPad).apply(null,arguments)},s._Mod=function(){return(s._Mod=s.asm.Mod).apply(null,arguments)},s._Multinomial=function(){return(s._Multinomial=s.asm.Multinomial).apply(null,arguments)},s._Multiply=function(){return(s._Multiply=s.asm.Multiply).apply(null,arguments)},s._Neg=function(){return(s._Neg=s.asm.Neg).apply(null,arguments)},s._NonMaxSuppressionV3=function(){return(s._NonMaxSuppressionV3=s.asm.NonMaxSuppressionV3).apply(null,arguments)},s._NonMaxSuppressionV4=function(){return(s._NonMaxSuppressionV4=s.asm.NonMaxSuppressionV4).apply(null,arguments)},s._NonMaxSuppressionV5=function(){return(s._NonMaxSuppressionV5=s.asm.NonMaxSuppressionV5).apply(null,arguments)},s._NotEqual=function(){return(s._NotEqual=s.asm.NotEqual).apply(null,arguments)},s._OneHot=function(){return(s._OneHot=s.asm.OneHot).apply(null,arguments)},s._PadV2=function(){return(s._PadV2=s.asm.PadV2).apply(null,arguments)},s._Pow=function(){return(s._Pow=s.asm.Pow).apply(null,arguments)},s._Prelu=function(){return(s._Prelu=s.asm.Prelu).apply(null,arguments)},s._Prod=function(){return(s._Prod=s.asm.Prod).apply(null,arguments)},s._RealDiv=function(){return(s._RealDiv=s.asm.RealDiv).apply(null,arguments)},s._Reciprocal=function(){return(s._Reciprocal=s.asm.Reciprocal).apply(null,arguments)},s._Relu=function(){return(s._Relu=s.asm.Relu).apply(null,arguments)},s._Relu6=function(){return(s._Relu6=s.asm.Relu6).apply(null,arguments)},s._ResizeBilinear=function(){return(s._ResizeBilinear=s.asm.ResizeBilinear).apply(null,arguments)},s._ResizeBilinearGrad=function(){return(s._ResizeBilinearGrad=s.asm.ResizeBilinearGrad).apply(null,arguments)},s._ResizeNearestNeighbor=function(){return(s._ResizeNearestNeighbor=s.asm.ResizeNearestNeighbor).apply(null,arguments)},s._ResizeNearestNeighborGrad=function(){return(s._ResizeNearestNeighborGrad=s.asm.ResizeNearestNeighborGrad).apply(null,arguments)},s._Reverse=function(){return(s._Reverse=s.asm.Reverse).apply(null,arguments)},s._RotateWithOffset=function(){return(s._RotateWithOffset=s.asm.RotateWithOffset).apply(null,arguments)},s._Round=function(){return(s._Round=s.asm.Round).apply(null,arguments)},s._Rsqrt=function(){return(s._Rsqrt=s.asm.Rsqrt).apply(null,arguments)},s._ScatterNd=function(){return(s._ScatterNd=s.asm.ScatterNd).apply(null,arguments)},s._SearchSorted=function(){return(s._SearchSorted=s.asm.SearchSorted).apply(null,arguments)},s._SelectV2=function(){return(s._SelectV2=s.asm.SelectV2).apply(null,arguments)},s._Selu=function(){return(s._Selu=s.asm.Selu).apply(null,arguments)},s._Sigmoid=function(){return(s._Sigmoid=s.asm.Sigmoid).apply(null,arguments)},s._Sign=function(){return(s._Sign=s.asm.Sign).apply(null,arguments)},s._Sin=function(){return(s._Sin=s.asm.Sin).apply(null,arguments)},s._Sinh=function(){return(s._Sinh=s.asm.Sinh).apply(null,arguments)},s._Softmax=function(){return(s._Softmax=s.asm.Softmax).apply(null,arguments)},s._Softplus=function(){return(s._Softplus=s.asm.Softplus).apply(null,arguments)},s._SparseFillEmptyRows=function(){return(s._SparseFillEmptyRows=s.asm.SparseFillEmptyRows).apply(null,arguments)},s._SparseReshape=function(){return(s._SparseReshape=s.asm.SparseReshape).apply(null,arguments)},s._SparseSegmentReduction=function(){return(s._SparseSegmentReduction=s.asm.SparseSegmentReduction).apply(null,arguments)},s._SparseToDense=function(){return(s._SparseToDense=s.asm.SparseToDense).apply(null,arguments)},s._Sqrt=function(){return(s._Sqrt=s.asm.Sqrt).apply(null,arguments)},s._Square=function(){return(s._Square=s.asm.Square).apply(null,arguments)},s._SquaredDifference=function(){return(s._SquaredDifference=s.asm.SquaredDifference).apply(null,arguments)},s._Step=function(){return(s._Step=s.asm.Step).apply(null,arguments)},s._StridedSlice=function(){return(s._StridedSlice=s.asm.StridedSlice).apply(null,arguments)},s._Sub=function(){return(s._Sub=s.asm.Sub).apply(null,arguments)},s._Sum=function(){return(s._Sum=s.asm.Sum).apply(null,arguments)},s._Tan=function(){return(s._Tan=s.asm.Tan).apply(null,arguments)},s._Tanh=function(){return(s._Tanh=s.asm.Tanh).apply(null,arguments)},s._TensorScatterUpdate=function(){return(s._TensorScatterUpdate=s.asm.TensorScatterUpdate).apply(null,arguments)},s._Tile=function(){return(s._Tile=s.asm.Tile).apply(null,arguments)},s._TopK=function(){return(s._TopK=s.asm.TopK).apply(null,arguments)},s._Transform=function(){return(s._Transform=s.asm.Transform).apply(null,arguments)},s._Transpose=function(){return(s._Transpose=s.asm.Transpose).apply(null,arguments)},s.__FusedMatMul=function(){return(s.__FusedMatMul=s.asm._FusedMatMul).apply(null,arguments)},s._malloc=function(){return(s._malloc=s.asm.malloc).apply(null,arguments)},s._free=function(){return(s._free=s.asm.free).apply(null,arguments)},s.___errno_location=function(){return(s.___errno_location=s.asm.__errno_location).apply(null,arguments)};var $s=s.stackSave=function(){return($s=s.stackSave=s.asm.stackSave).apply(null,arguments)},As=s.stackRestore=function(){return(As=s.stackRestore=s.asm.stackRestore).apply(null,arguments)},Pe=s.stackAlloc=function(){return(Pe=s.stackAlloc=s.asm.stackAlloc).apply(null,arguments)};s.dynCall_iijjiiii=function(){return(s.dynCall_iijjiiii=s.asm.dynCall_iijjiiii).apply(null,arguments)},s.dynCall_jiji=function(){return(s.dynCall_jiji=s.asm.dynCall_jiji).apply(null,arguments)},s.cwrap=Es;var tr;tn=function $(){tr||Ds(),tr||(tn=$)};function Ds($){if(kt>0||(Me(),kt>0))return;function O(){tr||(tr=!0,s.calledRun=!0,!C&&(Ct(),o(s),s.onRuntimeInitialized&&s.onRuntimeInitialized(),Jn()))}s.setStatus?(s.setStatus("Running..."),setTimeout(function(){setTimeout(function(){s.setStatus("")},1),O()},1)):O()}if(s.preInit)for(typeof s.preInit=="function"&&(s.preInit=[s.preInit]);s.preInit.length>0;)s.preInit.pop()();Ds();var xn;c&&(xn={uncaughtException:process.listeners("uncaughtException").filter(function($){return!c.uncaughtException.indexOf($)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function($){return!c.unhandledRejection.indexOf($)>-1})});var $n;if(typeof a<"u")$n=a;else if(typeof WasmBackendModuleThreadedSimd<"u")$n=WasmBackendModuleThreadedSimd;else throw new Error("Could not find wasm module in post.js");if(xn){var Fs=$n._dispose;$n._dispose=function(){Fs(),xn.uncaughtException.forEach(function($){process.removeListener("uncaughtException",$)}),xn.unhandledRejection.forEach(function($){process.removeListener("unhandledRejection",$)})}}return a.ready}})();n.exports=e})(cm);var i$=cm.exports,lm=qa(i$),u$=Object.freeze({__proto__:null,default:lm});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const pm=um||a$,c$=lm||u$;class l$ extends Ei{constructor(t){super(),this.wasm=t,this.dataIdNextNumber=1,this.wasm.tfjs.initWithThreadsCount(y$),this.wasm.tfjs.getThreadsCount(),this.dataIdMap=new Lm(this,Zh())}write(t,e,r){const a={id:this.dataIdNextNumber++};return this.move(a,t,e,r,1),a}numDataIds(){return this.dataIdMap.numDataIds()}async time(t){const e=Rn();return t(),{kernelMs:Rn()-e}}move(t,e,r,a,s){const o=this.dataIdNextNumber++;if(a==="string"){const i=e;this.dataIdMap.set(t,{id:o,stringBytes:i,shape:r,dtype:a,memoryOffset:null,refCount:s});return}const u=P(r),c=u*sr(a),l=this.wasm._malloc(c)>>>0;this.dataIdMap.set(t,{id:o,memoryOffset:l,shape:r,dtype:a,refCount:s}),this.wasm.tfjs.registerTensor(o,u,l),e!=null&&this.wasm.HEAPU8.set(new Uint8Array(e.buffer,e.byteOffset,c),l)}async read(t){return this.readSync(t)}readSync(t,e,r){const{memoryOffset:a,dtype:s,shape:o,stringBytes:u}=this.dataIdMap.get(t);if(s==="string")return(e==null||e===0)&&(r==null||r>=u.length)?u:u.slice(e,r);e=e||0,r=r||P(o);const c=sr(s),l=this.wasm.HEAPU8.slice(a+e*c,a+r*c);return m$(l.buffer,s)}disposeData(t,e=!1){if(this.dataIdMap.has(t)){const r=this.dataIdMap.get(t);if(r.refCount--,!e&&r.refCount>0)return!1;this.wasm._free(r.memoryOffset),this.wasm.tfjs.disposeData(r.id),this.dataIdMap.delete(t)}return!0}refCount(t){return this.dataIdMap.has(t)?this.dataIdMap.get(t).refCount:0}incRef(t){const e=this.dataIdMap.get(t);e!=null&&e.refCount++}floatPrecision(){return 32}getMemoryOffset(t){return this.dataIdMap.get(t).memoryOffset}dispose(){this.wasm.tfjs.dispose(),"PThread"in this.wasm&&this.wasm.PThread.terminateAllThreads(),this.wasm=null}memory(){return{unreliable:!1}}makeOutput(t,e,r,a){let s;if(r==null)s=this.write(a??null,t,e);else{const o=this.dataIdNextNumber++;s={id:o},this.dataIdMap.set(s,{id:o,memoryOffset:r,shape:t,dtype:e,refCount:1});const u=P(t);this.wasm.tfjs.registerTensor(o,u,r)}return{dataId:s,shape:t,dtype:e}}typedArrayFromHeap({shape:t,dtype:e,dataId:r}){const a=this.wasm.HEAPU8.buffer,{memoryOffset:s}=this.dataIdMap.get(r),o=P(t);switch(e){case"float32":return new Float32Array(a,s,o);case"int32":return new Int32Array(a,s,o);case"bool":return new Uint8Array(a,s,o);default:throw new Error(`Unknown dtype ${e}`)}}}function p$(n){return(t,e)=>(Oh(n,{credentials:"same-origin"}).then(r=>{r.ok||t.env.a(`failed to load wasm binary file at '${n}'`),r.arrayBuffer().then(a=>{WebAssembly.instantiate(a,t).then(s=>{e(s.instance,s.module)})})}),{})}function dm(n,t,e){let r="tfjs-backend-wasm.wasm";return n&&t?r="tfjs-backend-wasm-threaded-simd.wasm":n&&(r="tfjs-backend-wasm-simd.wasm"),$r!=null&&$r[r]!=null?$r[r]:e+r}async function d$(){const[n,t]=await Promise.all([Z().getAsync("WASM_HAS_SIMD_SUPPORT"),Z().getAsync("WASM_HAS_MULTITHREAD_SUPPORT")]);return new Promise((e,r)=>{const a={};a.locateFile=(u,c)=>{if(u.endsWith(".worker.js")){const l=o$.replace(/\n/g,"\\n"),i=new Blob([l],{type:"application/javascript"});return URL.createObjectURL(i)}return u.endsWith(".wasm")?dm(n,t,xr??c):c+u},mm&&(a.instantiateWasm=p$(dm(n,t,xr??"")));let s=!1;a.onAbort=()=>{if(s||ys)return;ys=!0,r({message:"Make sure the server can serve the `.wasm` file relative to the bundled js file. For more details see https://github.com/tensorflow/tfjs/blob/master/tfjs-backend-wasm/README.md#using-bundlers"})};let o;t&&n&&f$==null?(a.mainScriptUrlOrBlob=new Blob(["var WasmBackendModuleThreadedSimd = "+pm.toString()],{type:"text/javascript"}),o=pm(a)):o=c$(a),o.then(u=>{s=!0,ys=!1;const c=null;u.tfjs={init:u.cwrap("init",null,[]),initWithThreadsCount:u.cwrap("init_with_threads_count",null,["number"]),getThreadsCount:u.cwrap("get_threads_count","number",[]),registerTensor:u.cwrap("register_tensor",null,["number","number","number"]),disposeData:u.cwrap("dispose_data",c,["number"]),dispose:u.cwrap("dispose",c,[])},e({wasm:u})}).catch(r)})}function m$(n,t){switch(t){case"float32":return new Float32Array(n);case"int32":return new Int32Array(n);case"bool":return new Uint8Array(n);default:throw new Error(`Unknown dtype ${t}`)}}const h$=["tfjs-backend-wasm.wasm","tfjs-backend-wasm-simd.wasm","tfjs-backend-wasm-threaded-simd.wasm"];let f$=null,xr=null,$r={},ys=!1,mm=!1;function g$(n,t=!1){if(ys)throw new Error("The WASM backend was already initialized. Make sure you call `setWasmPaths()` before you call `tf.setBackend()` or `tf.ready()`");if(typeof n=="string")xr=n;else{$r=n;const e=h$.filter(r=>$r[r]==null);if(e.length>0)throw new Error(`There were no entries found for the following binaries: ${e.join(",")}. Please either call setWasmPaths with a map providing a path for each binary, or with a string indicating the directory where all the binaries can be found.`)}mm=t}let y$=-1;/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */ef("wasm",async()=>{const{wasm:n}=await d$();return new l$(n)},2);var b$=""+new URL("tfjs-backend-wasm-BIA8cDLW.wasm",self.location.href).href,hm=""+new URL("tfjs-backend-wasm-simd-BrM3BlWr.wasm",self.location.href).href;const Xn=22050,Ft=88,bs=43844,fm=256,w$=172,ws=15,gm=ws*fm,di=bs-2*gm,Ar=w$-2*ws,_$=.002,I$=1e-4,N$=n=>Math.ceil(n/di),ym=n=>{let t=0;for(const e of n)t=Math.max(t,Math.abs(e));return t},S$=(n,t)=>{const e=new Float32Array(bs),r=t*di-gm,a=Math.max(0,r);return e.set(n.subarray(a,Math.min(n.length,r+bs)),a-r),e},k$=(n,t)=>ym(n)<=Math.max(I$,t*_$),bm=n=>n*Ar*Ft,wm=n=>n.subarray(ws*Ft,(ws+Ar)*Ft),_m=n=>{const t=Math.floor(n/Ar);return(t*di+(n-t*Ar)*fm)*1e3/Xn},v$=.6,T$=.3,E$=5,x$=11,Im=n=>{let t=0;for(const e of n)t=Math.max(t,e);return t},$$=({frames:n,onsets:t})=>{const e=new Float32Array(n.length);for(let s=2*Ft;s<n.length;s++)e[s]=Math.max(0,Math.min(n[s]-n[s-Ft],n[s]-n[s-2*Ft]));const r=Im(e);if(r===0)return t;const a=Im(t)/r;return t.map((s,o)=>Math.max(s,e[o]*a))},A$=n=>{const t=[];for(let e=n.length-1;e>=0;e--){const r=n[e];if(r<=v$)continue;const a=e>=Ft?n[e-Ft]:0,s=e+Ft<n.length?n[e+Ft]:0;r>a&&r>s&&t.push(e)}return t},D$=(n,t,e)=>{const r=n.length/Ft;let a=0,s=t+1;for(;s<r&&a<x$;)a=n[s*Ft+e]<T$?a+1:0,s++;return s-a};function F$(n){const t=n.frames.slice(),e=[];for(const r of A$($$(n))){const a=r%Ft,s=Math.floor(r/Ft),o=D$(t,s,a);if(o-s<=E$)continue;const u=Math.max(0,a-1),c=Math.min(Ft-1,a+1);for(let l=s;l<o;l++)t.fill(0,l*Ft+u,l*Ft+c+1);e.push({pitch:a,startFrame:s,endFrame:o})}return e.sort((r,a)=>r.startFrame-a.startFrame||r.pitch-a.pitch)}const O$=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],C$=n=>{const t=O$[n%12],e=Math.floor(n/12)-1;return`${t}${e}`},R$=21,M$=Math.round(.018*Xn),Nm=Math.round(.1*Xn),B$=[1,2,3],P$=30,L$=120,W$=105,z$=.9,V$=(n,t,e)=>{const r=2*Math.PI*e/Xn;let a=0,s=0;for(let o=0;o<Nm&&t+o<n.length;o++){const u=n[t+o]*(.5-.5*Math.cos(2*Math.PI*o/Nm));a+=u*Math.cos(r*o),s+=u*Math.sin(r*o)}return Math.hypot(a,s)},H$=(n,t,e)=>{const r=440*2**((t-69)/12),a=Math.round(e*Xn/1e3)+M$;return B$.map(s=>s*r).filter(s=>s<Xn/2).reduce((s,o)=>s+V$(n,a,o),0)};function U$(n,t){const e=n.map(({pitch:s,startFrame:o,endFrame:u})=>{const c=R$+s,l=_m(o);return{midi:c,startMs:l,endMs:_m(u),loudness:H$(t,c,l)}}),r=e.map(s=>s.loudness).sort((s,o)=>s-o),a=r[Math.floor((r.length-1)*z$)]||1;return e.map(({loudness:s,...o})=>({...o,velocity:Math.round(Math.max(P$,Math.min(L$,W$*Math.sqrt(s/a))))}))}const j$=n=>n.flatMap(({midi:t,startMs:e,endMs:r,velocity:a},s)=>{const o={noteId:`audio-${s}`,note:C$(t),transpose:0,instrumentId:"salamander"};return[{...o,type:"on",time:e,velocity:a},{...o,type:"off",time:r}]}).sort((t,e)=>t.time-e.time||(t.type===e.type?0:t.type==="off"?-1:1)),G$=["Identity_1","Identity_2"],mi=n=>self.postMessage(n),q$=async n=>{const t=e=>new URL(e,self.location.href).href;if(Z().set("WASM_HAS_MULTITHREAD_SUPPORT",!1),g$({"tfjs-backend-wasm.wasm":t(b$),"tfjs-backend-wasm-simd.wasm":t(hm),"tfjs-backend-wasm-threaded-simd.wasm":t(hm)}),!await Qh("wasm"))throw new Error("WebAssembly could not start");return KS(n)},K$=async(n,t)=>{const e=N$(t.length),r=ym(t),a=e*Ar*Ft,s={frames:new Float32Array(a),onsets:new Float32Array(a)};for(let o=0;o<e;o++){const u=S$(t,o);if(!k$(u,r)){const c=ct(()=>n.execute(jl(u,[1,bs,1]),G$)),[l,i]=await Promise.all(c.map(p=>p.data()));c.forEach(p=>p.dispose()),s.frames.set(wm(l),bm(o)),s.onsets.set(wm(i),bm(o))}mi({type:"progress",progress:(o+1)/e})}return s};self.onmessage=async({data:{samples:n,modelUrl:t}})=>{try{const e=await K$(await q$(t),n);mi({type:"done",events:j$(U$(F$(e),n))})}catch(e){mi({type:"failed",message:e instanceof Error?e.message:String(e)})}}})();
