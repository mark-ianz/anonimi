/**
 * Fluted glass. Whatever is painted on a small 2D canvas gets bent into upright ribs by a shader,
 * so shapes and colours come through and details never do.
 */

export type Cut = "short" | "bob" | "long" | "bun" | "cap";

export interface Person {
  /** Centre of the head, as a share of the pane's width and height. */
  x: number;
  y: number;
  /** Head size as a share of the pane's height. */
  size: number;
  skin: string;
  hair: string;
  top: string;
  cut: Cut;
  phone?: boolean;
  /** How far this person moves for each unit of the scene's `walk`. */
  pace?: number;
}

const VERTEX = "attribute vec2 p; varying vec2 uv; void main(){ uv = p*.5+.5; gl_Position = vec4(p,0.,1.); }";

const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform sampler2D behind;
uniform vec2 size;
uniform float rib;
void main(){
  float x = uv.x * size.x;
  float mid = (floor(x / rib) + .5) * rib;
  float u = (x - mid) / (rib * .5);
  // Each rib is a lens: it squeezes a wide slice of the scene into its own width.
  float bent = mid + (u * .7 + u * u * u * .55) * rib * 1.55;
  vec3 c = vec3(0.);
  for (int i = -2; i <= 2; i++) {
    float o = float(i);
    c += texture2D(behind, vec2((bent + o * rib * .09) / size.x, 1. - uv.y + o * 2.6 / size.y)).rgb;
  }
  c /= 5.;
  c = mix(c, vec3(.925, .95, .962), .16);
  c *= 1. - .17 * pow(abs(u), 5.);
  c += .15 * exp(-pow((u + .42) * 4.2, 2.)) + .05 * exp(-pow((u - .6) * 6., 2.));
  gl_FragColor = vec4(c, 1.);
}`;

export interface GlassPainter {
  paint: (source: HTMLCanvasElement, width: number, height: number, rib: number) => void;
  dispose: () => void;
}

/** Returns null where WebGL is missing, so the caller can leave the plain CSS glass in place. */
export function createGlass(canvas: HTMLCanvasElement): GlassPainter | null {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const size = gl.getUniformLocation(program, "size");
  const ribs = gl.getUniformLocation(program, "rib");
  return {
    paint(source, width, height, rib) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
      gl.uniform2f(size, width, height);
      gl.uniform1f(ribs, rib);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
}

/** One person, drawn around the head. No face: nobody would see it anyway. */
export function drawPerson(g: CanvasRenderingContext2D, p: Person, x: number, y: number, unit: number, lean: number) {
  g.save();
  g.translate(x, y);
  g.scale(unit, unit);

  g.save();
  g.rotate(lean);
  g.fillStyle = p.hair;
  if (p.cut === "long" || p.cut === "bob") {
    g.beginPath();
    g.roundRect(-1.28, -1.3, 2.56, p.cut === "long" ? 4 : 2.75, 1.2);
    g.fill();
  }
  g.restore();

  g.fillStyle = p.top;
  g.beginPath();
  g.moveTo(-3, 14);
  g.lineTo(-3, 4.7);
  g.bezierCurveTo(-3, 2.9, -2, 2.25, -0.75, 1.85);
  g.lineTo(0.75, 1.85);
  g.bezierCurveTo(2, 2.25, 3, 2.9, 3, 4.7);
  g.lineTo(3, 14);
  g.fill();

  g.rotate(lean);
  g.fillStyle = p.skin;
  g.beginPath();
  g.roundRect(-0.48, 0.5, 0.96, 1.75, 0.45);
  g.ellipse(0, 0, 0.93, 1.16, 0, 0, Math.PI * 2);
  g.fill();

  g.fillStyle = p.hair;
  g.beginPath();
  if (p.cut === "bun") g.ellipse(0.15, -1.6, 0.55, 0.5, 0, 0, Math.PI * 2);
  g.moveTo(-1.02, 0.1);
  g.bezierCurveTo(-1.3, -1.7, 1.3, -1.7, 1.02, 0.1);
  if (p.cut === "cap") g.lineTo(1.75, -0.25);
  g.bezierCurveTo(0.75, -0.55, -0.4, -0.75, -1.02, 0.1);
  g.fill();

  if (p.phone) {
    g.rotate(-lean);
    // An arm brings the phone up in front of them.
    g.lineCap = "round";
    g.lineWidth = 1.15;
    g.strokeStyle = p.top;
    g.beginPath();
    g.moveTo(2.5, 5.4);
    g.quadraticCurveTo(2.6, 7.4, 1.1, 5.1);
    g.stroke();
    g.fillStyle = p.skin;
    g.beginPath();
    g.arc(1, 4.5, 0.55, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#14171a";
    g.beginPath();
    g.roundRect(0.35, 2.7, 1.05, 1.95, 0.2);
    g.fill();
  }
  g.restore();
}
