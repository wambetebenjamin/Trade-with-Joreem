(() => {
  const active = new Map();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const vertexSource = `
    attribute vec2 a_position;
    void main(){ gl_Position=vec4(a_position,0.0,1.0); }
  `;
  const fragmentSource = `
    precision mediump float;
    uniform vec2 u_resolution;
    uniform vec2 u_pointer;
    uniform float u_time;
    float line(float value,float width){return 1.0-smoothstep(width,width*2.0,abs(value));}
    void main(){
      vec2 uv=gl_FragCoord.xy/u_resolution;
      float aspect=u_resolution.x/u_resolution.y;
      vec2 p=(uv-.5)*vec2(aspect,1.0);
      vec3 color=vec3(0.0);
      float alpha=0.0;
      float gx=1.0-smoothstep(0.0,.014,abs(fract(uv.x*8.0)-.5));
      float gy=1.0-smoothstep(0.0,.014,abs(fract(uv.y*6.0)-.5));
      alpha=max(gx,gy)*.10;
      for(int i=0;i<17;i++){
        float n=float(i);
        float x=(-.78+n*.097)*aspect+u_pointer.x*.13;
        float drift=sin(n*1.71+u_time*.34)*.055+cos(n*.57+u_time*.19)*.08+u_pointer.y*.10;
        float mid=-.07+drift;
        float spread=.13+abs(sin(n*2.31+u_time*.21))*.17;
        float low=mid-spread*.55;
        float high=mid+spread*.55;
        float wick=line(p.x-x,aspect*.0024)*step(low,p.y)*step(p.y,high);
        float openY=mid+sin(n*3.1)*spread*.24;
        float closeY=mid+cos(n*2.2+u_time*.12)*spread*.30;
        float bodyLow=min(openY,closeY);
        float bodyHigh=max(openY,closeY);
        float body=line(p.x-x,aspect*.017)*step(bodyLow,p.y)*step(p.y,bodyHigh);
        float up=step(openY,closeY);
        vec3 candle=mix(vec3(1.0,.37,.12),vec3(.20,.85,.69),up);
        float strength=clamp(body+wick*.28,0.0,1.0);
        color=mix(color,candle,strength);
        alpha=max(alpha,strength*.90);
      }
      float traceY=.27*sin(p.x*4.2+u_time*.24)+.11*cos(p.x*8.4-u_time*.17)-.08;
      float trace=line(p.y-traceY,.009)*.2;
      color=mix(color,vec3(1.0,.48,.19),trace);
      alpha=max(alpha,trace);
      gl_FragColor=vec4(color,alpha);
    }
  `;

  function createShader(gl, type, source) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function enhance(root) {
    if (active.has(root)) return;
    const paths = (root.dataset.images || '').split(',').map(path => path.trim()).filter(Boolean);
    if (!paths.length) return;

    const stack = document.createElement('div');
    stack.className = 'hero-photo-stack';
    stack.setAttribute('aria-hidden', 'true');
    const slides = paths.map((path, index) => {
      const image = document.createElement('img');
      image.className = `hero-photo${index === 0 ? ' is-active' : ''}`;
      image.src = path;
      image.alt = '';
      image.decoding = 'async';
      image.fetchPriority = index === 0 ? 'high' : 'low';
      image.setAttribute('aria-hidden', 'true');
      stack.append(image);
      return image;
    });
    const canvas = document.createElement('canvas');
    canvas.className = 'hero-market-webgl';
    canvas.setAttribute('aria-hidden', 'true');
    const caption = document.createElement('span');
    caption.className = 'hero-visual-caption';
    caption.textContent = 'Illustrative market graphics · not live data';
    root.append(stack, canvas, caption);

    let index = 0;
    let timer = 0;
    let raf = 0;
    let resizeObserver;
    let intersectionObserver;
    let gl;
    let program;
    let buffer;
    let start = performance.now();
    let pointerX = 0;
    let pointerY = 0;
    let inView = true;
    let disposed = false;

    const nextSlide = () => {
      if (disposed || slides.length < 2 || reducedMotion.matches) return;
      slides[index].classList.remove('is-active');
      index = (index + 1) % slides.length;
      slides[index].classList.add('is-active');
    };
    const resize = () => {
      if (!gl) return;
      const rect = root.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(2, Math.round(rect.width * dpr));
      const height = Math.max(2, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };
    const draw = now => {
      if (disposed || !gl || !program || !inView) return;
      resize();
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      const position = gl.getAttribLocation(program, 'a_position');
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      const resolution = gl.getUniformLocation(program, 'u_resolution');
      const time = gl.getUniformLocation(program, 'u_time');
      const pointer = gl.getUniformLocation(program, 'u_pointer');
      if (resolution) gl.uniform2f(resolution, canvas.width, canvas.height);
      if (time) gl.uniform1f(time, reducedMotion.matches ? 0 : (now - start) / 1000);
      if (pointer) gl.uniform2f(pointer, pointerX, pointerY);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reducedMotion.matches) raf = requestAnimationFrame(draw);
    };
    const onPointer = event => {
      const rect = root.getBoundingClientRect();
      pointerX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - .5) * 2));
      pointerY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - .5) * 2));
    };
    const onMotionChange = () => {
      window.clearInterval(timer);
      cancelAnimationFrame(raf);
      if (!reducedMotion.matches) {
        timer = window.setInterval(nextSlide, Number(root.dataset.interval) || 5600);
        start = performance.now();
        raf = requestAnimationFrame(draw);
      } else {
        draw(performance.now());
      }
    };
    const onVisibility = () => {
      inView = !document.hidden;
      if (inView && !reducedMotion.matches) raf = requestAnimationFrame(draw);
      else cancelAnimationFrame(raf);
    };

    try {
      gl = canvas.getContext('webgl', {alpha: true, antialias: true, powerPreference: 'low-power'});
      if (gl) {
        const vertex = createShader(gl, gl.VERTEX_SHADER, vertexSource);
        const fragment = createShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
        if (vertex && fragment) {
          program = gl.createProgram();
          gl.attachShader(program, vertex);
          gl.attachShader(program, fragment);
          gl.linkProgram(program);
          if (!gl.getProgramParameter(program, gl.LINK_STATUS)) program = null;
          if (program) {
            buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
            gl.clearColor(0, 0, 0, 0);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
            resize();
          }
        }
      }
    } catch (_) {
      gl = null;
    }

    if (slides.length > 1 && !reducedMotion.matches) timer = window.setInterval(nextSlide, Number(root.dataset.interval) || 5600);
    root.addEventListener('pointermove', onPointer, {passive: true});
    document.addEventListener('visibilitychange', onVisibility);
    reducedMotion.addEventListener?.('change', onMotionChange);
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(root);
    }
    if ('IntersectionObserver' in window) {
      intersectionObserver = new IntersectionObserver(entries => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) raf = requestAnimationFrame(draw);
        else cancelAnimationFrame(raf);
      }, {threshold: 0.01});
      intersectionObserver.observe(root);
    }
    if (gl && !intersectionObserver) raf = requestAnimationFrame(draw);

    active.set(root, () => {
      disposed = true;
      window.clearInterval(timer);
      cancelAnimationFrame(raf);
      root.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
      reducedMotion.removeEventListener?.('change', onMotionChange);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      if (gl && program) gl.deleteProgram(program);
      if (gl && buffer) gl.deleteBuffer(buffer);
      active.delete(root);
    });
  }

  const revealSelector = '.learning-visual,.pathway-card,.course-topic,.principle-card,.pdf-resource,.resource-cover,.mentorship-step,.legal-block,.about-profile-photo,.about-profile-copy,.risk-alert';
  const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, {threshold: .12, rootMargin: '0px 0px -24px 0px'}) : null;
  const scanReveal = () => document.querySelectorAll(revealSelector).forEach(node => {
    if (node.dataset.revealReady) return;
    node.dataset.revealReady = 'true';
    if (reducedMotion.matches || !revealObserver) node.classList.add('is-visible');
    else revealObserver.observe(node);
  });
  const scan = () => document.querySelectorAll('.hero-visual[data-images]').forEach(enhance);
  scan();
  scanReveal();
  const observer = new MutationObserver(() => {
    scan();
    scanReveal();
    for (const [node, dispose] of active) if (!node.isConnected) dispose();
  });
  observer.observe(document.documentElement, {childList: true, subtree: true});
})();
