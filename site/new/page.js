var TW="1.3.32";function fW(J,Q,$){return Math.max(J,Math.min(Q,$))}function JY(J,Q,$){return(1-$)*J+$*Q}function QY(J,Q,$,Z){return JY(J,Q,1-Math.exp(-$*Z))}function SW(J,Q){return(J%Q+Q)%Q}var $Y=0.05,ZY=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(J){if(!this.isRunning)return;let Q=!1;if(this.duration&&this.easing){this.currentTime+=J;let $=fW(0,this.currentTime/this.duration,1);Q=$>=1;let Z=Q?1:this.easing($);this.value=this.from+(this.to-this.from)*Z}else if(this.lerp){if(this.value=QY(this.value,this.to,this.lerp*60,J),Math.abs(this.to-this.value)<$Y)this.value=this.to,Q=!0}else this.value=this.to,Q=!0;if(Q)this.stop();this.onUpdate?.(this.value,Q)}stop(){this.isRunning=!1}fromTo(J,Q,{lerp:$,duration:Z,easing:K,onStart:W,onUpdate:H}){this.from=this.value=J,this.to=Q,this.lerp=$,this.duration=Z,this.easing=K,this.currentTime=0,this.isRunning=!0,W?.(),this.onUpdate=H}};function KY(J,Q){let $;return function(...Z){clearTimeout($),$=setTimeout(()=>{$=void 0,J.apply(this,Z)},Q)}}var WY=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(J,Q,{autoResize:$=!0,debounce:Z=250}={}){if(this.wrapper=J,this.content=Q,$){if(this.debouncedResize=KY(this.resize,Z),this.wrapper instanceof Window)window.addEventListener("resize",this.debouncedResize);else this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper);this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)}this.resize()}destroy(){if(this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize)window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{if(this.wrapper instanceof Window)this.width=window.innerWidth,this.height=window.innerHeight;else this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight};onContentResize=()=>{if(this.wrapper instanceof Window)this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth;else this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},yW=class{events={};emit(J,...Q){let $=this.events[J]||[];for(let Z=0,K=$.length;Z<K;Z++)$[Z]?.(...Q)}on(J,Q){if(this.events[J])this.events[J].push(Q);else this.events[J]=[Q];return()=>{this.events[J]=this.events[J]?.filter(($)=>Q!==$)}}off(J,Q){this.events[J]=this.events[J]?.filter(($)=>Q!==$)}destroy(){this.events={}}},wW=40,HY=0.875,UY=new Set(["button","checkbox","image","reset","submit"]);function XY(J,Q){if(!(J instanceof HTMLElement))return!1;if(J.matches("button, summary")||J instanceof HTMLInputElement&&UY.has(J.type))return Q===" ";return J.isContentEditable||J.matches("input, textarea, select, video, audio, embed, object")||J.localName.includes("-")&&!J.shadowRoot}function YY({key:J,shiftKey:Q},$,Z,K){if(Q&&J!==" ")return;let W=$*HY;if(J==="ArrowUp")return{deltaX:0,deltaY:-40};if(J==="ArrowDown")return{deltaX:0,deltaY:wW};if(J==="ArrowLeft")return{deltaX:-40,deltaY:0};if(J==="ArrowRight")return{deltaX:wW,deltaY:0};if(J==="PageUp")return{deltaX:0,deltaY:-W};if(J==="PageDown")return{deltaX:0,deltaY:W};if(J===" ")return{deltaX:0,deltaY:Q?-W:W};if(J==="Home")return{deltaX:0,deltaY:-Z};if(J==="End")return{deltaX:0,deltaY:K-Z}}var GY=16.666666666666668,T8={passive:!1};function jW(J,Q){if(J===1)return GY;if(J===2)return Q;return 1}var EY=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new yW;constructor(J,Q={wheelMultiplier:1,touchMultiplier:1}){this.element=J,this.options=Q,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,T8),this.element.addEventListener("touchstart",this.onTouchStart,T8),this.element.addEventListener("touchmove",this.onTouchMove,T8),this.element.addEventListener("touchend",this.onTouchEnd,T8)}on(J,Q){return this.emitter.on(J,Q)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,T8),this.element.removeEventListener("touchstart",this.onTouchStart,T8),this.element.removeEventListener("touchmove",this.onTouchMove,T8),this.element.removeEventListener("touchend",this.onTouchEnd,T8)}onTouchStart=(J)=>{let{clientX:Q,clientY:$}=J.targetTouches?J.targetTouches[0]:J;this.touchStart.x=Q,this.touchStart.y=$,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:J})};onTouchMove=(J)=>{let{clientX:Q,clientY:$}=J.targetTouches?J.targetTouches[0]:J,Z=-(Q-this.touchStart.x)*this.options.touchMultiplier,K=-($-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=Q,this.touchStart.y=$,this.lastDelta={x:Z,y:K},this.emitter.emit("scroll",{deltaX:Z,deltaY:K,event:J})};onTouchEnd=(J)=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:J})};onWheel=(J)=>{let{deltaMode:Q}=J,{deltaX:$,deltaY:Z}=J,K=jW(Q,this.window.width),W=jW(Q,this.window.height);$*=K,Z*=W,$*=this.options.wheelMultiplier,Z*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:$,deltaY:Z,event:J})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},vW=(J)=>Math.min(1,1.001-2**(-10*J)),H7=new WeakMap,xW=class J{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new ZY;emitter=new yW;dimensions;virtualScroll;static get(Q){return H7.get(Q)}constructor({wrapper:Q=window,content:$=document.documentElement,eventsTarget:Z=Q,smoothWheel:K=!0,syncTouch:W=!1,syncTouchLerp:H=0.075,touchInertiaExponent:U=1.7,duration:X,easing:Y,lerp:E=0.1,infinite:N=!1,orientation:G="vertical",gestureOrientation:F=G==="horizontal"?"both":"vertical",touchMultiplier:q=1,wheelMultiplier:M=1,autoResize:D=!0,prevent:O,virtualScroll:L,overscroll:V=!0,autoRaf:z=!1,anchors:k=!1,autoToggle:_=!1,allowNestedScroll:R=!1,__experimental__naiveDimensions:C=!1,naiveDimensions:T=C,stopInertiaOnNavigate:f=!1,respectReducedMotion:w=!0,smoothKeyboard:h=!1}={}){if(window.lenisVersion=TW,!window.lenis)window.lenis={};if(window.lenis.version=TW,G==="horizontal")window.lenis.horizontal=!0;if(W===!0)window.lenis.touch=!0;if(this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),!Q||Q===document.documentElement)Q=window;if(typeof X==="number"&&typeof Y!=="function")Y=vW;else if(typeof Y==="function"&&typeof X!=="number")X=1;if(this.options={wrapper:Q,content:$,eventsTarget:Z,smoothWheel:K,syncTouch:W,syncTouchLerp:H,touchInertiaExponent:U,duration:X,easing:Y,lerp:E,infinite:N,gestureOrientation:F,orientation:G,touchMultiplier:q,wheelMultiplier:M,autoResize:D,prevent:O,virtualScroll:L,overscroll:V,autoRaf:z,anchors:k,autoToggle:_,allowNestedScroll:R,naiveDimensions:T,stopInertiaOnNavigate:f,respectReducedMotion:w,smoothKeyboard:h},this.dimensions=new WY(Q,$,{autoResize:D}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.anchors||this.options.stopInertiaOnNavigate)this.options.wrapper.addEventListener("click",this.onClick);if(this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new EY(Z,{touchMultiplier:q,wheelMultiplier:M}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard)window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0});if(this.options.autoToggle)this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd);H7.set(this.rootElement,this)}destroy(){for(let Q of this.nestedInstances)Q.destroy();if(this.nestedInstances.clear(),H7.get(this.rootElement)===this)H7.delete(this.rootElement);if(this.emitter.destroy(),this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null;if(this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),this.options.anchors||this.options.stopInertiaOnNavigate)this.options.wrapper.removeEventListener("click",this.onClick);if(this.options.smoothKeyboard)window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0});if(this.options.autoToggle)this.rootElement.removeEventListener("transitionend",this.onTransitionEnd);if(this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId)cancelAnimationFrame(this._rafId)}on(Q,$){return this.emitter.on(Q,$)}off(Q,$){return this.emitter.off(Q,$)}onScrollEnd=(Q)=>{if(!(Q instanceof CustomEvent)){if(this.isScrolling==="smooth"||this.isScrolling===!1)Q.stopPropagation()}};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let Q=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[Q]}checkOverflow(){if(["hidden","clip"].includes(this.overflow))this.internalStop();else this.internalStart()}onTransitionEnd=(Q)=>{if(Q.propertyName?.includes("overflow")&&Q.target===this.rootElement)this.checkOverflow()};setScroll(Q){if(this.isHorizontal)this.options.wrapper.scrollTo({left:Q,behavior:"instant"});else this.options.wrapper.scrollTo({top:Q,behavior:"instant"})}onClick=(Q)=>{let $=Q.composedPath().flatMap((K)=>{if(!(K instanceof HTMLAnchorElement&&K.href))return[];try{return[new URL(K.href)]}catch{return[]}}),Z=new URL(window.location.href);if(this.options.anchors){let K=$.find((W)=>Z.host===W.host&&Z.pathname===W.pathname&&W.hash);if(K){let W=typeof this.options.anchors==="object"&&this.options.anchors?this.options.anchors:void 0,{hash:H}=K,U=document.getElementById(H.slice(1))?H:H.replace(/(?:%[\da-f]{2})+/gi,(X)=>{try{return decodeURIComponent(X)}catch{return X}});this.scrollTo(U,W);return}}if(this.options.stopInertiaOnNavigate){if($.some((K)=>Z.host===K.host&&Z.pathname!==K.pathname)){this.internalReset();return}}};onPointerDown=(Q)=>{if(Q.button===1)this.internalReset()};onPress=(Q)=>{if(Q.target instanceof Node)this._pressedNode=new WeakRef(Q.target)};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=(Q)=>{if(Q.defaultPrevented||Q.isComposing||Q.ctrlKey||Q.altKey||Q.metaKey)return;let $=Q.composedPath();if(XY($[0],Q.key))return;let Z=this._pressedNode?.deref();if($[0]===document.body&&Z?.isConnected){$=[];for(let W=Z;W;W=W.parentNode??W.host??null)$.push(W)}if(!$.includes(this.rootElement))return;if(this.prefersReducedMotion)return;let K=YY(Q,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?SW(this.targetScroll,this.limit):this.targetScroll,this.limit);if(!K)return;this.onVirtualScroll({...K,event:Q},$)};isTouchOnSelectionHandle(Q){let $=window.getSelection();if(!$||$.isCollapsed||$.rangeCount===0)return!1;let Z=Q.targetTouches[0]??Q.changedTouches[0];if(!Z)return!1;let K=$.getRangeAt(0).getClientRects();if(K.length===0)return!1;let W=K[0],H=K[K.length-1],U=40,X=Math.hypot(Z.clientX-W.left,Z.clientY-W.top)<=U,Y=Math.hypot(Z.clientX-H.right,Z.clientY-H.bottom)<=U;return X||Y}onVirtualScroll=(Q,$=Q.event.composedPath())=>{if(typeof this.options.virtualScroll==="function"&&this.options.virtualScroll(Q)===!1)return;let{deltaX:Z,deltaY:K,event:W}=Q;if(this.emitter.emit("virtual-scroll",{deltaX:Z,deltaY:K,event:W}),W.ctrlKey)return;if(W.lenisStopPropagation)return;let H=W.type.includes("touch"),U=W.type.includes("wheel"),X=W.type==="keydown";if(H&&this.isIos){if(W.type==="touchstart")this._isDraggingSelection=this.isTouchOnSelectionHandle(W);if(this._isDraggingSelection){if(W.type==="touchend")this._isDraggingSelection=!1;return}}this.isTouching=W.type==="touchstart"||W.type==="touchmove";let Y=Z===0&&K===0;if(this.options.syncTouch&&H&&W.type==="touchstart"&&Y&&!this.isStopped&&!this.isLocked){this.internalReset();return}let E=this.options.gestureOrientation==="vertical"&&K===0||this.options.gestureOrientation==="horizontal"&&Z===0,N=this.options.allowNestedScroll==="smooth";if(Y)return;if(E&&!N)return;let G=Math.abs(Z)>=Math.abs(K)?"horizontal":"vertical";if(this._adopter&&G!==(this.isHorizontal?"horizontal":"vertical"))return;let F=$.slice(0,$.indexOf(this.rootElement)),q=this.options.prevent,M=(_)=>typeof q==="function"&&q?.(_)||_.hasAttribute?.("data-lenis-prevent")||G==="vertical"&&_.hasAttribute?.("data-lenis-prevent-vertical")||G==="horizontal"&&_.hasAttribute?.("data-lenis-prevent-horizontal")||H&&_.hasAttribute?.("data-lenis-prevent-touch")||U&&_.hasAttribute?.("data-lenis-prevent-wheel")||X&&_.hasAttribute?.("data-lenis-prevent-keyboard"),D=F.find((_)=>_ instanceof HTMLElement&&(M(_)||(this.options.allowNestedScroll||X)&&this.hasNestedScroll(_,{deltaX:Z,deltaY:K})));if(D){if(N&&(U&&this.options.smoothWheel||H&&this.options.syncTouch)&&!F.slice(F.indexOf(D)).some((_)=>_ instanceof HTMLElement&&M(_))&&this.isNestedAdoptable(D))this.adoptNestedScroller(D,Q);return}if(E)return;let O=this.options.syncTouch&&H||this.options.smoothWheel&&U||X,L=!O&&W.type==="touchmove"&&!W.cancelable;if(this.isStopped||this.isLocked&&!L){if(W.cancelable)W.preventDefault();return}if(!O){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),W.lenisStopPropagation=!0;return}let V=K;if(this.options.gestureOrientation==="both")V=Math.abs(K)>Math.abs(Z)?K:Z;else if(this.options.gestureOrientation==="horizontal")V=Z;if(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?V:K)>0||this.animatedScroll===this.limit&&(this._adopter?V:K)<0))W.lenisStopPropagation=!0;if(W.cancelable)W.preventDefault();let z=H&&this.options.syncTouch,k=H&&W.type==="touchend";if(k)V=Math.sign(V)*Math.abs(this.velocity)**this.options.touchInertiaExponent;this.scrollTo(this.targetScroll+V,{programmatic:!1,...z?{lerp:k?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null;if(this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let Q=this.animatedScroll;if(this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-Q,this.direction=Math.sign(this.animatedScroll-Q),!this.isStopped)this.isScrolling="native";this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){if(this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout);this._resetVelocityTimeout=setTimeout(()=>{if(this._resetVelocityTimeout=null,this.isScrolling==="smooth")return;if(this.isScrolling===!1&&this.velocity===0)return;this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(!this.isStopped)return;if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}internalStart(){if(!this.isStopped)return;this.internalReset(),this.isStopped=!1,this.emit()}stop(){if(this.isStopped)return;if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}internalStop(){if(this.isStopped)return;this.internalReset(),this.isStopped=!0,this.emit()}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=(Q)=>{let $=this.time||Q;if(this.time=Q,this.animate.advance((Q-$)*0.001),this.nestedInstances.size>0){for(let Z of this.nestedInstances)Z.time=$,Z.raf(Q);if(++this._nestedSweepFrame>=60)this._nestedSweepFrame=0,this.sweepNestedInstances()}if(this.options.autoRaf)this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null};get isAnimating(){if(this.animate.isRunning)return!0;for(let Q of this.nestedInstances)if(Q.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();if(!this.options.autoRaf||this._rafId!==null)return;this._rafId=requestAnimationFrame((Q)=>{this.time=Q-16.666666666666668,this.raf(Q)})}scrollTo(Q,{offset:$=0,immediate:Z=!1,lock:K=!1,programmatic:W=!0,lerp:H=W?this.options.lerp:void 0,duration:U=W?this.options.duration:void 0,easing:X=W?this.options.easing:void 0,onStart:Y,onComplete:E,force:N=!1,userData:G}={}){if(this.prefersReducedMotion)if(W)Z=!0;else H=1,U=void 0,X=void 0;if((this.isStopped||this._isLocked)&&!N)return;let F=Q,q=$;if(typeof F==="string"&&["top","left","start","#"].includes(F))F=0;else if(typeof F==="string"&&["bottom","right","end"].includes(F))F=this.limit;else{let M=null;if(typeof F==="string"){if(M=F.startsWith("#")?document.getElementById(F.slice(1)):document.querySelector(F),!M)if(F==="#top")F=0;else console.warn("Lenis: Target not found",F)}else if(F instanceof Element)M=F;if(M){if(this.options.wrapper!==window){let k=this.rootElement.getBoundingClientRect();q-=this.isHorizontal?k.left:k.top}let D=M.getBoundingClientRect(),O=getComputedStyle(M),L=this.isHorizontal?Number.parseFloat(O.scrollMarginLeft):Number.parseFloat(O.scrollMarginTop),V=getComputedStyle(this.rootElement),z=this.isHorizontal?Number.parseFloat(V.scrollPaddingLeft):Number.parseFloat(V.scrollPaddingTop);F=(this.isHorizontal?D.left:D.top)+this.animatedScroll-(Number.isNaN(L)?0:L)-(Number.isNaN(z)?0:z)}}if(typeof F!=="number")return;if(F+=q,this.options.infinite){if(W){this.targetScroll=this.animatedScroll=this.scroll;let M=F-this.animatedScroll;if(M>this.limit/2)F-=this.limit;else if(M<-this.limit/2)F+=this.limit}}else F=fW(0,F,this.limit);if(F===this.targetScroll){Y?.(this),E?.(this);return}if(this.userData=G??{},Z){this.animatedScroll=this.targetScroll=F,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),E?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}if(!W)this.targetScroll=F;if(typeof U==="number"&&typeof X!=="function")X=vW;else if(typeof X==="function"&&typeof U!=="number")U=1;this.animate.fromTo(this.animatedScroll,F,{duration:U,easing:X,lerp:H,onStart:()=>{if(K)this.isLocked=!0;this.isScrolling="smooth",Y?.(this)},onUpdate:(M,D)=>{if(this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=M-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=M,this.setScroll(this.scroll),W)this.targetScroll=M;if(!D)this.emit();if(D)this.internalReset(),this.emit(),E?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent()}}),this.startRaf()}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let Q of this.nestedInstances)if(!Q.rootElement.isConnected)this.nestedInstances.delete(Q),Q.destroy()}isNestedAdoptable(Q){if(H7.has(Q))return!1;if(Q instanceof HTMLInputElement||Q instanceof HTMLTextAreaElement||Q instanceof HTMLSelectElement||Q.isContentEditable)return!1;return!0}adoptNestedScroller(Q,$){let Z=getComputedStyle(Q),K=["auto","overlay","scroll"].includes(Z.overflowX)&&Q.scrollWidth>Q.clientWidth,W=["auto","overlay","scroll"].includes(Z.overflowY)&&Q.scrollHeight>Q.clientHeight,H=K&&!W?"horizontal":"vertical",U=window.lenis?.horizontal,X=new J({wrapper:Q,content:Q.firstElementChild??Q,eventsTarget:Q,orientation:H,gestureOrientation:H,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});if(X._adopter=this,window.lenis)window.lenis.horizontal=U;if(this.nestedInstances.add(X),$.event.type.includes("touch"))X.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,X.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,X.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,X.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y;X.onVirtualScroll($)}hasNestedScroll(Q,{deltaX:$,deltaY:Z}){let K=Date.now();if(!Q._lenis)Q._lenis={};let W=Q._lenis,H,U,X,Y,E,N,G,F,q,M;if(K-(W.time??0)>2000){W.time=Date.now();let R=window.getComputedStyle(Q);if(W.computedStyle=R,H=["auto","overlay","scroll"].includes(R.overflowX),U=["auto","overlay","scroll"].includes(R.overflowY),E=["auto"].includes(R.overscrollBehaviorX),N=["auto"].includes(R.overscrollBehaviorY),W.hasOverflowX=H,W.hasOverflowY=U,!(H||U))return!1;G=Q.scrollWidth,F=Q.scrollHeight,q=Q.clientWidth,M=Q.clientHeight,X=G>q,Y=F>M,W.isScrollableX=X,W.isScrollableY=Y,W.scrollWidth=G,W.scrollHeight=F,W.clientWidth=q,W.clientHeight=M,W.hasOverscrollBehaviorX=E,W.hasOverscrollBehaviorY=N}else X=W.isScrollableX,Y=W.isScrollableY,H=W.hasOverflowX,U=W.hasOverflowY,G=W.scrollWidth,F=W.scrollHeight,q=W.clientWidth,M=W.clientHeight,E=W.hasOverscrollBehaviorX,N=W.hasOverscrollBehaviorY;if(!(H&&X||U&&Y))return!1;let D=Math.abs($)>=Math.abs(Z)?"horizontal":"vertical",O,L,V,z,k,_;if(D==="horizontal")O=Math.round(Q.scrollLeft),L=G-q,V=$,z=H,k=X,_=E;else if(D==="vertical")O=Math.round(Q.scrollTop),L=F-M,V=Z,z=U,k=Y,_=N;else return!1;if(!_&&(O>=L||O<=0))return!0;return(V>0?O<L:O>0)&&z&&k}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){if(this.options.naiveDimensions){if(this.isHorizontal)return this.rootElement.scrollWidth-this.rootElement.clientWidth;return this.rootElement.scrollHeight-this.rootElement.clientHeight}return this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let Q=this.options.wrapper;return this.isHorizontal?Q.scrollX??Q.scrollLeft:Q.scrollY??Q.scrollTop}get scroll(){return this.options.infinite?SW(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(Q){if(this._isScrolling!==Q)this._isScrolling=Q,this.updateClassName()}get isStopped(){return this._isStopped}set isStopped(Q){if(this._isStopped!==Q)this._isStopped=Q,this.updateClassName()}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(Q){if(this._isLocked!==Q)this._isLocked=Q,this.updateClassName()}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let Q="lenis";if(this.options.autoToggle)Q+=" lenis-autoToggle";if(this.isStopped)Q+=" lenis-stopped";if(this.isLocked)Q+=" lenis-locked";if(this.isScrolling)Q+=" lenis-scrolling";if(this.isScrolling==="smooth")Q+=" lenis-smooth";return Q}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach((Q)=>{this.rootElement.classList.add(Q)})}cleanUpClassName(){for(let Q of Array.from(this.rootElement.classList))if(Q==="lenis"||Q.startsWith("lenis-"))this.rootElement.classList.remove(Q)}};var RH="188";var MH=0,ZZ=1,VH=2;var V7=1,LH=2,f8=3,i6=0,Q9=1,_9=2,H6=0,L7=1,wQ=2,KZ=3,WZ=4,HZ=5;var o6=100,BH=101,zH=102,IH=103,PH=104,CH=200,UZ=201,_H=202,kH=203,AH=204,TH=205,SH=206,wH=207,jH=208,vH=209,fH=210,yH=211,xH=212,bH=213,hH=214,gH=0,pH=1,mH=2,XZ=3,dH=4,uH=5,lH=6,cH=7,nH=0,sH=1,iH=2,J8=0,YZ=1,GZ=2,EZ=3,NZ=4,FZ=5,B7=6,qZ=7;var U6=301,y8=302,z7=303,I7=304,X6=1000,jQ=1001,oH=1002,M9=1003,vQ=1004;var DZ=1005;var k9=1006,aH=1007;var x8=1008;var d9=1009,rH=1010,tH=1011,P7=1012,OZ=1013,b8=1014,A9=1015,T9=1016,RZ=1017,MZ=1018,Y6=1020,eH=35902,JU=35899,QU=1021,$U=1022,V8=1023,G6=1026,L8=1027,ZU=1028,VZ=1029,E6=1030,LZ=1031;var BZ=1033,fQ=33776,yQ=33777,xQ=33778,bQ=33779,zZ=35840,IZ=35841,PZ=35842,CZ=35843,_Z=36196,kZ=37492,AZ=37496,TZ=37488,SZ=37489,hQ=37490,wZ=37491,jZ=37808,vZ=37809,fZ=37810,yZ=37811,xZ=37812,bZ=37813,hZ=37814,gZ=37815,pZ=37816,mZ=37817,dZ=37818,uZ=37819,lZ=37820,cZ=37821,nZ=36492,sZ=36494,iZ=36495,oZ=36283,aZ=36284,gQ=36285,rZ=36286;var tZ=0,KU=1,B8="",N6="srgb",eZ="srgb-linear",JK="linear",LJ="srgb";var WU=512,HU=513,UU=514,QK=515,XU=516,YU=517,$K=518,ZK=519;var KK="300 es",WK=2000;function NY(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var FY={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")FY.Float16Array=Float16Array;function qY(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function l6(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function GU(){let J=l6("canvas");return J.style.display="block",J}var bW={},c6=null;function HK(...J){let Q="THREE."+J.shift();if(c6)c6("log",Q,...J);else console.log(Q,...J)}function EU(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function u0(...J){J=EU(J);let Q="THREE."+J.shift();if(c6)c6("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function d0(...J){J=EU(J);let Q="THREE."+J.shift();if(c6)c6("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function P9(...J){let Q=J.join(" ");if(Q in bW)return;bW[Q]=!0,u0(...J)}function NU(J,Q,$){return new Promise(function(Z,K){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:Z()}}setTimeout(W,$)})}var FU={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class z8{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,W=Z.length;K<W;K++)Z[K].call(this,J);J.target=null}}}var eJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hW=1234567,N7=Math.PI/180,Z6=180/Math.PI;function F6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(eJ[J&255]+eJ[J>>8&255]+eJ[J>>16&255]+eJ[J>>24&255]+"-"+eJ[Q&255]+eJ[Q>>8&255]+"-"+eJ[Q>>16&15|64]+eJ[Q>>24&255]+"-"+eJ[$&63|128]+eJ[$>>8&255]+"-"+eJ[$>>16&255]+eJ[$>>24&255]+eJ[Z&255]+eJ[Z>>8&255]+eJ[Z>>16&255]+eJ[Z>>24&255]).toLowerCase()}function e0(J,Q,$){return Math.max(Q,Math.min($,J))}function UK(J,Q){return(J%Q+Q)%Q}function DY(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function OY(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function F7(J,Q,$){return(1-$)*J+$*Q}function RY(J,Q,$,Z){return F7(J,Q,1-Math.exp(-$*Z))}function MY(J,Q=1){return Q-Math.abs(UK(J,Q*2)-Q)}function VY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function LY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function BY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function zY(J,Q){return J+Math.random()*(Q-J)}function IY(J){return J*(0.5-Math.random())}function PY(J){if(J!==void 0)hW=J;let Q=hW+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function CY(J){return J*N7}function _Y(J){return J*Z6}function kY(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function AY(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function C7(J){return Math.pow(2,Math.floor(Math.log2(J)))}function TY(J,Q,$,Z,K){let{cos:W,sin:H}=Math,U=W($/2),X=H($/2),Y=W((Q+Z)/2),E=H((Q+Z)/2),N=W((Q-Z)/2),G=H((Q-Z)/2),F=W((Z-Q)/2),q=H((Z-Q)/2);switch(K){case"XYX":J.set(U*E,X*N,X*G,U*Y);break;case"YZY":J.set(X*G,U*E,X*N,U*Y);break;case"ZXZ":J.set(X*N,X*G,U*E,U*Y);break;case"XZX":J.set(U*E,X*q,X*F,U*Y);break;case"YXY":J.set(X*F,U*E,X*q,U*Y);break;case"ZYZ":J.set(X*q,X*F,U*E,U*Y);break;default:u0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function XK(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qU(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=XK(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function DU(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=XK(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var _7={DEG2RAD:N7,RAD2DEG:Z6,generateUUID:F6,clamp:e0,euclideanModulo:UK,mapLinear:DY,inverseLerp:OY,lerp:F7,damp:RY,pingpong:MY,smoothstep:VY,smootherstep:LY,randInt:BY,randFloat:zY,randFloatSpread:IY,seededRandom:PY,degToRad:CY,radToDeg:_Y,isPowerOfTwo:kY,ceilPowerOfTwo:AY,floorPowerOfTwo:C7,setQuaternionFromProperEuler:TY,normalize:DU,denormalize:qU};class K0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=e0(this.x,J.x,Q.x),this.y=e0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=e0(this.x,J,Q),this.y=e0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(e0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(e0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,W=this.y-J.y;return this.x=K*$-W*Z+J.x,this.y=K*Z+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class I8{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,W,H){let U=$[Z+0],X=$[Z+1],Y=$[Z+2],E=$[Z+3],N=K[W+0],G=K[W+1],F=K[W+2],q=K[W+3];if(E!==q||U!==N||X!==G||Y!==F){let M=U*N+X*G+Y*F+E*q;if(M<0)N=-N,G=-G,F=-F,q=-q,M=-M;let D=1-H;if(M<0.9995){let O=Math.acos(M),L=Math.sin(O);D=Math.sin(D*O)/L,H=Math.sin(H*O)/L,U=U*D+N*H,X=X*D+G*H,Y=Y*D+F*H,E=E*D+q*H}else{U=U*D+N*H,X=X*D+G*H,Y=Y*D+F*H,E=E*D+q*H;let O=1/Math.sqrt(U*U+X*X+Y*Y+E*E);U*=O,X*=O,Y*=O,E*=O}}J[Q]=U,J[Q+1]=X,J[Q+2]=Y,J[Q+3]=E}static multiplyQuaternionsFlat(J,Q,$,Z,K,W){let H=$[Z],U=$[Z+1],X=$[Z+2],Y=$[Z+3],E=K[W],N=K[W+1],G=K[W+2],F=K[W+3];return J[Q]=H*F+Y*E+U*G-X*N,J[Q+1]=U*F+Y*N+X*E-H*G,J[Q+2]=X*F+Y*G+H*N-U*E,J[Q+3]=Y*F-H*E-U*N-X*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:W}=J,H=Math.cos,U=Math.sin,X=H($/2),Y=H(Z/2),E=H(K/2),N=U($/2),G=U(Z/2),F=U(K/2);switch(W){case"XYZ":this._x=N*Y*E+X*G*F,this._y=X*G*E-N*Y*F,this._z=X*Y*F+N*G*E,this._w=X*Y*E-N*G*F;break;case"YXZ":this._x=N*Y*E+X*G*F,this._y=X*G*E-N*Y*F,this._z=X*Y*F-N*G*E,this._w=X*Y*E+N*G*F;break;case"ZXY":this._x=N*Y*E-X*G*F,this._y=X*G*E+N*Y*F,this._z=X*Y*F+N*G*E,this._w=X*Y*E-N*G*F;break;case"ZYX":this._x=N*Y*E-X*G*F,this._y=X*G*E+N*Y*F,this._z=X*Y*F-N*G*E,this._w=X*Y*E+N*G*F;break;case"YZX":this._x=N*Y*E+X*G*F,this._y=X*G*E+N*Y*F,this._z=X*Y*F-N*G*E,this._w=X*Y*E-N*G*F;break;case"XZY":this._x=N*Y*E-X*G*F,this._y=X*G*E-N*Y*F,this._z=X*Y*F+N*G*E,this._w=X*Y*E+N*G*F;break;default:u0("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],W=Q[1],H=Q[5],U=Q[9],X=Q[2],Y=Q[6],E=Q[10],N=$+H+E;if(N>0){let G=0.5/Math.sqrt(N+1);this._w=0.25/G,this._x=(Y-U)*G,this._y=(K-X)*G,this._z=(W-Z)*G}else if($>H&&$>E){let G=2*Math.sqrt(1+$-H-E);this._w=(Y-U)/G,this._x=0.25*G,this._y=(Z+W)/G,this._z=(K+X)/G}else if(H>E){let G=2*Math.sqrt(1+H-$-E);this._w=(K-X)/G,this._x=(Z+W)/G,this._y=0.25*G,this._z=(U+Y)/G}else{let G=2*Math.sqrt(1+E-$-H);this._w=(W-Z)/G,this._x=(K+X)/G,this._y=(U+Y)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(e0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,H=Q._x,U=Q._y,X=Q._z,Y=Q._w;return this._x=$*Y+W*H+Z*X-K*U,this._y=Z*Y+W*U+K*H-$*X,this._z=K*Y+W*X+$*U-Z*H,this._w=W*Y-$*H-Z*U-K*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,H=this.dot(J);if(H<0)$=-$,Z=-Z,K=-K,W=-W,H=-H;let U=1-Q;if(H<0.9995){let X=Math.acos(H),Y=Math.sin(X);U=Math.sin(U*X)/Y,Q=Math.sin(Q*X)/Y,this._x=this._x*U+$*Q,this._y=this._y*U+Z*Q,this._z=this._z*U+K*Q,this._w=this._w*U+W*Q,this._onChangeCallback()}else this._x=this._x*U+$*Q,this._y=this._y*U+Z*Q,this._z=this._z*U+K*Q,this._w=this._w*U+W*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(gW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(gW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,W=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*W,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*W,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*W,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,W=J.y,H=J.z,U=J.w,X=2*(W*Z-H*$),Y=2*(H*Q-K*Z),E=2*(K*$-W*Q);return this.x=Q+U*X+W*E-H*Y,this.y=$+U*Y+H*X-K*E,this.z=Z+U*E+K*Y-W*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=e0(this.x,J.x,Q.x),this.y=e0(this.y,J.y,Q.y),this.z=e0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=e0(this.x,J,Q),this.y=e0(this.y,J,Q),this.z=e0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(e0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,W=Q.x,H=Q.y,U=Q.z;return this.x=Z*U-K*H,this.y=K*W-$*U,this.z=$*H-Z*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return T$.copy(this).projectOnVector(J),this.sub(T$)}reflect(J){return this.sub(T$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(e0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var T$=new b,gW=new I8;class i0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,K,W,H,U,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,H,U,X)}set(J,Q,$,Z,K,W,H,U,X){let Y=this.elements;return Y[0]=J,Y[1]=Z,Y[2]=H,Y[3]=Q,Y[4]=K,Y[5]=U,Y[6]=$,Y[7]=W,Y[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],H=$[3],U=$[6],X=$[1],Y=$[4],E=$[7],N=$[2],G=$[5],F=$[8],q=Z[0],M=Z[3],D=Z[6],O=Z[1],L=Z[4],V=Z[7],z=Z[2],k=Z[5],_=Z[8];return K[0]=W*q+H*O+U*z,K[3]=W*M+H*L+U*k,K[6]=W*D+H*V+U*_,K[1]=X*q+Y*O+E*z,K[4]=X*M+Y*L+E*k,K[7]=X*D+Y*V+E*_,K[2]=N*q+G*O+F*z,K[5]=N*M+G*L+F*k,K[8]=N*D+G*V+F*_,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],H=J[5],U=J[6],X=J[7],Y=J[8];return Q*W*Y-Q*H*X-$*K*Y+$*H*U+Z*K*X-Z*W*U}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],H=J[5],U=J[6],X=J[7],Y=J[8],E=Y*W-H*X,N=H*U-Y*K,G=X*K-W*U,F=Q*E+$*N+Z*G;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let q=1/F;return J[0]=E*q,J[1]=(Z*X-Y*$)*q,J[2]=(H*$-Z*W)*q,J[3]=N*q,J[4]=(Y*Q-Z*U)*q,J[5]=(Z*K-H*Q)*q,J[6]=G*q,J[7]=($*U-X*Q)*q,J[8]=(W*Q-$*K)*q,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,W,H){let U=Math.cos(K),X=Math.sin(K);return this.set($*U,$*X,-$*(U*W+X*H)+W+J,-Z*X,Z*U,-Z*(-X*W+U*H)+H+Q,0,0,1),this}scale(J,Q){return P9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(S$.makeScale(J,Q)),this}rotate(J){return P9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(S$.makeRotation(-J)),this}translate(J,Q){return P9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(S$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var S$=new i0,pW=new i0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),mW=new i0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function SY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,W,H){if(this.enabled===!1||W===H||!W||!H)return K;if(this.spaces[W].transfer==="srgb")K.r=R8(K.r),K.g=R8(K.g),K.b=R8(K.b);if(this.spaces[W].primaries!==this.spaces[H].primaries)K.applyMatrix3(this.spaces[W].toXYZ),K.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")K.r=u6(K.r),K.g=u6(K.g),K.b=u6(K.b);return K},workingToColorSpace:function(K,W){return this.convert(K,this.workingColorSpace,W)},colorSpaceToWorking:function(K,W){return this.convert(K,W,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,W=this.workingColorSpace){return K.fromArray(this.spaces[W].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,W,H){return K.copy(this.spaces[H].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:pW,fromXYZ:mW,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:pW,fromXYZ:mW,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var HJ=SY();function R8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function u6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var T6;class YK{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(T6===void 0)T6=l6("canvas");T6.width=J.width,T6.height=J.height;let Z=T6.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=T6}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=l6("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let W=0;W<K.length;W++)K[W]=R8(K[W]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(R8(Q[$]/255)*255);else Q[$]=R8(Q[$]);return{data:Q,width:J.width,height:J.height}}else return u0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var wY=0;class k7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wY++}),this.uuid=F6(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let W=0,H=Z.length;W<H;W++)if(Z[W].isDataTexture)K.push(w$(Z[W].image));else K.push(w$(Z[W]))}else K=w$(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function w$(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return YK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return u0("Texture: Unable to serialize Texture."),{}}var jY=0,j$=new b;class cJ extends z8{constructor(J=cJ.DEFAULT_IMAGE,Q=cJ.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,W=1008,H=1023,U=1009,X=cJ.DEFAULT_ANISOTROPY,Y=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:jY++}),this.uuid=F6(),this.name="",this.source=new k7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=W,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=U,this.offset=new K0(0,0),this.repeat=new K0(1,1),this.center=new K0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new i0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(j$).x}get height(){return this.source.getSize(j$).y}get depth(){return this.source.getSize(j$).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){u0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){u0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}cJ.DEFAULT_IMAGE=null;cJ.DEFAULT_MAPPING=300;cJ.DEFAULT_ANISOTROPY=1;class zJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z+W[12]*K,this.y=W[1]*Q+W[5]*$+W[9]*Z+W[13]*K,this.z=W[2]*Q+W[6]*$+W[10]*Z+W[14]*K,this.w=W[3]*Q+W[7]*$+W[11]*Z+W[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=e0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,W=0.01,H=0.1,U=J.elements,X=U[0],Y=U[4],E=U[8],N=U[1],G=U[5],F=U[9],q=U[2],M=U[6],D=U[10];if(Math.abs(Y-N)<0.01&&Math.abs(E-q)<0.01&&Math.abs(F-M)<0.01){if(Math.abs(Y+N)<0.1&&Math.abs(E+q)<0.1&&Math.abs(F+M)<0.1&&Math.abs(X+G+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let L=(X+1)/2,V=(G+1)/2,z=(D+1)/2,k=(Y+N)/4,_=(E+q)/4,R=(F+M)/4;if(L>V&&L>z)if(L<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(L),Z=k/$,K=_/$;else if(V>z)if(V<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(V),$=k/Z,K=R/Z;else if(z<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(z),$=_/K,Z=R/K;return this.set($,Z,K,Q),this}let O=Math.sqrt((M-F)*(M-F)+(E-q)*(E-q)+(N-Y)*(N-Y));if(Math.abs(O)<0.001)O=1;return this.x=(M-F)/O,this.y=(E-q)/O,this.z=(N-Y)/O,this.w=Math.acos((X+G+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=e0(this.x,J.x,Q.x),this.y=e0(this.y,J.y,Q.y),this.z=e0(this.z,J.z,Q.z),this.w=e0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=e0(this.x,J,Q),this.y=e0(this.y,J,Q),this.z=e0(this.z,J,Q),this.w=e0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(e0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class GK extends z8{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new zJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new zJ(0,0,J,Q),this.textures=[];let Z=$.count;for(let K=0;K<Z;K++)this.textures[K]=new cJ({width:J,height:Q,depth:$.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,W=this.textures.length;K<W;K++){let H=this.textures[K],U=H.images?H.images[0]:H.image;if(U.width=J,U.height=Q,U.depth=$,H.isData3DTexture!==!0)H.isArrayTexture=U.depth>1}let Z=this._depthTexture;if(this.textures.length===0&&Z!==null&&Z.renderTarget===this)Z.image.width=J,Z.image.height=Q,Z.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new k7(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class E9 extends GK{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class pQ extends cJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class EK extends cJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class VJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,K,W,H,U,X,Y,E,N,G,F,q,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,H,U,X,Y,E,N,G,F,q,M)}set(J,Q,$,Z,K,W,H,U,X,Y,E,N,G,F,q,M){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=$,D[12]=Z,D[1]=K,D[5]=W,D[9]=H,D[13]=U,D[2]=X,D[6]=Y,D[10]=E,D[14]=N,D[3]=G,D[7]=F,D[11]=q,D[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new VJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/S6.setFromMatrixColumn(J,0).length(),K=1/S6.setFromMatrixColumn(J,1).length(),W=1/S6.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*W,Q[9]=$[9]*W,Q[10]=$[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,W=Math.cos($),H=Math.sin($),U=Math.cos(Z),X=Math.sin(Z),Y=Math.cos(K),E=Math.sin(K);if(J.order==="XYZ"){let N=W*Y,G=W*E,F=H*Y,q=H*E;Q[0]=U*Y,Q[4]=-U*E,Q[8]=X,Q[1]=G+F*X,Q[5]=N-q*X,Q[9]=-H*U,Q[2]=q-N*X,Q[6]=F+G*X,Q[10]=W*U}else if(J.order==="YXZ"){let N=U*Y,G=U*E,F=X*Y,q=X*E;Q[0]=N+q*H,Q[4]=F*H-G,Q[8]=W*X,Q[1]=W*E,Q[5]=W*Y,Q[9]=-H,Q[2]=G*H-F,Q[6]=q+N*H,Q[10]=W*U}else if(J.order==="ZXY"){let N=U*Y,G=U*E,F=X*Y,q=X*E;Q[0]=N-q*H,Q[4]=-W*E,Q[8]=F+G*H,Q[1]=G+F*H,Q[5]=W*Y,Q[9]=q-N*H,Q[2]=-W*X,Q[6]=H,Q[10]=W*U}else if(J.order==="ZYX"){let N=W*Y,G=W*E,F=H*Y,q=H*E;Q[0]=U*Y,Q[4]=F*X-G,Q[8]=N*X+q,Q[1]=U*E,Q[5]=q*X+N,Q[9]=G*X-F,Q[2]=-X,Q[6]=H*U,Q[10]=W*U}else if(J.order==="YZX"){let N=W*U,G=W*X,F=H*U,q=H*X;Q[0]=U*Y,Q[4]=q-N*E,Q[8]=F*E+G,Q[1]=E,Q[5]=W*Y,Q[9]=-H*Y,Q[2]=-X*Y,Q[6]=G*E+F,Q[10]=N-q*E}else if(J.order==="XZY"){let N=W*U,G=W*X,F=H*U,q=H*X;Q[0]=U*Y,Q[4]=-E,Q[8]=X*Y,Q[1]=N*E+q,Q[5]=W*Y,Q[9]=G*E-F,Q[2]=F*E-G,Q[6]=H*Y,Q[10]=q*E+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(vY,J,fY)}lookAt(J,Q,$){let Z=this.elements;if(O9.subVectors(J,Q),O9.lengthSq()===0)O9.z=1;if(O9.normalize(),S8.crossVectors($,O9),S8.lengthSq()===0){if(Math.abs($.z)===1)O9.x+=0.0001;else O9.z+=0.0001;O9.normalize(),S8.crossVectors($,O9)}return S8.normalize(),ZQ.crossVectors(O9,S8),Z[0]=S8.x,Z[4]=ZQ.x,Z[8]=O9.x,Z[1]=S8.y,Z[5]=ZQ.y,Z[9]=O9.y,Z[2]=S8.z,Z[6]=ZQ.z,Z[10]=O9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],H=$[4],U=$[8],X=$[12],Y=$[1],E=$[5],N=$[9],G=$[13],F=$[2],q=$[6],M=$[10],D=$[14],O=$[3],L=$[7],V=$[11],z=$[15],k=Z[0],_=Z[4],R=Z[8],C=Z[12],T=Z[1],f=Z[5],w=Z[9],h=Z[13],y=Z[2],x=Z[6],c=Z[10],a=Z[14],p=Z[3],e=Z[7],n=Z[11],i=Z[15];return K[0]=W*k+H*T+U*y+X*p,K[4]=W*_+H*f+U*x+X*e,K[8]=W*R+H*w+U*c+X*n,K[12]=W*C+H*h+U*a+X*i,K[1]=Y*k+E*T+N*y+G*p,K[5]=Y*_+E*f+N*x+G*e,K[9]=Y*R+E*w+N*c+G*n,K[13]=Y*C+E*h+N*a+G*i,K[2]=F*k+q*T+M*y+D*p,K[6]=F*_+q*f+M*x+D*e,K[10]=F*R+q*w+M*c+D*n,K[14]=F*C+q*h+M*a+D*i,K[3]=O*k+L*T+V*y+z*p,K[7]=O*_+L*f+V*x+z*e,K[11]=O*R+L*w+V*c+z*n,K[15]=O*C+L*h+V*a+z*i,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],W=J[1],H=J[5],U=J[9],X=J[13],Y=J[2],E=J[6],N=J[10],G=J[14],F=J[3],q=J[7],M=J[11],D=J[15],O=U*G-X*N,L=H*G-X*E,V=H*N-U*E,z=W*G-X*Y,k=W*N-U*Y,_=W*E-H*Y;return Q*(q*O-M*L+D*V)-$*(F*O-M*z+D*k)+Z*(F*L-q*z+D*_)-K*(F*V-q*k+M*_)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[1],W=J[5],H=J[9],U=J[2],X=J[6],Y=J[10];return Q*(W*Y-H*X)-$*(K*Y-H*U)+Z*(K*X-W*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],H=J[5],U=J[6],X=J[7],Y=J[8],E=J[9],N=J[10],G=J[11],F=J[12],q=J[13],M=J[14],D=J[15],O=Q*H-$*W,L=Q*U-Z*W,V=Q*X-K*W,z=$*U-Z*H,k=$*X-K*H,_=Z*X-K*U,R=Y*q-E*F,C=Y*M-N*F,T=Y*D-G*F,f=E*M-N*q,w=E*D-G*q,h=N*D-G*M,y=O*h-L*w+V*f+z*T-k*C+_*R;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/y;return J[0]=(H*h-U*w+X*f)*x,J[1]=(Z*w-$*h-K*f)*x,J[2]=(q*_-M*k+D*z)*x,J[3]=(N*k-E*_-G*z)*x,J[4]=(U*T-W*h-X*C)*x,J[5]=(Q*h-Z*T+K*C)*x,J[6]=(M*V-F*_-D*L)*x,J[7]=(Y*_-N*V+G*L)*x,J[8]=(W*w-H*T+X*R)*x,J[9]=($*T-Q*w-K*R)*x,J[10]=(F*k-q*V+D*O)*x,J[11]=(E*V-Y*k-G*O)*x,J[12]=(H*C-W*f-U*R)*x,J[13]=(Q*f-$*C+Z*R)*x,J[14]=(q*L-F*z-M*O)*x,J[15]=(Y*z-E*L+N*O)*x,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,W=J.x,H=J.y,U=J.z,X=K*W,Y=K*H;return this.set(X*W+$,X*H-Z*U,X*U+Z*H,0,X*H+Z*U,Y*H+$,Y*U-Z*W,0,X*U-Z*H,Y*U+Z*W,K*U*U+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,W){return this.set(1,$,K,0,J,1,W,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,W=Q._y,H=Q._z,U=Q._w,X=K+K,Y=W+W,E=H+H,N=K*X,G=K*Y,F=K*E,q=W*Y,M=W*E,D=H*E,O=U*X,L=U*Y,V=U*E,z=$.x,k=$.y,_=$.z;return Z[0]=(1-(q+D))*z,Z[1]=(G+V)*z,Z[2]=(F-L)*z,Z[3]=0,Z[4]=(G-V)*k,Z[5]=(1-(N+D))*k,Z[6]=(M+O)*k,Z[7]=0,Z[8]=(F+L)*_,Z[9]=(M-O)*_,Z[10]=(1-(N+q))*_,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let K=this.determinantAffine();if(K===0)return $.set(1,1,1),Q.identity(),this;let W=S6.set(Z[0],Z[1],Z[2]).length(),H=S6.set(Z[4],Z[5],Z[6]).length(),U=S6.set(Z[8],Z[9],Z[10]).length();if(K<0)W=-W;h9.copy(this);let X=1/W,Y=1/H,E=1/U;return h9.elements[0]*=X,h9.elements[1]*=X,h9.elements[2]*=X,h9.elements[4]*=Y,h9.elements[5]*=Y,h9.elements[6]*=Y,h9.elements[8]*=E,h9.elements[9]*=E,h9.elements[10]*=E,Q.setFromRotationMatrix(h9),$.x=W,$.y=H,$.z=U,this}makePerspective(J,Q,$,Z,K,W,H=2000,U=!1){let X=this.elements,Y=2*K/(Q-J),E=2*K/($-Z),N=(Q+J)/(Q-J),G=($+Z)/($-Z),F,q;if(U)F=K/(W-K),q=W*K/(W-K);else if(H===2000)F=-(W+K)/(W-K),q=-2*W*K/(W-K);else if(H===2001)F=-W/(W-K),q=-W*K/(W-K);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=Y,X[4]=0,X[8]=N,X[12]=0,X[1]=0,X[5]=E,X[9]=G,X[13]=0,X[2]=0,X[6]=0,X[10]=F,X[14]=q,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,Z,K,W,H=2000,U=!1){let X=this.elements,Y=2/(Q-J),E=2/($-Z),N=-(Q+J)/(Q-J),G=-($+Z)/($-Z),F,q;if(U)F=1/(W-K),q=W/(W-K);else if(H===2000)F=-2/(W-K),q=-(W+K)/(W-K);else if(H===2001)F=-1/(W-K),q=-K/(W-K);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=Y,X[4]=0,X[8]=0,X[12]=N,X[1]=0,X[5]=E,X[9]=0,X[13]=G,X[2]=0,X[6]=0,X[10]=F,X[14]=q,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var S6=new b,h9=new VJ,vY=new b(0,0,0),fY=new b(1,1,1),S8=new b,ZQ=new b,O9=new b,dW=new VJ,uW=new I8;class M8{constructor(J=0,Q=0,$=0,Z=M8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],W=Z[4],H=Z[8],U=Z[1],X=Z[5],Y=Z[9],E=Z[2],N=Z[6],G=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(e0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-Y,G),this._z=Math.atan2(-W,K);else this._x=Math.atan2(N,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-e0(Y,-1,1)),Math.abs(Y)<0.9999999)this._y=Math.atan2(H,G),this._z=Math.atan2(U,X);else this._y=Math.atan2(-E,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(e0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-E,G),this._z=Math.atan2(-W,X);else this._y=0,this._z=Math.atan2(U,K);break;case"ZYX":if(this._y=Math.asin(-e0(E,-1,1)),Math.abs(E)<0.9999999)this._x=Math.atan2(N,G),this._z=Math.atan2(U,K);else this._x=0,this._z=Math.atan2(-W,X);break;case"YZX":if(this._z=Math.asin(e0(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-Y,X),this._y=Math.atan2(-E,K);else this._x=0,this._y=Math.atan2(H,G);break;case"XZY":if(this._z=Math.asin(-e0(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(N,X),this._y=Math.atan2(H,K);else this._x=Math.atan2(-Y,G),this._y=0;break;default:u0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return dW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(dW,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return uW.setFromEuler(this),this.setFromQuaternion(uW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}M8.DEFAULT_ORDER="XYZ";class mQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var yY=0,lW=new b,w6=new I8,E8=new VJ,KQ=new b,U7=new b,xY=new b,bY=new I8,cW=new b(1,0,0),nW=new b(0,1,0),sW=new b(0,0,1),iW={type:"added"},hY={type:"removed"},j6={type:"childadded",child:null},v$={type:"childremoved",child:null},f$=!0,y$=!0;class G9 extends z8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:yY++}),this.uuid=F6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=G9.DEFAULT_UP.clone();let J=new b,Q=new M8,$=new I8,Z=new b(1,1,1);function K(){$.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new VJ},normalMatrix:{value:new i0}}),this.matrix=new VJ,this.matrixWorld=new VJ,this.matrixAutoUpdate=f$,this.matrixWorldAutoUpdate=y$,this.matrixWorldNeedsUpdate=!1,this.layers=new mQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return w6.setFromAxisAngle(J,Q),this.quaternion.multiply(w6),this}rotateOnWorldAxis(J,Q){return w6.setFromAxisAngle(J,Q),this.quaternion.premultiply(w6),this}rotateX(J){return this.rotateOnAxis(cW,J)}rotateY(J){return this.rotateOnAxis(nW,J)}rotateZ(J){return this.rotateOnAxis(sW,J)}translateOnAxis(J,Q){return lW.copy(J).applyQuaternion(this.quaternion),this.position.add(lW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(cW,J)}translateY(J){return this.translateOnAxis(nW,J)}translateZ(J){return this.translateOnAxis(sW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(E8.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)KQ.copy(J);else KQ.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),U7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)E8.lookAt(U7,KQ,this.up);else E8.lookAt(KQ,U7,this.up);if(this.quaternion.setFromRotationMatrix(E8),Z)E8.extractRotation(Z.matrixWorld),w6.setFromRotationMatrix(E8),this.quaternion.premultiply(w6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return d0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(iW),j6.child=J,this.dispatchEvent(j6),j6.child=null;else d0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(hY),v$.child=J,this.dispatchEvent(v$),v$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),E8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),E8.multiply(J.parent.matrixWorld);return J.applyMatrix4(E8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(iW),j6.child=J,this.dispatchEvent(j6),j6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let W=this.children[$].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,W=Z.length;K<W;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(U7,J,xY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(U7,bY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*$-K[8]*Z,K[13]+=$-K[1]*Q-K[5]*$-K[9]*Z,K[14]+=Z-K[2]*Q-K[6]*$-K[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let K=this.children;for(let W=0,H=K.length;W<H;W++)K[W].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((H)=>({...H})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function K(H,U){if(H[U.uuid]===void 0)H[U.uuid]=U.toJSON(J);return U.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let U=H.shapes;if(Array.isArray(U))for(let X=0,Y=U.length;X<Y;X++){let E=U[X];K(J.shapes,E)}else K(J.shapes,U)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let U=0,X=this.material.length;U<X;U++)H.push(K(J.materials,this.material[U]));Z.material=H}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let H=0;H<this.children.length;H++)Z.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let H=0;H<this.animations.length;H++){let U=this.animations[H];Z.animations.push(K(J.animations,U))}}if(Q){let H=W(J.geometries),U=W(J.materials),X=W(J.textures),Y=W(J.images),E=W(J.shapes),N=W(J.skeletons),G=W(J.animations),F=W(J.nodes);if(H.length>0)$.geometries=H;if(U.length>0)$.materials=U;if(X.length>0)$.textures=X;if(Y.length>0)$.images=Y;if(E.length>0)$.shapes=E;if(N.length>0)$.skeletons=N;if(G.length>0)$.animations=G;if(F.length>0)$.nodes=F}return $.object=Z,$;function W(H){let U=[];for(let X in H){let Y=H[X];delete Y.metadata,U.push(Y)}return U}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return P9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),f$}static set DEFAULT_MATRIX_AUTO_UPDATE(J){P9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),f$=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return P9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),y$}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){P9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),y$=J}}G9.DEFAULT_UP=new b(0,1,0);class U9 extends G9{constructor(){super();this.isGroup=!0,this.type="Group"}}var gY={type:"move"};class A7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new U9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new U9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new U9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,W=null,H=this._targetRay,U=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){W=!0;for(let q of J.hand.values()){let M=Q.getJointPose(q,$),D=this._getHandJoint(X,q);if(M!==null)D.matrix.fromArray(M.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=M.radius;D.visible=M!==null}let Y=X.joints["index-finger-tip"],E=X.joints["thumb-tip"],N=Y.position.distanceTo(E.position),G=0.02,F=0.005;if(X.inputState.pinching&&N>G+F)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&N<=G-F)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(U!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(U.matrix.fromArray(K.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.matrixWorldNeedsUpdate=!0,K.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(K.linearVelocity);else U.hasLinearVelocity=!1;if(K.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(K.angularVelocity);else U.hasAngularVelocity=!1;if(U.eventsEnabled)U.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(H.matrix.fromArray(Z.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,Z.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(Z.linearVelocity);else H.hasLinearVelocity=!1;if(Z.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(Z.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(gY)}}}if(H!==null)H.visible=Z!==null;if(U!==null)U.visible=K!==null;if(X!==null)X.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new U9;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var OU={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},g9={h:0,s:0,l:0},t8={h:0,s:0,l:0};function x$(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class c0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,HJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=HJ.workingColorSpace){return this.r=J,this.g=Q,this.b=$,HJ.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=HJ.workingColorSpace){if(J=UK(J,1),Q=e0(Q,0,1),$=e0($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,W=2*$-K;this.r=x$(W,K,J+0.3333333333333333),this.g=x$(W,K,J),this.b=x$(W,K,J-0.3333333333333333)}return HJ.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)u0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,W=Z[1],H=Z[2];switch(W){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:u0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],W=K.length;if(W===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(K,16),Q);else u0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=OU[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else u0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=R8(J.r),this.g=R8(J.g),this.b=R8(J.b),this}copyLinearToSRGB(J){return this.r=u6(J.r),this.g=u6(J.g),this.b=u6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return HJ.workingToColorSpace(J9.copy(this),J),Math.round(e0(J9.r*255,0,255))*65536+Math.round(e0(J9.g*255,0,255))*256+Math.round(e0(J9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=HJ.workingColorSpace){HJ.workingToColorSpace(J9.copy(this),Q);let{r:$,g:Z,b:K}=J9,W=Math.max($,Z,K),H=Math.min($,Z,K),U,X,Y=(H+W)/2;if(H===W)U=0,X=0;else{let E=W-H;switch(X=Y<=0.5?E/(W+H):E/(2-W-H),W){case $:U=(Z-K)/E+(Z<K?6:0);break;case Z:U=(K-$)/E+2;break;case K:U=($-Z)/E+4;break}U/=6}return J.h=U,J.s=X,J.l=Y,J}getRGB(J,Q=HJ.workingColorSpace){return HJ.workingToColorSpace(J9.copy(this),Q),J.r=J9.r,J.g=J9.g,J.b=J9.b,J}getStyle(J="srgb"){HJ.workingToColorSpace(J9.copy(this),J);let{r:Q,g:$,b:Z}=J9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(g9),this.setHSL(g9.h+J,g9.s+Q,g9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(g9),J.getHSL(t8),g9.s===0)g9.h=t8.h;if(t8.s===0)t8.h=g9.h;let $=F7(g9.h,t8.h,Q),Z=F7(g9.s,t8.s,Q),K=F7(g9.l,t8.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var J9=new c0;c0.NAMES=OU;class T7 extends G9{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new M8,this.environmentIntensity=1,this.environmentRotation=new M8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var p9=new b,N8=new b,b$=new b,F8=new b,v6=new b,f6=new b,oW=new b,h$=new b,g$=new b,p$=new b,m$=new zJ,d$=new zJ,u$=new zJ;class O8{constructor(J=new b,Q=new b,$=new b){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),p9.subVectors(J,Q),Z.cross(p9);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){p9.subVectors(Z,Q),N8.subVectors($,Q),b$.subVectors(J,Q);let W=p9.dot(p9),H=p9.dot(N8),U=p9.dot(b$),X=N8.dot(N8),Y=N8.dot(b$),E=W*X-H*H;if(E===0)return K.set(0,0,0),null;let N=1/E,G=(X*U-H*Y)*N,F=(W*Y-H*U)*N;return K.set(1-G-F,F,G)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,F8)===null)return!1;return F8.x>=0&&F8.y>=0&&F8.x+F8.y<=1}static getInterpolation(J,Q,$,Z,K,W,H,U){if(this.getBarycoord(J,Q,$,Z,F8)===null){if(U.x=0,U.y=0,"z"in U)U.z=0;if("w"in U)U.w=0;return null}return U.setScalar(0),U.addScaledVector(K,F8.x),U.addScaledVector(W,F8.y),U.addScaledVector(H,F8.z),U}static getInterpolatedAttribute(J,Q,$,Z,K,W){return m$.setScalar(0),d$.setScalar(0),u$.setScalar(0),m$.fromBufferAttribute(J,Q),d$.fromBufferAttribute(J,$),u$.fromBufferAttribute(J,Z),W.setScalar(0),W.addScaledVector(m$,K.x),W.addScaledVector(d$,K.y),W.addScaledVector(u$,K.z),W}static isFrontFacing(J,Q,$,Z){return p9.subVectors($,Q),N8.subVectors(J,Q),p9.cross(N8).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return p9.subVectors(this.c,this.b),N8.subVectors(this.a,this.b),p9.cross(N8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return O8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return O8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return O8.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return O8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return O8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,W,H;v6.subVectors(Z,$),f6.subVectors(K,$),h$.subVectors(J,$);let U=v6.dot(h$),X=f6.dot(h$);if(U<=0&&X<=0)return Q.copy($);g$.subVectors(J,Z);let Y=v6.dot(g$),E=f6.dot(g$);if(Y>=0&&E<=Y)return Q.copy(Z);let N=U*E-Y*X;if(N<=0&&U>=0&&Y<=0&&U-Y>0)return W=U/(U-Y),Q.copy($).addScaledVector(v6,W);p$.subVectors(J,K);let G=v6.dot(p$),F=f6.dot(p$);if(F>=0&&G<=F)return Q.copy(K);let q=G*X-U*F;if(q<=0&&X>=0&&F<=0)return H=X/(X-F),Q.copy($).addScaledVector(f6,H);let M=Y*F-G*E;if(M<=0&&E-Y>=0&&G-F>=0)return oW.subVectors(K,Z),H=(E-Y)/(E-Y+(G-F)),Q.copy(Z).addScaledVector(oW,H);let D=1/(M+q+N);return W=q*D,H=N*D,Q.copy($).addScaledVector(v6,W).addScaledVector(f6,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class q6{constructor(J=new b(1/0,1/0,1/0),Q=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(m9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(m9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=m9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,H=K.count;W<H;W++){if(J.isMesh===!0)J.getVertexPosition(W,m9);else m9.fromBufferAttribute(K,W);m9.applyMatrix4(J.matrixWorld),this.expandByPoint(m9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();WQ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();WQ.copy($.boundingBox)}WQ.applyMatrix4(J.matrixWorld),this.union(WQ)}}let Z=J.children;for(let K=0,W=Z.length;K<W;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,m9),m9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(X7),HQ.subVectors(this.max,X7),y6.subVectors(J.a,X7),x6.subVectors(J.b,X7),b6.subVectors(J.c,X7),!l$(pY,y6,x6,b6,HQ))return!1;w8.subVectors(x6,y6),j8.subVectors(b6,x6),e8.subVectors(y6,b6);let Q=[0,-w8.z,w8.y,0,-j8.z,j8.y,0,-e8.z,e8.y,w8.z,0,-w8.x,j8.z,0,-j8.x,e8.z,0,-e8.x,-w8.y,w8.x,0,-j8.y,j8.x,0,-e8.y,e8.x,0];if(!l$(Q,y6,x6,b6,HQ))return!1;return UQ.crossVectors(w8,j8),Q=[UQ.x,UQ.y,UQ.z],l$(Q,y6,x6,b6,HQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,m9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(m9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return q8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),q8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),q8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),q8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),q8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),q8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),q8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),q8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(q8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var q8=[new b,new b,new b,new b,new b,new b,new b,new b],m9=new b,WQ=new q6,y6=new b,x6=new b,b6=new b,w8=new b,j8=new b,e8=new b,X7=new b,HQ=new b,UQ=new b,J6=new b,pY=[1,0,0,0,1,0,0,0,1];function l$(J,Q,$,Z,K){for(let W=0,H=J.length-3;W<=H;W+=3){J6.fromArray(J,W);let U=K.x*Math.abs(J6.x)+K.y*Math.abs(J6.y)+K.z*Math.abs(J6.z),X=Q.dot(J6),Y=$.dot(J6),E=Z.dot(J6);if(Math.max(-Math.max(X,Y,E),Math.min(X,Y,E))>U)return!1}return!0}var vJ=new b,XQ=new K0,mY=0;class C9 extends z8{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mY++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?XK(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)XQ.fromBufferAttribute(this,Q),XQ.applyMatrix3(J),this.setXY(Q,XQ.x,XQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)vJ.fromBufferAttribute(this,Q),vJ.applyMatrix3(J),this.setXYZ(Q,vJ.x,vJ.y,vJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)vJ.fromBufferAttribute(this,Q),vJ.applyMatrix4(J),this.setXYZ(Q,vJ.x,vJ.y,vJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)vJ.fromBufferAttribute(this,Q),vJ.applyNormalMatrix(J),this.setXYZ(Q,vJ.x,vJ.y,vJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)vJ.fromBufferAttribute(this,Q),vJ.transformDirection(J),this.setXYZ(Q,vJ.x,vJ.y,vJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):qU(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):DU(J,this.array)}}class S7 extends C9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class w7 extends C9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class EJ extends C9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var dY=new q6,Y7=new b,c$=new b;class j7{constructor(J=new b,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else dY.setFromPoints(J).getCenter($);let Z=0;for(let K=0,W=J.length;K<W;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;Y7.subVectors(J,this.center);let Q=Y7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(Y7,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else c$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(Y7.copy(J.center).add(c$)),this.expandByPoint(Y7.copy(J.center).sub(c$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var uY=0,I9=new VJ,n$=new G9,h6=new b,R9=new q6,G7=new q6,a9=new b,YQ=new b,GQ=new b;class gJ extends z8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uY++}),this.uuid=F6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((NY(J))?w7:S7)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new i0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return I9.makeRotationFromQuaternion(J),this.applyMatrix4(I9),this}rotateX(J){return I9.makeRotationX(J),this.applyMatrix4(I9),this}rotateY(J){return I9.makeRotationY(J),this.applyMatrix4(I9),this}rotateZ(J){return I9.makeRotationZ(J),this.applyMatrix4(I9),this}translate(J,Q,$){return I9.makeTranslation(J,Q,$),this.applyMatrix4(I9),this}scale(J,Q,$){return I9.makeScale(J,Q,$),this.applyMatrix4(I9),this}lookAt(J){return n$.lookAt(J),n$.updateMatrix(),this.applyMatrix4(n$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(h6).negate(),this.translate(h6.x,h6.y,h6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new EJ($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)u0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new q6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){d0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(R9.setFromBufferAttribute(K),this.morphTargetsRelative)YQ.addVectors(this.boundingBox.min,R9.min),GQ.addVectors(this.boundingBox.max,R9.max),this.boundingBox.expandByPoint(YQ),this.boundingBox.expandByPoint(GQ);else this.boundingBox.expandByPoint(R9.min),this.boundingBox.expandByPoint(R9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))d0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new j7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){d0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(J){let $=this.boundingSphere.center;if(R9.setFromBufferAttribute(J),Q)for(let K=0,W=Q.length;K<W;K++){let H=Q[K];if(G7.setFromBufferAttribute(H),this.morphTargetsRelative)YQ.addVectors(R9.min,G7.min),GQ.addVectors(R9.max,G7.max),R9.expandByPoint(YQ),R9.expandByPoint(GQ);else R9.expandByPoint(G7.min),R9.expandByPoint(G7.max)}R9.getCenter($);let Z=0;for(let K=0,W=J.count;K<W;K++)a9.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(a9));if(Q)for(let K=0,W=Q.length;K<W;K++){let H=Q[K],U=this.morphTargetsRelative;for(let X=0,Y=H.count;X<Y;X++){if(a9.fromBufferAttribute(H,X),U)h6.fromBufferAttribute(J,X),a9.add(h6);Z=Math.max(Z,$.distanceToSquared(a9))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))d0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){d0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new C9(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let H=[],U=[],X=new Uint8Array($.count);for(let C=0;C<$.count;C++)H[C]=new b,U[C]=new b;let Y=new b,E=new b,N=new b,G=new K0,F=new K0,q=new K0,M=new b,D=new b;function O(C,T,f){X[C]=X[T]=X[f]=1,Y.fromBufferAttribute($,C),E.fromBufferAttribute($,T),N.fromBufferAttribute($,f),G.fromBufferAttribute(K,C),F.fromBufferAttribute(K,T),q.fromBufferAttribute(K,f),E.sub(Y),N.sub(Y),F.sub(G),q.sub(G);let w=1/(F.x*q.y-q.x*F.y);if(!isFinite(w))return;M.copy(E).multiplyScalar(q.y).addScaledVector(N,-F.y).multiplyScalar(w),D.copy(N).multiplyScalar(F.x).addScaledVector(E,-q.x).multiplyScalar(w),H[C].add(M),H[T].add(M),H[f].add(M),U[C].add(D),U[T].add(D),U[f].add(D)}let L=this.groups;if(L.length===0)L=[{start:0,count:J.count}];for(let C=0,T=L.length;C<T;++C){let f=L[C],w=f.start,h=f.count;for(let y=w,x=Math.min(J.count,w+h);y<x;y+=3)O(J.getX(y+0),J.getX(y+1),J.getX(y+2))}let V=new b,z=new b,k=new b,_=new b;function R(C){k.fromBufferAttribute(Z,C),_.copy(k);let T=H[C];if(V.copy(T),V.sub(k.multiplyScalar(k.dot(T))).normalize(),V.lengthSq()===0){if(Math.abs(_.x)<0.9)V.set(1,0,0);else V.set(0,1,0);V.crossVectors(_,V).normalize()}z.crossVectors(_,T);let w=z.dot(U[C])<0?-1:1;W.setXYZW(C,V.x,V.y,V.z,w)}for(let C=0,T=$.count;C<T;++C)if(X[C])R(C);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new C9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let N=0,G=$.count;N<G;N++)$.setXYZ(N,0,0,0);let Z=new b,K=new b,W=new b,H=new b,U=new b,X=new b,Y=new b,E=new b;if(J)for(let N=0,G=J.count;N<G;N+=3){let F=J.getX(N+0),q=J.getX(N+1),M=J.getX(N+2);Z.fromBufferAttribute(Q,F),K.fromBufferAttribute(Q,q),W.fromBufferAttribute(Q,M),Y.subVectors(W,K),E.subVectors(Z,K),Y.cross(E),H.fromBufferAttribute($,F),U.fromBufferAttribute($,q),X.fromBufferAttribute($,M),H.add(Y),U.add(Y),X.add(Y),$.setXYZ(F,H.x,H.y,H.z),$.setXYZ(q,U.x,U.y,U.z),$.setXYZ(M,X.x,X.y,X.z)}else for(let N=0,G=Q.count;N<G;N+=3)Z.fromBufferAttribute(Q,N+0),K.fromBufferAttribute(Q,N+1),W.fromBufferAttribute(Q,N+2),Y.subVectors(W,K),E.subVectors(Z,K),Y.cross(E),$.setXYZ(N+0,Y.x,Y.y,Y.z),$.setXYZ(N+1,Y.x,Y.y,Y.z),$.setXYZ(N+2,Y.x,Y.y,Y.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)a9.fromBufferAttribute(J,Q),a9.normalize(),J.setXYZ(Q,a9.x,a9.y,a9.z)}toNonIndexed(){function J(H,U){let{array:X,itemSize:Y,normalized:E}=H,N=new X.constructor(U.length*Y),G=0,F=0;for(let q=0,M=U.length;q<M;q++){if(H.isInterleavedBufferAttribute)G=U[q]*H.data.stride+H.offset;else G=U[q]*Y;for(let D=0;D<Y;D++)N[F++]=X[G++]}return new C9(N,Y,E)}if(this.index===null)return u0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new gJ,$=this.index.array,Z=this.attributes;for(let H in Z){let U=Z[H],X=J(U,$);Q.setAttribute(H,X)}let K=this.morphAttributes;for(let H in K){let U=[],X=K[H];for(let Y=0,E=X.length;Y<E;Y++){let N=X[Y],G=J(N,$);U.push(G)}Q.morphAttributes[H]=U}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let H=0,U=W.length;H<U;H++){let X=W[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let U=this.parameters;for(let X in U)if(U[X]!==void 0)J[X]=U[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let U in $){let X=$[U];J.data.attributes[U]=X.toJSON(J.data)}let Z={},K=!1;for(let U in this.morphAttributes){let X=this.morphAttributes[U],Y=[];for(let E=0,N=X.length;E<N;E++){let G=X[E];Y.push(G.toJSON(J.data))}if(Y.length>0)Z[U]=Y,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let X in Z){let Y=Z[X];this.setAttribute(X,Y.clone(Q))}let K=J.morphAttributes;for(let X in K){let Y=[],E=K[X];for(let N=0,G=E.length;N<G;N++)Y.push(E[N].clone(Q));this.morphAttributes[X]=Y}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let X=0,Y=W.length;X<Y;X++){let E=W[X];this.addGroup(E.start,E.count,E.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let U=J.boundingSphere;if(U!==null)this.boundingSphere=U.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var s$=new b,lY=new b,cY=new i0;class t9{constructor(J=new b(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=s$.subVectors($,Q).cross(lY.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(s$),K=this.normal.dot(Z);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/K;if($===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector(Z,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||cY.getNormalMatrix(J),Z=this.coplanarPoint(s$).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var nY=0;class D6 extends z8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:nY++}),this.uuid=F6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new c0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){u0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){u0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let W=[];for(let H in K){let U=K[H];delete U.metadata,W.push(U)}return W}if(Q){let K=Z(J.textures),W=Z(J.images);if(K.length>0)$.textures=K;if(W.length>0)$.images=W}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new c0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new t9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new K0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new K0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var D8=new b,i$=new b,EQ=new b,NQ=new b;class NK{constructor(J=new b,Q=new b(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,D8)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=D8.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return D8.copy(this.origin).addScaledVector(this.direction,Q),D8.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){i$.copy(J).add(Q).multiplyScalar(0.5),EQ.copy(Q).sub(J).normalize(),NQ.copy(this.origin).sub(i$);let K=J.distanceTo(Q)*0.5,W=-this.direction.dot(EQ),H=NQ.dot(this.direction),U=-NQ.dot(EQ),X=NQ.lengthSq(),Y=Math.abs(1-W*W),E,N,G,F;if(Y>0)if(E=W*U-H,N=W*H-U,F=K*Y,E>=0)if(N>=-F)if(N<=F){let q=1/Y;E*=q,N*=q,G=E*(E+W*N+2*H)+N*(W*E+N+2*U)+X}else N=K,E=Math.max(0,-(W*N+H)),G=-E*E+N*(N+2*U)+X;else N=-K,E=Math.max(0,-(W*N+H)),G=-E*E+N*(N+2*U)+X;else if(N<=-F)E=Math.max(0,-(-W*K+H)),N=E>0?-K:Math.min(Math.max(-K,-U),K),G=-E*E+N*(N+2*U)+X;else if(N<=F)E=0,N=Math.min(Math.max(-K,-U),K),G=N*(N+2*U)+X;else E=Math.max(0,-(W*K+H)),N=E>0?K:Math.min(Math.max(-K,-U),K),G=-E*E+N*(N+2*U)+X;else N=W>0?-K:K,E=Math.max(0,-(W*N+H)),G=-E*E+N*(N+2*U)+X;if($)$.copy(this.origin).addScaledVector(this.direction,E);if(Z)Z.copy(i$).addScaledVector(EQ,N);return G}intersectSphere(J,Q){if(J.radius<0)return null;D8.subVectors(J.center,this.origin);let $=D8.dot(this.direction),Z=D8.dot(D8)-$*$,K=J.radius*J.radius;if(Z>K)return null;let W=Math.sqrt(K-Z),H=$-W,U=$+W;if(U<0)return null;if(H<0)return this.at(U,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,W,H,U,X=1/this.direction.x,Y=1/this.direction.y,E=1/this.direction.z,N=this.origin;if(X>=0)$=(J.min.x-N.x)*X,Z=(J.max.x-N.x)*X;else $=(J.max.x-N.x)*X,Z=(J.min.x-N.x)*X;if(Y>=0)K=(J.min.y-N.y)*Y,W=(J.max.y-N.y)*Y;else K=(J.max.y-N.y)*Y,W=(J.min.y-N.y)*Y;if($>W||K>Z)return null;if(K>$||isNaN($))$=K;if(W<Z||isNaN(Z))Z=W;if(E>=0)H=(J.min.z-N.z)*E,U=(J.max.z-N.z)*E;else H=(J.max.z-N.z)*E,U=(J.min.z-N.z)*E;if($>U||H>Z)return null;if(H>$||$!==$)$=H;if(U<Z||Z!==Z)Z=U;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,D8)!==null}intersectTriangle(J,Q,$,Z,K){let W=this.origin,H=this.direction,U=H.x,X=H.y,Y=H.z,E=J.x-W.x,N=J.y-W.y,G=J.z-W.z,F=Q.x-W.x,q=Q.y-W.y,M=Q.z-W.z,D=$.x-W.x,O=$.y-W.y,L=$.z-W.z,V=Math.abs(U),z=Math.abs(X),k=Math.abs(Y),_,R,C,T,f,w,h,y,x,c,a,p;if(V>=z&&V>=k)if(C=U,w=E,x=F,p=D,U>=0)_=X,R=Y,T=N,f=G,h=q,y=M,c=O,a=L;else _=Y,R=X,T=G,f=N,h=M,y=q,c=L,a=O;else if(z>=k)if(C=X,w=N,x=q,p=O,X>=0)_=Y,R=U,T=G,f=E,h=M,y=F,c=L,a=D;else _=U,R=Y,T=E,f=G,h=F,y=M,c=D,a=L;else if(C=Y,w=G,x=M,p=L,Y>=0)_=U,R=X,T=E,f=N,h=F,y=q,c=D,a=O;else _=X,R=U,T=N,f=E,h=q,y=F,c=O,a=D;if(C===0)return null;let e=_/C,n=R/C,i=1/C,O0=T-e*w,R0=f-n*w,r=h-e*x,Z0=y-n*x,k0=c-e*p,f0=a-n*p,v0=k0*Z0-f0*r,I0=O0*f0-R0*k0,XJ=r*R0-Z0*O0;if(Z){if(v0<0||I0<0||XJ<0)return null}else if((v0<0||I0<0||XJ<0)&&(v0>0||I0>0||XJ>0))return null;let t0=v0+I0+XJ;if(t0===0)return null;let p0=i*(v0*w+I0*x+XJ*p);if(t0>0?p0<0:p0>0)return null;return this.at(p0/t0,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Q8 extends D6{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new c0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new M8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var aW=new VJ,Q6=new NK,FQ=new j7,rW=new b,qQ=new b,DQ=new b,OQ=new b,tW=new b,eW=new b,JH=new b,RQ=new K0,MQ=new K0,VQ=new K0,o$=new zJ,LQ=new zJ,QH=new b,BQ=new b;class fJ extends G9{constructor(J=new gJ,Q=new Q8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let H=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=K}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let Z=this.geometry,K=Z.attributes[J],W=Z.morphAttributes[J],H=Z.morphTargetsRelative;$.fromBufferAttribute(K,Q);let U=this.morphTargetInfluences;if(W&&U){LQ.setScalar(0);for(let X=0,Y=W.length;X<Y;X++){let E=U[X];if(E===0)continue;if(o$.fromBufferAttribute(W[X],Q),H)LQ.addScaledVector(o$,E);else LQ.addScaledVector(o$.sub($),E)}$.add(LQ)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(FQ.copy($.boundingSphere),FQ.applyMatrix4(K),Q6.copy(J.ray).recast(J.near),FQ.containsPoint(Q6.origin)===!1){if(Q6.intersectSphere(FQ,rW)===null)return;if(Q6.origin.distanceToSquared(rW)>(J.far-J.near)**2)return}if(aW.copy(K).invert(),Q6.copy(J.ray).applyMatrix4(aW),$.boundingBox!==null){if(Q6.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,Q6)}_computeIntersections(J,Q,$){let Z,K=this.geometry,W=this.material,H=K.index,U=K.attributes.position,X=K.attributes.uv,Y=K.attributes.uv1,E=K.attributes.normal,N=K.groups,G=K.drawRange;if(H!==null)if(Array.isArray(W))for(let F=0,q=N.length;F<q;F++){let M=N[F],D=W[M.materialIndex],O=Math.max(M.start,G.start),L=Math.min(H.count,Math.min(M.start+M.count,G.start+G.count));for(let V=O,z=L;V<z;V+=3){let k=H.getX(V),_=H.getX(V+1),R=H.getX(V+2);if(Z=zQ(this,D,J,$,X,Y,E,k,_,R),Z)Z.faceIndex=Math.floor(V/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let F=Math.max(0,G.start),q=Math.min(H.count,G.start+G.count);for(let M=F,D=q;M<D;M+=3){let O=H.getX(M),L=H.getX(M+1),V=H.getX(M+2);if(Z=zQ(this,W,J,$,X,Y,E,O,L,V),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}else if(U!==void 0)if(Array.isArray(W))for(let F=0,q=N.length;F<q;F++){let M=N[F],D=W[M.materialIndex],O=Math.max(M.start,G.start),L=Math.min(U.count,Math.min(M.start+M.count,G.start+G.count));for(let V=O,z=L;V<z;V+=3){let k=V,_=V+1,R=V+2;if(Z=zQ(this,D,J,$,X,Y,E,k,_,R),Z)Z.faceIndex=Math.floor(V/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let F=Math.max(0,G.start),q=Math.min(U.count,G.start+G.count);for(let M=F,D=q;M<D;M+=3){let O=M,L=M+1,V=M+2;if(Z=zQ(this,W,J,$,X,Y,E,O,L,V),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}}}function sY(J,Q,$,Z,K,W,H,U){let X;if(Q.side===1)X=Z.intersectTriangle(H,W,K,!0,U);else X=Z.intersectTriangle(K,W,H,Q.side===0,U);if(X===null)return null;BQ.copy(U),BQ.applyMatrix4(J.matrixWorld);let Y=$.ray.origin.distanceTo(BQ);if(Y<$.near||Y>$.far)return null;return{distance:Y,point:BQ.clone(),object:J}}function zQ(J,Q,$,Z,K,W,H,U,X,Y){J.getVertexAttribute("position",U,qQ),J.getVertexAttribute("position",X,DQ),J.getVertexAttribute("position",Y,OQ);let E=sY(J,Q,$,Z,qQ,DQ,OQ,QH);if(E){let N=new b;if(O8.getBarycoord(QH,qQ,DQ,OQ,N),K)J.getVertexAttribute("uv",U,RQ),J.getVertexAttribute("uv",X,MQ),J.getVertexAttribute("uv",Y,VQ),E.uv=new K0().addScaledVector(RQ,N.x).addScaledVector(MQ,N.y).addScaledVector(VQ,N.z);if(W)J.getVertexAttribute("uv1",U,RQ),J.getVertexAttribute("uv1",X,MQ),J.getVertexAttribute("uv1",Y,VQ),E.uv1=new K0().addScaledVector(RQ,N.x).addScaledVector(MQ,N.y).addScaledVector(VQ,N.z);if(H){if(J.getVertexAttribute("normal",U,tW),J.getVertexAttribute("normal",X,eW),J.getVertexAttribute("normal",Y,JH),E.normal=new b().addScaledVector(tW,N.x).addScaledVector(eW,N.y).addScaledVector(JH,N.z),E.normal.dot(Z.direction)>0)E.normal.multiplyScalar(-1)}let G={a:U,b:X,c:Y,normal:new b,materialIndex:0};O8.getNormal(qQ,DQ,OQ,G.normal),E.face=G,E.barycoord=N}return E}class FK extends cJ{constructor(J=null,Q=1,$=1,Z,K,W,H,U,X=1003,Y=1003,E,N){super(null,W,H,U,X,Y,Z,K,E,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var $6=new j7,iY=new K0(0.5,0.5),IQ=new b;class K6{constructor(J=new t9,Q=new t9,$=new t9,Z=new t9,K=new t9,W=new t9){this.planes=[J,Q,$,Z,K,W]}set(J,Q,$,Z,K,W){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(Z),H[4].copy(K),H[5].copy(W),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,K=J.elements,W=K[0],H=K[1],U=K[2],X=K[3],Y=K[4],E=K[5],N=K[6],G=K[7],F=K[8],q=K[9],M=K[10],D=K[11],O=K[12],L=K[13],V=K[14],z=K[15];if(Z[0].setComponents(X-W,G-Y,D-F,z-O).normalize(),Z[1].setComponents(X+W,G+Y,D+F,z+O).normalize(),Z[2].setComponents(X+H,G+E,D+q,z+L).normalize(),Z[3].setComponents(X-H,G-E,D-q,z-L).normalize(),$)Z[4].setComponents(U,N,M,V).normalize(),Z[5].setComponents(X-U,G-N,D-M,z-V).normalize();else if(Z[4].setComponents(X-U,G-N,D-M,z-V).normalize(),Q===2000)Z[5].setComponents(X+U,G+N,D+M,z+V).normalize();else if(Q===2001)Z[5].setComponents(U,N,M,V).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();$6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();$6.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere($6)}intersectsSprite(J){$6.center.set(0,0,0);let Q=iY.distanceTo(J.center);return $6.radius=0.7071067811865476+Q,$6.applyMatrix4(J.matrixWorld),this.intersectsSphere($6)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(IQ.x=Z.normal.x>0?J.max.x:J.min.x,IQ.y=Z.normal.y>0?J.max.y:J.min.y,IQ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(IQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var $H=new VJ;class dQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let K=Q[Z];if($H.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$[Z]===void 0)$[Z]=new K6;$[Z].setFromProjectionMatrix($H,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new K6;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new dQ().copy(this)}}class uQ extends cJ{constructor(J=[],Q=301,$,Z,K,W,H,U,X,Y){super(J,Q,$,Z,K,W,H,U,X,Y);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class $8 extends cJ{constructor(J,Q,$,Z,K,W,H,U,X){super(J,Q,$,Z,K,W,H,U,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class h8 extends cJ{constructor(J,Q,$=1014,Z,K,W,H=1003,U=1003,X,Y=1026,E=1){if(Y!==1026&&Y!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:E};super(N,Z,K,W,H,U,Y,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new k7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class lQ extends h8{constructor(J,Q=1014,$=301,Z,K,W=1003,H=1003,U,X=1026){let Y={width:J,height:J,depth:1},E=[Y,Y,Y,Y,Y,Y];super(J,J,Q,$,Z,K,W,H,U,X);this.image=E,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class cQ extends cJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class P8 extends gJ{constructor(J=1,Q=1,$=1,Z=1,K=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:W};let H=this;Z=Math.floor(Z),K=Math.floor(K),W=Math.floor(W);let U=[],X=[],Y=[],E=[],N=0,G=0;F("z","y","x",-1,-1,$,Q,J,W,K,0),F("z","y","x",1,-1,$,Q,-J,W,K,1),F("x","z","y",1,1,J,$,Q,Z,W,2),F("x","z","y",1,-1,J,$,-Q,Z,W,3),F("x","y","z",1,-1,J,Q,$,Z,K,4),F("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(U),this.setAttribute("position",new EJ(X,3)),this.setAttribute("normal",new EJ(Y,3)),this.setAttribute("uv",new EJ(E,2));function F(q,M,D,O,L,V,z,k,_,R,C){let T=V/_,f=z/R,w=V/2,h=z/2,y=k/2,x=_+1,c=R+1,a=0,p=0,e=new b;for(let n=0;n<c;n++){let i=n*f-h;for(let O0=0;O0<x;O0++){let R0=O0*T-w;e[q]=R0*O,e[M]=i*L,e[D]=y,X.push(e.x,e.y,e.z),e[q]=0,e[M]=0,e[D]=k>0?1:-1,Y.push(e.x,e.y,e.z),E.push(O0/_),E.push(1-n/R),a+=1}}for(let n=0;n<R;n++)for(let i=0;i<_;i++){let O0=N+i+x*n,R0=N+i+x*(n+1),r=N+(i+1)+x*(n+1),Z0=N+(i+1)+x*n;U.push(O0,R0,Z0),U.push(R0,r,Z0),p+=6}H.addGroup(G,p,C),G+=p,N+=a}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new P8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class g8 extends gJ{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],W=[],H=[],U=[],X=new b,Y=new K0;W.push(0,0,0),H.push(0,0,1),U.push(0.5,0.5);for(let E=0,N=3;E<=Q;E++,N+=3){let G=$+E/Q*Z;X.x=J*Math.cos(G),X.y=J*Math.sin(G),W.push(X.x,X.y,X.z),H.push(0,0,1),Y.x=(W[N]/J+1)/2,Y.y=(W[N+1]/J+1)/2,U.push(Y.x,Y.y)}for(let E=1;E<=Q;E++)K.push(E,E+1,0);this.setIndex(K),this.setAttribute("position",new EJ(W,3)),this.setAttribute("normal",new EJ(H,3)),this.setAttribute("uv",new EJ(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new g8(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class Z8 extends gJ{constructor(J=1,Q=1,$=1,Z=32,K=1,W=!1,H=0,U=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:W,thetaStart:H,thetaLength:U};let X=this;Z=Math.floor(Z),K=Math.floor(K);let Y=[],E=[],N=[],G=[],F=0,q=[],M=$/2,D=0;if(O(),W===!1){if(J>0)L(!0);if(Q>0)L(!1)}this.setIndex(Y),this.setAttribute("position",new EJ(E,3)),this.setAttribute("normal",new EJ(N,3)),this.setAttribute("uv",new EJ(G,2));function O(){let V=new b,z=new b,k=0,_=(Q-J)/$;for(let R=0;R<=K;R++){let C=[],T=R/K,f=T*(Q-J)+J;for(let w=0;w<=Z;w++){let h=w/Z,y=h*U+H,x=Math.sin(y),c=Math.cos(y);z.x=f*x,z.y=-T*$+M,z.z=f*c,E.push(z.x,z.y,z.z),V.set(x,_,c).normalize(),N.push(V.x,V.y,V.z),G.push(h,1-T),C.push(F++)}q.push(C)}for(let R=0;R<Z;R++)for(let C=0;C<K;C++){let T=q[C][R],f=q[C+1][R],w=q[C+1][R+1],h=q[C][R+1];if(J>0||C!==0)Y.push(T,f,h),k+=3;if(Q>0||C!==K-1)Y.push(f,w,h),k+=3}X.addGroup(D,k,0),D+=k}function L(V){let z=F,k=new K0,_=new b,R=0,C=V===!0?J:Q,T=V===!0?1:-1;for(let w=1;w<=Z;w++)E.push(0,M*T,0),N.push(0,T,0),G.push(0.5,0.5),F++;let f=F;for(let w=0;w<=Z;w++){let y=w/Z*U+H,x=Math.cos(y),c=Math.sin(y);_.x=C*c,_.y=M*T,_.z=C*x,E.push(_.x,_.y,_.z),N.push(0,T,0),k.x=x*0.5+0.5,k.y=c*0.5*T+0.5,G.push(k.x,k.y),F++}for(let w=0;w<Z;w++){let h=z+w,y=f+w;if(V===!0)Y.push(y,y+1,h);else Y.push(y+1,y,h);R+=3}X.addGroup(D,R,V===!0?1:2),D+=R}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Z8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class S9{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){u0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let W=1;W<=J;W++)$=this.getPoint(W/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),Z=0,K=$.length,W;if(Q)W=Q;else W=J*$[K-1];let H=0,U=K-1,X;while(H<=U)if(Z=Math.floor(H+(U-H)/2),X=$[Z]-W,X<0)H=Z+1;else if(X>0)U=Z-1;else{U=Z;break}if(Z=U,$[Z]===W)return Z/(K-1);let Y=$[Z],N=$[Z+1]-Y,G=(W-Y)/N;return(Z+G)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let W=this.getPoint(Z),H=this.getPoint(K),U=Q||(W.isVector2?new K0:new b);return U.copy(H).sub(W).normalize(),U}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new b,Z=[],K=[],W=[],H=new b,U=new VJ;for(let G=0;G<=J;G++){let F=G/J;Z[G]=this.getTangentAt(F,new b)}K[0]=new b,W[0]=new b;let X=Number.MAX_VALUE,Y=Math.abs(Z[0].x),E=Math.abs(Z[0].y),N=Math.abs(Z[0].z);if(Y<=X)X=Y,$.set(1,0,0);if(E<=X)X=E,$.set(0,1,0);if(N<=X)$.set(0,0,1);H.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],H),W[0].crossVectors(Z[0],K[0]);for(let G=1;G<=J;G++){if(K[G]=K[G-1].clone(),W[G]=W[G-1].clone(),H.crossVectors(Z[G-1],Z[G]),H.length()>Number.EPSILON){H.normalize();let F=Math.acos(e0(Z[G-1].dot(Z[G]),-1,1));K[G].applyMatrix4(U.makeRotationAxis(H,F))}W[G].crossVectors(Z[G],K[G])}if(Q===!0){let G=Math.acos(e0(K[0].dot(K[J]),-1,1));if(G/=J,Z[0].dot(H.crossVectors(K[0],K[J]))>0)G=-G;for(let F=1;F<=J;F++)K[F].applyMatrix4(U.makeRotationAxis(Z[F],G*F)),W[F].crossVectors(Z[F],K[F])}return{tangents:Z,normals:K,binormals:W}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class v7 extends S9{constructor(J=0,Q=0,$=1,Z=1,K=0,W=Math.PI*2,H=!1,U=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=W,this.aClockwise=H,this.aRotation=U}getPoint(J,Q=new K0){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,W=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(W)K=0;else K=Z;if(this.aClockwise===!0&&!W)if(K===Z)K=-Z;else K=K-Z;let H=this.aStartAngle+J*K,U=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let Y=Math.cos(this.aRotation),E=Math.sin(this.aRotation),N=U-this.aX,G=X-this.aY;U=N*Y-G*E+this.aX,X=N*E+G*Y+this.aY}return $.set(U,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class qK extends v7{constructor(J,Q,$,Z,K,W){super(J,Q,$,$,Z,K,W);this.isArcCurve=!0,this.type="ArcCurve"}}function DK(){let J=0,Q=0,$=0,Z=0;function K(W,H,U,X){J=W,Q=U,$=-3*W+3*H-2*U-X,Z=2*W-2*H+U+X}return{initCatmullRom:function(W,H,U,X,Y){K(H,U,Y*(U-W),Y*(X-H))},initNonuniformCatmullRom:function(W,H,U,X,Y,E,N){let G=(H-W)/Y-(U-W)/(Y+E)+(U-H)/E,F=(U-H)/E-(X-H)/(E+N)+(X-U)/N;G*=E,F*=E,K(H,U,G,F)},calc:function(W){let H=W*W,U=H*W;return J+Q*W+$*H+Z*U}}}var ZH=new b,KH=new b,a$=new DK,r$=new DK,t$=new DK;class OK extends S9{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new b){let $=Q,Z=this.points,K=Z.length,W=(K-(this.closed?0:1))*J,H=Math.floor(W),U=W-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/K)+1)*K;else if(U===0&&H===K-1)H=K-2,U=1;let X,Y;if(this.closed||H>0)X=Z[(H-1)%K];else KH.subVectors(Z[0],Z[1]).add(Z[0]),X=KH;let E=Z[H%K],N=Z[(H+1)%K];if(this.closed||H+2<K)Y=Z[(H+2)%K];else ZH.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),Y=ZH;if(this.curveType==="centripetal"||this.curveType==="chordal"){let G=this.curveType==="chordal"?0.5:0.25,F=Math.pow(X.distanceToSquared(E),G),q=Math.pow(E.distanceToSquared(N),G),M=Math.pow(N.distanceToSquared(Y),G);if(q<0.0001)q=1;if(F<0.0001)F=q;if(M<0.0001)M=q;a$.initNonuniformCatmullRom(X.x,E.x,N.x,Y.x,F,q,M),r$.initNonuniformCatmullRom(X.y,E.y,N.y,Y.y,F,q,M),t$.initNonuniformCatmullRom(X.z,E.z,N.z,Y.z,F,q,M)}else if(this.curveType==="catmullrom")a$.initCatmullRom(X.x,E.x,N.x,Y.x,this.tension),r$.initCatmullRom(X.y,E.y,N.y,Y.y,this.tension),t$.initCatmullRom(X.z,E.z,N.z,Y.z,this.tension);return $.set(a$.calc(U),r$.calc(U),t$.calc(U)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new b().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function WH(J,Q,$,Z,K){let W=(Z-Q)*0.5,H=(K-$)*0.5,U=J*J,X=J*U;return(2*$-2*Z+W+H)*X+(-3*$+3*Z-2*W-H)*U+W*J+$}function oY(J,Q){let $=1-J;return $*$*Q}function aY(J,Q){return 2*(1-J)*J*Q}function rY(J,Q){return J*J*Q}function q7(J,Q,$,Z){return oY(J,Q)+aY(J,$)+rY(J,Z)}function tY(J,Q){let $=1-J;return $*$*$*Q}function eY(J,Q){let $=1-J;return 3*$*$*J*Q}function JG(J,Q){return 3*(1-J)*J*J*Q}function QG(J,Q){return J*J*J*Q}function D7(J,Q,$,Z,K){return tY(J,Q)+eY(J,$)+JG(J,Z)+QG(J,K)}class nQ extends S9{constructor(J=new K0,Q=new K0,$=new K0,Z=new K0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new K0){let $=Q,Z=this.v0,K=this.v1,W=this.v2,H=this.v3;return $.set(D7(J,Z.x,K.x,W.x,H.x),D7(J,Z.y,K.y,W.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class RK extends S9{constructor(J=new b,Q=new b,$=new b,Z=new b){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new b){let $=Q,Z=this.v0,K=this.v1,W=this.v2,H=this.v3;return $.set(D7(J,Z.x,K.x,W.x,H.x),D7(J,Z.y,K.y,W.y,H.y),D7(J,Z.z,K.z,W.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class sQ extends S9{constructor(J=new K0,Q=new K0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new K0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new K0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class MK extends S9{constructor(J=new b,Q=new b){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new b){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new b){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class iQ extends S9{constructor(J=new K0,Q=new K0,$=new K0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new K0){let $=Q,Z=this.v0,K=this.v1,W=this.v2;return $.set(q7(J,Z.x,K.x,W.x),q7(J,Z.y,K.y,W.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class VK extends S9{constructor(J=new b,Q=new b,$=new b){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new b){let $=Q,Z=this.v0,K=this.v1,W=this.v2;return $.set(q7(J,Z.x,K.x,W.x),q7(J,Z.y,K.y,W.y),q7(J,Z.z,K.z,W.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class oQ extends S9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new K0){let $=Q,Z=this.points,K=(Z.length-1)*J,W=Math.floor(K),H=K-W,U=Z[W===0?W:W-1],X=Z[W],Y=Z[W>Z.length-2?Z.length-1:W+1],E=Z[W>Z.length-3?Z.length-1:W+2];return $.set(WH(H,U.x,X.x,Y.x,E.x),WH(H,U.y,X.y,Y.y,E.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new K0().fromArray(Z))}return this}}var JZ=Object.freeze({__proto__:null,ArcCurve:qK,CatmullRomCurve3:OK,CubicBezierCurve:nQ,CubicBezierCurve3:RK,EllipseCurve:v7,LineCurve:sQ,LineCurve3:MK,QuadraticBezierCurve:iQ,QuadraticBezierCurve3:VK,SplineCurve:oQ});class LK extends S9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new JZ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let W=Z[K]-$,H=this.curves[K],U=H.getLength(),X=U===0?0:1-W/U;return H.getPointAt(X,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let W=K[Z],H=W.isEllipseCurve?J*2:W.isLineCurve||W.isLineCurve3?1:W.isSplineCurve?J*W.points.length:J,U=W.getPoints(H);for(let X=0;X<U.length;X++){let Y=U[X];if($&&$.equals(Y))continue;Q.push(Y),$=Y}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new JZ[Z.type]().fromJSON(Z))}return this.cacheLengths=null,this}}class n6 extends LK{constructor(J){super();if(this.type="Path",this.currentPoint=new K0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new sQ(this.currentPoint.clone(),new K0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new iQ(this.currentPoint.clone(),new K0(J,Q),new K0($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,W){let H=new nQ(this.currentPoint.clone(),new K0(J,Q),new K0($,Z),new K0(K,W));return this.curves.push(H),this.currentPoint.set(K,W),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new oQ(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,W){let H=this.currentPoint.x,U=this.currentPoint.y;return this.absarc(J+H,Q+U,$,Z,K,W),this}absarc(J,Q,$,Z,K,W){return this.absellipse(J,Q,$,$,Z,K,W),this}ellipse(J,Q,$,Z,K,W,H,U){let X=this.currentPoint.x,Y=this.currentPoint.y;return this.absellipse(J+X,Q+Y,$,Z,K,W,H,U),this}absellipse(J,Q,$,Z,K,W,H,U){let X=new v7(J,Q,$,Z,K,W,H,U);if(this.curves.length>0){let E=X.getPoint(0);if(!E.equals(this.currentPoint))this.lineTo(E.x,E.y)}this.curves.push(X);let Y=X.getPoint(1);return this.currentPoint.copy(Y),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class p8 extends n6{constructor(J){super(J);this.uuid=F6(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new n6().fromJSON(Z))}return this}}function $G(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,W=RU(J,0,K,$,!0),H=[];if(!W||W.next===W.prev)return H;let U,X,Y;if(Z)W=UG(J,Q,W,$);if(J.length>80*$){U=J[0],X=J[1];let E=U,N=X;for(let G=$;G<K;G+=$){let F=J[G],q=J[G+1];if(F<U)U=F;if(q<X)X=q;if(F>E)E=F;if(q>N)N=q}Y=Math.max(E-U,N-X),Y=Y!==0?32767/Y:0}return O7(W,H,$,U,X,Y,0),H}function RU(J,Q,$,Z,K){let W;if(K===MG(J,Q,$,Z)>0)for(let H=Q;H<$;H+=Z)W=HH(H/Z|0,J[H],J[H+1],W);else for(let H=$-Z;H>=Q;H-=Z)W=HH(H/Z|0,J[H],J[H+1],W);if(W&&s6(W,W.next))M7(W),W=W.next;return W}function W6(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(s6($,$.next)||kJ($.prev,$,$.next)===0)){if(M7($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function O7(J,Q,$,Z,K,W,H){if(!J)return;if(!H&&W)NG(J,Z,K,W);let U=J;while(J.prev!==J.next){let{prev:X,next:Y}=J;if(W?KG(J,Z,K,W):ZG(J)){Q.push(X.i,J.i,Y.i),M7(J),J=Y.next,U=Y.next;continue}if(J=Y,J===U){if(!H)O7(W6(J),Q,$,Z,K,W,1);else if(H===1)J=WG(W6(J),Q),O7(J,Q,$,Z,K,W,2);else if(H===2)HG(J,Q,$,Z,K,W);break}}}function ZG(J){let Q=J.prev,$=J,Z=J.next;if(kJ(Q,$,Z)>=0)return!1;let K=Q.x,W=$.x,H=Z.x,U=Q.y,X=$.y,Y=Z.y,E=Math.min(K,W,H),N=Math.min(U,X,Y),G=Math.max(K,W,H),F=Math.max(U,X,Y),q=Z.next;while(q!==Q){if(q.x>=E&&q.x<=G&&q.y>=N&&q.y<=F&&E7(K,U,W,X,H,Y,q.x,q.y)&&kJ(q.prev,q,q.next)>=0)return!1;q=q.next}return!0}function KG(J,Q,$,Z){let K=J.prev,W=J,H=J.next;if(kJ(K,W,H)>=0)return!1;let U=K.x,X=W.x,Y=H.x,E=K.y,N=W.y,G=H.y,F=Math.min(U,X,Y),q=Math.min(E,N,G),M=Math.max(U,X,Y),D=Math.max(E,N,G),O=QZ(F,q,Q,$,Z),L=QZ(M,D,Q,$,Z),V=J.prevZ,z=J.nextZ;while(V&&V.z>=O&&z&&z.z<=L){if(V.x>=F&&V.x<=M&&V.y>=q&&V.y<=D&&V!==K&&V!==H&&E7(U,E,X,N,Y,G,V.x,V.y)&&kJ(V.prev,V,V.next)>=0)return!1;if(V=V.prevZ,z.x>=F&&z.x<=M&&z.y>=q&&z.y<=D&&z!==K&&z!==H&&E7(U,E,X,N,Y,G,z.x,z.y)&&kJ(z.prev,z,z.next)>=0)return!1;z=z.nextZ}while(V&&V.z>=O){if(V.x>=F&&V.x<=M&&V.y>=q&&V.y<=D&&V!==K&&V!==H&&E7(U,E,X,N,Y,G,V.x,V.y)&&kJ(V.prev,V,V.next)>=0)return!1;V=V.prevZ}while(z&&z.z<=L){if(z.x>=F&&z.x<=M&&z.y>=q&&z.y<=D&&z!==K&&z!==H&&E7(U,E,X,N,Y,G,z.x,z.y)&&kJ(z.prev,z,z.next)>=0)return!1;z=z.nextZ}return!0}function WG(J,Q){let $=J;do{let Z=$.prev,K=$.next.next;if(!s6(Z,K)&&VU(Z,$,$.next,K)&&R7(Z,K)&&R7(K,Z))Q.push(Z.i,$.i,K.i),M7($),M7($.next),$=J=K;$=$.next}while($!==J);return W6($)}function HG(J,Q,$,Z,K,W){let H=J;do{let U=H.next.next;while(U!==H.prev){if(H.i!==U.i&&DG(H,U)){let X=LU(H,U);H=W6(H,H.next),X=W6(X,X.next),O7(H,Q,$,Z,K,W,0),O7(X,Q,$,Z,K,W,0);return}U=U.next}H=H.next}while(H!==J)}function UG(J,Q,$,Z){let K=[];for(let W=0,H=Q.length;W<H;W++){let U=Q[W]*Z,X=W<H-1?Q[W+1]*Z:J.length,Y=RU(J,U,X,Z,!1);if(Y===Y.next)Y.steiner=!0;K.push(qG(Y))}K.sort(XG);for(let W=0;W<K.length;W++)$=YG(K[W],$);return $}function XG(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let Z=(J.next.y-J.y)/(J.next.x-J.x),K=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=Z-K}}return $}function YG(J,Q){let $=GG(J,Q);if(!$)return Q;let Z=LU($,J);return W6(Z,Z.next),W6($,$.next)}function GG(J,Q){let $=Q,Z=J.x,K=J.y,W=-1/0,H;if(s6(J,$))return $;do{if(s6(J,$.next))return $.next;else if(K<=$.y&&K>=$.next.y&&$.next.y!==$.y){let N=$.x+(K-$.y)*($.next.x-$.x)/($.next.y-$.y);if(N<=Z&&N>W){if(W=N,H=$.x<$.next.x?$:$.next,N===Z)return H}}$=$.next}while($!==Q);if(!H)return null;let U=H,X=H.x,Y=H.y,E=1/0;$=H;do{if(Z>=$.x&&$.x>=X&&Z!==$.x&&MU(K<Y?Z:W,K,X,Y,K<Y?W:Z,K,$.x,$.y)){let N=Math.abs(K-$.y)/(Z-$.x);if(R7($,J)&&(N<E||N===E&&($.x>H.x||$.x===H.x&&EG(H,$))))H=$,E=N}$=$.next}while($!==U);return H}function EG(J,Q){return kJ(J.prev,J,Q.prev)<0&&kJ(Q.next,J,J.next)<0}function NG(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=QZ(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,FG(K)}function FG(J){let Q,$=1;do{let Z=J,K;J=null;let W=null;Q=0;while(Z){Q++;let H=Z,U=0;for(let Y=0;Y<$;Y++)if(U++,H=H.nextZ,!H)break;let X=$;while(U>0||X>0&&H){if(U!==0&&(X===0||!H||Z.z<=H.z))K=Z,Z=Z.nextZ,U--;else K=H,H=H.nextZ,X--;if(W)W.nextZ=K;else J=K;K.prevZ=W,W=K}Z=H}W.nextZ=null,$*=2}while(Q>1);return J}function QZ(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function qG(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function MU(J,Q,$,Z,K,W,H,U){return(K-H)*(Q-U)>=(J-H)*(W-U)&&(J-H)*(Z-U)>=($-H)*(Q-U)&&($-H)*(W-U)>=(K-H)*(Z-U)}function E7(J,Q,$,Z,K,W,H,U){return!(J===H&&Q===U)&&MU(J,Q,$,Z,K,W,H,U)}function DG(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!OG(J,Q)&&(R7(J,Q)&&R7(Q,J)&&RG(J,Q)&&(kJ(J.prev,J,Q.prev)||kJ(J,Q.prev,Q))||s6(J,Q)&&kJ(J.prev,J,J.next)>0&&kJ(Q.prev,Q,Q.next)>0)}function kJ(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function s6(J,Q){return J.x===Q.x&&J.y===Q.y}function VU(J,Q,$,Z){let K=CQ(kJ(J,Q,$)),W=CQ(kJ(J,Q,Z)),H=CQ(kJ($,Z,J)),U=CQ(kJ($,Z,Q));if(K!==W&&H!==U)return!0;if(K===0&&PQ(J,$,Q))return!0;if(W===0&&PQ(J,Z,Q))return!0;if(H===0&&PQ($,J,Z))return!0;if(U===0&&PQ($,Q,Z))return!0;return!1}function PQ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function CQ(J){return J>0?1:J<0?-1:0}function OG(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&VU($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function R7(J,Q){return kJ(J.prev,J,J.next)<0?kJ(J,Q,J.next)>=0&&kJ(J,J.prev,Q)>=0:kJ(J,Q,J.prev)<0||kJ(J,J.next,Q)<0}function RG(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,W=(J.y+Q.y)/2;do{if($.y>W!==$.next.y>W&&$.next.y!==$.y&&K<($.next.x-$.x)*(W-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function LU(J,Q){let $=$Z(J.i,J.x,J.y),Z=$Z(Q.i,Q.x,Q.y),K=J.next,W=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,W.next=Z,Z.prev=W,Z}function HH(J,Q,$,Z){let K=$Z(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function M7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function $Z(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function MG(J,Q,$,Z){let K=0;for(let W=Q,H=$-Z;W<$;W+=Z)K+=(J[H]-J[W])*(J[W+1]+J[H+1]),H=W;return K}class BU{static triangulate(J,Q,$=2){return $G(J,Q,$)}}class e9{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return e9.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];UH(J),XH($,J);let W=J.length;Q.forEach(UH);for(let U=0;U<Q.length;U++)Z.push(W),W+=Q[U].length,XH($,Q[U]);let H=BU.triangulate($,Z);for(let U=0;U<H.length;U+=3)K.push(H.slice(U,U+3));return K}}function UH(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function XH(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class f7 extends gJ{constructor(J=new p8([new K0(0.5,0.5),new K0(-0.5,0.5),new K0(-0.5,-0.5),new K0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let H=0,U=J.length;H<U;H++){let X=J[H];W(X)}this.setAttribute("position",new EJ(Z,3)),this.setAttribute("uv",new EJ(K,2)),this.computeVertexNormals();function W(H){let U=[],X=Q.curveSegments!==void 0?Q.curveSegments:12,Y=Q.steps!==void 0?Q.steps:1,E=Q.depth!==void 0?Q.depth:1,N=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,G=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,F=Q.bevelSize!==void 0?Q.bevelSize:G-0.1,q=Q.bevelOffset!==void 0?Q.bevelOffset:0,M=Q.bevelSegments!==void 0?Q.bevelSegments:3,D=Q.extrudePath,O=Q.UVGenerator!==void 0?Q.UVGenerator:VG,L,V=!1,z,k,_,R;if(D){L=D.getSpacedPoints(Y),V=!0,N=!1;let J0=D.isCatmullRomCurve3?D.closed:!1;z=D.computeFrenetFrames(Y,J0),k=new b,_=new b,R=new b}if(!N)M=0,G=0,F=0,q=0;let C=H.extractPoints(X),T=C.shape,f=C.holes;if(!e9.isClockWise(T))T=T.reverse();for(let J0=0,H0=f.length;J0<H0;J0++){let X0=f[J0];if(e9.isClockWise(X0))f[J0]=X0.reverse()}function h(J0){let P0=J0[0];for(let C0=1;C0<=J0.length;C0++){let y0=C0%J0.length,j0=J0[y0],ZJ=j0.x-P0.x,QJ=j0.y-P0.y,qJ=ZJ*ZJ+QJ*QJ,v=Math.max(Math.abs(j0.x),Math.abs(j0.y),Math.abs(P0.x),Math.abs(P0.y)),xJ=0.000000000000000000010000000000000001*v*v;if(qJ<=xJ){J0.splice(y0,1),C0--;continue}P0=j0}}h(T),f.forEach(h);let y=f.length,x=T;for(let J0=0;J0<y;J0++){let H0=f[J0];T=T.concat(H0)}function c(J0,H0,X0){if(!H0)d0("ExtrudeGeometry: vec does not exist");return J0.clone().addScaledVector(H0,X0)}let a=T.length;function p(J0,H0,X0){let P0,C0,y0,j0=J0.x-H0.x,ZJ=J0.y-H0.y,QJ=X0.x-J0.x,qJ=X0.y-J0.y,v=j0*j0+ZJ*ZJ,xJ=j0*qJ-ZJ*QJ;if(Math.abs(xJ)>Number.EPSILON){let a0=Math.sqrt(v),wJ=Math.sqrt(QJ*QJ+qJ*qJ),E0=H0.x-ZJ/a0,OJ=H0.y+j0/a0,m0=X0.x-qJ/wJ,s0=X0.y+QJ/wJ,bJ=((m0-E0)*qJ-(s0-OJ)*QJ)/(j0*qJ-ZJ*QJ);P0=E0+j0*bJ-J0.x,C0=OJ+ZJ*bJ-J0.y;let A=P0*P0+C0*C0;if(A<=2)return new K0(P0,C0);else y0=Math.sqrt(A/2)}else{let a0=!1;if(j0>Number.EPSILON){if(QJ>Number.EPSILON)a0=!0}else if(j0<-Number.EPSILON){if(QJ<-Number.EPSILON)a0=!0}else if(Math.sign(ZJ)===Math.sign(qJ))a0=!0;if(a0)P0=-ZJ,C0=j0,y0=Math.sqrt(v);else P0=j0,C0=ZJ,y0=Math.sqrt(v/2)}return new K0(P0/y0,C0/y0)}let e=[];for(let J0=0,H0=x.length,X0=H0-1,P0=J0+1;J0<H0;J0++,X0++,P0++){if(X0===H0)X0=0;if(P0===H0)P0=0;e[J0]=p(x[J0],x[X0],x[P0])}let n=[],i,O0=e.concat();for(let J0=0,H0=y;J0<H0;J0++){let X0=f[J0];i=[];for(let P0=0,C0=X0.length,y0=C0-1,j0=P0+1;P0<C0;P0++,y0++,j0++){if(y0===C0)y0=0;if(j0===C0)j0=0;i[P0]=p(X0[P0],X0[y0],X0[j0])}n.push(i),O0=O0.concat(i)}let R0;if(M===0)R0=e9.triangulateShape(x,f);else{let J0=[],H0=[];for(let X0=0;X0<M;X0++){let P0=X0/M,C0=G*Math.cos(P0*Math.PI/2),y0=F*Math.sin(P0*Math.PI/2)+q;for(let j0=0,ZJ=x.length;j0<ZJ;j0++){let QJ=c(x[j0],e[j0],y0);if(I0(QJ.x,QJ.y,-C0),P0===0)J0.push(QJ)}for(let j0=0,ZJ=y;j0<ZJ;j0++){let QJ=f[j0];i=n[j0];let qJ=[];for(let v=0,xJ=QJ.length;v<xJ;v++){let a0=c(QJ[v],i[v],y0);if(I0(a0.x,a0.y,-C0),P0===0)qJ.push(a0)}if(P0===0)H0.push(qJ)}}R0=e9.triangulateShape(J0,H0)}let r=R0.length,Z0=F+q;for(let J0=0;J0<a;J0++){let H0=N?c(T[J0],O0[J0],Z0):T[J0];if(!V)I0(H0.x,H0.y,0);else _.copy(z.normals[0]).multiplyScalar(H0.x),k.copy(z.binormals[0]).multiplyScalar(H0.y),R.copy(L[0]).add(_).add(k),I0(R.x,R.y,R.z)}for(let J0=1;J0<=Y;J0++)for(let H0=0;H0<a;H0++){let X0=N?c(T[H0],O0[H0],Z0):T[H0];if(!V)I0(X0.x,X0.y,E/Y*J0);else _.copy(z.normals[J0]).multiplyScalar(X0.x),k.copy(z.binormals[J0]).multiplyScalar(X0.y),R.copy(L[J0]).add(_).add(k),I0(R.x,R.y,R.z)}for(let J0=M-1;J0>=0;J0--){let H0=J0/M,X0=G*Math.cos(H0*Math.PI/2),P0=F*Math.sin(H0*Math.PI/2)+q;for(let C0=0,y0=x.length;C0<y0;C0++){let j0=c(x[C0],e[C0],P0);I0(j0.x,j0.y,E+X0)}for(let C0=0,y0=f.length;C0<y0;C0++){let j0=f[C0];i=n[C0];for(let ZJ=0,QJ=j0.length;ZJ<QJ;ZJ++){let qJ=c(j0[ZJ],i[ZJ],P0);if(!V)I0(qJ.x,qJ.y,E+X0);else I0(qJ.x,qJ.y+L[Y-1].y,L[Y-1].x+X0)}}}k0(),f0();function k0(){let J0=Z.length/3;if(N){let H0=0,X0=a*H0;for(let P0=0;P0<r;P0++){let C0=R0[P0];XJ(C0[2]+X0,C0[1]+X0,C0[0]+X0)}H0=Y+M*2,X0=a*H0;for(let P0=0;P0<r;P0++){let C0=R0[P0];XJ(C0[0]+X0,C0[1]+X0,C0[2]+X0)}}else{for(let H0=0;H0<r;H0++){let X0=R0[H0];XJ(X0[2],X0[1],X0[0])}for(let H0=0;H0<r;H0++){let X0=R0[H0];XJ(X0[0]+a*Y,X0[1]+a*Y,X0[2]+a*Y)}}$.addGroup(J0,Z.length/3-J0,0)}function f0(){let J0=Z.length/3,H0=0;v0(x,H0),H0+=x.length;for(let X0=0,P0=f.length;X0<P0;X0++){let C0=f[X0];v0(C0,H0),H0+=C0.length}$.addGroup(J0,Z.length/3-J0,1)}function v0(J0,H0){let X0=J0.length;while(--X0>=0){let P0=X0,C0=X0-1;if(C0<0)C0=J0.length-1;for(let y0=0,j0=Y+M*2;y0<j0;y0++){let ZJ=a*y0,QJ=a*(y0+1),qJ=H0+P0+ZJ,v=H0+C0+ZJ,xJ=H0+C0+QJ,a0=H0+P0+QJ;t0(qJ,v,xJ,a0)}}}function I0(J0,H0,X0){U.push(J0),U.push(H0),U.push(X0)}function XJ(J0,H0,X0){p0(J0),p0(H0),p0(X0);let P0=Z.length/3,C0=O.generateTopUV($,Z,P0-3,P0-2,P0-1);UJ(C0[0]),UJ(C0[1]),UJ(C0[2])}function t0(J0,H0,X0,P0){p0(J0),p0(H0),p0(P0),p0(H0),p0(X0),p0(P0);let C0=Z.length/3,y0=O.generateSideWallUV($,Z,C0-6,C0-3,C0-2,C0-1);UJ(y0[0]),UJ(y0[1]),UJ(y0[3]),UJ(y0[1]),UJ(y0[2]),UJ(y0[3])}function p0(J0){Z.push(U[J0*3+0]),Z.push(U[J0*3+1]),Z.push(U[J0*3+2])}function UJ(J0){K.push(J0.x),K.push(J0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return LG(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,W=J.shapes.length;K<W;K++){let H=Q[J.shapes[K]];$.push(H)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new JZ[Z.type]().fromJSON(Z);return new f7($,J.options)}}var VG={generateTopUV:function(J,Q,$,Z,K){let W=Q[$*3],H=Q[$*3+1],U=Q[Z*3],X=Q[Z*3+1],Y=Q[K*3],E=Q[K*3+1];return[new K0(W,H),new K0(U,X),new K0(Y,E)]},generateSideWallUV:function(J,Q,$,Z,K,W){let H=Q[$*3],U=Q[$*3+1],X=Q[$*3+2],Y=Q[Z*3],E=Q[Z*3+1],N=Q[Z*3+2],G=Q[K*3],F=Q[K*3+1],q=Q[K*3+2],M=Q[W*3],D=Q[W*3+1],O=Q[W*3+2];if(Math.abs(U-E)<Math.abs(H-Y))return[new K0(H,1-X),new K0(Y,1-N),new K0(G,1-q),new K0(M,1-O)];else return[new K0(U,1-X),new K0(E,1-N),new K0(F,1-q),new K0(D,1-O)]}};function LG(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.shapes.push(W.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class oJ extends gJ{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,W=Q/2,H=Math.floor($),U=Math.floor(Z),X=H+1,Y=U+1,E=J/H,N=Q/U,G=[],F=[],q=[],M=[];for(let D=0;D<Y;D++){let O=D*N-W;for(let L=0;L<X;L++){let V=L*E-K;F.push(V,-O,0),q.push(0,0,1),M.push(L/H),M.push(1-D/U)}}for(let D=0;D<U;D++)for(let O=0;O<H;O++){let L=O+X*D,V=O+X*(D+1),z=O+1+X*(D+1),k=O+1+X*D;G.push(L,V,k),G.push(V,z,k)}this.setIndex(G),this.setAttribute("position",new EJ(F,3)),this.setAttribute("normal",new EJ(q,3)),this.setAttribute("uv",new EJ(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new oJ(J.width,J.height,J.widthSegments,J.heightSegments)}}class O6 extends gJ{constructor(J=0.5,Q=1,$=32,Z=1,K=0,W=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:Z,thetaStart:K,thetaLength:W},$=Math.max(3,$),Z=Math.max(1,Z);let H=[],U=[],X=[],Y=[],E=J,N=(Q-J)/Z,G=new b,F=new K0;for(let q=0;q<=Z;q++){for(let M=0;M<=$;M++){let D=K+M/$*W;G.x=E*Math.cos(D),G.y=E*Math.sin(D),U.push(G.x,G.y,G.z),X.push(0,0,1),F.x=(G.x/Q+1)/2,F.y=(G.y/Q+1)/2,Y.push(F.x,F.y)}E+=N}for(let q=0;q<Z;q++){let M=q*($+1);for(let D=0;D<$;D++){let O=D+M,L=O,V=O+$+1,z=O+$+2,k=O+1;H.push(L,V,k),H.push(V,z,k)}}this.setIndex(H),this.setAttribute("position",new EJ(U,3)),this.setAttribute("normal",new EJ(X,3)),this.setAttribute("uv",new EJ(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new O6(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class y7 extends gJ{constructor(J=new p8([new K0(0,0.5),new K0(-0.5,-0.5),new K0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],Z=[],K=[],W=[],H=0,U=0;if(Array.isArray(J)===!1)X(J);else for(let Y=0;Y<J.length;Y++)X(J[Y]),this.addGroup(H,U,Y),H+=U,U=0;this.setIndex($),this.setAttribute("position",new EJ(Z,3)),this.setAttribute("normal",new EJ(K,3)),this.setAttribute("uv",new EJ(W,2));function X(Y){let E=Z.length/3,N=Y.extractPoints(Q),G=N.shape,F=N.holes;if(e9.isClockWise(G)===!1)G=G.reverse();for(let M=0,D=F.length;M<D;M++){let O=F[M];if(e9.isClockWise(O)===!0)F[M]=O.reverse()}let q=e9.triangulateShape(G,F);for(let M=0,D=F.length;M<D;M++){let O=F[M];G=G.concat(O)}for(let M=0,D=G.length;M<D;M++){let O=G[M];Z.push(O.x,O.y,0),K.push(0,0,1),W.push(O.x,O.y)}for(let M=0,D=q.length;M<D;M++){let O=q[M],L=O[0]+E,V=O[1]+E,z=O[2]+E;$.push(L,V,z),U+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return BG(Q,J)}static fromJSON(J,Q){let $=[];for(let Z=0,K=J.shapes.length;Z<K;Z++){let W=Q[J.shapes[Z]];$.push(W)}return new y7($,J.curveSegments)}}function BG(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,Z=J.length;$<Z;$++){let K=J[$];Q.shapes.push(K.uuid)}else Q.shapes.push(J.uuid);return Q}class x7 extends gJ{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,W=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:W,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let U=Math.min(W+H,Math.PI),X=0,Y=[],E=new b,N=new b,G=[],F=[],q=[],M=[];for(let D=0;D<=$;D++){let O=[],L=D/$,V=W+L*H,z=J*Math.cos(V),k=Math.sqrt(J*J-z*z),_=0;if(D===0&&W===0)_=0.5/Q;else if(D===$&&U===Math.PI)_=-0.5/Q;for(let R=0;R<=Q;R++){let C=R/Q,T=Z+C*K;E.x=-k*Math.cos(T),E.y=z,E.z=k*Math.sin(T),F.push(E.x,E.y,E.z),N.copy(E).normalize(),q.push(N.x,N.y,N.z),M.push(C+_,1-L),O.push(X++)}Y.push(O)}for(let D=0;D<$;D++)for(let O=0;O<Q;O++){let L=Y[D][O+1],V=Y[D][O],z=Y[D+1][O],k=Y[D+1][O+1];if(D!==0||W>0)G.push(L,V,k);if(D!==$-1||U<Math.PI)G.push(V,z,k)}this.setIndex(G),this.setAttribute("position",new EJ(F,3)),this.setAttribute("normal",new EJ(q,3)),this.setAttribute("uv",new EJ(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new x7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}function R6(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(YH(K))if(K.isRenderTargetTexture)u0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))if(YH(K[0])){let W=[];for(let H=0,U=K.length;H<U;H++)W[H]=K[H].clone();Q[$][Z]=W}else Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function $9(J){let Q={};for(let $=0;$<J.length;$++){let Z=R6(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function YH(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function zG(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function BK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return HJ.workingColorSpace}var zU={clone:R6,merge:$9},IG=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PG=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class u9 extends D6{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IG,this.fragmentShader=PG,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=R6(J.uniforms),this.uniformsGroups=zG(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let W=this.uniforms[Z].value;if(W&&W.isTexture)Q.uniforms[Z]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[Z]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[Z]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[Z]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[Z]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[Z]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[Z]={type:"m4",value:W.toArray()};else Q.uniforms[Z]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new c0().setHex(Z.value);break;case"v2":this.uniforms[$].value=new K0().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new b().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new zJ().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new i0().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new VJ().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class zK extends u9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nJ extends D6{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new c0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new c0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new M8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class N9 extends nJ{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new c0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new c0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new c0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get reflectivity(){return e0(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(J){this.ior=(1+0.4*J)/(1-0.4*J)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return P9('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){P9('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class IK extends D6{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class PK extends D6{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function g6(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function _Q(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class M6{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let W;Q:{Z:if(!(J<Z)){for(let H=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(K=Z,Z=Q[++$],J<Z)break J}W=Q.length;break Q}if(!(J>=K)){let H=Q[1];if(J<H)$=2,K=H;for(let U=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===U)break;if(Z=K,K=Q[--$-1],J>=K)break J}W=$,$=0;break Q}break $}while($<W){let H=$+W>>>1;if(J<Q[H])W=H;else $=H+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let W=0;W!==Z;++W)Q[W]=$[K+W];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class CK extends M6{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,W=J+1,H=Z[K],U=Z[W];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,H=2*Q-$;break;case 2402:K=Z.length-2,H=Q+Z[K]-Z[K+1];break;default:K=J,H=$}if(U===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,U=2*$-Q;break;case 2402:W=1,U=$+Z[1]-Z[0];break;default:W=J-1,U=Q}let X=($-Q)*0.5,Y=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(U-$),this._offsetPrev=K*Y,this._offsetNext=W*Y}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,U=J*H,X=U-H,Y=this._offsetPrev,E=this._offsetNext,N=this._weightPrev,G=this._weightNext,F=($-Q)/(Z-Q),q=F*F,M=q*F,D=-N*M+2*N*q-N*F,O=(1+N)*M+(-1.5-2*N)*q+(-0.5+N)*F+1,L=(-1-G)*M+(1.5+G)*q+0.5*F,V=G*M-G*q;for(let z=0;z!==H;++z)K[z]=D*W[Y+z]+O*W[X+z]+L*W[U+z]+V*W[E+z];return K}}class _K extends M6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,U=J*H,X=U-H,Y=($-Q)/(Z-Q),E=1-Y;for(let N=0;N!==H;++N)K[N]=W[X+N]*E+W[U+N]*Y;return K}}class kK extends M6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class AK extends M6{interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,U=J*H,X=U-H,Y=this.inTangents,E=this.outTangents;if(!Y||!E){let F=($-Q)/(Z-Q),q=1-F;for(let M=0;M!==H;++M)K[M]=W[X+M]*q+W[U+M]*F;return K}let N=H*2,G=J-1;for(let F=0;F!==H;++F){let q=W[X+F],M=W[U+F],D=G*N+F*2,O=E[D],L=E[D+1],V=J*N+F*2,z=Y[V],k=Y[V+1],_=_G($,Q,O,z,Z);K[F]=IU(_,q,L,k,M)}return K}}function IU(J,Q,$,Z,K){let W=1-J;return W*W*W*Q+3*W*W*J*$+3*W*J*J*Z+J*J*J*K}function CG(J,Q,$,Z,K){let W=1-J;return 3*W*W*($-Q)+6*W*J*(Z-$)+3*J*J*(K-Z)}function _G(J,Q,$,Z,K){let W=(J-Q)/(K-Q);for(let H=0;H<8;H++){let U=IU(W,Q,$,Z,K)-J;if(Math.abs(U)<0.0000000001)break;let X=CG(W,Q,$,Z,K);if(Math.abs(X)<0.0000000001)break;W=Math.max(0,Math.min(1,W-U/X))}return W}class w9{constructor(J,Q,$,Z){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=g6(Q,this.TimeBufferType),this.values=g6($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:g6(J.times,Array),values:g6(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(_Q(J.settings))$.settings={inTangents:g6(J.settings.inTangents,Array),outTangents:g6(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new kK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new _K(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new CK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new AK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return u0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(_Q(this.settings))GH(this.settings.inTangents,J),GH(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(_Q(this.settings))EH(this.settings.inTangents,J),EH(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,W=Z-1;while(K!==Z&&$[K]<J)++K;while(W!==-1&&$[W]>Q)--W;if(++W,K!==0||W!==Z){if(K>=W)W=Math.max(W,1),K=W-1;let H=this.getValueSize();this.times=$.slice(K,W),this.values=this.values.slice(K*H,W*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)d0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)d0("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let H=0;H!==K;H++){let U=$[H];if(typeof U==="number"&&isNaN(U)){d0("KeyframeTrack: Time is not a valid number.",this,H,U),J=!1;break}if(W!==null&&W>U){d0("KeyframeTrack: Out of order keys.",this,H,U,W),J=!1;break}W=U}if(Z!==void 0){if(qY(Z))for(let H=0,U=Z.length;H!==U;++H){let X=Z[H];if(isNaN(X)){d0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,W=1;for(let H=1;H<K;++H){let U=!1,X=J[H],Y=J[H+1];if(X!==Y&&(H!==1||X!==J[0]))if(!Z){let E=H*$,N=E-$,G=E+$;for(let F=0;F!==$;++F){let q=Q[E+F];if(q!==Q[N+F]||q!==Q[G+F]){U=!0;break}}}else U=!0;if(U){if(H!==W){J[W]=J[H];let E=H*$,N=W*$;for(let G=0;G!==$;++G)Q[N+G]=Q[E+G]}++W}}if(K>0){J[W]=J[K];for(let H=K*$,U=W*$,X=0;X!==$;++X)Q[U+X]=Q[H+X];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,_Q(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function GH(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function EH(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}w9.prototype.ValueTypeName="";w9.prototype.TimeBufferType=Float32Array;w9.prototype.ValueBufferType=Float32Array;w9.prototype.DefaultInterpolation=2301;class V6 extends w9{constructor(J,Q,$){super(J,Q,$)}}V6.prototype.ValueTypeName="bool";V6.prototype.ValueBufferType=Array;V6.prototype.DefaultInterpolation=2300;V6.prototype.InterpolantFactoryMethodLinear=void 0;V6.prototype.InterpolantFactoryMethodSmooth=void 0;class TK extends w9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}TK.prototype.ValueTypeName="color";class SK extends w9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}SK.prototype.ValueTypeName="number";class wK extends M6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,U=($-Q)/(Z-Q),X=J*H;for(let Y=X+H;X!==Y;X+=4)I8.slerpFlat(K,0,W,X-H,W,X,U);return K}}class aQ extends w9{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new wK(this.times,this.values,this.getValueSize(),J)}}aQ.prototype.ValueTypeName="quaternion";aQ.prototype.InterpolantFactoryMethodSmooth=void 0;class L6 extends w9{constructor(J,Q,$){super(J,Q,$)}}L6.prototype.ValueTypeName="string";L6.prototype.ValueBufferType=Array;L6.prototype.DefaultInterpolation=2300;L6.prototype.InterpolantFactoryMethodLinear=void 0;L6.prototype.InterpolantFactoryMethodSmooth=void 0;class jK extends w9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}jK.prototype.ValueTypeName="vector";var SQ={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(NH(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(NH(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function NH(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class vK{constructor(J,Q,$){let Z=this,K=!1,W=0,H=0,U=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(Y){if(H++,K===!1){if(Z.onStart!==void 0)Z.onStart(Y,W,H)}K=!0},this.itemEnd=function(Y){if(W++,Z.onProgress!==void 0)Z.onProgress(Y,W,H);if(W===H){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(Y){if(Z.onError!==void 0)Z.onError(Y)},this.resolveURL=function(Y){if(Y=Y.normalize("NFC"),U)return U(Y);return Y},this.setURLModifier=function(Y){return U=Y,this},this.addHandler=function(Y,E){return X.push(Y,E),this},this.removeHandler=function(Y){let E=X.indexOf(Y);if(E!==-1)X.splice(E,2);return this},this.getHandler=function(Y){for(let E=0,N=X.length;E<N;E+=2){let G=X[E],F=X[E+1];if(G.global)G.lastIndex=0;if(G.test(Y))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var PU=new vK;class b7{constructor(J){if(this.manager=J!==void 0?J:PU,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}b7.DEFAULT_MATERIAL_NAME="__DEFAULT";var p6=new WeakMap;class fK extends b7{constructor(J){super(J)}load(J,Q,$,Z){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let K=this,W=SQ.get(`image:${J}`);if(W!==void 0){if(W.complete===!0)K.manager.itemStart(J),setTimeout(function(){if(Q)Q(W);K.manager.itemEnd(J)},0);else{let E=p6.get(W);if(E===void 0)E=[],p6.set(W,E);E.push({onLoad:Q,onError:Z})}return W}let H=l6("img");function U(){if(Y(),Q)Q(this);let E=p6.get(this)||[];for(let N=0;N<E.length;N++){let G=E[N];if(G.onLoad)G.onLoad(this)}p6.delete(this),K.manager.itemEnd(J)}function X(E){if(Y(),Z)Z(E);SQ.remove(`image:${J}`);let N=p6.get(this)||[];for(let G=0;G<N.length;G++){let F=N[G];if(F.onError)F.onError(E)}p6.delete(this),K.manager.itemError(J),K.manager.itemEnd(J)}function Y(){H.removeEventListener("load",U,!1),H.removeEventListener("error",X,!1)}if(H.addEventListener("load",U,!1),H.addEventListener("error",X,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)H.crossOrigin=this.crossOrigin}return SQ.add(`image:${J}`,H),K.manager.itemStart(J),H.fetchPriority=this.priority,H.src=J,H}}class rQ extends b7{constructor(J){super(J)}load(J,Q,$,Z){let K=new cJ,W=new fK(this.manager);return W.setPriority(this.priority),W.setCache(this.cache),W.setCrossOrigin(this.crossOrigin),W.setPath(this.path),W.load(J,function(H){if(K.image=H,K.needsUpdate=!0,Q!==void 0)Q(K)},$,Z),K}}class h7 extends G9{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new c0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class tQ extends h7{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(G9.DEFAULT_UP),this.updateMatrix(),this.groundColor=new c0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var e$=new VJ,FH=new b,qH=new b;class eQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new VJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new K6,this._frameExtents=new K0(1,1),this._viewportCount=1,this._viewports=[new zJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;FH.setFromMatrixPosition(J.matrixWorld),Q.position.copy(FH),qH.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(qH),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){e$.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(e$,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,W=Z?Z.z/K.x:1,H=Z?Z.w/K.y:1,U=Z?Z.x/K.x:0,X=Z?Z.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*W,0,0,0.5*W+U,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*W,0,0,0.5*W+U,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(e$)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var kQ=new b,AQ=new I8,r9=new b;class J$ extends G9{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new VJ,this.projectionMatrix=new VJ,this.projectionMatrixInverse=new VJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(kQ,AQ,r9),r9.x===1&&r9.y===1&&r9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(kQ,AQ,r9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let Z=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(kQ,AQ,r9),r9.x===1&&r9.y===1&&r9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(kQ,AQ,r9.set(1,1,1)).invert();return Z}clone(){return new this.constructor().copy(this)}}var v8=new b,DH=new K0,OH=new K0;class lJ extends J${constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=Z6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(N7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return Z6*2*Math.atan(Math.tan(N7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){v8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(v8.x,v8.y).multiplyScalar(-J/v8.z),v8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(v8.x,v8.y).multiplyScalar(-J/v8.z)}getViewSize(J,Q){return this.getViewBounds(J,DH,OH),Q.subVectors(OH,DH)}setViewOffset(J,Q,$,Z,K,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(N7*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:U,fullHeight:X}=W;K+=W.offsetX*Z/U,Q-=W.offsetY*$/X,Z*=W.width/U,$*=W.height/X}let H=this.filmOffset;if(H!==0)K+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class CU extends eQ{constructor(){super(new lJ(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,$=Z6*2*J.angle*this.focus,Z=this.mapSize.width/this.mapSize.height*this.aspect,K=J.distance||Q.far;if($!==Q.fov||Z!==Q.aspect||K!==Q.far)Q.fov=$,Q.aspect=Z,Q.far=K,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class g7 extends h7{constructor(J,Q,$=0,Z=Math.PI/3,K=0,W=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(G9.DEFAULT_UP),this.updateMatrix(),this.target=new G9,this.distance=$,this.angle=Z,this.penumbra=K,this.decay=W,this.map=null,this.shadow=new CU}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class _U extends eQ{constructor(){super(new lJ(90,1,0.5,500));this.isPointLightShadow=!0}}class a6 extends h7{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new _U}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class yK extends J${constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,W=$+J,H=Z+Q,U=Z-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,Y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=X*this.view.offsetX,W=K+X*this.view.width,H-=Y*this.view.offsetY,U=H-Y*this.view.height}this.projectionMatrix.makeOrthographic(K,W,H,U,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var m6=-90,d6=1;class p7 extends G9{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new lJ(m6,d6,J,Q);Z.layers=this.layers,this.add(Z);let K=new lJ(m6,d6,J,Q);K.layers=this.layers,this.add(K);let W=new lJ(m6,d6,J,Q);W.layers=this.layers,this.add(W);let H=new lJ(m6,d6,J,Q);H.layers=this.layers,this.add(H);let U=new lJ(m6,d6,J,Q);U.layers=this.layers,this.add(U);let X=new lJ(m6,d6,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,W,H,U]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),U.up.set(0,1,0),U.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),U.up.set(0,-1,0),U.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,W,H,U,X,Y]=this.children,E=J.getRenderTarget(),N=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let q=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,1,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,2,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,4,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),$.texture.mipmapsAutoUpdate=q,J.setRenderTarget($,5,Z),M&&J.autoClear===!1)J.clearDepth();J.render(Q,Y),J.setRenderTarget(E,N,G),J.xr.enabled=F,$.texture.needsPMREMUpdate=!0}}class xK extends lJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var bK="\\[\\]\\.:\\/",kG=new RegExp("["+bK+"]","g"),hK="[^"+bK+"]",AG="[^"+bK.replace("\\.","")+"]",TG=/((?:WC+[\/:])*)/.source.replace("WC",hK),SG=/(WCOD+)?/.source.replace("WCOD",AG),wG=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hK),jG=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hK),vG=new RegExp("^"+TG+SG+wG+jG+"$"),fG=["material","materials","bones","map"],TQ=["__proto__","constructor","prototype"];class kU{constructor(J,Q,$){let Z=$||RJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class RJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||RJ.parseTrackName(Q),this.node=RJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new RJ(J,Q,$);else return new RJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(kG,"")}static parseTrackName(J){let Q=vG.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(fG.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let W=0;W<K.length;W++){let H=K[W];if(H.name===Q||H.uuid===Q)return H;let U=$(H.children);if(U)return U}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=RJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){u0("PropertyBinding: No target node found for track: "+this.path+".");return}if(TQ.includes($)||TQ.includes(Q.objectIndex)||TQ.includes(Z)||TQ.includes(K)){d0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){d0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){d0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){d0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let Y=0;Y<J.length;Y++)if(J[Y].name===X){X=Y;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){d0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){d0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){d0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){d0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let W=J[Z];if(W===void 0){let X=Q.nodeName;d0("PropertyBinding: Trying to update property for track: "+X+"."+Z+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let U=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){d0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){d0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}if(W[K]===void 0){d0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}U=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=K}else if(W.fromArray!==void 0&&W.toArray!==void 0)U=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))U=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=Z;this.getValue=this.GetterByBindingType[U],this.setValue=this.SetterByBindingTypeAndVersioning[U][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}RJ.Composite=kU;RJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};RJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};RJ.prototype.GetterByBindingType=[RJ.prototype._getValue_direct,RJ.prototype._getValue_array,RJ.prototype._getValue_arrayElement,RJ.prototype._getValue_toArray];RJ.prototype.SetterByBindingTypeAndVersioning=[[RJ.prototype._setValue_direct,RJ.prototype._setValue_direct_setNeedsUpdate,RJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[RJ.prototype._setValue_array,RJ.prototype._setValue_array_setNeedsUpdate,RJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[RJ.prototype._setValue_arrayElement,RJ.prototype._setValue_arrayElement_setNeedsUpdate,RJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[RJ.prototype._setValue_fromArray,RJ.prototype._setValue_fromArray_setNeedsUpdate,RJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y1=new Float32Array(1);class AU{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=$,K[3]=Z,this}}function gK(J,Q,$,Z){let K=yG(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function yG(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)u0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function aU(){let J=null,Q=!1,$=null,Z=null;function K(W,H){Z=J.requestAnimationFrame(K),$(W,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function uG(J){let Q=new WeakMap;function $(X,Y){let{array:E,usage:N}=X,G=E.byteLength,F=J.createBuffer();J.bindBuffer(Y,F),J.bufferData(Y,E,N),X.onUploadCallback();let q;if(E instanceof Float32Array)q=J.FLOAT;else if(typeof Float16Array<"u"&&E instanceof Float16Array)q=J.HALF_FLOAT;else if(E instanceof Uint16Array)q=J.UNSIGNED_SHORT;else if(E instanceof Int16Array)q=J.SHORT;else if(E instanceof Uint32Array)q=J.UNSIGNED_INT;else if(E instanceof Int32Array)q=J.INT;else if(E instanceof Int8Array)q=J.BYTE;else if(E instanceof Uint8Array)q=J.UNSIGNED_BYTE;else if(E instanceof Uint8ClampedArray)q=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+E);return{buffer:F,type:q,bytesPerElement:E.BYTES_PER_ELEMENT,version:X.version,size:G}}function Z(X,Y,E){let{array:N,updateRanges:G}=Y;if(J.bindBuffer(E,X),G.length===0)J.bufferSubData(E,0,N);else{G.sort(K);let F=0;for(let q=1;q<G.length;q++){let M=G[F],D=G[q];if(D.start<=M.start+M.count+1)M.count=Math.max(M.count,D.start+D.count-M.start);else++F,G[F]=D}G.length=F+1;for(let q=0,M=G.length;q<M;q++){let D=G[q];J.bufferSubData(E,D.start*N.BYTES_PER_ELEMENT,N,D.start,D.count)}Y.clearUpdateRanges()}Y.onUploadCallback()}function K(X,Y){return X.start-Y.start}function W(X){if(X.isInterleavedBufferAttribute)X=X.data;return Q.get(X)}function H(X){if(X.isInterleavedBufferAttribute)X=X.data;let Y=Q.get(X);if(Y)J.deleteBuffer(Y.buffer),Q.delete(X)}function U(X,Y){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let N=Q.get(X);if(!N||N.version<X.version)Q.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let E=Q.get(X);if(E===void 0)Q.set(X,$(X,Y));else if(E.version<X.version){if(E.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(E.buffer,X,Y),E.version=X.version}}return{get:W,remove:H,update:U}}var lG=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cG=`#ifdef USE_ALPHAHASH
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
#endif`,nG=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sG=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iG=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oG=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aG=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,rG=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tG=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,eG=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z5=`#ifdef USE_IRIDESCENCE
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
#endif`,K5=`#ifdef USE_BUMPMAP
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
#endif`,W5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,F5=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,q5=`vec3 transformedNormal = objectNormal;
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
#endif`,D5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V5="gl_FragColor = linearToOutputTexel( gl_FragColor );",L5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B5=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,z5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,I5=`#ifdef USE_ENVMAP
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
#endif`,P5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C5=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S5=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,w5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f5=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,y5=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,x5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h5=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p5=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,m5=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,d5=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,u5=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,l5=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c5=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,n5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a5=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r5=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t5=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e5=`#if defined( USE_POINTS_UV )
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
#endif`,JE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,QE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$E=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ZE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,KE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WE=`#ifdef USE_MORPHTARGETS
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
#endif`,HE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,XE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,YE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,EE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,NE=`#ifdef USE_NORMALMAP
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
#endif`,FE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ME=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,VE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,LE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,BE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,IE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,PE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_E=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,kE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,AE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,TE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,SE=`#ifdef USE_SKINNING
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
#endif`,wE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jE=`#ifdef USE_SKINNING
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
#endif`,vE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bE=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hE=`#ifdef USE_TRANSMISSION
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
#endif`,gE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,pE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,mE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,dE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lE=`uniform sampler2D t2D;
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
}`,cE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nE=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oE=`#include <common>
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
}`,aE=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rE=`#define DISTANCE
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
}`,tE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,eE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,JN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QN=`uniform float scale;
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
}`,$N=`uniform vec3 diffuse;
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
}`,ZN=`#include <common>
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
}`,KN=`uniform vec3 diffuse;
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
}`,WN=`#define LAMBERT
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
}`,HN=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,UN=`#define MATCAP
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
}`,XN=`#define MATCAP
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
}`,YN=`#define NORMAL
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
}`,GN=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,EN=`#define PHONG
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
}`,NN=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,FN=`#define STANDARD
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
}`,qN=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,DN=`#define TOON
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
}`,ON=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,RN=`uniform float size;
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
}`,MN=`uniform vec3 diffuse;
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
}`,VN=`#include <common>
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
}`,LN=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,BN=`uniform float rotation;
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
}`,zN=`uniform vec3 diffuse;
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
}`,JJ={alphahash_fragment:lG,alphahash_pars_fragment:cG,alphamap_fragment:nG,alphamap_pars_fragment:sG,alphatest_fragment:iG,alphatest_pars_fragment:oG,aomap_fragment:aG,aomap_pars_fragment:rG,batching_pars_vertex:tG,batching_vertex:eG,begin_vertex:J5,beginnormal_vertex:Q5,bsdfs:$5,iridescence_fragment:Z5,bumpmap_pars_fragment:K5,clipping_planes_fragment:W5,clipping_planes_pars_fragment:H5,clipping_planes_pars_vertex:U5,clipping_planes_vertex:X5,color_fragment:Y5,color_pars_fragment:G5,color_pars_vertex:E5,color_vertex:N5,common:F5,defaultnormal_vertex:q5,displacementmap_pars_vertex:D5,displacementmap_vertex:O5,emissivemap_fragment:R5,emissivemap_pars_fragment:M5,colorspace_fragment:V5,colorspace_pars_fragment:L5,envmap_fragment:B5,envmap_common_pars_fragment:z5,envmap_pars_fragment:I5,envmap_pars_vertex:P5,envmap_physical_pars_fragment:y5,envmap_vertex:C5,fog_vertex:_5,fog_pars_vertex:k5,fog_fragment:A5,fog_pars_fragment:T5,gradientmap_pars_fragment:S5,lightmap_pars_fragment:w5,lights_lambert_fragment:j5,lights_lambert_pars_fragment:v5,lights_pars_begin:f5,lights_toon_fragment:x5,lights_toon_pars_fragment:b5,lights_phong_fragment:h5,lights_phong_pars_fragment:g5,lights_physical_fragment:p5,lights_physical_pars_fragment:m5,lights_fragment_begin:d5,lights_fragment_maps:u5,lights_fragment_end:l5,lightprobes_pars_fragment:c5,logdepthbuf_fragment:n5,logdepthbuf_pars_fragment:s5,logdepthbuf_pars_vertex:i5,logdepthbuf_vertex:o5,map_fragment:a5,map_pars_fragment:r5,map_particle_fragment:t5,map_particle_pars_fragment:e5,metalnessmap_fragment:JE,metalnessmap_pars_fragment:QE,morphinstance_vertex:$E,morphcolor_vertex:ZE,morphnormal_vertex:KE,morphtarget_pars_vertex:WE,morphtarget_vertex:HE,normal_fragment_begin:UE,normal_fragment_maps:XE,normal_pars_fragment:YE,normal_pars_vertex:GE,normal_vertex:EE,normalmap_pars_fragment:NE,clearcoat_normal_fragment_begin:FE,clearcoat_normal_fragment_maps:qE,clearcoat_pars_fragment:DE,iridescence_pars_fragment:OE,opaque_fragment:RE,packing:ME,premultiplied_alpha_fragment:VE,project_vertex:LE,dithering_fragment:BE,dithering_pars_fragment:zE,roughnessmap_fragment:IE,roughnessmap_pars_fragment:PE,shadowmap_pars_fragment:CE,shadowmap_pars_vertex:_E,shadowmap_vertex:kE,shadowmask_pars_fragment:AE,skinbase_vertex:TE,skinning_pars_vertex:SE,skinning_vertex:wE,skinnormal_vertex:jE,specularmap_fragment:vE,specularmap_pars_fragment:fE,tonemapping_fragment:yE,tonemapping_pars_fragment:xE,transmission_fragment:bE,transmission_pars_fragment:hE,uv_pars_fragment:gE,uv_pars_vertex:pE,uv_vertex:mE,worldpos_vertex:dE,background_vert:uE,background_frag:lE,backgroundCube_vert:cE,backgroundCube_frag:nE,cube_vert:sE,cube_frag:iE,depth_vert:oE,depth_frag:aE,distance_vert:rE,distance_frag:tE,equirect_vert:eE,equirect_frag:JN,linedashed_vert:QN,linedashed_frag:$N,meshbasic_vert:ZN,meshbasic_frag:KN,meshlambert_vert:WN,meshlambert_frag:HN,meshmatcap_vert:UN,meshmatcap_frag:XN,meshnormal_vert:YN,meshnormal_frag:GN,meshphong_vert:EN,meshphong_frag:NN,meshphysical_vert:FN,meshphysical_frag:qN,meshtoon_vert:DN,meshtoon_frag:ON,points_vert:RN,points_frag:MN,shadow_vert:VN,shadow_frag:LN,sprite_vert:BN,sprite_frag:zN};class K$ extends E9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new uQ(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new P8(5,5,5),K=new u9({name:"CubemapFromEquirect",uniforms:R6($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:Q9,blending:H6});K.uniforms.tEquirect.value=Q;let W=new fJ(Z,K),H=Q.minFilter;if(Q.minFilter===x8)Q.minFilter=k9;return new p7(1,10,this).update(J,W),Q.minFilter=H,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let K=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,$,Z);J.setRenderTarget(K)}}class uK{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new p7(1,10,null),this._boxMesh=new fJ(new P8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===U6||J.mapping===y8){if(this._cubemapMaterial===null)this._cubemapMaterial=SU(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=TU(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let Z=this._boxMesh,K=this._cubeCamera;Z.material=$,K.renderTarget=J,K.activeMipmapLevel=Q;let W=J.width>>Q;J.viewport.set(0,0,W,W),K.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=SU(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=TU(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Z$(J,Q,$){return new K$(J,{minFilter:x8,generateMipmaps:Q,type:T9,colorSpace:eZ,depthBuffer:$})}function t6(J,Q,$){return new u9({name:J,uniforms:Q,vertexShader:JJ.cube_vert,fragmentShader:$,side:Q9,blending:H6,depthTest:!1,depthWrite:!1})}function TU(J){return t6(J+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function SU(J){return t6(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var IN=256,wU=256,PN=512;class rU{constructor(J){this._cubeMapGenerator=new uK(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let Z=Q*9-1,K=(Z<0?Math.max(Z+1,0):Math.pow(2,Z))/64,W=Math.min(Math.max(C7(6/K),16),IN),H=Math.min(2*W,wU),U=2/H,X=2/W,Y=Math.max(Math.sqrt(Math.max(K*K-X*X/3-U*U/6,0)),0.25*X);if($!==null&&$.width!==W)$.dispose(),$=null;if($===null)$=Z$(W,!1,!1),$.texture.minFilter=k9;let E=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=CN();let N=this._blurMaterial.uniforms;return N.envMap.value=E.texture,N.falloff.value=-0.5/(Y*Y),N.level.value=Math.log2(E.width/H),N.sourceSize.value=H,N.radius.value=W>16?Math.ceil(4*Y/U):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,Z=J.mapping===U6||J.mapping===y8?Q[0].width||Q[0].image.width:Q.width/8,K=Math.min(Math.max(C7(Z),wU),PN);if(this._sourceTarget!==null&&this._sourceTarget.width!==K)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Z$(K,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function CN(){return t6("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var L0={common:{diffuse:{value:new c0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new i0},alphaMap:{value:null},alphaMapTransform:{value:new i0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new i0}},envmap:{envMap:{value:null},envMapRotation:{value:new i0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new i0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new i0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new i0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new i0},normalScale:{value:new K0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new i0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new i0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new i0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new i0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new c0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new c0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new i0},alphaTest:{value:0},uvTransform:{value:new i0}},sprite:{diffuse:{value:new c0(16777215)},opacity:{value:1},center:{value:new K0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new i0},alphaMap:{value:null},alphaMapTransform:{value:new i0},alphaTest:{value:0}}},W8={basic:{uniforms:$9([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.fog]),vertexShader:JJ.meshbasic_vert,fragmentShader:JJ.meshbasic_frag},lambert:{uniforms:$9([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,L0.lights,{emissive:{value:new c0(0)},envMapIntensity:{value:1}}]),vertexShader:JJ.meshlambert_vert,fragmentShader:JJ.meshlambert_frag},phong:{uniforms:$9([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,L0.lights,{emissive:{value:new c0(0)},specular:{value:new c0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:JJ.meshphong_vert,fragmentShader:JJ.meshphong_frag},standard:{uniforms:$9([L0.common,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.roughnessmap,L0.metalnessmap,L0.fog,L0.lights,{emissive:{value:new c0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:JJ.meshphysical_vert,fragmentShader:JJ.meshphysical_frag},toon:{uniforms:$9([L0.common,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.gradientmap,L0.fog,L0.lights,{emissive:{value:new c0(0)}}]),vertexShader:JJ.meshtoon_vert,fragmentShader:JJ.meshtoon_frag},matcap:{uniforms:$9([L0.common,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,{matcap:{value:null}}]),vertexShader:JJ.meshmatcap_vert,fragmentShader:JJ.meshmatcap_frag},points:{uniforms:$9([L0.points,L0.fog]),vertexShader:JJ.points_vert,fragmentShader:JJ.points_frag},dashed:{uniforms:$9([L0.common,L0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:JJ.linedashed_vert,fragmentShader:JJ.linedashed_frag},depth:{uniforms:$9([L0.common,L0.displacementmap]),vertexShader:JJ.depth_vert,fragmentShader:JJ.depth_frag},normal:{uniforms:$9([L0.common,L0.bumpmap,L0.normalmap,L0.displacementmap,{opacity:{value:1}}]),vertexShader:JJ.meshnormal_vert,fragmentShader:JJ.meshnormal_frag},sprite:{uniforms:$9([L0.sprite,L0.fog]),vertexShader:JJ.sprite_vert,fragmentShader:JJ.sprite_frag},background:{uniforms:{uvTransform:{value:new i0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:JJ.background_vert,fragmentShader:JJ.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new i0}},vertexShader:JJ.backgroundCube_vert,fragmentShader:JJ.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:JJ.cube_vert,fragmentShader:JJ.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:JJ.equirect_vert,fragmentShader:JJ.equirect_frag},distance:{uniforms:$9([L0.common,L0.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:JJ.distance_vert,fragmentShader:JJ.distance_frag},shadow:{uniforms:$9([L0.lights,L0.fog,{color:{value:new c0(0)},opacity:{value:1}}]),vertexShader:JJ.shadow_vert,fragmentShader:JJ.shadow_frag}};W8.physical={uniforms:$9([W8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new i0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new i0},clearcoatNormalScale:{value:new K0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new i0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new i0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new i0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new i0},sheen:{value:0},sheenColor:{value:new c0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new i0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new i0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new i0},transmissionSamplerSize:{value:new K0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new i0},attenuationDistance:{value:0},attenuationColor:{value:new c0(0)},specularColor:{value:new c0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new i0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new i0},anisotropyVector:{value:new K0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new i0}}]),vertexShader:JJ.meshphysical_vert,fragmentShader:JJ.meshphysical_frag};var Q$={r:0,b:0,g:0},_N=new VJ,tU=new i0;tU.set(-1,0,0,0,1,0,0,0,1);function kN(J,Q,$,Z,K,W){let H=new c0(0),U=K===!0?0:1,X,Y,E=null,N=0,G=null,F=new WeakMap,q=null;function M(k){let _=k.isScene===!0?k.background:null;if(_&&_.isTexture){let R=_.mapping;if((R===U6||R===y8||R===z7||R===I7)&&k.backgroundBlurriness>0&&_.isPMREMTexture===!1)_=D(k);else _=Q.get(_)}return _}function D(k){let _=k.background,R=F.get(k);if(R===void 0)R={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){R.texture.removeEventListener("dispose",R.onTextureDispose),R.texture=null,R.renderTarget.dispose(),R.renderTarget=null}},F.set(k,R);let C=k.backgroundBlurriness;if(R.texture!==_||R.version!==_.pmremVersion||R.blurriness!==C){let T=_.image;if(!(T&&(_.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;if(q===null)q=new rU(J);if(R.renderTarget=q.fromTexture(_,C,R.renderTarget),R.texture!==_){if(R.texture!==null)R.texture.removeEventListener("dispose",R.onTextureDispose);_.addEventListener("dispose",R.onTextureDispose),R.texture=_}R.version=_.pmremVersion,R.blurriness=C}return R.renderTarget.texture}function O(k){let _=!1,R=M(k);if(R===null)V(H,U);else if(R&&R.isColor)V(R,1),_=!0;let C=J.xr.getEnvironmentBlendMode();if(C==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(C==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||_)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function L(k,_){let R=M(_);if(R&&R.isCubeTexture){if(Y===void 0)Y=new fJ(new P8(1,1,1),new u9({name:"BackgroundCubeMaterial",uniforms:R6(W8.backgroundCube.uniforms),vertexShader:W8.backgroundCube.vertexShader,fragmentShader:W8.backgroundCube.fragmentShader,side:Q9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Y.geometry.deleteAttribute("uv"),Y.onBeforeRender=function(C,T,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(Y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(Y);if(Y.material.uniforms.envMap.value=R,Y.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,Y.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,Y.material.uniforms.backgroundRotation.value.setFromMatrix4(_N.makeRotationFromEuler(_.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1)Y.material.uniforms.backgroundRotation.value.premultiply(tU);if(Y.material.toneMapped=HJ.getTransfer(R.colorSpace)!==LJ,E!==R||N!==R.version||G!==J.toneMapping)Y.material.needsUpdate=!0,E=R,N=R.version,G=J.toneMapping;Y.layers.enableAll(),k.unshift(Y,Y.geometry,Y.material,0,0,null)}else if(R&&R.isTexture){if(X===void 0)X=new fJ(new oJ(2,2),new u9({name:"BackgroundMaterial",uniforms:R6(W8.background.uniforms),vertexShader:W8.background.vertexShader,fragmentShader:W8.background.fragmentShader,side:i6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(X);if(X.material.uniforms.t2D.value=R,X.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,X.material.toneMapped=HJ.getTransfer(R.colorSpace)!==LJ,R.matrixAutoUpdate===!0)R.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(R.matrix),E!==R||N!==R.version||G!==J.toneMapping)X.material.needsUpdate=!0,E=R,N=R.version,G=J.toneMapping;X.layers.enableAll(),k.unshift(X,X.geometry,X.material,0,0,null)}}function V(k,_){k.getRGB(Q$,BK(J)),$.buffers.color.setClear(Q$.r,Q$.g,Q$.b,_,W)}function z(){if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0;if(F=new WeakMap,q!==null)q.dispose(),q=null}return{getClearColor:function(){return H},setClearColor:function(k,_=1){H.set(k),U=_,V(H,U)},getClearAlpha:function(){return U},setClearAlpha:function(k){U=k,V(H,U)},render:O,addToRenderList:L,dispose:z}}function AN(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=G(null),W=K,H=!1;function U(w,h,y,x,c){let a=!1,p=N(w,x,y,h);if(W!==p)W=p,Y(W.object);if(a=F(w,x,y,c),a)q(w,x,y,c);if(c!==null)Q.update(c,J.ELEMENT_ARRAY_BUFFER);if(a||H){if(H=!1,z(w,h,y,x),c!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(c).buffer)}}function X(){return J.createVertexArray()}function Y(w){return J.bindVertexArray(w)}function E(w){return J.deleteVertexArray(w)}function N(w,h,y,x){let c=x.wireframe===!0,a=Z[h.id];if(a===void 0)a={},Z[h.id]=a;let p=w.isInstancedMesh===!0?w.id:0,e=a[p];if(e===void 0)e={},a[p]=e;let n=e[y.id];if(n===void 0)n={},e[y.id]=n;let i=n[c];if(i===void 0)i=G(X()),n[c]=i;return i}function G(w){let h=[],y=[],x=[];for(let c=0;c<$;c++)h[c]=0,y[c]=0,x[c]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:h,enabledAttributes:y,attributeDivisors:x,object:w,attributes:{},index:null}}function F(w,h,y,x){let c=W.attributes,a=h.attributes,p=0,e=y.getAttributes();for(let n in e)if(e[n].location>=0){let O0=c[n],R0=a[n];if(R0===void 0){if(n==="instanceMatrix"&&w.instanceMatrix)R0=w.instanceMatrix;if(n==="instanceColor"&&w.instanceColor)R0=w.instanceColor}if(O0===void 0)return!0;if(O0.attribute!==R0)return!0;if(R0&&O0.data!==R0.data)return!0;p++}if(W.attributesNum!==p)return!0;if(W.index!==x)return!0;return!1}function q(w,h,y,x){let c={},a=h.attributes,p=0,e=y.getAttributes();for(let n in e)if(e[n].location>=0){let O0=a[n];if(O0===void 0){if(n==="instanceMatrix"&&w.instanceMatrix)O0=w.instanceMatrix;if(n==="instanceColor"&&w.instanceColor)O0=w.instanceColor}let R0={};if(R0.attribute=O0,O0&&O0.data)R0.data=O0.data;c[n]=R0,p++}W.attributes=c,W.attributesNum=p,W.index=x}function M(){let w=W.newAttributes;for(let h=0,y=w.length;h<y;h++)w[h]=0}function D(w){O(w,0)}function O(w,h){let{newAttributes:y,enabledAttributes:x,attributeDivisors:c}=W;if(y[w]=1,x[w]===0)J.enableVertexAttribArray(w),x[w]=1;if(c[w]!==h)J.vertexAttribDivisor(w,h),c[w]=h}function L(){let{newAttributes:w,enabledAttributes:h}=W;for(let y=0,x=h.length;y<x;y++)if(h[y]!==w[y])J.disableVertexAttribArray(y),h[y]=0}function V(w,h,y,x,c,a,p){if(p===!0)J.vertexAttribIPointer(w,h,y,c,a);else J.vertexAttribPointer(w,h,y,x,c,a)}function z(w,h,y,x){M();let c=x.attributes,a=y.getAttributes(),p=h.defaultAttributeValues;for(let e in a){let n=a[e];if(n.location>=0){let i=c[e];if(i===void 0){if(e==="instanceMatrix"&&w.instanceMatrix)i=w.instanceMatrix;if(e==="instanceColor"&&w.instanceColor)i=w.instanceColor}if(i!==void 0){let{normalized:O0,itemSize:R0}=i,r=Q.get(i);if(r===void 0)continue;let{buffer:Z0,type:k0,bytesPerElement:f0}=r,v0=k0===J.INT||k0===J.UNSIGNED_INT||i.gpuType===OZ;if(i.isInterleavedBufferAttribute){let I0=i.data,XJ=I0.isInterleavedBuffer===!0?I0.stride:I0.itemSize,t0=i.offset;if(I0.isInstancedInterleavedBuffer||I0.isInstancedBufferAttribute){for(let p0=0;p0<n.locationSize;p0++)O(n.location+p0,I0.meshPerAttribute);if(w.isInstancedMesh!==!0&&x._maxInstanceCount===void 0)x._maxInstanceCount=I0.meshPerAttribute*I0.count}else for(let p0=0;p0<n.locationSize;p0++)D(n.location+p0);J.bindBuffer(J.ARRAY_BUFFER,Z0);for(let p0=0;p0<n.locationSize;p0++)V(n.location+p0,R0/n.locationSize,k0,O0,XJ*f0,(t0+R0/n.locationSize*p0)*f0,v0)}else{if(i.isInstancedBufferAttribute){for(let I0=0;I0<n.locationSize;I0++)O(n.location+I0,i.meshPerAttribute);if(w.isInstancedMesh!==!0&&x._maxInstanceCount===void 0)x._maxInstanceCount=i.meshPerAttribute*i.count}else for(let I0=0;I0<n.locationSize;I0++)D(n.location+I0);J.bindBuffer(J.ARRAY_BUFFER,Z0);for(let I0=0;I0<n.locationSize;I0++)V(n.location+I0,R0/n.locationSize,k0,O0,R0*f0,R0/n.locationSize*I0*f0,v0)}}else if(p!==void 0){let O0=p[e];if(O0!==void 0)switch(O0.length){case 2:J.vertexAttrib2fv(n.location,O0);break;case 3:J.vertexAttrib3fv(n.location,O0);break;case 4:J.vertexAttrib4fv(n.location,O0);break;default:J.vertexAttrib1fv(n.location,O0)}}}}L()}function k(){T();for(let w in Z){let h=Z[w];for(let y in h){let x=h[y];for(let c in x){let a=x[c];for(let p in a)E(a[p].object),delete a[p];delete x[c]}}delete Z[w]}}function _(w){if(Z[w.id]===void 0)return;let h=Z[w.id];for(let y in h){let x=h[y];for(let c in x){let a=x[c];for(let p in a)E(a[p].object),delete a[p];delete x[c]}}delete Z[w.id]}function R(w){for(let h in Z){let y=Z[h];for(let x in y){let c=y[x];if(c[w.id]===void 0)continue;let a=c[w.id];for(let p in a)E(a[p].object),delete a[p];delete c[w.id]}}}function C(w){for(let h in Z){let y=Z[h],x=w.isInstancedMesh===!0?w.id:0,c=y[x];if(c===void 0)continue;for(let a in c){let p=c[a];for(let e in p)E(p[e].object),delete p[e];delete c[a]}if(delete y[x],Object.keys(y).length===0)delete Z[h]}}function T(){if(f(),H=!0,W===K)return;W=K,Y(W.object)}function f(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:U,reset:T,resetDefaultState:f,dispose:k,releaseStatesOfGeometry:_,releaseStatesOfObject:C,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:D,disableUnusedAttributes:L}}function TN(J,Q,$){let Z;function K(X){Z=X}function W(X,Y){J.drawArrays(Z,X,Y),$.update(Y,Z,1)}function H(X,Y,E){if(E===0)return;J.drawArraysInstanced(Z,X,Y,E),$.update(Y,Z,E)}function U(X,Y,E){if(E===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,X,0,Y,0,E);let G=0;for(let F=0;F<E;F++)G+=Y[F];$.update(G,Z,1)}this.setMode=K,this.render=W,this.renderInstances=H,this.renderMultiDraw=U}function SN(J,Q,$,Z){let K;function W(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let R=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function H(R){if(R!==V8&&Z.convert(R)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function U(R){let C=R===T9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(R!==d9&&R!==A9&&!C&&Z.convert(R)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(R){if(R==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";R="mediump"}if(R==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Y=$.precision!==void 0?$.precision:"highp",E=X(Y);if(E!==Y)u0("WebGLRenderer:",Y,"not supported, using",E,"instead."),Y=E;let N=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),G=$.logarithmicDepthBuffer===!0&&N===!1;if($.reversedDepthBuffer===!0&&N===!1)u0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&N===!0)u0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),q=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),O=J.getParameter(J.MAX_VERTEX_ATTRIBS),L=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),V=J.getParameter(J.MAX_VARYING_VECTORS),z=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),k=J.getParameter(J.MAX_SAMPLES),_=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:U,precision:Y,logarithmicDepthBuffer:G,reversedDepthBuffer:N,maxTextures:F,maxVertexTextures:q,maxTextureSize:M,maxCubemapSize:D,maxAttributes:O,maxVertexUniforms:L,maxVaryings:V,maxFragmentUniforms:z,maxSamples:k,samples:_}}function wN(J){let Q=this,$=null,Z=0,K=!1,W=!1,H=new t9,U=new i0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(N,G){let F=N.length!==0||G||Z!==0||K;return K=G,Z=N.length,F},this.beginShadows=function(){W=!0,E(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(N,G){$=E(N,G,0)},this.setState=function(N,G,F){let{clippingPlanes:q,clipIntersection:M,clipShadows:D}=N,O=J.get(N);if(!K||q===null||q.length===0||W&&!D)if(W)E(null);else Y();else{let L=W?0:Z,V=L*4,z=O.clippingState||null;X.value=z,z=E(q,G,V,F);for(let k=0;k!==V;++k)z[k]=$[k];O.clippingState=z,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=L}};function Y(){if(X.value!==$)X.value=$,X.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function E(N,G,F,q){let M=N!==null?N.length:0,D=null;if(M!==0){if(D=X.value,q!==!0||D===null){let O=F+M*4,L=G.matrixWorldInverse;if(U.getNormalMatrix(L),D===null||D.length<O)D=new Float32Array(O);for(let V=0,z=F;V!==M;++V,z+=4)H.copy(N[V]).applyMatrix4(L,U),H.normal.toArray(D,z),D[z+3]=H.constant}X.value=D,X.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,D}}var jU=256,jN=3,vN=20,eU=256,JX=16,fN=3,yN=new b,xN=new c0;class r6{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uK(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,K={}){let{size:W=256,position:H=yN}=K,U=this._renderer;this._setSize(W);let X=this._allocateTarget(),Y=this._getSourceTarget(!0);if(Q>0)Y.texture.mipmapsAutoUpdate=!1;let{autoClear:E,autoClearColor:N,autoClearDepth:G,autoClearStencil:F}=U,q=J.background;if(U.autoClear=!0,U.autoClearColor=!0,U.autoClearDepth=!0,U.autoClearStencil=!0,q===null)J.background=U.getClearColor(xN);let M=new p7($,Z,Y);if(M.position.copy(H),M.update(U,J),U.autoClear=E,U.autoClearColor=N,U.autoClearDepth=G,U.autoClearStencil=F,J.background=q,Q>0)Y.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(jU,C7(J))}_fromTexture(J,Q){if(J.mapping===U6||J.mapping===y8)this._setSize(J.image.length===0?jU:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=Z$(J,!1,!1),$=Math.log2(J)-jN;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=Z$(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=bN(),this._integrationMaterial=hN();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/JX);for(let W=0;W<=$;W++){let H=r6.lodToRoughness(W,$);if(W>$-fN)K.roughness.value=H,this._cubeMapGenerator.render(J,W,this._integrationMaterial);else{let U=H>0?Math.log2(Q)+0.5*Math.log2(6/(eU*Math.pow(H,4)))+0.5:0;Z.roughness.value=H,Z.lodBias.value=U,this._cubeMapGenerator.render(J,W,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=gN();let $=this._blurMaterial,Z=$.uniforms,K=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=K.texture,this._cubeMapGenerator.render(J,0,$),Z.envMap.value=J.texture,this._cubeMapGenerator.render(K,0,$)}}function bN(){return t6("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eU}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hN(){return t6("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:JX}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gN(){return t6("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vN}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function pN(J){let Q=new WeakMap,$=new WeakMap,Z=null;function K(G,F=!1){if(G===null||G===void 0)return null;if(F)return H(G);return W(G)}function W(G){if(G&&G.isTexture){let F=G.mapping;if(F===z7||F===I7)if(Q.has(G)){let q=Q.get(G).texture;return U(q,G.mapping)}else{let q=G.image;if(q&&q.height>0){let M=new K$(q.height);return M.fromEquirectangularTexture(J,G),Q.set(G,M),G.addEventListener("dispose",Y),U(M.texture,G.mapping)}else return null}}return G}function H(G){if(G&&G.isTexture&&G.isPMREMTexture!==!0){let F=G.mapping,q=F===z7||F===I7,M=F===U6||F===y8;if(q||M){let D=$.get(G),O=D!==void 0?D.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==O){if(Z===null)Z=new r6(J);return D=q?Z.fromEquirectangular(G,D):Z.fromCubemap(G,D),D.texture.pmremVersion=G.pmremVersion,$.set(G,D),D.texture}else if(D!==void 0)return D.texture;else{let L=G.image;if(q&&L&&L.height>0||M&&L&&X(L)){if(Z===null)Z=new r6(J);return D=q?Z.fromEquirectangular(G):Z.fromCubemap(G),D.texture.pmremVersion=G.pmremVersion,$.set(G,D),G.addEventListener("dispose",E),D.texture}else return null}}}return G}function U(G,F){if(F===z7)G.mapping=U6;else if(F===I7)G.mapping=y8;return G}function X(G){let F=0,q=6;for(let M=0;M<q;M++)if(G[M]!==void 0)F++;return F===q}function Y(G){let F=G.target;F.removeEventListener("dispose",Y);let q=Q.get(F);if(q!==void 0)Q.delete(F),q.dispose()}function E(G){let F=G.target;F.removeEventListener("dispose",E);let q=$.get(F);if(q!==void 0)$.delete(F),q.dispose()}function N(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:K,dispose:N}}function mN(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K=J.getExtension(Z);return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)P9("WebGLRenderer: "+Z+" extension not supported.");return K}}}function dN(J,Q,$,Z){let K={},W=new WeakMap,H=new FinalizationRegistry((q)=>delete K[q]);function U(q){X(q.target)}function X(q){if(q.index!==null)Q.remove(q.index);for(let D in q.attributes)Q.remove(q.attributes[D]);q.removeEventListener("dispose",U),delete K[q.id],H.unregister(q);let M=W.get(q);if(M)Q.remove(M),W.delete(q);if(Z.releaseStatesOfGeometry(q),q.isInstancedBufferGeometry===!0)delete q._maxInstanceCount;$.memory.geometries--}function Y(q,M){if(K[M.id]!==void 0)return M;return M.addEventListener("dispose",U),K[M.id]=new WeakRef(M),H.register(M,M.id,M),$.memory.geometries++,M}function E(q){let M=q.attributes;for(let D in M)Q.update(M[D],J.ARRAY_BUFFER)}function N(q){let M=q.index,D=q.attributes.position,O=0;if(D===void 0)return;let L=M!==null?M.count:D.count-1,z=new(D.count>=65535?w7:S7)(Math.ceil(L/3)*6,1),k=z.array;if(M!==null){let R=M.array;O=M.version;for(let C=0,T=0;C<L;C+=3){let f=R[C+0],w=R[C+1],h=R[C+2];k[T++]=f,k[T++]=w,k[T++]=w,k[T++]=h,k[T++]=h,k[T++]=f}}else{O=D.version;for(let R=0,C=0;R<L;R+=3){let T=R+0,f=R+1,w=R+2;k[C++]=T,k[C++]=f,k[C++]=f,k[C++]=w,k[C++]=w,k[C++]=T}}z.version=O;let _=W.get(q);if(_)Q.remove(_);W.set(q,z)}function G(q){let M=W.get(q);if(M){let D=q.index;if(D!==null){if(M.version<D.version)N(q)}}else N(q);return W.get(q)}function F(){for(let q in K){let M=K[q].deref();if(M!==void 0)X(M)}}return{get:Y,update:E,getWireframeAttribute:G,dispose:F}}function uN(J,Q,$){let Z;function K(N){Z=N}let W,H;function U(N){W=N.type,H=N.bytesPerElement}function X(N,G){J.drawElements(Z,G,W,N*H),$.update(G,Z,1)}function Y(N,G,F){if(F===0)return;J.drawElementsInstanced(Z,G,W,N*H,F),$.update(G,Z,F)}function E(N,G,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,G,0,W,N,0,F);let M=0;for(let D=0;D<F;D++)M+=G[D];$.update(M,Z,1)}this.setMode=K,this.setIndex=U,this.render=X,this.renderInstances=Y,this.renderMultiDraw=E}function lN(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(W,H,U){switch($.calls++,H){case J.TRIANGLES:$.triangles+=U*(W/3);break;case J.LINES:$.lines+=U*(W/2);break;case J.LINE_STRIP:$.lines+=U*(W-1);break;case J.LINE_LOOP:$.lines+=U*W;break;case J.POINTS:$.points+=U*W;break;default:d0("WebGLInfo: Unknown draw mode:",H);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function cN(J,Q,$){let Z=new WeakMap,K=new zJ;function W(H,U,X){let Y=H.morphTargetInfluences,E=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,N=E!==void 0?E.length:0,G=Z.get(U);if(G===void 0||G.count!==N){let T=function(){R.dispose(),Z.delete(U),U.removeEventListener("dispose",T)};if(G!==void 0)G.texture.dispose();let F=U.morphAttributes.position!==void 0,q=U.morphAttributes.normal!==void 0,M=U.morphAttributes.color!==void 0,D=U.morphAttributes.position||[],O=U.morphAttributes.normal||[],L=U.morphAttributes.color||[],V=0;if(F===!0)V=1;if(q===!0)V=2;if(M===!0)V=3;let z=U.attributes.position.count*V,k=1;if(z>Q.maxTextureSize)k=Math.ceil(z/Q.maxTextureSize),z=Q.maxTextureSize;let _=new Float32Array(z*k*4*N),R=new pQ(_,z,k,N);R.type=A9,R.needsUpdate=!0;let C=V*4;for(let f=0;f<N;f++){let w=D[f],h=O[f],y=L[f],x=z*k*4*f;for(let c=0;c<w.count;c++){let a=c*C;if(F===!0)K.fromBufferAttribute(w,c),_[x+a+0]=K.x,_[x+a+1]=K.y,_[x+a+2]=K.z,_[x+a+3]=0;if(q===!0)K.fromBufferAttribute(h,c),_[x+a+4]=K.x,_[x+a+5]=K.y,_[x+a+6]=K.z,_[x+a+7]=0;if(M===!0)K.fromBufferAttribute(y,c),_[x+a+8]=K.x,_[x+a+9]=K.y,_[x+a+10]=K.z,_[x+a+11]=y.itemSize===4?K.w:1}}G={count:N,texture:R,size:new K0(z,k)},Z.set(U,G),U.addEventListener("dispose",T)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let F=0;for(let M=0;M<Y.length;M++)F+=Y[M];let q=U.morphTargetsRelative?1:1-F;X.getUniforms().setValue(J,"morphTargetBaseInfluence",q),X.getUniforms().setValue(J,"morphTargetInfluences",Y)}X.getUniforms().setValue(J,"morphTargetsTexture",G.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:W}}function nN(J,Q,$,Z,K){let W=new WeakMap;function H(Y){let E=K.render.frame,N=Y.geometry,G=Q.get(Y,N);if(W.get(G)!==E)Q.update(G),W.set(G,E);if(Y.isInstancedMesh){if(Y.hasEventListener("dispose",X)===!1)Y.addEventListener("dispose",X);if(W.get(Y)!==E){if($.update(Y.instanceMatrix,J.ARRAY_BUFFER),Y.instanceColor!==null)$.update(Y.instanceColor,J.ARRAY_BUFFER);W.set(Y,E)}}if(Y.isSkinnedMesh){let F=Y.skeleton;if(W.get(F)!==E)F.update(),W.set(F,E)}return G}function U(){W=new WeakMap}function X(Y){let E=Y.target;if(E.removeEventListener("dispose",X),Z.releaseStatesOfObject(E),$.remove(E.instanceMatrix),E.instanceColor!==null)$.remove(E.instanceColor)}return{update:H,dispose:U}}var sN={[YZ]:"LINEAR_TONE_MAPPING",[GZ]:"REINHARD_TONE_MAPPING",[EZ]:"CINEON_TONE_MAPPING",[NZ]:"ACES_FILMIC_TONE_MAPPING",[B7]:"AGX_TONE_MAPPING",[qZ]:"NEUTRAL_TONE_MAPPING",[FZ]:"CUSTOM_TONE_MAPPING"};function iN(J,Q,$,Z,K,W){let H=new E9(Q,$,{type:J,depthBuffer:K,stencilBuffer:W,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),U=null,X=null,Y=null,E=new gJ;E.setAttribute("position",new EJ([-1,3,0,-1,-1,0,3,-1,0],3)),E.setAttribute("uv",new EJ([0,2,0,0,2,0],2));let N=new zK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),G=new fJ(E,N),F=new yK(-1,1,1,-1,0,1),q=null,M=null,D=!1,O,L=null,V=[],z=!1,k=performance.now();this.setSize=function(_,R){if(H.setSize(_,R),U!==null)U.setSize(_,R);if(X!==null)X.setSize(_,R);for(let C=0;C<V.length;C++){let T=V[C];if(T.setSize)T.setSize(_,R)}},this.setEffects=function(_){V=_,z=V.length>0&&V[0].isRenderPass===!0;let{width:R,height:C}=H;if(V.length>0&&U===null)U=new E9(R,C,{type:T9,depthBuffer:!1,stencilBuffer:!1}),X=new E9(R,C,{type:T9,depthBuffer:!1,stencilBuffer:!1});let T=K===!0&&V.some((f)=>f.needsDepthTexture===!0);if(T!==(H.depthTexture!==null)){if(T===!0&&Y===null){if(Y=new h8(R,C),W===!0)Y.format=L8,Y.type=Y6}H.dispose(),H.depthTexture=T?Y:null,H.resolveDepthBuffer=T,H.storeMultisampledDepthBuffer=T}for(let f=0;f<V.length;f++){let w=V[f];if(w.setSize)w.setSize(R,C);if(T&&w.needsDepthTexture===!0&&w.setDepthTexture)w.setDepthTexture(Y)}},this.begin=function(_,R){if(D)return!1;if(_.toneMapping===J8&&V.length===0)return!1;if(L=R,R!==null){let{width:C,height:T}=R;if(H.width!==C||H.height!==T)this.setSize(C,T)}if(z===!1)_.setRenderTarget(H);return O=_.toneMapping,_.toneMapping=J8,!0},this.hasRenderPass=function(){return z},this.end=function(_){_.toneMapping=O,D=!0;let R=performance.now(),C=(R-k)/1000;k=R;let T=H,f=U;for(let w=0;w<V.length;w++){let h=V[w];if(h.enabled===!1)continue;if(h.render(_,f,T,C),h.needsSwap!==!1)T=f,f=f===U?X:U}if(q!==_.outputColorSpace||M!==_.toneMapping){if(q=_.outputColorSpace,M=_.toneMapping,N.defines={},HJ.getTransfer(q)===LJ)N.defines.SRGB_TRANSFER="";let w=sN[M];if(w)N.defines[w]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=T.texture,_.setRenderTarget(L),_.render(G,F),L=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){if(H.dispose(),U!==null)U.dispose();if(X!==null)X.dispose();if(Y!==null)Y.dispose();E.dispose(),N.dispose()}}var QX=new cJ,$X=new h8(1,1),ZX=new lQ(1),KX=new pQ,WX=new EK,HX=new uQ,vU=[],fU=[],yU=new Float32Array(16),xU=new Float32Array(9),bU=new Float32Array(4);function e6(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,W=vU[K];if(W===void 0)W=new Float32Array(K),vU[K]=W;if(Q!==0){Z.toArray(W,0);for(let H=1,U=0;H!==Q;++H)U+=$,J[H].toArray(W,U)}return W}function pJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function mJ(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function W$(J,Q){let $=fU[Q];if($===void 0)$=new Int32Array(Q),fU[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function oN(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function aN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(pJ($,Q))return;J.uniform2fv(this.addr,Q),mJ($,Q)}}function rN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(pJ($,Q))return;J.uniform3fv(this.addr,Q),mJ($,Q)}}function tN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(pJ($,Q))return;J.uniform4fv(this.addr,Q),mJ($,Q)}}function eN(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(pJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),mJ($,Q)}else{if(pJ($,Z))return;bU.set(Z),J.uniformMatrix2fv(this.addr,!1,bU),mJ($,Z)}}function JF(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(pJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),mJ($,Q)}else{if(pJ($,Z))return;xU.set(Z),J.uniformMatrix3fv(this.addr,!1,xU),mJ($,Z)}}function QF(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(pJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),mJ($,Q)}else{if(pJ($,Z))return;yU.set(Z),J.uniformMatrix4fv(this.addr,!1,yU),mJ($,Z)}}function $F(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function ZF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(pJ($,Q))return;J.uniform2iv(this.addr,Q),mJ($,Q)}}function KF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(pJ($,Q))return;J.uniform3iv(this.addr,Q),mJ($,Q)}}function WF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(pJ($,Q))return;J.uniform4iv(this.addr,Q),mJ($,Q)}}function HF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function UF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(pJ($,Q))return;J.uniform2uiv(this.addr,Q),mJ($,Q)}}function XF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(pJ($,Q))return;J.uniform3uiv(this.addr,Q),mJ($,Q)}}function YF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(pJ($,Q))return;J.uniform4uiv(this.addr,Q),mJ($,Q)}}function H$(J){if(J.version===0)J.compareFunction=ZK,J.needsUpdate=!0;return J}function GF(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=H$($X);else W=QX;$.setTexture2D(Q||W,K)}function EF(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||WX,K)}function NF(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=H$(ZX);else W=HX;$.setTextureCube(Q||W,K)}function FF(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||KX,K)}function qF(J){switch(J){case 5126:return oN;case 35664:return aN;case 35665:return rN;case 35666:return tN;case 35674:return eN;case 35675:return JF;case 35676:return QF;case 5124:case 35670:return $F;case 35667:case 35671:return ZF;case 35668:case 35672:return KF;case 35669:case 35673:return WF;case 5125:return HF;case 36294:return UF;case 36295:return XF;case 36296:return YF;case 35678:case 36198:case 36298:case 36306:case 35682:return GF;case 35679:case 36299:case 36307:return EF;case 35680:case 36300:case 36308:case 36293:return NF;case 36289:case 36303:case 36311:case 36292:return FF}}function DF(J,Q){J.uniform1fv(this.addr,Q)}function OF(J,Q){let $=e6(Q,this.size,2);J.uniform2fv(this.addr,$)}function RF(J,Q){let $=e6(Q,this.size,3);J.uniform3fv(this.addr,$)}function MF(J,Q){let $=e6(Q,this.size,4);J.uniform4fv(this.addr,$)}function VF(J,Q){let $=e6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function LF(J,Q){let $=e6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function BF(J,Q){let $=e6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function zF(J,Q){J.uniform1iv(this.addr,Q)}function IF(J,Q){J.uniform2iv(this.addr,Q)}function PF(J,Q){J.uniform3iv(this.addr,Q)}function CF(J,Q){J.uniform4iv(this.addr,Q)}function _F(J,Q){J.uniform1uiv(this.addr,Q)}function kF(J,Q){J.uniform2uiv(this.addr,Q)}function AF(J,Q){J.uniform3uiv(this.addr,Q)}function TF(J,Q){J.uniform4uiv(this.addr,Q)}function SF(J,Q,$){let Z=this.cache,K=Q.length,W=W$($,K);if(!pJ(Z,W))J.uniform1iv(this.addr,W),mJ(Z,W);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=H$($X);else H=QX;for(let U=0;U!==K;++U)$.setTexture2D(Q[U]||H,W[U])}function wF(J,Q,$){let Z=this.cache,K=Q.length,W=W$($,K);if(!pJ(Z,W))J.uniform1iv(this.addr,W),mJ(Z,W);for(let H=0;H!==K;++H)$.setTexture3D(Q[H]||WX,W[H])}function jF(J,Q,$){let Z=this.cache,K=Q.length,W=W$($,K);if(!pJ(Z,W))J.uniform1iv(this.addr,W),mJ(Z,W);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=H$(ZX);else H=HX;for(let U=0;U!==K;++U)$.setTextureCube(Q[U]||H,W[U])}function vF(J,Q,$){let Z=this.cache,K=Q.length,W=W$($,K);if(!pJ(Z,W))J.uniform1iv(this.addr,W),mJ(Z,W);for(let H=0;H!==K;++H)$.setTexture2DArray(Q[H]||KX,W[H])}function fF(J){switch(J){case 5126:return DF;case 35664:return OF;case 35665:return RF;case 35666:return MF;case 35674:return VF;case 35675:return LF;case 35676:return BF;case 5124:case 35670:return zF;case 35667:case 35671:return IF;case 35668:case 35672:return PF;case 35669:case 35673:return CF;case 5125:return _F;case 36294:return kF;case 36295:return AF;case 36296:return TF;case 35678:case 36198:case 36298:case 36306:case 35682:return SF;case 35679:case 36299:case 36307:return wF;case 35680:case 36300:case 36308:case 36293:return jF;case 36289:case 36303:case 36311:case 36292:return vF}}class UX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=qF(Q.type)}}class XX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=fF(Q.type)}}class YX{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,W=Z.length;K!==W;++K){let H=Z[K];H.setValue(J,Q[H.id],$)}}}var pK=/(\w+)(\])?(\[|\.)?/g;function hU(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function yF(J,Q,$){let Z=J.name,K=Z.length;pK.lastIndex=0;while(!0){let W=pK.exec(Z),H=pK.lastIndex,U=W[1],X=W[2]==="]",Y=W[3];if(X)U=U|0;if(Y===void 0||Y==="["&&H+2===K){hU($,Y===void 0?new UX(U,J,Q):new XX(U,J,Q));break}else{let N=$.map[U];if(N===void 0)N=new YX(U),hU($,N);$=N}}}class u7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let H=J.getActiveUniform(Q,W),U=J.getUniformLocation(Q,H.name);yF(H,U,this)}let Z=[],K=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(W);else K.push(W);if(Z.length>0)this.seq=Z.concat(K)}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,W=Q.length;K!==W;++K){let H=Q[K],U=$[H.id];if(U.needsUpdate!==!1)H.setValue(J,U.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let W=J[Z];if(W.id in Q)$.push(W)}return $}}function gU(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var xF=37297,bF=0;function hF(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),W=Math.min(Q+6,$.length);for(let H=K;H<W;H++){let U=H+1;Z.push(`${U===Q?">":" "} ${U}: ${$[H]}`)}return Z.join(`
`)}var pU=new i0;function gF(J){HJ._getMatrix(pU,HJ.workingColorSpace,J);let Q=`mat3( ${pU.elements.map(($)=>$.toFixed(4))} )`;switch(HJ.getTransfer(J)){case JK:return[Q,"LinearTransferOETF"];case LJ:return[Q,"sRGBTransferOETF"];default:return u0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function mU(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if(Z&&W==="")return"";let H=/ERROR: 0:(\d+)/.exec(W);if(H){let U=parseInt(H[1]);return $.toUpperCase()+`

`+W+`

`+hF(J.getShaderSource(Q),U)}else return W}function pF(J,Q){let $=gF(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mF={[YZ]:"Linear",[GZ]:"Reinhard",[EZ]:"Cineon",[NZ]:"ACESFilmic",[B7]:"AgX",[qZ]:"Neutral",[FZ]:"Custom"};function dF(J,Q){let $=mF[Q];if($===void 0)return u0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var $$=new b;function uF(){HJ.getLuminanceCoefficients($$);let J=$$.x.toFixed(4),Q=$$.y.toFixed(4),$=$$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function lF(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(d7).join(`
`)}function cF(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function nF(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let W=J.getActiveAttrib(Q,K),H=W.name,U=1;if(W.type===J.FLOAT_MAT2)U=2;if(W.type===J.FLOAT_MAT3)U=3;if(W.type===J.FLOAT_MAT4)U=4;$[H]={type:W.type,location:J.getAttribLocation(Q,H),locationSize:U}}return $}function d7(J){return J!==""}function dU(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function uU(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var sF=/^[ \t]*#include +<([\w\d./]+)>/gm;function dK(J){return J.replace(sF,iF)}function iF(J,Q){let $=JJ[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return dK($)}var oF=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lU(J){return J.replace(oF,aF)}function aF(J,Q,$,Z){let K="";for(let W=parseInt(Q);W<parseInt($);W++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return K}function cU(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var rF={[V7]:"SHADOWMAP_TYPE_PCF",[f8]:"SHADOWMAP_TYPE_VSM"};function tF(J){return rF[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eF={[y8]:"ENVMAP_MODE_REFRACTION"};function Jq(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return eF[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qq={[nH]:"ENVMAP_BLENDING_MULTIPLY",[sH]:"ENVMAP_BLENDING_MIX",[iH]:"ENVMAP_BLENDING_ADD"};function $q(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return Qq[J.combine]||"ENVMAP_BLENDING_NONE"}function Zq(J,Q,$,Z){let K=J.getContext(),W=$.defines,H=$.vertexShader,U=$.fragmentShader,X=tF($),Y=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",E=Jq($),N=$q($),G=lF($),F=cF(W),q=K.createProgram(),M,D,O=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(d7).join(`
`),M.length>0)M+=`
`;if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(d7).join(`
`),D.length>0)D+=`
`}else M=[cU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+E:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(d7).join(`
`),D=[cU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+Y:"",$.envMap?"#define "+E:"",$.envMap?"#define "+N:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==J8?"#define TONE_MAPPING":"",$.toneMapping!==J8?JJ.tonemapping_pars_fragment:"",$.toneMapping!==J8?dF("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",JJ.colorspace_pars_fragment,pF("linearToOutputTexel",$.outputColorSpace),uF(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(d7).join(`
`);if(H=dK(H),H=dU(H,$),H=uU(H,$),U=dK(U),U=dU(U,$),U=uU(U,$),H=lU(H),U=lU(U),$.isRawShaderMaterial!==!0)O=`#version 300 es
`,M=[G,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,D=["#define varying in",$.glslVersion===KK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===KK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let L=O+M+H,V=O+D+U,z=gU(K,K.VERTEX_SHADER,L),k=gU(K,K.FRAGMENT_SHADER,V);if(K.attachShader(q,z),K.attachShader(q,k),$.index0AttributeName!==void 0)K.bindAttribLocation(q,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)K.bindAttribLocation(q,0,"position");K.linkProgram(q);function _(f){if(J.debug.checkShaderErrors){let w=K.getProgramInfoLog(q)||"",h=K.getShaderInfoLog(z)||"",y=K.getShaderInfoLog(k)||"",x=w.trim(),c=h.trim(),a=y.trim(),p=!0,e=!0;if(K.getProgramParameter(q,K.LINK_STATUS)===!1)if(p=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,q,z,k);else{let n=mU(K,z,"vertex"),i=mU(K,k,"fragment");d0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(q,K.VALIDATE_STATUS)+`

Material Name: `+f.name+`
Material Type: `+f.type+`

Program Info Log: `+x+`
`+n+`
`+i)}else if(x!=="")u0("WebGLProgram: Program Info Log:",x);else if(c===""||a==="")e=!1;if(e)f.diagnostics={runnable:p,programLog:x,vertexShader:{log:c,prefix:M},fragmentShader:{log:a,prefix:D}}}K.deleteShader(z),K.deleteShader(k),R=new u7(K,q),C=nF(K,q)}let R;this.getUniforms=function(){if(R===void 0)_(this);return R};let C;this.getAttributes=function(){if(C===void 0)_(this);return C};let T=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=K.getProgramParameter(q,xF);return T},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(q),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=bF++,this.cacheKey=Q,this.usedTimes=1,this.program=q,this.vertexShader=z,this.fragmentShader=k,this}var Kq=0;class GX{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new EX(J),Q.set(J,$);return $}}class EX{constructor(J){this.id=Kq++,this.code=J,this.usedTimes=0}}function Wq(J){return J===E6||J===hQ||J===gQ}function Hq(J,Q,$,Z,K,W){let H=new mQ,U=new GX,X=new Set,Y=[],E=new Map,N=Z.logarithmicDepthBuffer,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(R){if(X.add(R),R===0)return"uv";return`uv${R}`}function q(R,C,T,f,w,h){let y=f.fog,x=w.geometry,c=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?f.environment:null,a=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,p=Q.get(R.envMap||c,a),e=G[R.type],n=Z.precision;if(R.precision!==null){if(n=Z.getMaxPrecision(R.precision),n!==R.precision)u0("WebGLProgram.getParameters:",R.precision,"not supported, using",n,"instead.")}let i=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,O0=i!==void 0?i.length:0,R0=0;if(x.morphAttributes.position!==void 0)R0=1;if(x.morphAttributes.normal!==void 0)R0=2;if(x.morphAttributes.color!==void 0)R0=3;let r,Z0,k0,f0;if(e){let V0=W8[e];r=V0.vertexShader,Z0=V0.fragmentShader}else{r=R.vertexShader,Z0=R.fragmentShader;let V0=U.getVertexShaderStage(R),$J=U.getFragmentShaderStage(R);U.update(R,V0,$J),k0=V0.id,f0=$J.id}let v0=J.getRenderTarget(),I0=J.state.buffers.depth.getReversed(),XJ=w.isInstancedMesh===!0,t0=w.isBatchedMesh===!0,p0=!!R.map,UJ=!!R.matcap,J0=!!p,H0=J0&&p.isPMREMTexture===!0,X0=!!R.aoMap,P0=!!R.lightMap,C0=!!R.bumpMap&&R.wireframe===!1,y0=!!R.normalMap,j0=!!R.displacementMap,ZJ=!!R.emissiveMap,QJ=!!R.metalnessMap,qJ=!!R.roughnessMap,v=R.anisotropy>0,xJ=R.clearcoat>0,a0=R.diffuseRoughness>0,wJ=R.dispersion>0,E0=R.retroreflectivity>0,OJ=R.iridescence>0,m0=R.sheen>0,s0=R.transmission>0,bJ=v&&!!R.anisotropyMap,A=xJ&&!!R.clearcoatMap,I=xJ&&!!R.clearcoatNormalMap,g=xJ&&!!R.clearcoatRoughnessMap,$0=a0&&!!R.diffuseRoughnessMap,t=OJ&&!!R.iridescenceMap,U0=OJ&&!!R.iridescenceThicknessMap,N0=m0&&!!R.sheenColorMap,l=m0&&!!R.sheenRoughnessMap,o=!!R.specularMap,G0=!!R.specularColorMap,x0=!!R.specularIntensityMap,S=s0&&!!R.transmissionMap,s=s0&&!!R.thicknessMap,Q0=!!R.gradientMap,W0=!!R.alphaMap,M0=R.alphaTest>0,B0=!!R.alphaHash,_0=!!R.extensions,Y0=J8;if(R.toneMapped){if(v0===null||v0.isXRRenderTarget===!0)Y0=J.toneMapping}let r0=H0?p.isCompressedCubeTexture?p.image[0].mipmaps:p.mipmaps:null,w0={shaderID:e,shaderType:R.type,shaderName:R.name,vertexShader:r,fragmentShader:Z0,defines:R.defines,customVertexShaderID:k0,customFragmentShaderID:f0,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:n,batching:t0,batchingColor:t0&&w._colorsTexture!==null,instancing:XJ,instancingColor:XJ&&w.instanceColor!==null,instancingMorph:XJ&&w.morphTexture!==null,outputColorSpace:v0===null?J.outputColorSpace:v0.isXRRenderTarget===!0?v0.texture.colorSpace:HJ.workingColorSpace,alphaToCoverage:!!R.alphaToCoverage,map:p0,matcap:UJ,envMap:J0,envMapMode:J0&&p.mapping,envMapPMREM:H0,envMapMaxLod:H0?r0.length-1:null,envMapSize:H0?r0[0].width:null,aoMap:X0,lightMap:P0,bumpMap:C0,normalMap:y0,displacementMap:j0,emissiveMap:ZJ,normalMapObjectSpace:y0&&R.normalMapType===KU,normalMapTangentSpace:y0&&R.normalMapType===tZ,packedNormalMap:y0&&R.normalMapType===tZ&&Wq(R.normalMap.format),metalnessMap:QJ,roughnessMap:qJ,anisotropy:v,anisotropyMap:bJ,clearcoat:xJ,clearcoatMap:A,clearcoatNormalMap:I,clearcoatRoughnessMap:g,diffuseRoughness:a0,diffuseRoughnessMap:$0,dispersion:wJ,retroreflection:E0,iridescence:OJ,iridescenceMap:t,iridescenceThicknessMap:U0,sheen:m0,sheenColorMap:N0,sheenRoughnessMap:l,specularMap:o,specularColorMap:G0,specularIntensityMap:x0,transmission:s0,transmissionMap:S,thicknessMap:s,gradientMap:Q0,opaque:R.transparent===!1&&R.blending===L7&&R.alphaToCoverage===!1,alphaMap:W0,alphaTest:M0,alphaHash:B0,combine:R.combine,mapUv:p0&&F(R.map.channel),aoMapUv:X0&&F(R.aoMap.channel),lightMapUv:P0&&F(R.lightMap.channel),bumpMapUv:C0&&F(R.bumpMap.channel),normalMapUv:y0&&F(R.normalMap.channel),displacementMapUv:j0&&F(R.displacementMap.channel),emissiveMapUv:ZJ&&F(R.emissiveMap.channel),metalnessMapUv:QJ&&F(R.metalnessMap.channel),roughnessMapUv:qJ&&F(R.roughnessMap.channel),anisotropyMapUv:bJ&&F(R.anisotropyMap.channel),clearcoatMapUv:A&&F(R.clearcoatMap.channel),clearcoatNormalMapUv:I&&F(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:g&&F(R.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$0&&F(R.diffuseRoughnessMap.channel),iridescenceMapUv:t&&F(R.iridescenceMap.channel),iridescenceThicknessMapUv:U0&&F(R.iridescenceThicknessMap.channel),sheenColorMapUv:N0&&F(R.sheenColorMap.channel),sheenRoughnessMapUv:l&&F(R.sheenRoughnessMap.channel),specularMapUv:o&&F(R.specularMap.channel),specularColorMapUv:G0&&F(R.specularColorMap.channel),specularIntensityMapUv:x0&&F(R.specularIntensityMap.channel),transmissionMapUv:S&&F(R.transmissionMap.channel),thicknessMapUv:s&&F(R.thicknessMap.channel),alphaMapUv:W0&&F(R.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(y0||v),vertexNormals:!!x.attributes.normal,vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!x.attributes.uv&&(p0||W0),fog:!!y,useFog:R.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:R.wireframe===!1&&(R.flatShading===!0||x.attributes.normal===void 0&&y0===!1&&(R.isMeshLambertMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isMeshPhysicalMaterial)),sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:I0,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:O0,morphTextureStride:R0,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter((V0)=>V0.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:R.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:Y0,decodeVideoTexture:p0&&R.map.isVideoTexture===!0&&HJ.getTransfer(R.map.colorSpace)===LJ,decodeVideoTextureEmissive:ZJ&&R.emissiveMap.isVideoTexture===!0&&HJ.getTransfer(R.emissiveMap.colorSpace)===LJ,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===_9,flipSided:R.side===Q9,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:_0&&R.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_0&&R.extensions.multiDraw===!0||t0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return w0.vertexUv1s=X.has(1),w0.vertexUv2s=X.has(2),w0.vertexUv3s=X.has(3),X.clear(),w0}function M(R){let C=[];if(R.shaderID)C.push(R.shaderID);else C.push(R.customVertexShaderID),C.push(R.customFragmentShaderID);if(R.defines!==void 0)for(let T in R.defines)C.push(T),C.push(R.defines[T]);if(R.isRawShaderMaterial===!1)D(C,R),O(C,R);return C.push(R.customProgramCacheKey),C.join()}function D(R,C){R.push(C.precision),R.push(C.outputColorSpace),R.push(C.envMapMode),R.push(C.envMapPMREM),R.push(C.envMapMaxLod),R.push(C.envMapSize),R.push(C.mapUv),R.push(C.alphaMapUv),R.push(C.lightMapUv),R.push(C.aoMapUv),R.push(C.bumpMapUv),R.push(C.normalMapUv),R.push(C.displacementMapUv),R.push(C.emissiveMapUv),R.push(C.metalnessMapUv),R.push(C.roughnessMapUv),R.push(C.anisotropyMapUv),R.push(C.clearcoatMapUv),R.push(C.clearcoatNormalMapUv),R.push(C.clearcoatRoughnessMapUv),R.push(C.diffuseRoughnessMapUv),R.push(C.iridescenceMapUv),R.push(C.iridescenceThicknessMapUv),R.push(C.sheenColorMapUv),R.push(C.sheenRoughnessMapUv),R.push(C.specularMapUv),R.push(C.specularColorMapUv),R.push(C.specularIntensityMapUv),R.push(C.transmissionMapUv),R.push(C.thicknessMapUv),R.push(C.combine),R.push(C.fogExp2),R.push(C.sizeAttenuation),R.push(C.morphTargetsCount),R.push(C.numSunLights),R.push(C.numDirLights),R.push(C.numPointLights),R.push(C.numSpotLights),R.push(C.numSpotLightMaps),R.push(C.numHemiLights),R.push(C.numRectAreaLights),R.push(C.numSunLightShadows),R.push(C.numDirLightShadows),R.push(C.numPointLightShadows),R.push(C.numSpotLightShadows),R.push(C.numSpotLightShadowsWithMaps),R.push(C.numLightProbeGrids),R.push(C.shadowMapType),R.push(C.toneMapping),R.push(C.numClippingPlanes),R.push(C.numClipIntersection),R.push(C.depthPacking)}function O(R,C){if(H.disableAll(),C.instancing)H.enable(0);if(C.instancingColor)H.enable(1);if(C.instancingMorph)H.enable(2);if(C.matcap)H.enable(3);if(C.envMap)H.enable(4);if(C.normalMapObjectSpace)H.enable(5);if(C.normalMapTangentSpace)H.enable(6);if(C.clearcoat)H.enable(7);if(C.iridescence)H.enable(8);if(C.alphaTest)H.enable(9);if(C.vertexColors)H.enable(10);if(C.vertexAlphas)H.enable(11);if(C.vertexUv1s)H.enable(12);if(C.vertexUv2s)H.enable(13);if(C.vertexUv3s)H.enable(14);if(C.vertexTangents)H.enable(15);if(C.anisotropy)H.enable(16);if(C.alphaHash)H.enable(17);if(C.batching)H.enable(18);if(C.dispersion)H.enable(19);if(C.retroreflection)H.enable(24);if(C.diffuseRoughness)H.enable(25);if(C.batchingColor)H.enable(20);if(C.gradientMap)H.enable(21);if(C.packedNormalMap)H.enable(22);if(C.vertexNormals)H.enable(23);if(R.push(H.mask),H.disableAll(),C.fog)H.enable(0);if(C.useFog)H.enable(1);if(C.flatShading)H.enable(2);if(C.logarithmicDepthBuffer)H.enable(3);if(C.reversedDepthBuffer)H.enable(4);if(C.skinning)H.enable(5);if(C.morphTargets)H.enable(6);if(C.morphNormals)H.enable(7);if(C.morphColors)H.enable(8);if(C.premultipliedAlpha)H.enable(9);if(C.shadowMapEnabled)H.enable(10);if(C.doubleSided)H.enable(11);if(C.flipSided)H.enable(12);if(C.useDepthPacking)H.enable(13);if(C.dithering)H.enable(14);if(C.transmission)H.enable(15);if(C.sheen)H.enable(16);if(C.opaque)H.enable(17);if(C.pointsUvs)H.enable(18);if(C.decodeVideoTexture)H.enable(19);if(C.decodeVideoTextureEmissive)H.enable(20);if(C.alphaToCoverage)H.enable(21);if(C.numLightProbeGrids>0)H.enable(22);if(C.hasPositionAttribute)H.enable(23);R.push(H.mask)}function L(R){let C=G[R.type],T;if(C){let f=W8[C];T=zU.clone(f.uniforms)}else T=R.uniforms;return T}function V(R,C){let T=E.get(C);if(T!==void 0)++T.usedTimes;else T=new Zq(J,C,R,K),Y.push(T),E.set(C,T);return T}function z(R){if(--R.usedTimes===0){let C=Y.indexOf(R);Y[C]=Y[Y.length-1],Y.pop(),E.delete(R.cacheKey),R.destroy()}}function k(R){U.remove(R)}function _(){U.dispose()}return{getParameters:q,getProgramCacheKey:M,getUniforms:L,acquireProgram:V,releaseProgram:z,releaseShaderCache:k,programs:Y,dispose:_}}function Uq(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let U=J.get(H);if(U===void 0)U={},J.set(H,U);return U}function Z(H){J.delete(H)}function K(H,U,X){J.get(H)[U]=X}function W(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:W}}function Xq(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function nU(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function sU(){let J=[],Q=0,$=[],Z=[],K=[];function W(){Q=0,$.length=0,Z.length=0,K.length=0}function H(G){let F=0;if(G.isInstancedMesh)F+=2;if(G.isSkinnedMesh)F+=1;return F}function U(G,F,q,M,D,O){let L=J[Q];if(L===void 0)L={id:G.id,object:G,geometry:F,material:q,materialVariant:H(G),groupOrder:M,renderOrder:G.renderOrder,z:D,group:O},J[Q]=L;else L.id=G.id,L.object=G,L.geometry=F,L.material=q,L.materialVariant=H(G),L.groupOrder=M,L.renderOrder=G.renderOrder,L.z=D,L.group=O;return Q++,L}function X(G,F,q,M,D,O,L){if(L.reversedDepth===!0)D=-D;let V=U(G,F,q,M,D,O);if(q.transmission>0)Z.push(V);else if(q.transparent===!0)K.push(V);else $.push(V)}function Y(G,F,q,M,D,O){let L=U(G,F,q,M,D,O);if(q.transmission>0)Z.unshift(L);else if(q.transparent===!0)K.unshift(L);else $.unshift(L)}function E(G,F){if($.length>1)$.sort(G||Xq);if(Z.length>1)Z.sort(F||nU);if(K.length>1)K.sort(F||nU)}function N(){for(let G=Q,F=J.length;G<F;G++){let q=J[G];if(q.id===null)break;q.id=null,q.object=null,q.geometry=null,q.material=null,q.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:W,push:X,unshift:Y,finish:N,sort:E}}function Yq(){let J=new WeakMap;function Q(Z,K){let W=J.get(Z),H;if(W===void 0)H=new sU,J.set(Z,[H]);else if(K>=W.length)H=new sU,W.push(H);else H=W[K];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function Gq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new b,color:new c0};break;case"SpotLight":$={position:new b,direction:new b,color:new c0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new b,color:new c0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new b,skyColor:new c0,groundColor:new c0};break;case"RectAreaLight":$={color:new c0,position:new b,halfWidth:new b,halfHeight:new b};break}return J[Q.id]=$,$}}}function Eq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var Nq=0;function Fq(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function qq(J){let Q=new Gq,$=Eq(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},K=new b,W=new VJ,H=new VJ;function U(Y){let E=0,N=0,G=0,F=0,q=0,M=0,D=0,O=0,L=0,V=0,z=0,k=0,_=0,R=0,C=0,T=0;Y.sort(Fq);for(let w=0,h=Y.length;w<h;w++){let y=Y[w],x=y.color,c=y.intensity,a=y.distance,p=null;if(y.shadow&&y.shadow.map)if(y.shadow.map.texture.format===E6)p=y.shadow.map.texture;else p=y.shadow.map.depthTexture||y.shadow.map.texture;if(y.isAmbientLight)E+=x.r*c,N+=x.g*c,G+=x.b*c;else if(y.isSunLight){let e=Q.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let n=y.shadow,i=$.get(y);i.shadowIntensity=n.intensity,i.shadowBias=n.bias,i.shadowNormalBias=n.normalBias,i.shadowRadius=n.radius,i.shadowMapSize.copy(n.mapSize).multiply(n.getFrameExtents()),Z.sunShadow[q]=i,Z.sunShadowMap[q]=p;let O0=n.getViewportCount();for(let R0=0;R0<O0;R0++)Z.sunShadowMatrix[M+R0]=n.getMatrix(R0),Z.sunShadowCascade[M+R0]=n._cascadeData[R0];M+=O0,q++}Z.sun[F]=e,F++}else if(y.isDirectionalLight){let e=Q.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let n=y.shadow,i=$.get(y);i.shadowIntensity=n.intensity,i.shadowBias=n.bias,i.shadowNormalBias=n.normalBias,i.shadowRadius=n.radius,i.shadowMapSize=n.mapSize,Z.directionalShadow[D]=i,Z.directionalShadowMap[D]=p,Z.directionalShadowMatrix[D]=y.shadow.matrix,k++}Z.directional[D]=e,D++}else if(y.isSpotLight){let e=Q.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(x).multiplyScalar(c),e.distance=a,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,Z.spot[L]=e;let n=y.shadow;if(y.map){if(Z.spotLightMap[C]=y.map,C++,n.updateMatrices(y),y.castShadow)T++}if(Z.spotLightMatrix[L]=n.matrix,y.castShadow){let i=$.get(y);i.shadowIntensity=n.intensity,i.shadowBias=n.bias,i.shadowNormalBias=n.normalBias,i.shadowRadius=n.radius,i.shadowMapSize=n.mapSize,Z.spotShadow[L]=i,Z.spotShadowMap[L]=p,R++}L++}else if(y.isRectAreaLight){let e=Q.get(y);e.color.copy(x).multiplyScalar(c),e.halfWidth.set(y.width*0.5,0,0),e.halfHeight.set(0,y.height*0.5,0),Z.rectArea[V]=e,V++}else if(y.isPointLight){let e=Q.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let n=y.shadow,i=$.get(y);i.shadowIntensity=n.intensity,i.shadowBias=n.bias,i.shadowNormalBias=n.normalBias,i.shadowRadius=n.radius,i.shadowMapSize=n.mapSize,i.shadowCameraNear=n.camera.near,i.shadowCameraFar=n.camera.far,Z.pointShadow[O]=i,Z.pointShadowMap[O]=p,Z.pointShadowMatrix[O]=y.shadow.matrix,_++}Z.point[O]=e,O++}else if(y.isHemisphereLight){let e=Q.get(y);e.skyColor.copy(y.color).multiplyScalar(c),e.groundColor.copy(y.groundColor).multiplyScalar(c),Z.hemi[z]=e,z++}}if(V>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=L0.LTC_FLOAT_1,Z.rectAreaLTC2=L0.LTC_FLOAT_2;else Z.rectAreaLTC1=L0.LTC_HALF_1,Z.rectAreaLTC2=L0.LTC_HALF_2;Z.ambient[0]=E,Z.ambient[1]=N,Z.ambient[2]=G;let f=Z.hash;if(f.sunLength!==F||f.directionalLength!==D||f.pointLength!==O||f.spotLength!==L||f.rectAreaLength!==V||f.hemiLength!==z||f.numSunShadows!==q||f.numDirectionalShadows!==k||f.numPointShadows!==_||f.numSpotShadows!==R||f.numSpotMaps!==C)Z.sun.length=F,Z.directional.length=D,Z.spot.length=L,Z.rectArea.length=V,Z.point.length=O,Z.hemi.length=z,Z.sunShadow.length=q,Z.sunShadowMap.length=q,Z.sunShadowMatrix.length=M,Z.sunShadowCascade.length=M,Z.directionalShadow.length=k,Z.directionalShadowMap.length=k,Z.directionalShadowMatrix.length=k,Z.pointShadow.length=_,Z.pointShadowMap.length=_,Z.pointShadowMatrix.length=_,Z.spotShadow.length=R,Z.spotShadowMap.length=R,Z.spotLightMatrix.length=R+C-T,Z.spotLightMap.length=C,Z.numSpotLightShadowsWithMaps=T,f.sunLength=F,f.directionalLength=D,f.pointLength=O,f.spotLength=L,f.rectAreaLength=V,f.hemiLength=z,f.numSunShadows=q,f.numDirectionalShadows=k,f.numPointShadows=_,f.numSpotShadows=R,f.numSpotMaps=C,Z.version=Nq++}function X(Y,E){let N=0,G=0,F=0,q=0,M=0,D=0,O=E.matrixWorldInverse;for(let L=0,V=Y.length;L<V;L++){let z=Y[L];if(z.isSunLight){let k=Z.sun[N];k.direction.setFromMatrixPosition(z.matrixWorld),k.direction.transformDirection(O),N++}else if(z.isDirectionalLight){let k=Z.directional[G];k.direction.setFromMatrixPosition(z.matrixWorld),K.setFromMatrixPosition(z.target.matrixWorld),k.direction.sub(K),k.direction.transformDirection(O),G++}else if(z.isSpotLight){let k=Z.spot[q];k.position.setFromMatrixPosition(z.matrixWorld),k.position.applyMatrix4(O),k.direction.setFromMatrixPosition(z.matrixWorld),K.setFromMatrixPosition(z.target.matrixWorld),k.direction.sub(K),k.direction.transformDirection(O),q++}else if(z.isRectAreaLight){let k=Z.rectArea[M];k.position.setFromMatrixPosition(z.matrixWorld),k.position.applyMatrix4(O),H.identity(),W.copy(z.matrixWorld),W.premultiply(O),H.extractRotation(W),k.halfWidth.set(z.width*0.5,0,0),k.halfHeight.set(0,z.height*0.5,0),k.halfWidth.applyMatrix4(H),k.halfHeight.applyMatrix4(H),M++}else if(z.isPointLight){let k=Z.point[F];k.position.setFromMatrixPosition(z.matrixWorld),k.position.applyMatrix4(O),F++}else if(z.isHemisphereLight){let k=Z.hemi[D];k.direction.setFromMatrixPosition(z.matrixWorld),k.direction.transformDirection(O),D++}}}return{setup:U,setupView:X,state:Z}}function iU(J){let Q=new qq(J),$=[],Z=[],K=[];function W(N){E.camera=N,$.length=0,Z.length=0,K.length=0}function H(N){if(N.isLightProbeGrid)K.push(N);else $.push(N)}function U(N){Z.push(N)}function X(){Q.setup($),K.sort((N,G)=>N.priority-G.priority||N.id-G.id)}function Y(N){Q.setupView($,N)}let E={lightsArray:$,shadowsArray:Z,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:E,setupLights:X,setupLightsView:Y,pushLight:H,pushShadow:U}}function Dq(J){let Q=new WeakMap;function $(K,W=0){let H=Q.get(K),U;if(H===void 0)U=new iU(J),Q.set(K,[U]);else if(W>=H.length)U=new iU(J),H.push(U);else U=H[W];return U}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var Oq=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rq=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Mq=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],Vq=[new b(0,-1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1),new b(0,-1,0),new b(0,-1,0)],oU=new VJ,m7=new b,mK=new b;function Lq(J,Q,$){let Z=new K6,K=new K0,W=new K0,H=new zJ,U=new IK,X=new PK,Y={},E=$.maxTextureSize,N={[i6]:Q9,[Q9]:i6,[_9]:_9},G=new u9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K0},radius:{value:4}},vertexShader:Oq,fragmentShader:Rq}),F=G.clone();F.defines.HORIZONTAL_PASS=1;let q=new gJ;q.setAttribute("position",new C9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new fJ(q,G),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=V7;let O=this.type;this.render=function(_,R,C){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(_.length===0)return;if(this.type===LH)u0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=V7;let T=J.getRenderTarget(),f=J.getActiveCubeFace(),w=J.getActiveMipmapLevel(),h=J.state;if(h.setBlending(H6),h.buffers.depth.getReversed()===!0)h.buffers.color.setClear(0,0,0,0);else h.buffers.color.setClear(1,1,1,1);h.buffers.depth.setTest(!0),h.setScissorTest(!1);let y=O!==this.type;if(y)R.traverse(function(x){if(x.material)if(Array.isArray(x.material))x.material.forEach((c)=>c.needsUpdate=!0);else x.material.needsUpdate=!0});for(let x=0,c=_.length;x<c;x++){let a=_[x],p=a.shadow;if(p===void 0){u0("WebGLShadowMap:",a,"has no shadow.");continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;K.copy(p.mapSize);let e=p.getFrameExtents();if(K.multiply(e),W.copy(p.mapSize),K.x>E||K.y>E){if(K.x>E)W.x=Math.floor(E/e.x),K.x=W.x*e.x,p.mapSize.x=W.x;if(K.y>E)W.y=Math.floor(E/e.y),K.y=W.y*e.y,p.mapSize.y=W.y}let n=J.state.buffers.depth.getReversed();if(p.camera._reversedDepth=n,p.map===null||y===!0){if(p.map!==null){if(p.map.depthTexture!==null)p.map.depthTexture.dispose(),p.map.depthTexture=null;p.map.dispose()}if(this.type===f8){if(a.isPointLight){u0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}p.map=new E9(K.x,K.y,{format:E6,type:T9,minFilter:k9,magFilter:k9,generateMipmaps:!1}),p.map.texture.name=a.name+".shadowMap",p.map.depthTexture=new h8(K.x,K.y,A9),p.map.depthTexture.name=a.name+".shadowMapDepth",p.map.depthTexture.format=G6,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=M9,p.map.depthTexture.magFilter=M9}else{if(a.isPointLight)p.map=new K$(K.x),p.map.depthTexture=new lQ(K.x,b8);else p.map=new E9(K.x,K.y),p.map.depthTexture=new h8(K.x,K.y,b8);if(p.map.depthTexture.name=a.name+".shadowMap",p.map.depthTexture.format=G6,this.type===V7)p.map.depthTexture.compareFunction=n?$K:QK,p.map.depthTexture.minFilter=k9,p.map.depthTexture.magFilter=k9;else p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=M9,p.map.depthTexture.magFilter=M9}p.camera.updateProjectionMatrix()}if(p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==K.x||p.map.height!==K.y))p.map.setSize(K.x,K.y);let i=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();if(a.isPointLight!==!0)p.updateMatrices(a,C);let O0=(p.camera.layers.mask&4294967294)!==0?p.camera.layers:C.layers;for(let R0=0;R0<i;R0++){let r=p.getCamera(R0);if(a.isPointLight){let{camera:Z0,matrix:k0}=p,f0=a.distance||Z0.far;if(f0!==Z0.far)Z0.far=f0,Z0.updateProjectionMatrix();m7.setFromMatrixPosition(a.matrixWorld),Z0.position.copy(m7),mK.copy(Z0.position),mK.add(Mq[R0]),Z0.up.copy(Vq[R0]),Z0.lookAt(mK),Z0.updateMatrixWorld(),k0.makeTranslation(-m7.x,-m7.y,-m7.z),oU.multiplyMatrices(Z0.projectionMatrix,Z0.matrixWorldInverse),p._frustum.setFromProjectionMatrix(oU,Z0.coordinateSystem,Z0.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)J.setRenderTarget(p.map,R0),J.clear();else{if(R0===0)J.setRenderTarget(p.map),J.clear();let Z0=p.getViewport(R0);H.set(W.x*Z0.x,W.y*Z0.y,W.x*Z0.z,W.y*Z0.w),h.viewport(H)}Z=p.getFrustum(R0),z(R,C,r,a,O0,this.type)}if(p.isPointLightShadow!==!0&&this.type===f8)L(p,C);p.needsUpdate=!1}O=this.type,D.needsUpdate=!1,J.setRenderTarget(T,f,w)};function L(_,R){let C=Q.update(M);if(G.defines.VSM_SAMPLES!==_.blurSamples)G.defines.VSM_SAMPLES=_.blurSamples,F.defines.VSM_SAMPLES=_.blurSamples,G.needsUpdate=!0,F.needsUpdate=!0;if(_.mapPass===null)_.mapPass=new E9(K.x,K.y,{format:E6,type:T9});else if(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)_.mapPass.setSize(_.map.width,_.map.height);G.uniforms.shadow_pass.value=_.map.depthTexture,G.uniforms.resolution.value.set(_.map.width,_.map.height),G.uniforms.radius.value=_.radius,J.setRenderTarget(_.mapPass),J.clear(),J.renderBufferDirect(R,null,C,G,M,null),F.uniforms.shadow_pass.value=_.mapPass.texture,F.uniforms.resolution.value.set(_.map.width,_.map.height),F.uniforms.radius.value=_.radius,J.setRenderTarget(_.map),J.clear(),J.renderBufferDirect(R,null,C,F,M,null)}function V(_,R,C,T){let f=null,w=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(w!==void 0)f=w;else if(f=C.isPointLight===!0?X:U,J.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let h=f.uuid,y=R.uuid,x=Y[h];if(x===void 0)x={},Y[h]=x;let c=x[y];if(c===void 0)c=f.clone(),x[y]=c,R.addEventListener("dispose",k);f=c}if(f.visible=R.visible,f.wireframe=R.wireframe,T===f8)f.side=R.shadowSide!==null?R.shadowSide:R.side;else f.side=R.shadowSide!==null?R.shadowSide:N[R.side];if(f.alphaMap=R.alphaMap,f.alphaTest=R.alphaToCoverage===!0?0.5:R.alphaTest,f.map=R.map,f.clipShadows=R.clipShadows,f.clippingPlanes=R.clippingPlanes,f.clipIntersection=R.clipIntersection,f.displacementMap=R.displacementMap,f.displacementScale=R.displacementScale,f.displacementBias=R.displacementBias,f.wireframeLinewidth=R.wireframeLinewidth,f.linewidth=R.linewidth,C.isPointLight===!0&&f.isMeshDistanceMaterial===!0){let h=J.properties.get(f);h.light=C}return f}function z(_,R,C,T,f,w){if(_.visible===!1)return;if(_.layers.test(f)&&(_.isMesh||_.isLine||_.isPoints)){if((_.castShadow||_.receiveShadow&&w===f8)&&(!_.frustumCulled||_.intersectsFrustum(Z))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);let x=Q.update(_),c=_.material;if(Array.isArray(c)){let a=x.groups;for(let p=0,e=a.length;p<e;p++){let n=a[p],i=c[n.materialIndex];if(i&&i.visible){let O0=V(_,i,T,w);_.onBeforeShadow(J,_,R,C,x,O0,n),J.renderBufferDirect(C,null,x,O0,_,n),_.onAfterShadow(J,_,R,C,x,O0,n)}}}else if(c.visible){let a=V(_,c,T,w);_.onBeforeShadow(J,_,R,C,x,a,null),J.renderBufferDirect(C,null,x,a,_,null),_.onAfterShadow(J,_,R,C,x,a,null)}}}let y=_.children;for(let x=0,c=y.length;x<c;x++)z(y[x],R,C,T,f,w)}function k(_){_.target.removeEventListener("dispose",k);for(let C in Y){let T=Y[C],f=_.target.uuid;if(f in T)T[f].dispose(),delete T[f]}}}function Bq(J,Q){function $(){let S=!1,s=new zJ,Q0=null,W0=new zJ(0,0,0,0);return{setMask:function(M0){if(Q0!==M0&&!S)J.colorMask(M0,M0,M0,M0),Q0=M0},setLocked:function(M0){S=M0},setClear:function(M0,B0,_0,Y0,r0){if(r0===!0)M0*=Y0,B0*=Y0,_0*=Y0;if(s.set(M0,B0,_0,Y0),W0.equals(s)===!1)J.clearColor(M0,B0,_0,Y0),W0.copy(s)},reset:function(){S=!1,Q0=null,W0.set(-1,0,0,0)}}}function Z(){let S=!1,s=!1,Q0=null,W0=null,M0=null;return{setReversed:function(B0){if(s!==B0){let _0=Q.get("EXT_clip_control");if(B0)_0.clipControlEXT(_0.LOWER_LEFT_EXT,_0.ZERO_TO_ONE_EXT);else _0.clipControlEXT(_0.LOWER_LEFT_EXT,_0.NEGATIVE_ONE_TO_ONE_EXT);s=B0;let Y0=M0;M0=null,this.setClear(Y0)}},getReversed:function(){return s},setTest:function(B0){if(B0)I0(J.DEPTH_TEST);else XJ(J.DEPTH_TEST)},setMask:function(B0){if(Q0!==B0&&!S)J.depthMask(B0),Q0=B0},setFunc:function(B0){if(s)B0=FU[B0];if(W0!==B0){switch(B0){case gH:J.depthFunc(J.NEVER);break;case pH:J.depthFunc(J.ALWAYS);break;case mH:J.depthFunc(J.LESS);break;case XZ:J.depthFunc(J.LEQUAL);break;case dH:J.depthFunc(J.EQUAL);break;case uH:J.depthFunc(J.GEQUAL);break;case lH:J.depthFunc(J.GREATER);break;case cH:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}W0=B0}},setLocked:function(B0){S=B0},setClear:function(B0){if(M0!==B0){if(M0=B0,s)B0=1-B0;J.clearDepth(B0)}},reset:function(){S=!1,Q0=null,W0=null,M0=null,s=!1}}}function K(){let S=!1,s=null,Q0=null,W0=null,M0=null,B0=null,_0=null,Y0=null,r0=null;return{setTest:function(w0){if(!S)if(w0)I0(J.STENCIL_TEST);else XJ(J.STENCIL_TEST)},setMask:function(w0){if(s!==w0&&!S)J.stencilMask(w0),s=w0},setFunc:function(w0,V0,$J){if(Q0!==w0||W0!==V0||M0!==$J)J.stencilFunc(w0,V0,$J),Q0=w0,W0=V0,M0=$J},setOp:function(w0,V0,$J){if(B0!==w0||_0!==V0||Y0!==$J)J.stencilOp(w0,V0,$J),B0=w0,_0=V0,Y0=$J},setLocked:function(w0){S=w0},setClear:function(w0){if(r0!==w0)J.clearStencil(w0),r0=w0},reset:function(){S=!1,s=null,Q0=null,W0=null,M0=null,B0=null,_0=null,Y0=null,r0=null}}}let W=new $,H=new Z,U=new K,X={},Y=new WeakMap,E={},N={},G={},F=new WeakMap,q=[],M=null,D=!1,O=null,L=null,V=null,z=null,k=null,_=null,R=null,C=new c0(0,0,0),T=0,f=!1,w=null,h=null,y=null,x=null,c=null,a=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),p=!1,e=0,n=J.getParameter(J.VERSION);if(n.indexOf("WebGL")!==-1)e=parseFloat(/^WebGL (\d)/.exec(n)[1]),p=e>=1;else if(n.indexOf("OpenGL ES")!==-1)e=parseFloat(/^OpenGL ES (\d)/.exec(n)[1]),p=e>=2;let i=null,O0={},R0=J.getParameter(J.SCISSOR_BOX),r=J.getParameter(J.VIEWPORT),Z0=new zJ().fromArray(R0),k0=new zJ().fromArray(r);function f0(S,s,Q0,W0){let M0=new Uint8Array(4),B0=J.createTexture();J.bindTexture(S,B0),J.texParameteri(S,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(S,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let _0=0;_0<Q0;_0++)if(S===J.TEXTURE_3D||S===J.TEXTURE_2D_ARRAY)J.texImage3D(s,0,J.RGBA,1,1,W0,0,J.RGBA,J.UNSIGNED_BYTE,M0);else J.texImage2D(s+_0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,M0);return B0}let v0={};v0[J.TEXTURE_2D]=f0(J.TEXTURE_2D,J.TEXTURE_2D,1),v0[J.TEXTURE_CUBE_MAP]=f0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),v0[J.TEXTURE_2D_ARRAY]=f0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),v0[J.TEXTURE_3D]=f0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),H.setClear(1),U.setClear(0),I0(J.DEPTH_TEST),H.setFunc(XZ),y0(!1),j0(ZZ),I0(J.CULL_FACE),P0(H6);function I0(S){if(E[S]!==!0)J.enable(S),E[S]=!0}function XJ(S){if(E[S]!==!1)J.disable(S),E[S]=!1}function t0(S,s){if(S===J.FRAMEBUFFER){if(G[J.DRAW_FRAMEBUFFER]===s&&G[J.READ_FRAMEBUFFER]===s)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,s),G[J.DRAW_FRAMEBUFFER]=s,G[J.READ_FRAMEBUFFER]=s,!0}if(G[S]===s)return!1;return J.bindFramebuffer(S,s),G[S]=s,!0}function p0(S){if(S===J.FRAMEBUFFER)S=J.DRAW_FRAMEBUFFER;return G[S]||null}function UJ(S,s){let Q0=q,W0=!1;if(S){if(Q0=F.get(s),Q0===void 0)Q0=[],F.set(s,Q0);let M0=S.textures;if(Q0.length!==M0.length||Q0[0]!==J.COLOR_ATTACHMENT0){for(let B0=0,_0=M0.length;B0<_0;B0++)Q0[B0]=J.COLOR_ATTACHMENT0+B0;Q0.length=M0.length,W0=!0}}else if(Q0[0]!==J.BACK)Q0[0]=J.BACK,W0=!0;if(W0)J.drawBuffers(Q0)}function J0(S){if(M!==S)return J.useProgram(S),M=S,!0;return!1}let H0={[o6]:J.FUNC_ADD,[BH]:J.FUNC_SUBTRACT,[zH]:J.FUNC_REVERSE_SUBTRACT};H0[IH]=J.MIN,H0[PH]=J.MAX;let X0={[CH]:J.ZERO,[UZ]:J.ONE,[_H]:J.SRC_COLOR,[AH]:J.SRC_ALPHA,[fH]:J.SRC_ALPHA_SATURATE,[jH]:J.DST_COLOR,[SH]:J.DST_ALPHA,[kH]:J.ONE_MINUS_SRC_COLOR,[TH]:J.ONE_MINUS_SRC_ALPHA,[vH]:J.ONE_MINUS_DST_COLOR,[wH]:J.ONE_MINUS_DST_ALPHA,[yH]:J.CONSTANT_COLOR,[xH]:J.ONE_MINUS_CONSTANT_COLOR,[bH]:J.CONSTANT_ALPHA,[hH]:J.ONE_MINUS_CONSTANT_ALPHA};function P0(S,s,Q0,W0,M0,B0,_0,Y0,r0,w0){if(S===H6){if(D===!0)XJ(J.BLEND),D=!1;return}if(D===!1)I0(J.BLEND),D=!0;if(S!==HZ){if(S!==O||w0!==f){if(L!==o6||k!==o6)J.blendEquation(J.FUNC_ADD),L=o6,k=o6;if(w0)switch(S){case L7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case wQ:J.blendFunc(J.ONE,J.ONE);break;case KZ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case WZ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:d0("WebGLState: Invalid blending: ",S);break}else switch(S){case L7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case wQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case KZ:d0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case WZ:d0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:d0("WebGLState: Invalid blending: ",S);break}V=null,z=null,_=null,R=null,C.set(0,0,0),T=0,O=S,f=w0}return}if(M0=M0||s,B0=B0||Q0,_0=_0||W0,s!==L||M0!==k)J.blendEquationSeparate(H0[s],H0[M0]),L=s,k=M0;if(Q0!==V||W0!==z||B0!==_||_0!==R)J.blendFuncSeparate(X0[Q0],X0[W0],X0[B0],X0[_0]),V=Q0,z=W0,_=B0,R=_0;if(Y0.equals(C)===!1||r0!==T)J.blendColor(Y0.r,Y0.g,Y0.b,r0),C.copy(Y0),T=r0;O=S,f=!1}function C0(S,s){S.side===_9?XJ(J.CULL_FACE):I0(J.CULL_FACE);let Q0=S.side===Q9;if(s)Q0=!Q0;y0(Q0),S.blending===L7&&S.transparent===!1?P0(H6):P0(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),H.setFunc(S.depthFunc),H.setTest(S.depthTest),H.setMask(S.depthWrite),W.setMask(S.colorWrite);let W0=S.stencilWrite;if(U.setTest(W0),W0)U.setMask(S.stencilWriteMask),U.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),U.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass);QJ(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?I0(J.SAMPLE_ALPHA_TO_COVERAGE):XJ(J.SAMPLE_ALPHA_TO_COVERAGE)}function y0(S){if(w!==S){if(S)J.frontFace(J.CW);else J.frontFace(J.CCW);w=S}}function j0(S){if(S!==MH){if(I0(J.CULL_FACE),S!==h)if(S===ZZ)J.cullFace(J.BACK);else if(S===VH)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else XJ(J.CULL_FACE);h=S}function ZJ(S){if(S!==y){if(p)J.lineWidth(S);y=S}}function QJ(S,s,Q0){if(S){if(I0(J.POLYGON_OFFSET_FILL),x!==s||c!==Q0){if(x=s,c=Q0,H.getReversed())s=-s,Q0=-Q0;J.polygonOffset(s,Q0)}}else XJ(J.POLYGON_OFFSET_FILL)}function qJ(S){if(S)I0(J.SCISSOR_TEST);else XJ(J.SCISSOR_TEST)}function v(S){if(S===void 0)S=J.TEXTURE0+a-1;if(i!==S)J.activeTexture(S),i=S}function xJ(S,s,Q0){if(Q0===void 0)if(i===null)Q0=J.TEXTURE0+a-1;else Q0=i;let W0=O0[Q0];if(W0===void 0)W0={type:void 0,texture:void 0},O0[Q0]=W0;if(W0.type!==S||W0.texture!==s){if(i!==Q0)J.activeTexture(Q0),i=Q0;J.bindTexture(S,s||v0[S]),W0.type=S,W0.texture=s}}function a0(){let S=O0[i];if(S!==void 0&&S.type!==void 0)J.bindTexture(S.type,null),S.type=void 0,S.texture=void 0}function wJ(){try{J.compressedTexImage2D(...arguments)}catch(S){d0("WebGLState:",S)}}function E0(){try{J.compressedTexImage3D(...arguments)}catch(S){d0("WebGLState:",S)}}function OJ(){try{J.texSubImage2D(...arguments)}catch(S){d0("WebGLState:",S)}}function m0(){try{J.texSubImage3D(...arguments)}catch(S){d0("WebGLState:",S)}}function s0(){try{J.compressedTexSubImage2D(...arguments)}catch(S){d0("WebGLState:",S)}}function bJ(){try{J.compressedTexSubImage3D(...arguments)}catch(S){d0("WebGLState:",S)}}function A(){try{J.texStorage2D(...arguments)}catch(S){d0("WebGLState:",S)}}function I(){try{J.texStorage3D(...arguments)}catch(S){d0("WebGLState:",S)}}function g(){try{J.texImage2D(...arguments)}catch(S){d0("WebGLState:",S)}}function $0(){try{J.texImage3D(...arguments)}catch(S){d0("WebGLState:",S)}}function t(S){if(N[S]!==void 0)return N[S];else return J.getParameter(S)}function U0(S,s){if(N[S]!==s)J.pixelStorei(S,s),N[S]=s}function N0(S){if(Z0.equals(S)===!1)J.scissor(S.x,S.y,S.z,S.w),Z0.copy(S)}function l(S){if(k0.equals(S)===!1)J.viewport(S.x,S.y,S.z,S.w),k0.copy(S)}function o(S,s){let Q0=Y.get(s);if(Q0===void 0)Q0=new WeakMap,Y.set(s,Q0);let W0=Q0.get(S);if(W0===void 0)W0=J.getUniformBlockIndex(s,S.name),J.uniformBlockBinding(s,W0,W0),Q0.set(S,W0)}function G0(S,s,Q0){let M0=Y.get(s).get(S);if(X[M0]!==Q0)J.bindBufferBase(J.UNIFORM_BUFFER,M0,Q0),X[M0]=Q0}function x0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),E={},N={},i=null,O0={},G={},X={},F=new WeakMap,q=[],M=null,D=!1,O=null,L=null,V=null,z=null,k=null,_=null,R=null,C=new c0(0,0,0),T=0,f=!1,w=null,h=null,y=null,x=null,c=null,Z0.set(0,0,J.canvas.width,J.canvas.height),k0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),H.reset(),U.reset()}return{buffers:{color:W,depth:H,stencil:U},enable:I0,disable:XJ,bindFramebuffer:t0,getBoundFramebuffer:p0,drawBuffers:UJ,useProgram:J0,setBlending:P0,setMaterial:C0,setFlipSided:y0,setCullFace:j0,setLineWidth:ZJ,setPolygonOffset:QJ,setScissorTest:qJ,activeTexture:v,bindTexture:xJ,unbindTexture:a0,compressedTexImage2D:wJ,compressedTexImage3D:E0,texImage2D:g,texImage3D:$0,pixelStorei:U0,getParameter:t,updateUBOMapping:o,uniformBlockBinding:G0,texStorage2D:A,texStorage3D:I,texSubImage2D:OJ,texSubImage3D:m0,compressedTexSubImage2D:s0,compressedTexSubImage3D:bJ,scissor:N0,viewport:l,reset:x0}}function zq(J,Q,$,Z,K,W,H){let U=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),Y=new K0,E=new WeakMap,N=new Set,G,F=new WeakMap,q=new Set,M=new FinalizationRegistry((A)=>q.delete(A)),D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function O(A,I){return D?new OffscreenCanvas(A,I):l6("canvas")}function L(A,I,g){let $0=1,t=bJ(A);if(t.width>g||t.height>g)$0=g/Math.max(t.width,t.height);if($0<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let U0=Math.floor($0*t.width),N0=Math.floor($0*t.height);if(G===void 0)G=O(U0,N0);let l=I?O(U0,N0):G;return l.width=U0,l.height=N0,l.getContext("2d").drawImage(A,0,0,U0,N0),u0("WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+U0+"x"+N0+")."),l}else{if("data"in A)u0("WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+").");return A}return A}function V(A){if(A.type===A9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function z(A){J.generateMipmap(A)}function k(A){if(A.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function _(A,I,g,$0,t,U0=!1){if(A!==null){if(J[A]!==void 0)return J[A];u0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let N0;if($0){if(N0=Q.get("EXT_texture_norm16"),!N0)u0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let l=I;if(I===J.RED){if(g===J.FLOAT)l=J.R32F;if(g===J.HALF_FLOAT)l=J.R16F;if(g===J.UNSIGNED_BYTE)l=J.R8;if(g===J.UNSIGNED_SHORT&&N0)l=N0.R16_EXT;if(g===J.SHORT&&N0)l=N0.R16_SNORM_EXT}if(I===J.RED_INTEGER){if(g===J.UNSIGNED_BYTE)l=J.R8UI;if(g===J.UNSIGNED_SHORT)l=J.R16UI;if(g===J.UNSIGNED_INT)l=J.R32UI;if(g===J.BYTE)l=J.R8I;if(g===J.SHORT)l=J.R16I;if(g===J.INT)l=J.R32I}if(I===J.RG){if(g===J.FLOAT)l=J.RG32F;if(g===J.HALF_FLOAT)l=J.RG16F;if(g===J.UNSIGNED_BYTE)l=J.RG8;if(g===J.UNSIGNED_SHORT&&N0)l=N0.RG16_EXT;if(g===J.SHORT&&N0)l=N0.RG16_SNORM_EXT}if(I===J.RG_INTEGER){if(g===J.UNSIGNED_BYTE)l=J.RG8UI;if(g===J.UNSIGNED_SHORT)l=J.RG16UI;if(g===J.UNSIGNED_INT)l=J.RG32UI;if(g===J.BYTE)l=J.RG8I;if(g===J.SHORT)l=J.RG16I;if(g===J.INT)l=J.RG32I}if(I===J.RGB_INTEGER){if(g===J.UNSIGNED_BYTE)l=J.RGB8UI;if(g===J.UNSIGNED_SHORT)l=J.RGB16UI;if(g===J.UNSIGNED_INT)l=J.RGB32UI;if(g===J.BYTE)l=J.RGB8I;if(g===J.SHORT)l=J.RGB16I;if(g===J.INT)l=J.RGB32I}if(I===J.RGBA_INTEGER){if(g===J.UNSIGNED_BYTE)l=J.RGBA8UI;if(g===J.UNSIGNED_SHORT)l=J.RGBA16UI;if(g===J.UNSIGNED_INT)l=J.RGBA32UI;if(g===J.BYTE)l=J.RGBA8I;if(g===J.SHORT)l=J.RGBA16I;if(g===J.INT)l=J.RGBA32I}if(I===J.RGB){if(g===J.UNSIGNED_SHORT&&N0)l=N0.RGB16_EXT;if(g===J.SHORT&&N0)l=N0.RGB16_SNORM_EXT;if(g===J.UNSIGNED_INT_5_9_9_9_REV)l=J.RGB9_E5;if(g===J.UNSIGNED_INT_10F_11F_11F_REV)l=J.R11F_G11F_B10F}if(I===J.RGBA){let o=U0?JK:HJ.getTransfer(t);if(g===J.FLOAT)l=J.RGBA32F;if(g===J.HALF_FLOAT)l=J.RGBA16F;if(g===J.UNSIGNED_BYTE)l=o===LJ?J.SRGB8_ALPHA8:J.RGBA8;if(g===J.UNSIGNED_SHORT&&N0)l=N0.RGBA16_EXT;if(g===J.SHORT&&N0)l=N0.RGBA16_SNORM_EXT;if(g===J.UNSIGNED_SHORT_4_4_4_4)l=J.RGBA4;if(g===J.UNSIGNED_SHORT_5_5_5_1)l=J.RGB5_A1}if(l===J.R16F||l===J.R32F||l===J.RG16F||l===J.RG32F||l===J.RGBA16F||l===J.RGBA32F)Q.get("EXT_color_buffer_float");return l}function R(A,I){let g;if(A){if(I===null||I===b8||I===Y6)g=J.DEPTH24_STENCIL8;else if(I===A9)g=J.DEPTH32F_STENCIL8;else if(I===P7)g=J.DEPTH24_STENCIL8,u0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(I===null||I===b8||I===Y6)g=J.DEPTH_COMPONENT24;else if(I===A9)g=J.DEPTH_COMPONENT32F;else if(I===P7)g=J.DEPTH_COMPONENT16;return g}function C(A,I){if(V(A)===!0||A.isFramebufferTexture&&A.minFilter!==M9&&A.minFilter!==k9)return Math.log2(Math.max(I.width,I.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return I.mipmaps.length;else return 1}function T(A){let I=new WeakRef(A);Z.get(A).__ref=I,q.add(I),M.register(A,I,I)}function f(A){let I=Z.get(A).__ref;if(I===void 0)return;q.delete(I),M.unregister(I)}function w(A){y(A.target)}function h(A){x(A.target)}function y(A){if(A.removeEventListener("dispose",w),f(A),a(A),A.isVideoTexture)E.delete(A);if(A.isHTMLTexture)N.delete(A)}function x(A){A.removeEventListener("dispose",h),f(A),e(A)}function c(){for(let A of q){let I=A.deref();if(I===void 0)continue;if(I.isRenderTarget===!0)x(I);else y(I)}q.clear(),N.clear()}function a(A){let I=Z.get(A);if(I.__webglInit===void 0)return;let g=A.source,$0=F.get(g);if($0){let t=$0[I.__cacheKey];if(t.usedTimes--,t.usedTimes===0)p(A);if(Object.keys($0).length===0)F.delete(g)}Z.remove(A)}function p(A){let I=Z.get(A);J.deleteTexture(I.__webglTexture);let g=A.source,$0=F.get(g);delete $0[I.__cacheKey],H.memory.textures--}function e(A){let I=Z.get(A);if(I.__depthDisposeCallback)I.__depthDisposeCallback();let g=A.depthTexture;if(g&&g.renderTarget===A)y(g);if(A.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(I.__webglFramebuffer[t]))for(let U0=0;U0<I.__webglFramebuffer[t].length;U0++)J.deleteFramebuffer(I.__webglFramebuffer[t][U0]);else J.deleteFramebuffer(I.__webglFramebuffer[t]);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer[t])}else{if(Array.isArray(I.__webglFramebuffer))for(let t=0;t<I.__webglFramebuffer.length;t++)J.deleteFramebuffer(I.__webglFramebuffer[t]);else J.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer);if(I.__webglMultisampledFramebuffer)J.deleteFramebuffer(I.__webglMultisampledFramebuffer);if(I.__webglColorRenderbuffer){for(let t=0;t<I.__webglColorRenderbuffer.length;t++)if(I.__webglColorRenderbuffer[t])J.deleteRenderbuffer(I.__webglColorRenderbuffer[t])}if(I.__webglDepthRenderbuffer)J.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let $0=A.textures;for(let t=0,U0=$0.length;t<U0;t++){let N0=Z.get($0[t]);if(N0.__webglTexture)J.deleteTexture(N0.__webglTexture),H.memory.textures--;Z.remove($0[t])}Z.remove(A)}let n=0;function i(){n=0}function O0(){return n}function R0(A){n=A}function r(){let A=n;if(A>=K.maxTextures)u0("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+K.maxTextures);return n+=1,A}function Z0(A){let I=[];return I.push(A.wrapS),I.push(A.wrapT),I.push(A.wrapR||0),I.push(A.magFilter),I.push(A.minFilter),I.push(A.anisotropy),I.push(A.internalFormat),I.push(A.format),I.push(A.type),I.push(A.generateMipmaps),I.push(A.mipmapsAutoUpdate),I.push(A.premultiplyAlpha),I.push(A.flipY),I.push(A.unpackAlignment),I.push(A.colorSpace),I.join()}function k0(A,I){let g=Z.get(A);if(A.isVideoTexture)m0(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&g.__version!==A.version){let $0=A.image;if($0===null)u0("WebGLRenderer: Texture marked for update but no image data found.");else if($0.complete===!1)u0("WebGLRenderer: Texture marked for update but image is incomplete");else{P0(g,A,I);return}}else if(A.isExternalTexture)g.__webglTexture=A.sourceTexture?A.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,g.__webglTexture,J.TEXTURE0+I)}function f0(A,I){let g=Z.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&g.__version!==A.version){P0(g,A,I);return}else if(A.isExternalTexture)g.__webglTexture=A.sourceTexture?A.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,g.__webglTexture,J.TEXTURE0+I)}function v0(A,I){let g=Z.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&g.__version!==A.version){P0(g,A,I);return}$.bindTexture(J.TEXTURE_3D,g.__webglTexture,J.TEXTURE0+I)}function I0(A,I){let g=Z.get(A);if(A.version>0&&g.__version!==A.version){C0(g,A,I);return}$.bindTexture(J.TEXTURE_CUBE_MAP,g.__webglTexture,J.TEXTURE0+I)}let XJ={[X6]:J.REPEAT,[jQ]:J.CLAMP_TO_EDGE,[oH]:J.MIRRORED_REPEAT},t0={[M9]:J.NEAREST,[vQ]:J.NEAREST_MIPMAP_NEAREST,[DZ]:J.NEAREST_MIPMAP_LINEAR,[k9]:J.LINEAR,[aH]:J.LINEAR_MIPMAP_NEAREST,[x8]:J.LINEAR_MIPMAP_LINEAR},p0={[WU]:J.NEVER,[ZK]:J.ALWAYS,[HU]:J.LESS,[QK]:J.LEQUAL,[UU]:J.EQUAL,[$K]:J.GEQUAL,[XU]:J.GREATER,[YU]:J.NOTEQUAL};function UJ(A,I){let{magFilter:g,minFilter:$0}=I;if(I.type===A9&&I.format!==G6&&I.format!==L8&&Q.has("OES_texture_float_linear")===!1){if(g!==M9||$0!==M9&&$0!==vQ)P9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");g=M9,$0=$0!==M9&&$0!==k9&&I.mipmaps.length>0?vQ:M9}if(J.texParameteri(A,J.TEXTURE_WRAP_S,XJ[I.wrapS]),J.texParameteri(A,J.TEXTURE_WRAP_T,XJ[I.wrapT]),A===J.TEXTURE_3D||A===J.TEXTURE_2D_ARRAY)J.texParameteri(A,J.TEXTURE_WRAP_R,XJ[I.wrapR]);if(J.texParameteri(A,J.TEXTURE_MAG_FILTER,t0[g]),J.texParameteri(A,J.TEXTURE_MIN_FILTER,t0[$0]),I.compareFunction)J.texParameteri(A,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(A,J.TEXTURE_COMPARE_FUNC,p0[I.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===M9)return;if(I.minFilter!==DZ&&I.minFilter!==x8)return;if(I.type===A9&&Q.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||Z.get(I).__currentAnisotropy){let t=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(A,t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,K.getMaxAnisotropy())),Z.get(I).__currentAnisotropy=I.anisotropy}}}function J0(A,I){let g=!1;if(A.__webglInit===void 0)A.__webglInit=!0,I.addEventListener("dispose",w),T(I);let $0=I.source,t=F.get($0);if(t===void 0)t={},F.set($0,t);let U0=Z0(I);if(U0!==A.__cacheKey){if(t[U0]===void 0)t[U0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,g=!0;t[U0].usedTimes++;let N0=t[A.__cacheKey];if(N0!==void 0){if(t[A.__cacheKey].usedTimes--,N0.usedTimes===0)p(I)}A.__cacheKey=U0,A.__webglTexture=t[U0].texture}return g}function H0(A,I,g){return Math.floor(Math.floor(A/g)/I)}function X0(A,I,g,$0){let U0=A.updateRanges;if(U0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,I.width,I.height,g,$0,I.data);else{U0.sort((x0,S)=>x0.start-S.start);let N0=0;for(let x0=1;x0<U0.length;x0++){let S=U0[N0],s=U0[x0],Q0=S.start+S.count,W0=H0(s.start,I.width,4),M0=H0(S.start,I.width,4);if(s.start<=Q0+1&&W0===M0&&H0(s.start+s.count-1,I.width,4)===W0)S.count=Math.max(S.count,s.start+s.count-S.start);else++N0,U0[N0]=s}U0.length=N0+1;let l=$.getParameter(J.UNPACK_ROW_LENGTH),o=$.getParameter(J.UNPACK_SKIP_PIXELS),G0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,I.width);for(let x0=0,S=U0.length;x0<S;x0++){let s=U0[x0],Q0=Math.floor(s.start/4),W0=Math.ceil(s.count/4),M0=Q0%I.width,B0=Math.floor(Q0/I.width),_0=W0,Y0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,M0),$.pixelStorei(J.UNPACK_SKIP_ROWS,B0),$.texSubImage2D(J.TEXTURE_2D,0,M0,B0,_0,1,g,$0,I.data)}A.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,l),$.pixelStorei(J.UNPACK_SKIP_PIXELS,o),$.pixelStorei(J.UNPACK_SKIP_ROWS,G0)}}function P0(A,I,g){let $0=J.TEXTURE_2D;if(I.isDataArrayTexture||I.isCompressedArrayTexture)$0=J.TEXTURE_2D_ARRAY;if(I.isData3DTexture)$0=J.TEXTURE_3D;let t=J0(A,I),U0=I.source;$.bindTexture($0,A.__webglTexture,J.TEXTURE0+g);let N0=Z.get(U0);if(U0.version!==N0.__version||t===!0){if($.activeTexture(J.TEXTURE0+g),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let Y0=HJ.getPrimaries(HJ.workingColorSpace),r0=I.colorSpace===B8?null:HJ.getPrimaries(I.colorSpace),w0=I.colorSpace===B8||Y0===r0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,w0)}$.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment);let o=L(I.image,!1,K.maxTextureSize);o=s0(I,o);let G0=W.convert(I.format,I.colorSpace),x0=W.convert(I.type),S=_(I.internalFormat,G0,x0,I.normalized,I.colorSpace,I.isVideoTexture);UJ($0,I);let s,Q0=I.mipmaps,W0=I.isVideoTexture!==!0,M0=N0.__version===void 0||t===!0,B0=U0.dataReady,_0=C(I,o);if(I.isDepthTexture){if(S=R(I.format===L8,I.type),M0)if(W0)$.texStorage2D(J.TEXTURE_2D,1,S,o.width,o.height);else $.texImage2D(J.TEXTURE_2D,0,S,o.width,o.height,0,G0,x0,null)}else if(I.isDataTexture)if(Q0.length>0){if(W0&&M0)$.texStorage2D(J.TEXTURE_2D,_0,S,Q0[0].width,Q0[0].height);for(let Y0=0,r0=Q0.length;Y0<r0;Y0++)if(s=Q0[Y0],W0){if(B0)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,s.width,s.height,G0,x0,s.data)}else $.texImage2D(J.TEXTURE_2D,Y0,S,s.width,s.height,0,G0,x0,s.data);I.generateMipmaps=!1}else if(W0){if(M0)$.texStorage2D(J.TEXTURE_2D,_0,S,o.width,o.height);if(B0)X0(I,o,G0,x0)}else $.texImage2D(J.TEXTURE_2D,0,S,o.width,o.height,0,G0,x0,o.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){if(W0&&M0)$.texStorage3D(J.TEXTURE_2D_ARRAY,_0,S,Q0[0].width,Q0[0].height,o.depth);for(let Y0=0,r0=Q0.length;Y0<r0;Y0++)if(s=Q0[Y0],I.format!==V8)if(G0!==null)if(W0){if(B0)if(I.layerUpdates.size>0){let w0=gK(s.width,s.height,I.format,I.type);for(let V0 of I.layerUpdates){let $J=s.data.subarray(V0*w0/s.data.BYTES_PER_ELEMENT,(V0+1)*w0/s.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,V0,s.width,s.height,1,G0,$J)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,0,s.width,s.height,o.depth,G0,s.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,Y0,S,s.width,s.height,o.depth,0,s.data,0,0);else u0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(W0){if(B0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,0,s.width,s.height,o.depth,G0,x0,s.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,Y0,S,s.width,s.height,o.depth,0,G0,x0,s.data);if(I.layerUpdates.size>0)I.clearLayerUpdates()}else{if(W0&&M0)$.texStorage2D(J.TEXTURE_2D,_0,S,Q0[0].width,Q0[0].height);for(let Y0=0,r0=Q0.length;Y0<r0;Y0++)if(s=Q0[Y0],I.format!==V8)if(G0!==null)if(W0){if(B0)$.compressedTexSubImage2D(J.TEXTURE_2D,Y0,0,0,s.width,s.height,G0,s.data)}else $.compressedTexImage2D(J.TEXTURE_2D,Y0,S,s.width,s.height,0,s.data);else u0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(W0){if(B0)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,s.width,s.height,G0,x0,s.data)}else $.texImage2D(J.TEXTURE_2D,Y0,S,s.width,s.height,0,G0,x0,s.data)}else if(I.isDataArrayTexture)if(W0){if(M0)$.texStorage3D(J.TEXTURE_2D_ARRAY,_0,S,o.width,o.height,o.depth);if(B0)if(I.layerUpdates.size>0){let Y0=gK(o.width,o.height,I.format,I.type);for(let r0 of I.layerUpdates){let w0=o.data.subarray(r0*Y0/o.data.BYTES_PER_ELEMENT,(r0+1)*Y0/o.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,r0,o.width,o.height,1,G0,x0,w0)}I.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,o.width,o.height,o.depth,G0,x0,o.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,S,o.width,o.height,o.depth,0,G0,x0,o.data);else if(I.isData3DTexture)if(W0){if(M0)$.texStorage3D(J.TEXTURE_3D,_0,S,o.width,o.height,o.depth);if(B0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,o.width,o.height,o.depth,G0,x0,o.data)}else $.texImage3D(J.TEXTURE_3D,0,S,o.width,o.height,o.depth,0,G0,x0,o.data);else if(I.isFramebufferTexture){if(M0)if(W0)$.texStorage2D(J.TEXTURE_2D,_0,S,o.width,o.height);else{let{width:Y0,height:r0}=o;for(let w0=0;w0<_0;w0++)$.texImage2D(J.TEXTURE_2D,w0,S,Y0,r0,0,G0,x0,null),Y0>>=1,r0>>=1}}else if(I.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let Y0=J.canvas;if(Y0.getAttribute("content")!=="drawable")Y0.setAttribute("content","drawable");if(!o.hasAttribute("drawable"))o.setAttribute("drawable","");if(o.parentNode!==Y0){Y0.appendChild(o),N.add(I),Y0.onpaint=($J)=>{let jJ=$J.changedElements;for(let z9 of N)if(jJ.includes(z9.image))z9.needsUpdate=!0},Y0.requestPaint();return}let r0;try{r0=Y0.getElementImageDefaultSize(o)}catch($J){if($J.name!=="InvalidStateError")throw $J;Y0.requestPaint();return}let w0=Math.ceil(r0.width),V0=Math.ceil(r0.height);if(w0===0||V0===0)return;if(M0||A.__width!==w0||A.__height!==V0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,w0,V0,0,J.RGBA,J.UNSIGNED_BYTE,null),A.__width=w0,A.__height=V0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,o,{width:w0,height:V0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(Q0.length>0){if(W0&&M0){let Y0=bJ(Q0[0]);$.texStorage2D(J.TEXTURE_2D,_0,S,Y0.width,Y0.height)}for(let Y0=0,r0=Q0.length;Y0<r0;Y0++)if(s=Q0[Y0],W0){if(B0)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,G0,x0,s)}else $.texImage2D(J.TEXTURE_2D,Y0,S,G0,x0,s);I.generateMipmaps=!1}else if(W0){if(M0){let Y0=bJ(o);$.texStorage2D(J.TEXTURE_2D,_0,S,Y0.width,Y0.height)}if(B0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,G0,x0,o)}else $.texImage2D(J.TEXTURE_2D,0,S,G0,x0,o);if(V(I)&&I.mipmapsAutoUpdate===!0)z($0);if(N0.__version=U0.version,I.onUpdate)I.onUpdate(I)}A.__version=I.version}function C0(A,I,g){if(I.image.length!==6)return;let $0=J0(A,I),t=I.source;$.bindTexture(J.TEXTURE_CUBE_MAP,A.__webglTexture,J.TEXTURE0+g);let U0=Z.get(t);if(t.version!==U0.__version||$0===!0){$.activeTexture(J.TEXTURE0+g);let N0=HJ.getPrimaries(HJ.workingColorSpace),l=I.colorSpace===B8?null:HJ.getPrimaries(I.colorSpace),o=I.colorSpace===B8||N0===l?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,o);let G0=I.isCompressedTexture||I.image[0].isCompressedTexture,x0=I.image[0]&&I.image[0].isDataTexture,S=[];for(let V0=0;V0<6;V0++){if(!G0&&!x0)S[V0]=L(I.image[V0],!0,K.maxCubemapSize);else S[V0]=x0?I.image[V0].image:I.image[V0];S[V0]=s0(I,S[V0])}let s=S[0],Q0=W.convert(I.format,I.colorSpace),W0=W.convert(I.type),M0=_(I.internalFormat,Q0,W0,I.normalized,I.colorSpace),B0=I.isVideoTexture!==!0,_0=U0.__version===void 0||$0===!0,Y0=t.dataReady,r0=C(I,s);UJ(J.TEXTURE_CUBE_MAP,I);let w0;if(I.isDepthTexture){if(M0=R(I.format===L8,I.type),_0)if(B0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,M0,s.width,s.height);else for(let V0=0;V0<6;V0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,M0,s.width,s.height,0,Q0,W0,null)}else if(G0){if(B0&&_0)$.texStorage2D(J.TEXTURE_CUBE_MAP,r0,M0,s.width,s.height);for(let V0=0;V0<6;V0++){w0=S[V0].mipmaps;for(let $J=0;$J<w0.length;$J++){let jJ=w0[$J];if(I.format!==V8)if(Q0!==null)if(B0){if(Y0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$J,0,0,jJ.width,jJ.height,Q0,jJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$J,M0,jJ.width,jJ.height,0,jJ.data);else u0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(B0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$J,0,0,jJ.width,jJ.height,Q0,W0,jJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$J,M0,jJ.width,jJ.height,0,Q0,W0,jJ.data)}}}else{if(w0=I.mipmaps,B0&&_0){if(w0.length>0)r0++;let V0=bJ(S[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,r0,M0,V0.width,V0.height)}for(let V0=0;V0<6;V0++)if(x0){if(B0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,0,0,S[V0].width,S[V0].height,Q0,W0,S[V0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,M0,S[V0].width,S[V0].height,0,Q0,W0,S[V0].data);for(let $J=0;$J<w0.length;$J++){let z9=w0[$J].image[V0].image;if(B0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$J+1,0,0,z9.width,z9.height,Q0,W0,z9.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$J+1,M0,z9.width,z9.height,0,Q0,W0,z9.data)}}else{if(B0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,0,0,Q0,W0,S[V0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,M0,Q0,W0,S[V0]);for(let $J=0;$J<w0.length;$J++){let jJ=w0[$J];if(B0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$J+1,0,0,Q0,W0,jJ.image[V0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$J+1,M0,Q0,W0,jJ.image[V0])}}}if(V(I)&&I.mipmapsAutoUpdate===!0)z(J.TEXTURE_CUBE_MAP);if(U0.__version=t.version,I.onUpdate)I.onUpdate(I)}A.__version=I.version}function y0(A,I,g,$0,t,U0){let N0=W.convert(g.format,g.colorSpace),l=W.convert(g.type),o=_(g.internalFormat,N0,l,g.normalized,g.colorSpace),G0=Z.get(I),x0=Z.get(g);if(x0.__renderTarget=I,!G0.__hasExternalTextures){let S=Math.max(1,I.width>>U0),s=Math.max(1,I.height>>U0);if(t===J.TEXTURE_3D||t===J.TEXTURE_2D_ARRAY)$.texImage3D(t,U0,o,S,s,I.depth,0,N0,l,null);else $.texImage2D(t,U0,o,S,s,0,N0,l,null)}if($.bindFramebuffer(J.FRAMEBUFFER,A),OJ(I))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,$0,t,x0.__webglTexture,0,E0(I));else if(t===J.TEXTURE_2D||t>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&t<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,$0,t,x0.__webglTexture,U0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function j0(A,I,g){if(J.bindRenderbuffer(J.RENDERBUFFER,A),I.depthBuffer){let $0=I.depthTexture,t=$0&&$0.isDepthTexture?$0.type:null,U0=R(I.stencilBuffer,t),N0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(OJ(I))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,E0(I),U0,I.width,I.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,E0(I),U0,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,U0,I.width,I.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,N0,J.RENDERBUFFER,A)}else{let $0=I.textures;for(let t=0;t<$0.length;t++){let U0=$0[t],N0=W.convert(U0.format,U0.colorSpace),l=W.convert(U0.type),o=_(U0.internalFormat,N0,l,U0.normalized,U0.colorSpace);if(OJ(I))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,E0(I),o,I.width,I.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,E0(I),o,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,o,I.width,I.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function ZJ(A,I,g){let $0=I.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,A),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let t=Z.get(I.depthTexture);t.__renderTarget=I;let U0=$0?I.depthTexture.image[0]:I.depthTexture.image;if(!t.__webglTexture||U0.width!==I.width||U0.height!==I.height)U0.width=I.width,U0.height=I.height,I.depthTexture.needsUpdate=!0;if($0)I0(I.depthTexture,0);else k0(I.depthTexture,0);let N0=t.__webglTexture,l=E0(I),o=$0?J.TEXTURE_CUBE_MAP_POSITIVE_X+g:J.TEXTURE_2D,G0=I.depthTexture.format===L8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(I.depthTexture.format===G6)if(OJ(I))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,G0,o,N0,0,l);else J.framebufferTexture2D(J.FRAMEBUFFER,G0,o,N0,0);else if(I.depthTexture.format===L8)if(OJ(I))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,G0,o,N0,0,l);else J.framebufferTexture2D(J.FRAMEBUFFER,G0,o,N0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function QJ(A){let I=Z.get(A),g=A.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==A.depthTexture){let $0=A.depthTexture;if(I.__depthDisposeCallback)I.__depthDisposeCallback();if($0){let t=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,$0.removeEventListener("dispose",t)};$0.addEventListener("dispose",t),I.__depthDisposeCallback=t}I.__boundDepthTexture=$0}if(A.depthTexture&&!I.__autoAllocateDepthBuffer)if(g)for(let $0=0;$0<6;$0++)ZJ(I.__webglFramebuffer[$0],A,$0);else if(A.texture.mipmaps.length>0)ZJ(I.__webglFramebuffer[0],A,0);else ZJ(I.__webglFramebuffer,A,0);else if(g){I.__webglDepthbuffer=[];for(let $0=0;$0<6;$0++)if($.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer[$0]),I.__webglDepthbuffer[$0]===void 0)I.__webglDepthbuffer[$0]=J.createRenderbuffer(),j0(I.__webglDepthbuffer[$0],A,!1);else{let t=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,U0=I.__webglDepthbuffer[$0];J.bindRenderbuffer(J.RENDERBUFFER,U0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,U0)}}else{if(A.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer);if(I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=J.createRenderbuffer(),j0(I.__webglDepthbuffer,A,!1);else{let t=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,U0=I.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,U0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,U0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function qJ(A,I,g){let $0=Z.get(A);if(I!==void 0)y0($0.__webglFramebuffer,A,A.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(g!==void 0)QJ(A)}function v(A){let I=A.texture,g=Z.get(A),$0=Z.get(I);A.addEventListener("dispose",h),T(A);let t=A.textures,U0=A.isWebGLCubeRenderTarget===!0,N0=t.length>1;if(!N0){if($0.__webglTexture===void 0)$0.__webglTexture=J.createTexture();$0.__version=I.version,H.memory.textures++}if(U0){g.__webglFramebuffer=[];for(let l=0;l<6;l++)if(I.mipmaps.length>0){g.__webglFramebuffer[l]=[];for(let o=0;o<I.mipmaps.length;o++)g.__webglFramebuffer[l][o]=J.createFramebuffer()}else g.__webglFramebuffer[l]=J.createFramebuffer()}else{if(I.mipmaps.length>0){g.__webglFramebuffer=[];for(let l=0;l<I.mipmaps.length;l++)g.__webglFramebuffer[l]=J.createFramebuffer()}else g.__webglFramebuffer=J.createFramebuffer();if(N0)for(let l=0,o=t.length;l<o;l++){let G0=Z.get(t[l]);if(G0.__webglTexture===void 0)G0.__webglTexture=J.createTexture(),H.memory.textures++}if(A.samples>0&&OJ(A)===!1){g.__webglMultisampledFramebuffer=J.createFramebuffer(),g.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let l=0;l<t.length;l++){let o=t[l];g.__webglColorRenderbuffer[l]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,g.__webglColorRenderbuffer[l]);let G0=W.convert(o.format,o.colorSpace),x0=W.convert(o.type),S=_(o.internalFormat,G0,x0,o.normalized,o.colorSpace,A.isXRRenderTarget===!0),s=E0(A);J.renderbufferStorageMultisample(J.RENDERBUFFER,s,S,A.width,A.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+l,J.RENDERBUFFER,g.__webglColorRenderbuffer[l])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),A.depthBuffer)g.__webglDepthRenderbuffer=J.createRenderbuffer(),j0(g.__webglDepthRenderbuffer,A,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(U0){$.bindTexture(J.TEXTURE_CUBE_MAP,$0.__webglTexture),UJ(J.TEXTURE_CUBE_MAP,I);for(let l=0;l<6;l++)if(I.mipmaps.length>0)for(let o=0;o<I.mipmaps.length;o++)y0(g.__webglFramebuffer[l][o],A,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+l,o);else y0(g.__webglFramebuffer[l],A,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+l,0);if(V(I))z(J.TEXTURE_CUBE_MAP);else if(I.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,I.mipmaps.length-1);$.unbindTexture()}else if(N0){for(let l=0,o=t.length;l<o;l++){let G0=t[l],x0=Z.get(G0),S=J.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)S=A.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(S,x0.__webglTexture),UJ(S,G0),y0(g.__webglFramebuffer,A,G0,J.COLOR_ATTACHMENT0+l,S,0),V(G0))z(S)}$.unbindTexture()}else{let l=J.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)l=A.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(l,$0.__webglTexture),UJ(l,I),I.mipmaps.length>0)for(let o=0;o<I.mipmaps.length;o++)y0(g.__webglFramebuffer[o],A,I,J.COLOR_ATTACHMENT0,l,o);else y0(g.__webglFramebuffer,A,I,J.COLOR_ATTACHMENT0,l,0);if(V(I))z(l);else if(I.mipmaps.length>0)J.texParameteri(l,J.TEXTURE_MAX_LEVEL,I.mipmaps.length-1);$.unbindTexture()}if(A.depthBuffer)QJ(A)}function xJ(A){let I=A.textures;for(let g=0,$0=I.length;g<$0;g++){let t=I[g];if(V(t)&&t.mipmapsAutoUpdate===!0){let U0=k(A),N0=Z.get(t).__webglTexture;$.bindTexture(U0,N0),z(U0),$.unbindTexture()}}}let a0=[];function wJ(A){if(A.samples>0){if(OJ(A)===!1){let{textures:I,width:g,height:$0}=A,t=J.COLOR_BUFFER_BIT,U0=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,N0=Z.get(A),l=I.length>1;if(l)for(let G0=0;G0<I.length;G0++)$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,N0.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglFramebuffer);for(let G0=0;G0<I.length;G0++){if(A.resolveDepthBuffer){if(A.depthBuffer)t|=J.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)t|=J.STENCIL_BUFFER_BIT}if(l){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,N0.__webglColorRenderbuffer[G0]);let x0=Z.get(I[G0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,x0,0)}if(J.blitFramebuffer(0,0,g,$0,0,0,g,$0,t,J.NEAREST),X===!0){if(a0.length=0,a0.push(J.COLOR_ATTACHMENT0+G0),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)a0.push(U0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,a0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),l)for(let G0=0;G0<I.length;G0++){$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.RENDERBUFFER,N0.__webglColorRenderbuffer[G0]);let x0=Z.get(I[G0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.TEXTURE_2D,x0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&X){let I=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[I])}}}function E0(A){return Math.min(K.maxSamples,A.samples)}function OJ(A){let I=Z.get(A);return A.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function m0(A){let I=H.render.frame;if(E.get(A)!==I)E.set(A,I),A.update()}function s0(A,I){let{colorSpace:g,format:$0,type:t}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return I;if(g!==eZ&&g!==B8)if(HJ.getTransfer(g)===LJ){if($0!==V8||t!==d9)u0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else d0("WebGLTextures: Unsupported texture color space:",g);return I}function bJ(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)Y.width=A.naturalWidth||A.width,Y.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)Y.width=A.displayWidth,Y.height=A.displayHeight;else Y.width=A.width,Y.height=A.height;return Y}this.allocateTextureUnit=r,this.resetTextureUnits=i,this.getTextureUnits=O0,this.setTextureUnits=R0,this.setTexture2D=k0,this.setTexture2DArray=f0,this.setTexture3D=v0,this.setTextureCube=I0,this.rebindTextures=qJ,this.setupRenderTarget=v,this.updateRenderTargetMipmap=xJ,this.updateMultisampleRenderTarget=wJ,this.setupDepthRenderbuffer=QJ,this.setupFrameBufferTexture=y0,this.useMultisampledRTT=OJ,this.dispose=c}function Iq(J,Q){function $(Z,K=B8){let W,H=HJ.getTransfer(K);if(Z===d9)return J.UNSIGNED_BYTE;if(Z===RZ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===MZ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===eH)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===JU)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===rH)return J.BYTE;if(Z===tH)return J.SHORT;if(Z===P7)return J.UNSIGNED_SHORT;if(Z===OZ)return J.INT;if(Z===b8)return J.UNSIGNED_INT;if(Z===A9)return J.FLOAT;if(Z===T9)return J.HALF_FLOAT;if(Z===QU)return J.ALPHA;if(Z===$U)return J.RGB;if(Z===V8)return J.RGBA;if(Z===G6)return J.DEPTH_COMPONENT;if(Z===L8)return J.DEPTH_STENCIL;if(Z===ZU)return J.RED;if(Z===VZ)return J.RED_INTEGER;if(Z===E6)return J.RG;if(Z===LZ)return J.RG_INTEGER;if(Z===BZ)return J.RGBA_INTEGER;if(Z===fQ||Z===yQ||Z===xQ||Z===bQ)if(H===LJ)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(Z===fQ)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===yQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===xQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===bQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(Z===fQ)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===yQ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===xQ)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===bQ)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===zZ||Z===IZ||Z===PZ||Z===CZ)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(Z===zZ)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===IZ)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===PZ)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===CZ)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===_Z||Z===kZ||Z===AZ||Z===TZ||Z===SZ||Z===hQ||Z===wZ)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(Z===_Z||Z===kZ)return H===LJ?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(Z===AZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(Z===TZ)return W.COMPRESSED_R11_EAC;if(Z===SZ)return W.COMPRESSED_SIGNED_R11_EAC;if(Z===hQ)return W.COMPRESSED_RG11_EAC;if(Z===wZ)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===jZ||Z===vZ||Z===fZ||Z===yZ||Z===xZ||Z===bZ||Z===hZ||Z===gZ||Z===pZ||Z===mZ||Z===dZ||Z===uZ||Z===lZ||Z===cZ)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(Z===jZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===vZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===fZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===yZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===xZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===bZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===hZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===gZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===pZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===mZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===dZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===uZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===lZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===cZ)return H===LJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===nZ||Z===sZ||Z===iZ)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(Z===nZ)return H===LJ?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===sZ)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===iZ)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===oZ||Z===aZ||Z===gQ||Z===rZ)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(Z===oZ)return W.COMPRESSED_RED_RGTC1_EXT;if(Z===aZ)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===gQ)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===rZ)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===Y6)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var Pq=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cq=`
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

}`;class NX{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new cQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new u9({vertexShader:Pq,fragmentShader:Cq,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new fJ(new oJ(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class FX extends z8{constructor(J,Q){super();let $=this,Z=null,K=1,W=null,H="local-floor",U=1,X=null,Y=null,E=null,N=null,G=null,F=null,q=typeof XRWebGLBinding<"u",M=new NX,D={},O=Q.getContextAttributes(),L=null,V=null,z=[],k=[],_=new K0,R=null,C=null,T=new lJ;T.viewport=new zJ;let f=new lJ;f.viewport=new zJ;let w=[T,f],h=new xK,y=null,x=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(r){let Z0=z[r];if(Z0===void 0)Z0=new A7,z[r]=Z0;return Z0.getTargetRaySpace()},this.getControllerGrip=function(r){let Z0=z[r];if(Z0===void 0)Z0=new A7,z[r]=Z0;return Z0.getGripSpace()},this.getHand=function(r){let Z0=z[r];if(Z0===void 0)Z0=new A7,z[r]=Z0;return Z0.getHandSpace()};function c(r){let Z0=k.indexOf(r.inputSource);if(Z0===-1)return;let k0=z[Z0];if(k0!==void 0)k0.update(r.inputSource,r.frame,X||W),k0.dispatchEvent({type:r.type,data:r.inputSource})}function a(){Z.removeEventListener("select",c),Z.removeEventListener("selectstart",c),Z.removeEventListener("selectend",c),Z.removeEventListener("squeeze",c),Z.removeEventListener("squeezestart",c),Z.removeEventListener("squeezeend",c),Z.removeEventListener("end",a),Z.removeEventListener("inputsourceschange",p);for(let r=0;r<z.length;r++){let Z0=k[r];if(Z0===null)continue;k[r]=null,z[r].disconnect(Z0)}y=null,x=null,M.reset();for(let r in D)delete D[r];if(J.setRenderTarget(L),G=null,N=null,E=null,Z=null,V=null,R0.stop(),$.isPresenting=!1,J.setPixelRatio(R),J.setSize(_.width,_.height,!1),C!==null){let r=C.camera;r.fov=C.fov,r.zoom=C.zoom,r.updateProjectionMatrix(),C=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(r){if(K=r,$.isPresenting===!0)u0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(r){if(H=r,$.isPresenting===!0)u0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||W},this.setReferenceSpace=function(r){X=r},this.getBaseLayer=function(){return N!==null?N:G},this.getBinding=function(){if(E===null&&q)E=new XRWebGLBinding(Z,Q);return E},this.getFrame=function(){return F},this.getSession=function(){return Z},this.setSession=async function(r){if(Z=r,Z!==null){if(L=J.getRenderTarget(),Z.addEventListener("select",c),Z.addEventListener("selectstart",c),Z.addEventListener("selectend",c),Z.addEventListener("squeeze",c),Z.addEventListener("squeezestart",c),Z.addEventListener("squeezeend",c),Z.addEventListener("end",a),Z.addEventListener("inputsourceschange",p),O.xrCompatible!==!0)await Q.makeXRCompatible();if(R=J.getPixelRatio(),J.getSize(_),!(q&&("createProjectionLayer"in XRWebGLBinding.prototype))){let k0={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:K};G=new XRWebGLLayer(Z,Q,k0),Z.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),V=new E9(G.framebufferWidth,G.framebufferHeight,{format:V8,type:d9,colorSpace:J.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let k0=null,f0=null,v0=null;if(O.depth)v0=O.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,k0=O.stencil?L8:G6,f0=O.stencil?Y6:b8;let I0={colorFormat:Q.RGBA8,depthFormat:v0,scaleFactor:K};E=this.getBinding(),N=E.createProjectionLayer(I0),Z.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),V=new E9(N.textureWidth,N.textureHeight,{format:V8,type:d9,depthTexture:new h8(N.textureWidth,N.textureHeight,f0,void 0,void 0,void 0,void 0,void 0,void 0,k0),stencilBuffer:O.stencil,colorSpace:J.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}V.isXRRenderTarget=!0,this.setFoveation(U),X=null,W=await Z.requestReferenceSpace(H),R0.setContext(Z),R0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function p(r){for(let Z0=0;Z0<r.removed.length;Z0++){let k0=r.removed[Z0],f0=k.indexOf(k0);if(f0>=0)k[f0]=null,z[f0].disconnect(k0)}for(let Z0=0;Z0<r.added.length;Z0++){let k0=r.added[Z0],f0=k.indexOf(k0);if(f0===-1){for(let I0=0;I0<z.length;I0++)if(I0>=k.length){k.push(k0),f0=I0;break}else if(k[I0]===null){k[I0]=k0,f0=I0;break}if(f0===-1)break}let v0=z[f0];if(v0)v0.connect(k0)}}function e(r,Z0){if(Z0===null)r.matrixWorld.copy(r.matrix);else r.matrixWorld.multiplyMatrices(Z0.matrixWorld,r.matrix);r.matrixWorldInverse.copy(r.matrixWorld).invert()}this.updateCamera=function(r){if(Z===null)return;let{near:Z0,far:k0}=r;if(M.texture!==null){if(M.depthNear>0)Z0=M.depthNear;if(M.depthFar>0)k0=M.depthFar}if(h.near=f.near=T.near=Z0,h.far=f.far=T.far=k0,y!==h.near||x!==h.far)Z.updateRenderState({depthNear:h.near,depthFar:h.far}),y=h.near,x=h.far;h.layers.mask=r.layers.mask|6,T.layers.mask=h.layers.mask&-5,f.layers.mask=h.layers.mask&-3;let f0=r.parent,v0=h.cameras;e(h,f0);for(let I0=0;I0<v0.length;I0++)e(v0[I0],f0);if(h.projectionMatrix.copy(T.projectionMatrix),h.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&r.isPerspectiveCamera)C={camera:r,fov:r.fov,zoom:r.zoom};n(r,h,f0)};function n(r,Z0,k0){if(k0===null)r.matrix.copy(Z0.matrixWorld);else r.matrix.copy(k0.matrixWorld),r.matrix.invert(),r.matrix.multiply(Z0.matrixWorld);if(r.matrix.decompose(r.position,r.quaternion,r.scale),r.updateMatrixWorld(!0),r.projectionMatrix.copy(Z0.projectionMatrix),r.projectionMatrixInverse.copy(Z0.projectionMatrixInverse),r.isPerspectiveCamera)r.fov=Z6*2*Math.atan(1/r.projectionMatrix.elements[5]),r.zoom=1}this.getCamera=function(){return h},this.getFoveation=function(){if(N===null&&G===null)return;return U},this.setFoveation=function(r){if(U=r,N!==null)N.fixedFoveation=r;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=r},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(h)},this.getCameraTexture=function(r){return D[r]};let i=null;function O0(r,Z0){if(Y=Z0.getViewerPose(X||W),F=Z0,Y!==null){let k0=Y.views;if(G!==null)J.setRenderTargetFramebuffer(V,G.framebuffer),J.setRenderTarget(V);let f0=!1;if(k0.length!==h.cameras.length)h.cameras.length=0,f0=!0;for(let t0=0;t0<k0.length;t0++){let p0=k0[t0],UJ=null;if(G!==null)UJ=G.getViewport(p0);else{let H0=E.getViewSubImage(N,p0);if(UJ=H0.viewport,t0===0)J.setRenderTargetTextures(V,H0.colorTexture,H0.depthStencilTexture),J.setRenderTarget(V)}let J0=w[t0];if(J0===void 0)J0=new lJ,J0.layers.enable(t0),J0.viewport=new zJ,w[t0]=J0;if(J0.matrix.fromArray(p0.transform.matrix),J0.matrix.decompose(J0.position,J0.quaternion,J0.scale),J0.projectionMatrix.fromArray(p0.projectionMatrix),J0.projectionMatrixInverse.copy(J0.projectionMatrix).invert(),J0.viewport.set(UJ.x,UJ.y,UJ.width,UJ.height),t0===0)h.matrix.copy(J0.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale);if(f0===!0)h.cameras.push(J0)}let v0=Z.enabledFeatures;if(v0&&v0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&q){E=$.getBinding();let t0=E.getDepthInformation(k0[0]);if(t0&&t0.isValid&&t0.texture)M.init(t0,Z.renderState)}if(v0&&v0.includes("camera-access")&&q){J.state.unbindTexture(),E=$.getBinding();for(let t0=0;t0<k0.length;t0++){let p0=k0[t0].camera;if(p0){let UJ=D[p0];if(!UJ)UJ=new cQ,D[p0]=UJ;let J0=E.getCameraImage(p0);UJ.sourceTexture=J0}}}}for(let k0=0;k0<z.length;k0++){let f0=k[k0],v0=z[k0];if(f0!==null&&v0!==void 0)v0.update(f0,Z0,X||W)}if(i)i(r,Z0);if(Z0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:Z0});F=null}let R0=new aU;R0.setAnimationLoop(O0),this.setAnimationLoop=function(r){i=r},this.dispose=function(){}}}var _q=new VJ,qX=new i0;qX.set(-1,0,0,0,1,0,0,0,1);function kq(J,Q){function $(D,O){if(D.matrixAutoUpdate===!0)D.updateMatrix();O.value.copy(D.matrix)}function Z(D,O){if(O.color.getRGB(D.fogColor.value,BK(J)),O.isFog)D.fogNear.value=O.near,D.fogFar.value=O.far;else if(O.isFogExp2)D.fogDensity.value=O.density}function K(D,O,L,V,z){if(O.isNodeMaterial)O.uniformsNeedUpdate=!1;else if(O.isMeshBasicMaterial)W(D,O);else if(O.isMeshLambertMaterial){if(W(D,O),O.envMap)D.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshToonMaterial)W(D,O),N(D,O);else if(O.isMeshPhongMaterial){if(W(D,O),E(D,O),O.envMap)D.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshStandardMaterial){if(W(D,O),G(D,O),O.isMeshPhysicalMaterial)F(D,O,z)}else if(O.isMeshMatcapMaterial)W(D,O),q(D,O);else if(O.isMeshDepthMaterial)W(D,O);else if(O.isMeshDistanceMaterial)W(D,O),M(D,O);else if(O.isMeshNormalMaterial)W(D,O);else if(O.isLineBasicMaterial){if(H(D,O),O.isLineDashedMaterial)U(D,O)}else if(O.isPointsMaterial)X(D,O,L,V);else if(O.isSpriteMaterial)Y(D,O);else if(O.isShadowMaterial)D.color.value.copy(O.color),D.opacity.value=O.opacity;else if(O.isShaderMaterial)O.uniformsNeedUpdate=!1}function W(D,O){if(D.opacity.value=O.opacity,O.color)D.diffuse.value.copy(O.color);if(O.emissive)D.emissive.value.copy(O.emissive).multiplyScalar(O.emissiveIntensity);if(O.map)D.map.value=O.map,$(O.map,D.mapTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,$(O.alphaMap,D.alphaMapTransform);if(O.bumpMap){if(D.bumpMap.value=O.bumpMap,$(O.bumpMap,D.bumpMapTransform),D.bumpScale.value=O.bumpScale,O.side===Q9)D.bumpScale.value*=-1}if(O.normalMap){if(D.normalMap.value=O.normalMap,$(O.normalMap,D.normalMapTransform),D.normalScale.value.copy(O.normalScale),O.side===Q9)D.normalScale.value.negate()}if(O.displacementMap)D.displacementMap.value=O.displacementMap,$(O.displacementMap,D.displacementMapTransform),D.displacementScale.value=O.displacementScale,D.displacementBias.value=O.displacementBias;if(O.emissiveMap)D.emissiveMap.value=O.emissiveMap,$(O.emissiveMap,D.emissiveMapTransform);if(O.specularMap)D.specularMap.value=O.specularMap,$(O.specularMap,D.specularMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest;let L=Q.get(O),V=L.envMap,z=L.envMapRotation;if(V){if(D.envMap.value=V,D.envMapRotation.value.setFromMatrix4(_q.makeRotationFromEuler(z)).transpose(),V.isCubeTexture&&V.isRenderTargetTexture===!1)D.envMapRotation.value.premultiply(qX);D.reflectivity.value=O.reflectivity,D.ior.value=O.ior,D.refractionRatio.value=O.refractionRatio}if(O.lightMap)D.lightMap.value=O.lightMap,D.lightMapIntensity.value=O.lightMapIntensity,$(O.lightMap,D.lightMapTransform);if(O.aoMap)D.aoMap.value=O.aoMap,D.aoMapIntensity.value=O.aoMapIntensity,$(O.aoMap,D.aoMapTransform)}function H(D,O){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,O.map)D.map.value=O.map,$(O.map,D.mapTransform)}function U(D,O){D.dashSize.value=O.dashSize,D.totalSize.value=O.dashSize+O.gapSize,D.scale.value=O.scale}function X(D,O,L,V){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,D.size.value=O.size*L,D.scale.value=V*0.5,O.map)D.map.value=O.map,$(O.map,D.uvTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,$(O.alphaMap,D.alphaMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest}function Y(D,O){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,D.rotation.value=O.rotation,O.map)D.map.value=O.map,$(O.map,D.mapTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,$(O.alphaMap,D.alphaMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest}function E(D,O){D.specular.value.copy(O.specular),D.shininess.value=Math.max(O.shininess,0.0001)}function N(D,O){if(O.gradientMap)D.gradientMap.value=O.gradientMap}function G(D,O){if(D.metalness.value=O.metalness,O.metalnessMap)D.metalnessMap.value=O.metalnessMap,$(O.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=O.roughness,O.roughnessMap)D.roughnessMap.value=O.roughnessMap,$(O.roughnessMap,D.roughnessMapTransform);if(O.envMap)D.envMapIntensity.value=O.envMapIntensity}function F(D,O,L){if(D.ior.value=O.ior,O.diffuseRoughness>0){if(D.diffuseRoughness.value=O.diffuseRoughness,O.diffuseRoughnessMap)D.diffuseRoughnessMap.value=O.diffuseRoughnessMap,$(O.diffuseRoughnessMap,D.diffuseRoughnessMapTransform)}if(O.sheen>0){if(D.sheenColor.value.copy(O.sheenColor).multiplyScalar(O.sheen),D.sheenRoughness.value=O.sheenRoughness,O.sheenColorMap)D.sheenColorMap.value=O.sheenColorMap,$(O.sheenColorMap,D.sheenColorMapTransform);if(O.sheenRoughnessMap)D.sheenRoughnessMap.value=O.sheenRoughnessMap,$(O.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(O.clearcoat>0){if(D.clearcoat.value=O.clearcoat,D.clearcoatRoughness.value=O.clearcoatRoughness,O.clearcoatMap)D.clearcoatMap.value=O.clearcoatMap,$(O.clearcoatMap,D.clearcoatMapTransform);if(O.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=O.clearcoatRoughnessMap,$(O.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(O.clearcoatNormalMap){if(D.clearcoatNormalMap.value=O.clearcoatNormalMap,$(O.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(O.clearcoatNormalScale),O.side===Q9)D.clearcoatNormalScale.value.negate()}}if(O.dispersion>0)D.dispersion.value=O.dispersion;if(O.retroreflectivity>0)D.retroreflectivity.value=O.retroreflectivity;if(O.iridescence>0){if(D.iridescence.value=O.iridescence,D.iridescenceIOR.value=O.iridescenceIOR,D.iridescenceThicknessMinimum.value=O.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=O.iridescenceThicknessMaximum,O.iridescenceMap)D.iridescenceMap.value=O.iridescenceMap,$(O.iridescenceMap,D.iridescenceMapTransform);if(O.iridescenceThicknessMap)D.iridescenceThicknessMap.value=O.iridescenceThicknessMap,$(O.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(O.transmission>0){if(D.transmission.value=O.transmission,D.transmissionSamplerMap.value=L.texture,D.transmissionSamplerSize.value.set(L.width,L.height),O.transmissionMap)D.transmissionMap.value=O.transmissionMap,$(O.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=O.thickness,O.thicknessMap)D.thicknessMap.value=O.thicknessMap,$(O.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=O.attenuationDistance,D.attenuationColor.value.copy(O.attenuationColor)}if(O.anisotropy>0){if(D.anisotropyVector.value.set(O.anisotropy*Math.cos(O.anisotropyRotation),O.anisotropy*Math.sin(O.anisotropyRotation)),O.anisotropyMap)D.anisotropyMap.value=O.anisotropyMap,$(O.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=O.specularIntensity,D.specularColor.value.copy(O.specularColor),O.specularColorMap)D.specularColorMap.value=O.specularColorMap,$(O.specularColorMap,D.specularColorMapTransform);if(O.specularIntensityMap)D.specularIntensityMap.value=O.specularIntensityMap,$(O.specularIntensityMap,D.specularIntensityMapTransform)}function q(D,O){if(O.matcap)D.matcap.value=O.matcap}function M(D,O){let L=Q.get(O).light;D.referencePosition.value.setFromMatrixPosition(L.matrixWorld),D.nearDistance.value=L.shadow.camera.near,D.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function Aq(J,Q,$,Z){let K={},W={};function H(L,V){let z=V.program;Z.uniformBlockBinding(L,z,K[L.id])}function U(L,V){let z=K[L.id];if(z===void 0)q(L),z=X(L),K[L.id]=z,L.addEventListener("dispose",D);let k=V.program;Z.updateUBOMapping(L,k);let _=Q.render.frame;if(W[L.id]!==_)Y(L),W[L.id]=_}function X(L){let V=J.createBuffer(),z=L.__size,k=L.usage;return J.bindBuffer(J.UNIFORM_BUFFER,V),J.bufferData(J.UNIFORM_BUFFER,z,k),J.bindBuffer(J.UNIFORM_BUFFER,null),V}function Y(L){let V=K[L.id],z=L.uniforms,k=L.__cache;J.bindBuffer(J.UNIFORM_BUFFER,V);for(let _=0,R=z.length;_<R;_++){let C=z[_];if(Array.isArray(C))for(let T=0,f=C.length;T<f;T++)E(C[T],_,T,k);else E(C,_,0,k)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function E(L,V,z,k){if(G(L,V,z,k)===!0){let{__offset:_,value:R}=L;if(Array.isArray(R)){let C=0;for(let T=0;T<R.length;T++){let f=R[T],w=M(f,!0);N(f,L.__data,C),C+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else N(R,L.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,_,L.__data)}}function N(L,V,z){if(typeof L==="number"||typeof L==="boolean")V[z]=L;else if(L.isMatrix3)V[z]=L.elements[0],V[z+1]=L.elements[1],V[z+2]=L.elements[2],V[z+3]=0,V[z+4]=L.elements[3],V[z+5]=L.elements[4],V[z+6]=L.elements[5],V[z+7]=0,V[z+8]=L.elements[6],V[z+9]=L.elements[7],V[z+10]=L.elements[8],V[z+11]=0;else if(ArrayBuffer.isView(L))V.set(L.subarray(0,V.length-z),z);else L.toArray(V,z)}function G(L,V,z,k){let _=L.value,R=V+"_"+z;if(Array.isArray(_)){if(k[R]===void 0)k[R]=[];let C=k[R],T=!1;for(let f=0;f<_.length;f++)if(F(_[f],C,f)===!0)T=!0;return T}return F(_,k,R)}function F(L,V,z){if(V[z]===void 0){if(typeof L==="number"||typeof L==="boolean")V[z]=L;else if(ArrayBuffer.isView(L))V[z]=L.slice();else V[z]=L.clone();return!0}else{let k=V[z];if(typeof L==="number"||typeof L==="boolean"){if(k!==L)return V[z]=L,!0}else if(ArrayBuffer.isView(L))return!0;else if(k.equals(L)===!1)return k.copy(L),!0}return!1}function q(L){let V=L.uniforms,z=0,k=16;for(let R=0,C=V.length;R<C;R++){let T=Array.isArray(V[R])?V[R]:[V[R]];for(let f=0,w=T.length;f<w;f++){let h=T[f],y=Array.isArray(h.value)?h.value:[h.value],x=Array.isArray(V[R])||Array.isArray(h.value),c=z;for(let p=0,e=y.length;p<e;p++){let n=y[p],i=M(n,x),O0=z%k,R0=O0%i.boundary,r=O0+R0;if(z+=R0,r!==0&&k-r<i.storage)z+=k-r;if(p===0)c=z;z+=i.storage}let a=h.type==="int"?Int32Array:h.type==="uint"?Uint32Array:Float32Array;h.__data=new a((z-c)/Float32Array.BYTES_PER_ELEMENT),h.__offset=c}}let _=z%k;if(_>0)z+=k-_;return L.__size=z,L.__cache={},this}function M(L,V){let z={boundary:0,storage:0};if(typeof L==="number"||typeof L==="boolean")z.boundary=4,z.storage=4;else if(L.isVector2)z.boundary=8,z.storage=8;else if(L.isVector3||L.isColor)z.boundary=16,z.storage=12;else if(L.isVector4)z.boundary=16,z.storage=16;else if(L.isMatrix3)z.boundary=16,z.storage=48;else if(L.isMatrix4)z.boundary=16,z.storage=64;else if(L.isTexture)u0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(L))z.boundary=16,z.storage=L.byteLength;else u0("WebGLRenderer: Unsupported uniform value type.",L);if(V===!0)z.boundary=16,z.storage=Math.ceil(z.storage/16)*16;return z}function D(L){let V=L.target;V.removeEventListener("dispose",D),J.deleteBuffer(K[V.id]),delete K[V.id],delete W[V.id]}function O(){for(let L in K)J.deleteBuffer(K[L]);K={},W={}}return{bind:H,update:U,dispose:O}}var Tq=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),K8=null;function Sq(){if(K8===null)K8=new FK(Tq,16,16,E6,T9),K8.name="DFG_LUT",K8.minFilter=k9,K8.magFilter=k9,K8.wrapS=jQ,K8.wrapT=jQ,K8.generateMipmaps=!1,K8.needsUpdate=!0;return K8}class lK{constructor(J={}){let{canvas:Q=GU(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:W=!1,antialias:H=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:X=!1,powerPreference:Y="default",failIfMajorPerformanceCaveat:E=!1,reversedDepthBuffer:N=!1,outputBufferType:G=d9}=J;this.isWebGLRenderer=!0;let F;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=$.getContextAttributes().alpha}else F=W;let q=G,M=new Set([BZ,LZ,VZ]),D=new Set([d9,b8,P7,Y6,RZ,MZ]),O=new Uint32Array(4),L=new Int32Array(4),V={textures:[],min:[],max:[],resolution:[],intensity:[]},z=null,k=null,_=[],R=[],C=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=J8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,f=!1,w=null,h=null,y=null,x=null;this._outputColorSpace=N6;let c=0,a=0,p=null,e=-1,n=null,i=new zJ,O0=new zJ,R0=null,r=new c0(0),Z0=0,k0=Q.width,f0=Q.height,v0=1,I0=null,XJ=null,t0=new zJ(0,0,k0,f0),p0=new zJ(0,0,k0,f0),UJ=!1,J0=new K6,H0=new dQ,X0=!1,P0=!1,C0=new VJ,y0=new b,j0=new zJ,ZJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},QJ=!1;function qJ(){return p===null?v0:1}let v=$;function xJ(P,j){return Q.getContext(P,j)}let a0,wJ,E0,OJ,m0,s0,bJ,A,I,g,$0,t,U0,N0,l,o,G0,x0,S,s,Q0,W0,M0;try{let P={alpha:!0,depth:Z,stencil:K,antialias:H,premultipliedAlpha:U,preserveDrawingBuffer:X,powerPreference:Y,failIfMajorPerformanceCaveat:E};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${RH}`);if(Q.addEventListener("webglcontextlost",Y0,!1),Q.addEventListener("webglcontextrestored",r0,!1),Q.addEventListener("webglcontextcreationerror",w0,!1),v===null){if(v=xJ("webgl2",P),v===null)if(xJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}B0()}catch(P){throw Q.removeEventListener("webglcontextlost",Y0,!1),Q.removeEventListener("webglcontextrestored",r0,!1),Q.removeEventListener("webglcontextcreationerror",w0,!1),d0("WebGLRenderer: "+P.message),P}function B0(){if(a0=new mN(v),a0.init(),Q0=new Iq(v,a0),wJ=new SN(v,a0,J,Q0),E0=new Bq(v,a0),wJ.reversedDepthBuffer&&N)E0.buffers.depth.setReversed(!0);h=v.createFramebuffer(),y=v.createFramebuffer(),x=v.createFramebuffer(),OJ=new lN(v),m0=new Uq,s0=new zq(v,a0,E0,m0,wJ,Q0,OJ),bJ=new pN(T),A=new uG(v),W0=new AN(v,A),I=new dN(v,A,OJ,W0),g=new nN(v,I,A,W0,OJ),x0=new cN(v,wJ,s0),l=new wN(m0),$0=new Hq(T,bJ,a0,wJ,W0,l),t=new kq(T,m0),U0=new Yq,N0=new Dq(a0),G0=new kN(T,bJ,E0,g,F,U),o=new Lq(T,g,wJ),M0=new Aq(v,OJ,wJ,E0),S=new TN(v,a0,OJ),s=new uN(v,a0,OJ),OJ.programs=$0.programs,T.capabilities=wJ,T.extensions=a0,T.properties=m0,T.renderLists=U0,T.shadowMap=o,T.state=E0,T.info=OJ}if(q!==d9)C=new iN(q,Q.width,Q.height,H,Z,K);let _0=new FX(T,v);this.xr=_0,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let P=a0.get("WEBGL_lose_context");if(P)P.loseContext()},this.forceContextRestore=function(){let P=a0.get("WEBGL_lose_context");if(P)P.restoreContext()},this.getPixelRatio=function(){return v0},this.setPixelRatio=function(P){if(P===void 0||P===v0)return;v0=P,this.setSize(k0,f0,!1)},this.getSize=function(P){return P.set(k0,f0)},this.setSize=function(P,j,u=!0){if(_0.isPresenting){u0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(k0=P,f0=j,Q.width=Math.floor(P*v0),Q.height=Math.floor(j*v0),u===!0)Q.style.width=P+"px",Q.style.height=j+"px";if(C!==null)C.setSize(Q.width,Q.height);this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(k0*v0,f0*v0).floor()},this.setDrawingBufferSize=function(P,j,u){if(k0=P,f0=j,v0=u,Q.width=Math.floor(P*u),Q.height=Math.floor(j*u),C!==null)C.setSize(Q.width,Q.height);this.setViewport(0,0,P,j)},this.setEffects=function(P){if(q===d9){d0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let j=0;j<P.length;j++)if(P[j].isOutputPass===!0){u0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(i)},this.getViewport=function(P){return P.copy(t0)},this.setViewport=function(P,j,u,m){if(P.isVector4)t0.set(P.x,P.y,P.z,P.w);else t0.set(P,j,u,m);E0.viewport(i.copy(t0).multiplyScalar(qJ()).round())},this.getScissor=function(P){return P.copy(p0)},this.setScissor=function(P,j,u,m){if(P.isVector4)p0.set(P.x,P.y,P.z,P.w);else p0.set(P,j,u,m);E0.scissor(O0.copy(p0).multiplyScalar(qJ()).round())},this.getScissorTest=function(){return UJ},this.setScissorTest=function(P){E0.setScissorTest(UJ=P)},this.setOpaqueSort=function(P){I0=P},this.setTransparentSort=function(P){XJ=P},this.getClearColor=function(P){return P.copy(G0.getClearColor())},this.setClearColor=function(){G0.setClearColor(...arguments)},this.getClearAlpha=function(){return G0.getClearAlpha()},this.setClearAlpha=function(){G0.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,u=!0){let m=0;if(P){let d=!1;if(p!==null){let F0=p.texture.format;d=M.has(F0)}if(d){let F0=p.texture.type,A0=D.has(F0),q0=G0.getClearColor(),z0=G0.getClearAlpha(),b0=q0.r,l0=q0.g,WJ=q0.b;if(A0)O[0]=b0,O[1]=l0,O[2]=WJ,O[3]=z0,v.clearBufferuiv(v.COLOR,0,O);else L[0]=b0,L[1]=l0,L[2]=WJ,L[3]=z0,v.clearBufferiv(v.COLOR,0,L)}else m|=v.COLOR_BUFFER_BIT}if(j)m|=v.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(u)m|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(m!==0)v.clear(m)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),w=P},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",Y0,!1),Q.removeEventListener("webglcontextrestored",r0,!1),Q.removeEventListener("webglcontextcreationerror",w0,!1),C!==null)C.dispose();G0.dispose(),U0.dispose(),N0.dispose(),s0.dispose(),m0.dispose(),bJ.dispose(),g.dispose(),I.dispose(),W0.dispose(),M0.dispose(),$0.dispose(),_0.dispose(),_0.removeEventListener("sessionstart",VW),_0.removeEventListener("sessionend",LW),o8.stop()};function Y0(P){P.preventDefault(),HK("WebGLRenderer: Context Lost."),f=!0}function r0(){HK("WebGLRenderer: Context Restored."),f=!1;let P=OJ.autoReset,j=o.enabled,u=o.autoUpdate,m=o.needsUpdate,d=o.type;B0(),OJ.autoReset=P,o.enabled=j,o.autoUpdate=u,o.needsUpdate=m,o.type=d}function w0(P){d0("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function V0(P){let j=P.target;j.removeEventListener("dispose",V0),$J(j)}function $J(P){jJ(P),m0.remove(P)}function jJ(P){let j=m0.get(P).programs;if(j!==void 0){if(j.forEach(function(u){$0.releaseProgram(u)}),P.isShaderMaterial||P.isNodeMaterial)$0.releaseShaderCache(P)}}this.renderBufferDirect=function(P,j,u,m,d,F0){if(j===null)j=ZJ;let A0=d.isMesh&&d.matrixWorld.determinantAffine()<0,q0=rX(P,j,u,m,d);E0.setMaterial(m,A0);let z0=u.index,b0=1;if(m.wireframe===!0){if(z0=I.getWireframeAttribute(u),z0===void 0)return;b0=2}let l0=u.drawRange,WJ=u.attributes.position,S0=l0.start*b0,KJ=(l0.start+l0.count)*b0;if(F0!==null)S0=Math.max(S0,F0.start*b0),KJ=Math.min(KJ,(F0.start+F0.count)*b0);if(z0!==null)S0=Math.max(S0,0),KJ=Math.min(KJ,z0.count);else if(WJ!==void 0&&WJ!==null)S0=Math.max(S0,0),KJ=Math.min(KJ,WJ.count);let SJ=KJ-S0;if(SJ<0||SJ===1/0)return;W0.setup(d,m,q0,u,z0);let BJ,MJ=S;if(z0!==null)BJ=A.get(z0),MJ=s,MJ.setIndex(BJ);if(d.isMesh)if(m.wireframe===!0)E0.setLineWidth(m.wireframeLinewidth*qJ()),MJ.setMode(v.LINES);else MJ.setMode(v.TRIANGLES);else if(d.isLine){let rJ=m.linewidth;if(rJ===void 0)rJ=1;if(E0.setLineWidth(rJ*qJ()),d.isLineSegments)MJ.setMode(v.LINES);else if(d.isLineLoop)MJ.setMode(v.LINE_LOOP);else MJ.setMode(v.LINE_STRIP)}else if(d.isPoints)MJ.setMode(v.POINTS);else if(d.isSprite)MJ.setMode(v.TRIANGLES);if(d.isBatchedMesh)if(!a0.get("WEBGL_multi_draw")){let{_multiDrawStarts:rJ,_multiDrawCounts:T0,_multiDrawCount:H9}=d,DJ=z0?A.get(z0).bytesPerElement:1,a8=m0.get(m).currentProgram.getUniforms();for(let tJ=0;tJ<H9;tJ++)a8.setValue(v,"_gl_DrawID",tJ),MJ.render(rJ[tJ]/DJ,T0[tJ])}else MJ.renderMultiDraw(d._multiDrawStarts,d._multiDrawCounts,d._multiDrawCount);else if(d.isInstancedMesh)MJ.renderInstances(S0,SJ,d.count);else if(u.isInstancedBufferGeometry){let rJ=u._maxInstanceCount!==void 0?u._maxInstanceCount:1/0,T0=Math.min(u.instanceCount,rJ);MJ.renderInstances(S0,SJ,T0)}else MJ.render(S0,SJ)};function z9(P,j,u,m){if(w!==null&&P.isNodeMaterial)w.setObject(m,P);if(X0===!0)l.setState(P,u,!1);if(P.transparent===!0&&P.side===_9&&P.forceSinglePass===!1)P.side=Q9,P.needsUpdate=!0,W7(P,j,m),P.side=i6,P.needsUpdate=!0,W7(P,j,m),P.side=_9;else W7(P,j,m)}this.compile=function(P,j,u=null){if(u===null)u=P;if(w!==null)w.renderStart(P,j,u);if(k=N0.get(u),k.init(j),R.push(k),u.traverseVisible(function(d){if(d.isLight&&d.layers.test(j.layers)){if(k.pushLight(d),d.castShadow)k.pushShadow(d)}}),P!==u)P.traverseVisible(function(d){if(d.isLight&&d.layers.test(j.layers)){if(k.pushLight(d),d.castShadow)k.pushShadow(d)}});if(k.setupLights(),w!==null)w.updateLights(k.state.lightsArray);if(P0=this.localClippingEnabled,X0=l.init(this.clippingPlanes,P0),X0===!0)l.setGlobalState(this.clippingPlanes,j);if(w!==null)o.render(k.state.shadowsArray,u,j);let m=new Set;if(P.traverse(function(d){if(!(d.isMesh||d.isPoints||d.isLine||d.isSprite))return;let F0=d.material;if(F0)if(Array.isArray(F0))for(let A0=0;A0<F0.length;A0++){let q0=F0[A0];z9(q0,u,j,d),m.add(q0)}else z9(F0,u,j,d),m.add(F0)}),k=R.pop(),w!==null)w.renderEnd();return m},this.compileAsync=function(P,j,u=null){let m=this.compile(P,j,u);return new Promise((d)=>{function F0(){if(m.forEach(function(A0){let z0=m0.get(A0).currentProgram;if(z0===void 0||z0.isReady())m.delete(A0)}),m.size===0){d(P);return}setTimeout(F0,10)}if(a0.get("KHR_parallel_shader_compile")!==null)F0();else setTimeout(F0,10)})};let k$=null;function oX(P){if(k$)k$(P)}function VW(){o8.stop()}function LW(){o8.start()}let o8=new aU;if(o8.setAnimationLoop(oX),typeof self<"u")o8.setContext(self);this.setAnimationLoop=function(P){k$=P,_0.setAnimationLoop(P),P===null?o8.stop():o8.start()},_0.addEventListener("sessionstart",VW),_0.addEventListener("sessionend",LW),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){d0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;if(w!==null)w.renderStart(P,j);let u=_0.enabled===!0&&_0.isPresenting===!0,m=C!==null&&(p===null||u)&&C.begin(T,p);if(P.matrixWorldAutoUpdate===!0)P.updateMatrixWorld();if(j.parent===null&&j.matrixWorldAutoUpdate===!0)j.updateMatrixWorld();if(_0.enabled===!0&&_0.isPresenting===!0&&(C===null||C.isCompositing()===!1)){if(_0.cameraAutoUpdate===!0)_0.updateCamera(j);j=_0.getCamera()}if(P.isScene===!0)P.onBeforeRender(T,P,j,p);if(k=N0.get(P,R.length),k.init(j),k.state.textureUnits=s0.getTextureUnits(),R.push(k),C0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera)H0.setFromArrayCamera(j);else J0.setFromProjectionMatrix(C0,WK,j.reversedDepth);if(P0=this.localClippingEnabled,X0=l.init(this.clippingPlanes,P0),z=U0.get(P,_.length),z.init(),_.push(z),this.info.render.frame++,_0.enabled===!0&&_0.isPresenting===!0){let A0=T.xr.getDepthSensingMesh();if(A0!==null)A$(A0,j,-1/0,T.sortObjects)}if(A$(P,j,0,T.sortObjects),z.finish(),w!==null)w.updateLights(k.state.lightsArray);if(T.sortObjects===!0)z.sort(I0,XJ);if(QJ=_0.enabled===!1||_0.isPresenting===!1||_0.hasDepthSensing()===!1,QJ)G0.addToRenderList(z,P);if(this.info.autoReset===!0)this.info.reset();if(X0===!0)l.beginShadows();let d=k.state.shadowsArray;if(o.render(d,P,j),X0===!0)l.endShadows();if((m&&C.hasRenderPass())===!1){let{opaque:A0,transmissive:q0}=z;if(k.setupLights(),j.isArrayCamera){let z0=j.cameras;if(q0.length>0)for(let b0=0,l0=z0.length;b0<l0;b0++){let WJ=z0[b0];zW(A0,q0,P,WJ)}if(QJ)G0.render(P);for(let b0=0,l0=z0.length;b0<l0;b0++){let WJ=z0[b0];BW(z,P,WJ,WJ.viewport)}}else{if(q0.length>0)zW(A0,q0,P,j);if(QJ)G0.render(P);BW(z,P,j)}}if(p!==null&&a===0)s0.updateMultisampleRenderTarget(p),s0.updateRenderTargetMipmap(p);if(m)C.end(T);if(P.isScene===!0)P.onAfterRender(T,P,j);if(W0.resetDefaultState(),e=-1,n=null,R.pop(),R.length>0){if(k=R[R.length-1],s0.setTextureUnits(k.state.textureUnits),X0===!0)l.setGlobalState(T.clippingPlanes,k.state.camera)}else k=null;if(_.pop(),_.length>0)z=_[_.length-1];else z=null;if(w!==null)w.renderEnd()};function A$(P,j,u,m){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)u=P.renderOrder;else if(P.isLOD){if(P.autoUpdate===!0)P.update(j)}else if(P.isLight){if(k.pushLight(P),P.castShadow)k.pushShadow(P)}else if(P.isSprite){let A0=j.isArrayCamera?H0:J0;if(!P.frustumCulled||P.intersectsFrustum(A0)){if(m)j0.setFromMatrixPosition(P.matrixWorld).applyMatrix4(C0);let q0=g.update(P),z0=P.material;if(z0.visible)z.push(P,q0,z0,u,j0.z,null,j)}}else if(P.isMesh||P.isLine||P.isPoints){let A0=j.isArrayCamera?H0:J0;if(!P.frustumCulled||P.intersectsFrustum(A0)){let q0=g.update(P),z0=P.material;if(m){if(P.boundingSphere!==void 0){if(P.boundingSphere===null)P.computeBoundingSphere();j0.copy(P.boundingSphere.center)}else{if(q0.boundingSphere===null)q0.computeBoundingSphere();j0.copy(q0.boundingSphere.center)}j0.applyMatrix4(P.matrixWorld).applyMatrix4(C0)}if(Array.isArray(z0)){let b0=q0.groups;for(let l0=0,WJ=b0.length;l0<WJ;l0++){let S0=b0[l0],KJ=z0[S0.materialIndex];if(KJ&&KJ.visible)z.push(P,q0,KJ,u,j0.z,S0,j)}}else if(z0.visible)z.push(P,q0,z0,u,j0.z,null,j)}}}let F0=P.children;for(let A0=0,q0=F0.length;A0<q0;A0++)A$(F0[A0],j,u,m)}function BW(P,j,u,m){let{opaque:d,transmissive:F0,transparent:A0}=P;if(k.setupLightsView(u),X0===!0)l.setGlobalState(T.clippingPlanes,u);if(m)E0.viewport(i.copy(m));if(d.length>0)QQ(d,j,u);if(F0.length>0)QQ(F0,j,u);if(A0.length>0)QQ(A0,j,u);E0.buffers.depth.setTest(!0),E0.buffers.depth.setMask(!0),E0.buffers.color.setMask(!0),E0.setPolygonOffset(!1)}function zW(P,j,u,m){if((u.isScene===!0?u.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[m.id]===void 0){let S0=a0.has("EXT_color_buffer_half_float")||a0.has("EXT_color_buffer_float");k.state.transmissionRenderTarget[m.id]=new E9(1,1,{generateMipmaps:!0,type:S0?T9:d9,minFilter:x8,samples:Math.max(4,wJ.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:HJ.workingColorSpace})}let F0=k.state.transmissionRenderTarget[m.id],A0=m.viewport||i;F0.setSize(A0.z*T.transmissionResolutionScale,A0.w*T.transmissionResolutionScale);let q0=T.getRenderTarget(),z0=T.getActiveCubeFace(),b0=T.getActiveMipmapLevel();if(T.setRenderTarget(F0),T.getClearColor(r),Z0=T.getClearAlpha(),Z0<1)T.setClearColor(16777215,0.5);if(T.clear(),QJ)G0.render(u);let l0=T.toneMapping;T.toneMapping=J8;let WJ=m.viewport;if(m.viewport!==void 0)m.viewport=void 0;if(k.setupLightsView(m),X0===!0)l.setGlobalState(T.clippingPlanes,m);if(QQ(P,u,m),s0.updateMultisampleRenderTarget(F0),s0.updateRenderTargetMipmap(F0),a0.has("WEBGL_multisampled_render_to_texture")===!1){let S0=!1;for(let KJ=0,SJ=j.length;KJ<SJ;KJ++){let BJ=j[KJ],{object:MJ,geometry:rJ,material:T0,group:H9}=BJ;if(T0.side===_9&&MJ.layers.test(m.layers)){let DJ=T0.side;T0.side=Q9,T0.needsUpdate=!0,IW(MJ,u,m,rJ,T0,H9),T0.side=DJ,T0.needsUpdate=!0,S0=!0}}if(S0===!0)s0.updateMultisampleRenderTarget(F0),s0.updateRenderTargetMipmap(F0)}if(T.setRenderTarget(q0,z0,b0),T.setClearColor(r,Z0),WJ!==void 0)m.viewport=WJ;T.toneMapping=l0}function QQ(P,j,u){let m=j.isScene===!0?j.overrideMaterial:null;for(let d=0,F0=P.length;d<F0;d++){let A0=P[d],{object:q0,geometry:z0,group:b0}=A0,l0=A0.material;if(l0.allowOverride===!0&&m!==null)l0=m;if(q0.layers.test(u.layers))IW(q0,j,u,z0,l0,b0)}}function IW(P,j,u,m,d,F0){if(w!==null&&d.isNodeMaterial)w.setObject(P,d);if(P.onBeforeRender(T,j,u,m,d,F0),P.modelViewMatrix.multiplyMatrices(u.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),d.onBeforeRender(T,j,u,m,P,F0),d.transparent===!0&&d.side===_9&&d.forceSinglePass===!1)d.side=Q9,d.needsUpdate=!0,T.renderBufferDirect(u,j,m,d,P,F0),d.side=i6,d.needsUpdate=!0,T.renderBufferDirect(u,j,m,d,P,F0),d.side=_9;else T.renderBufferDirect(u,j,m,d,P,F0);P.onAfterRender(T,j,u,m,d,F0)}function PW(P){let j=0;for(let u of P)if(u.texture!==null)j++;return j}function W7(P,j,u){if(j.isScene!==!0)j=ZJ;let m=m0.get(P),d=k.state.lights,F0=k.state.shadowsArray,A0=d.state.version,q0=$0.getParameters(P,d.state,F0,j,u,k.state.lightProbeGridArray),z0=$0.getProgramCacheKey(q0),b0=m.programs;m.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?j.environment:null,m.fog=j.fog;let l0=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;if(m.envMap=bJ.get(P.envMap||m.environment,l0),m.envMapRotation=m.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,b0===void 0)P.addEventListener("dispose",V0),b0=new Map,m.programs=b0,m.programVariants=new Map;let WJ=b0.get(z0);if(WJ!==void 0){if(m.currentProgram===WJ&&m.lightsStateVersion===A0)return _W(P,q0),WJ}else{if(q0.uniforms=$0.getUniforms(P),w!==null&&P.isNodeMaterial)w.build(P,u,q0);P.onBeforeCompile(q0,T),WJ=$0.acquireProgram(q0,z0),b0.set(z0,WJ),m.uniforms=q0.uniforms}let S0=m.uniforms;if(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)S0.clippingPlanes=l.uniform;if(_W(P,q0),m.needsLights=eX(P),m.lightsStateVersion=A0,m.needsLights)S0.ambientLightColor.value=d.state.ambient,S0.sunLights.value=d.state.sun,S0.sunLightShadows.value=d.state.sunShadow,S0.directionalLights.value=d.state.directional,S0.directionalLightShadows.value=d.state.directionalShadow,S0.spotLights.value=d.state.spot,S0.spotLightShadows.value=d.state.spotShadow,S0.rectAreaLights.value=d.state.rectArea,S0.ltc_1.value=d.state.rectAreaLTC1,S0.ltc_2.value=d.state.rectAreaLTC2,S0.pointLights.value=d.state.point,S0.pointLightShadows.value=d.state.pointShadow,S0.hemisphereLights.value=d.state.hemi,S0.sunShadowMatrix.value=d.state.sunShadowMatrix,S0.sunShadowCascade.value=d.state.sunShadowCascade,S0.directionalShadowMatrix.value=d.state.directionalShadowMatrix,S0.spotLightMatrix.value=d.state.spotLightMatrix,S0.spotLightMap.value=d.state.spotLightMap,S0.pointShadowMatrix.value=d.state.pointShadowMatrix;return m.numLightProbeGrids=PW(k.state.lightProbeGridArray),m.currentProgram=WJ,m.uniformsList=null,WJ}function aX(P,j,u,m,d){let F0=m0.get(P),A0=F0.currentProgram.id+","+m+","+d,q0=F0.programVariants.get(A0);if(q0===void 0)q0=W7(P,j,u),F0.programVariants.set(A0,q0);else F0.currentProgram=q0,F0.uniformsList=null,F0.outputColorSpace=m,F0.toneMapping=d;return q0}function CW(P){if(P.uniformsList===null){let j=P.currentProgram.getUniforms();P.uniformsList=u7.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function _W(P,j){let u=m0.get(P);u.outputColorSpace=j.outputColorSpace,u.batching=j.batching,u.batchingColor=j.batchingColor,u.instancing=j.instancing,u.instancingColor=j.instancingColor,u.instancingMorph=j.instancingMorph,u.skinning=j.skinning,u.morphTargets=j.morphTargets,u.morphNormals=j.morphNormals,u.morphColors=j.morphColors,u.morphTargetsCount=j.morphTargetsCount,u.numClippingPlanes=j.numClippingPlanes,u.numIntersection=j.numClipIntersection,u.vertexAlphas=j.vertexAlphas,u.vertexTangents=j.vertexTangents,u.toneMapping=j.toneMapping}function rX(P,j,u,m,d){if(j.isScene!==!0)j=ZJ;s0.resetTextureUnits();let F0=j.fog,A0=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?j.environment:null,q0=p===null?T.outputColorSpace:p.isXRRenderTarget===!0?p.texture.colorSpace:HJ.workingColorSpace,z0=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,b0=bJ.get(m.envMap||A0,z0),l0=m.vertexColors===!0&&!!u.attributes.color&&u.attributes.color.itemSize===4,WJ=!!u.attributes.tangent&&(!!m.normalMap||m.anisotropy>0),S0=!!u.morphAttributes.position,KJ=!!u.morphAttributes.normal,SJ=!!u.morphAttributes.color,BJ=J8;if(m.toneMapped){if(p===null||p.isXRRenderTarget===!0)BJ=T.toneMapping}let MJ=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,rJ=MJ!==void 0?MJ.length:0,T0=m0.get(m),H9=k.state.lights;if(X0===!0){if(P0===!0||P!==n){let PJ=P===n&&m.id===e;l.setState(m,P,PJ)}}let DJ=!1,a8=!1;if(m.version===T0.__version){if(T0.needsLights&&T0.lightsStateVersion!==H9.state.version)DJ=!0;else if(d.isBatchedMesh&&T0.batching===!1)DJ=!0;else if(!d.isBatchedMesh&&T0.batching===!0)DJ=!0;else if(d.isBatchedMesh&&T0.batchingColor===!0&&d._colorsTexture===null)DJ=!0;else if(d.isBatchedMesh&&T0.batchingColor===!1&&d._colorsTexture!==null)DJ=!0;else if(d.isInstancedMesh&&T0.instancing===!1)DJ=!0;else if(!d.isInstancedMesh&&T0.instancing===!0)DJ=!0;else if(d.isSkinnedMesh&&T0.skinning===!1)DJ=!0;else if(!d.isSkinnedMesh&&T0.skinning===!0)DJ=!0;else if(d.isInstancedMesh&&T0.instancingColor===!0&&d.instanceColor===null)DJ=!0;else if(d.isInstancedMesh&&T0.instancingColor===!1&&d.instanceColor!==null)DJ=!0;else if(d.isInstancedMesh&&T0.instancingMorph===!0&&d.morphTexture===null)DJ=!0;else if(d.isInstancedMesh&&T0.instancingMorph===!1&&d.morphTexture!==null)DJ=!0;else if(T0.envMap!==b0)DJ=!0;else if(m.fog===!0&&T0.fog!==F0)DJ=!0;else if(T0.numClippingPlanes!==void 0&&(T0.numClippingPlanes!==l.numPlanes||T0.numIntersection!==l.numIntersection))DJ=!0;else if(T0.vertexAlphas!==l0)DJ=!0;else if(T0.vertexTangents!==WJ)DJ=!0;else if(T0.morphTargets!==S0)DJ=!0;else if(T0.morphNormals!==KJ)DJ=!0;else if(T0.morphColors!==SJ)DJ=!0;else if(T0.morphTargetsCount!==rJ)DJ=!0;else if(T0.numLightProbeGrids!==PW(k.state.lightProbeGridArray))DJ=!0;else if(T0.outputColorSpace!==q0||T0.toneMapping!==BJ)a8=!0}else DJ=!0,T0.__version=m.version;let tJ=T0.currentProgram;if(DJ===!0||a8===!0){if(tJ=a8===!0?aX(m,j,d,q0,BJ):W7(m,j,d),w&&m.isNodeMaterial)w.onUpdateProgram(m,tJ,T0)}let $Q=!1,A8=!1,r8=!1,YJ=tJ.getUniforms(),uJ=T0.uniforms;if(E0.useProgram(tJ.program))$Q=!0,A8=!0,r8=!0;if(m.id!==e)e=m.id,A8=!0;if($Q||n!==P){if(E0.buffers.depth.getReversed()&&P.reversedDepth!==!0)P._reversedDepth=!0,P.updateProjectionMatrix();YJ.setValue(v,"projectionMatrix",P.projectionMatrix),YJ.setValue(v,"viewMatrix",P.matrixWorldInverse);let hJ=YJ.map.cameraPosition;if(hJ!==void 0)hJ.setValue(v,y0.setFromMatrixPosition(P.matrixWorld));if(wJ.logarithmicDepthBuffer)YJ.setValue(v,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2));if(m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial||m.isShaderMaterial)YJ.setValue(v,"isOrthographic",P.isOrthographicCamera===!0);if(n!==P)n=P,A8=!0,r8=!0}if(T0.needsLights){if(H9.state.sunShadowMap.length>0)YJ.setValue(v,"sunShadowMap",H9.state.sunShadowMap,s0);if(H9.state.directionalShadowMap.length>0)YJ.setValue(v,"directionalShadowMap",H9.state.directionalShadowMap,s0);if(H9.state.spotShadowMap.length>0)YJ.setValue(v,"spotShadowMap",H9.state.spotShadowMap,s0);if(H9.state.pointShadowMap.length>0)YJ.setValue(v,"pointShadowMap",H9.state.pointShadowMap,s0)}if(d.isSkinnedMesh){YJ.setOptional(v,d,"bindMatrix"),YJ.setOptional(v,d,"bindMatrixInverse");let PJ=d.skeleton;if(PJ){if(PJ.boneTexture===null)PJ.computeBoneTexture();YJ.setValue(v,"boneTexture",PJ.boneTexture,s0)}}if(d.isBatchedMesh){if(YJ.setOptional(v,d,"batchingTexture"),YJ.setValue(v,"batchingTexture",d._matricesTexture,s0),YJ.setOptional(v,d,"batchingIdTexture"),YJ.setValue(v,"batchingIdTexture",d._indirectTexture,s0),YJ.setOptional(v,d,"batchingColorTexture"),d._colorsTexture!==null)YJ.setValue(v,"batchingColorTexture",d._colorsTexture,s0)}let b9=u.morphAttributes;if(b9.position!==void 0||b9.normal!==void 0||b9.color!==void 0)x0.update(d,u,tJ);if(A8||T0.receiveShadow!==d.receiveShadow)T0.receiveShadow=d.receiveShadow,YJ.setValue(v,"receiveShadow",d.receiveShadow);if((m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial)&&m.envMap===null&&j.environment!==null)uJ.envMapIntensity.value=j.environmentIntensity;if(uJ.dfgLUT!==void 0)uJ.dfgLUT.value=Sq();if(A8){if(YJ.setValue(v,"toneMappingExposure",T.toneMappingExposure),T0.needsLights)tX(uJ,r8);if(F0&&m.fog===!0)t.refreshFogUniforms(uJ,F0);if(t.refreshMaterialUniforms(uJ,m,v0,f0,k.state.transmissionRenderTarget[P.id]),T0.needsLights&&T0.numLightProbeGrids>0){let PJ=V,hJ=0;for(let o9 of k.state.lightProbeGridArray){if(o9.texture===null)continue;PJ.textures[hJ]=o9.texture,PJ.min[hJ]=o9.boundingBox.min,PJ.max[hJ]=o9.boundingBox.max,PJ.resolution[hJ]=o9.resolution,PJ.intensity[hJ]=o9.intensity,hJ++}for(let o9 in PJ)PJ[o9].length=hJ;uJ.probesSH.value=PJ.textures,uJ.probesMin.value=PJ.min,uJ.probesMax.value=PJ.max,uJ.probesResolution.value=PJ.resolution,uJ.probesIntensity.value=PJ.intensity}u7.upload(v,CW(T0),uJ,s0)}if(m.isShaderMaterial&&m.uniformsNeedUpdate===!0)u7.upload(v,CW(T0),uJ,s0),m.uniformsNeedUpdate=!1;if(m.isSpriteMaterial)YJ.setValue(v,"center",d.center);if(YJ.setValue(v,"modelViewMatrix",d.modelViewMatrix),YJ.setValue(v,"normalMatrix",d.normalMatrix),YJ.setValue(v,"modelMatrix",d.matrixWorld),m.uniformsGroups!==void 0){let PJ=m.uniformsGroups;for(let hJ=0,o9=PJ.length;hJ<o9;hJ++){let AW=PJ[hJ];M0.update(AW,tJ),M0.bind(AW,tJ)}}return tJ}function tX(P,j){P.ambientLightColor.needsUpdate=j,P.sunLights.needsUpdate=j,P.sunLightShadows.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function eX(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return c},this.getActiveMipmapLevel=function(){return a},this.getRenderTarget=function(){return p},this.setRenderTargetTextures=function(P,j,u){let m=m0.get(P);if(m.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,m.__autoAllocateDepthBuffer===!1)m.__useRenderToTexture=!1;m0.get(P.texture).__webglTexture=j,m0.get(P.depthTexture).__webglTexture=m.__autoAllocateDepthBuffer?void 0:u,m.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){let u=m0.get(P);u.__webglFramebuffer=j,u.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,u=0){p=P,c=j,a=u;let m=null,d=!1,F0=!1;if(P){let q0=m0.get(P);if(q0.__useDefaultFramebuffer!==void 0){E0.bindFramebuffer(v.FRAMEBUFFER,q0.__webglFramebuffer),i.copy(P.viewport),O0.copy(P.scissor),R0=P.scissorTest,E0.viewport(i),E0.scissor(O0),E0.setScissorTest(R0),e=-1;return}else if(q0.__webglFramebuffer===void 0)s0.setupRenderTarget(P);else if(q0.__hasExternalTextures)s0.rebindTextures(P,m0.get(P.texture).__webglTexture,m0.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let l0=P.depthTexture;if(q0.__boundDepthTexture!==l0){if(l0!==null&&m0.has(l0)&&(P.width!==l0.image.width||P.height!==l0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");s0.setupDepthRenderbuffer(P)}}let z0=P.texture;if(z0.isData3DTexture||z0.isDataArrayTexture||z0.isCompressedArrayTexture)F0=!0;let b0=m0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget){if(Array.isArray(b0[j]))m=b0[j][u];else m=b0[j];d=!0}else if(P.samples>0&&s0.useMultisampledRTT(P)===!1)m=m0.get(P).__webglMultisampledFramebuffer;else if(Array.isArray(b0))m=b0[u];else m=b0;i.copy(P.viewport),O0.copy(P.scissor),R0=P.scissorTest}else i.copy(t0).multiplyScalar(v0).round(),O0.copy(p0).multiplyScalar(v0).round(),R0=UJ;if(u!==0)m=h;if(E0.bindFramebuffer(v.FRAMEBUFFER,m))E0.drawBuffers(P,m);if(E0.viewport(i),E0.scissor(O0),E0.setScissorTest(R0),d){let q0=m0.get(P.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+j,q0.__webglTexture,u)}else if(F0){let q0=j;for(let z0=0;z0<P.textures.length;z0++){let b0=m0.get(P.textures[z0]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+z0,b0.__webglTexture,u,q0)}}else if(P!==null&&u!==0){let q0=m0.get(P.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,q0.__webglTexture,u)}e=-1};function kW(P){let j=m0.get(P);if(j.__readFormat!==P.format||j.__readType!==P.type)j.__readFormat=P.format,j.__readType=P.type,j.__formatReadable=wJ.textureFormatReadable(P.format),j.__typeReadable=wJ.textureTypeReadable(P.type);return j}if(this.readRenderTargetPixels=function(P,j,u,m,d,F0,A0,q0=0){if(!(P&&P.isWebGLRenderTarget)){d0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let z0=m0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&A0!==void 0)z0=z0[A0];if(Array.isArray(z0))z0=z0[0];if(z0){let b0=E0.getBoundFramebuffer(v.READ_FRAMEBUFFER);E0.bindFramebuffer(v.READ_FRAMEBUFFER,z0);try{let l0=P.textures[q0],WJ=l0.format,S0=l0.type;if(P.textures.length>1)v.readBuffer(v.COLOR_ATTACHMENT0+q0);let KJ=kW(l0);if(KJ.__formatReadable===!1){d0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(KJ.__typeReadable===!1){d0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(j>=0&&j<=P.width-m&&(u>=0&&u<=P.height-d))v.readPixels(j,u,m,d,Q0.convert(WJ),Q0.convert(S0),F0)}finally{E0.bindFramebuffer(v.READ_FRAMEBUFFER,b0)}}},this.readRenderTargetPixelsAsync=async function(P,j,u,m,d,F0,A0,q0=0){if(!(P&&P.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let z0=m0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&A0!==void 0)z0=z0[A0];if(Array.isArray(z0))z0=z0[0];if(z0)if(j>=0&&j<=P.width-m&&(u>=0&&u<=P.height-d)){let b0=E0.getBoundFramebuffer(v.READ_FRAMEBUFFER);E0.bindFramebuffer(v.READ_FRAMEBUFFER,z0);let l0=P.textures[q0],WJ=l0.format,S0=l0.type;if(P.textures.length>1)v.readBuffer(v.COLOR_ATTACHMENT0+q0);let KJ=kW(l0);if(KJ.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(KJ.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let SJ=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,SJ),v.bufferData(v.PIXEL_PACK_BUFFER,F0.byteLength,v.STREAM_READ),v.readPixels(j,u,m,d,Q0.convert(WJ),Q0.convert(S0),0),v.bindBuffer(v.PIXEL_PACK_BUFFER,null),E0.bindFramebuffer(v.READ_FRAMEBUFFER,b0);let BJ=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await NU(v,BJ,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,SJ),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,F0),v.bindBuffer(v.PIXEL_PACK_BUFFER,null),v.deleteBuffer(SJ),v.deleteSync(BJ),F0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,j=null,u=0){let m=Math.pow(2,-u),d=Math.floor(P.image.width*m),F0=Math.floor(P.image.height*m),A0=j!==null?j.x:0,q0=j!==null?j.y:0;s0.setTexture2D(P,0),E0.activeTexture(v.TEXTURE0),v.copyTexSubImage2D(v.TEXTURE_2D,u,0,0,A0,q0,d,F0),E0.unbindTexture()},this.copyTextureToTexture=function(P,j,u=null,m=null,d=0,F0=0){let A0,q0,z0,b0,l0,WJ,S0,KJ,SJ,BJ=P.isCompressedTexture?P.mipmaps[F0]:P.image;if(u!==null)A0=u.max.x-u.min.x,q0=u.max.y-u.min.y,z0=u.isBox3?u.max.z-u.min.z:1,b0=u.min.x,l0=u.min.y,WJ=u.isBox3?u.min.z:0;else{let YJ=Math.pow(2,-d);if(A0=Math.floor(P.width*YJ),q0=Math.floor(P.height*YJ),P.isDataArrayTexture)z0=BJ.depth;else if(P.isData3DTexture)z0=Math.floor(BJ.depth*YJ);else z0=1;b0=0,l0=0,WJ=0}if(m!==null)S0=m.x,KJ=m.y,SJ=m.z;else S0=0,KJ=0,SJ=0;let MJ=Q0.convert(j.format),rJ=Q0.convert(j.type),T0;if(j.isData3DTexture)s0.setTexture3D(j,0),T0=v.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)s0.setTexture2DArray(j,0),T0=v.TEXTURE_2D_ARRAY;else s0.setTexture2D(j,0),T0=v.TEXTURE_2D;E0.activeTexture(v.TEXTURE0),E0.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,j.flipY),E0.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),E0.pixelStorei(v.UNPACK_ALIGNMENT,j.unpackAlignment);let H9=E0.getParameter(v.UNPACK_ROW_LENGTH),DJ=E0.getParameter(v.UNPACK_IMAGE_HEIGHT),a8=E0.getParameter(v.UNPACK_SKIP_PIXELS),tJ=E0.getParameter(v.UNPACK_SKIP_ROWS),$Q=E0.getParameter(v.UNPACK_SKIP_IMAGES);E0.pixelStorei(v.UNPACK_ROW_LENGTH,BJ.width),E0.pixelStorei(v.UNPACK_IMAGE_HEIGHT,BJ.height),E0.pixelStorei(v.UNPACK_SKIP_PIXELS,b0),E0.pixelStorei(v.UNPACK_SKIP_ROWS,l0),E0.pixelStorei(v.UNPACK_SKIP_IMAGES,WJ);let A8=P.isDataArrayTexture||P.isData3DTexture,r8=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){let YJ=m0.get(P),uJ=m0.get(j),b9=m0.get(YJ.__renderTarget),PJ=m0.get(uJ.__renderTarget);E0.bindFramebuffer(v.READ_FRAMEBUFFER,b9.__webglFramebuffer),E0.bindFramebuffer(v.DRAW_FRAMEBUFFER,PJ.__webglFramebuffer);for(let hJ=0;hJ<z0;hJ++){if(A8)v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,m0.get(P).__webglTexture,d,WJ+hJ),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,m0.get(j).__webglTexture,F0,SJ+hJ);v.blitFramebuffer(b0,l0,b0+A0,l0+q0,S0,KJ,S0+A0,KJ+q0,v.DEPTH_BUFFER_BIT,v.NEAREST)}E0.bindFramebuffer(v.READ_FRAMEBUFFER,null),E0.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(d!==0||P.isRenderTargetTexture||m0.has(P)){let YJ=m0.get(P),uJ=m0.get(j);E0.bindFramebuffer(v.READ_FRAMEBUFFER,y),E0.bindFramebuffer(v.DRAW_FRAMEBUFFER,x);for(let b9=0;b9<z0;b9++){if(A8)v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,YJ.__webglTexture,d,WJ+b9);else v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,YJ.__webglTexture,d);if(r8)v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,uJ.__webglTexture,F0,SJ+b9);else v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,uJ.__webglTexture,F0);if(d!==0)v.blitFramebuffer(b0,l0,b0+A0,l0+q0,S0,KJ,S0+A0,KJ+q0,v.COLOR_BUFFER_BIT,v.NEAREST);else if(r8)v.copyTexSubImage3D(T0,F0,S0,KJ,SJ+b9,b0,l0,A0,q0);else v.copyTexSubImage2D(T0,F0,S0,KJ,b0,l0,A0,q0)}E0.bindFramebuffer(v.READ_FRAMEBUFFER,null),E0.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(r8)if(P.isDataTexture||P.isData3DTexture)v.texSubImage3D(T0,F0,S0,KJ,SJ,A0,q0,z0,MJ,rJ,BJ.data);else if(j.isCompressedArrayTexture)v.compressedTexSubImage3D(T0,F0,S0,KJ,SJ,BJ.width,BJ.height,z0,MJ,BJ.data);else v.texSubImage3D(T0,F0,S0,KJ,SJ,A0,q0,z0,MJ,rJ,BJ);else if(P.isDataTexture)v.texSubImage2D(v.TEXTURE_2D,F0,S0,KJ,A0,q0,MJ,rJ,BJ.data);else if(P.isCompressedTexture)v.compressedTexSubImage2D(v.TEXTURE_2D,F0,S0,KJ,BJ.width,BJ.height,MJ,BJ.data);else v.texSubImage2D(v.TEXTURE_2D,F0,S0,KJ,A0,q0,MJ,rJ,BJ);if(E0.pixelStorei(v.UNPACK_ROW_LENGTH,H9),E0.pixelStorei(v.UNPACK_IMAGE_HEIGHT,DJ),E0.pixelStorei(v.UNPACK_SKIP_PIXELS,a8),E0.pixelStorei(v.UNPACK_SKIP_ROWS,tJ),E0.pixelStorei(v.UNPACK_SKIP_IMAGES,$Q),F0===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0)v.generateMipmap(T0);E0.unbindTexture()},this.initRenderTarget=function(P){if(m0.get(P).__webglFramebuffer===void 0)s0.setupRenderTarget(P)},this.initTexture=function(P){if(P.isCubeTexture)s0.setTextureCube(P,0);else if(P.isData3DTexture)s0.setTexture3D(P,0);else if(P.isDataArrayTexture||P.isCompressedArrayTexture)s0.setTexture2DArray(P,0);else s0.setTexture2D(P,0);E0.unbindTexture()},this.resetState=function(){c=0,a=0,p=null,E0.reset(),W0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return WK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=HJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=HJ._getUnpackColorSpace()}}var wq="float box(vec2 p, vec2 half_, float r){ vec2 q = abs(p) - half_ + r; return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r; }";var jq="varying vec2 at; varying vec3 place; void main(){ at = uv; vec4 w = modelMatrix * vec4(position, 1.); place = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }";function J7(J,Q,$,Z,K=0.8){let W=new fJ(new oJ(J+Z*2,Q+Z*2),new u9({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{size:{value:new K0(J,Q)},spread:{value:Z},round:{value:$},dark:{value:K}},vertexShader:jq,fragmentShader:`uniform vec2 size; uniform float spread, round, dark; varying vec2 at; varying vec3 place; ${wq}
      void main(){ float d = box((at - .5) * (size + spread * 2.), size * .5, round), k = clamp(1. - d / spread, 0., 1.); gl_FragColor = vec4(0., 0., 0., dark * (d < 0. ? 1. : k * k * k)); }`}));return W.rotation.x=-Math.PI/2,W.position.y=0.003,W.renderOrder=-1,W}function DX(){let J=document.createElement("canvas");J.width=J.height=512;let Q=J.getContext("2d");Q.fillStyle="#000",Q.fillRect(0,0,512,512),Q.fillStyle="#fff";for(let N=0;N<4;N++)for(let G=0;G<4;G++)Q.fillRect(112+N*76,96+G*82,68,74);Q.strokeStyle=Q.fillStyle="rgba(0,0,0,.62)",Q.lineCap="round";let $=7,Z=()=>($=$*16807%2147483647)/2147483647,K=(N,G,F,q,M)=>{let D=N+Math.cos(F)*q,O=G+Math.sin(F)*q;if(Q.lineWidth=M,Q.beginPath(),Q.moveTo(N,G),Q.lineTo(D,O),Q.stroke(),M<1.6)return;for(let L=0;L<4;L++){let V=0.25+Z()*0.65;Q.save(),Q.translate(N+(D-N)*V,G+(O-G)*V),Q.rotate(F+(Z()-0.5)*2.4),Q.beginPath(),Q.ellipse(9,0,10,3.8,0,0,7),Q.fill(),Q.restore()}K(D,O,F+0.1+Z()*0.5,q*0.78,M*0.72),K(D,O,F-0.2-Z()*0.6,q*0.72,M*0.66)};K(436,470,-2.2,86,6),K(430,250,-2.7,62,4.5);let W=Q.getImageData(0,0,512,512),H=512,U=new Float32Array(H*H),X=new Float32Array(H*H);for(let N=0;N<H*H;N++)U[N]=W.data[N*4];let Y=(N,G,F,q,M)=>{for(let D=0;D<H;D++)for(let O=0;O<H;O++){let L=0;for(let V=-M;V<=M;V++)L+=N[Math.min(H-1,Math.max(0,D+q*V))*H+Math.min(H-1,Math.max(0,O+F*V))];G[D*H+O]=L/(2*M+1)}};for(let N of[3,2])Y(U,X,1,0,N),Y(X,U,0,1,N);for(let N=0;N<H*H;N++)W.data[N*4]=W.data[N*4+1]=W.data[N*4+2]=U[N];Q.putImageData(W,0,0);let E=new $8(J);return E.colorSpace=B8,E}function cK(J,Q,$,Z,K=Math.min($*0.32,0.02),W=10){let H=new p8,U=J/2-K,X=Q/2-K;Z=Math.max(0.001,Z-K),H.moveTo(-U+Z,-X),H.lineTo(U-Z,-X),H.absarc(U-Z,-X+Z,Z,-Math.PI/2,0),H.lineTo(U,X-Z),H.absarc(U-Z,X-Z,Z,0,Math.PI/2),H.lineTo(-U+Z,X),H.absarc(-U+Z,X-Z,Z,Math.PI/2,Math.PI),H.lineTo(-U,-X+Z),H.absarc(-U+Z,-X+Z,Z,Math.PI,Math.PI*1.5);let Y=new f7(H,{depth:$-K*2,bevelEnabled:!0,bevelThickness:K,bevelSize:K,bevelSegments:4,curveSegments:W});return Y.translate(0,0,-$/2+K),Y}var z6=(J,Q,$=[0,0,0],Z=[0,0,0])=>{let K=new fJ(J,Q);return K.position.set(...$),K.rotation.set(...Z),K},X$=(J,Q=!0)=>{return J.castShadow=!0,J.receiveShadow=Q,J};class nK{constructor(J){this.eye=new lJ,this.target=new E9(512,512,{type:T9,generateMipmaps:!0,minFilter:x8,samples:0}),this.matrix=new VJ,J.wrapS=J.wrapT=X6,J.repeat.set(1.1,2),J.offset.set(0.13,0.06),J.anisotropy=8,J.colorSpace=N6;let Q=new nJ({map:J,color:12036768,roughness:0.6,metalness:0,bumpMap:J,bumpScale:0.55,envMapIntensity:0.35});Q.onBeforeCompile=($)=>{$.uniforms.mirror={value:this.target.texture},$.uniforms.mirrored={value:this.matrix},$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mirrored; varying vec4 seenAt;`).replace("#include <fog_vertex>",`#include <fog_vertex>
seenAt = mirrored * modelMatrix * vec4(transformed, 1.);`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D mirror; varying vec4 seenAt;`).replace("#include <opaque_fragment>",`
        vec2 m = seenAt.xy / seenAt.w; float wood_ = dot(diffuseColor.rgb, vec3(.33)); m += (wood_ - .08) * vec2(.006, .03);
        vec3 back = vec3(0.); for (int i = 0; i < 5; i++) { float k = float(i) - 2.; back += texture2D(mirror, m + vec2(0., k * .008), 1.6).rgb * (1. - abs(k) * .26); } back /= 3.44;
        float flat_ = pow(1. - max(0., dot(normal, normalize(vViewPosition))), 3.2);
        outgoingLight += back * (.05 + .62 * flat_) * (.65 + wood_ * 2.4);
        #include <opaque_fragment>`)},this.mesh=z6(new oJ(17,12),Q,[0,0,2.6],[-Math.PI/2,0,0]),this.mesh.receiveShadow=!0}reflect(J,Q,$,Z){let{eye:K}=this,W=$.getWorldPosition(new b),H=$.getWorldDirection(new b);K.position.set(W.x,-W.y,W.z),K.up.set(0,-1,0),K.lookAt(W.x+H.x,-(W.y+H.y),W.z+H.z),K.updateMatrixWorld(),K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrix.elements[8]*=-1,K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),this.matrix.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1).multiply(K.projectionMatrix).multiply(K.matrixWorldInverse);for(let U of Z)U.visible=!1;J.setRenderTarget(this.target),J.clear(),J.render(Q,K),J.setRenderTarget(null);for(let U of Z)U.visible=!0}}function OX(J){J.wrapS=J.wrapT=X6,J.repeat.set(2.6,1.3),J.anisotropy=4;let Q=z6(new oJ(22,11),new nJ({color:4934992,roughness:1,bumpMap:J,bumpScale:1.6,envMapIntensity:0.22}),[0,4.4,-3.3]);return Q.receiveShadow=!0,Q}function RX(){let J=new U9,Q=new nJ({color:6042146,roughness:0.66,metalness:0}),$=new nJ({color:12169892,roughness:0.95});J.add(X$(z6(cK(0.98,1.36,0.022,0.05,0.007),Q,[0,0.012,0],[-Math.PI/2,0,0]))),J.add(X$(z6(cK(0.93,1.31,0.075,0.03,0.004),$,[0.012,0.058,0],[-Math.PI/2,0,0]))),J.add(X$(z6(cK(0.98,1.36,0.022,0.05,0.007),Q,[0,0.105,0],[-Math.PI/2,0,0]))),J.add(J7(0.94,1.3,0.04,0.16)),J.add(z6(new P8(0.034,0.125,1.375),new nJ({color:856600,roughness:0.7}),[0.34,0.0605,0]));let Z=document.createElement("canvas");Z.width=900,Z.height=400;let K=Z.getContext("2d");K.fillStyle="#e9e6dd",K.fillRect(0,0,900,400),K.fillStyle="#23344c",K.fillRect(0,0,900,74);let W=(Y,E,N,G,F=500,q="#1a2230")=>{K.font=`${F} ${G}px -apple-system, Inter, "Segoe UI", sans-serif`,K.fillStyle=q,K.fillText(Y,E,N)};W("Boarding card",34,50,34,600,"#f2efe6"),W("Paris",34,188,92,650),W("3 March",34,262,38),W("9:40",330,262,38),W("Seat 14A",34,344,38),K.strokeStyle="#a9a697",K.lineWidth=4,K.setLineDash([10,12]),K.beginPath(),K.moveTo(640,90),K.lineTo(640,392),K.stroke(),K.fillStyle="#1a2230";let H=690;for(let Y of[6,3,9,4,4,10,3,6,5,9,3,4,8])K.fillRect(H,120,Y,240),H+=Y+7;let U=new $8(Z);U.colorSpace=N6,U.anisotropy=8;let X=X$(z6(new P8(1.02,0.006,0.453),[$,$,new nJ({map:U,roughness:0.7,color:13224393}),$,$,$],[0.05,0.1195,0.02],[0,0.32,0]));return J.add(X),J}function VX(J,Q=!1){let $=J[0].index!==null,Z=new Set(Object.keys(J[0].attributes)),K=new Set(Object.keys(J[0].morphAttributes)),W={},H={},U=J[0].morphTargetsRelative,X=new gJ;X.morphTargetsRelative=U;let Y=0;for(let E=0;E<J.length;++E){let N=J[E],G=0,F=0;if($!==(N.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let q in N.attributes){if(!Z.has(q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+'. All geometries must have compatible attributes; make sure "'+q+'" attribute exists among all geometries, or in none of them.'),null;if(W[q]===void 0)W[q]=[];W[q].push(N.attributes[q]),G++}if(G!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". Make sure all geometries have the same number of attributes."),null;if(U!==N.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let q in N.morphAttributes){if(!K.has(q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+".  .morphAttributes must be consistent throughout all geometries."),null;if(N.morphAttributes[q].length!==J[0].morphAttributes[q].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+'. All geometries must have the same number of morph targets for the "'+q+'" morph attribute.'),null;if(H[q]===void 0)H[q]=[];H[q].push(N.morphAttributes[q]),F++}if(F!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let q;if($)q=N.index.count;else if(N.attributes.position!==void 0)q=N.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". The geometry must have either an index or a position attribute"),null;X.addGroup(Y,q,E),Y+=q}}if($){let E=0,N=[];for(let G=0;G<J.length;++G){let F=J[G].index;for(let q=0;q<F.count;++q)N.push(F.getX(q)+E);E+=J[G].attributes.position.count}X.setIndex(N)}for(let E in W){let N=MX(W[E]);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" attribute."),null;X.setAttribute(E,N)}for(let E in H){let N=H[E][0].length;if(N===0)continue;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[E]=[];for(let G=0;G<N;++G){let F=[];for(let M=0;M<H[E].length;++M)F.push(H[E][M][G]);let q=MX(F);if(!q)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" morphAttribute."),null;X.morphAttributes[E].push(q)}}return X}function MX(J){let Q,$,Z,K=-1,W=0;for(let Y=0;Y<J.length;++Y){let E=J[Y];if(Q===void 0)Q=E.array.constructor;if(Q!==E.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=E.itemSize;if($!==E.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Z===void 0)Z=E.normalized;if(Z!==E.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let N=E.isInterleavedBufferAttribute?A9:E.gpuType;if(K===-1)K=N;if(K!==N)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;W+=E.count*$}let H=new Q(W),U=new C9(H,$,Z),X=0;for(let Y=0;Y<J.length;++Y){let E=J[Y];if(E.isInterleavedBufferAttribute){let N=X/$;for(let G=0,F=E.count;G<F;G++)for(let q=0;q<$;q++){let M=E.getComponent(G,q);U.setComponent(G+N,q,M)}}else H.set(E.array,X);X+=E.count*$}if(K!==void 0)U.gpuType=K;return U}var vq=new Float64Array(1),AR=new Int32Array(vq.buffer);var g0=0.011;function Z9(J,Q,$,{corner:Z=18,edge:K=1,front:W=K,circle:H=!1}={}){let U=Math.min(H?$:$*1.16,J/2,Q/2),X=H?2:2.32,Y=J/2,E=Q/2,N=[],G=(q,M,D)=>{for(let O=1;O<=D;O++)N.push([q[0]+(M[0]-q[0])*O/(D+1),q[1]+(M[1]-q[1])*O/(D+1)])},F=(q,M,D,O,L)=>{for(let V=0;V<=Z;V++){let z=V/Z*Math.PI/2,k=Math.pow(Math.abs(Math.cos(z)),2/X),_=Math.pow(Math.abs(Math.sin(z)),2/X),[R,C]=L?[_,k]:[k,_];N.push([q+D*U*R,M+O*U*C])}};return F(Y-U,-E+U,1,-1,!0),G([Y,-E+U],[Y,E-U],K),F(Y-U,E-U,1,1,!1),G([Y-U,E],[-Y+U,E],K),F(-Y+U,E-U,-1,1,!0),G([-Y,E-U],[-Y,-E+U],K),F(-Y+U,-E+U,-1,-1,!1),G([-Y+U,-E],[Y-U,-E],W),N}function H8(J,Q,$,Z,K={}){let{dent:W}=K,H=Z.map((U)=>{let X=[],Y=[],E=U.map(([F,q])=>Z9(J-F*2,Q-F*2,Math.max(0.05,$-F),K).map(([M,D])=>[M,W?W(M,D,q):D,q])),N=E[0].length;for(let F of E)for(let q of F)X.push(...q);for(let F=0;F+1<E.length;F++)for(let q=0;q<N;q++){let M=F*N+q,D=F*N+(q+1)%N;Y.push(M,D,M+N,D,D+N,M+N)}let G=new gJ;return G.setAttribute("position",new EJ(X,3)),G.setIndex(Y),G.computeVertexNormals(),G.setAttribute("uv",new EJ(new Float32Array(X.length/3*2),2)),G.toNonIndexed()});return q9(H)}function F9(J,Q,$=[],Z=!1){let K=new p8(J.map(([H,U])=>new K0(H,U)));for(let H of $)K.holes.push(new n6(H.map(([U,X])=>new K0(U,X))));let W=new y7(K);if(Z){let H=W.index.array;for(let U=0;U<H.length;U+=3)[H[U],H[U+1]]=[H[U+1],H[U]];W.computeVertexNormals()}return W.translate(0,0,Q),W.toNonIndexed()}var sK=(J,Q,$)=>J.map(([Z,K])=>[Z+Q,K+$]);function q9(J){let Q=VX(J.map(($)=>{$=$.index?$.toNonIndexed():$;for(let Z of Object.keys($.attributes))if(!["position","normal","uv"].includes(Z))$.deleteAttribute(Z);return $}));for(let $ of J)$.dispose();return Q}var m8=(J,Q,$=1,Z=7,K=1)=>Array.from({length:Z+1},(W,H)=>{let U=H/Z*Math.PI/2;return[J*(1-Math.cos(U)),Q-$*J*K*(1-Math.sin(U))]});function C8(J,Q,$,Z,K,W){return q9([H8(J,Q,$,[[[0,0],[0,Z-K]],m8(K,Z,1,4)],W),F9(Z9(J-K*2,Q-K*2,Math.max(0.05,$-K),W),Z)])}var U8=312.6,_8=221.2,d8=12.5,CJ=11.2,l7=1.3,c7={w:302.4,h:196.4},aJ={w:277.4,h:114.2,back:20.5},Q7={w:130,h:80.5,front:3.4},I6=_8/2-aJ.back-aJ.h/2,LX=-_8/2+Q7.front+Q7.h/2,D9=(J,Q,$=!1,Z=!0)=>{J.scale(g0,g0,g0);let K=new fJ(J,Q);return K.castShadow=$,K.receiveShadow=Z,K};function aK(J=256,Q=150,$=215){let Z=document.createElement("canvas");Z.width=Z.height=J;let K=Z.getContext("2d"),W=K.createImageData(J,J),H=7,U=()=>(H=H*16807%2147483647)/2147483647;for(let Y=0;Y<W.data.length;Y+=4)W.data[Y]=W.data[Y+1]=W.data[Y+2]=Q+($-Q)*(U()+U())/2,W.data[Y+3]=255;K.putImageData(W,0,0);let X=new $8(Z);return X.wrapS=X.wrapT=X6,X}var iK=19.05,oK=18.95,Y$=2.6,fq=[["esc*1.5","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","touch"],["~|`","!|1","@|2","#|3","$|4","%|5","^|6","&|7","*|8","(|9",")|0","_|-","+|=","delete*1.5"],["tab*1.5",..."QWERTYUIOP","{|[","}|]","||\\"],["caps lock*1.75",..."ASDFGHJKL",":|;",`"|'`,"return*1.75"],["shift*2.25",..."ZXCVBNM","<|,",">|.","?|/","shift*2.25"],["fn","control","option","command*1.25","space*5","command*1.25","option","left","updown","right"]];function yq(){let J=[],Q=[],$=aJ.h/2-(aJ.h-(oK*6-Y$))/2,Z=-(iK*14.5-Y$)/2,K=(W,H,U,X)=>{let Y=C8(U,X,1.7,1.25,0.28,{corner:4});Y.translate(W,H,0),Q.push(Y)};return fq.forEach((W,H)=>{let U=Z,X=$-H*oK,Y=oK-Y$;for(let E of W){let[N,G="1"]=E.length>1&&/\*[\d.]+$/.test(E)?E.split(/\*(?=[\d.]+$)/):[E],F=iK*+G-Y$,q=U+F/2;if(N==="updown"){let M=(Y-0.9)/2;K(q,X-M/2,F,M),K(q,X-Y+M/2,F,M),J.push(["up",q,X-M/2,F,M],["down",q,X-Y+M/2,F,M])}else if(N==="left"||N==="right"){let M=(Y-0.9)/2;K(q,X-Y+M/2,F,M),J.push([N,q,X-Y+M/2,F,M])}else K(q,X-Y/2,F,Y),J.push([N,q,X-Y/2,F,Y,U<0?"left":"right"]);U+=iK*+G}}),{tops:J,body:q9(Q)}}function xq(J){let Q=document.createElement("canvas"),$=4096/aJ.w;Q.width=4096,Q.height=Math.round(aJ.h*$);let Z=Q.getContext("2d");Z.scale($,$),Z.translate(aJ.w/2,aJ.h/2),Z.fillStyle=Z.strokeStyle="#fff",Z.lineCap=Z.lineJoin="round",Z.textBaseline="middle";let K=(G,F=400)=>Z.font=`${F} ${G}px "SF Pro Text", -apple-system, "Helvetica Neue", Inter, sans-serif`,W=(G,F,q,M,D,O="center")=>{K(M,D),Z.textAlign=O,Z.fillText(G,F,q)},H=(G,F,q,M=1,D=!1,O=0.32)=>{Z.save(),Z.translate(F,q),Z.scale(M,M),Z.lineWidth=O/M;let L=new Path2D(G);D?Z.fill(L):Z.stroke(L),Z.restore()},U=(G,F,q,M)=>{Z.lineWidth=0.32,Z.beginPath(),Z.arc(G,F,q,0,7),Z.stroke();for(let D=0;D<8;D++){let O=D*Math.PI/4;Z.beginPath(),Z.moveTo(G+Math.cos(O)*(q+0.55),F+Math.sin(O)*(q+0.55)),Z.lineTo(G+Math.cos(O)*(q+0.55+M),F+Math.sin(O)*(q+0.55+M)),Z.stroke()}},X=(G,F,q)=>{H("M-2 -.7H-1L.3 -1.8V1.8L-1 .7H-2Z",G-0.6,F,1,!0);for(let M=0;M<q;M++)Z.lineWidth=0.32,Z.beginPath(),Z.arc(G-0.2,F,1.2+M*0.85,-0.75,0.75),Z.stroke()},Y={F1:(G,F)=>U(G,F,0.75,0.28),F2:(G,F)=>U(G,F,1,0.6),F3:(G,F)=>{Z.lineWidth=0.3;for(let[q,M,D,O]of[[-2.2,-1.4,1.7,1.2],[-0.1,-1.4,2.3,1.2],[-2.2,0.3,2.3,1.2],[0.5,0.3,1.7,1.2]])Z.strokeRect(G+q,F+M,D,O)},F4:(G,F)=>{Z.lineWidth=0.36,Z.beginPath(),Z.arc(G-0.3,F-0.3,1.25,0,7),Z.moveTo(G+0.65,F+0.65),Z.lineTo(G+1.7,F+1.7),Z.stroke()},F5:(G,F)=>{H("M-.7 -1.1A.7 .7 0 0 1 .7 -1.1V.1A.7 .7 0 0 1 -.7 .1Z",G,F-0.5,1),H("M-1.4 0A1.4 1.4 0 0 0 1.4 0M0 1.4V2.1",G,F-0.4,1)},F6:(G,F)=>H("M1.5 .9A1.9 1.9 0 1 1 -.6 -1.8A1.6 1.6 0 0 0 1.5 .9Z",G,F,1),F7:(G,F)=>H("M-.1 -1.1V1.1L-2 0ZM1.9 -1.1V1.1L0 0Z",G,F,1,!0),F8:(G,F)=>H("M-2 -1.1V1.1L-.1 0ZM.6 -1.1H1.1V1.1H.6ZM1.6 -1.1H2.1V1.1H1.6Z",G,F,1,!0),F9:(G,F)=>H("M.1 -1.1V1.1L2 0ZM-1.9 -1.1V1.1L0 0Z",G,F,1,!0),F10:(G,F)=>X(G+0.5,F,0),F11:(G,F)=>X(G,F,1),F12:(G,F)=>X(G,F,2)},E={tab:1,"caps lock":1,shift:1,delete:1,return:1,esc:1};for(let[G,F,q,M,D,O]of J){let L=F,V=-q;if(Y[G])Y[G](L,V-1.4),W(G,L,V+4.6,2.1);else if(G==="touch"||G==="space")continue;else if(E[G]){let z=O==="right"&&G!=="esc";if(W(G,z?L+M/2-1.9:L-M/2+1.9,V+D/2-3,2.75,400,z?"right":"left"),G==="caps lock")Z.beginPath(),Z.arc(L-M/2+2.6,V-D/2+2.8,0.5,0,7),Z.globalAlpha=0.3,Z.fill(),Z.globalAlpha=1}else if(G==="fn"){W("fn",L+M/2-1.8,V-D/2+3.2,2.75,400,"right"),Z.lineWidth=0.3;let z=L-M/2+3.4,k=V+D/2-3.4;Z.beginPath(),Z.arc(z,k,1.6,0,7),Z.moveTo(z-1.6,k),Z.lineTo(z+1.6,k),Z.ellipse(z,k,0.7,1.6,0,0,7),Z.stroke()}else if(["control","option","command"].includes(G)){let z=L>0;W({control:"⌃",option:"⌥",command:"⌘"}[G],z?L-M/2+1.8:L+M/2-1.8,V-D/2+3.5,3.5,400,z?"left":"right"),W(G,z?L-M/2+1.8:L+M/2-1.8,V+D/2-2.9,2.5,400,z?"left":"right")}else if(["left","right","up","down"].includes(G))Z.save(),Z.translate(L,V),Z.rotate({right:0,down:Math.PI/2,left:Math.PI,up:-Math.PI/2}[G]),Z.beginPath(),Z.moveTo(-0.75,-1),Z.lineTo(0.95,0),Z.lineTo(-0.75,1),Z.closePath(),Z.fill(),Z.restore();else if(G.includes("|")&&G.length===3){let[z,k]=[G[0],G[2]];W(z,L,V-3.1,3.7),W(k,L,V+3.1,3.9)}else W(G,L,V+0.1,4.9)}let N=new $8(Q);return N.anisotropy=16,N.colorSpace=N6,N}function bq(){let J=document.createElement("canvas");J.width=128,J.height=1408;let Q=J.getContext("2d");Q.fillStyle="#000",Q.fillRect(0,0,128,1408),Q.fillStyle="#fff";for(let Z=0;Z<88;Z++)for(let K=0;K<9;K++)Q.beginPath(),Q.arc(8+K*14+Z%2*7,8+Z*16,4.1,0,7),Q.fill();let $=new $8(J);return $.anisotropy=16,$}class rK{constructor(J){let Q=aK(),$=new N9({color:12896204,metalness:1,roughness:0.52,roughnessMap:Q,envMapIntensity:1.15}),Z=new nJ({color:328966,roughness:0.72,metalness:0.1,envMapIntensity:0.4}),K=new N9({color:131587,roughness:0.09,clearcoat:1,clearcoatRoughness:0.04,envMapIntensity:0.8});this.metal=$;let W=this.group=new U9,H=this.low=new U9;H.rotation.x=-Math.PI/2,H.position.y=l7*g0,W.add(H,J7(U8*g0*0.97,_8*g0*0.95,0.13,0.34,0.9));let U=27.5,X=(i,O0,R0)=>{if(O0>-_8/2+6)return O0;let r=_7.smoothstep(U+1.6-Math.abs(i),0,3.2),Z0=_7.smoothstep(R0,CJ*0.42,CJ*0.62);return O0+2.9*r*Z0},Y={corner:16,edge:1,front:150,dent:X},E=4.6,N=[...m8(E,0,-1,9).reverse(),[0,CJ*0.4],[0,CJ*0.5],[0,CJ*0.6],[0,CJ*0.75],[0,CJ-0.55]],G=[[0,CJ-0.55],[0.12,CJ-0.2],[0.42,CJ]],F=Z9(U8-0.84,_8-0.84,d8-0.42,Y).map(([i,O0])=>[i,X(i,O0,CJ)]),q=sK(Z9(aJ.w,aJ.h,3.2,{corner:8}),0,I6),M=sK(Z9(Q7.w+0.5,Q7.h+0.5,3.4,{corner:8}),0,LX);H.add(D9(q9([H8(U8,_8,d8,[N,G],Y),F9(F,CJ,[q,M]),F9(Z9(U8-E*2,_8-E*2,d8-E,{corner:16}),0,[],!0)]),$,!0));let D=D9(q9([F9(q,CJ-1.35),H8(aJ.w,aJ.h,3.2,[[[0,CJ],[0,CJ-1.35]]],{corner:8}).translate(0,I6,0)]),Z);D.material=Z,H.add(D);let{tops:O,body:L}=yq();L.translate(0,I6,CJ-1.35);let V=D9(L,new nJ({color:657931,roughness:0.58,metalness:0,envMapIntensity:0.55}));H.add(V);let z=xq(O);this.letters=new Q8({color:16777215,map:z,alphaMap:z,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});let k=D9(new oJ(aJ.w,aJ.h),this.letters,!1,!1);k.position.set(0,I6*g0,(CJ-0.07)*g0),H.add(k),this.under=new Q8({color:16777215,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1});let _=D9(new oJ(aJ.w-3,aJ.h-3),this.under,!1,!1);_.position.set(0,I6*g0,(CJ-1.3)*g0),H.add(_);let[,R,C]=O.find((i)=>i[0]==="touch"),T=D9(new O6(5.1,5.5,48),new nJ({color:3815998,metalness:0.9,roughness:0.3}),!1);T.position.set(R*g0,(I6+C)*g0,(CJ-0.06)*g0),H.add(T);let f=D9(F9(M,CJ-0.5),Z);H.add(f);let w=D9(C8(Q7.w,Q7.h,3.2,0.5,0.1,{corner:8}),new N9({color:12369861,metalness:1,roughness:0.56,envMapIntensity:1.1}));w.position.set(0,LX*g0,(CJ-0.53)*g0),H.add(w);let h=new nJ({color:1052690,alphaMap:bq(),transparent:!0,roughness:0.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let i of[-1,1]){let O0=D9(new oJ(9.4,104),h,!1);O0.position.set(i*(aJ.w/2+9.1)*g0,I6*g0,(CJ+0.02)*g0),H.add(O0)}for(let[i,O0]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let R0=D9(new Z8(8,7.4,l7+0.4,32).rotateX(Math.PI/2),Z,!1);R0.position.set(i*(U8/2-24)*g0,O0*(_8/2-22)*g0,-l7/2*g0),H.add(R0)}let y=this.lid=new U9,x=215.6,c=3.9,a=-_8/2*g0;y.position.set(0,(l7+CJ-1.1)*g0,a-0.6*g0),W.add(y);let p=D9(new Z8(3.3,3.3,268,24).rotateZ(Math.PI/2),Z,!1);p.position.set(0,(l7+CJ-3)*g0,a+1.2*g0),W.add(p);let e=q9([H8(U8,x,d8,[[...m8(2.6,-c,-1,7).reverse(),[0,-0.5]],[[0,-0.5],[0.15,-0.12],[0.5,0]]],{corner:16}),F9(Z9(U8-5.2,x-5.2,d8-2.6,{corner:16}),-c,[],!0),F9(Z9(U8-1,x-1,d8-0.5,{corner:16}),0,[Z9(U8-2.6,x-2.6,d8-1.3,{corner:16})])]);e.translate(0,x/2,0),y.add(D9(e,$,!0,!1));let n=q9([F9(Z9(U8-2.6,x-2.6,d8-1.3,{corner:16}),-0.12)]);n.translate(0,x/2,0),y.add(D9(n,K,!0,!1)),this.face=D9(new oJ(c7.w,c7.h),J,!1,!1),this.face.position.set(0,(x-5.2-c7.h/2)*g0,-0.02*g0),y.add(this.face),this.open(1)}open(J){this.lid.rotation.x=1.555-1.8*J}corners(){let J=c7.w*g0/2,Q=c7.h*g0/2;return[[-J,Q],[J,Q],[J,-Q],[-J,-Q]].map(([$,Z])=>this.face.localToWorld(new b($,Z,0.001)))}}var G$=71.9,u8=150,tK=8.75,eK=12.9,JW=36,E$={w:66.59217391304348,h:144.78},k8=(J,Q,$=!1,Z=!1)=>{J.scale(g0,g0,g0);let K=new fJ(J,Q);return K.castShadow=$,K.receiveShadow=Z,K};class QW{constructor(J){let Q=this.group=new U9,$=this.body=new U9;$.position.set(0,(u8/2+JW)*g0,0),$.rotation.x=-0.22,Q.add($);let Z=new N9({color:7026749,metalness:1,roughness:0.5,roughnessMap:aK(256,160,225),envMapIntensity:1.5}),K=new N9({color:65794,roughness:0.06,clearcoat:1,clearcoatRoughness:0.03,envMapIntensity:0.9});Z.onBeforeCompile=(z)=>{z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
varying vec3 at_;`).replace("#include <begin_vertex>",`#include <begin_vertex>
at_ = position;`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 at_;`).replace("#include <color_fragment>",`#include <color_fragment>
float line_ = 1. - smoothstep(${(0.42*g0).toFixed(5)}, ${(0.62*g0).toFixed(5)}, abs(abs(at_.y) - ${(61.8*g0).toFixed(5)})); diffuseColor.rgb *= 1. - .45 * line_;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - .8 * line_;`)};let W={corner:22},H=tK/2,U=[...m8(2.9,-H,-1,9).reverse(),...m8(2.9,H,1,9).slice(0,7)];$.add(k8(q9([H8(G$,u8,eK,[U],W),F9(Z9(G$-5.8,u8-5.8,eK-2.9,W),-H,[],!0)]),Z,!0));let X=m8(2.9,H,1,9)[6],Y=G$-X[0]*2,E=u8-X[0]*2,N=eK-X[0];$.add(k8(q9([H8(Y,E,N,[[[0,X[1]],[0.12,H-0.38],[0.42,H-0.12],[0.95,H]]],W),F9(Z9(Y-1.9,E-1.9,N-0.95,W),H)]),K,!0)),this.face=k8(F9(Z9(E$.w,E$.h,9.6,W),0),J),this.face.position.z=(H+0.03)*g0,$.add(this.face);let G=k8(C8(13.5,0.55,0.27,0.05,0.02,{corner:4}),new nJ({color:1513242,roughness:0.9}));G.position.set(0,(u8/2-1.75)*g0,(H-0.02)*g0),$.add(G);let F=(z,k,_,R=0.55,C=3.3)=>{let T=_-k,f=C8(T,C,C/2,R+0.5,0.3,{corner:8});f.rotateZ(Math.PI/2),f.rotateY(z*Math.PI/2);let w=k8(f,Z,!0);w.position.set(z*(G$/2-0.5)*g0,(u8/2-(k+_)/2)*g0,0),$.add(w)};F(-1,30.6,37.6),F(-1,42.9,53.6),F(-1,57,67.7),F(1,46.6,64.2),F(1,88.5,105.5,0.08,3.6),this.back($,Z,W);let q=new N9({color:12172482,metalness:1,roughness:0.42,envMapIntensity:1.1}),M=k8(C8(62,62,31,4.2,0.9,{corner:28,circle:!0}),q,!0,!0);M.rotation.x=-Math.PI/2,M.position.set(0,0,-0.16),Q.add(M);let D=k8(new Z8(4.6,4.6,u8*0.44+JW,28).translate(0,(u8*0.44+JW)/2,0),q,!0,!0);D.position.z=-24*g0,Q.add(D);let O=q9([C8(54,54,27,5.4,1.2,{corner:30,circle:!0}),new Z8(9,9,12,32).rotateX(Math.PI/2).translate(0,0,8)]);O.rotateY(Math.PI);let L=k8(O,q,!0,!0);L.position.set(0,-14*g0,(-tK/2-0.1)*g0),$.add(L);let V=J7(0.62,0.62,0.31,0.2,0.9);V.position.z=-0.16,Q.add(V)}back(J,Q,$){let Z=(Y,E,N=0,G=0,F=0)=>{Y.rotateY(Math.PI);let q=k8(Y,E,!0,!0);return q.position.set(N*g0,G*g0,F*g0),J.add(q),q},K=-tK/2,W=new N9({color:4004896,metalness:0.4,roughness:0.46,envMapIntensity:1.1}),H=new N9({color:197380,roughness:0.12,clearcoat:1,clearcoatRoughness:0.03}),U=new N9({color:790564,roughness:0.04,metalness:0.4,clearcoat:1,envMapIntensity:1.6}),X=Array.from({length:9},(Y,E)=>{let N=E/8,G=N*N*(3-2*N);return[N*3.2,G*2.5]});Z(q9([H8(66.5,42.5,11.2,[X],$),F9(Z9(60.1,36.1,8,$),2.5)]),Q,0,50.4,K+0.1),Z(C8(63,90,9.4,0.28,0.16,$),W,0,-21.4,K+0.1);for(let[Y,E]of[[-19.6,60.2],[-19.6,41.2],[-2.6,50.7]])Z(q9([H8(17.2,17.2,8.6,[[[0,0],[0,1.5]],[[0,1.5],[0.18,1.8],[0.5,1.95],[1.25,1.95]],[[1.25,1.95],[1.4,1.5]]],{corner:14,circle:!0})]),Q,-Y,E,K-2.3),Z(new Z8(7.3,7.3,1.5,48).rotateX(Math.PI/2),H,-Y,E,K-3.1),Z(new g8(3.4,40),U,-Y,E,K-3.87),Z(new O6(3.4,3.75,40),new nJ({color:2829107,metalness:0.8,roughness:0.3}),-Y,E,K-3.88);Z(new g8(3.3,40),new N9({color:15262418,roughness:0.35,clearcoat:1}),-21.5,60.4,K-2.46),Z(new g8(3.3,40),H,-21.5,41.2,K-2.46),Z(new g8(0.62,20),H,-21.5,50.6,K-2.46)}corners(){let J=E$.w*g0/2,Q=E$.h*g0/2;return[[-J,Q],[J,Q],[J,-Q],[-J,-Q]].map(([$,Z])=>this.face.localToWorld(new b($,Z,0.001)))}}var n7=(J,Q=0,$=1)=>Math.min($,Math.max(Q,J)),P6=(J)=>J*J*(3-2*J),C6=(J,Q,$)=>n7((J-Q)/($-Q)),dJ=(J,Q,$)=>J+(Q-J)*$;class $W{constructor(J,Q,$){this.box=Q;let Z=this.renderer=new lK({canvas:J,antialias:!0,powerPreference:"high-performance"});Z.toneMapping=B7,Z.toneMappingExposure=1.3,Z.shadowMap.enabled=!0,Z.shadowMap.type=f8,Z.shadowMap.autoUpdate=!1;let K=this.scene=new T7;K.background=new c0(329484),this.camera=new lJ(20,1,0.5,60),K.environment=this.softboxes(Z),K.environmentIntensity=0.62,this.desk=new nK($.wood),K.add(this.desk.mesh,OX($.plaster));let W=()=>new Q8({color:0,toneMapped:!1});this.mac=new rK(W()),this.phone=new QW(W()),this.papers=RX(),K.add(this.mac.group,this.phone.group,this.papers);let H=this.moon=new g7(12176885,900,0,0.46,0.2,1.7);H.position.set(-6.2,6.4,7.4),H.target.position.set(1,1.25,-2.4),H.map=DX(),H.castShadow=!0,H.shadow.mapSize.set(2048,2048),H.shadow.camera.near=4,H.shadow.camera.far=20,H.shadow.radius=7,H.shadow.blurSamples=20,H.shadow.bias=-0.0002,H.shadow.normalBias=0.02,this.sky=new tQ(8359856,4863268,0.26),this.glow=new g7(10274559,0,7,1.15,1,1.6),this.glow.position.set(0,1.35,-1.25),this.glow.target.position.set(0,-0.1,0.9),this.small=new a6(10274559,0,2.4,1.8);let U=new a6(16757372,8,0,1.7);U.position.set(6.4,1.7,1.6),this.shine=new a6(10274559,0,5,1.8),K.add(H,H.target,this.sky,this.glow,this.glow.target,this.small,U,this.shine),this.light=new c0(0.55,0.8,1),this.shade=2,this.resize()}softboxes(J){let Q=new T7,$=(W,H,U,X,Y,E,N)=>{let G=new fJ(new oJ(W,H),new Q8({color:new c0(E).multiplyScalar(N),side:_9}));G.position.set(U,X,Y),G.lookAt(0,0,0),Q.add(G)};Q.add(new fJ(new x7(20,32,16),new Q8({color:724760,side:Q9}))),$(3,9,-9,4,5,12374783,9),$(12,1.6,1,9,-3,13622517,7),$(1.2,8,10,3,1,10467560,4),$(9,3,0,3,11,6122892,0.8);let Z=new r6(J),K=Z.fromScene(Q,0.03).texture;return Z.dispose(),K}resize(){let J=this.w=this.box.clientWidth,Q=this.h=this.box.clientHeight;this.tall=J/Q<1.05,this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,this.most??1.75)),this.renderer.setSize(J,Q,!1);let $=this.renderer.getDrawingBufferSize(new K0);this.desk.target.setSize(Math.ceil($.x/3),Math.ceil($.y/3));let Z=(K,W,H,U,X)=>{K.position.set(W,H,U),K.rotation.y=X};if(this.tall)Z(this.phone.group,1.02,0,1.75,-0.1),Z(this.papers,-2.9,0,1,0.3);else Z(this.phone.group,2.24,0,-0.26,-0.17),Z(this.papers,-2.95,0,-0.1,0.36);this.phoneTurn=this.phone.group.rotation.y,this.shade=2}look({near:J=0,lean:Q=[0,0],lid:$=1,turn:Z=0,lit:K=1,night:W=1,star:H=null,focus:U=0,free:X=[62,100]}){let{camera:Y,w:E,h:N,mac:G,phone:F}=this,q=P6(n7(J)),M=E/N,D=Math.tan(Y.fov*Math.PI/360),O=N/Math.max(200,N-X[0]-X[1]),L=this.tall?U:0;if(G.open($),F.group.rotation.y=this.phoneTurn*(this.tall?1-q*0.4:1)+Math.PI*2*Z,this.tall)F.group.position.set(dJ(1.02,1.86,q),0,dJ(1.75,0.9,q));let V=dJ(1.34,1.23,L),z=this.tall?dJ(3.95,dJ(3.6,0.9,L),q):dJ(6.85,4.92,q),k=this.tall?dJ(6.6,dJ(2.2,1.74,L)*O,q):dJ(3.62,2.2*O,q),_=Math.max(z/M,k),R=_/(2*D),C=this.tall?dJ(0,dJ(0,F.group.position.x,L),q):dJ(-0.36,0.56,q),T=dJ(this.tall?1.72:1.1,V-(X[1]-X[0])/2/N*_,q),f=new b(C,T,dJ(-1.2,F.group.position.z,L*q)),w=Q[0]*dJ(0.075,0.02,q)+dJ(-0.045,0,q),h=dJ(0.115,this.tall?dJ(0.16,0.05,L):0.075,q)+Q[1]*dJ(0.032,0.01,q);Y.position.set(f.x+R*Math.sin(w)*Math.cos(h),f.y+R*Math.sin(h),f.z+R*Math.cos(w)*Math.cos(h)),Y.lookAt(f),Y.aspect=M,Y.updateProjectionMatrix(),Y.updateMatrixWorld(),this.scene.updateMatrixWorld(),this.moon.intensity=130+300*W;let{light:y}=this;if(G.face.material.color.copy(y).multiplyScalar(0.1*K),F.face.material.color.copy(y).multiplyScalar(0.1*K),this.glow.color.copy(y),this.glow.intensity=5*K*P6(C6($,0.4,1)),G.letters.opacity=0.86*K,G.letters.color.setRGB(0.93,0.96,1),G.under.opacity=0.05*K,G.under.color.copy(y),this.small.color.copy(y),this.small.intensity=0.55*K,F.face.localToWorld(this.small.position.set(0,0,0.45)),H)this.shine.position.copy(H.at),this.shine.intensity=H.much*6,this.shine.color.copy(H.light);else this.shine.intensity=0;let x=`${$.toFixed(4)} ${Z.toFixed(4)} ${F.group.position.x.toFixed(3)}`;if(x!==this.key)this.key=x,this.shade=2;if(this.shade>0)this.renderer.shadowMap.needsUpdate=!0,this.shade--;return{mac:this.flat(G.corners()),phone:this.flat(F.corners())}}draw(){this.desk.reflect(this.renderer,this.scene,this.camera,[this.desk.mesh]),this.renderer.render(this.scene,this.camera)}under(J,Q,$=-0.4){let Z=new b(J/this.w*2-1,1-Q/this.h*2,0.5).unproject(this.camera).sub(this.camera.position);return Z.multiplyScalar(($-this.camera.position.z)/Z.z).add(this.camera.position)}flat(J){return J.map((Q)=>{let $=Q.clone().project(this.camera);return[($.x+1)/2*this.w,(1-$.y)/2*this.h]})}}function BX(J,Q,[$,Z,K,W]){let H=Z[0]-K[0],U=W[0]-K[0],X=$[0]-Z[0]+K[0]-W[0],Y=Z[1]-K[1],E=W[1]-K[1],N=$[1]-Z[1]+K[1]-W[1],G=H*E-U*Y,F=(X*E-U*N)/G,q=(H*N-X*Y)/G;return`matrix3d(${[(Z[0]-$[0]+F*Z[0])/J,(Z[1]-$[1]+F*Z[1])/J,0,F/J,(W[0]-$[0]+q*W[0])/Q,(W[1]-$[1]+q*W[1])/Q,0,q/Q,0,0,1,0,$[0],$[1],0,1].map((D)=>+D.toFixed(9)).join()})`}var zX=([J,Q,$])=>(Q[0]-J[0])*($[1]-Q[1])-(Q[1]-J[1])*($[0]-Q[0])>60;function IX(J,Q,[$,Z,K,W]){let H=Z[0]-K[0],U=W[0]-K[0],X=$[0]-Z[0]+K[0]-W[0],Y=Z[1]-K[1],E=W[1]-K[1],N=$[1]-Z[1]+K[1]-W[1],G=H*E-U*Y,F=(X*E-U*N)/G,q=(H*N-X*Y)/G,M=Z[0]-$[0]+F*Z[0],D=W[0]-$[0]+q*W[0],O=$[0],L=Z[1]-$[1]+F*Z[1],V=W[1]-$[1]+q*W[1],z=$[1];return{to:(k,_)=>{let R=k/J,C=_/Q,T=F*R+q*C+1;return[(M*R+D*C+O)/T,(L*R+V*C+z)/T]},from:(k,_)=>{let R=M-k*F,C=D-k*q,T=k-O,f=L-_*F,w=V-_*q,h=_-z,y=R*w-C*f;return[(T*w-C*h)/y*J,(R*h-T*f)/y*Q]}}}var l8=(J,Q,$,Z,K=Q)=>({name:J,light:Q,night:$,day:Z,deep:K}),yJ={midnight:l8("Midnight",[0.55,0.8,1],[0.031,0.043,0.074],[0.945,0.957,0.976],[0.16,0.36,0.86]),carbon:l8("Carbon",[0.86,0.89,0.95],[0.066,0.066,0.07],[0.945,0.945,0.95],[0.42,0.42,0.46]),lavender:l8("Lavender",[0.8,0.74,1],[0.105,0.095,0.155],[0.918,0.896,0.985]),purple:l8("Purple",[0.78,0.52,1],[0.08,0.036,0.135],[0.936,0.882,0.988]),indigo:l8("Indigo",[0.54,0.6,1],[0.038,0.042,0.135],[0.886,0.9,0.992]),ocean:l8("Ocean",[0.42,0.87,0.93],[0.018,0.066,0.086],[0.868,0.945,0.96]),rose:l8("Rose",[1,0.62,0.78],[0.102,0.046,0.072],[0.985,0.902,0.93]),sand:l8("Sand",[0.95,0.86,0.73],[0.088,0.076,0.062],[0.96,0.93,0.884])},K9={asks:[1,0.76,0.38],done:[0.42,0.95,0.7],stopped:[1,0.47,0.42]},F$={season:"By season",snow:"Snow",blossom:"Cherry blossom",autumn:"Autumn",rain:"Rain",sun:"Sun",eerie:"Eerie",none:"None"},hq=(J=new Date().getMonth())=>["snow","snow","blossom","blossom","blossom","sun","sun","sun","autumn","autumn","autumn","snow"][J],h0={theme:"midnight",glass:!0,looks:"night",weather:"season",sparks:!0,barAt:"bottom",sharing:!0,sounds:!1,login:!0,hey:!0,keeps:!0,ears:"redux",mine:!1,voice:"heart",speed:1,speaks:!0,brain:"claude",asksForClaude:!0,answerSeconds:30,mouseStops:!0,learns:!0,history:!0,double:!0,ignore:0.25,link:!0},ZW=new Set,X8=(J)=>{return ZW.add(J),()=>ZW.delete(J)};function AJ(J,Q){if(h0[J]===Q)return;h0[J]=Q;for(let $ of ZW)$(J,Q)}var l9=()=>h0.looks!=="day",q$=()=>h0.weather==="season"?hq():h0.weather,GJ=(J,Q=1)=>`rgb(${J.map(($)=>Math.round($*255)).join(" ")}${Q<1?` / ${+Q.toFixed(3)}`:""})`,N$=(J,Q,$)=>J.map((Z,K)=>Z+(Q[K]-Z)*$);function s7(J,{theme:Q=h0.theme,glass:$=h0.glass,night:Z=l9()}={}){let K=yJ[Q],W=Z?K.night:K.day,H=$?N$(W,Z?N$(K.deep,K.light,0.15):K.light,Z?0.2:0.14):W,U=Z?K.light:N$(K.deep,[0,0,0],Q==="midnight"?0.05:0.45),X={ground:GJ(H,$?0.84:1),floor:GJ(H),side:$?Z?"rgb(18 23 34 / .62)":"rgb(255 255 255 / .42)":Z?"rgb(255 255 255 / .035)":"rgb(0 0 0 / .035)",glow:GJ(U),soft:GJ(U,Z?0.2:0.16),light:GJ(K.light),words:Z?"rgb(255 255 255 / .95)":"rgb(18 24 38 / .94)",quiet:Z?$?"rgb(255 255 255 / .74)":"rgb(255 255 255 / .62)":"rgb(18 24 38 / .66)",faint:Z?$?"rgb(255 255 255 / .60)":"rgb(255 255 255 / .50)":"rgb(18 24 38 / .56)",card:Z?$?"rgb(255 255 255 / .075)":"rgb(255 255 255 / .05)":"rgb(255 255 255 / .62)",line:Z?$?"rgb(255 255 255 / .11)":"rgb(255 255 255 / .075)":"rgb(18 24 38 / .10)",hover:Z?"rgb(255 255 255 / .10)":"rgb(18 24 38 / .07)",solid:Z?GJ(N$(W,K.light,0.16)):"#fff",warn:Z?"#ffc979":"#9a5b00",good:Z?"#7df0b4":"#0b7a48",bad:Z?"#ff8d80":"#b3261e"};for(let[Y,E]of Object.entries(X))J.style.setProperty("--"+Y,E);J.dataset.night=Z,J.dataset.glass=$,J.style.colorScheme=Z?"dark":"light"}var c8=Math.PI*2,gq=(J,Q)=>Math.abs(Math.sin(J*Q)),pq=Array.from({length:34},(J,Q)=>({angle:Q/34*c8+Math.sin(Q*7.3)*0.12,phase:Q*2.39,size:0.5+0.5*gq(Q,3.1)})),$7="M0 17Q15.4 15.6 17 1Q18.6 15.6 34 17Q18.6 18.4 17 33Q15.4 18.4 0 17Z",PX=new Path2D($7),j9=(J=1,Q=0)=>Q+Math.random()*(J-Q);class _6{constructor(J,Q,$){this.canvas=J,this.c=J.getContext("2d"),this.w=Q,this.h=$,this.light=[0.55,0.8,1],this.shown=[...this.light],this.at={x:Q/2,y:$/2,size:200},this.now={...this.at},this.energy=0.42,this.lively=0.42,this.flare=0,this.time=j9(50),this.weather="none",this.night=!0,this.sparks=!0,this.calm=!1,this.dust=[],this.things=[],this.dots=2}resize(J,Q){this.w=J,this.h=Q,this.sized=!1}burst(){this.flare=1}draw(J){let{c:Q,canvas:$,w:Z,h:K}=this;if(!this.sized)$.width=Math.round(Z*this.dots),$.height=Math.round(K*this.dots),this.sized=!0;Q.setTransform(this.dots,0,0,this.dots,0,0),Q.clearRect(0,0,Z,K),this.time+=this.calm?0:J;let W=1-Math.exp(-J*7);for(let L of["x","y","size"])this.now[L]+=(this.at[L]-this.now[L])*(this.first?W:1);if(this.first=!0,this.shown=this.shown.map((L,V)=>L+(this.light[V]-L)*W),this.lively+=(this.energy-this.lively)*W,this.flare*=Math.exp(-J*3.2),this.weather!=="none")this.fall(J);let{x:H,y:U,size:X}=this.now,{night:Y,flare:E}=this,N=this.shown,G=Math.min(1.25,this.lively+E*0.5),F=X/46;if(X<2)return;if(Q.save(),Q.translate(H,U),!Y){let L=Q.createRadialGradient(0,0,0,0,0,18*F);L.addColorStop(0,GJ(N.map((V)=>V*0.32),0.88)),L.addColorStop(0.6,GJ(N.map((V)=>V*0.5),0.4)),L.addColorStop(1,GJ(N,0)),Q.fillStyle=L,Q.beginPath(),Q.arc(0,0,18*F,0,c8),Q.fill()}Q.globalCompositeOperation="lighter";let q=(Y?46:20)*F*(0.7+0.3*G),M=Q.createRadialGradient(0,0,0,0,0,q);M.addColorStop(0,GJ(N,Y?0.62:0.5)),M.addColorStop(0.16,GJ(N,0.3)),M.addColorStop(0.45,GJ(N,0.09)),M.addColorStop(1,GJ(N,0)),Q.fillStyle=M,Q.fillRect(-q,-q,q*2,q*2);for(let[L,V]of[[36*F,0.22*F],[0.22*F,23*F]]){let z=Q.createRadialGradient(0,0,0,0,0,Math.max(L,V));z.addColorStop(0,GJ(N,0.5+0.3*E)),z.addColorStop(1,GJ(N,0)),Q.fillStyle=z,Q.beginPath(),Q.ellipse(0,0,L,V,0,0,c8),Q.fill()}let D=(3+13*G)/16*21*F;Q.lineCap="round",Q.lineWidth=Math.max(0.5,0.62*F);for(let L of pq){let V=D*L.size*(0.5+0.5*Math.abs(Math.sin(this.time*1.9*L.size+L.phase))),z=Math.cos(L.angle)*V,k=Math.sin(L.angle)*V,_=Q.createLinearGradient(0,0,z,k);_.addColorStop(0,"rgb(255 255 255 / .9)"),_.addColorStop(0.35,GJ(N.map((R)=>R+(1-R)*0.4),0.7)),_.addColorStop(1,GJ(N,0)),Q.strokeStyle=_,Q.beginPath(),Q.moveTo(0,0),Q.lineTo(z,k),Q.stroke()}if(this.sparks&&!this.calm){let L=(Y?26:12)*(0.6+G)+E*60;for(let V=0;V<L*J*1.6||E>0.8&&V<9;V++){let z=j9(c8),k=j9(26,7)*F*(0.35+E*1.3);this.dust.push({x:Math.cos(z)*3*F,y:Math.sin(z)*3*F,vx:Math.cos(z)*k,vy:Math.sin(z)*k,age:0,life:j9(5.2,1.8),size:j9(1.5,0.4)*Math.max(0.7,Math.min(1.5,F*0.28)),four:Math.random()>0.72})}this.dust=this.dust.filter((V)=>(V.age+=J)<V.life);for(let V of this.dust){V.x+=V.vx*J,V.y+=V.vy*J,V.vx*=1-J*0.35,V.vy*=1-J*0.35;let z=Math.sin(V.age/V.life*Math.PI)*0.85;if(Q.fillStyle=GJ(N.map((k)=>k+(1-k)*0.5),z),V.four)Q.save(),Q.translate(V.x,V.y),Q.scale(V.size*0.19,V.size*0.19),Q.translate(-17,-17),Q.fill(PX),Q.restore();else Q.beginPath(),Q.arc(V.x,V.y,V.size*0.6,0,c8),Q.fill()}}else this.dust=[];Q.globalCompositeOperation="source-over";let O=(7+4*G)*F;Q.shadowColor="rgb(255 255 255 / .85)",Q.shadowBlur=2.6*F*this.dots,Q.fillStyle="#fff",Q.scale(O/34,O/34),Q.translate(-17,-17),Q.fill(PX),Q.restore()}fall(J){let{c:Q,w:$,h:Z,weather:K,night:W,time:H}=this,U={snow:54,blossom:22,autumn:17,rain:64,sun:26,eerie:7}[K];if(this.kind!==K)this.kind=K,this.things=Array.from({length:U},()=>({x:j9($),y:j9(Z),z:j9(1),p:j9(c8),s:j9(1,0.5)}));if(Q.save(),this.thinned=(this.thinned??1)+((this.thin??1)-(this.thinned??1))*Math.min(1,J*4),Q.globalAlpha=this.thinned,K==="sun"){let X=Q.createRadialGradient($*0.92,-Z*0.12,0,$*0.92,-Z*0.12,$*0.95);X.addColorStop(0,`rgb(255 214 140 / ${W?0.34:0.55})`),X.addColorStop(0.5,`rgb(255 190 110 / ${W?0.08:0.16})`),X.addColorStop(1,"rgb(255 190 110 / 0)"),Q.fillStyle=X,Q.fillRect(0,0,$,Z),Q.translate($*0.92,-Z*0.12);for(let Y=0;Y<7;Y++){let E=1.75+Y*0.16+Math.sin(H*0.22+Y)*0.035;Q.fillStyle=`rgb(255 220 160 / ${0.03+0.018*Math.sin(H*0.5+Y*2)})`,Q.beginPath(),Q.moveTo(0,0),Q.lineTo(Math.cos(E)*$*1.3,Math.sin(E)*$*1.3),Q.lineTo(Math.cos(E+0.07)*$*1.3,Math.sin(E+0.07)*$*1.3),Q.fill()}Q.setTransform(this.dots,0,0,this.dots,0,0)}for(let X of this.things){let Y=this.calm?0:J;if(K==="snow")X.y+=(11+21*X.z)*Y,X.x+=Math.sin(H*0.7+X.p)*6*Y,Q.fillStyle=W?`rgb(255 255 255 / ${0.22+0.5*X.z})`:`rgb(90 130 190 / ${0.18+0.3*X.z})`,Q.beginPath(),Q.arc(X.x,X.y,0.7+1.7*X.z*X.s,0,c8),Q.fill();else if(K==="blossom"||K==="autumn"){let E=K==="autumn";X.y+=(13+16*X.z)*Y,X.x+=(8+Math.sin(H*0.9+X.p)*14)*Y;let N=H*(0.5+X.s*0.8)+X.p;Q.save(),Q.translate(X.x,X.y),Q.rotate(N),Q.scale(1,0.35+0.65*Math.abs(Math.cos(N*1.3)));let G=(E?4.6:3.4)*(0.6+X.z*0.7);if(Q.fillStyle=E?["#d9822b","#b9502a","#e0b04a"][Math.floor(X.s*5.9)%3]:["#ffc6da","#ffb0cb","#ffe0ea"][Math.floor(X.s*5.9)%3],Q.globalAlpha=0.45+0.45*X.z,Q.beginPath(),E)Q.moveTo(-G*1.4,0),Q.quadraticCurveTo(0,-G*1.1,G*1.5,0),Q.quadraticCurveTo(0,G*1.1,-G*1.4,0);else Q.moveTo(-G,0),Q.bezierCurveTo(-G*0.6,-G,G*0.7,-G*0.9,G,-0.2*G),Q.lineTo(G*0.72,0),Q.lineTo(G,0.2*G),Q.bezierCurveTo(G*0.7,G*0.9,-G*0.6,G,-G,0);Q.fill(),Q.restore()}else if(K==="rain")X.y+=(330+260*X.z)*Y,X.x-=34*Y,Q.strokeStyle=W?`rgb(190 220 255 / ${0.1+0.24*X.z})`:`rgb(60 100 160 / ${0.12+0.22*X.z})`,Q.lineWidth=0.5+0.6*X.z,Q.beginPath(),Q.moveTo(X.x,X.y),Q.lineTo(X.x+1.4,X.y-9-12*X.z),Q.stroke();else if(K==="sun")X.y-=5*Y*X.s,X.x+=Math.sin(H*0.4+X.p)*5*Y,Q.fillStyle=`rgb(255 226 170 / ${(0.18+0.34*X.z)*(0.5+0.5*Math.sin(H*1.1+X.p))})`,Q.beginPath(),Q.arc(X.x,X.y,0.8+X.z*1.4,0,c8),Q.fill();else{X.x+=(4+7*X.z)*Y;let E=90+90*X.s,N=X.x%($+E*2)-E,G=Z*(0.45+0.5*X.z)+Math.sin(H*0.2+X.p)*16,F=Q.createRadialGradient(N,G,0,N,G,E);F.addColorStop(0,X.s>0.75?"rgb(96 230 160 / .12)":"rgb(140 110 230 / .14)"),F.addColorStop(1,"rgb(0 0 0 / 0)"),Q.fillStyle=F,Q.fillRect(N-E,G-E,E*2,E*2);continue}if(X.y>Z+12)X.y=-10,X.x=j9($);if(X.y<-14)X.y=Z+8,X.x=j9($);if(X.x>$+12)X.x=-8;if(X.x<-12)X.x=$+8}Q.restore()}}function D$(J,Q,$,Z,K=1,W=2){let H=document.createElement("canvas");H.width=J*W,H.height=Q*W;let U=H.getContext("2d");U.scale(W,W);let X=U.createLinearGradient(0,0,J*0.4,Q);X.addColorStop(0,GJ(Z.map((N)=>N*0.2))),X.addColorStop(0.55,GJ(Z.map((N)=>N*0.55))),X.addColorStop(1,GJ(Z.map((N)=>N*0.12))),U.fillStyle=X,U.fillRect(0,0,J,Q);let Y=K,E=()=>(Y=Y*16807%2147483647)/2147483647;E();for(let N=0;N<6;N++){let G=N/5,F=Q*(-0.02+G*0.92),q=Q*(0.34-0.22*E()),M=new Path2D,D=[-0.1*J,F+q*(E()-0.1)],O=[J*1.1,F-q*(E()-0.2)];M.moveTo(...D),M.bezierCurveTo(J*(0.22+0.2*E()),F-q*1.25,J*(0.5+0.2*E()),F+q*1.35,...O);let L=new Path2D(M);M.lineTo(J*1.1,Q*1.2),M.lineTo(-0.1*J,Q*1.2),M.closePath();let V=U.createLinearGradient(J*E()*0.5,F-q,J*(0.5+E()*0.5),F+Q*0.55),z=Z.map((_,R)=>_*(0.55+0.5*G)+$[R]*0.16*E());V.addColorStop(0,GJ(z,0.95)),V.addColorStop(0.35,GJ(z.map((_)=>_*0.5),0.92)),V.addColorStop(1,GJ(Z.map((_)=>_*0.08),0.96)),U.fillStyle=V,U.shadowColor="rgb(0 0 0 / .5)",U.shadowBlur=38*W,U.shadowOffsetY=-7*W,U.fill(M),U.shadowColor="transparent",U.shadowOffsetY=0;let k=U.createLinearGradient(0,0,J,0);k.addColorStop(0,GJ($,0)),k.addColorStop(0.25+0.4*E(),GJ($.map((_)=>_+(1-_)*0.4),0.85)),k.addColorStop(1,GJ($,0.05)),U.strokeStyle=k,U.globalCompositeOperation="lighter";for(let[_,R]of[[26,0.05],[9,0.11],[2.6,0.22],[0.9,0.8]])U.globalAlpha=R,U.lineWidth=_,U.stroke(L);U.globalAlpha=1,U.globalCompositeOperation="source-over"}return H}function CX(J,Q=90){let $=Math.round(J.height/J.width*Q),Z=document.createElement("canvas");Z.width=Q,Z.height=$;let K=Z.getContext("2d");K.imageSmoothingQuality="high",K.drawImage(J,0,0,Q,$);let W=document.createElement("canvas");return W.width=24,W.height=Math.round($/Q*24),W.getContext("2d").drawImage(Z,0,0,W.width,W.height),K.drawImage(W,0,0,Q,$),Z}function B(J,Q={},...$){let[Z,...K]=J.split("."),W=document.createElement(Z||"div");if(K.length)W.className=K.join(" ");if(Z==="button")W.type="button";for(let[H,U]of Object.entries(Q??{})){if(U===void 0||U===null||U===!1)continue;if(H.startsWith("on"))W[H]=U;else if(H==="html")W.innerHTML=U;else if(H==="style"&&typeof U==="object")for(let[X,Y]of Object.entries(U))W.style.setProperty(X,Y);else W.setAttribute(H,U===!0?"":U)}return W.append(...$.flat(3).filter((H)=>H!==null&&H!==void 0&&H!==!1)),W}var IJ=(J)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${J}</svg>`,V9=(J,Q="0 0 24 24")=>`<svg viewBox="${Q}" fill="currentColor" aria-hidden="true">${J}</svg>`,mq={star:V9(`<path d="${$7}"/>`,"0 0 34 34"),again:IJ('<path d="M5 9.5A7.6 7.6 0 0 1 19 9M19 14.5A7.6 7.6 0 0 1 5 15"/><path d="M19.6 4.8V9h-4.2M4.4 19.2V15h4.2"/>'),clock:IJ('<circle cx="12" cy="12" r="8.6"/><path d="M12 7v5.2L8.6 14"/>'),gauge:IJ('<circle cx="12" cy="12" r="8.6"/><path d="M12 12 8.4 8.6"/><path d="M12 5.6v.01M18.4 12h.01M5.6 12h.01"/>'),half:V9('<path d="M12 2.6a9.4 9.4 0 1 0 0 18.8 9.4 9.4 0 0 0 0-18.8Zm0 1.8v15.2a7.6 7.6 0 1 1 0-15.2Z"/>'),wave:IJ('<path d="M4 10v4M8 7v10M12 4v16M16 7.5v9M20 10v4"/>'),brain:IJ('<path d="M12 5.2C10.6 3 7 3.5 6.7 6.3 4 6.7 3.2 10 5 11.6c-1.7 2 -.4 5 2.2 5.1.6 2.6 3.9 3 4.8 .9V5.2ZM12 5.2c1.4-2.2 5-1.7 5.3 1.1C20 6.7 20.8 10 19 11.6c1.7 2 .4 5-2.2 5.1-.6 2.6-3.9 3-4.8.9"/>'),phone:IJ('<rect x="7" y="2.8" width="10" height="18.4" rx="2.6"/><path d="M10.8 5.3h2.4"/>'),hand:IJ('<path d="M7.5 12.5V6.2a1.350 1.350 0 0 1 2.7 0v4.6V4.6a1.350 1.350 0 0 1 2.7 0v6.2V5.6a1.350 1.350 0 0 1 2.7 0v6.4l1.3-2a1.4 1.4 0 0 1 2.4 1.5l-2.9 5.7c-1 2-2.5 3.5-5.1 3.5-3.4 0-5-2-5-5l-1.7-3.1a1.3 1.3 0 0 1 2.2-1.3Z"/>'),eye:IJ('<path d="M3 12s3.2-6 9-6c1.5 0 2.8.4 4 1M21 12s-3.2 6-9 6c-1.5 0-2.8-.4-4-1"/><circle cx="12" cy="12" r="2.6"/><path d="m4.5 4.5 15 15"/>'),keys:IJ('<rect x="2.8" y="6" width="18.4" height="12" rx="2.6"/><path d="M6.5 9.7h.01M9.5 9.7h.01M12.5 9.7h.01M15.5 9.7h.01M17.8 9.7h.01M6.5 12h.01M9.5 12h.01M12.5 12h.01M15.5 12h.01M17.8 12h.01M8.5 14.6h7"/>'),info:IJ('<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5M12 8v.01"/>'),out:IJ('<path d="M7 17 17 7M9 7h8v8"/>'),mic:V9('<path d="M12 2.8a3.4 3.4 0 0 0-3.4 3.4v5.2a3.4 3.4 0 0 0 6.8 0V6.2A3.4 3.4 0 0 0 12 2.8Z"/><path d="M6 10.5v.9a6 6 0 0 0 5.1 5.9v2H9v1.7h6v-1.7h-2.1v-2A6 6 0 0 0 18 11.4v-.9h-1.7v.9a4.3 4.3 0 0 1-8.6 0v-.9Z"/>'),check:IJ('<path d="m5.5 12.8 4.2 4.2 8.8-10"/>'),cross:IJ('<path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/>'),stop:V9('<rect x="6.5" y="6.5" width="11" height="11" rx="2.2"/>'),lock:V9('<path d="M7 10V7.8a5 5 0 0 1 10 0V10a2 2 0 0 1 1.8 2v6.6a2 2 0 0 1-2 2H7.2a2 2 0 0 1-2-2V12A2 2 0 0 1 7 10Zm1.9 0h6.2V7.8a3.1 3.1 0 0 0-6.2 0Z"/>'),snow:IJ('<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.8 4.6 12 6.8l2.2-2.2M9.8 19.4 12 17.2l2.2 2.2"/>'),blossom:V9('<g transform="translate(12 12)"><path id="p" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/><path transform="rotate(72)" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/><path transform="rotate(144)" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/><path transform="rotate(216)" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/><path transform="rotate(288)" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/></g>'),autumn:V9('<path d="M20 3.5C9 3 3.5 8 5.2 15.3L3 20l1.5.8 2.2-4.2C14.5 18.5 20.5 13 20 3.5Zm-4 4.3c-3.5 1.8-6 4.3-7.9 7.5-.4-3.8 3.4-6.7 7.9-7.5Z"/>'),rain:IJ('<path d="M7 14.5a4 4 0 0 1 .3-8 5 5 0 0 1 9.5 1.2A3.5 3.5 0 0 1 17 14.5M8.5 17.5l-.8 2.5M12.5 17.5l-.8 2.5M16.5 17.5l-.8 2.5"/>'),sun:IJ('<circle cx="12" cy="12" r="3.9"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>'),eerie:IJ('<path d="M4 9.5c2.7-2 5.3 2 8 0s5.3 2 8 0M4 14c2.7-2 5.3 2 8 0s5.3 2 8 0M7 18.5c1.7-1.2 3.3 1.2 5 0s3.3 1.2 5 0"/>'),season:IJ('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 9.8h16M8.5 3v3.5M15.5 3v3.5"/>'),none:IJ('<circle cx="12" cy="12" r="8.4"/><path d="m6 18 12-12"/>'),search:IJ('<circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4.7 4.7"/>'),back:IJ('<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>'),next:IJ('<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>'),plus:IJ('<path d="M12 5v14M5 12h14"/>'),bin:IJ('<path d="M5 7h14M9.5 7V4.8h5V7M6.8 7l.8 12.2h8.8L17.2 7M10.3 10.5v5.5M13.7 10.5v5.5"/>'),send:V9('<path d="M3.5 4.2c-.3-.9.6-1.6 1.4-1.2l16 8c.8.4.8 1.5 0 1.9l-16 8c-.8.4-1.7-.4-1.4-1.2L6 13l8-1-8-1Z"/>'),wifi:IJ('<path d="M3.5 9.5a12.5 12.5 0 0 1 17 0M6.7 13a7.7 7.7 0 0 1 10.6 0M9.8 16.4a3.2 3.2 0 0 1 4.4 0M12 19.3v.01"/>'),warn:V9('<path d="M10.3 4 2.5 17.7A2 2 0 0 0 4.2 20.7h15.6a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0Zm.7 4.7h2v5.8h-2Zm0 7.3h2v2h-2Z"/>'),gear:IJ('<circle cx="12" cy="12" r="2.9"/><path d="M12 3.2v2.6M12 18.2v2.6M3.2 12h2.6M18.2 12h2.6M5.8 5.8l1.8 1.8M16.4 16.4l1.8 1.8M18.2 5.8l-1.8 1.8M7.6 16.4l-1.8 1.8"/><circle cx="12" cy="12" r="6.3"/>'),moon:V9('<path d="M20 14.2A8.5 8.5 0 0 1 9.8 4 8.5 8.5 0 1 0 20 14.2Z"/>'),plane:V9('<path d="m21.5 4.8c-.8-1.2-2.4-1.2-3.4-.3L14.5 7.9 5.6 5.6 4 7.2l7 4.1-3.3 3.5-2.8-.5L3.5 15.7l3.3 1.5 1.5 3.3 1.4-1.4-.5-2.8 3.5-3.3 4.1 7 1.6-1.6-2.3-8.9 3.4-3.6c.9-1 1.4-2 1-2.9Z"/>'),play:V9('<path d="M7.5 5v14l11.5-7Z"/>'),pin:V9('<path d="M12 2.5a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7Zm0 9.7a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Z"/>')},n0=(J)=>B("i.sign",{html:mq[J]??""}),_X={friday:`<rect width="64" height="64" fill="url(#f)"/><defs><radialGradient id="f" cx=".5" cy=".42" r=".75"><stop stop-color="#38629e"/><stop offset=".55" stop-color="#122142"/><stop offset="1" stop-color="#070b16"/></radialGradient></defs><g stroke="#a9d6ff" stroke-linecap="round" opacity=".75">${Array.from({length:24},(J,Q)=>{let $=Q/24*6.283,Z=Q%2?15:20;return`<path d="M${32+Math.cos($)*7} ${32+Math.sin($)*7}L${32+Math.cos($)*Z} ${32+Math.sin($)*Z}" stroke-width=".9"/>`}).join("")}</g><g transform="translate(15 15)" fill="#fff"><path d="${$7}"/></g>`,browser:`<rect width="64" height="64" fill="#f2f5f9"/><circle cx="32" cy="32" r="25" fill="url(#b)"/><defs><linearGradient id="b" x2="0" y2="1"><stop stop-color="#38c3ff"/><stop offset="1" stop-color="#1462e6"/></linearGradient></defs><g stroke="#fff" stroke-width="1.5" opacity=".75">${Array.from({length:24},(J,Q)=>{let $=Q/24*6.283;return`<path d="M${32+Math.cos($)*21} ${32+Math.sin($)*21}L${32+Math.cos($)*23.5} ${32+Math.sin($)*23.5}"/>`}).join("")}</g><path d="M46.5 17.5 35 35 29 29Z" fill="#ff4b3e"/><path d="M17.5 46.5 29 29l6 6Z" fill="#fff"/>`,calendar:'<rect width="64" height="64" fill="#fff"/><rect width="64" height="18" fill="#f0463c"/><text x="32" y="13.5" font-size="11" font-weight="600" fill="#fff" text-anchor="middle">MAR</text><text x="32" y="50" font-size="33" font-weight="400" fill="#20242c" text-anchor="middle">3</text>',notes:'<rect width="64" height="64" fill="#fbfaf5"/><rect width="64" height="19" fill="#ffce3f"/><g stroke="#c9c6ba" stroke-width="2"><path d="M10 31h44M10 41h44M10 51h28"/></g><g fill="#a87f12"><circle cx="12" cy="19" r="1.3"/><circle cx="20" cy="19" r="1.3"/><circle cx="28" cy="19" r="1.3"/><circle cx="36" cy="19" r="1.3"/><circle cx="44" cy="19" r="1.3"/><circle cx="52" cy="19" r="1.3"/></g>',reminders:'<rect width="64" height="64" fill="#fff"/><g fill="none" stroke-width="2.5"><circle cx="15" cy="17" r="4.5" stroke="#2f8cff"/><circle cx="15" cy="32" r="4.5" stroke="#ff5a4e"/><circle cx="15" cy="47" r="4.5" stroke="#ff9f1c"/></g><g fill="#2f8cff"><circle cx="15" cy="17" r="2"/></g><g fill="#ff5a4e"><circle cx="15" cy="32" r="2"/></g><g fill="#ff9f1c"><circle cx="15" cy="47" r="2"/></g><g stroke="#c4c8d0" stroke-width="2.5"><path d="M26 17h28M26 32h28M26 47h20"/></g>',whatsapp:'<rect width="64" height="64" fill="url(#w)"/><defs><linearGradient id="w" x2="0" y2="1"><stop stop-color="#5df07f"/><stop offset="1" stop-color="#17b648"/></linearGradient></defs><path d="M32 13a18.5 18.5 0 0 0-16 27.8L13.5 51l10.4-2.6A18.5 18.5 0 1 0 32 13Z" fill="#fff"/><path d="M26 23.5c-1 0-2.8 1.2-2.8 3.8 0 6.5 7.3 13.5 13.4 13.5 2.8 0 4.3-1.9 4.3-3.2 0-1-3.8-3-4.5-3s-1.5 2-2.2 2c-1.4 0-6.3-4.5-6.3-6 0-.8 1.6-1.5 1.6-2.5 0-.6-1.6-4.6-3.5-4.6Z" fill="#1fbf52"/>',music:'<rect width="64" height="64" fill="url(#m)"/><defs><linearGradient id="m" x2="0" y2="1"><stop stop-color="#ff6273"/><stop offset="1" stop-color="#f32a4c"/></linearGradient></defs><path d="M25 44.5V20.5l22-4.5v24" fill="none" stroke="#fff" stroke-width="3.6"/><path d="M25 25.5 47 21" stroke="#fff" stroke-width="5"/><ellipse cx="20.5" cy="45" rx="6" ry="4.8" fill="#fff"/><ellipse cx="42.5" cy="40.5" rx="6" ry="4.8" fill="#fff"/>',clock:`<rect width="64" height="64" fill="#0b0c0f"/><circle cx="32" cy="32" r="24" fill="#f7f8fa"/><g stroke="#20242c" stroke-width="2" stroke-linecap="round">${Array.from({length:12},(J,Q)=>{let $=Q/12*6.283;return`<path d="M${32+Math.cos($)*19.5} ${32+Math.sin($)*19.5}L${32+Math.cos($)*21} ${32+Math.sin($)*21}"/>`}).join("")}<path d="M32 32V17M32 32l10 6" stroke-width="3"/></g><path d="M32 38V14" stroke="#ff9f1c" stroke-width="1.4"/><circle cx="32" cy="32" r="2" fill="#ff9f1c"/>`,weather:'<rect width="64" height="64" fill="url(#we)"/><defs><linearGradient id="we" x2="0" y2="1"><stop stop-color="#2b86ea"/><stop offset="1" stop-color="#7cc6fa"/></linearGradient></defs><circle cx="41" cy="24" r="10" fill="#ffd84a"/><path d="M21 48a9 9 0 0 1-.5-18 12 12 0 0 1 22.5 2.5A7.9 7.9 0 0 1 43 48Z" fill="#fff"/>',maps:'<rect width="64" height="64" fill="#e9e4d4"/><path d="M0 0h26v24H0Z" fill="#8fd08a"/><path d="M40 0h24v20H40Z" fill="#f4cf6d"/><path d="M0 50 64 26v14L0 64Z" fill="#fff"/><path d="M28 0h9v64h-9Z" fill="#fff"/><path d="M40 64V48l24-9v25Z" fill="#8cc4f5"/><path d="M44 12a9.5 9.5 0 0 0-9.5 9.5c0 7 9.5 16 9.5 16s9.5-9 9.5-16A9.5 9.5 0 0 0 44 12Z" fill="#f0463c"/><circle cx="44" cy="21.5" r="3.6" fill="#fff"/>',wallet:'<rect width="64" height="64" fill="#15171c"/><rect x="9" y="12" width="46" height="20" rx="5" fill="#3fa2ff"/><rect x="9" y="19" width="46" height="20" rx="5" fill="#ffc53d"/><rect x="9" y="26" width="46" height="20" rx="5" fill="#43cf6d"/><path d="M9 33h13c2 0 2 6 10 6s8-6 10-6h13v14a5 5 0 0 1-5 5H14a5 5 0 0 1-5-5Z" fill="#d8dbe1"/>',settings:'<rect width="64" height="64" fill="url(#s)"/><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#a9afba"/><stop offset="1" stop-color="#5a606b"/></linearGradient></defs><g fill="none" stroke="#20242c"><circle cx="32" cy="32" r="18" stroke-width="5" stroke-dasharray="3.7 1.950"/><circle cx="32" cy="32" r="15.5" stroke-width="2.6"/><circle cx="32" cy="32" r="5" stroke-width="2.6"/><path d="M32 27V17M27.7 34.5 19 39.5M36.3 34.5 45 39.5" stroke-width="2.6"/></g>',you:'<rect width="64" height="64" fill="#2b3550"/><circle cx="32" cy="25" r="10" fill="#dfe8f8"/><path d="M12 56c1-13 9-19 20-19s19 6 20 19Z" fill="#dfe8f8"/>',iphone:'<rect width="64" height="64" fill="url(#ip)"/><defs><linearGradient id="ip" x2="0" y2="1"><stop stop-color="#8d4a54"/><stop offset="1" stop-color="#3a161c"/></linearGradient></defs><rect x="21" y="10" width="22" height="44" rx="6" fill="#0b0c10" stroke="#e8c9cd" stroke-width="1.6"/><rect x="28" y="14" width="8" height="2.8" rx="1.4" fill="#e8c9cd"/>',mac:'<rect width="64" height="64" fill="url(#ma)"/><defs><linearGradient id="ma" x2="0" y2="1"><stop stop-color="#5d6b85"/><stop offset="1" stop-color="#222a3a"/></linearGradient></defs><rect x="14" y="17" width="36" height="24" rx="3" fill="#0b0c10" stroke="#e6ebf4" stroke-width="1.6"/><path d="M9 44h46l-2 3.5H11Z" fill="#e6ebf4"/>'},dq=0,L9=(J,Q)=>{let $=++dq,Z=(_X[J]??_X.friday).replace(/id="(\w+)"/g,(K,W)=>`id="${W}${$}"`).replace(/url\(#(\w+)\)/g,(K,W)=>`url(#${W}${$})`);return B("i.tile",{html:`<svg viewBox="0 0 64 64" font-family="-apple-system, Inter, sans-serif" aria-hidden="true">${Z}</svg>`,style:Q?{"--size":Q+"px"}:{}})},c9={friday:"Friday",browser:"Browser",calendar:"Calendar",notes:"Notes",reminders:"Reminders",whatsapp:"WhatsApp",music:"Music",clock:"Clock",weather:"Weather",maps:"Maps",wallet:"Wallet",settings:"Settings",you:"You",iphone:"iPhone",mac:"Mac"},sJ=(J,Q)=>new Promise(($,Z)=>{if(Q?.aborted)return Z(new k6);let K=setTimeout(()=>{Q?.removeEventListener("abort",W),$()},J),W=()=>{clearTimeout(K),Z(new k6)};Q?.addEventListener("abort",W,{once:!0})});class k6 extends Error{}var NJ={state:"rest",task:null,said:"",note:"",lines:[],from:"mac",at:-1,ask:null,seconds:0},kX=new Set,n8=(J)=>{kX.add(J),J(NJ)},W9=(J)=>{Object.assign(NJ,J);for(let Q of kX)Q(NJ)},v9=[{words:"Make a note: call the bank",how:"The note is written",took:"1.9 s, no AI",ok:!0},{words:"Tell Alex I'm late on WhatsApp",how:"I see two chats called Alex",took:"3.0 s",ok:!1},{words:"WhatsApp myself: buy bread",how:"Sent to yourself",took:"6.2 s",ok:!0},{words:"What is 48 times 12",how:"48 times 12 is 576",took:"2.1 s, no AI",ok:!0}],i7=(J=new Date().getHours())=>`Good ${J<5?"evening":J<12?"morning":J<18?"afternoon":"evening"}`,Z7=(J)=>`${J.filter((Q)=>Q.state==="done").length} of ${J.length} done`;function O$(){let J=B("ol.steps"),Q=null;return{el:J,show($){if(Q!==$.lines)Q=$.lines,J.replaceChildren(...$.lines.map((Z,K)=>B("li",{style:{"--n":K}},L9(Z.app,17),B("span",{},B("b",{},Z.words),B("small")),B("i.mark",{},n0("star"))))),J.scrollTop=0;$.lines.forEach((Z,K)=>{let W=J.children[K];if(W.dataset.state===Z.state&&W.seen===Z.proof)return;if(W.dataset.state=Z.state,W.seen=Z.proof,W.querySelector("small").textContent=Z.proof??"",Z.state==="going"||Z.state==="asks"){let H=W.offsetTop-J.clientHeight/2;J.scrollTo({top:H,behavior:"smooth"})}})}}}function R$(){let J=B("i.trail");return{el:J,show(Q){if(J.childElementCount!==Q.length)J.replaceChildren(...Q.map(()=>B("i",{html:""},n0("star"))));Q.forEach(($,Z)=>J.children[Z].dataset.state=$.state)}}}var uq=(J,Q)=>{Q.style.width=Q.style.height="auto";let{offsetWidth:$,offsetHeight:Z}=Q;J($,Z)};class KW{constructor({stop:J,answer:Q,name:$}){this.canvas=B("canvas"),this.sky=new _6(this.canvas,84,60),this.sky.at={x:42,y:30,size:44},this.sky.dots=3,this.sky.sparks=!1,this.words=B("span.tells"),this.icon=B("i.icon"),this.trail=R$(),this.halt=B("button.halt",{"aria-label":"Stop",onclick:J},n0("stop")),this.card=B("div.card"),this.line=B("div.line",{},this.icon,this.words,this.trail.el,this.halt),this.el=B("div.pill",{role:"status"},this.canvas,this.line,this.card),this.answer=Q,this.name=$,this.el.dataset.at=h0.barAt,X8(()=>{this.el.dataset.at=h0.barAt,this.tint()}),n8((Z)=>this.show(Z))}tint(){let J=this.state;this.sky.light=J==="asks"?K9.asks:J==="done"?K9.done:J==="stopped"?K9.stopped:yJ[h0.theme].light,this.sky.energy={hear:1,think:0.6,work:0.5,asks:0.6}[J]??0.45}show(J){let Q=J.state==="asks"&&J.ask.on===this.name,$=J.state==="asks"&&!Q;if(this.state=J.state,this.tint(),clearTimeout(this.leaves),this.el.dataset.state=Q?"asks":J.state,J.state==="rest"){this.el.classList.remove("there");return}this.el.classList.add("there");let Z=J.lines[J.at],K=J.state==="hear"?J.said||"I'm listening":J.state==="think"?J.said:J.state==="work"?Z?.words??J.said:J.state==="asks"?$?"Waiting for your iPhone":J.ask.line:J.note;if(this.words.textContent!==K){if(this.words.textContent=K,J.state!=="hear")this.words.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:220,easing:"cubic-bezier(.23,1,.32,1)"})}let W=J.state==="work"&&Z?Z.app:J.state==="asks"?J.ask.app:null;if(W!==this.shown)this.shown=W,this.icon.replaceChildren(...W?[L9(W,18)]:[]),this.icon.hidden=!W;if(this.trail.el.hidden=!(J.lines.length&&(J.state==="work"||J.state==="done"||$)),J.lines.length)this.trail.show(J.lines);if(this.halt.hidden=J.state==="done"||J.state==="stopped"||Q,Q&&this.asked!==J.ask)this.card.replaceChildren(...o7(J.ask,this.answer));if(!Q)this.card.replaceChildren();if(this.asked=Q?J.ask:null,Q)this.card.querySelector(".yes")?.focus?.({preventScroll:!0});let H=[this.el.offsetWidth,this.el.offsetHeight];if(uq((U,X)=>{this.el.style.width=H[0]+"px",this.el.style.height=H[1]+"px",this.el.offsetWidth,this.el.style.width=Math.min(520,U)+"px",this.el.style.height=X+"px"},this.el),J.state==="done"||J.state==="stopped")this.sky.burst(),this.leaves=setTimeout(()=>this.el.classList.remove("there"),5200)}}function o7(J,Q){return[J.text?B("p.text",{},J.text):null,B("div.foot",{},B("small",{},J.hint),J.options?J.options.map(($,Z)=>B("button",{class:Z===J.best?"yes":"",onclick:()=>Q($)},$)):[B("button.no",{onclick:()=>Q(!1)},J.no??"Don't"),B("button.yes",{onclick:()=>Q(!0)},J.yes)])].filter(Boolean)}var M$=28,WW=8,AX=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],TX=(J)=>`${Math.floor(J)}:${String(Math.round(J%1*60)).padStart(2,"0")}`;async function V$(J,Q,{signal:$,calm:Z,speed:K=26}={}){if(Z){J(Q);return}for(let W=0;W<Q.length;)W=Math.min(Q.length,W+(Q.length>60?3:1+(Math.random()>0.7))),J(Q.slice(0,W)),await sJ(K*(Q[W-1]===" "?1.5:1),$)}function SX(){let J=B("div.grid"),Q=B("div.head"),$=B("div.all"),Z=B("b"),K=B("div.scroll",{},B("div.hours",{},Array.from({length:11},(L,V)=>B("span",{style:{top:V*M$+"px"}},`${WW+V}:00`))),J),W=B("div.cal",{},B("div.bar",{},Z,B("span.gap"),B("button.round",{"aria-label":"The week before",onclick:()=>O.week(0)},n0("back")),B("button.round",{"aria-label":"The next week",onclick:()=>O.week(1)},n0("next"))),Q,$,K),H=0,U=[],X=0,Y=null,E=()=>[{week:0,day:0,from:9,to:9.5,title:"Stand-up",tone:"blue"},{week:0,day:1,from:11,to:12,title:"Dentist",tone:"red"},{week:0,day:0,from:14,to:15.5,title:"Workshop",tone:"green"},{week:0,day:1,from:15,to:16,title:"Call Dad",tone:"gold"},{week:1,day:0,from:9,to:9.5,title:"Stand-up",tone:"blue"},{week:1,day:0,from:10.5,to:11.5,title:"Design review",tone:"violet"},{week:1,day:0,from:12.5,to:13.5,title:"Lunch with Sam",tone:"gold"},{week:1,day:0,from:14,to:15,title:"Budget",tone:"green"},{week:1,day:0,from:16,to:17,title:"Interview",tone:"blue"},{week:1,day:1,from:14,to:14.75,title:"Dentist",tone:"red"},{week:1,day:3,from:10,to:12,title:"Workshop",tone:"green"}].map((L)=>({...L,id:++X})),N=(L,V)=>{V.style.setProperty("--day",L.day),V.style.setProperty("--top",(L.from-WW)*M$+"px"),V.style.setProperty("--high",(L.to-L.from)*M$-2+"px"),V.classList.toggle("short",L.to-L.from<0.95),V.querySelector("small").textContent=TX(L.from)},G=()=>{let L=H?8:1;Z.textContent=`March, ${L} to ${L+6}`,Q.replaceChildren(...AX.map((V,z)=>B("span",{class:!H&&z===2?"today":null},V+" ",B("b",{},L+z)))),$.replaceChildren(...U.filter((V)=>V.week===H&&V.whole).map((V)=>B("div.whole",{"data-id":V.id,"data-tone":V.tone,style:{"--day":V.day,"--long":V.long}},V.title))),J.replaceChildren(...U.filter((V)=>V.week===H&&!V.whole).map((V)=>{let z=B("button.event",{"data-id":V.id,"data-tone":V.tone,"aria-label":`${V.title}, ${AX[V.day]} at ${TX(V.from)}`,onclick:()=>F(V,z)},B("b",{},V.title),B("small"));return N(V,z),q(V,z),z}))},F=(L,V)=>{Y?.classList.remove("picked"),Y=V,V.classList.add("picked")},q=(L,V)=>{V.onpointerdown=(z)=>{if(z.button)return;let k=O.where(z),_=L.day,R=L.from,C=!1;V.setPointerCapture(z.pointerId),V.onpointermove=(T)=>{let f=O.where(T),w=f[0]-k[0],h=f[1]-k[1];if(!C&&Math.hypot(w,h)<3)return;C=!0,V.classList.add("held");let y=L.to-L.from;L.day=Math.min(6,Math.max(0,_+Math.round(w/(J.offsetWidth/7)))),L.from=Math.min(19-y,Math.max(WW,R+Math.round(h/M$*4)/4)),L.to=L.from+y,N(L,V)},V.onpointerup=V.onpointercancel=()=>{V.onpointermove=null,V.classList.remove("held")}}},M=(L)=>U.find((V)=>V.id===L||V.title===L&&V.week===H),D=(L)=>W.querySelector(`[data-id="${L.id}"]`),O={where:(L)=>[L.clientX,L.clientY],reset(){U=E(),H=0,G()},week(L){if(L===H)return;H=L,G()},find:(L,V=H)=>U.find((z)=>z.title===L&&z.week===V),add(L){let V={tone:"blue",...L,id:++X};U.push(V),H=V.week,G();let z=D(V);return z.classList.add("new"),z},box:(L)=>D(M(L)),mark(L){for(let V of L)D(M(V))?.classList.add("found")},move(L,V,z){let k=M(L),_=D(k),R=k.to-k.from;return _.classList.remove("found"),_.classList.add("moving"),setTimeout(()=>_.classList.remove("moving"),520),k.day=V,k.from=z,k.to=z+R,N(k,_),_},el:W};return O.reset(),O}function wX(){let J=B("div.list"),Q=B("div.body",{contenteditable:"plaintext-only",role:"textbox","aria-multiline":"true","aria-label":"The note",spellcheck:"false"}),$=[],Z=null,K=B("div.notes",{},B("div.side",{},B("div.bar",{},B("b",{},"Notes"),B("span.gap"),B("button.round",{"aria-label":"New note",onclick:()=>{H.add(""),Q.focus()}},n0("plus"))),J),Q),W=()=>{J.replaceChildren(...$.map((U)=>{let[X,Y="No more text"]=U.text.split(`
`).filter(Boolean);return B("button.item",{class:U===Z?"item on":"item",onclick:()=>{Z=U,Q.textContent=U.text,W()}},B("b",{},X||"New note"),B("small",{},Y))}))};Q.oninput=()=>{if(Z)Z.text=Q.innerText,W()};let H={el:K,body:Q,reset(){$=[{text:`Shopping
Milk, eggs, coffee`},{text:`Ideas
A star that listens`},{text:`Books
The one Sam talked about`}],Z=$[0],Q.textContent=Z.text,W()},add(U){return Z={text:U},$.unshift(Z),Q.textContent=U,W(),Q},write(U){Z.text=U,Q.textContent=U,Q.scrollTop=Q.scrollHeight,W()},get text(){return Z.text}};return H.reset(),H}function jX(){let J=B("div.list"),Q=B("input",{placeholder:"New reminder","aria-label":"New reminder",autocomplete:"off"}),$=B("span.count"),Z=[],K=B("div.rem",{},B("div.bar",{},B("b",{},"Reminders"),B("span.gap"),$),J,B("form.new",{onsubmit:(X)=>{if(X.preventDefault(),Q.value.trim())U.add(Q.value.trim()),Q.value=""}},B("i.ring"),Q)),W=()=>$.textContent=Z.filter((X)=>!X.done).length,H=(X)=>{let Y=B("button.item",{"aria-pressed":String(!!X.done),onclick:()=>{X.done=!X.done,Y.setAttribute("aria-pressed",X.done),W()}},B("i.ring",{},n0("check")),B("span",{},B("b",{},X.title),X.when?B("small",{},X.when):null));return Y},U={el:K,input:Q,reset(){Z=[{title:"Water the plants",when:"Today, 18:00"},{title:"Send the invoice",when:"Tomorrow, 9:00"},{title:"Call the bank",done:!0}],J.replaceChildren(...Z.map(H)),Q.value="",W()},add(X,Y){let E={title:X,when:Y},N=H(E);return Z.push(E),J.append(N),N.classList.add("new"),J.scrollTop=999,W(),N}};return U.reset(),U}function L$({small:J=!1}={}){let Q=()=>({Maya:[["in","Are we still on for March?","18:02"],["in","I can take the dates off","18:03"]],"Design team":[["in","Sam: The review is on Monday, right?","17:20"],["out","Yes, 10:30","17:24"]],You:[["out","Printer: 2nd floor, by the window","Mon"]],Dad:[["in","Call me when you can","12:11"]]}),$={Maya:"#d98b63","Design team":"#6f86e8",You:"#4aa37b",Dad:"#b0893f"},Z=Q(),K="Maya",W=B("div.list"),H=B("b"),U=B("i.face"),X=B("div.talk"),Y=B("textarea",{placeholder:"Message","aria-label":"Message",rows:1,spellcheck:"false",onkeydown:(M)=>{if(M.key==="Enter"&&!M.shiftKey){if(M.preventDefault(),Y.value.trim())q.send()}}}),E=B("button.go",{"aria-label":"Send",type:"submit"},n0("send"));E.type="submit";let N=B(J?"div.chat.small":"div.chat",{},J?null:B("div.side",{},B("div.bar",{},B("b",{},"Chats")),W),B("div.main",{},B("div.bar",{},U,H),X,B("form.new",{onsubmit:(M)=>{if(M.preventDefault(),Y.value.trim())q.send()}},Y,E))),G=([M,D,O])=>B("div.bubble",{"data-side":M},D,B("small",{},O,M==="out"?B("i",{}," ✓✓"):null)),F=()=>{H.textContent=K,U.textContent=K[0],U.style.background=$[K],X.replaceChildren(...Z[K].map(G)),X.scrollTop=9999,W.replaceChildren(...Object.keys(Z).map((M)=>B("button.item",{class:M===K?"item on":"item","data-who":M,onclick:()=>q.open(M)},B("i.face",{style:{background:$[M]}},M[0]),B("span",{},B("b",{},M),B("small",{},Z[M].at(-1)[1])))))},q={el:N,box:Y,go:E,reset(){Z=Q(),K="Maya",Y.value="",F()},open(M){return K=M,Y.value="",F(),N.querySelector(`[data-who="${M}"]`)},send(){Z[K].push(["out",Y.value.trim(),"now"]),Y.value="",F();let M=X.lastElementChild;return M.classList.add("new"),M}};return q.reset(),q}function vX(){let J=B("div.page"),Q=B("span.address"),$=B("button.round",{"aria-label":"Back",onclick:()=>Y.show("start")},n0("back")),Z=B("div.web",{},B("div.bar",{},$,B("div.where",{},n0("lock"),Q)),J),K=[["6:15","9:55","Northline",142],["9:40","13:20","Blue Air",118],["11:05","14:45","Northline",171],["14:15","17:55","Blue Air",96],["17:30","21:10","Vela",133],["20:45","0:25","Vela",88]],W=[["Hôtel du Quai","8.9","By the river, 2 minutes on foot",128],["Maison Lune","8.6","A quiet street, breakfast included",114],["Le Petit Pont","8.2","Small rooms, a view of the bridge",97]],H=(E,N,G,F)=>B("button.link",{onclick:F},n0(G),B("span",{},B("b",{},E),B("small",{},N))),U={start:["Start page",()=>[B("h4",{},"Where to?"),H("Flights to Paris","3 March","plane",()=>Y.show("flights")),H("Hotels by the Seine","3 to 7 March","moon",()=>Y.show("hotels")),B("a.link",{href:"https://github.com/sidgaikwad/friday",target:"_blank",rel:"noopener"},n0("star"),B("span",{},B("b",{},"Friday on GitHub"),B("small",{},"The real one. It opens in a new tab")))]],flights:["flights.example/paris/3-march",()=>[B("h4",{},"Flights to Paris"),B("p",{},"3 March · 6 found"),...K.map(([E,N,G,F])=>B("button.row",{"data-key":E,onclick:(q)=>X(q.currentTarget)},B("b",{},`${E} to ${N}`),B("span",{},G),B("em",{},`€${F}`)))]],hotels:["stay.example/paris/seine",()=>[B("h4",{},"Hotels by the Seine"),B("p",{},"3 to 7 March · 3 found"),...W.map(([E,N,G,F],q)=>B("button.row.hotel",{"data-key":E,onclick:(M)=>X(M.currentTarget)},B("i.photo",{"data-n":q}),B("span",{},B("b",{},E),B("small",{},G)),B("u",{},String(+N)),B("em",{},`€${F}`)))]]},X=(E)=>{return J.querySelector(".picked")?.classList.remove("picked"),E.classList.add("picked"),E},Y={el:Z,address:Q,reset(){Y.show("start")},show(E){let[N,G]=U[E];Q.textContent=N,$.disabled=E==="start",J.replaceChildren(...G()),J.dataset.page=E,J.scrollTop=0},row:(E)=>J.querySelector(`[data-key="${E}"]`),rows:()=>[...J.querySelectorAll(".row")],pick:(E)=>X(Y.row(E))};return Y.reset(),Y}var o0=(J,Q)=>({app:J,words:Q,state:"waiting",proof:""}),a7=[{id:"trip",from:"mac",on:"mac",short:"Plan a trip to Paris and tell Maya",about:"16 steps, five apps",tab:"Plan a trip to Paris",path:["browser","calendar","notes","reminders","whatsapp"],said:"Plan my trip to Paris, 3 to 7 March, and tell Maya",truth:"New, and not tried with real apps yet",lines:()=>[o0("browser","Search flights to Paris"),o0("browser","Read times and prices"),o0("you","Which flight?"),o0("browser","Search hotels by the Seine"),o0("calendar","Look at 3 to 7 March"),o0("calendar","Add the trip"),o0("calendar","Add the flight out"),o0("calendar","Add the flight back"),o0("notes","New note: Paris"),o0("notes","Write a plan for each day"),o0("reminders","Check the passport"),o0("reminders","Check in online"),o0("whatsapp","Open Maya's chat"),o0("whatsapp","Write the message"),o0("you","Send it?"),o0("whatsapp","Send it, once")]},{id:"week",from:"phone",on:"mac",short:"Move my Monday to Tuesday, from the iPhone",about:"13 steps, asked on the iPhone",tab:"iPhone runs the Mac",chip:"Move my Monday to Tuesday",path:["iphone","mac"],said:"On my Mac, move Monday's meetings to Tuesday and tell the team",truth:"New, and not tried with real apps yet",lines:()=>[o0("mac","Pass it to the Mac"),o0("calendar","Find Monday's meetings"),o0("calendar","Look at Tuesday"),o0("calendar","Move Stand-up"),o0("calendar","Move Design review"),o0("calendar","Move Lunch with Sam"),o0("you","Where does Budget go?"),o0("calendar","Move Budget"),o0("calendar","Move Interview"),o0("calendar","Check that nothing overlaps"),o0("whatsapp","Write to the team"),o0("you","Send it?"),o0("whatsapp","Send it, once")]},{id:"pack",from:"mac",on:"phone",short:"Get my iPhone ready for the flight",about:"11 steps, done on the iPhone",tab:"Mac runs the iPhone",path:["mac","iphone"],said:"Get my iPhone ready for the flight tomorrow",truth:"Not built yet. This is where Friday is going",lines:()=>[o0("iphone","Pass it to the iPhone"),o0("clock","Alarm at 5:30"),o0("clock","A second one at 5:45"),o0("weather","Add Paris"),o0("maps","Save the map of Paris"),o0("wallet","Put in the boarding card"),o0("music","Download “Long flight”"),o0("settings","Sleep focus from 22:00"),o0("settings","Low Power Mode on"),o0("you","Turn on roaming?"),o0("settings","Data roaming")]},{id:"again",from:"mac",on:"mac",short:"WhatsApp myself: buy bread",about:"Learned, so no AI",tab:"Again, without AI",path:["whatsapp"],said:"WhatsApp myself: buy bread",truth:"Works today",lines:()=>[o0("whatsapp","Open my own chat"),o0("whatsapp","Write “buy bread”"),o0("you","Send it?"),o0("whatsapp","Send it, once")]}],cq=(J)=>a7.find((Q)=>Q.id===J);class HW{constructor(){this.calm=!1,this.fly=async()=>{},this.sound=()=>{}}meet(J,Q){this.mac=J,this.phone=Q}get busy(){return["hear","think","work","asks"].includes(NJ.state)}stop(){if(this.busy)this.off?.abort()}answer(J){this.reply?.(J)}nap(J){return sJ(this.calm?J*0.25:J,this.off.signal)}async run(J,Q={}){let $=cq(J);if(this.busy)this.off.abort(),await sJ(30);if(J!=="again"&&$.from!==$.on&&!h0.link||$.id==="week"&&!h0.link){this.mac.friday.reply("I don't see your iPhone","Connect it under Settings, iPhone."),setTimeout(()=>this.mac.friday.open("iphone"),1400);return}let Z=this.off=new AbortController,K=performance.now();this.waited=0;let W=$.lines();if(this.mac.tidyFor?.($),this.phone.reset(),this.mac.wisp.classList.remove("there"),$.from==="phone")this.phone.open("friday");else if($.on!=="phone")this.phone.open("friday");try{if(W9({state:"hear",task:$,said:"",note:"",lines:[],from:$.from,at:-1,ask:null}),this.sound("hear"),Q.typed)W9({said:$.said}),await this.nap(250);else{let X=$.said.split(" ");await this.nap(420);for(let Y=1;Y<=X.length;Y++)W9({said:X.slice(0,Y).join(" ")}),await this.nap(Y%4?85:140);await this.nap(420)}W9({state:"think",said:$.said}),await this.nap($.id==="again"?180:950),W9({state:"work",lines:W,at:-1}),await this.nap(250);let H=await this[$.id](W),U=(performance.now()-K-this.waited)/1000;if(W9({state:"done",note:H,seconds:U}),this.sound("done"),h0.history)v9.unshift({words:$.said,how:H,took:`${U.toFixed(1)} s${$.id==="again"?", no AI":""}`,ok:!0});return this.mac.rest(),this.phone.rest(),!0}catch(H){if(!(H instanceof k6))throw H;if(this.reply=null,this.mac.rest(),this.phone.rest(),this.off!==Z)return!1;for(let U of W)if(U.state==="going"||U.state==="asks")U.state="stopped";if(W9({state:"stopped",ask:null,note:this.why??"Stopped. Nothing more was done"}),this.why=null,this.sound("stopped"),h0.history)v9.unshift({words:$.said,how:NJ.note,took:`${((performance.now()-K-this.waited)/1000).toFixed(1)} s`,ok:!1});return!1}}async step(J,Q,$){let Z=NJ.lines[J];Z.state="going",W9({state:"work",at:J,ask:null});let K=await $();Z.state="done",Z.proof=typeof K==="string"?K:Q,W9({}),await this.nap(230)}async ask(J,Q){let $=NJ.lines[J],Z=performance.now();$.state="asks",this.mac.rest(),this.phone.rest(),W9({state:"asks",at:J,ask:{on:"mac",...Q}}),this.sound("asks");let K=this.off.signal,W=await new Promise((H,U)=>{let X=setTimeout(()=>H(void 0),40000),Y=()=>{clearTimeout(X),U(new k6)};K.addEventListener("abort",Y,{once:!0}),this.reply=(E)=>{clearTimeout(X),K.removeEventListener("abort",Y),H(E)}});if(this.reply=null,this.waited+=performance.now()-Z,W===void 0&&Q.options)return $.proof=`No answer, so ${Q.options[Q.best]}`,$.state="done",W9({state:"work"}),Q.options[Q.best];if(W===void 0||W===!1){if(Q.soft)return $.state="done",$.proof=W===!1?"You said no":"No answer, so no",W9({state:"work"}),!1;throw this.why=W===!1?"All right, nothing was sent":"No answer, so nothing was sent",new k6}return $.state="done",$.proof=`You said ${W===!0?"yes":W}`,W9({state:"work"}),await this.nap(260),W}write(J,Q,$){return V$((Z)=>{J.value=Z},Q,{signal:this.off.signal,calm:this.calm,speed:$})}async trip(){let{mac:J}=this,Q=this.off.signal;J.open("friday",[614,32,278,440],!0);let $={browser:[14,34,470,392],calendar:[40,54,552,408],notes:[22,92,470,330],reminders:[300,60,290,330],whatsapp:[48,74,540,380]},Z=async(F)=>{return J.open(F,$[F]),await this.nap(420),J.apps[F]},K,W,H,U,X,Y;await this.step(0,"The page is open",async()=>{K=await Z("browser"),await J.touch(K.address,Q),K.show("flights"),await this.nap(500)}),await this.step(1,"6 found",async()=>{for(let F of K.rows())F.classList.add("read"),await this.nap(150);await this.nap(300)}),Y=await this.ask(2,{app:"browser",line:"Which flight on 3 March?",options:["9:40, €118","14:15, €96"],best:0});let E=Y.startsWith("9"),N=E?9.666666666666666:14.25;await this.step(3,"3 found",async()=>{await J.touch(K.pick(E?"9:40":"14:15"),Q),K.show("hotels"),await this.nap(420);for(let F of K.rows())F.classList.add("read"),await this.nap(170)}),await this.step(4,"Nothing in the way",async()=>{W=await Z("calendar"),await this.nap(520)}),await this.step(5,"Wednesday to Sunday",async()=>{await J.touch(W.add({week:0,day:2,long:5,whole:!0,title:"Paris",tone:"violet"}),Q)}),await this.step(6,E?"3 March, 9:40":"3 March, 14:15",async()=>{await J.touch(W.add({week:0,day:2,from:N,to:N+2.2,title:"Flight to Paris",tone:"blue"}),Q)}),await this.step(7,"7 March, 16:30",async()=>{await J.touch(W.add({week:0,day:6,from:16.5,to:18.5,title:"Flight home",tone:"blue"}),Q)}),await this.step(8,"The title says Paris",async()=>{H=await Z("notes"),await J.touch(H.el.querySelector("button"),Q),H.add(""),await V$((F)=>H.write(F),"Paris, 3 to 7 March",{signal:Q,calm:this.calm})}),await this.step(9,"5 days in the note",async()=>{let F=H.text;await V$((q)=>H.write(F+q),`

Wed  Land at ${E?"13:20":"17:55"}, walk by the river
Thu  The Louvre at 9, before the crowds
Fri  Montmartre, dinner with a view
Sat  Bikes along the canal
Sun  Market, then home at 16:30

Stay: Hôtel du Quai, or Maison Lune`,{signal:Q,calm:this.calm,speed:13})}),await this.step(10,"20 February",async()=>{U=await Z("reminders"),await J.touch(U.input,Q),await this.write(U.input,"Check the passport"),U.input.value="",U.add("Check the passport","20 February, 9:00")}),await this.step(11,"2 March",async()=>{await this.write(U.input,"Check in online"),U.input.value="",U.add("Check in online","2 March, 10:00")}),await this.step(12,"The title says Maya",async()=>{X=await Z("whatsapp"),await J.touch(X.el.querySelector('[data-who="Maya"]'),Q),X.open("Maya")});let G=`I'm in Paris from 3 to 7 March and land at ${E?"13:20":"17:55"}. The plan is in my notes. Coming?`;return await this.step(13,"The box says exactly that",async()=>{await J.touch(X.box,Q),await this.write(X.box,G,18)}),await this.ask(14,{app:"whatsapp",line:"Send this to Maya?",text:G,hint:"Say “send” or “no”",yes:"Send"}),await this.step(15,"It is in the chat",async()=>{await J.touch(X.go,Q),X.send(),await this.nap(500)}),"Done. Paris is planned, and Maya knows"}async week(){let{mac:J,phone:Q}=this,$=this.off.signal,Z=J.apps.calendar,K=["Stand-up","Design review","Lunch with Sam","Budget","Interview"],W;await this.step(0,"Your Mac has it",async()=>{Q.passes("To your Mac",$).catch(()=>{}),await this.fly("phone","mac",$)}),await this.step(1,"5 found",async()=>{J.close("friday",!0),J.open("calendar",[66,40,640,440]),await this.nap(480),await J.touch(Z.el.querySelectorAll(".round")[1],$),Z.week(1),await this.nap(300),Z.mark(K),await this.nap(450)}),await this.step(2,"Dentist at 14:00",async()=>{await J.touch(Z.box("Dentist"),$,{press:!1}),await this.nap(250)});let H=(Y,E,N)=>this.step(Y,`Tuesday, ${N}`,async()=>{await J.touch(Z.box(E),$);let[G,F]=N.split(":");Z.move(E,1,+G+F/60),await this.nap(420)});await H(3,"Stand-up","9:00"),await H(4,"Design review","10:30"),await H(5,"Lunch with Sam","12:30"),await this.fly("mac","phone",$);let U=await this.ask(6,{on:"phone",app:"calendar",line:"You're at the dentist at 14:00. Where does Budget go?",options:["15:00","17:00"],best:0});await this.fly("phone","mac",$),await H(7,"Budget",U),await H(8,"Interview","16:00"),await this.step(9,"All clear",async()=>{for(let Y of K)Z.box(Y).classList.add("found"),await this.nap(110);await this.nap(300);for(let Y of K)Z.box(Y).classList.remove("found")});let X=`Monday's meetings are on Tuesday now, at the same times. Only Budget moves, to ${U}.`;return await this.step(10,"The box says exactly that",async()=>{W=J.open("whatsapp",[270,84,540,380])&&J.apps.whatsapp,await this.nap(420),await J.touch(W.el.querySelector('[data-who="Design team"]'),$),W.open("Design team"),await J.touch(W.box,$),await this.write(W.box,X,18)}),await this.fly("mac","phone",$),await this.ask(11,{on:"phone",app:"whatsapp",line:"Send this to Design team?",text:X,hint:"Say “send” or “no”",yes:"Send"}),await this.fly("phone","mac",$),await this.step(12,"It is in the chat",async()=>{await J.touch(W.go,$),W.send(),await this.nap(500)}),"Done. Your Monday is free, and the team knows"}async pack(){let{mac:J,phone:Q}=this,$=this.off.signal;J.open("friday",[85,32,730,440]);let Z=async(W)=>{if(Q.now!==W){if(Q.now!=="home")Q.open("home"),await this.nap(330);await Q.touch(Q.screens.home.querySelector(`[aria-label^="${W[0].toUpperCase()+W.slice(1)}"]`),$),Q.open(W),await this.nap(380)}};await this.step(0,"Your iPhone has it",async()=>{await this.fly("mac","phone",$),await Q.passes("From your Mac",$)}),await this.step(1,"It is on",async()=>{await Z("clock"),await Q.touch(Q.alarm("5:30","Flight",!0,!0),$)}),await this.step(2,"It is on",async()=>{await Q.touch(Q.alarm("5:45","Really",!0,!0),$)}),await this.step(3,"11°, rain on Thursday",async()=>{await Z("weather"),await Q.touch(Q.city("Paris","11°","Rain on Thursday","rain",!0),$)}),await this.step(4,"210 MB, works offline",async()=>{await Z("maps"),await Q.touch(Q.save,$),await Q.offline($)}),await this.step(5,"9:40, seat 14A",async()=>{await Z("wallet"),Q.pass.classList.add("in"),await this.nap(560)}),await this.step(6,"42 songs",async()=>{await Z("music"),await Q.touch(Q.get,$),await Q.load($)}),await this.step(7,"It is on",async()=>{await Z("settings"),await Q.touch(Q.sw.sleep,$),Q.flip("sleep")}),await this.step(8,"It is on",async()=>{await Q.touch(Q.sw.power,$),Q.flip("power")}),await this.fly("phone","mac",$);let K=await this.ask(9,{app:"settings",line:"Turn on data roaming on your iPhone?",text:"It can cost money abroad.",hint:"Say “yes” or “no”",yes:"Turn it on",no:"Leave it off",soft:!0});if(K)await this.fly("mac","phone",$);return await this.step(10,K?"It is on":"Left off",async()=>{if(K)await Q.touch(Q.sw.roam,$),Q.flip("roam");await this.nap(300)}),"Done. Your iPhone is ready to fly"}async again(){let{mac:J}=this,Q=this.off.signal,$;return await this.step(0,"The title says You",async()=>{$=J.open("whatsapp",[170,60,540,380]),$.open("You"),await this.nap(160)}),await this.step(1,"The box says exactly that",async()=>{$.box.value="buy bread",await this.nap(120)}),await this.ask(2,{app:"whatsapp",line:"Send this to yourself?",text:"buy bread",hint:"Say “send” or “no”",yes:"Send"}),await this.step(3,"It is in the chat",async()=>{await J.touch($.go,Q),$.send(),await this.nap(200)}),"Sent to yourself"}ask_(J,Q="mac"){let $=J.toLowerCase(),{mac:Z,phone:K}=this,W=(G,F)=>(Q==="phone"?K:Z.friday).reply(G,F),H=(...G)=>G.some((F)=>$.includes(F)),U=Object.entries(yJ).find(([G,F])=>H(G,F.name.toLowerCase())),X=Object.entries(F$).find(([G])=>H(G));if(H("paris","trip","maya"))return this.run("trip",{typed:!0});if(H("monday","tuesday","meeting","week"))return this.run("week",{typed:!0});if(H("iphone","flight","pack"))return this.run("pack",{typed:!0});if(H("bread","myself"))return this.run("again",{typed:!0});if(U)return AJ("theme",U[0]),W(`${U[1].name} it is`,"Under Look and feel there are seven more.");if(H("solid"))return AJ("glass",!1),W("Solid it is");if(H("glass"))return AJ("glass",!0),W("Glass it is");if(X&&X[0]!=="none")return AJ("weather",X[0]),W({snow:"Let it snow",rain:"Rain it is",sun:"Here comes the sun",blossom:"Petals it is",autumn:"Leaves it is",eerie:"Mind the fog"}[X[0]]??"By season it is");if(/\b(day|light|bright)\b/.test($))return AJ("looks","day"),W("Good morning, then");if(/\b(night|dark)\b/.test($))return AJ("looks","night"),W("Lights out");if(H("time"))return W(`It's ${new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"})}`);let Y=$.replace(/times|x|×/g,"*").replace(/plus/g,"+").replace(/minus/g,"-").replace(/divided by|÷/g,"/").match(/(-?\d+(?:\.\d+)?)\s*([*+\-/])\s*(-?\d+(?:\.\d+)?)/);if(Y){let[,G,F,q]=Y,M={"*":G*q,"+":+G+ +q,"-":G-q,"/":G/q}[F];return W(`That's ${+M.toFixed(4)}`,"No AI needed for that.")}let E=["notes","calendar","reminders","whatsapp","browser"].find((G)=>$.includes(G)),N=($.includes(":")?J.slice(J.indexOf(":")+1):J.match(/(?:remind me to|note that|write down)\s+(.+)/i)?.[1]??"").trim();if(N&&H("remind"))return Z.open("reminders").add(N,"Today"),W("It's on your list",N);if(N&&H("note","write down"))return Z.open("notes").add(N),W("It's in your notes",N);if(E)return Z.open(E),W("There you go");if(/\b(hi|hello|hey)\b/.test($))return W("Hello","Try one of the four below, or “make it purple”.");W("On this page I only know a few things","Try “plan a trip”, “make it purple”, “let it rain” or “12 times 48”.")}}var r7=(J,Q,$="")=>B("button.soft"+$,{onclick:Q},J),n9=(J,Q)=>{let $=B("button.switch",{role:"switch","aria-label":Q,"aria-checked":String(h0[J]),onclick:()=>{AJ(J,!h0[J]),$.setAttribute("aria-checked",h0[J])}},B("i"));return $},UW=(J,Q)=>{let $=B("div.choice",{role:"group"},Q.map(([Z,K])=>B("button",{"aria-pressed":String(h0[J]===Z),onclick:()=>{AJ(J,Z),[...$.children].forEach((W,H)=>W.setAttribute("aria-pressed",Q[H][0]===Z))}},K)));return $},FJ=(J,Q,$)=>B("div.row",{},B("span",{},B("b",{},J),Q?B("small",{},Q):null),$),TJ=(J,Q,$)=>B("section",{},J?B("h5",{},J):null,B("div.card",{},Q),$?B("p.note",{},$):null),Y8=(J,Q,...$)=>B("div.scroll",{"data-lenis-prevent-wheel":""},B("div.inside",{},B("h4",{},J),Q?B("p.about",{},Q):null,$)),B$=(J,Q)=>Q.map(([$,Z,K,W])=>B("button.row.radio",{"data-id":$,role:"radio","aria-checked":String(h0[J]===$),onclick:(H)=>{AJ(J,$);for(let U of H.currentTarget.parentNode.querySelectorAll(".radio"))U.setAttribute("aria-checked",U.dataset.id===$)}},B("i.dot",{},n0("star")),B("span",{},B("b",{},Z),K?B("small",{},K):null),W?B("em",{},W):null)),t7=(J)=>{let Q=B("i.mini",{},B("i"),B("i.star",{html:""},n0("star")),B("i.slot"));return s7(Q,J),Q},z$=(J,Q,$,Z)=>B("section",{},B("h5",{},J),B("div.pictures",{style:{"--wide":$}},Z),Q?B("p.note",{},Q):null),I$=(J,Q,$,Z)=>B("button.pick",{"aria-pressed":String(Q),onclick:$},Z,B("span",{},J)),nq=[["Calculator","what is ___"],["Notes","make a note: ___"],["Reminders","in Reminders, add ___"],["WhatsApp","WhatsApp myself: ___"]];class XW{constructor({tasks:J,go:Q,ask:$,stop:Z,connect:K}){this.act={go:Q,ask:$,stop:Z,connect:K},this.tasks=J,this.canvas=B("canvas.sky"),this.main=B("div.main");let W=(H,U,X)=>B("button.tab",{"data-id":H,onclick:()=>this.open(H)},n0(X),U);this.side=B("nav.side",{"aria-label":"Friday's pages"},B("div.top"),W("home","Friday","star"),W("learned","Learned","again"),W("activity","Activity","clock"),W("usage","Usage","gauge"),B("h6",{},"Settings"),W("look","Look and feel","half"),W("voice","Voice","wave"),W("brain","Brain and keys","brain"),W("iphone","iPhone","phone"),W("safety","Safety","hand"),W("privacy","Privacy","eye"),W("shortcuts","Shortcuts","keys"),W("about","About","info"),B("p.hey",{},n0("star"),B("span"))),this.el=B("div.friday",{},this.canvas,this.side,this.main),this.sky=new _6(this.canvas,730,476),this.home=this.makeHome(),this.open("home"),this.dress(),this.kept=nq.map((H)=>[...H]),X8((H)=>{if(this.dress(),["theme","glass","looks","weather","barAt","link","hey"].includes(H)&&this.page!=="home")this.open(this.page,!0)}),n8((H)=>this.show(H))}dress(){s7(this.el);let J=this.sky;J.night=l9(),J.weather=q$(),J.sparks=h0.sparks,this.tint(),this.side.querySelector(".hey span").textContent=h0.hey?"Listening for “Hey Friday”":"Hold Right ⌘ to talk"}tint(){let J=NJ.state;this.sky.light=J==="asks"?K9.asks:J==="done"?K9.done:J==="stopped"?K9.stopped:yJ[h0.theme].light,this.sky.energy={hear:0.85,think:0.55,work:0.5,asks:0.5}[J]??0.42}size(J,Q,$){this.w=J,this.h=Q,this.slim=$,this.el.classList.toggle("slim",$),this.sky.resize(J,Q),this.star()}star(){let{w:J=730,h:Q=476}=this,$=this.slim?J/2:(J+164)/2,Z=NJ.state!=="rest"||this.answer;this.sky.at=this.page!=="home"?{x:$,y:-30,size:90}:this.slim?{x:$,y:62,size:104}:Z?{x:$,y:74,size:128}:{x:$,y:Q*0.262,size:208},this.sky.thin=this.page==="home"&&!Z?1:0.38;let K=this.home.querySelector(".big");K.style.transform=`translate(${this.sky.at.x-(this.slim?0:164)-40}px, ${this.sky.at.y-40}px)`}open(J,Q=!1){let $=Q?this.main.querySelector(".scroll")?.scrollTop:0;this.page=J;for(let Z of this.side.querySelectorAll(".tab"))Z.setAttribute("aria-current",Z.dataset.id===J?"page":"false");if(this.main.replaceChildren(J==="home"?this.home:this[J]()),Q)this.main.querySelector(".scroll").scrollTop=$;else if(J!=="home")this.main.firstChild.classList.add("comes");this.star()}makeHome(){this.list=O$(),this.head=B("h3",{},i7()),this.sub=B("p",{},"What can I do for you?"),this.count=B("b"),this.input=B("input",{placeholder:"Ask or tell Friday anything","aria-label":"Ask or tell Friday anything",autocomplete:"off",oninput:()=>this.box.classList.toggle("full",!!this.input.value)}),this.box=B("form.box",{onsubmit:(Q)=>{Q.preventDefault();let $=this.input.value.trim();if($)this.input.value="",this.box.classList.remove("full"),this.act.ask($)}},B("button.mic",{"aria-label":"Talk to Friday",onclick:()=>this.input.focus()},n0("mic")),this.input,B("kbd",{},"Right ⌘"),B("button.go",{"aria-label":"Ask",type:"submit"},n0("send")),B("button.halt",{onclick:()=>this.act.stop()},n0("stop"),"Stop")),this.box.querySelector(".go").type="submit";let J=B("div.cards",{},B("h5",{},"Try one of these"),B("div",{},this.tasks.map((Q)=>B("button.try",{onclick:()=>this.act.go(Q.id)},B("b",{},Q.short),B("span",{},Q.path.map(($)=>L9($,15)),B("small",{},Q.about)),n0("out")))));return B("div.home",{},B("button.big",{"aria-label":"The star",onclick:()=>this.sky.burst()}),B("div.head",{},this.head,this.sub),B("div.list",{},B("div.count",{},this.count,B("button.round",{"aria-label":"Close the list",onclick:()=>this.act.go(null)},n0("cross"))),this.list.el),J,this.box)}reply(J,Q=""){if(this.answer=[J,Q],this.page!=="home")this.open("home");this.show(NJ),this.sky.burst()}show(J){if(J.state!=="rest")this.answer=null;let Q=["hear","think","work","asks"].includes(J.state),$=J.state==="done"||J.state==="stopped";if(this.home.dataset.state=this.answer?"answer":J.state,this.home.classList.toggle("lists",!!J.lines.length&&J.state!=="rest"),this.head.textContent=this.answer?this.answer[0]:J.state==="rest"?i7():J.state==="hear"?J.said||"I'm listening":J.state==="asks"?J.ask.line:$?J.note:J.said,this.sub.textContent=this.answer?this.answer[1]:J.state==="rest"?"What can I do for you?":J.state==="think"?"Thinking":J.state==="work"?"Press Esc twice to stop me.":"",this.input.placeholder=Q?"What's next?":"Ask or tell Friday anything",this.box.classList.toggle("busy",Q),J.lines.length)this.list.show(J),this.count.textContent=Z7(J.lines);if(Q&&this.page!=="home")this.open("home");if($&&this.was!==J.state)this.sky.burst();this.was=J.state,this.tint(),this.star()}learned(){return(()=>Y8("Learned","What worked once, Friday can do again without AI: faster, and at no cost.",this.kept.length?this.kept.map((Q,$)=>TJ(Q[0],[B("div.row",{},B("span",{},B("b",{},Q[1])),r7("Forget",()=>{this.kept.splice($,1),this.open("learned",!0)}))])):TJ(null,[FJ("Nothing yet","Ask for something, and it shows here.")]),B("p.note",{},"A gap like ___ is filled with your new words. Names and messages are never kept here."),this.kept.length?r7("Forget everything",()=>{this.kept=[],this.open("learned",!0)},".bad"):null))()}activity(){let J=v9.filter((Z)=>Z.ok).length,Q=v9.filter((Z)=>/no AI/.test(Z.took)).length,$=v9.reduce((Z,K)=>Z+parseFloat(K.took),0)/Math.max(1,v9.length);return Y8("Activity","What you asked for, and how it went. Only on this Mac.",B("div.figures",{},[[J,`of ${v9.length} done`],[Q,"without AI"],[$.toFixed(1)+" s","each, on average"]].map(([Z,K])=>B("div.card",{},B("b",{},String(Z)),B("small",{},K)))),v9.length?TJ("Today",v9.map((Z)=>B("div.row",{},B("i.how",{"data-ok":String(Z.ok)},n0(Z.ok?"check":"stop")),B("span",{},B("b",{},Z.words),B("small",{},Z.how)),B("em",{},Z.took)))):null,r7("Clear history",()=>{v9.length=0,this.open("activity")}))}usage(){let J=($,Z,K)=>B("div.card.ring",{},B("i",{style:{"--much":$}},n0("star")),B("span",{},B("small",{},Z),B("b",{},`${$}% used`),B("small",{},K))),Q=[4,9,6,13,8,17,11];return Y8("Usage",null,B("section",{},B("h5",{},"Your Claude plan"),B("div.two",{},J(23,"Now","Resets in 3 hours"),J(41,"This week","Resets on Monday")),B("p.note",{},"It covers everything you use Claude for, and is updated each time Friday asks Claude. The numbers here are made up.")),TJ("Requests to the AI",[B("div.bars",{},Q.map(($,Z)=>B("div",{style:{"--b":$/17}},B("em",{},String($)),B("i"),B("small",{},["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][Z]))))],"What Friday has learned isn't in here, because it needs no AI."))}look(){let J=h0,Q=l9();return Y8("Look and feel",null,z$("Theme","The star has the same colour. Amber always means Friday asks you something, green that it is done, and red that it stopped.",4,Object.entries(yJ).map(([$,Z])=>I$(Z.name,J.theme===$,()=>AJ("theme",$),t7({theme:$})))),z$("Material","Glass lets your desktop shine through the window.",2,[["Solid",!1],["Glass",!0]].map(([$,Z])=>I$($,J.glass===Z,()=>AJ("glass",Z),t7({glass:Z})))),z$("Appearance",null,3,[["auto","Like the Mac"],["night","Night"],["day","Day"]].map(([$,Z])=>I$(Z,J.looks===$,()=>AJ("looks",$),$==="auto"?B("i.halves",{},t7({night:!1}),t7({night:!0})):t7({night:$==="night"})))),z$("Weather","By season: snow in winter, cherry blossom in spring, sun in summer and leaves in autumn.",4,Object.entries(F$).map(([$,Z])=>I$(Z,J.weather===$,()=>AJ("weather",$),B("i.air",{},n0($))))),TJ("Star",[FJ("Sparks through the window","They fly off the star.",n9("sparks","Sparks through the window"))]),TJ("Star bar",[FJ("Where it sits","Pick one, then start a task.",UW("barAt",[["bottom","Bottom"],["top","Top"]])),FJ("Show in screen sharing","Off: the bar asks to be left out of calls and recordings. Not every app follows that.",n9("sharing","Show in screen sharing")),FJ("Sounds","A soft tone when it starts to listen, when it is done and when it asks.",n9("sounds","Sounds"))]),TJ("Mac",[FJ("Open at login","Friday waits in the menu bar.",n9("login","Open at login"))]))}voice(){let J=B("em",{},"630 MB"),Q=B("button.soft",{onclick:()=>{Q.remove();let W=B("i.load"),H=performance.now(),U=(X)=>{let Y=Math.min(1,(X-H)/2600);if(W.style.setProperty("--much",Y),J.textContent=Y<1?`${Math.round(Y*100)}% of 630 MB`:"630 MB",Y<1)requestAnimationFrame(U);else W.remove(),AJ("ultra",!0)};J.before(W),requestAnimationFrame(U)}},"Download"),$=B$("ears",[["redux","Parakeet Redux","Small and quick. English and 24 more European languages.","220 MB"],["ultra","Parakeet Ultra","Makes the fewest mistakes. The same 25 languages."],["apple","Apple","For Hindi, Marathi and many more.","Part of the Mac"]]);$[1].append(J);let Z=B("div.pair",{},$[1],h0.ultra?null:Q),K=B("input",{type:"range",min:0.7,max:1.4,step:0.05,value:h0.speed,"aria-label":"Speed",oninput:(W)=>{h0.speed=+W.target.value,W.target.nextSibling.textContent=`${h0.speed.toFixed(2)}×`}});return Y8("Voice","Hearing and speaking happen on this Mac, unless you pick a voice service or live talk.",TJ("Hearing you",[FJ("Listen for “Hey Friday”","“Hello Friday” works too. The day Friday is ignored.",n9("hey","Listen for Hey Friday")),FJ("Keep listening after an answer","For 10 seconds you can go on without its name: “and tomorrow?”",n9("keeps","Keep listening after an answer"))]),TJ("What turns your speech into words",[$[0],Z,$[2]],"All of these work without internet. Friday uses the one you pick."),TJ("Only my voice",[FJ("Follow only my voice","This helps against the TV and other people. It isn't a lock.",n9("mine","Follow only my voice"))]),TJ("Friday's voice",[FJ("Speak answers",null,UW("speaks",[[!0,"When I talk"],["always","Always"],[!1,"Never"]])),...B$("voice",[["heart","Heart","Warm, English"],["bella","Bella","Bright, English"],["michael","Michael","Calm, English"]]),FJ("Speed",null,B("span.slide",{},K,B("em",{},`${h0.speed.toFixed(2)}×`)))]))}brain(){return Y8("Brain and keys","Who does the thinking. Friday asks it only for what it hasn't learned yet.",TJ("Without a key",B$("brain",[["claude","Your Claude plan","Through Claude Code, with its own sign-in"],["chatgpt","Your ChatGPT plan","Through Codex, with its own sign-in"]]),"Friday never sees your password. You sign in to them yourself."),TJ("With a key",B$("brain",[["anthropic","Claude","Opus 5.6, Sonnet 5.6, Haiku 5.5"],["openai","OpenAI","GPT-6.2"],["own","Your own","A model on this Mac, or any that speaks the same way"]]),"Keys are kept in this Mac's Keychain, never in a file. You pay each company for your own use."))}iphone(){let J=B("i.code",{html:`<svg viewBox="0 0 21 21">${Array.from({length:441},(Q,$)=>{let Z=$%21,K=$/21|0;return!(Z<7&&K<7||Z>13&&K<7||Z<7&&K>13)&&Math.sin(Z*12.9+K*78.2)*43758%1>0.02?`<rect x="${Z}" y="${K}" width="1" height="1"/>`:""}).join("")}${[[0,0],[14,0],[0,14]].map(([Q,$])=>`<path fill-rule="evenodd" d="M${Q} ${$}h7v7h-7Zm1 1v5h5v-5Z"/><rect x="${Q+2}" y="${$+2}" width="3" height="3"/>`).join("")}</svg>`});return Y8("iPhone","Ask on your iPhone, and this Mac does it.",TJ(null,h0.link?[FJ("Take requests from my iPhone",null,B("em",{},"On")),B("div.row",{},L9("iphone",30),B("span",{},B("b",{},"Connected"),B("small",{},"It's here now.")),r7("Forget it",()=>this.act.connect(!1),".bad"))]:[B("div.row.scan",{},J,B("span",{},B("b",{},"Open Friday on your iPhone"),B("small",{},"Go to Settings, Your Mac, and scan the code. This one is only a drawing."),r7("Connect it here",()=>this.act.connect(!0))))]),TJ("Good to know",[FJ("You still say yes","Before a message is sent, or anything risky, the question comes to your iPhone and to this Mac."),FJ("The Mac must be awake, with Friday open","While it's locked, it only answers questions. It never presses anything."),FJ("Encrypted, on your own network","Nothing goes through a server.")]))}safety(){let J=B("em.on",{},n0("check"),"On");return Y8("Safety",null,TJ("What the Mac allows",[FJ("Accessibility","To press buttons and type in your apps.",J),FJ("Microphone","To hear you.",J.cloneNode(!0)),FJ("Screen recording","Only when you ask about your screen.",J.cloneNode(!0))]),TJ("Before it acts",[FJ("Ask before a message goes to Claude Code","Say “tell Claude Code to…”.",n9("asksForClaude","Ask before a message goes to Claude Code")),FJ("Wait for my answer","No answer means no.",UW("answerSeconds",[[15,"15 s"],[30,"30 s"],[60,"1 min"]]))],"This can't be turned off: Friday asks before it presses anything that sends, deletes, pays or signs in. It never types a password, and never answers the Mac's own permission questions."),TJ("Stopping",[FJ("Press Esc twice","Always on, in every app. Here too.",B("em",{},n0("lock"))),FJ("Stop when I move the mouse","So you and Friday never work against each other. Off on this page, so you can look around.",B("em",{},"Off"))]))}privacy(){let J=(Z,K,W,H)=>B("div.side2",{"data-tone":W},B("b",{},n0(K),Z),H.map((U)=>B("p",{},U))),Q=B("pre",{hidden:!0},NJ.said?`“${NJ.said}”
Today's date
Names of buttons and boxes in ${[...new Set(NJ.lines.map((Z)=>Z.app))].filter((Z)=>Z!=="you").join(", ")||"the app"}`:""),$=B("button.soft",{disabled:!NJ.said,onclick:()=>{Q.hidden=!Q.hidden,$.textContent=Q.hidden?"Show":"Hide"}},"Show");return Y8("Privacy",null,B("div.card.pad",{},J(`Goes to ${{claude:"Claude",anthropic:"Claude",chatgpt:"ChatGPT",openai:"OpenAI",own:"your own model"}[h0.brain]}`,"out","warn",["Your words, and the date","Names of an app's own buttons and boxes","What you two said in the last 10 minutes"]),B("hr"),J("Stays on this Mac","lock","good",["Your voice","Names of people, notes and lists that you didn't say, unless you ask about your screen","What is typed in a box, unless you ask about your screen","Passwords"])),TJ("Last request",[FJ("See exactly what was sent",NJ.said?null:"Nothing has been sent yet.",$),Q]),TJ("What Friday remembers",[FJ("Learn what worked","So it can be repeated without AI. Names and messages are left out.",n9("learns","Learn what worked")),FJ("Keep a history","What you asked for and how it went.",n9("history","Keep a history"))]))}shortcuts(){let J=($)=>B("kbd",{},$),Q=B("input",{type:"range",min:0.05,max:1,step:0.05,value:h0.ignore,"aria-label":"Ignore shorter than",oninput:($)=>{h0.ignore=+$.target.value,$.target.nextSibling.textContent=h0.ignore.toFixed(2)+" s"}});return Y8("Shortcuts","They work in every app.",TJ("Talk to Friday",[B("div.row.keys",{},J("Right ⌘")),FJ("Double-tap to keep listening","Tap the key twice, and talk with your hands free.",n9("double","Double-tap to keep listening")),FJ("Ignore shorter than","So that a quick tap doesn't open the microphone.",B("span.slide",{},Q,B("em",{},h0.ignore.toFixed(2)+" s")))],"Hold it while you speak, and let go when you are done."),TJ("Other keys",[FJ("Open Friday",null,J("⌥ Space")),FJ("Stop","Can't be changed, so it always works.",J("Esc  Esc"))]),TJ("Say",[FJ("“Hey Friday”","Then what you want, in one go."),FJ("“Yes” or “No”","When it asks you something. Only a clear yes counts."),FJ("“Stop”","While it works.")]))}about(){return B("div.about2",{},B("i.glow",{},n0("star")),B("h3",{},"Friday"),B("p",{},"Free and open source, MIT licence"),B("p",{},"An AI writes the plan once. Friday does it, checks every step, and remembers what worked."),B("a.soft",{href:"https://github.com/sidgaikwad/friday",target:"_blank",rel:"noopener"},"See the code on GitHub"))}}var G8=900,A6=584.5,s8={friday:[85,32,730,440],browser:[60,46,470,372],calendar:[96,60,560,408],notes:[150,74,470,330],reminders:[470,62,290,330],whatsapp:[120,66,540,380]};class YW{constructor(J,Q){this.wall=B("canvas.wall"),this.field=B("div.field"),this.wisp=B("i.wisp",{},n0("star")),this.local=($,Z)=>[$,Z],this.wins={},this.top=1,this.calm=!1,this.apps={browser:vX(),calendar:SX(),notes:wX(),reminders:jX(),whatsapp:L$()},this.apps.calendar.where=($)=>this.local($.clientX,$.clientY),this.friday=new XW({tasks:J,...Q}),this.pill=new KW({stop:Q.stop,answer:Q.answer,name:"mac"}),this.dock=B("div.dock",{role:"toolbar","aria-label":"Dock"},Object.keys(s8).map(($)=>B("button",{"aria-label":c9[$],"data-app":$,onclick:()=>this.press($)},L9($),B("span",{},c9[$])))),this.swell(),this.el=B("div.mac",{},this.wall,this.field,this.dock,this.menus(J,Q),B("i.notch",{},B("i")),this.pill.el,this.wisp);for(let $ of Object.keys(s8))this.make($);this.paper(),X8(($)=>{if($==="theme")this.paper();this.el.dataset.night=l9()}),this.open("friday")}paper(){let J=yJ[h0.theme],Q=D$(G8,585,J.light,J.deep,11,1.6);this.wall.width=Q.width,this.wall.height=Q.height,this.wall.getContext("2d").drawImage(Q,0,0),this.el.style.setProperty("--light",GJ(J.light)),this.el.style.setProperty("--behind",`url(${CX(Q).toDataURL()})`)}make(J){let Q=J==="friday"?this.friday.el:this.apps[J].el,$=(W,H,U)=>B("button."+W,{"aria-label":`${H} ${c9[J]}`,onclick:(X)=>{X.stopPropagation(),U()}}),Z=B("section.win",{"data-app":J,"aria-label":c9[J],hidden:!0},B("div.lights",{},$("close","Close",()=>this.close(J)),$("mini","Minimise",()=>this.close(J,!0)),$("zoom","Enlarge",()=>this.zoom(J))),Q),K=this.wins[J]={name:J,el:Z,open:!1};this.put(J,s8[J]),Z.addEventListener("pointerdown",()=>this.front(J),!0),Z.addEventListener("pointerdown",(W)=>{if(W.button||W.target.closest("button, input, a, [contenteditable], .scroll, .list, .page, .talk"))return;let H=Z.getBoundingClientRect();if(this.local(W.clientX,W.clientY)[1]-K.y>(J==="friday"?60:38)||!H.width)return;let X=this.local(W.clientX,W.clientY),Y=[K.x,K.y];Z.setPointerCapture(W.pointerId),Z.classList.add("held");let E=(G)=>{let F=this.local(G.clientX,G.clientY);this.put(J,[Math.min(G8-60,Math.max(60-K.w,Y[0]+F[0]-X[0])),Math.min(A6-70,Math.max(23,Y[1]+F[1]-X[1])),K.w,K.h])},N=()=>{Z.classList.remove("held"),Z.removeEventListener("pointermove",E)};Z.addEventListener("pointermove",E),Z.addEventListener("pointerup",N,{once:!0}),Z.addEventListener("pointercancel",N,{once:!0})}),this.field.append(Z)}put(J,[Q,$,Z,K],W=!1){let H=this.wins[J];Object.assign(H,{x:Q,y:$,w:Z,h:K});for(let[U,X]of Object.entries({x:Q,y:$}))H.el.style.setProperty("--"+U,X+"px");if(H.el.style.width!==Z+"px"||H.el.style.height!==K+"px"||J==="friday"&&this.friday.slim!==W){if(H.el.style.width=Z+"px",H.el.style.height=K+"px",J==="friday")this.friday.size(Z,K,W)}}open(J,Q,$=!1){let Z=this.wins[J];if(Q)this.put(J,Q,$);if(Z.small=!1,!Z.open)Z.open=!0,Z.el.hidden=!1,Z.el.classList.add("comes"),Z.el.offsetWidth,Z.el.classList.remove("comes","goes");return this.icon(J).dataset.open=!0,this.front(J),this.apps[J]??this.friday}close(J,Q=!1){let $=this.wins[J];if(!$.open)return;if($.open=!1,$.small=Q,$.el.style.setProperty("--to",this.icon(J).offsetLeft+this.dock.offsetLeft+20-$.x-$.w/2+"px"),$.el.classList.add("goes"),$.el.classList.toggle("shrinks",Q),setTimeout(()=>{if(!$.open)$.el.hidden=!0,$.el.classList.remove("goes","shrinks")},260),!Q)delete this.icon(J).dataset.open}tidyFor(){for(let J of Object.keys(this.apps))this.close(J),this.apps[J].reset();if(this.friday.slim||!this.wins.friday.open)this.open("friday",s8.friday);else this.front("friday")}zoom(J){let Q=this.wins[J],$=[8,27,G8-16,A6-91];this.put(J,Q.w===$[2]?s8[J]:$)}front(J){let Q=this.wins[J];if(this.active!==J){Q.el.style.zIndex=++this.top,this.active=J;for(let $ of Object.values(this.wins))$.el.classList.toggle("active",$.name===J);this.title.textContent=c9[J]}}press(J){let Q=this.wins[J];if(Q.open&&this.active===J)return this.close(J,!0);if(!Q.open){let $=this.icon(J).firstChild;if(!this.calm)$.animate([{transform:"none"},{transform:"translateY(-14px)",offset:0.4},{transform:"none"}],{duration:420,easing:"ease-out"})}this.open(J,Q.small?null:Q.open?null:s8[J])}icon(J){return this.dock.querySelector(`[data-app="${J}"]`)}tidy(){for(let J of Object.keys(this.apps))this.close(J),this.apps[J].reset();this.open("friday",s8.friday)}swell(){let J=[...this.dock.children];this.dock.onpointermove=(Q)=>{if(Q.pointerType==="touch"||this.calm)return;let $=this.local(Q.clientX,Q.clientY)[0]-this.dock.offsetLeft;for(let Z of J)Z.style.setProperty("--big",1+0.42*Math.max(0,1-Math.abs(Z.offsetLeft+20-$)/82)**1.4)},this.dock.onpointerleave=()=>{for(let Q of J)Q.style.setProperty("--big",1)}}menus(J,Q){this.title=B("b",{},"Friday");let $=B("span.time"),Z=()=>{let X=new Date;$.textContent=X.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})+"  "+X.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})};Z(),setInterval(Z,5000);let K=(X,Y)=>[X,()=>{this.open("friday"),this.friday.open(Y)}],W=(X,Y)=>{let E=B("div.menu",{role:"menu",hidden:!0}),N=B("button",{"aria-haspopup":"menu","aria-expanded":"false",onclick:()=>E.hidden?U(N,E,Y):H()},X);return N.onpointerenter=()=>{if(this.menu&&this.menu!==E)U(N,E,Y)},B("span",{},N,E)},H=()=>{if(!this.menu)return;this.menu.hidden=!0,this.menu.previousSibling.setAttribute("aria-expanded","false"),this.menu=null},U=(X,Y,E)=>{H(),Y.replaceChildren(...E().map((N)=>N?B("button",{role:"menuitem",onclick:()=>{H(),N[1]()}},B("i",{},N[2]?"✓":""),N[0]):B("hr"))),Y.hidden=!1,X.setAttribute("aria-expanded","true"),this.menu=Y};return document.addEventListener("pointerdown",(X)=>{if(this.menu&&!this.menu.parentNode.contains(X.target))H()}),document.addEventListener("keydown",(X)=>{if(X.key==="Escape")H()}),B("div.menubar",{},W(n0("star"),()=>[K("About Friday","about"),K("Look and feel…","look"),K("Privacy…","privacy")]),this.title,W("File",()=>[["New note",()=>{this.open("notes").add("")}],["Close window",()=>this.close(this.active)],["Minimise",()=>this.close(this.active,!0)]]),W("View",()=>[...Object.entries(yJ).map(([X,Y])=>[Y.name,()=>AJ("theme",X),h0.theme===X]),null,["Night",()=>AJ("looks","night"),l9()],["Day",()=>AJ("looks","day"),!l9()]]),W("Window",()=>[...Object.keys(s8).map((X)=>[c9[X],()=>this.open(X),this.wins[X].open]),null,["Tidy up",()=>this.tidy()]]),W("Try",()=>J.map((X)=>[X.short,()=>Q.go(X.id)])),B("span.gap"),n0("wifi"),B("i.battery",{},B("i")),$)}async touch(J,Q,{press:$=!0}={}){if(!J)return;let Z=J.getBoundingClientRect(),[K,W]=this.local(Z.left+Z.width/2,Z.top+Z.height/2),H=this.wisp;if(H.style.setProperty("--x",K+"px"),H.style.setProperty("--y",W+"px"),H.classList.add("there"),await sJ(this.calm?60:400,Q),!$)return;H.classList.remove("press"),H.offsetWidth,H.classList.add("press"),J.classList.add("pressed"),setTimeout(()=>J.classList.remove("pressed"),260),await sJ(this.calm?40:170,Q)}rest(){this.wisp.classList.remove("there")}}var s9=290,P$=630.5,fX={light:[0.98,0.66,0.7],deep:[0.46,0.13,0.18]};class GW{constructor(J,Q){this.act=Q,this.local=(Z,K)=>[Z,K],this.calm=!1,this.wall=D$(s9,631,fX.light,fX.deep,23,2),this.wall.className="wall",this.body=B("div.screen"),this.wisp=B("i.wisp",{},n0("star")),this.bar=B("div.status",{},B("b"),B("span.gap"),B("i.bars",{},B("i"),B("i"),B("i"),B("i")),n0("wifi"),B("i.battery",{},B("i")));let $=()=>this.bar.firstChild.textContent=new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"});$(),setInterval($,5000),this.island=this.makeIsland(),this.makeFriday(J),this.chat=L$({small:!0}),this.screens={home:this.home(),friday:this.fridayEl,clock:this.clock(),weather:this.weather(),maps:this.maps(),wallet:this.wallet(),music:this.music(),settings:this.settings(),whatsapp:B("div.app.wa",{},this.chat.el)},this.el=B("div.ios",{},this.wall,this.body,this.bar,this.island,B("button.homebar",{"aria-label":"Home Screen",onclick:()=>this.open("home")}),this.wisp),this.body.append(...Object.values(this.screens));for(let Z of Object.values(this.screens))Z.hidden=!0;this.open("friday"),X8(()=>this.dress()),this.dress(),n8((Z)=>this.show(Z))}open(J){if(this.now===J)return this.screens[J];let Q=this.screens[this.now],$=this.screens[J];if(this.now=J,this.el.dataset.app=J,$.hidden=!1,Q){if(Q.hidden=!0,!this.calm)$.animate(J==="home"?[{opacity:0.2,transform:"scale(1.12)"},{opacity:1,transform:"none"}]:[{opacity:0,transform:"scale(.82)",borderRadius:"50px"},{opacity:1,transform:"none",borderRadius:"44px"}],{duration:340,easing:"cubic-bezier(.23,1,.32,1)"})}return this.show(NJ),$}makeFriday(J){this.canvas=B("canvas.sky"),this.sky=new _6(this.canvas,s9,631),this.head=B("h3"),this.sub=B("p"),this.said=B("div.said"),this.list=O$(),this.count=B("b.count"),this.ask=B("div.ask"),this.input=B("input",{placeholder:"Ask Friday","aria-label":"Ask Friday on the iPhone",autocomplete:"off"});let Q=B("div.chips",{"data-lenis-prevent":""},J.filter(($)=>$.chip).map(($)=>B("button",{onclick:()=>this.act.go($.id)},$.chip)),["Make it purple","What is 12 times 48?"].map(($)=>B("button",{onclick:()=>this.act.ask($,"phone")},$)));this.fridayEl=B("div.app.fri",{},this.canvas,B("button.big",{"aria-label":"The star on the iPhone",onclick:()=>this.sky.burst()}),B("div.head",{},this.head,this.sub),this.said,B("div.list",{},this.count,this.list.el),this.ask,Q,B("form.box",{onsubmit:($)=>{$.preventDefault();let Z=this.input.value.trim();if(Z)this.input.value="",this.act.ask(Z,"phone")}},n0("plus"),this.input,B("button.mic",{"aria-label":"Talk",onclick:()=>["work","hear","think"].includes(NJ.state)?this.act.stop():this.input.focus()},n0("mic"),n0("stop"))))}dress(){this.el.style.setProperty("--light",GJ(yJ[h0.theme].light)),s7(this.fridayEl,{glass:!1,night:!0});let J=this.sky;J.weather=q$(),J.sparks=h0.sparks,this.tint()}tint(){let J=NJ.state,Q=NJ.from==="phone"||J==="rest";this.sky.light=!Q?yJ[h0.theme].light:J==="asks"?K9.asks:J==="done"?K9.done:J==="stopped"?K9.stopped:yJ[h0.theme].light,this.sky.energy=Q?{hear:1,think:0.6,work:0.5}[J]??0.42:0.42}reply(J,Q=""){this.answer=[J,Q],this.show(NJ),this.sky.burst()}show(J){if(!this.screens)return;if(J.state!=="rest")this.answer=null;let Q=J.from==="phone"&&J.state!=="rest",$=Q&&J.lines.length>0&&!["hear","think"].includes(J.state),Z=Q&&J.state==="hear";if(this.fridayEl.dataset.state=Q?J.state:this.answer?"answer":"rest",this.fridayEl.classList.toggle("lists",$),this.head.textContent=this.answer?this.answer[0]:Z?J.said||"I'm listening":Q?J.state==="think"?"Thinking":"":i7(),this.sub.textContent=this.answer?this.answer[1]:Z?"Tap the star when you're done":Q?"":"Tap the star, or say “Hey Friday”",this.said.textContent=$||Q&&J.state==="think"?J.said:"",$)this.list.show(J),this.count.textContent=J.state==="done"||J.state==="stopped"?J.note:`Your Mac: ${Z7(J.lines)}`;let K=J.state==="asks"&&J.ask.on==="phone";if(K&&this.asked!==J.ask)this.ask.replaceChildren(B("b",{},J.ask.line),...o7(J.ask,this.act.answer));if(!K)this.ask.replaceChildren();if(this.asked=K?J.ask:null,this.ask.hidden=!K,this.sky.at=$?{x:s9/2,y:104,size:92}:Z?{x:s9/2,y:236,size:210}:{x:s9/2,y:232,size:176},this.sky.thin=$?0.38:1,this.tint(),Q&&J.state==="done"&&this.was!=="done")this.sky.burst();this.was=J.state,this.pulse(J)}makeIsland(){return this.iwords=B("span"),this.itrail=R$(),this.iside=B("b"),B("div.island",{},B("i.istar",{},n0("star")),this.iwords,this.iside,B("i.lens"))}pulse(J){let Q=this.now!=="friday"&&J.task?.on==="phone",$=["work","asks","think"].includes(J.state),Z=J.state==="done"||J.state==="stopped",K=this.sent||Q&&($||Z);this.island.dataset.wide=this.sent?"words":K?Z?"words":"small":"",this.island.dataset.tone=this.sent?"":J.state,this.iwords.textContent=this.sent??(Z&&Q?J.note:""),this.iside.textContent=!this.sent&&Q&&$?`${J.lines.filter((W)=>W.state==="done").length}/${J.lines.length}`:""}async passes(J,Q){this.sent=J,this.pulse(NJ);try{await sJ(this.calm?300:1500,Q)}finally{this.sent=null,this.pulse(NJ)}}home(){let J=(Q)=>B("button",{"aria-label":`${c9[Q]} on the iPhone`,onclick:()=>this.open(Q)},L9(Q),B("span",{},c9[Q]));return B("div.springboard",{},B("div.icons",{},["clock","weather","maps","wallet","music","settings"].map(J)),B("div.shelf",{},["friday","whatsapp"].map(J)))}app(J,Q,...$){return B("div.app."+J,{},B("h4",{},Q),$)}toggle(J,Q){let $=B("button.switch",{role:"switch","aria-label":Q,"aria-checked":String(J),onclick:()=>$.setAttribute("aria-checked",$.getAttribute("aria-checked")!=="true")},B("i"));return $}clock(){let J=B("div.list");return this.alarms=J,this.alarm=(Q,$,Z,K)=>{let W=B("div.alarm",{"data-t":Q},B("span",{},B("b",{},Q),B("small",{},$)),this.toggle(Z,`Alarm at ${Q}`));if(J.append(W),K)W.classList.add("new");return W},this.app("clock","Alarms",J)}weather(){let J=B("div.list");return this.cities=J,this.city=(Q,$,Z,K,W)=>{let H=B("div.city",{"data-tone":K},B("span",{},B("b",{},Q),B("small",{},Z)),B("em",{},$));if(J.prepend(H),W)H.classList.add("new");return H},this.app("weather","Weather",J)}maps(){return this.save=B("button.save",{onclick:()=>this.offline()},B("i"),B("span",{},"Save this map")),this.map=B("div.map",{html:'<svg viewBox="0 0 290 631" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="290" height="631" fill="#e8e5da"/><path d="M0 0h130v150L40 200 0 160Z" fill="#cfe3bd"/><path d="M210 430h80v120l-60 30-50-60Z" fill="#cfe3bd"/><g stroke="#fff" fill="none"><path d="M-10 120 300 40M-10 250 300 170M-10 460 300 520M40-10 110 640M170-10 210 640M250-10 220 640" stroke-width="7"/><path d="M-10 180 300 100M-10 540 300 600M80-10 150 640M-10 60 300-20M130-10 180 640M-10 400 300 450" stroke-width="3"/></g><path d="M-20 390C60 400 70 300 140 290s90 60 170 10" stroke="#9cc9f0" stroke-width="30" fill="none"/><g stroke="#f6d27a" stroke-width="6" fill="none"><path d="M-10 330C90 330 120 220 300 230"/></g><g font-family="-apple-system, Inter, sans-serif" font-size="11" fill="#5a6270"><text x="24" y="100">Montmartre</text><text x="176" y="370">Le Marais</text><text x="26" y="452">Saint-Germain</text></g><text x="112" y="322" font-size="10" font-style="italic" fill="#4d85b8" transform="rotate(-24 112 322)">La Seine</text><text x="116" y="250" font-size="22" font-weight="700" fill="#2b313c" font-family="-apple-system, Inter, sans-serif">Paris</text></svg>'}),B("div.app.maps",{},this.map,B("div.find",{},n0("search"),"Paris"),this.save)}async offline(J){this.save.dataset.state="going";let Q=this.save.lastChild;for(let $=0;$<=10;$++)this.save.style.setProperty("--much",$/10),Q.textContent=`Saving, ${$*21} of 210 MB`,await sJ(this.calm?20:95,J);return this.save.dataset.state="done",Q.textContent="Paris is saved. It works offline",this.save}wallet(){let J=B("div.pass",{},B("div",{},B("small",{},"Blue Air"),B("small",{},"3 March")),B("div.way",{},B("b",{},"HOME"),n0("plane"),B("b",{},"CDG")),B("div",{},B("span",{},B("small",{},"Leaves"),"9:40"),B("span",{},B("small",{},"Gate"),"B22"),B("span",{},B("small",{},"Seat"),"14A")),B("i.stripes"));return this.pass=J,this.app("wallet","Wallet",B("div.stack",{},J,B("div.pass.old",{},B("div",{},B("small",{},"Library card")))))}music(){return this.get=B("button.save",{onclick:()=>this.load()},B("i"),B("span",{},"Download")),this.app("music","Long flight",B("p",{},"42 songs, 2 h 51 min"),this.get,B("div.songs",{},["Slow river","Window seat","Paper moon","North, then east","Blue hour","Before we land"].map((J,Q)=>B("div",{},B("em",{},Q+1),B("span",{},J),B("i",{},n0("check"))))))}async load(J){let Q=[...this.screens.music.querySelectorAll(".songs div")],$=this.get.lastChild;this.get.dataset.state="going";for(let Z=0;Z<=42;Z+=3)this.get.style.setProperty("--much",Z/42),$.textContent=`${Z} of 42`,Q[Math.floor(Z/7)]?.classList.add("have"),await sJ(this.calm?15:70,J);return this.get.dataset.state="done",$.textContent="All 42 are here",this.get}settings(){let J=(Q,$,Z,K)=>{let W=this.toggle(K,$+" on the iPhone");return(this.sw??={})[Q]=W,B("div.row",{},B("span",{},B("b",{},$),Z?B("small",{},Z):null),W)};return this.app("settings","Settings",B("div.card",{},J("wifi","Wi-Fi","Home",!0),J("roam","Data roaming","It can cost money abroad",!1)),B("div.card",{},J("sleep","Sleep focus","From 22:00 to 5:30",!1),J("power","Low Power Mode",null,!1)))}flip(J,Q=!0){return this.sw[J].setAttribute("aria-checked",String(Q)),this.sw[J]}reset(){this.alarms.replaceChildren(),this.alarm("7:00","Weekdays",!0),this.alarm("8:30","Weekend",!1),this.cities.replaceChildren(),this.city("Oslo","-3°","Snow","snow"),this.city("Lisbon","17°","Clear","sun");for(let[J,Q]of[[this.save,"Save this map"],[this.get,"Download"]])J.removeAttribute("data-state"),J.style.setProperty("--much",0),J.lastChild.textContent=Q;this.pass.classList.remove("in");for(let J of this.screens.music.querySelectorAll(".have"))J.classList.remove("have");for(let J of["roam","sleep","power"])this.flip(J,!1);this.chat.reset()}async touch(J,Q){if(!J)return;let $=J.getBoundingClientRect(),[Z,K]=this.local($.left+$.width/2,$.top+$.height/2),W=this.wisp;W.style.setProperty("--x",Z+"px"),W.style.setProperty("--y",K+"px"),W.classList.add("there"),await sJ(this.calm?60:380,Q),W.classList.remove("press"),W.offsetWidth,W.classList.add("press"),await sJ(this.calm?40:170,Q)}rest(){this.wisp.classList.remove("there")}}var i9=(J)=>document.querySelector(J),yX=new URLSearchParams(location.search),iJ=i9(".stage"),dX=i9(".first"),oq=matchMedia("(prefers-reduced-motion: reduce)"),D0={near:0,want:0,focus:0,eye:0,lean:[0,0],aim:[0,0],lid:1,turn:1,star:null,calm:oq.matches,shown:!1},Y9=new HW,_$={async go(J){if(!J){W9({state:"rest",task:null,lines:[],at:-1,ask:null}),y9.tidy(),x9.reset(),x9.open("friday");return}await MW(),Y9.run(J)},async ask(J,Q){Y9.ask_(J,Q)},stop:()=>Y9.stop(),answer:(J)=>Y9.answer(J),async connect(J){if(J)await cX("phone","mac").catch(()=>{}),y9.friday.sky.burst();AJ("link",J)}},y9=new YW(a7,_$),x9=new GW(a7,_$);x9.reset();Y9.meet(y9,x9);var B9={mac:{el:B("div.lay.on-mac",{"aria-label":"Friday on a Mac. You can use it.",role:"group"},y9.el),w:G8,h:A6},phone:{el:B("div.lay.on-phone",{"aria-label":"Friday on an iPhone. You can use it.",role:"group"},x9.el),w:s9,h:P$}};for(let J of Object.values(B9))J.el.style.width=J.w+"px",J.el.style.height=J.h+"px";i9(".screens").append(B9.mac.el,B9.phone.el);for(let[J,Q]of[[y9,B9.mac],[x9,B9.phone]])J.local=($,Z)=>{if(!Q.map)return[0,0];let K=iJ.getBoundingClientRect();return Q.map.from($-K.left,Z-K.top)};var aq={trip:["mac","mac"],week:["iphone","mac"],pack:["mac","iphone"],again:["mac","mac"]},EW={mac:'<svg viewBox="0 0 26 18" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4.5" y="1.5" width="17" height="11.5" rx="1.8"/><path d="M1.5 16h23" stroke-linecap="round"/></svg>',iphone:'<svg viewBox="0 0 12 18" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="1.2" width="8" height="15.6" rx="2.2"/></svg>'},RW=i9(".tasks"),uX=i9(".truth"),xX=i9(".said");RW.append(...a7.map((J)=>{let[Q,$]=aq[J.id];return B("button",{"data-id":J.id,"aria-pressed":"false",onclick:()=>NJ.task?.id===J.id&&Y9.busy?Y9.stop():_$.go(J.id)},B("i.way",{html:Q===$?EW[Q]:EW[Q]+'<svg class="to" viewBox="0 0 14 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 5h11M8.500 1.500 12 5 8.500 8.500"/></svg>'+EW[$]}),B("span",{},B("b",{},J.tab),B("small",{},J.about)))}));var rq=uX.textContent,C$=B("div.more",{hidden:!0});RW.after(C$);n8((J)=>{for(let $ of RW.children){let Z=$.dataset.id===J.task?.id&&J.state!=="rest";$.setAttribute("aria-pressed",String(Z)),$.style.setProperty("--much",Z&&J.lines.length?J.lines.filter((K)=>K.state==="done").length/J.lines.length:0)}uX.textContent=J.task&&J.state!=="rest"?`${J.task.truth}. Everything here is made up.`:rq,tq(J);let Q=J.state==="asks"?J.ask.line:["done","stopped"].includes(J.state)?J.note:"";if(xX.textContent!==Q)xX.textContent=Q});var bX=null;function tq(J){let Q=J.task,$=J.state==="asks"?J.ask.on:Q&&["hear","think"].includes(J.state)?Q.from:Q&&J.state==="work"?Q.on:Q&&["done","stopped"].includes(J.state)?Q.id==="week"?"phone":Q.on:null;if($)D0.eye=$==="phone"?1:0;let Z=J.lines[J.at],K=J.state==="asks"&&J.ask.on==="mac";if(C$.hidden=!Q||J.state==="rest"||!(Z||J.said),K){if(bX!==J.ask)C$.replaceChildren(B("b",{},J.ask.line),...o7(J.ask,(W)=>Y9.answer(W)))}else C$.replaceChildren(B("b",{},J.state==="work"&&Z?Z.words:J.state==="asks"?J.ask.line:["done","stopped"].includes(J.state)?J.note:J.said),B("small",{},J.lines.length?Z7(J.lines):""));bX=K?J.ask:null}var qW=D0.calm?null:new xW({lerp:0.11}),lX=()=>innerHeight*0.92;async function MW(){if(D0.calm||D0.near>0.9)return;let J=dX.offsetTop+lX()*1.04;if(qW)qW.scrollTo(J,{duration:1.25,easing:(Q)=>1-(1-Q)**4});else scrollTo(0,J);await sJ(620)}i9("#try").onclick=(J)=>{J.preventDefault(),MW()};addEventListener("scroll",()=>{D0.want=D0.calm?0:n7((scrollY-dX.offsetTop)/lX())},{passive:!0});iJ.addEventListener("pointermove",(J)=>{if(J.pointerType==="touch")return;let Q=J.target.closest(".lay");D0.aim=Q?D0.aim:[J.clientX/innerWidth*2-1,J.clientY/innerHeight*2-1]});for(let[J,Q]of Object.entries(B9))Q.el.addEventListener("pointerdown",()=>{D0.eye=J==="phone"?1:0},!0);var hX=0;addEventListener("keydown",(J)=>{if(J.key!=="Escape"||!Y9.busy)return;if(J.timeStamp-hX<700)Y9.stop();hX=J.timeStamp});document.addEventListener("focusin",(J)=>{if(J.target.closest(".lay")&&D0.want<0.5&&J.target.matches(":focus-visible")&&!J.target.matches("input"))MW()});var f9=i9("#star"),_J=f9.getContext("2d"),eq=new Path2D($7),e7=[],gX=(J)=>J==="mac"?B9.mac.map.to(...h0.barAt==="top"?[430,44]:[404,500]):B9.phone.map.to(s9/2,23);async function cX(J,Q,$){if(D0.calm||!B9.mac.map)return sJ(150,$);let Z=780,K=performance.now();D0.star={from:J,to:Q,start:K,long:Z};try{await sJ(Z,$)}finally{D0.star=null}(Q==="mac"?y9.pill.sky:x9.sky).burst()}Y9.fly=cX;Y9.calm=D0.calm;y9.calm=x9.calm=D0.calm;function J1(J,Q){let $=D0.star;if(!$&&!e7.length){if(f9.used)_J.setTransform(1,0,0,1,0,0),_J.clearRect(0,0,f9.width,f9.height),f9.used=!1;return null}f9.used=!0;let Z=f9.dots;_J.setTransform(Z,0,0,Z,0,0),_J.clearRect(0,0,iJ.clientWidth,iJ.clientHeight),_J.globalCompositeOperation="lighter";let K=yJ[h0.theme].light,W=(U)=>`rgb(${K.map((X)=>Math.round(X*255)).join(" ")} / ${U})`,H=null;if($){let U=n7((J-$.start)/$.long),X=U<0.5?4*U**3:1-(2-2*U)**3/2,Y=gX($.from),E=gX($.to),N=Math.min(Y[1],E[1])-Math.abs(Y[0]-E[0])*0.16,G=[(Y[0]+E[0])/2,N-30],F=(O)=>(1-X)**2*Y[O]+2*X*(1-X)*G[O]+X*X*E[O];H=[F(0),F(1)];let q=Math.sin(Math.PI*U),M=16+26*q;for(let O=0;O<3;O++)e7.push({x:H[0]+(Math.random()-0.5)*7,y:H[1]+(Math.random()-0.5)*7,vx:(Math.random()-0.5)*34,vy:(Math.random()-0.3)*40,life:1,size:0.6+Math.random()*1.7});let D=_J.createRadialGradient(...H,0,...H,M*3.6);D.addColorStop(0,W(0.62)),D.addColorStop(0.25,W(0.2)),D.addColorStop(1,W(0)),_J.fillStyle=D,_J.beginPath(),_J.arc(...H,M*3.6,0,7),_J.fill(),_J.save(),_J.translate(...H),_J.rotate(q*0.5),_J.scale(M/17,M/17),_J.translate(-17,-17),_J.fillStyle="#fff",_J.shadowColor=W(1),_J.shadowBlur=14*Z,_J.fill(eq),_J.restore(),H={x:H[0],y:H[1],much:0.35+0.65*q}}for(let U=e7.length-1;U>=0;U--){let X=e7[U];if(X.life-=Q*1.5,X.life<=0){e7.splice(U,1);continue}X.x+=X.vx*Q,X.y+=X.vy*Q,X.vy+=46*Q,_J.fillStyle=W(X.life*0.9),_J.beginPath(),_J.arc(X.x,X.y,X.size*X.life,0,7),_J.fill()}return H}var JQ;Y9.sound=(J)=>{if(!h0.sounds)return;JQ??=new AudioContext;let Q=JQ.currentTime;({hear:[660],asks:[520,780],done:[620,930],stopped:[420]})[J].forEach(($,Z)=>{let K=JQ.createOscillator(),W=JQ.createGain();K.frequency.value=$,W.gain.setValueAtTime(0,Q+Z*0.11),W.gain.linearRampToValueAtTime(0.055,Q+Z*0.11+0.015),W.gain.exponentialRampToValueAtTime(0.0001,Q+Z*0.11+0.42),K.connect(W).connect(JQ.destination),K.start(Q+Z*0.11),K.stop(Q+Z*0.11+0.5)})};var X9=null,DW=performance.now(),OW="",NW=0,nX=!0,i8=new c0(...yJ[h0.theme].light),K7=new c0,sX=()=>{let J=yJ[h0.theme].light.map((Q)=>Math.round(Q*255)).join(" ");document.documentElement.style.setProperty("--light",J)};X8(sX);sX();new IntersectionObserver((J)=>{nX=J.at(-1).isIntersecting}).observe(iJ);function Q1(J){let Q=Math.min(0.05,(J-DW)/1000);if(DW=J,!nX)return;let $=1-Math.exp(-Q*5);if(D0.near+=(D0.want-D0.near)*(1-Math.exp(-Q*14)),Math.abs(D0.want-D0.near)<0.0004)D0.near=D0.want;if(D0.focus+=(D0.eye-D0.focus)*(1-Math.exp(-Q*5)),Math.abs(D0.eye-D0.focus)<0.0008)D0.focus=D0.eye;for(let U of[0,1])if(D0.lean[U]+=((D0.calm?0:D0.aim[U])-D0.lean[U])*$,Math.abs(D0.aim[U]-D0.lean[U])<0.002)D0.lean[U]=D0.aim[U];if(D0.open!==void 0){let U=(J-D0.open)/1000;if(D0.lid=P6(C6(U,0.15,1.55)),D0.turn=0.5+0.5*P6(C6(U,0.95,2.35)),B9.mac.el.style.opacity=C6(U,1.15,1.6),B9.phone.el.style.opacity=C6(U,2.1,2.5),U>2.6)D0.open=void 0,D0.lid=D0.turn=1,iJ.classList.add("ready"),y9.friday.sky.burst(),x9.sky.burst()}let Z=J1(J,Q),K=NJ.state==="asks"?K9.asks:NJ.state==="done"?K9.done:NJ.state==="stopped"?K9.stopped:yJ[h0.theme].light;if(K7.setRGB(...K),i8.lerp(K7,1-Math.exp(-Q*4)),Math.abs(i8.r-K7.r)+Math.abs(i8.g-K7.g)+Math.abs(i8.b-K7.b)<0.004)i8.copy(K7);let W=1-P6(C6(D0.near,0.06,0.5));if(W!==D0.words)D0.words=W,iJ.style.setProperty("--words",W),i9(".words").inert=W<0.1,iJ.classList.toggle("close",D0.near>0.6);if(X9){let U=[D0.near.toFixed(4),X9.tall?D0.focus.toFixed(4):0,D0.free,D0.lean.map((X)=>X.toFixed(3)),D0.lid,D0.turn,i8.getHexString(),l9(),X9.w,X9.h,X9.shade>0?J:0,Z?J:0].join();if(U!==OW){OW=U,NW=0,X9.light.copy(i8);let X=X9.look({near:D0.near,focus:P6(D0.focus),free:[D0.head,D0.free],lean:D0.lean,lid:D0.lid,turn:D0.turn,night:l9()?1:0.8,star:Z&&{at:X9.under(Z.x,Z.y),much:Z.much,light:i8}});X9.draw(),iX(X)}else NW+=Q}let H=NW<0.12;if(H!==D0.moves){D0.moves=H;for(let U of Object.values(B9))U.el.style.willChange=H?"transform":"auto"}if(y9.wins.friday.open)y9.friday.sky.draw(Q);if(NJ.state!=="rest")y9.pill.sky.draw(Q);if(x9.now==="friday")x9.sky.draw(Q)}function iX(J){for(let[Q,$]of Object.entries(B9)){let Z=zX(J[Q]);if($.el.classList.toggle("there",Z),!Z)continue;$.map=IX($.w,$.h,J[Q]),$.el.style.transform=BX($.w,$.h,J[Q])}}function $1(){let J=iJ.clientWidth,Q=J/iJ.clientHeight<1.05,$=Q?(J-40)/G8:Math.min(J*0.6/G8,iJ.clientHeight*0.62/A6),Z=Q?20:J-$*G8-J*0.035-60,K=Q?iJ.clientHeight*0.46:iJ.clientHeight*0.17,W=$*(Q?0.62:0.82),H=Math.min(J-W*s9-16,Z+$*G8-W*s9*0.42),U=K+$*A6-W*P$+(Q?40:46),X=(Y,E,N,G)=>[[Y,E],[Y+N,E],[Y+N,E+G],[Y,E+G]];iX({mac:X(Z,K,$*G8,$*A6),phone:X(H,U,W*s9,W*P$)})}var FW=i9(".panel");new ResizeObserver(()=>{D0.free=Math.round(iJ.clientHeight-FW.parentNode.offsetTop-FW.offsetTop)+6,D0.head=68}).observe(FW);function pX(){if(innerWidth<600&&!Y9.busy&&!D0.met)D0.met=!0,D0.eye=D0.focus=1;if(f9.dots=Math.min(2,devicePixelRatio||1),f9.width=iJ.clientWidth*f9.dots,f9.height=iJ.clientHeight*f9.dots,X9)X9.resize(),OW="";else $1();dispatchEvent(new Event("scroll"))}var mX=(J)=>new Promise((Q,$)=>new rQ().load(J,Q,void 0,$));async function Z1(){try{if(yX.has("flat"))throw 0;let[Q,$]=await Promise.all([mX("assets/wood.webp"),mX("assets/plaster.webp")]);X9=new $W(i9("#room"),iJ,{wood:Q,plaster:$})}catch(Q){X9=null,document.documentElement.classList.add("flat")}if(addEventListener("resize",pX),pX(),D0.near=D0.want,document.documentElement.classList.add("lit"),document.documentElement.classList.toggle("still",D0.calm),X9&&!D0.calm&&!yX.has("fast")&&D0.want<0.3)D0.open=performance.now()+120,D0.lid=0,D0.turn=0.5;else iJ.classList.add("ready");let J=(Q)=>{qW?.raf(Q),Q1(Q),requestAnimationFrame(J)};DW=performance.now(),requestAnimationFrame(J)}window.friday={page:D0,runner:Y9,mac:y9,phone:x9,job:NJ,act:_$,settings:h0,set:AJ,get stage(){return X9}};Z1();
