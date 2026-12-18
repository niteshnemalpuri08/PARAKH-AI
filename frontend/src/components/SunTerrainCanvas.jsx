import { useEffect, useRef } from 'react'

const DEG = Math.PI / 180

function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  return [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16) / 255)
}

function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value
}

/**
 * WebGL banded sun-orange horizon and flying 3D wireframe terrain backdrop.
 */
export default function SunTerrainCanvas({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', { antialias: true, alpha: false, depth: true })
    if (!gl) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const DEPTH = 60
    const HALF_X = 64
    const BACK = 10
    const FOG_NEAR = 14
    const FOG_FAR = 46
    const FLIGHT = 4
    const EYE = 1.7
    const RIDGE = 4.2
    const VALLEY = 3
    const FOV = 58 * DEG
    const SUN_ELEV = 0.02
    const SUN_R = 0.22
    const BASE_PITCH = 6.5 * DEG
    const STEER_YAW = 11 * DEG
    const STEER_LIFT = 0.8
    const ROWS = 110

    const bg = hexToRgb('#05060d')
    const line = hexToRgb('#b12b00')
    const accent = hexToRgb('#ff3c00')

    const f1 = (n) => n.toFixed(1)

    const terrainVert = `precision highp float;
      attribute vec3 aP;
      uniform float uCamZ;
      uniform vec3 uCam;
      uniform vec3 uR0;
      uniform vec3 uR1;
      uniform vec3 uR2;
      uniform vec4 uProj;
      uniform float uAmp;
      uniform vec2 uNudge;
      varying float vFog;
      varying float vDist;
      float hash(vec2 c) { return fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453); }
      float vnoise(vec2 p, float period) {
        vec2 i = floor(p);
        vec2 f = p - i;
        vec2 u = f * f * (3.0 - 2.0 * f);
        float z0 = mod(i.y, period);
        float z1 = mod(i.y + 1.0, period);
        float a = hash(vec2(i.x, z0));
        float b = hash(vec2(i.x + 1.0, z0));
        float c = hash(vec2(i.x, z1));
        float d = hash(vec2(i.x + 1.0, z1));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }
      float height(float x, float z) {
        float n = vnoise(vec2(x, z) / 6.0, ${f1(DEPTH / 6)}) * 0.6
          + vnoise(vec2(x, z) / 3.0, ${f1(DEPTH / 3)}) * 0.27
          + vnoise(vec2(x, z) / 1.5, ${f1(DEPTH / 1.5)}) * 0.13;
        float ax = abs(x);
        float side = smoothstep(${f1(VALLEY)}, ${f1(VALLEY + 13)}, ax);
        return uAmp * (side * (pow(n, 1.6) * 2.1 + 0.55 * ax / ${f1(HALF_X)}) + 0.1 * (n - 0.5));
      }
      void main() {
        float relA = mod(aP.y - uCamZ + ${f1(BACK)}, ${f1(DEPTH)}) - ${f1(BACK)};
        float zr = relA + aP.z;
        float h = height(aP.x, uCamZ + zr);
        vec3 q = vec3(aP.x - uCam.x, h - uCam.y, zr);
        vec3 v = vec3(dot(uR0, q), dot(uR1, q), dot(uR2, q));
        float dist = length(vec2(q.x * 0.55, zr));
        vDist = dist;
        vFog = 1.0 - smoothstep(${f1(FOG_NEAR)}, ${f1(FOG_FAR)}, dist);
        gl_Position = vec4(v.x * uProj.x, v.y * uProj.y, uProj.z * v.z + uProj.w, v.z);
        gl_Position.xy += uNudge * v.z;
      }`

    const terrainFrag = `precision highp float;
      uniform vec4 uColor;
      uniform float uSolid;
      varying float vFog;
      varying float vDist;
      void main() {
        float fillFog = 1.0 - smoothstep(${f1(FOG_FAR - 5)}, ${f1(FOG_FAR)}, vDist);
        float a = uColor.a * mix(vFog, fillFog, uSolid);
        gl_FragColor = vec4(uColor.rgb, a);
      }`

    const skyVert = `attribute vec3 aP; void main() { gl_Position = vec4(aP.xy, 0.0, 1.0); }`
    const skyFrag = `precision highp float;
      uniform vec2 uRes;
      uniform vec3 uUp;
      uniform vec2 uFocal;
      uniform vec3 uSun;
      uniform float uBandT;
      uniform vec3 uBg;
      uniform vec4 uAccent;
      void main() {
        vec2 p = gl_FragCoord.xy;
        vec2 ndc = p / uRes * 2.0 - 1.0;
        vec3 ray = vec3(ndc.x / uFocal.x, ndc.y / uFocal.y, 1.0);
        float worldY = dot(uUp, ray) / length(ray);
        float pxPerRad = uRes.y * 0.5 * uFocal.y;
        float above = clamp(worldY * pxPerRad + 0.5, 0.0, 1.0);
        vec3 col = uBg;
        float R = max(uSun.z, 1.0);
        float d = length(p - uSun.xy);
        float halo = exp(-max(d - R, 0.0) / (R * 0.9)) * 0.22;
        col = mix(col, uAccent.rgb, halo * uAccent.a * (0.35 + 0.65 * above));
        float disc = clamp(R - d + 0.5, 0.0, 1.0);
        float yy = (uSun.y - p.y) / R;
        float period = max(R * 0.11, 3.0);
        float s = fract((uSun.y - p.y) / period + uBandT) * period;
        float cut = clamp((yy + 0.3) * 0.5, 0.0, 0.8) * period;
        float band = yy > -0.3 ? clamp(s - cut + 0.5, 0.0, 1.0) : 1.0;
        vec3 sunTop = mix(uAccent.rgb, vec3(1.0, 0.93, 0.78), 0.36);
        vec3 sunCol = mix(sunTop, uAccent.rgb * 0.9, clamp(yy * 0.5 + 0.5, 0.0, 1.0));
        col = mix(col, sunCol, disc * band * uAccent.a);
        gl_FragColor = vec4(col, 1.0);
      }`

    const compileProgram = (vsSrc, fsSrc) => {
      const compile = (type, src) => {
        const shader = gl.createShader(type)
        gl.shaderSource(shader, src)
        gl.compileShader(shader)
        return shader
      }
      const prog = gl.createProgram()
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc))
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc))
      gl.bindAttribLocation(prog, 0, 'aP')
      gl.linkProgram(prog)
      return prog
    }

    const terrain = compileProgram(terrainVert, terrainFrag)
    const sky = compileProgram(skyVert, skyFrag)
    const loc = (p, n) => gl.getUniformLocation(p, n)

    const tu = {
      camZ: loc(terrain, 'uCamZ'),
      cam: loc(terrain, 'uCam'),
      r0: loc(terrain, 'uR0'),
      r1: loc(terrain, 'uR1'),
      r2: loc(terrain, 'uR2'),
      proj: loc(terrain, 'uProj'),
      amp: loc(terrain, 'uAmp'),
      nudge: loc(terrain, 'uNudge'),
      color: loc(terrain, 'uColor'),
      solid: loc(terrain, 'uSolid'),
    }
    const su = {
      res: loc(sky, 'uRes'),
      up: loc(sky, 'uUp'),
      focal: loc(sky, 'uFocal'),
      sun: loc(sky, 'uSun'),
      bandT: loc(sky, 'uBandT'),
      bg: loc(sky, 'uBg'),
      accent: loc(sky, 'uAccent'),
    }

    const step = DEPTH / ROWS
    const nx = Math.max(2, 2 * Math.round(HALF_X / step))
    const tris = new Float32Array(nx * ROWS * 18)
    const lines = new Float32Array(nx * ROWS * 12)
    let ti = 0
    let li = 0
    for (let j = 0; j < ROWS; j++) {
      const z0 = j * step
      for (let i = 0; i < nx; i++) {
        const x0 = -HALF_X + (i + 0.5) * step
        const x1 = x0 + step
        tris.set([x0, z0, 0, x1, z0, 0, x1, z0, step, x0, z0, 0, x1, z0, step, x0, z0, step], ti)
        ti += 18
        lines.set([x0, z0, 0, x1, z0, 0, x0, z0, 0, x0, z0, step], li)
        li += 12
      }
    }

    const quadBuf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), gl.STATIC_DRAW)

    const triBuf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, triBuf)
    gl.bufferData(gl.ARRAY_BUFFER, tris, gl.STATIC_DRAW)

    const lineBuf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, lineBuf)
    gl.bufferData(gl.ARRAY_BUFFER, lines, gl.STATIC_DRAW)

    const triCount = tris.length / 3
    const lineCount = lines.length / 3

    gl.enableVertexAttribArray(0)
    gl.depthFunc(gl.LEQUAL)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    let width = 1
    let height = 1
    let dpr = 1
    let bufW = 1
    let bufH = 1

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1)
      width = canvas.clientWidth || window.innerWidth
      height = canvas.clientHeight || window.innerHeight
      bufW = Math.max(1, Math.round(width * dpr))
      bufH = Math.max(1, Math.round(height * dpr))
      if (canvas.width !== bufW || canvas.height !== bufH) {
        canvas.width = bufW
        canvas.height = bufH
      }
    }

    resize()
    window.addEventListener('resize', resize)

    const mouse = { x: width / 2, y: height / 2, inside: false }
    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.inside = true
    }
    const onLeave = () => {
      mouse.inside = false
    }
    window.addEventListener('pointermove', onMove)
    document.documentElement.addEventListener('pointerleave', onLeave)

    const ptr = { nx: 0, ny: 0, presence: 0 }
    const cam = { yaw: 0, roll: 0, lift: 0, init: false }
    let camZ = 0
    let tIdle = 0
    let last = -1
    let rafId = 0

    const renderFrame = (now) => {
      const dt = last < 0 ? 0 : Math.min(0.05, Math.max(0, (now - last) / 1000))
      last = now
      if (!reducedMotion) {
        camZ = (camZ + dt * 2 * FLIGHT) % DEPTH
        tIdle += dt * 2
      }

      ptr.nx = clamp((mouse.x / Math.max(1, width)) * 2 - 1, -1, 1)
      ptr.ny = clamp((mouse.y / Math.max(1, height)) * 2 - 1, -1, 1)
      ptr.presence += ((mouse.inside ? 1 : 0) - ptr.presence) * (1 - Math.exp(-dt * 3))

      const k = ptr.presence
      const idleYaw = (Math.sin(tIdle * 0.21) * 3 + Math.sin(tIdle * 0.13 + 2) * 1.5) * DEG
      const idleRoll = Math.sin(tIdle * 0.17 + 1) * 1.8 * DEG
      const idleLift = Math.sin(tIdle * 0.11) * 0.12

      const yawT = idleYaw * (1 - k) + ptr.nx * STEER_YAW * 1.6 * k
      const liftT = idleLift * (1 - k) + -ptr.ny * STEER_LIFT * 1.6 * k
      const rollT = idleRoll * (1 - k) - yawT * 0.55 * k

      if (!cam.init) {
        cam.yaw = yawT
        cam.roll = rollT
        cam.lift = liftT
        cam.init = true
      }

      const ce = 1 - Math.exp(-dt * 2.5)
      cam.yaw += (yawT - cam.yaw) * ce
      cam.roll += (rollT - cam.roll) * ce
      cam.lift += (liftT - cam.lift) * ce

      const camY = Math.max(0.35, EYE * 0.94 * (1 + cam.lift))
      const pitch = BASE_PITCH + (camY / EYE - 1) * 2.2 * DEG

      const cy = Math.cos(cam.yaw)
      const sy = Math.sin(cam.yaw)
      const cp = Math.cos(pitch)
      const sp = Math.sin(pitch)
      const cr = Math.cos(cam.roll)
      const sr = Math.sin(cam.roll)

      const a0 = [cy, 0, -sy]
      const a1 = [sp * sy, cp, sp * cy]
      const a2 = [cp * sy, -sp, cp * cy]
      const r0 = a0.map((_, i) => cr * a0[i] - sr * a1[i])
      const r1 = a0.map((_, i) => sr * a0[i] + cr * a1[i])
      const r2 = a2

      const aspect = width / Math.max(1, height)
      const fy = 1 / Math.tan(FOV / 2)
      const fx = fy / aspect
      const near = 0.05
      const far = 200
      const A = (far + near) / (far - near)
      const B = (-2 * far * near) / (far - near)

      const sd = [0, SUN_ELEV, 1]
      const dot = (r) => r[0] * sd[0] + r[1] * sd[1] + r[2] * sd[2]
      const sv = [dot(r0), dot(r1), dot(r2)]
      const svz = Math.max(1e-3, sv[2])
      const sunX = ((sv[0] / svz) * fx * 0.5 + 0.5) * bufW
      const sunY = ((sv[1] / svz) * fy * 0.5 + 0.5) * bufH

      gl.viewport(0, 0, bufW, bufH)
      gl.clearColor(bg[0], bg[1], bg[2], 1)
      gl.depthMask(true)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)

      gl.disable(gl.DEPTH_TEST)
      gl.disable(gl.BLEND)
      gl.useProgram(sky)
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf)
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0)
      gl.uniform2f(su.res, bufW, bufH)
      gl.uniform3f(su.up, r0[1], r1[1], r2[1])
      gl.uniform2f(su.focal, fx, fy)
      gl.uniform3f(su.sun, sunX, sunY, SUN_R * bufH)
      gl.uniform1f(su.bandT, tIdle * 0.12)
      gl.uniform3f(su.bg, bg[0], bg[1], bg[2])
      gl.uniform4f(su.accent, accent[0], accent[1], accent[2], 1)
      gl.drawArrays(gl.TRIANGLES, 0, 3)

      gl.useProgram(terrain)
      gl.uniform1f(tu.camZ, camZ)
      gl.uniform3f(tu.cam, 0, camY, 0)
      gl.uniform3f(tu.r0, ...r0)
      gl.uniform3f(tu.r1, ...r1)
      gl.uniform3f(tu.r2, ...r2)
      gl.uniform4f(tu.proj, fx, fy, A, B)
      gl.uniform1f(tu.amp, RIDGE)
      gl.enable(gl.DEPTH_TEST)
      gl.enable(gl.BLEND)
      gl.depthMask(true)
      gl.enable(gl.POLYGON_OFFSET_FILL)
      gl.polygonOffset(1, 1)
      gl.uniform2f(tu.nudge, 0, 0)
      gl.uniform1f(tu.solid, 1)
      gl.uniform4f(tu.color, bg[0], bg[1], bg[2], 1)
      gl.bindBuffer(gl.ARRAY_BUFFER, triBuf)
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0)
      gl.drawArrays(gl.TRIANGLES, 0, triCount)
      gl.disable(gl.POLYGON_OFFSET_FILL)

      gl.depthMask(false)
      gl.uniform1f(tu.solid, 0)
      gl.uniform4f(tu.color, line[0], line[1], line[2], 1)
      gl.bindBuffer(gl.ARRAY_BUFFER, lineBuf)
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0)
      gl.drawArrays(gl.LINES, 0, lineCount)
      gl.depthMask(true)

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    rafId = requestAnimationFrame(renderFrame)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  )
}
