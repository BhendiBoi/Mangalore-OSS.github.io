import{$r as e,A as t,Fa as n,Fi as r,Fr as i,G as a,Ja as o,Lt as s,U as c,Wi as l,Xa as u,Yt as d,_a as f,_r as p,ar as m,bt as h,do as g,dr as _,ea as v,ft as y,ir as b,j as x,no as S,or as C,pa as w,qa as T,ro as E,ta as D,tr as O,yt as k}from"./three.core-DbXhRA8X.js";import{t as ee}from"./three.module-C8Z8bV9w.js";import{n as te}from"./lean-ChA18DvN.js";import{i as A,n as ne,r as j,t as M}from"./reveal-Dwn2kKYU.js";import{n as N,t as P}from"./Pass-C6e_BuDg.js";var F={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},re=class extends N{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof D?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=T.clone(e.uniforms),this.material=new D({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new P(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},I=class extends N{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},L=class extends N{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},R=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new S);this._width=n.width,this._height=n.height,t=new g(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:d}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new re(F),this.copyPass.material.blending=0,this.timer=new n}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}I!==void 0&&(r instanceof I?n=!0:r instanceof L&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new S);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},z={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new c(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},B=class e extends N{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new S(256,256):new S(e.x,e.y),this.clearColor=new c(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new g(i,a,{type:d,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new g(i,a,{type:d,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new g(i,a,{type:d,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=z;this.highPassUniforms=T.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new D({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new S(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=T.clone(F.uniforms),this.blendMaterial=new D({uniforms:this.copyUniforms,vertexShader:F.vertexShader,fragmentShader:F.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new c,this._oldClearAlpha=1,this._basic=new C,this._fsQuad=new P(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new S(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new D({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new S(.5,.5)},direction:{value:new S(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new D({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};B.BlurDirectionX=new S(1,0),B.BlurDirectionY=new S(0,1);var V={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},H=class extends N{constructor(){super(),this.isOutputPass=!0,this.uniforms=T.clone(V.uniforms),this.material=new r({name:V.name,uniforms:this.uniforms,vertexShader:V.vertexShader,fragmentShader:V.fragmentShader}),this._fsQuad=new P(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},a.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},U={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new S},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new b},cameraProjectionMatrixInverse:{value:new b},cameraWorldMatrix:{value:new b},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new E(-1,-1,-1)},sceneBoxMax:{value:new E(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},W={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},G={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function ie(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=ae(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new E(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new y(i,t,t);return a.wrapS=l,a.wrapT=l,a.needsUpdate=!0,a}function ae(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var K={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:oe(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new S},cameraProjectionMatrixInverse:{value:new b},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function oe(e,t,n){let r=se(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function se(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new E(Math.cos(a),Math.sin(a),o))}return r}var ce=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,x=b=0,C=S=1,w=0):g>=v?(y=1,x=b=0,S=1,C=0,w=1):(b=y=0,S=x=1,C=0,w=1):_<v?(b=y=0,x=1,S=0,w=C=1):g<v?(y=0,b=1,S=x=0,w=C=1):(y=0,b=1,x=0,C=S=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,ee=v-w+2*d,te=g-1+3*d,A=_-1+3*d,ne=v-1+3*d,j=c&255,M=l&255,N=u&255,P=this.perm[j+this.perm[M+this.perm[N]]]%12,F=this.perm[j+y+this.perm[M+b+this.perm[N+x]]]%12,re=this.perm[j+S+this.perm[M+C+this.perm[N+w]]]%12,I=this.perm[j+1+this.perm[M+1+this.perm[N+1]]]%12,L=.6-g*g-_*_-v*v;L<0?r=0:(L*=L,r=L*L*this._dot3(this.grad3[P],g,_,v));let R=.6-T*T-E*E-D*D;R<0?i=0:(R*=R,i=R*R*this._dot3(this.grad3[F],T,E,D));let z=.6-O*O-k*k-ee*ee;z<0?a=0:(z*=z,a=z*z*this._dot3(this.grad3[re],O,k,ee));let B=.6-te*te-A*A-ne*ne;return B<0?o=0:(B*=B,o=B*B*this._dot3(this.grad3[I],te,A,ne)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,ee=T>E?8:0,te=w>D?4:0,A=T>D?2:0,ne=+(E>D),j=O+k+ee+te+A+ne,M=+(a[j][0]>=3),N=+(a[j][1]>=3),P=+(a[j][2]>=3),F=+(a[j][3]>=3),re=+(a[j][0]>=2),I=+(a[j][1]>=2),L=+(a[j][2]>=2),R=+(a[j][3]>=2),z=+(a[j][0]>=1),B=+(a[j][1]>=1),V=+(a[j][2]>=1),H=+(a[j][3]>=1),U=w-M+c,W=T-N+c,G=E-P+c,ie=D-F+c,ae=w-re+2*c,K=T-I+2*c,oe=E-L+2*c,se=D-R+2*c,ce=w-z+3*c,le=T-B+3*c,q=E-V+3*c,ue=D-H+3*c,J=w-1+4*c,Y=T-1+4*c,de=E-1+4*c,et=D-1+4*c,tt=h&255,X=g&255,nt=_&255,rt=v&255,it=o[tt+o[X+o[nt+o[rt]]]]%32,at=o[tt+M+o[X+N+o[nt+P+o[rt+F]]]]%32,ot=o[tt+re+o[X+I+o[nt+L+o[rt+R]]]]%32,st=o[tt+z+o[X+B+o[nt+V+o[rt+H]]]]%32,ct=o[tt+1+o[X+1+o[nt+1+o[rt+1]]]]%32,Z=.6-w*w-T*T-E*E-D*D;Z<0?l=0:(Z*=Z,l=Z*Z*this._dot4(i[it],w,T,E,D));let Q=.6-U*U-W*W-G*G-ie*ie;Q<0?u=0:(Q*=Q,u=Q*Q*this._dot4(i[at],U,W,G,ie));let lt=.6-ae*ae-K*K-oe*oe-se*se;lt<0?d=0:(lt*=lt,d=lt*lt*this._dot4(i[ot],ae,K,oe,se));let $=.6-ce*ce-le*le-q*q-ue*ue;$<0?f=0:($*=$,f=$*$*this._dot4(i[st],ce,le,q,ue));let ut=.6-J*J-Y*Y-de*de-et*et;return ut<0?p=0:(ut*=ut,p=ut*ut*this._dot4(i[ct],J,Y,de,et)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},le=class t extends N{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ie(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new g(this.width,this.height,{type:d,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new D({defines:Object.assign({},U.defines),uniforms:T.clone(U.uniforms),vertexShader:U.vertexShader,fragmentShader:U.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new _,this.normalMaterial.blending=0,this.pdMaterial=new D({defines:Object.assign({},K.defines),uniforms:T.clone(K.uniforms),vertexShader:K.vertexShader,fragmentShader:K.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new D({defines:Object.assign({},W.defines),uniforms:T.clone(W.uniforms),vertexShader:W.vertexShader,fragmentShader:W.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new D({uniforms:T.clone(F.uniforms),vertexShader:F.vertexShader,fragmentShader:F.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new D({uniforms:T.clone(G.uniforms),vertexShader:G.vertexShader,fragmentShader:G.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new P(null),this._originalClearColor=new c,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new h;e.format=k,e.type=u,this.normalRenderTarget=new g(this.width,this.height,{minFilter:p,magFilter:p,type:d,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=oe(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,0xffffff,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,0xffffff,1),this.output){case t.OUTPUT.Off:break;case t.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(t=64){let n=new ce,r=t*t*4,i=new Uint8Array(r);for(let e=0;e<t;e++)for(let r=0;r<t;r++){let a=e,o=r;i[(e*t+r)*4]=(n.noise(a,o)*.5+.5)*255,i[(e*t+r)*4+1]=(n.noise(a+t,o)*.5+.5)*255,i[(e*t+r)*4+2]=(n.noise(a,o+t)*.5+.5)*255,i[(e*t+r)*4+3]=(n.noise(a+t,o+t)*.5+.5)*255}let a=new y(i,t,t,e,o);return a.wrapS=l,a.wrapT=l,a.needsUpdate=!0,a}};le.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var q=Math.PI/180,ue=O.clamp,J=O.smoothstep,Y=O.lerp,de=12.876,et=12.45;function tt(e){let t=(e-et)*15*q,n=de*q,r=22*q,i=Math.asin(Math.sin(n)*Math.sin(r)+Math.cos(n)*Math.cos(r)*Math.cos(t)),a=-Math.cos(r)*Math.sin(t),o=Math.sin(r)*Math.cos(n)-Math.cos(r)*Math.cos(t)*Math.sin(n);return{el:i/q,az:(Math.atan2(a,o)/q+360)%360}}var X=[[-18,[.0035,.0048,.012],[.014,.015,.02],[.022,.017,.013],[.42,.55,.9],.13,1.5],[-9,[.007,.013,.04],[.03,.036,.062],[.05,.032,.03],[.42,.55,.9],.12,1.45],[-4,[.022,.046,.125],[.13,.12,.17],[.42,.17,.1],[.9,.5,.4],.05,1.36],[0,[.055,.12,.28],[.34,.3,.32],[.95,.42,.18],[1,.42,.16],.8,1.42],[6,[.09,.2,.46],[.5,.52,.56],[.98,.68,.4],[1,.6,.3],3.3,1.38],[18,[.12,.28,.61],[.6,.69,.78],[.95,.83,.67],[1,.77,.5],4.6,1.08],[45,[.13,.31,.66],[.62,.74,.86],[.93,.88,.78],[1,.84,.6],5.2,.92],[80,[.12,.3,.68],[.62,.75,.88],[.88,.87,.82],[1,.92,.78],5.6,.86]];function nt(e){let t=0;for(;t<X.length-2&&X[t+1][0]<e;)t++;let n=X[t],r=X[t+1],i=ue((e-n[0])/(r[0]-n[0]),0,1),a=e=>n[e].map((t,n)=>Y(t,r[e][n],i));return{zen:a(1),hor:a(2),band:a(3),sun:a(4),power:Y(n[5],r[5],i),exp:Y(n[6],r[6],i)}}function rt(){let e={s:{value:new E(0,1,0)},t:A.uTime,env:{value:0},zen:{value:new E},hor:{value:new E},band:{value:new E},sunC:{value:new E(1,1,1)},night:M.night,ovc:{value:0},grey:{value:new E},flash:M.flash,disc:{value:1}},t=new D({side:1,depthWrite:!1,fog:!1,uniforms:e,vertexShader:`varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,fragmentShader:`varying vec3 d; uniform vec3 s,zen,hor,band,sunC,grey; uniform float t,env,night,ovc,flash,disc;
    float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    float fb(vec2 p){ float a=.5,r=0.; for(int i=0;i<6;i++){ r+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return r; }
    void main(){ vec3 v=normalize(d); float y=clamp(v.y,0.,1.), m=clamp(dot(v,s),0.,1.), side=.5+.5*dot(normalize(v.xz+1e-5),normalize(s.xz+1e-5)); float low=1.-smoothstep(0.,.35,s.y);
      vec3 c=mix(hor,zen,pow(y,.52)); c=mix(c,band,pow(1.-y,mix(7.,5.,low))*mix(.55,.25+.7*side*side,low)); c+=sunC*(pow(m,9.)*.16+pow(m,120.)*.4)*(1.-night)*disc;
      vec2 p=v.xz/(y+.16)*1.15+t*.0025; float q=fb(p), k=smoothstep(.5,.78,q)*smoothstep(.02,.2,y), lit=clamp((q-fb(p+s.xz*.09))*3.4+.62,0.,1.); vec3 cl=mix(mix(zen,hor,.7)*.95,mix(hor,sunC,.55)*1.25+.12*(1.-night)*hor,lit); cl=mix(cl,vec3(.0125,.0115,.0125)*(.7+.6*lit),night); /* over a lit city the clouds are a faint warm grey; in the night videos the sky is simply black */ c=mix(c,cl,k*.88);
      c+=sunC*smoothstep(.99965,.9999,m)*28.*(1.-env)*(1.-k)*disc;
      if(night>.01){ vec2 sp=vec2(atan(v.z,v.x)*70.,asin(clamp(v.y,-1.,1.))*110.), id=floor(sp); float r=h(id); vec2 o=fract(sp)-.5-.3*(vec2(h(id+3.),h(id+7.))-.5); c+=vec3(.8,.88,1.)*step(.988,r)*smoothstep(.11,.0,length(o))*(.35+.65*h(id+t*.00001))*night*(1.-k)*smoothstep(.05,.4,y)*.5*(1.-env); }
      if(ovc>.001){ vec2 a=v.xz/(y+.22); float w=fb(a*.9+t*.012)*.6+fb(a*2.3-t*.02)*.4; vec3 g=grey*mix(1.,.42+1.0*w,smoothstep(.02,.3,y)); g*=1.+.25*pow(m,3.); g+=vec3(.7,.78,1.)*flash*(.35+w); c=mix(c,g,ovc); }
      if(v.y<0.) c=mix(c,mix(vec3(.36,.29,.21)*dot(hor,vec3(.45)),grey*.5,ovc*.7),smoothstep(0.,-.12,v.y)*env); c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.08,1.,.9),env*.55*(1.-night)); c+=env*night*vec3(.02,.019,.02); gl_FragColor=vec4(c*1.12,1.); }`}),n=new m(new w(1,48,32),t);return n.frustumCulled=!1,n.renderOrder=-1,n.name=`sky`,n}var it=640,at=420,ot=[],st=0;function ct(){let e=new x,n=new Float32Array(it*3),r=new Float32Array(it*3),a=new Float32Array(it);e.setAttribute(`position`,new t(n,3)),e.setAttribute(`color`,new t(r,3)),e.setAttribute(`size`,new t(a,1));let o=new D({transparent:!0,depthWrite:!1,blending:2,uniforms:{scale:{value:600},rain:M.rain,dens:{value:.0013}},vertexShader:`attribute vec3 color; attribute float size; varying vec3 c; uniform float scale,rain,dens; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); float z=-p.z, f=dens*z; c=color*mix(exp(-f*f*.55),1.,.12); gl_Position=projectionMatrix*p; gl_PointSize=clamp(size*(1.+rain*1.3)*scale/max(z,.4),1.5,420.); }`,fragmentShader:`varying vec3 c; uniform float rain; void main(){ float r=length(gl_PointCoord-.5)*2.; if(r>1.) discard; float core=smoothstep(.16,.0,r), halo=pow(max(0.,1.-r),3.); gl_FragColor=vec4(c*(core*5.+halo*mix(.32,.6,rain)),1.); }`}),s=new i(e,o);return s.frustumCulled=!1,s.renderOrder=5,s.name=`glow`,s.userData={P:n,C:r,S:a,n:0},s}var Z=260,Q=5,lt={pool:{mix:{blending:2},frag:`float two=c.b<0.?0.:1.; float y=q.y, x=(q.x-.5)*2., o=two*.3*(1.-smoothstep(0.,.45,y)), w=mix(.2,.62,smoothstep(0.,.75,y)); float a=exp(-pow((x-o)/w,2.)*1.9)+exp(-pow((x+o)/w,2.)*1.9); a*=smoothstep(0.,.13,y)*exp(-y*2.6)*(1.-smoothstep(.72,1.,y))*(1.-smoothstep(.8,1.,abs(x))); a*=.86+.28*n(w3.xz*7.); gl_FragColor=vec4(vec3(c.r,c.g,abs(c.b))*a,1.);`},shade:{mix:{blending:1},frag:`vec2 d=abs(q-.5)*2.; float a=(1.-smoothstep(.62,1.,d.x))*(1.-smoothstep(.8,1.,d.y)); gl_FragColor=vec4(0.,0.,0.,a*c.r);`},wet:{mix:{blending:2},frag:`float r=n(w3.xz*vec2(13.,13.)+vec2(0.,t*2.4))*.55+n(w3.xz*31.-t*4.)*.45; float x=abs(q.x-.5+(r-.5)*.5)*2., a=pow(max(0.,1.-x),1.6)*pow(max(0.,sin(3.14159*clamp(q.y,0.,1.))),1.5); a*=mix(.62,1.2,smoothstep(.2,.8,r)); gl_FragColor=vec4(c*a,1.);`}};function $(e){let n=Z*Q*2,r=new x,i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n*3),s=[];for(let e=0;e<Z;e++)for(let t=0;t<Q;t++){let n=(e*Q+t)*2;t<4&&s.push(n,n+1,n+2,n+1,n+3,n+2)}r.setAttribute(`position`,new t(i,3)),r.setAttribute(`span`,new t(a,3)),r.setAttribute(`color`,new t(o,3)),r.setIndex(s);let c=new D({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,...lt[e].mix,uniforms:{t:A.uTime},vertexShader:`attribute vec3 color, span; varying vec3 c, k, w3; void main(){ c=color; k=span; w3=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 c, k, w3; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } void main(){ vec2 q=vec2(k.x/k.y,k.z); ${lt[e].frag} }`}),l=new m(r,c);return l.frustumCulled=!1,l.renderOrder=e===`shade`?1:3,l.name=`light-`+e,l.userData={P:i,U:a,C:o,n:0},l}function ut(e){let t=new D({depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,blending:5,blendSrc:208,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{on:{value:0},dens:e},vertexShader:`attribute vec3 color; attribute float up; varying vec3 c; varying vec2 q; varying float s, z; void main(){ c=color; q=uv; s=up; vec4 p=modelViewMatrix*vec4(position,1.); z=-p.z; gl_Position=projectionMatrix*p; }`,fragmentShader:`varying vec3 c; varying vec2 q; varying float s, z; uniform float on,dens; void main(){ float x=abs(q.x-.5)*2., y=q.y, cone=exp(-pow(x/mix(.42,.95,y),2.)*2.)*pow(1.-y,1.2)*smoothstep(0.,.03,y), g1=length((q-vec2(.2,.3))*vec2(1.5,1.)), g2=length((q-vec2(.72,.3))*vec2(1.5,1.)), wall=(.5+.75*exp(-g1*g1*9.)+.75*exp(-g2*g2*9.))*mix(1.,.45,y)*smoothstep(0.,.08,y)*smoothstep(1.,.9,y)*smoothstep(1.,.94,x); float f=dens*z; gl_FragColor=vec4(c*mix(wall,cone,s)*on*7.*exp(-f*f),1.); }`}),n=new m(new x,t);n.frustumCulled=!1,n.renderOrder=1,n.name=`walllight`,n.visible=!1;let r=[],i=[],a=[],o=[],c=[];return n.userData.add=(e,t)=>{let l=e.b[0]-e.a[0],u=e.b[1]-e.a[1],d=Math.hypot(l,u),f=e.off??.3,p=u/d*f,m=-l/d*f,h=r.length/3;for(let[n,s,c,l]of[[e.a,e.y[0],0,0],[e.b,e.y[0],1,0],[e.b,e.y[1],1,1],[e.a,e.y[1],0,1]])r.push(n[0]+p,t+s,-(n[1]+m)),i.push(c,l),a.push(...(e.warm?[1.15,.78,.42]:[.92,1.02,1.03]).map(t=>t*(e.k??1))),o.push(+!!e.up);c.push(h,h+1,h+2,h,h+2,h+3);let g=new x;for(let[e,t,n]of[[`position`,r,3],[`uv`,i,2],[`color`,a,3],[`up`,o,1]])g.setAttribute(e,new s(t,n));g.setIndex(c),n.geometry.dispose(),n.geometry=g},n}var dt={rain:[0,.035,.45,1],wet:[0,.92,1,1],pool:[0,.55,.72,1],run:[0,.1,.45,1],flood:[-.2,-.1,-.06,.02],cloud:[0,.72,.96,1],haze:[0,.14,.42,1]},en=e=>{let t=Math.min(2,Math.floor(e)),n=e-t,r={};for(let e in dt)r[e]=Y(dt[e][t],dt[e][t+1],n);return r},tn=e=>e>0?Math.min(3,1+2*e):0;function nn(e){let{scene:t,camera:n,renderer:r,sun:i,sky:a,height:o,fleet:s}=e,c=a.material.uniforms,l={hour:15.4,sky:0,s:0,drift:!1,applied:0,exposure:.92,lightning:!0,el:47},u=new ee(r),d=new v,p=new E,m=null,h=0,g=-1,_=14,y=null,b=!1,x=0,S=ct(),C=$(`pool`),w=$(`shade`),T=$(`wet`),D=ut(S.material.uniforms.dens);t.add(w,C,T,S,D);let O=[],k=e=>{for(let t of e){if(t.wash){D.userData.add(t.wash,o(...t.wash.g||[t.e,t.n])),D.userData.at||=t;continue}let e=o(t.e,t.n,t.on?1e9:void 0),n=t.arm*q,r=(r,i,a)=>O.push({e:t.e+Math.sin(n)*r+Math.cos(n)*i,n:t.n+Math.cos(n)*r-Math.sin(n)*i,y:e+t.H+a,g:e,k:t.k??1,warm:!!t.warm,phase:(t.e*7.3+t.n*3.1)%1});if(t.heads)for(let e of t.heads)r(...e);else r(1.55,0,0),t.double&&!t.one&&r(.9,1.7,.28)}};k(e.lamps);let N=[],P=new f(`#fff0d2`,0,40,.5,.8,1);P.visible=!1,t.add(P,P.target);let F=()=>J(-l.el,-3.5,3);function re(){let e=tt(l.hour),n=nt(e.el),a=J(e.el,-7,14),o=en(l.s),s=o.haze,u=o.cloud;l.applied=l.s,l.el=e.el;let d=e.el<-5,f=(d?128:e.az)*q,m=(d?52:Math.max(2.5,e.el))*q;p.set(Math.sin(f)*Math.cos(m),Math.sin(m),-Math.cos(f)*Math.cos(m)),i.userData.dir=p.clone(),c.s.value.set(Math.sin(e.az*q)*Math.cos(e.el*q),Math.sin(e.el*q),-Math.cos(e.az*q)*Math.cos(e.el*q));for(let[e,t]of[[`zen`,n.zen],[`hor`,n.hor],[`band`,n.band],[`sunC`,n.sun]])c[e].value.set(...t);c.disc.value=J(e.el,-3,1)*(1-J(u,.25,.7)),c.ovc.value=u;let _=Y(.012,.6,a**1.4)*Y(1,.62,s);c.grey.value.set(_*.93,_*.99,_*1.07),a<.5&&c.grey.value.add(new E(.012,.011,.0115)),M.night.value=1-J(e.el,-5,3.5),M.dim.value=Math.max(M.night.value,s*.6),M.day.value=a,i.color.setRGB(...n.sun),i.intensity=n.power*Y(1,.07,u),M.hazeD.value.copy(c.s.value),M.hazeC.value.set(...n.sun).multiplyScalar((.34+.26*(1-J(e.el,8,30)))*c.disc.value*J(e.el,-4,6)*(1-.5*J(e.el,20,60)));let v=new E(...n.hor).lerp(new E(...n.band),.35),y=new E(.62,.65,.62).multiplyScalar(a**1.2).lerp(v,.25+.6*(1-J(e.el,0,25))).lerp(c.grey.value.clone().multiplyScalar(1.05),u);t.fog.color.setRGB(y.x,y.y,y.z),t.fog.density=.0013+.0125*s**1.25,S.material.uniforms.dens.value=t.fog.density,l.exposure=Y(n.exp,n.exp*1.12,u),r.toneMappingExposure=l.exposure*(l.boost||1),t.environmentIntensity=Y(1.12,1.25,Math.max(u*a,1-a));let x=M.night.value>.04;x!==b&&(b=x,P.visible=x),I(),h=1,g=.5}function I(){y||=e.boards();let t=M.night.value;for(let e of y)e.m.emissiveIntensity=e.k*t}function L(){let e=a.parent;d.add(a),c.env.value=1;let n=c.flash.value;c.flash.value=0;let r=u.fromScene(d,.01,.1,10);c.env.value=0,c.flash.value=n,e.add(a),t.environment=r.texture,m?.dispose(),m=r}let R,z=(e,t)=>{let n=o(e,t,R);return R!==void 0&&n<R-1.5?R:n},B=(e,t,n,r,i,a,o=.03)=>{let s=e.userData;if(s.n>=Z)return;let c=s.n++*Q*2,l=n[0]-t[0],u=n[1]-t[1],d=Math.hypot(l,u)||1,f=u/d,p=-l/d;for(let e=0;e<Q;e++){let n=e/4,d=t[0]+l*n,m=t[1]+u*n,h=(r+(i-r)*n)/2;for(let t of[-1,1]){let r=(c+e*2+ +(t>0))*3,i=d+f*h*t,l=m+p*h*t;s.P[r]=i,s.P[r+1]=z(i,l)+o,s.P[r+2]=-l,s.U[r]=t>0?2*h:0,s.U[r+1]=2*h,s.U[r+2]=n,s.C[r]=a[0],s.C[r+1]=a[1],s.C[r+2]=a[2]}}},V=(e,t,n,r,i)=>{let a=S.userData;if(a.n>=it)return;let o=a.n++;a.P[o*3]=e,a.P[o*3+1]=t,a.P[o*3+2]=-n,a.C.set(r,o*3),a.S[o]=i};function H(r,i,a,s,c,l){if(M.wet.value<.15||c<.02)return;let u=n.position.x,d=-n.position.z,f=o(r,a,i),p=Math.max(.15,i-f),m=Math.max(.3,n.position.y-f),h=Math.hypot(u-r,d-a);if(h>95||h<1.5||e.blocked?.(r,a,u,d))return;M.scrOn.value>.5&&(c*=.6);let g=R;f>o(r,a)+1.5&&(R=f);let _=p/(p+m),v=Math.min(.42,.16+1.1/h),y=Math.max(.02,_-v*.55),b=Math.min(.97,_+v),x=Math.exp(-((t.fog.density*h)**2))*M.wet.value*c;B(T,[r+(u-r)*y,a+(d-a)*y],[r+(u-r)*b,a+(d-a)*b],l*(.6+h*.02),l*.55,s.map(e=>e*x),.045),R=g}let U=new E,W=(e,t,n,r)=>{let[i,a,o]=j[e];return J(A.uT.value-(i+Math.hypot(t+6,-n-8)*a+r*o),.6,2.2)};function G(t){M.hour=l.hour,s.setHour?.(l.hour);let i=Math.max(M.night.value,0),a=M.dim.value;for(let e of[S,C,w,T])e.userData.n=0;let o=Math.max(M.night.value*.8,(1-M.day.value)*.6,M.dim.value*.7,.3),c=F();ne.on.value=c*W(`street`,t.x,-t.z,8);{let e=D.userData.at,t=e?c*W(`buildings`,e.e,e.n,8):0;D.visible=t>.02,D.material.uniforms.on.value=t}if(c>.02){for(let e of O)e.d=Math.hypot(e.e-t.x,e.n+t.z);O.length<=at?ot=O:(st--<=0||ot===O)&&(st=12,ot=[...O].sort((e,t)=>e.d-t.d).slice(0,at));for(let e of ot){let t=e.warm?[1,.68,.34]:[.8,.9,1],n=c*e.k*W(`street`,e.e,e.n,e.y-e.g);n<.01||(V(e.e,e.y,e.n,t.map(t=>t*1.5*n*(e.shine||1)),1.15*(e.halo||1)),e.d<110&&H(e.e,e.y,e.n,t,.42*n,.5))}N=O.filter(e=>e.d<60).sort((e,t)=>e.d-t.d).slice(0,6)}else N=[];for(let t of[...e.extra?.()||[],...s.movers]){let r=t.c,s=t.g,c=s.userData.lit;if(r.out||t.hidden||!c)continue;let l=W(`traffic`,r.e,r.n,1.6),u=a*l,d=r.a<-.8||r.v<.3;c.uHead.value=J(a,.04,.3)*l*(.45+.55*a),c.uTail.value=l*(a*.75+(d?.9:0)),c.uCab.value=Math.max(0,a-.25)/.75*l,R=r.hero&&r.box?.up?r.y:void 0;let f=[Math.sin(r.h),Math.cos(r.h)];{let e=Math.hypot(n.position.x-r.e,n.position.z+r.n),t=o*l*(1-J(e,...te.on?[35,50]:[60,90])),i=r.two?r.L/2-.1:r.L/2+.3;t>.02&&B(w,[r.e-f[0]*i,r.n-f[1]*i],[r.e+f[0]*i,r.n+f[1]*i],r.two?.75:r.W+.75,r.two?.75:r.W+.75,[r.two?t*.75:t,0,0],.012)}if(u<.05)continue;let p=s.position.y,m=r.L/2,h=s.userData.L/2,g=[n.position.x-r.e,-n.position.z-r.n],_=Math.hypot(...g),v=(g[0]*f[0]+g[1]*f[1])/(_||1),y=r.hero&&e.inside?.(),b=s.userData.body;if(_>420)continue;b.updateWorldMatrix(!0,!1);let x=r.two||s.userData.lamps.head.length<2;if(!y){let e=s.userData.lamps.head,t=J(v,-.1,.7)*(e.length>2?.7:1);t>.01&&e.forEach((e,n)=>{U.set(e[0],e[1],e[2]-h-.025).applyMatrix4(b.matrixWorld),V(U.x,U.y,-U.z,[1.5*t*u,1.36*t*u,1.08*t*u],.26+e[3]*3.2),n<2&&H(U.x,U.y,-U.z,[1,.9,.7],.9*t*u,x?.4:.5)});let n=J(-v,-.1,.6)*(d?1.5:.62);n>.01&&s.userData.lamps.tail.forEach((e,t)=>{U.set(e[0],e[1],e[2]-h+.02).applyMatrix4(b.matrixWorld),V(U.x,U.y,-U.z,[.95*n*u,.035*n*u,.02*n*u],.3),t<2&&H(U.x,U.y,-U.z,[1,.05,.03],.55*n*u,.35)})}if(i>.05&&_<120){let e=i*l*(1-.45*M.wet.value)*(x?.75:1),t=m-.25,n=x||r.kind===`auto`?13:19;if(B(C,[r.e+f[0]*t,r.n+f[1]*t],[r.e+f[0]*(t+n),r.n+f[1]*(t+n)],r.two?1.5:r.W+1.1,r.two?4.6:7.5,[.35*e,.32*e,(x?-.26:.26)*e]),s.userData.kind===`bus`)for(let t of[-1,1]){let n=r.W/2,i=[f[1]*t,-f[0]*t];B(C,[r.e+i[0]*n,r.n+i[1]*n],[r.e+i[0]*(n+3.4),r.n+i[1]*(n+3.4)],8,9,[.07*e,.076*e,-.08*e])}}if(r.hero){let e=s.userData.lamps.head[0]||[0,.8,0];U.set(0,e[1],-h-.15).applyMatrix4(b.matrixWorld),P.position.copy(U),P.target.position.set(r.e+f[0]*(m+14),p-.1,-(r.n+f[1]*(m+14))),P.intensity=i*(r.kind===`auto`?5:7)}}R=void 0;for(let t of e.cycles?.()||[]){let e=[Math.sin(t.h),Math.cos(t.h)],r=[n.position.x-t.e,-n.position.z-t.n],s=Math.hypot(...r),c=(r[0]*e[0]+r[1]*e[1])/(s||1),l=o*(1-J(s,35,55));if(l>.02&&B(w,[t.e-e[0]*t.l,t.n-e[1]*t.l],[t.e+e[0]*t.l,t.n+e[1]*t.l],.5,.5,[l*.6,0,0],.012),a<.05||s>160)continue;let u=J(c,-.1,.7)*a,d=J(-c,-.1,.6)*a;if(u>.01&&(V(...t.front,[1.25*u,1.2*u,1.05*u],.3),H(...t.front,[1,.94,.8],.5*u,.25)),d>.01&&(V(...t.rear,[.8*d,.03*d,.02*d],.22),H(...t.rear,[1,.05,.03],.35*d,.22)),i>.05&&s<70){let n=i*(1-.45*M.wet.value)*.45,r=t.l-.1;B(C,[t.e+e[0]*r,t.n+e[1]*r],[t.e+e[0]*(r+7),t.n+e[1]*(r+7)],.8,2.6,[.33*n,.32*n,-.28*n])}}(e.extra?.()||[]).length||(P.intensity=0);for(let e of[C,w,T])e.visible=e.userData.n>0,e.geometry.setDrawRange(0,e.userData.n*4*6),e.visible&&(e.geometry.attributes.position.needsUpdate=e.geometry.attributes.span.needsUpdate=e.geometry.attributes.color.needsUpdate=!0);if(S.visible=S.userData.n>0,S.geometry.setDrawRange(0,S.userData.n),S.visible)for(let e of[`position`,`color`,`size`])S.geometry.attributes[e].needsUpdate=!0;S.material.uniforms.scale.value=r.domElement.height/(2*Math.tan(n.fov*q/2))}return{st:l,heads:O,addLamps:k,glow:S,get close(){return N},set(e,t){e.rain!==void 0&&(e.sky=tn(e.rain)),e.sky!==void 0&&e.drift===void 0&&(e.drift=!1);for(let t of[`hour`,`sky`,`drift`])e[t]!==void 0&&(l[t]=e[t]);if(t){l.s=l.sky;let e=en(l.s);for(let t of[`rain`,`wet`,`pool`,`run`,`flood`])M[t].value=e[t];M.screen.value=+(e.rain>.12)}re()},boost(e){l.boost!==e&&(l.boost=e,r.toneMappingExposure=l.exposure*e)},update(n,r){I();let a=A.uTime.value;l.drift&&(l.sky=ue(2+1.15*Math.sin(a*.045)+.5*Math.sin(a*.11+1),1,3)),l.s+=ue(l.sky-l.s,-n/8,n/8),((x+=n)>.25&&Math.abs(l.s-l.applied)>.012||l.s===l.sky&&l.applied!==l.s&&!l.drift)&&(x=0,re());let s=en(l.s),c=1+.22*Math.sin(a*.7)*Math.sin(a*.23+2),u=(e,t,r,i)=>{M[e].value+=ue(t-M[e].value,-n/i,n/r)};u(`rain`,Math.min(1,s.rain*c),2.5,4);let d=M.rain.value;if(u(`wet`,s.wet,5/(.35+d),45),u(`pool`,s.pool,14/(.4+d),60),u(`run`,s.run,6,12),u(`flood`,s.flood,40,130),u(`screen`,+(d>.12),2.2,3.5),l.s>2.6&&l.lightning){(_-=n)<0&&(_=11+Math.random()*22);let e=_<.9?.9-_:-1;M.flash.value=e<0?0:(Math.exp(-Math.abs(e-.12)*18)+.6*Math.exp(-Math.abs(e-.42)*12))*.55}else M.flash.value=0;t.environmentIntensity=Y(1.12,1.25,Math.max(Math.min(1,l.s)*M.day.value,1-M.day.value))*(1+M.flash.value*(1.5+7*M.night.value)),h&&(h=0,L()),g>0&&(g-=n)<=0&&e.capture();let f=Math.round(r.x/3)*3,p=Math.round(r.z/3)*3;i.target.position.set(f,Math.round(o(f,-p)),p),i.position.copy(i.target.position).addScaledVector(i.userData.dir,160),G(r)}}}export{H as a,F as c,le as i,rt as n,B as o,tn as r,R as s,nn as t};