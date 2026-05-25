import React, { useEffect, useRef } from 'react';

const VERTEX_SHADER_SOURCE = `
  attribute vec2 position;
  varying vec2 v_uv;
  void main() {
    v_uv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_SOURCE = `
  precision highp float;
  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;

  float sdSphere(vec3 p, float r) {
    return length(p) - r;
  }

  float sdTorus(vec3 p, vec2 t) {
    vec2 q = vec2(length(p.xz)-t.x,p.y);
    return length(q)-t.y;
  }

  mat3 rotateY(float theta) {
    float c = cos(theta);
    float s = sin(theta);
    return mat3(
      c, 0.0, -s,
      0.0, 1.0, 0.0,
      s, 0.0, c
    );
  }

  mat3 rotateX(float theta) {
    float c = cos(theta);
    float s = sin(theta);
    return mat3(
      1.0, 0.0, 0.0,
      0.0, c, s,
      0.0, -s, c
    );
  }

  float map(vec3 p, out float isFeature, out float featureGlow) {
    isFeature = 0.0;
    featureGlow = 0.0;

    mat3 rot = rotateY(u_mouse.x * 0.7) * rotateX(-u_mouse.y * 0.7);
    vec3 rp = rot * p;

    // Jelly ripple noise wave
    float wave = sin(rp.x * 2.5 + u_time * 1.2) * cos(rp.y * 2.5 + u_time * 1.2) * 0.05;
    float sphere = sdSphere(rp, 1.2 + wave);

    // Eyes
    vec3 eyeLPos = vec3(-0.35, 0.3, 1.0);
    vec3 eyeRPos = vec3(0.35, 0.3, 1.0);
    float eyeL = sdSphere(rp - eyeLPos, 0.14);
    float eyeR = sdSphere(rp - eyeRPos, 0.14);
    float eyes = min(eyeL, eyeR);

    // Torus arc smile
    vec3 mouthPos = rp - vec3(0.0, -0.15, 0.95);
    mouthPos = rotateX(0.35) * mouthPos;
    float mouth = sdTorus(mouthPos.xzy, vec2(0.32, 0.05));
    if (mouthPos.y > 0.0) {
      mouth = max(mouth, mouthPos.y);
    }

    float features = min(eyes, mouth);
    float finalDist = max(sphere, -features);

    if (features < 0.08) {
      isFeature = 1.0;
      featureGlow = smoothstep(0.08, -0.02, features);
    }

    return finalDist;
  }

  vec3 calcNormal(vec3 p) {
    float dummy1, dummy2;
    vec2 e = vec2(0.001, 0.0);
    return normalize(vec3(
      map(p + e.xyy, dummy1, dummy2) - map(p - e.xyy, dummy1, dummy2),
      map(p + e.yxy, dummy1, dummy2) - map(p - e.yxy, dummy1, dummy2),
      map(p + e.yyx, dummy1, dummy2) - map(p - e.yyx, dummy1, dummy2)
    ));
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);

    vec3 ro = vec3(0.0, 0.0, 3.5);
    vec3 rd = normalize(vec3(uv, -1.8));

    float t = 0.0;
    float maxT = 6.0;
    bool hit = false;
    vec3 p;
    float isFeature = 0.0;
    float featureGlow = 0.0;

    for (int i = 0; i < 70; i++) {
      p = ro + rd * t;
      float d = map(p, isFeature, featureGlow);
      if (d < 0.001) {
        hit = true;
        break;
      }
      t += d;
      if (t > maxT) break;
    }

    vec3 color = vec3(0.0);

    if (hit) {
      vec3 n = calcNormal(p);
      vec3 lightDir = normalize(vec3(1.5, 2.0, 2.5));

      float diff = max(dot(n, lightDir), 0.0);
      vec3 viewDir = normalize(ro - p);
      vec3 reflectDir = reflect(-lightDir, n);
      float spec = pow(max(dot(viewDir, reflectDir), 0.0), 30.0);
      float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0);

      // Gradient color (green cyan glossy)
      float colorShift = dot(n, vec3(0.0, 1.0, 0.0)) * 0.5 + 0.5;
      vec3 baseColor = mix(vec3(0.0, 1.0, 0.35), vec3(0.0, 0.9, 1.0), colorShift);

      color = baseColor * (diff * 0.6 + 0.3);
      color += vec3(0.8, 1.0, 0.95) * spec * 0.8;
      color += mix(vec3(0.0, 1.0, 0.5), vec3(0.0, 0.7, 1.0), fresnel) * fresnel * 0.6;

      if (isFeature > 0.5) {
        vec3 glowColor = vec3(0.0, 1.0, 0.8);
        color = mix(color, glowColor * 1.5, featureGlow);
      }
    }

    gl_FragColor = vec4(color, hit ? 1.0 : 0.0);
  }
`;

function Interactive3DOrb() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl');
    if (!gl) {
      console.error('WebGL not supported');
      return;
    }

    // Set transparency
    gl.clearColor(0, 0, 0, 0);

    // Helpers to compile shaders
    const createShader = (gl, type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compilation error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program linking error:', gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Set up full screen quad
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    const positions = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const positionLoc = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const resolutionLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');

    // Mouse coordinates tracking
    let targetMouse = { x: 0, y: 0 };
    let easedMouse = { x: 0, y: 0 };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      // Normalize to -1 to 1
      targetMouse.x = (x / rect.width) * 2 - 1;
      targetMouse.y = -(y / rect.height) * 2 + 1; // Invert Y for WebGL
    };

    const handleMouseLeave = () => {
      // Return to center when mouse leaves
      targetMouse.x = 0;
      targetMouse.y = 0;
    };

    window.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Handle resizing
    const resize = () => {
      const width = canvas.parentElement.clientWidth;
      const height = canvas.parentElement.clientHeight || 500;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);

    // Loop
    let animationFrameId;
    let startTime = performance.now();

    const render = () => {
      const time = (performance.now() - startTime) / 1000;

      // Smooth mouse easing interpolation (inertia)
      easedMouse.x += (targetMouse.x - easedMouse.x) * 0.08;
      easedMouse.y += (targetMouse.y - easedMouse.y) * 0.08;

      gl.clear(gl.COLOR_BUFFER_BIT);

      // Pass uniforms
      gl.uniform2f(resolutionLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, time);
      gl.uniform2f(mouseLoc, easedMouse.x, easedMouse.y);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', resize);
      gl.deleteProgram(program);
      gl.deleteBuffer(positionBuffer);
    };
  }, []);

  return (
    <div style={{ width: '100%', height: '100%', minHeight: '380px', position: 'relative' }}>
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
    </div>
  );
}

export default Interactive3DOrb;
