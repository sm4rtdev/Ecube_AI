(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [931],
  {
    8350: function (e, n, t) {
      Promise.resolve().then(t.bind(t, 963));
    },
    963: function (e, n, t) {
      "use strict";
      t.r(n),
        t.d(n, {
          default: function () {
            return T;
          },
        });
      var o = t(7437),
        a = t(2265),
        i = t(9295),
        s = t(4861),
        r = t.n(s),
        c = t(3145),
        l = t(3115),
        d = t(6199),
        m = t.n(d);
      class p {
        add() {
          let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : 0,
            n =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : 0,
            t =
              arguments.length > 2 && void 0 !== arguments[2]
                ? arguments[2]
                : "easeInOutCubic";
          this.keyframes.add(new h(e, n, t));
        }
        getValueAt(e) {
          let n = this.keyframes.elements;
          if (0 === n.length) return 0;
          if (1 === n.length) return n[0].val * this.factor;
          let t = 0,
            o = 1;
          for (; o < n.length - 1 && n[o].pos < e; ) t++, o++;
          return this._interpolate(e, t, o) * this.factor;
        }
        _interpolate(e, n, t) {
          let o = this.keyframes.elements,
            a = (e - o[n].pos) / (o[t].pos - o[n].pos);
          if (a <= 0) return o[n].val;
          if (a >= 1) return o[t].val;
          let i = (0, m()[o[n].easing])(a, 0, 1, 1);
          return o[n].val * (1 - i) + o[t].val * i;
        }
        constructor(e, n = 1) {
          (this.name = e), (this.keyframes = new v()), (this.factor = n);
        }
      }
      class v {
        add(e) {
          this.elements.push(e), this.elements.sort((e, n) => e.pos - n.pos);
        }
        constructor() {
          this.elements = [];
        }
      }
      class h {
        constructor(e = 0, n = 0, t = "easeInOutCubic") {
          (this.pos = e), (this.val = n), (this.easing = t);
        }
      }
      var u = t(1167),
        f = t.n(u);
      let x = {
        morphFactor: {
          factor: 1,
          keyFrames: [
            { pos: 0.125, val: 0 },
            { pos: 0.45, val: 1 },
            { pos: 0.55, val: 1 },
            { pos: 0.875, val: 0 },
          ],
        },
        kBend: {
          factor: 2,
          keyFrames: [
            { pos: 0.125, val: 0 },
            { pos: 0.25, val: 1 },
            { pos: 0.375, val: 0 },
            { pos: 0.625, val: 0 },
            { pos: 0.75, val: 1 },
            { pos: 0.875, val: 0 },
          ],
        },
        kTwist: {
          factor: -8,
          keyFrames: [
            { pos: 0.075, val: 0 },
            { pos: 0.25, val: 1 },
            { pos: 0.425, val: 0 },
            { pos: 0.575, val: 0 },
            { pos: 0.75, val: 1 },
            { pos: 0.925, val: 0 },
          ],
        },
        revX: {
          factor: -2,
          keyFrames: [
            { pos: 0.025, val: 0 },
            { pos: 0.25, val: 0.25 },
            { pos: 0.475, val: 0.5 },
            { pos: 0.525, val: 0.5 },
            { pos: 0.75, val: 0.75 },
            { pos: 0.975, val: 1 },
          ],
        },
        revY: {
          factor: 1,
          keyFrames: [
            { pos: 0.025, val: 0 },
            { pos: 0.25, val: 0.25 },
            { pos: 0.475, val: 0.5 },
            { pos: 0.525, val: 0.5 },
            { pos: 0.75, val: 0.75 },
            { pos: 0.975, val: 1 },
          ],
        },
        revZ: {
          factor: -1,
          keyFrames: [
            { pos: 0.025, val: 0 },
            { pos: 0.25, val: 0.25 },
            { pos: 0.475, val: 0.5 },
            { pos: 0.525, val: 0.5 },
            { pos: 0.75, val: 0.75 },
            { pos: 0.975, val: 1 },
          ],
        },
      };
      var _ = () => {
          let e = (0, a.useRef)(null);
          return (
            (0, a.useEffect)(() => {
              if (!e.current) return;
              let n = {};
              Object.keys(x).forEach((e) => {
                let t = x[e],
                  o = new p(String(e), t.factor);
                t.keyFrames.forEach((e) => {
                  o.add(e.pos, e.val, e.easing);
                }),
                  (n[e] = o);
              });
              let t = document.createElement("canvas");
              t.classList.add(f().webgl), e.current.appendChild(t);
              let o = t.getContext("webgl", {
                alpha: !0,
                premultipliedAlpha: !1,
              });
              if (!o) return;
              o.clearColor(0, 0, 0, 0),
                o.enable(o.BLEND),
                o.blendFunc(o.SRC_ALPHA, o.ONE_MINUS_SRC_ALPHA);
              let a = l.EK(o, [
                  "attribute vec4 position;\n\nvoid main() {\n  gl_Position = position;\n}",
                  "precision mediump float;\n\n// #include <common>\n/**\n * Part 6 Challenges:\n * - Make a scene of your own! Try to use the rotation transforms, the CSG primitives,\n *   and the geometric primitives. Remember you can use vector subtraction for translation,\n *   and component-wise vector multiplication for scaling.\n */\n\n //https://www.shadertoy.com/view/4tcGDr\n\n\n\nuniform vec3 iResolution;\nuniform float iTime;\nuniform float dpr;\nuniform float morphFactor;\nuniform float morphSpeed;\nuniform float cameraRotationFactor;\nuniform float elementRotationFactor;\nuniform float kBend;\nuniform float kTwist;\nuniform vec3 camPos;\nuniform vec3 camRot;\nuniform vec3 objRot;\nuniform float revX;\nuniform float revY;\nuniform float revZ;\n\n\nuniform vec2 kBendAni;\nuniform vec2 kTwistAni;\n\nconst float td = 0.1; // transition duration\n\nconst int MAX_MARCHING_STEPS = 255;\nconst float MIN_DIST = 0.0;\nconst float MAX_DIST = 100.0;\nconst float EPSILON = 0.0001;\nconst float PI = 3.1415926535897932384626433832795;\n\nconst vec3 globalRotation0 = vec3(PI * 0.2, PI * 0.25, PI * 0.0);\nconst vec3 globalRotation1 = vec3(PI * 3.2, PI * -3.25, PI * 3.0);\n\nconst float speed = 0.5;\nconst float df = 0.5;\nconst float s0 = 5.0;\nconst float s1 = 1.0;\nconst vec4 bgColor = vec4(37.0/255.0, 39.0/255.0, 44.0/255.0, 1.0);\n\nconst float sq2 = sqrt(2.0);\nconst float sq3over1 = sqrt(1.0/3.0);\n\nconst vec3 color0 = vec3(234.0/255.0, 51.0/255.0, 112.0/255.0); // magenta\nconst vec3 colorPos0 = vec3(1.0, 0.0, 1.0);\n\nconst vec3 color1 = vec3(37.0/255.0, 39.0/255.0, 44.0/255.0); // bg color\nconst vec3 colorPos1 = vec3(0.0, 0.0, 1.0);\n\nconst vec3 color2 = vec3(1.0); // white\nconst vec3 colorPos2 = vec3(0.0, 1.0, 0.0);\n\nconst vec3 posA0 = vec3(0.0);\nconst vec3 posB0 = vec3(0.0);\nconst vec3 posC0 = vec3(0.0);\nconst vec3 posD0 = vec3(0.0);\nconst vec3 posE0 = vec3(0.0);\nconst vec3 posF0 = vec3(0.0);\n\nconst vec3 dimA0 = vec3(8.0);\nconst vec3 dimB0 = vec3(8.0);\nconst vec3 dimC0 = vec3(8.0);\nconst vec3 dimD0 = vec3(8.0);\nconst vec3 dimE0 = vec3(8.0);\nconst vec3 dimF0 = vec3(8.0);\n\n/*\nconst vec3 posA2 = vec3(-1.0, 1.0, -1.0);\nconst vec3 posB2 = vec3(-1.0, 0.0, 1.0);\nconst vec3 posC2 = vec3(1.0, 0.0, 1.0);\nconst vec3 posD2 = vec3(1.0, 0.0, -1.0);\nconst vec3 posE2 = vec3(0.0, -1.0, 0.0);\nconst vec3 posF2 = vec3(0.0, 1.0, 0.0);\n*/\n\nconst vec3 posA2 = vec3(0.0, -1.0, 0.0);\nconst vec3 posB2 = vec3(-1.0, 0.0, 0.0);\nconst vec3 posC2 = vec3(1.0, 0.0, 0.0);\nconst vec3 posD2 = vec3(-2.0, 1.0, 0.0);\nconst vec3 posE2 = vec3(0.0, 1.0, 0.0);\nconst vec3 posF2 = vec3(2.0, 1.0, 0.0);\n\nconst vec3 dimA2 = vec3(1.0);\nconst vec3 dimB2 = vec3(1.0);\nconst vec3 dimC2 = vec3(1.0);\nconst vec3 dimD2 = vec3(1.0);\nconst vec3 dimE2 = vec3(1.0);\nconst vec3 dimF2 = vec3(1.0);\n\nconst vec3 posA1 = vec3(4.0, 0.0, 1.5);\nconst vec3 dimA1 = vec3(1.0, 1.0, 6.0);\n\nconst vec3 posB1 = vec3(2.5, 0.0, -1.0);\nconst vec3 dimB1 = vec3(4.0, 1.0, 1.0);\n\nconst vec3 posC1 = vec3(1.0, 0.0, -2.5);\nconst vec3 dimC1 = vec3(1.0, 1.0, 4.0);\n\nconst vec3 posD1 = vec3(-1.5, 0.0, -4.0);\nconst vec3 dimD1 = vec3(6.0, 1.0, 1.0);\n\nconst vec3 posE1 = vec3(4.0, -1.0, 4.0);\nconst vec3 dimE1 = vec3(1.0, 3.0, 1.0);\n\nconst vec3 posF1 = vec3(-4.0, 1.0, -4.0);\nconst vec3 dimF1 = vec3(1.0, 3.0, 1.0);\n\n\nfloat animate(float t, float x0, float x1, float d_half, float factor) {\n    if (t >= x0 + d_half) {\n        return (1.0 - smoothstep(x1-d_half, x1+d_half, t)) * factor;\n    } \n    return smoothstep(x0-d_half, x0+d_half, t) * factor;\n}\n\n/**\n * Rotation matrix around the X axis.\n */\nmat3 rotateX(float theta) {\n    float c = cos(theta);\n    float s = sin(theta);\n    return mat3(\n        vec3(1, 0, 0),\n        vec3(0, c, -s),\n        vec3(0, s, c)\n    );\n}\n\n/**\n * Rotation matrix around the Y axis.\n */\nmat3 rotateY(float theta) {\n    float c = cos(theta);\n    float s = sin(theta);\n    return mat3(\n        vec3(c, 0, s),\n        vec3(0, 1, 0),\n        vec3(-s, 0, c)\n    );\n}\n\n/**\n * Rotation matrix around the Z axis.\n */\nmat3 rotateZ(float theta) {\n    float c = cos(theta);\n    float s = sin(theta);\n    return mat3(\n        vec3(c, -s, 0),\n        vec3(s, c, 0),\n        vec3(0, 0, 1)\n    );\n}\n\n/**\n * Constructive solid geometry intersection operation on SDF-calculated distances.\n */\nfloat intersectSDF(float distA, float distB) {\n    return max(distA, distB);\n}\n\n/**\n * Constructive solid geometry union operation on SDF-calculated distances.\n */\nfloat unionSDF(float distA, float distB) {\n    return min(distA, distB);\n}\n\n/**\n * Constructive solid geometry difference operation on SDF-calculated distances.\n */\nfloat differenceSDF(float distA, float distB) {\n    return max(distA, -distB);\n}\n\n/**\n * Signed distance function for a cube centered at the origin\n * with dimensions specified by size.\n */\nfloat boxSDF(vec3 p, vec3 size) {\n    vec3 d = abs(p) - (size / 2.0);\n    \n    // Assuming p is inside the cube, how far is it from the surface?\n    // Result will be negative or zero.\n    float insideDistance = min(max(d.x, max(d.y, d.z)), 0.0);\n    \n    // Assuming p is outside the cube, how far is it from the surface?\n    // Result will be positive or zero.\n    float outsideDistance = length(max(d, 0.0));\n    \n    return insideDistance + outsideDistance;\n}\n\nfloat transformedBoxSDF(vec3 rayPos, vec3 p0, vec3 p1, vec3 r0, vec3 r1, vec3 d0, vec3 d1, float ds, float f) {\n  vec3 p = mix(p0, p1, f);\n  vec3 r = mix(r0, r1, f);\n  vec3 d = mix(d0, d1, f);\n\n  vec3 b = d * ds;\n  vec3 deltaPos = p * ds;\n\n  vec3 pos = rotateZ(r.z) * rotateY(r.y) * rotateX(r.x) * rayPos + deltaPos;\n  \n  return boxSDF(pos,b);\n}\n\nfloat symbolSDF_A(vec3 rayPos, vec3 boxPos, vec3 dim) {\n    vec3 p = rayPos + boxPos;\n    vec3  q = p;\n\n    //BEND\n    // const float k = 1.0; // or some other amount\n    float cBend = cos(kBend*p.x);\n    float sBend = sin(kBend*p.x);\n    mat2  mBend = mat2(cBend,-sBend,sBend,cBend);\n    q = vec3(mBend*p.xy,p.z);\n\n    // const float k = 10.0; // or some other amount\n    float cTwist = cos(kTwist*p.y);\n    float sTwist = sin(kTwist*p.y);\n    mat2  mTwist = mat2(cTwist,-sTwist,sTwist,cTwist);\n    q = vec3(mTwist*q.xz,q.y);\n    q = rotateX(camRot.x) * rotateY(camRot.y) * rotateZ(camRot.z) * q;\n\n    q = q - vec3(0.0, 0.0, 0.0);\n\n  return unionSDF(boxSDF(q,dim), boxSDF(q,dim.zxy));\n}\n\nfloat symbolSDF_B(vec3 rayPos, vec3 boxPos, vec3 dim) {\n    vec3 p = rayPos + boxPos;\n    vec3 q = p;\n    q = rotateX(camRot.x) * rotateY(camRot.y) * rotateZ(camRot.z) * q;\n\n    //BEND\n    // const float k = 1.0; // or some other amount\n    float cBend = cos(kBend*p.x);\n    float sBend = sin(kBend*p.x);\n    mat2  mBend = mat2(cBend,-sBend,sBend,cBend);\n    // q = vec3(mBend*p.xy,p.z);\n\n    // const float k = 10.0; // or some other amount\n    float cTwist = cos(kTwist*p.y);\n    float sTwist = sin(kTwist*p.y);\n    mat2  mTwist = mat2(cTwist,-sTwist,sTwist,cTwist);\n    q = vec3(mTwist*q.xz,q.y);\n\n    q = rotateX(objRot.x) * rotateY(objRot.y) * rotateZ(objRot.z) * q;\n    q = q + vec3(dim.x * dpr, 0.0, 0.0);\n\n    vec3 p1 =  rotateX(camRot.x) * rotateY(camRot.y) * rotateZ(camRot.z) * p;\n\n  return unionSDF(boxSDF(p1,dim), boxSDF(q,dim));\n}\n\nfloat symbolSDF_C(vec3 rayPos, vec3 boxPos, float boxSize) {\n    vec3 dim = vec3(boxSize);\n    vec3 p = rayPos + boxPos;\n    vec3 q = p;\n\n    //BEND\n    // const float k = 1.0; // or some other amount\n    float cBend = cos(kBend*p.x);\n    float sBend = sin(kBend*p.x);\n    mat2  mBend = mat2(cBend,-sBend,sBend,cBend);\n    q = vec3(mBend*p.xy,p.z);\n\n    // const float k = 10.0; // or some other amount\n    float cTwist = cos(kTwist*p.y);\n    float sTwist = sin(kTwist*p.y);\n    mat2  mTwist = mat2(cTwist,-sTwist,sTwist,cTwist);\n    q = vec3(mTwist*q.xz,q.y);\n\n    q = rotateX(objRot.x) * rotateY(objRot.y) * rotateZ(objRot.z) * q;\n    q = rotateX(camRot.x) * rotateY(camRot.y) * rotateZ(camRot.z) * q;\n    // q = q + vec3(dim.x * dpr, 0.0, 0.0);\n\n    vec3 p1 =  rotateX(camRot.x) * rotateY(camRot.y) * rotateZ(camRot.z) * p;\n    float mf = iTime;\n\n    vec3 posA = mix(posA0, posA1, mf) * boxSize;\n    vec3 dimA = mix(dimA0, dimA1, mf) * boxSize;\n    vec3 posB = mix(posB0, posB1, mf) * boxSize;\n    vec3 dimB = mix(dimB0, dimB1, mf) * boxSize;\n    vec3 posC = mix(posC0, posC1, mf) * boxSize;\n    vec3 dimC = mix(dimC0, dimC1, mf) * boxSize;\n    vec3 posD = mix(posD0, posD1, mf) * boxSize;\n    vec3 dimD = mix(dimD0, dimD1, mf) * boxSize;\n    vec3 posE = mix(posE0, posE1, mf) * boxSize;\n    vec3 dimE = mix(dimE0, dimE1, mf) * boxSize;\n    vec3 posF = mix(posF0, posF1, mf) * boxSize;\n    vec3 dimF = mix(dimF0, dimF1, mf) * boxSize;\n\n    float ab = unionSDF(boxSDF(q + posA, dimA),boxSDF(q + posB, dimB));\n    float cd = unionSDF(boxSDF(q + posC, dimC),boxSDF(q + posD, dimD));\n    float ef = unionSDF(boxSDF(q + posE, dimE),boxSDF(q + posF, dimF));\n\n  return unionSDF(ef,unionSDF(ab, cd));\n}\n\n\nfloat symbolSDF_D(vec3 rayPos, vec3 boxPos, float boxSize) {\n    vec3 dim = vec3(boxSize);\n    vec3 p = rayPos + boxPos;\n    vec3 q = p;\n\n    //BEND\n    // const float k = 1.0; // or some other amount\n    // float kBendAnimated = 0.0;\n    // float kTwistAnimated = 0.0;\n\n    float cBend = cos(kBend * p.x);\n    float sBend = sin(kBend * p.x);\n    mat2  mBend = mat2(cBend,-sBend,sBend,cBend);\n    q = vec3(mBend*p.xy,p.z);\n\n    // const float k = 10.0; // or some other amount\n    float cTwist = cos(kTwist * p.y);\n    float sTwist = sin(kTwist * p.y);\n    mat2  mTwist = mat2(cTwist,-sTwist,sTwist,cTwist);\n    q = vec3(mTwist*q.xz,q.y);\n\n    // q = rotateX(objRot.x) * rotateY(objRot.y) * rotateZ(objRot.z) * q;\n    q = rotateX(revX * PI * 2.0) * q;\n    q = rotateY(revY * PI * 2.0) * q;\n    q = rotateZ(revZ * PI * 2.0) * q;\n    q = rotateX(camRot.x) * rotateY(camRot.y) * rotateZ(camRot.z) * q;\n    // q = q + vec3(dim.x * dpr, 0.0, 0.0);\n\n    // vec3 p1 =  rotateX(camRot.x) * rotateY(camRot.y) * rotateZ(camRot.z) * p;\n    float mf = morphFactor;\n\n    vec3 posA = mix(posA0, posA1, mf) * boxSize;\n    vec3 dimA = mix(dimA0, dimA1, mf) * boxSize;\n    vec3 posB = mix(posB0, posB1, mf) * boxSize;\n    vec3 dimB = mix(dimB0, dimB1, mf) * boxSize;\n    vec3 posC = mix(posC0, posC1, mf) * boxSize;\n    vec3 dimC = mix(dimC0, dimC1, mf) * boxSize;\n    vec3 posD = mix(posD0, posD1, mf) * boxSize;\n    vec3 dimD = mix(dimD0, dimD1, mf) * boxSize;\n    vec3 posE = mix(posE0, posE1, mf) * boxSize;\n    vec3 dimE = mix(dimE0, dimE1, mf) * boxSize;\n    vec3 posF = mix(posF0, posF1, mf) * boxSize;\n    vec3 dimF = mix(dimF0, dimF1, mf) * boxSize;\n\n    float ab = unionSDF(boxSDF(q + posA, dimA),boxSDF(q + posB, dimB));\n    float cd = unionSDF(boxSDF(q + posC, dimC),boxSDF(q + posD, dimD));\n    float ef = unionSDF(boxSDF(q + posE, dimE),boxSDF(q + posF, dimF));\n\n  return unionSDF(ef,unionSDF(ab, cd));\n}\n\nfloat symbolSDF_E(vec3 rayPos, vec3 boxPos, float boxSize) {\n    vec3 dim = vec3(boxSize);\n    vec3 p = rayPos + boxPos;\n    vec3 q = p;\n\n    float cBend = cos(kBend * p.x);\n    float sBend = sin(kBend * p.x);\n    mat2  mBend = mat2(cBend,-sBend,sBend,cBend);\n    q = vec3(mBend*p.xy,p.z);\n\n    // const float k = 10.0; // or some other amount\n    float cTwist = cos(kTwist * p.y);\n    float sTwist = sin(kTwist * p.y);\n    mat2  mTwist = mat2(cTwist,-sTwist,sTwist,cTwist);\n    q = vec3(mTwist*q.xz,q.y);\n\n    // q = rotateX(objRot.x) * rotateY(objRot.y) * rotateZ(objRot.z) * q;\n    q = rotateX(1.0) * q;\n    q = rotateZ(1.0) * q;\n    q = rotateY(revY) * q;\n    // q = rotateX(camRot.x) * rotateY(camRot.y) * rotateZ(camRot.z) * q;\n    // q = q + vec3(dim.x * dpr, 0.0, 0.0);\n\n    // vec3 p1 =  rotateX(camRot.x) * rotateY(camRot.y) * rotateZ(camRot.z) * p;\n    float mf = 1.0;\n\n    vec3 posA = vec3(0.0, 0.0, 10.0) * boxSize;\n    vec3 dimA = vec3(10.0, 1.0, 1.0) * boxSize;    \n\n  return boxSDF(q + posA, dimA);\n}\n\nfloat symbolSDF_F(vec3 rayPos, vec3 boxPos, float boxSize) {\n    vec3 dim = vec3(boxSize);\n    vec3 p = rayPos + boxPos;\n    vec3 q = p;\n\n    //BEND\n    // const float k = 1.0; // or some other amount\n    // float kBendAnimated = 0.0;\n    // float kTwistAnimated = 0.0;\n\n    float cBend = cos(kBend * p.x);\n    float sBend = sin(kBend * p.x);\n    mat2  mBend = mat2(cBend,-sBend,sBend,cBend);\n    q = vec3(mBend*p.xy,p.z);\n\n    // const float k = 10.0; // or some other amount\n    float cTwist = cos(kTwist * p.y);\n    float sTwist = sin(kTwist * p.y);\n    mat2  mTwist = mat2(cTwist,-sTwist,sTwist,cTwist);\n    q = vec3(mTwist*q.xz,q.y);\n\n    // q = rotateX(objRot.x) * rotateY(objRot.y) * rotateZ(objRot.z) * q;\n    q = rotateX(revX) * q;\n    q = rotateZ(revZ) * q;\n    q = rotateY(revY) * q;\n    q = rotateX(camRot.x) * rotateY(camRot.y) * rotateZ(camRot.z) * q;\n    // q = q + vec3(dim.x * dpr, 0.0, 0.0);\n\n    // vec3 p1 =  rotateX(camRot.x) * rotateY(camRot.y) * rotateZ(camRot.z) * p;\n    float mf0 = 1.0;\n    float mf1 = 1.0;\n\n    vec3 posA01 = mix(posA0, posA1, mf0);\n    vec3 dimA01 = mix(dimA0, dimA1, mf0);\n    vec3 posB01 = mix(posB0, posB1, mf0);\n    vec3 dimB01 = mix(dimB0, dimB1, mf0);\n    vec3 posC01 = mix(posC0, posC1, mf0);\n    vec3 dimC01 = mix(dimC0, dimC1, mf0);\n    vec3 posD01 = mix(posD0, posD1, mf0);\n    vec3 dimD01 = mix(dimD0, dimD1, mf0);\n    vec3 posE01 = mix(posE0, posE1, mf0);\n    vec3 dimE01 = mix(dimE0, dimE1, mf0);\n    vec3 posF01 = mix(posF0, posF1, mf0);\n    vec3 dimF01 = mix(dimF0, dimF1, mf0);\n\n    vec3 posA = mix(posA01, posA2, mf1) * boxSize;\n    vec3 dimA = mix(dimA01, dimA2, mf1) * boxSize;\n    vec3 posB = mix(posB01, posB2, mf1) * boxSize;\n    vec3 dimB = mix(dimB01, dimB2, mf1) * boxSize;\n    vec3 posC = mix(posC01, posC2, mf1) * boxSize;\n    vec3 dimC = mix(dimC01, dimC2, mf1) * boxSize;\n    vec3 posD = mix(posD01, posD2, mf1) * boxSize;\n    vec3 dimD = mix(dimD01, dimD2, mf1) * boxSize;\n    vec3 posE = mix(posE01, posE2, mf1) * boxSize;\n    vec3 dimE = mix(dimE01, dimE2, mf1) * boxSize;\n    vec3 posF = mix(posF01, posF2, mf1) * boxSize;\n    vec3 dimF = mix(dimF01, dimF2, mf1) * boxSize;\n\n\n    float ab = unionSDF(boxSDF(q + posA, dimA),boxSDF(q + posB, dimB));\n    float cd = unionSDF(boxSDF(q + posC, dimC),boxSDF(q + posD, dimD));\n    float ef = unionSDF(boxSDF(q + posE, dimE),boxSDF(q + posF, dimF));\n\n  return unionSDF(ef,unionSDF(ab, cd));\n}\n\n\n/**\n * Signed distance function for a sphere centered at the origin with radius r.\n */\nfloat sphereSDF(vec3 p, float r) {\n    return length(p) - r;\n}\n\n/**\n * Signed distance function for an XY aligned cylinder centered at the origin with\n * height h and radius r.\n */\nfloat cylinderSDF(vec3 p, float h, float r) {\n    // How far inside or outside the cylinder the point is, radially\n    float inOutRadius = length(p.xy) - r;\n    \n    // How far inside or outside the cylinder is, axially aligned with the cylinder\n    float inOutHeight = abs(p.z) - h/2.0;\n    \n    // Assuming p is inside the cylinder, how far is it from the surface?\n    // Result will be negative or zero.\n    float insideDistance = min(max(inOutRadius, inOutHeight), 0.0);\n\n    // Assuming p is outside the cylinder, how far is it from the surface?\n    // Result will be positive or zero.\n    float outsideDistance = length(max(vec2(inOutRadius, inOutHeight), 0.0));\n    \n    return insideDistance + outsideDistance;\n}\n\nfloat map(float value, float min1, float max1, float min2, float max2) {\n  return min2 + (value - min1) * (max2 - min2) / (max1 - min1);\n}\n\n/**\n * Signed distance function describing the scene.\n * \n * Absolute value of the return value indicates the distance to the surface.\n * Sign indicates whether the point is inside or outside the surface,\n * negative indicating inside.\n */\nfloat sceneSDF(vec3 samplePoint) {\n\n	float boxSize = 0.2 * dpr;\n	float rf = cameraRotationFactor;\n	float speed = iTime / PI;\n\n\n    // Slowly spin the whole scene\n	// mat3 gr0 = rotateY(iTime / 2.0) * rotateX(iTime / 2.0);\n	// mat3 gr1 = rotateZ(globalRotation0.z) * rotateY(globalRotation0.y) * rotateX(globalRotation0.x);\n	// samplePoint = mix(gr0, gr1, rotationFactor) * samplePoint;\n\n	// samplePoint = rotateY(speed * rf) * rotateX(speed * rf) * rotateZ(globalRotation0.z * (1.0 - rf)) * rotateY(globalRotation0.y * (1.0 - rf)) * rotateX(globalRotation0.x * (1.0 - rf)) * samplePoint;\n\n	// vec3 gap = vec3(3.0,1.0,1.0);\n 	// samplePoint = samplePoint - samplePoint * round(samplePoint/gap);\n    // samplePoint = rotateX(camRot.x) * rotateY(camRot.y) * rotateZ(camRot.z) * samplePoint; //produces artefacts!\n\n	float mf = map(cos(iTime * morphSpeed), -1.0, 1.0, 0.0, 1.0) * morphFactor;\n	// float mf = morphFactor;\n\n	// float a = symbolSDF_A(samplePoint, vec3(0.0, 0.0, 0.0), vec3(boxSize, boxSize, boxSize));\n    float d = symbolSDF_D(samplePoint, vec3(0.0, 0.0, 0.0), 0.035 * dpr);\n    float e = symbolSDF_E(samplePoint, vec3(0.0, 0.0, 0.0), 0.035 * dpr);\n    float f = symbolSDF_F(samplePoint, vec3(0.0, 0.0, 0.0), 0.035 * dpr);\n	return d;\n}\n\n/**\n * Return the shortest distance from the eyepoint to the scene surface along\n * the marching direction. If no part of the surface is found between start and end,\n * return end.\n * \n * eye: the eye point, acting as the origin of the ray\n * marchingDirection: the normalized direction to march in\n * start: the starting distance away from the eye\n * end: the max distance away from the ey to march before giving up\n */\nfloat shortestDistanceToSurface(vec3 eye, vec3 marchingDirection, float start, float end) {\n    float depth = start;\n\n    for (int i = 0; i < MAX_MARCHING_STEPS; i++) {\n        vec3 p = eye + depth * marchingDirection;\n\n        float dist = sceneSDF(p);\n        if (dist < EPSILON) {\n			return depth;\n        }\n        depth += dist;\n        if (depth >= end) {\n            return end;\n        }\n    }\n    return end;\n}            \n\n/**\n * Return the normalized direction to march in from the eye point for a single pixel.\n * \n * fieldOfView: vertical field of view in degrees\n * size: resolution of the output image\n * fragCoord: the x,y coordinate of the pixel in the output image\n */\nvec3 rayDirection(float fieldOfView, vec2 size, vec2 fragCoord) {\n    vec2 xy = fragCoord - size / 2.0;\n    float z = size.y / tan(radians(fieldOfView) / 2.0);\n    return normalize(vec3(xy, -z));\n}\n\n/**\n * Using the gradient of the SDF, estimate the normal on the surface at point p.\n */\nvec3 estimateNormal(vec3 p) {\n    return normalize(vec3(\n        sceneSDF(vec3(p.x + EPSILON, p.y, p.z)) - sceneSDF(vec3(p.x - EPSILON, p.y, p.z)),\n        sceneSDF(vec3(p.x, p.y + EPSILON, p.z)) - sceneSDF(vec3(p.x, p.y - EPSILON, p.z)),\n        sceneSDF(vec3(p.x, p.y, p.z  + EPSILON)) - sceneSDF(vec3(p.x, p.y, p.z - EPSILON))\n    ));\n}\n\n/**\n * Lighting contribution of a single point light source via Phong illumination.\n * \n * The vec3 returned is the RGB color of the light's contribution.\n *\n * k_a: Ambient color\n * k_d: Diffuse color\n * k_s: Specular color\n * alpha: Shininess coefficient\n * p: position of point being lit\n * eye: the position of the camera\n * lightPos: the position of the light\n * lightIntensity: color/intensity of the light\n *\n * See https://en.wikipedia.org/wiki/Phong_reflection_model#Description\n */\nvec3 phongContribForLight(vec3 k_d, vec3 k_s, float alpha, vec3 p, vec3 eye,\n                          vec3 lightPos, vec3 lightIntensity) {\n    vec3 N = estimateNormal(p);\n    vec3 L = normalize(lightPos - p);\n    vec3 V = normalize(eye - p);\n    vec3 R = normalize(reflect(-L, N));\n    \n    float dotLN = dot(L, N);\n    float dotRV = dot(R, V);\n    \n    if (dotLN < 0.0) {\n        // Light not visible from this point on the surface\n        return vec3(0.0, 0.0, 0.0);\n    } \n    \n    if (dotRV < 0.0) {\n        // Light reflection in opposite direction as viewer, apply only diffuse\n        // component\n        return lightIntensity * (k_d * dotLN);\n    }\n    return lightIntensity * (k_d * dotLN + k_s * pow(dotRV, alpha));\n}\n\n/**\n * Lighting via Phong illumination.\n * \n * The vec3 returned is the RGB color of that point after lighting is applied.\n * k_a: Ambient color\n * k_d: Diffuse color\n * k_s: Specular color\n * alpha: Shininess coefficient\n * p: position of point being lit\n * eye: the position of the camera\n *\n * See https://en.wikipedia.org/wiki/Phong_reflection_model#Description\n */\nvec3 phongIllumination(vec3 k_a, vec3 k_d, vec3 k_s, float alpha, vec3 p, vec3 eye) {\n    const vec3 ambientLight = 0.5 * vec3(1.0, 1.0, 1.0);\n    vec3 color = ambientLight * k_a;\n    \n    vec3 light1Pos = vec3(4.0 * sin(iTime),\n                          2.0,\n                          4.0 * cos(iTime));\n    vec3 light1Intensity = vec3(0.4, 0.4, 0.4);\n    \n    color += phongContribForLight(k_d, k_s, alpha, p, eye,\n                                  light1Pos,\n                                  light1Intensity);\n    \n    vec3 light2Pos = vec3(2.0 * sin(0.37 * iTime),\n                          2.0 * cos(0.37 * iTime),\n                          2.0);\n    vec3 light2Intensity = vec3(0.4, 0.4, 0.4);\n    \n    color += phongContribForLight(k_d, k_s, alpha, p, eye,\n                                  light2Pos,\n                                  light2Intensity);    \n    return color;\n}\n\n/**\n * Return a transform matrix that will transform a ray from view space\n * to world coordinates, given the eye point, the camera target, and an up vector.\n *\n * This assumes that the center of the camera is aligned with the negative z axis in\n * view space when calculating the ray marching direction. See rayDirection.\n */\nmat3 calcViewMatrix(vec3 eye, vec3 center, vec3 up) {\n    // Based on gluLookAt man page\n    vec3 f = normalize(center - eye);\n    vec3 s = normalize(cross(f, up));\n    vec3 u = cross(s, f);\n    return mat3(s, u, -f);\n}\n\nvec3 brandIllumination(vec3 norm) {\n	float colorFactor0 = clamp(dot(norm, colorPos0), 0.0, 1.0);\n	float colorFactor1 = clamp(dot(norm, colorPos1), 0.0, 1.0);\n	float colorFactor2 = clamp(dot(norm, colorPos2), 0.0, 1.0);\n\n	return color0 * colorFactor0 + color1 * colorFactor1 + color2 * colorFactor2;\n\n}\n\nvoid mainImage( out vec4 fragColor, in vec2 fragCoord )\n{\n	/*perspective camera\n	vec3 viewDir = rayDirection(45.0, iResolution.xy, fragCoord);\n\n    vec3 eye = vec3(8.0, 5.0 * sin(0.2 * iTime), 7.0);\n    \n    mat3 viewToWorld = calcViewMatrix(eye, vec3(0.0, 0.0, 0.0), vec3(0.0, 1.0, 0.0));\n    \n    vec3 worldDir = viewToWorld * viewDir;\n    \n    float dist = shortestDistanceToSurface(eye, worldDir, MIN_DIST, MAX_DIST);\n	*/\n\n	//orthographic camera\n	vec3 viewDir = vec3(0.0, 0.0, -1.0);\n\n	vec2 xy = (fragCoord - iResolution.xy*dpr*0.5)/iResolution.x;\n\n	// vec3 eye = vec3(8.0 + xy.x, 5.0 * sin(0.2 * iTime) xy.y, -7.0);\n    \n    vec3 worldDir = viewDir;\n    // float camZ = 10.0;\n    vec3 eye = vec3(xy + camPos.xy, camPos.z);\n    // eye = normalize(eye);\n	// vec3 gap = vec3(5.0);\n    // eye = eye - eye * round(eye/gap);\n    \n    float dist = shortestDistanceToSurface(eye, worldDir, MIN_DIST, MAX_DIST);\n\n    \n    if (dist > MAX_DIST - EPSILON) {\n        // Didn't hit anything\n        fragColor = vec4(0.0, 0.0, 0.0, 0.0);  // Fully transparent background\n        return;\n    }\n    \n    // The closest point on the surface to the eyepoint along the view ray\n    vec3 p = eye + dist * worldDir;\n\n    // Use the surface normal as the ambient color of the material\n	vec3 norm = estimateNormal(p);\n    vec3 K_a = (norm + vec3(1.0)) / 2.0;\n    vec3 K_d = K_a;\n    vec3 K_s = vec3(1.0, 1.0, 1.0);\n    float shininess = 10.0;\n    \n    vec3 colorPhong = phongIllumination(K_a, K_d, K_s, shininess, p, eye);\n	vec3 colorBrand = brandIllumination(norm);\n    float gamma = 1.4; //1.4 seems to be a good value\n    colorBrand = vec3(pow(colorBrand.x,gamma),pow(colorBrand.y,gamma),pow(colorBrand.z,gamma) );\n    float alpha = 1.0;  // You can adjust this value to control overall transparency\n    fragColor = vec4(colorBrand, alpha);\n}\n\nvoid main() {\n  mainImage(gl_FragColor, gl_FragCoord.xy);\n}",
                ]),
                i = l.qX(o, {
                  position: [
                    -1, -1, 0, 1, -1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1, 1, 0,
                  ],
                });
              return (
                requestAnimationFrame(function e(t) {
                  if (!o) return;
                  let s = window.devicePixelRatio || 1;
                  o.canvas instanceof HTMLCanvasElement && l.Lo(o.canvas, s),
                    o.viewport(0, 0, o.canvas.width, o.canvas.height);
                  let r = (t % 8e3) / 8e3,
                    c = {
                      iTime: t,
                      iResolution: [o.canvas.width, o.canvas.height, 1],
                      dpr: 1,
                      morphFactor: n.morphFactor.getValueAt(r),
                      kBend: n.kBend.getValueAt(r),
                      kTwist: n.kTwist.getValueAt(r),
                      camPos: [0, 0, 10],
                      camRot: [1.13, -0.4, -0.69],
                      revX: n.revX.getValueAt(r),
                      revY: n.revY.getValueAt(r),
                      revZ: n.revZ.getValueAt(r),
                    };
                  o.useProgram(a.program),
                    l.o8(o, a, i),
                    l.N9(a, c),
                    o.clear(o.COLOR_BUFFER_BIT | o.DEPTH_BUFFER_BIT),
                    l.y0(o, i),
                    requestAnimationFrame(e);
                }),
                () => {
                  e.current && e.current.removeChild(t);
                }
              );
            }, []),
            (0, o.jsx)("div", { ref: e, className: f().animationContainer })
          );
        },
        g = t(9089),
        b = t(7648),
        y = (e) => {
          let { metrics: n, isLoading: t } = e,
            [i, s] = (0, a.useState)(!1),
            [l, d] = (0, a.useState)(!1);
          a.useEffect(() => {
            let e = () => {
              let e = window.scrollY;
              if (e < window.innerHeight) {
                let n = document.querySelector(".".concat(r().content)),
                  t = document.querySelector(
                    ".".concat(r().backgroundImageWrapper)
                  ),
                  o = document.querySelector(".".concat(r().heroOverlay)),
                  a = document.querySelector(
                    ".".concat(r().animationContainer)
                  );
                l
                  ? (n &&
                      (n.style.transform = "translateY(".concat(
                        0.2 * e,
                        "px)"
                      )),
                    t &&
                      (t.style.transform =
                        "translateZ(-10px) scale(2) translateY(".concat(
                          0.05 * e,
                          "px)"
                        )),
                    o &&
                      (o.style.transform =
                        "translateZ(-5px) scale(1.5) translateY(".concat(
                          0.1 * e,
                          "px)"
                        )),
                    a &&
                      (a.style.transform = "translate(-50%, ".concat(
                        0.1 * e,
                        "px)"
                      )))
                  : (n &&
                      (n.style.transform = "translateY(".concat(
                        0.5 * e,
                        "px)"
                      )),
                    t &&
                      (t.style.transform =
                        "translateZ(-10px) scale(2) translateY(".concat(
                          0.2 * e,
                          "px)"
                        )),
                    o &&
                      (o.style.transform =
                        "translateZ(-5px) scale(1.5) translateY(".concat(
                          0.3 * e,
                          "px)"
                        )),
                    a &&
                      (a.style.transform =
                        "translateZ(-3px) scale(1.3) translateY(".concat(
                          0.4 * e,
                          "px)"
                        )));
              }
            };
            return (
              window.addEventListener("scroll", e),
              () => window.removeEventListener("scroll", e)
            );
          }, [l]),
            a.useEffect(() => {
              if (t) {
                let e = setTimeout(() => {
                  s(!0);
                }, 3e3);
                return () => clearTimeout(e);
              }
              s(!0);
            }, [t]),
            (0, a.useEffect)(() => {
              let e = () => {
                d(window.innerWidth <= 768);
              };
              return (
                e(),
                window.addEventListener("resize", e),
                () => window.removeEventListener("resize", e)
              );
            }, []);
          let m = (e) =>
            e >= 1e6
              ? "".concat((e / 1e6).toFixed(1), "M+")
              : e >= 1e3
              ? "".concat((e / 1e3).toFixed(1), "K+")
              : e.toString();
          return (0, o.jsx)("section", {
            className: r().hero,
            children: (0, o.jsxs)("div", {
              className: r().parallaxWrapper,
              children: [
                (0, o.jsx)("div", { className: r().heroOverlay }),
                (0, o.jsx)("div", {
                  className: r().backgroundImageWrapper,
                  children: (0, o.jsx)(c.default, {
                    src: "/images/reactor.jpg",
                    layout: "fill",
                    objectFit: "cover",
                    quality: 100,
                    alt: "Reactor",
                    className: r().backgroundImage,
                  }),
                }),
                !l && (0, o.jsx)(_, {}),
                (0, o.jsxs)("div", {
                  className: r().content,
                  children: [
                    (0, o.jsx)("div", {
                      className: r().subtitle,
                      children: (0, o.jsx)("p", {
                        children:
                          "The Decentralized Network for Multimodal AI and Robotics",
                      }),
                    }),
                    (0, o.jsx)("div", {
                      className: r().explainer,
                      children: (0, o.jsx)("p", {
                        children:
                          "Ecube rewards users for capturing real-world hand-eye and task data, making  it available for robotics and multimodal AI.",
                      }),
                    }),
                    (0, o.jsxs)("div", {
                      className: r().metrics,
                      children: [
                        (0, o.jsxs)("div", {
                          className: r().metricItem,
                          children: [
                            (0, o.jsx)("span", {
                              className: ""
                                .concat(r().metricNumber, " ")
                                .concat(t ? r().loading : "", " ")
                                .concat(i ? r().animate : ""),
                              children: t
                                ? "-"
                                : n.totalUploads
                                ? m(n.totalUploads)
                                : "-",
                            }),
                            (0, o.jsxs)("span", {
                              className: r().metricLabel,
                              children: [
                                (0, o.jsx)(g.ekl, {
                                  className: r().metricIcon,
                                }),
                                " ",
                                l ? "Points" : "Data Points",
                              ],
                            }),
                          ],
                        }),
                        (0, o.jsxs)("div", {
                          className: r().metricItem,
                          children: [
                            (0, o.jsx)("span", {
                              className: ""
                                .concat(r().metricNumber, " ")
                                .concat(t ? r().loading : "", " ")
                                .concat(i ? r().animate : ""),
                              children: t
                                ? "-"
                                : n.totalSize
                                ? ((e) => {
                                    let n = ["B", "KB", "MB", "GB", "TB", "PB"],
                                      t = e,
                                      o = 0;
                                    for (; t >= 1024 && o < n.length - 1; )
                                      (t /= 1024), o++;
                                    return "".concat(t.toFixed(1)).concat(n[o]);
                                  })(n.totalSize)
                                : "-",
                            }),
                            (0, o.jsxs)("span", {
                              className: r().metricLabel,
                              children: [
                                (0, o.jsx)(g.Op, { className: r().metricIcon }),
                                " ",
                                l ? "Collected" : "Data Collected",
                              ],
                            }),
                          ],
                        }),
                        (0, o.jsxs)("div", {
                          className: r().metricItem,
                          children: [
                            (0, o.jsx)("span", {
                              className: ""
                                .concat(r().metricNumber, " ")
                                .concat(t ? r().loading : "", " ")
                                .concat(i ? r().animate : ""),
                              children: t
                                ? "-"
                                : n.totalUsers
                                ? m(n.totalUsers)
                                : "-",
                            }),
                            (0, o.jsxs)("span", {
                              className: r().metricLabel,
                              children: [
                                (0, o.jsx)(g.Xws, {
                                  className: r().metricIcon,
                                }),
                                " Collectors",
                              ],
                            }),
                          ],
                        }),
                        (0, o.jsxs)("div", {
                          className: r().metricItem,
                          children: [
                            (0, o.jsx)("span", {
                              className: ""
                                .concat(r().metricNumber, " ")
                                .concat(t ? r().loading : "", " ")
                                .concat(i ? r().animate : ""),
                              children: t ? "-" : "70+",
                            }),
                            (0, o.jsxs)("span", {
                              className: r().metricLabel,
                              children: [
                                (0, o.jsx)(g.ssk, {
                                  className: r().metricIcon,
                                }),
                                " Countries",
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    l &&
                      (0, o.jsx)("div", {
                        className: r().animationContainer,
                        children: (0, o.jsx)(_, {}),
                      }),
                    (0, o.jsx)("div", {
                      className: r().bottomContent,
                      children: (0, o.jsxs)("div", {
                        className: r().actionButtons,
                        children: [
                          (0, o.jsxs)("a", {
                            href: "https://www.dextools.io/app/en/token-race",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: r().actionButton,
                            children: [
                              "Launch App ",
                              (0, o.jsx)("span", {
                                className: r().externalIcon,
                                children: "↗",
                              }),
                            ],
                          }),
                          (0, o.jsx)(b.default, {
                            href: "/request",
                            className: r().actionButton,
                            children: "Request Data",
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
          });
        },
        w = t(7018),
        S = t.n(w),
        D = t(5424),
        j = t(2040),
        z = () => {
          let [e] = (0, D.Ku)({
            words: ["The Ecube App"],
            typeSpeed: 100,
            loop: 1,
            delaySpeed: 1500,
          });
          return (0, o.jsx)("section", {
            id: "eidon-app",
            className: S().section,
            children: (0, o.jsxs)("div", {
              className: S().content,
              children: [
                (0, o.jsxs)("h2", {
                  className: S().title,
                  children: [e, (0, o.jsx)(D.CF, { cursorStyle: "_" })],
                }),
                (0, o.jsxs)("div", {
                  className: S().grid,
                  children: [
                    (0, o.jsxs)("div", {
                      className: S().questInfo,
                      children: [
                        (0, o.jsxs)("p", {
                          children: [
                            (0, o.jsx)("span", {
                              className: S().quest,
                              children: "Ecube Quests",
                            }),
                            " empower you to explore your every day world while claiming a stake in the future of AI. You decide what Quests to complete, how to get compensated, and how much time you want to spend.",
                          ],
                        }),
                        (0, o.jsxs)("ol", {
                          className: S().steps,
                          children: [
                            (0, o.jsxs)("li", {
                              children: [
                                (0, o.jsx)("h4", {
                                  children: "Browse available Quests",
                                }),
                                (0, o.jsxs)("p", {
                                  children: [
                                    "Explore a wide range of ",
                                    (0, o.jsx)("span", {
                                      className: S().quest,
                                      children: "Quests",
                                    }),
                                    " on the ",
                                    (0, o.jsxs)("a", {
                                      href: "https://www.dextools.io/app/en/token-race",
                                      target: "_blank",
                                      rel: "noopener noreferrer",
                                      children: [
                                        (0, o.jsx)("span", {
                                          className: S().green,
                                        }),
                                        "Ecube App",
                                        (0, o.jsx)("span", {
                                          className: S().green,
                                        }),
                                      ],
                                    }),
                                    ". Choose the one that aligns with your current environment, available resources, and interests.",
                                  ],
                                }),
                              ],
                            }),
                            (0, o.jsxs)("li", {
                              children: [
                                (0, o.jsx)("h4", {
                                  children: "Collect and submit data",
                                }),
                                (0, o.jsx)("p", {
                                  children:
                                    "Follow the instructions to collect high-quality data using your device. Once you've gathered the required information, submit it through the app for verification and processing.",
                                }),
                              ],
                            }),
                            (0, o.jsxs)("li", {
                              children: [
                                (0, o.jsx)("h4", {
                                  children:
                                    "Earn rewards for your contributions",
                                }),
                                (0, o.jsx)("p", {
                                  children:
                                    "Receive compensation for your valuable data contributions. Your participation helps shape the future of AI while allowing you to earn rewards for your efforts.",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, o.jsxs)("div", {
                      className: S().imageContent,
                      children: [
                        (0, o.jsxs)("div", {
                          className: S().imageWrapper,
                          children: [
                            (0, o.jsx)(c.default, {
                              src: "/images/quest.webp",
                              alt: "Eidon App Interface",
                              width: 430,
                              height: 430,
                              className: S().appImage,
                            }),
                            (0, o.jsx)("div", { className: S().imageOverlay }),
                          ],
                        }),
                        (0, o.jsxs)("div", {
                          className: S().imageWrapper,
                          children: [
                            (0, o.jsx)(c.default, {
                              src: "/images/quest2.webp",
                              alt: "Quest Details Screen",
                              width: 430,
                              height: 430,
                              className: S().appImage,
                            }),
                            (0, o.jsx)("div", { className: S().imageOverlay }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          });
        },
        B = t(3544),
        R = t.n(B),
        N = () => {
          let [e] = (0, D.Ku)({
            words: ["Decentralized Robotics"],
            typeSpeed: 100,
            loop: 1,
            delaySpeed: 1500,
          });
          return (0, o.jsx)("section", {
            id: "decentralized-robotics",
            className: R().section,
            children: (0, o.jsxs)("div", {
              className: R().content,
              children: [
                (0, o.jsxs)("h2", {
                  className: R().title,
                  children: [e, (0, o.jsx)(D.CF, { cursorStyle: "_" })],
                }),
                (0, o.jsx)("div", {
                  className: "".concat(R().grid, " ").concat(R().fullWidthGrid),
                  children: (0, o.jsxs)("div", {
                    className: R().networkInfo,
                    style: { gridColumn: "1 / -1", position: "relative" },
                    children: [
                      (0, o.jsx)("div", {
                        className: R().roboticHandContainer,
                        children: (0, o.jsx)(c.default, {
                          src: "/images/robotic-hand.png",
                          alt: "Robotic Hand",
                          width: 600,
                          height: 800,
                          className: R().roboticHandImage,
                          priority: !0,
                        }),
                      }),
                      (0, o.jsxs)("div", {
                        className: R().frontierTextContent,
                        children: [
                          (0, o.jsx)("h3", {
                            className: R().sectionTitle,
                            children: "Frontier Robotics Data",
                          }),
                          (0, o.jsxs)("p", {
                            children: [
                              "The next leap in humanoid robotics requires more than just online text or curated videos — it demands ",
                              (0, o.jsx)("span", {
                                className: R().highlight,
                                children: "frontier data",
                              }),
                              " from ",
                              (0, o.jsx)("span", {
                                className: R().highlight,
                                children: "real-world",
                              }),
                              " scenarios at scale.",
                            ],
                          }),
                          (0, o.jsxs)("p", {
                            children: [
                              "By uniting a global community of contributors through crypto-economic incentives, we aim to collect ",
                              (0, o.jsx)("span", {
                                className: R().highlight,
                                children: "over one billion minutes",
                              }),
                              " of high-quality video and dexterity task data, ",
                              (0, o.jsx)("span", {
                                className: R().highlight,
                                children:
                                  "driving an LLM-like breakthrough in embodied AI",
                              }),
                              ".",
                            ],
                          }),
                          (0, o.jsx)("p", {
                            children:
                              "Earn rewards, push the boundaries of robotics, and be part of the world's largest decentralized robotics network.",
                          }),
                          (0, o.jsxs)(j.Z, {
                            onClick: () =>
                              window.open(
                                "https://telegram.org/",
                                "_blank",
                                "noopener,noreferrer"
                              ),
                            variant: "transparent",
                            size: "small",
                            className: ""
                              .concat(R().networkButton, " ")
                              .concat(R().externalButton),
                            children: [
                              "Join the Community ",
                              (0, o.jsx)("span", {
                                className: R().externalIcon,
                                children: "↗",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                (0, o.jsxs)("div", {
                  className: R().grid,
                  children: [
                    (0, o.jsxs)("div", {
                      className: R().imageContent,
                      children: [
                        (0, o.jsxs)("div", {
                          className: R().imageWrapper,
                          children: [
                            (0, o.jsx)(c.default, {
                              src: "/images/roboticz.jpeg",
                              width: 430,
                              height: 430,
                              alt: "Robot Arm",
                              className: R().appImage,
                            }),
                            (0, o.jsx)("div", { className: R().imageOverlay }),
                          ],
                        }),
                        (0, o.jsxs)("div", {
                          className: R().imageWrapper,
                          children: [
                            (0, o.jsx)(c.default, {
                              src: "/images/robot-arm.jpeg",
                              width: 430,
                              height: 430,
                              alt: "Robotics",
                              className: R().appImage,
                            }),
                            (0, o.jsx)("div", { className: R().imageOverlay }),
                          ],
                        }),
                      ],
                    }),
                    (0, o.jsxs)("div", {
                      className: R().networkInfo,
                      children: [
                        (0, o.jsx)("h3", {
                          className: R().sectionTitle,
                          children: "Custom Robotics Hardware",
                        }),
                        (0, o.jsx)("p", {
                          children:
                            "We develop devices ranging from finger-tracking gloves and eye-tracking glasses to future robotic arms—that enable mass-scale data collection for embodied AI.",
                        }),
                        (0, o.jsx)("p", {
                          children:
                            "By unifying first-person (glasses), environmental (phones), and dexterity (gloves) data in a single ecosystem, we empower a crypto-incentivized community to push robotics to unprecedented scale.",
                        }),
                        (0, o.jsxs)("div", {
                          className: R().hardwareFeatures,
                          children: [
                            (0, o.jsxs)("div", {
                              className: R().featureItem,
                              children: [
                                (0, o.jsx)("h4", {
                                  children: "Holistic Data Ecosystem",
                                }),
                                (0, o.jsx)("p", {
                                  children:
                                    "Phones, glasses, and gloves converge to capture diverse perspectives—covering everything from first-person vision to environmental context—fueling robust, adaptable AI models.",
                                }),
                              ],
                            }),
                            (0, o.jsxs)("div", {
                              className: R().featureItem,
                              children: [
                                (0, o.jsx)("h4", {
                                  children: "Decentralized Ownership",
                                }),
                                (0, o.jsx)("p", {
                                  children:
                                    "Submissions are recorded on-chain, ensuring transparent collaboration and censorship resistance. Contributors earn perpetual rewards for their data, forging an unbreakable chain of progress toward an embodied AI society.",
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, o.jsx)("p", {
                          className: R().pilotText,
                          children:
                            "Launch APP below to participate in the Ecube Gloves Pilot. It's free and open to everyone.",
                        }),
                        (0, o.jsxs)(j.Z, {
                          onClick: () =>
                            window.open(
                              "https://www.dextools.io/app/en/token-race",
                              "_blank",
                              "noopener,noreferrer"
                            ),
                          variant: "transparent",
                          size: "small",
                          className: ""
                            .concat(R().sequencerButton, " ")
                            .concat(R().externalButton),
                          children: [
                            "Launch APP ",
                            (0, o.jsx)("span", {
                              className: R().externalIcon,
                              children: "↗",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          });
        },
        C = t(672),
        F = t.n(C);
      let k = (0, t(166).default)(
        () =>
          Promise.all([t.e(326), t.e(212), t.e(75), t.e(666)]).then(
            t.bind(t, 6409)
          ),
        {
          loadableGenerated: { webpack: () => [6409] },
          ssr: !1,
          loading: () =>
            (0, o.jsx)("div", {
              className: F().mapLoading,
              children: (0, o.jsx)("div", {
                className: F().loadingIndicator,
                children: "Loading map...",
              }),
            }),
        }
      );
      var q = () =>
          (0, o.jsx)("section", {
            id: "services",
            className: F().section,
            children: (0, o.jsxs)("div", {
              className: F().content,
              children: [
                (0, o.jsx)("h2", {
                  className: F().title,
                  children: "Our Services",
                }),
                (0, o.jsx)("p", {
                  className: F().subtitle,
                  children:
                    "Empowering multimodal AI and robotics innovation with tailored data solutions:",
                }),
                (0, o.jsxs)("div", {
                  className: F().servicesGrid,
                  children: [
                    (0, o.jsxs)("div", {
                      className: F().serviceCard,
                      children: [
                        (0, o.jsx)("div", {
                          className: F().serviceIconWrapper,
                          children: (0, o.jsx)(g.Dmm, {
                            className: F().serviceIcon,
                          }),
                        }),
                        (0, o.jsx)("h3", {
                          className: F().serviceTitle,
                          children: "Bespoke Data Collection",
                        }),
                        (0, o.jsx)("p", {
                          className: F().serviceDescription,
                          children:
                            "Launch custom data collection campaigns to capture uniquely tailored hand dexterity, video, audio, and image data.",
                        }),
                        (0, o.jsx)(b.default, {
                          href: "/request",
                          className: F().serviceButton,
                          children: "Request Custom Data",
                        }),
                      ],
                    }),
                    (0, o.jsxs)("div", {
                      className: F().serviceCard,
                      children: [
                        (0, o.jsx)("div", {
                          className: F().serviceIconWrapper,
                          children: (0, o.jsx)(g.i1q, {
                            className: F().serviceIcon,
                          }),
                        }),
                        (0, o.jsx)("h3", {
                          className: F().serviceTitle,
                          children: "Browse Existing Datasets",
                        }),
                        (0, o.jsx)("p", {
                          className: F().serviceDescription,
                          children:
                            "Access 30+ out of distribution multimodal datasets, spanning themes from multiracial images, object handling, and english accents.",
                        }),
                        // (0, o.jsxs)("a", {
                        //   href: "https://market.eidon.ai",
                        //   target: "_blank",
                        //   rel: "noopener noreferrer",
                        //   className: F().serviceButton,
                        //   children: [
                        //     "Browse Datasets ",
                        //     (0, o.jsx)("span", {
                        //       className: F().externalIcon,
                        //       children: "↗",
                        //     }),
                        //   ],
                        // }),
                      ],
                    }),
                    (0, o.jsxs)("div", {
                      className: F().serviceCard,
                      children: [
                        (0, o.jsx)("div", {
                          className: F().serviceIconWrapper,
                          children: (0, o.jsx)(g.fxx, {
                            className: F().serviceIcon,
                          }),
                        }),
                        (0, o.jsx)("h3", {
                          className: F().serviceTitle,
                          children: "Data Labeling Solutions",
                        }),
                        (0, o.jsx)("p", {
                          className: F().serviceDescription,
                          children:
                            "Process your data through a distributed network of human labelers to create high quality, accurate, and diverse datasets.",
                        }),
                        (0, o.jsx)("a", {
                          href: "/labeling",
                          className: F().serviceButton,
                          children: "Explore Labeling",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, o.jsxs)("div", {
                  className: F().detailedServiceSection,
                  children: [
                    (0, o.jsxs)("div", {
                      className: F().firstRow,
                      children: [
                        (0, o.jsx)("h3", { children: "How it works" }),
                        (0, o.jsx)("p", {
                          children:
                            "Ecube is powered by a network of 12,000+ contributors across 70+ countries who are rewarded for their data contributions, creating a perpetually expanding ecosystem of diverse multimodal data and labeling power.",
                        }),
                        (0, o.jsx)("p", {
                          children:
                            "All value flows directly to the contributors, ensuring fair compensation for their data and labels, and creating a market dynamic for data services that allows us to scale far beyond what is possible with traditional data collection and labeling methods.",
                        }),
                      ],
                    }),
                    (0, o.jsxs)("div", {
                      className: F().contentRow,
                      children: [
                        (0, o.jsx)("div", {
                          className: F().dataCollectionContainer,
                          children: (0, o.jsx)(c.default, {
                            src: "/images/data-collectionz.png",
                            alt: "Data Collection",
                            width: 600,
                            height: 800,
                            className: F().dataCollectionImage,
                            priority: !0,
                          }),
                        }),
                        (0, o.jsxs)("div", {
                          className: F().dataCollectionTextContent,
                          children: [
                            (0, o.jsxs)("ol", {
                              className: F().workflowSteps,
                              children: [
                                (0, o.jsxs)("li", {
                                  children: [
                                    (0, o.jsx)("h4", {
                                      children: "Make your request",
                                    }),
                                    (0, o.jsx)("p", {
                                      children:
                                        "Define your data needs - either labelling or data collection needs, alongside with any specialized parameters needed for your project. Our intuitive interface makes it easy to communicate exactly what you're looking for.",
                                    }),
                                  ],
                                }),
                                (0, o.jsxs)("li", {
                                  children: [
                                    (0, o.jsx)("h4", {
                                      children: "Make a bid for your request",
                                    }),
                                    (0, o.jsx)("p", {
                                      children:
                                        "Set your budget and timeline to match your needs. The marketplace ensures fair pricing based on complexity, volume, supply of data contributors, and specialization of data, giving you control over the costs.",
                                    }),
                                  ],
                                }),
                                (0, o.jsxs)("li", {
                                  children: [
                                    (0, o.jsx)("h4", {
                                      children:
                                        "Your request gets fulfilled by the network",
                                    }),
                                    (0, o.jsx)("p", {
                                      children:
                                        "Our global community of contributors works to deliver high-quality, diverse data that matches your specifications. All submissions pass through our quality assurance system, and can be monitored and tracked on the Ecube Marketplace Dashboard.",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, o.jsxs)("div", {
                              className: F().buttonContainer,
                              children: [
                                (0, o.jsxs)(b.default, {
                                  href: "/labeling",
                                  className: F().dataCollectionButton,
                                  children: [
                                    "Explore Labeling ",
                                    (0, o.jsx)("span", {
                                      className: F().externalIcon,
                                      children: "↗",
                                    }),
                                  ],
                                }),
                                (0, o.jsx)(b.default, {
                                  href: "/request",
                                  className: F().dataCollectionButton,
                                  children: "Request Data",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, o.jsxs)("div", {
                  className: F().fullWidthMapContainer,
                  children: [
                    (0, o.jsxs)("div", {
                      className: F().mapTitle,
                      children: [
                        (0, o.jsx)("h3", { children: "A Global Data Network" }),
                        (0, o.jsx)("p", {
                          children:
                            "70+ countries contributing to some of the most diverse multimodal data in the world",
                        }),
                      ],
                    }),
                    (0, o.jsx)(k, {}),
                  ],
                }),
              ],
            }),
          }),
        I = t(2834),
        T = () => {
          let [e, n] = (0, a.useState)({
              totalUsers: 0,
              totalUploads: 0,
              totalSize: 0,
            }),
            [t, s] = (0, a.useState)(!0);
          return (
            (0, a.useEffect)(() => {
              (async () => {
                try {
                  let e = await fetch("/api/metrics?endpoint=general");
                  if (!e.ok) throw Error("Failed to fetch metrics");
                  let t = await e.json(),
                    o = {
                      totalUsers: t.main.totalUsers || 0,
                      totalUploads:
                        (t.main.totalUploads || 0) + (t.dev.totalUploads || 0),
                      totalSize:
                        (t.main.totalSize || 0) + (t.dev.totalSize || 0),
                    };
                  n(o);
                } catch (e) {
                  console.error("Error fetching metrics:", e);
                } finally {
                  s(!1);
                }
              })();
            }, []),
            (0, o.jsxs)("div", {
              className: "terminal-container",
              children: [
                (0, o.jsx)(i.Z, {}),
                (0, o.jsxs)("main", {
                  className: "terminal-content",
                  children: [
                    (0, o.jsx)(y, { metrics: e, isLoading: t }),
                    (0, o.jsxs)("div", {
                      className: "terminal-sections",
                      children: [
                        (0, o.jsx)(N, {}),
                        (0, o.jsx)(q, {}),
                        (0, o.jsx)(z, {}),
                      ],
                    }),
                    (0, o.jsx)(I.Z, {}),
                  ],
                }),
              ],
            })
          );
        };
    },
    1167: function (e) {
      e.exports = {
        animationContainer: "EidonAnimation_animationContainer__C0w5F",
        webgl: "EidonAnimation_webgl__BRnfR",
      };
    },
    3544: function (e) {
      e.exports = {
        section: "DecentralizedRobotics_section__XTTt5",
        content: "DecentralizedRobotics_content__w8Tan",
        title: "DecentralizedRobotics_title__1sI4D",
        grid: "DecentralizedRobotics_grid__ngphJ",
        fullWidthGrid: "DecentralizedRobotics_fullWidthGrid__gN_jM",
        networkInfo: "DecentralizedRobotics_networkInfo__vEZdp",
        roboticHandContainer:
          "DecentralizedRobotics_roboticHandContainer__qPZqc",
        roboticHandImage: "DecentralizedRobotics_roboticHandImage__mWp1E",
        frontierTextContent: "DecentralizedRobotics_frontierTextContent__F8Cdh",
        dataCollectionContainer:
          "DecentralizedRobotics_dataCollectionContainer__kdphQ",
        dataCollectionImage: "DecentralizedRobotics_dataCollectionImage___duFc",
        dataCollectionTextContent:
          "DecentralizedRobotics_dataCollectionTextContent__IDVDr",
        sectionTitle: "DecentralizedRobotics_sectionTitle__qVdvh",
        hardwareFeatures: "DecentralizedRobotics_hardwareFeatures__lkA2U",
        featureItem: "DecentralizedRobotics_featureItem__R5W2D",
        stats: "DecentralizedRobotics_stats__2x8ZO",
        statItem: "DecentralizedRobotics_statItem__izK_1",
        statNumber: "DecentralizedRobotics_statNumber__AXMPU",
        statLabel: "DecentralizedRobotics_statLabel__yOsed",
        chartWrapper: "DecentralizedRobotics_chartWrapper__8_fIB",
        statsGrid: "DecentralizedRobotics_statsGrid__eZ5As",
        statValue: "DecentralizedRobotics_statValue__8SF_R",
        imageWrapper: "DecentralizedRobotics_imageWrapper__yDfMT",
        mapContainer: "DecentralizedRobotics_mapContainer__sVUPc",
        mapLoading: "DecentralizedRobotics_mapLoading__Wqi95",
        loadingIndicator: "DecentralizedRobotics_loadingIndicator__aSMSG",
        appImage: "DecentralizedRobotics_appImage__sqFob",
        imageOverlay: "DecentralizedRobotics_imageOverlay__fO64b",
        docsButton: "DecentralizedRobotics_docsButton__qv9bn",
        quest: "DecentralizedRobotics_quest__8xUqZ",
        imageContent: "DecentralizedRobotics_imageContent__5G1vc",
        highlight: "DecentralizedRobotics_highlight__rziFt",
        subtlePulse: "DecentralizedRobotics_subtlePulse__RVvGt",
        networkButton: "DecentralizedRobotics_networkButton__1yx7k",
        buttonGlow: "DecentralizedRobotics_buttonGlow__WcJ5t",
        externalButton: "DecentralizedRobotics_externalButton__l_gBk",
        externalIcon: "DecentralizedRobotics_externalIcon__Owwta",
        emojiLine: "DecentralizedRobotics_emojiLine__85jlk",
        roleEmoji: "DecentralizedRobotics_roleEmoji__CJzqT",
        socialButtons: "DecentralizedRobotics_socialButtons__OMFxx",
        socialButton: "DecentralizedRobotics_socialButton__Td_vM",
        sequencerButton: "DecentralizedRobotics_sequencerButton__AirpV",
        pilotText: "DecentralizedRobotics_pilotText__U2oC2",
        mobileHandFloat: "DecentralizedRobotics_mobileHandFloat__rDhhX",
        sectionSubtitle: "DecentralizedRobotics_sectionSubtitle__YtPpf",
        fullWidthMapContainer:
          "DecentralizedRobotics_fullWidthMapContainer__zw2qz",
        mapTitle: "DecentralizedRobotics_mapTitle__KMlA6",
      };
    },
    4861: function (e) {
      e.exports = {
        hero: "Hero_hero__sbIHl",
        parallaxWrapper: "Hero_parallaxWrapper__ccIEW",
        heroOverlay: "Hero_heroOverlay__e_xcM",
        heroFlicker: "Hero_heroFlicker__Efinv",
        animationCanvas: "Hero_animationCanvas__8KUcW",
        backgroundImageWrapper: "Hero_backgroundImageWrapper__P7duD",
        backgroundImage: "Hero_backgroundImage__9sKeT",
        content: "Hero_content__pgel1",
        subtitle: "Hero_subtitle__k63Rl",
        explainer: "Hero_explainer__JbjV8",
        metrics: "Hero_metrics__gOfM4",
        metricItem: "Hero_metricItem__UepKs",
        metricNumber: "Hero_metricNumber__B427d",
        metricPulse: "Hero_metricPulse__He1fU",
        metricLabel: "Hero_metricLabel__9sBuC",
        metricIcon: "Hero_metricIcon__LeuRO",
        animate: "Hero_animate__DxycR",
        fadeInRight: "Hero_fadeInRight__aZspe",
        typingBand: "Hero_typingBand__U2QJ8",
        fadeOut: "Hero_fadeOut__j_rdZ",
        title: "Hero_title__IAc43",
        eidon: "Hero_eidon__GsqIy",
        aiMobile: "Hero_aiMobile__tvlka",
        actionButton: "Hero_actionButton__dbCNz",
        buttonGlow: "Hero_buttonGlow__XDSco",
        arrow: "Hero_arrow__DBbgw",
        externalIcon: "Hero_externalIcon__WRT0R",
        bottomContent: "Hero_bottomContent__ewFQg",
        animationContainer: "Hero_animationContainer__CmkCZ",
        actionButtons: "Hero_actionButtons__cu_Nf",
        loading: "Hero_loading__A3AiW",
        shimmer: "Hero_shimmer__pSe2n",
        voidLink: "Hero_voidLink__djB0V",
        linkContainer: "Hero_linkContainer__9yjQf",
        separator: "Hero_separator__zyyhD",
        fadeInUp: "Hero_fadeInUp__rjysM",
      };
    },
    672: function (e) {
      e.exports = {
        section: "OurServices_section__35H17",
        content: "OurServices_content__61oRk",
        title: "OurServices_title__TvAXr",
        subtitle: "OurServices_subtitle__O4MB8",
        servicesGrid: "OurServices_servicesGrid__RH5sj",
        serviceCard: "OurServices_serviceCard__KO49V",
        serviceIconWrapper: "OurServices_serviceIconWrapper__qtyZR",
        serviceIcon: "OurServices_serviceIcon__2VwqD",
        serviceTitle: "OurServices_serviceTitle__IS2Jk",
        serviceDescription: "OurServices_serviceDescription__JGXSr",
        serviceButton: "OurServices_serviceButton__44yEb",
        buttonGlow: "OurServices_buttonGlow__0av_H",
        arrow: "OurServices_arrow__ulnL5",
        externalIcon: "OurServices_externalIcon__1SFVj",
        serviceButtonMuted: "OurServices_serviceButtonMuted__OuIPn",
        detailedServiceSection: "OurServices_detailedServiceSection__CXCzA",
        firstRow: "OurServices_firstRow__0A5dc",
        contentRow: "OurServices_contentRow__v2gC5",
        dataCollectionContainer: "OurServices_dataCollectionContainer__7NAe2",
        dataCollectionImage: "OurServices_dataCollectionImage__XWItx",
        dataCollectionTextContent:
          "OurServices_dataCollectionTextContent__AVNeY",
        buttonContainer: "OurServices_buttonContainer__lqwLO",
        dataCollectionButton: "OurServices_dataCollectionButton__XgqAF",
        workflowSteps: "OurServices_workflowSteps__xHENC",
        featureGrid: "OurServices_featureGrid__NFsaY",
        featureItem: "OurServices_featureItem__ydp5_",
        featureIconWrapper: "OurServices_featureIconWrapper__RFHZr",
        featureIcon: "OurServices_featureIcon__mgS3P",
        featureContent: "OurServices_featureContent__e8o8v",
        fullWidthMapContainer: "OurServices_fullWidthMapContainer__uOCNM",
        mapContainer: "OurServices_mapContainer__bZtfI",
        mapTitle: "OurServices_mapTitle__rZ3lc",
        mapLoading: "OurServices_mapLoading__ByIes",
        loadingIndicator: "OurServices_loadingIndicator__lrAQA",
        loadingText: "OurServices_loadingText__fCHV0",
      };
    },
    7018: function (e) {
      e.exports = {
        section: "TheEidonApp_section__DeHr0",
        content: "TheEidonApp_content__5O_It",
        grid: "TheEidonApp_grid__a1ZQ4",
        title: "TheEidonApp_title__iczGz",
        questInfo: "TheEidonApp_questInfo__P1Pm_",
        green: "TheEidonApp_green__GN58g",
        quest: "TheEidonApp_quest__Plqpf",
        steps: "TheEidonApp_steps__o7GP2",
        launchButton: "TheEidonApp_launchButton__CT3vI",
        imageContent: "TheEidonApp_imageContent__e6EEs",
        imageWrapper: "TheEidonApp_imageWrapper__68lQD",
        appImage: "TheEidonApp_appImage__gflvZ",
      };
    },
  },
  function (e) {
    e.O(0, [260, 699, 750, 726, 957, 763, 971, 117, 744], function () {
      return e((e.s = 8350));
    }),
      (_N_E = e.O());
  },
]);
