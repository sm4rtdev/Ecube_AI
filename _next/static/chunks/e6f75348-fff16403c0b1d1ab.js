"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [750],
  {
    3115: function (e, t, r) {
      let n, o;
      r.d(t, {
        EK: function () {
          return e$;
        },
        Lo: function () {
          return eW;
        },
        N9: function () {
          return function e(t, ...r) {
            let n = t.uniformSetters || t,
              o = r.length;
            for (let t = 0; t < o; ++t) {
              let o = r[t];
              if (Array.isArray(o)) {
                let t = o.length;
                for (let r = 0; r < t; ++r) e(n, o[r]);
              } else
                for (let e in o) {
                  let t = n[e];
                  t && t(o[e]);
                }
            }
          };
        },
        o8: function () {
          return eO;
        },
        qX: function () {
          return k;
        },
        y0: function () {
          return eL;
        },
      });
      let i = Float32Array;
      function l(e, t, r) {
        let n = new i(3);
        return e && (n[0] = e), t && (n[1] = t), r && (n[2] = r), n;
      }
      let a = Float32Array;
      function u(e, t, r) {
        r = r || l();
        let n = t[0],
          o = t[1],
          i = t[2],
          a = n * e[3] + o * e[7] + i * e[11] + e[15];
        return (
          (r[0] = (n * e[0] + o * e[4] + i * e[8] + e[12]) / a),
          (r[1] = (n * e[1] + o * e[5] + i * e[9] + e[13]) / a),
          (r[2] = (n * e[2] + o * e[6] + i * e[10] + e[14]) / a),
          r
        );
      }
      function s(e, t, r) {
        r = r || l();
        let n = t[0],
          o = t[1],
          i = t[2];
        return (
          (r[0] = n * e[0] + o * e[4] + i * e[8]),
          (r[1] = n * e[1] + o * e[5] + i * e[9]),
          (r[2] = n * e[2] + o * e[6] + i * e[10]),
          r
        );
      }
      let f = {};
      function c(e) {
        if (e instanceof Int8Array) return 5120;
        if (e instanceof Uint8Array || e instanceof Uint8ClampedArray)
          return 5121;
        if (e instanceof Int16Array) return 5122;
        if (e instanceof Uint16Array) return 5123;
        if (e instanceof Int32Array) return 5124;
        if (e instanceof Uint32Array) return 5125;
        if (e instanceof Float32Array) return 5126;
        throw Error("unsupported typed array type");
      }
      function y(e) {
        if (e === Int8Array) return 5120;
        if (e === Uint8Array || e === Uint8ClampedArray) return 5121;
        if (e === Int16Array) return 5122;
        if (e === Uint16Array) return 5123;
        if (e === Int32Array) return 5124;
        if (e === Uint32Array) return 5125;
        if (e === Float32Array) return 5126;
        throw Error("unsupported typed array type");
      }
      (f[5120] = Int8Array),
        (f[5121] = Uint8Array),
        (f[5122] = Int16Array),
        (f[5123] = Uint16Array),
        (f[5124] = Int32Array),
        (f[5125] = Uint32Array),
        (f[5126] = Float32Array),
        (f[32819] = Uint16Array),
        (f[32820] = Uint16Array),
        (f[33635] = Uint16Array),
        (f[5131] = Uint16Array),
        (f[33640] = Uint32Array),
        (f[35899] = Uint32Array),
        (f[35902] = Uint32Array),
        (f[36269] = Uint32Array),
        (f[34042] = Uint32Array);
      let b =
        "undefined" != typeof SharedArrayBuffer
          ? function (e) {
              return (
                e &&
                e.buffer &&
                (e.buffer instanceof ArrayBuffer ||
                  e.buffer instanceof SharedArrayBuffer)
              );
            }
          : function (e) {
              return e && e.buffer && e.buffer instanceof ArrayBuffer;
            };
      function m(...e) {
        console.error(...e);
      }
      let p = new Map();
      function d(e, t) {
        if (!e || "object" != typeof e) return !1;
        let r = p.get(t);
        r || ((r = new WeakMap()), p.set(t, r));
        let n = r.get(e);
        if (void 0 === n) {
          let o = Object.prototype.toString.call(e);
          (n = o.substring(8, o.length - 1) === t), r.set(e, n);
        }
        return n;
      }
      function x(e, t) {
        return "undefined" != typeof WebGLTexture && d(t, "WebGLTexture");
      }
      let h = { attribPrefix: "" };
      function A(e, t, r, n) {
        var o;
        if ("undefined" != typeof WebGLBuffer && d(t, "WebGLBuffer")) return t;
        r = r || 34962;
        let i = e.createBuffer();
        return (o = r), e.bindBuffer(o, i), e.bufferData(o, t, n || 35044), i;
      }
      function v(e) {
        return "indices" === e;
      }
      function F(e) {
        return e.length ? e : e.data;
      }
      let P = /coord|texture/i,
        E = /color|colour/i;
      function g(e, t, r) {
        return (
          e.numComponents ||
          e.size ||
          (function (e, t) {
            let r;
            if (t % (r = P.test(e) ? 2 : E.test(e) ? 4 : 3) > 0)
              throw Error(
                `Can not guess numComponents for attribute '${e}'. Tried ${r} but ${t} values is not evenly divisible by ${r}. You should specify it.`
              );
            return r;
          })(t, r || F(e).length)
        );
      }
      function z(e, t) {
        if (b(e)) return e;
        if (b(e.data)) return e.data;
        Array.isArray(e) && (e = { data: e });
        let r = e.type ? T(e.type) : void 0;
        return r || (r = v(t) ? Uint16Array : Float32Array), new r(e.data);
      }
      function T(e) {
        return "number" == typeof e
          ? (function (e) {
              let t = f[e];
              if (!t) throw Error("unknown gl type");
              return t;
            })(e)
          : e || Float32Array;
      }
      function R(e, t) {
        var r;
        return {
          buffer: t.buffer,
          numValues: 24,
          type: "number" == typeof (r = t.type) ? r : r ? y(r) : 5126,
          arrayType: T(t.type),
        };
      }
      function w(e, t) {
        let r = t.data || t,
          n = T(t.type),
          o = r * n.BYTES_PER_ELEMENT,
          i = e.createBuffer();
        return (
          e.bindBuffer(34962, i),
          e.bufferData(34962, o, t.drawType || 35044),
          { buffer: i, numValues: r, type: y(n), arrayType: n }
        );
      }
      function S(e, t, r) {
        let n = z(t, r);
        return {
          arrayType: n.constructor,
          buffer: A(e, n, void 0, t.drawType),
          type: c(n),
          numValues: 0,
        };
      }
      let C = ["position", "positions", "a_position"];
      function k(e, t, r) {
        let n = (function (e, t) {
            let r = {};
            return (
              Object.keys(t).forEach(function (n) {
                if (!v(n)) {
                  let o = t[n],
                    i =
                      o.attrib || o.name || o.attribName || h.attribPrefix + n;
                  if (o.value) {
                    if (!Array.isArray(o.value) && !b(o.value))
                      throw Error("array.value is not array or typedarray");
                    r[i] = { value: o.value };
                  } else {
                    let t;
                    o.buffer && o.buffer instanceof WebGLBuffer
                      ? (t = R)
                      : (t =
                          "number" == typeof o || "number" == typeof o.data
                            ? w
                            : S);
                    let {
                        buffer: l,
                        type: a,
                        numValues: u,
                        arrayType: s,
                      } = t(e, o, n),
                      f =
                        void 0 !== o.normalize
                          ? o.normalize
                          : s === Int8Array || s === Uint8Array,
                      c = g(o, n, u);
                    r[i] = {
                      buffer: l,
                      numComponents: c,
                      type: a,
                      normalize: f,
                      stride: o.stride || 0,
                      offset: o.offset || 0,
                      divisor: void 0 === o.divisor ? void 0 : o.divisor,
                      drawType: o.drawType,
                    };
                  }
                }
              }),
              e.bindBuffer(34962, null),
              r
            );
          })(e, t),
          o = Object.assign({}, r || {});
        o.attribs = Object.assign({}, r ? r.attribs : {}, n);
        let i = t.indices;
        if (i) {
          let t = z(i, "indices");
          (o.indices = A(e, t, 34963)),
            (o.numElements = t.length),
            (o.elementType = c(t));
        } else
          o.numElements ||
            (o.numElements = (function (e, t) {
              var r;
              let n, o;
              for (
                o = 0;
                o < C.length &&
                !((n = C[o]) in t) &&
                !((n = h.attribPrefix + n) in t);
                ++o
              );
              o === C.length && (n = Object.keys(t)[0]);
              let i = t[n];
              if (!i.buffer) return 1;
              e.bindBuffer(34962, i.buffer);
              let l = e.getBufferParameter(34962, 34660);
              e.bindBuffer(34962, null);
              let a =
                  5120 === (r = i.type) || 5121 === r
                    ? 1
                    : 5122 === r || 5123 === r
                    ? 2
                    : 5124 === r || 5125 === r || 5126 === r
                    ? 4
                    : 0,
                u = i.numComponents || i.size,
                s = l / a / u;
              if (s % 1 != 0)
                throw Error(
                  `numComponents ${u} not correct for length ${length}`
                );
              return s;
            })(e, o.attribs));
        return o;
      }
      function U(e, t, r) {
        var n, o;
        let i;
        return (
          (n = new (r || Float32Array)(e * t)),
          (o = e),
          (i = 0),
          (n.push = function () {
            for (let e = 0; e < arguments.length; ++e) {
              let t = arguments[e];
              if (t instanceof Array || b(t))
                for (let e = 0; e < t.length; ++e) n[i++] = t[e];
              else n[i++] = t;
            }
          }),
          (n.reset = function (e) {
            i = e || 0;
          }),
          (n.numComponents = o),
          Object.defineProperty(n, "numElements", {
            get: function () {
              return (this.length / this.numComponents) | 0;
            },
          }),
          n
        );
      }
      function M(e, t, r) {
        let n = e.length,
          o = new Float32Array(3);
        for (let i = 0; i < n; i += 3)
          r(t, [e[i], e[i + 1], e[i + 2]], o),
            (e[i] = o[0]),
            (e[i + 1] = o[1]),
            (e[i + 2] = o[2]);
      }
      function I(e, t, r) {
        r = r || l();
        let n = t[0],
          o = t[1],
          i = t[2];
        return (
          (r[0] = n * e[0] + o * e[1] + i * e[2]),
          (r[1] = n * e[4] + o * e[5] + i * e[6]),
          (r[2] = n * e[8] + o * e[9] + i * e[10]),
          r
        );
      }
      function O(e, t, r) {
        return {
          position: {
            numComponents: 2,
            data: [
              (t = t || 0) + -1 * (e = 0.5 * (e || 2)),
              (r = r || 0) + -1 * e,
              t + 1 * e,
              r + -1 * e,
              t + -1 * e,
              r + 1 * e,
              t + 1 * e,
              r + 1 * e,
            ],
          },
          normal: [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1],
          texcoord: [0, 0, 1, 0, 0, 1, 1, 1],
          indices: [0, 1, 2, 2, 1, 3],
        };
      }
      function B(e, t, r, n, o) {
        var i, l, f;
        (e = e || 1),
          (t = t || 1),
          (r = r || 1),
          (n = n || 1),
          (o =
            o ||
            (((f = f || new a(16))[0] = 1),
            (f[1] = 0),
            (f[2] = 0),
            (f[3] = 0),
            (f[4] = 0),
            (f[5] = 1),
            (f[6] = 0),
            (f[7] = 0),
            (f[8] = 0),
            (f[9] = 0),
            (f[10] = 1),
            (f[11] = 0),
            (f[12] = 0),
            (f[13] = 0),
            (f[14] = 0),
            (f[15] = 1),
            f));
        let c = (r + 1) * (n + 1),
          y = U(3, c),
          b = U(3, c),
          m = U(2, c);
        for (let o = 0; o <= n; o++)
          for (let i = 0; i <= r; i++) {
            let l = i / r,
              a = o / n;
            y.push(e * l - 0.5 * e, 0, t * a - 0.5 * t),
              b.push(0, 1, 0),
              m.push(l, a);
          }
        let p = r + 1,
          d = U(3, r * n * 2, Uint16Array);
        for (let e = 0; e < n; e++)
          for (let t = 0; t < r; t++)
            d.push((e + 0) * p + t, (e + 1) * p + t, (e + 0) * p + t + 1),
              d.push((e + 1) * p + t, (e + 1) * p + t + 1, (e + 0) * p + t + 1);
        return (
          (i = { position: y, normal: b, texcoord: m, indices: d }),
          (l = o),
          Object.keys(i).forEach(function (e) {
            let t = i[e];
            e.indexOf("pos") >= 0
              ? M(t, l, u)
              : e.indexOf("tan") >= 0 || e.indexOf("binorm") >= 0
              ? M(t, l, s)
              : e.indexOf("norm") >= 0 &&
                M(
                  t,
                  (function (e, t) {
                    t = t || new a(16);
                    let r = e[0],
                      n = e[1],
                      o = e[2],
                      i = e[3],
                      l = e[4],
                      u = e[5],
                      s = e[6],
                      f = e[7],
                      c = e[8],
                      y = e[9],
                      b = e[10],
                      m = e[11],
                      p = e[12],
                      d = e[13],
                      x = e[14],
                      h = e[15],
                      A = b * h,
                      v = x * m,
                      F = s * h,
                      P = x * f,
                      E = s * m,
                      g = b * f,
                      z = o * h,
                      T = x * i,
                      R = o * m,
                      w = b * i,
                      S = o * f,
                      C = s * i,
                      k = c * d,
                      U = p * y,
                      M = l * d,
                      I = p * u,
                      O = l * y,
                      B = c * u,
                      j = r * d,
                      $ = p * n,
                      _ = r * y,
                      D = c * n,
                      L = r * u,
                      V = l * n,
                      N = A * u + P * y + E * d - (v * u + F * y + g * d),
                      W = v * n + z * y + w * d - (A * n + T * y + R * d),
                      H = F * n + T * u + S * d - (P * n + z * u + C * d),
                      G = g * n + R * u + C * y - (E * n + w * u + S * y),
                      Y = 1 / (r * N + l * W + c * H + p * G);
                    return (
                      (t[0] = Y * N),
                      (t[1] = Y * W),
                      (t[2] = Y * H),
                      (t[3] = Y * G),
                      (t[4] =
                        Y * (v * l + F * c + g * p - (A * l + P * c + E * p))),
                      (t[5] =
                        Y * (A * r + T * c + R * p - (v * r + z * c + w * p))),
                      (t[6] =
                        Y * (P * r + z * l + C * p - (F * r + T * l + S * p))),
                      (t[7] =
                        Y * (E * r + w * l + S * c - (g * r + R * l + C * c))),
                      (t[8] =
                        Y * (k * f + I * m + O * h - (U * f + M * m + B * h))),
                      (t[9] =
                        Y * (U * i + j * m + D * h - (k * i + $ * m + _ * h))),
                      (t[10] =
                        Y * (M * i + $ * f + L * h - (I * i + j * f + V * h))),
                      (t[11] =
                        Y * (B * i + _ * f + V * m - (O * i + D * f + L * m))),
                      (t[12] =
                        Y * (M * b + B * x + U * s - (O * x + k * s + I * b))),
                      (t[13] =
                        Y * (_ * x + k * o + $ * b - (j * b + D * x + U * o))),
                      (t[14] =
                        Y * (j * s + V * x + I * o - (L * x + M * o + $ * s))),
                      (t[15] =
                        Y * (L * b + O * o + D * s - (_ * s + V * b + B * o))),
                      t
                    );
                  })(l),
                  I
                );
          }),
          i
        );
      }
      function j(e, t, r, n, o, i, l) {
        if (t <= 0 || r <= 0)
          throw Error("subdivisionAxis and subdivisionHeight must be > 0");
        (n = n || 0), (i = i || 0);
        let a = (o = o || Math.PI) - n,
          u = (l = l || 2 * Math.PI) - i,
          s = (t + 1) * (r + 1),
          f = U(3, s),
          c = U(3, s),
          y = U(2, s);
        for (let o = 0; o <= r; o++)
          for (let l = 0; l <= t; l++) {
            let s = l / t,
              b = o / r,
              m = u * s + i,
              p = a * b + n,
              d = Math.sin(m),
              x = Math.sin(p),
              h = Math.cos(p),
              A = Math.cos(m) * x,
              v = d * x;
            f.push(e * A, e * h, e * v), c.push(A, h, v), y.push(1 - s, b);
          }
        let b = t + 1,
          m = U(3, t * r * 2, Uint16Array);
        for (let e = 0; e < t; e++)
          for (let t = 0; t < r; t++)
            m.push((t + 0) * b + e, (t + 0) * b + e + 1, (t + 1) * b + e),
              m.push((t + 1) * b + e, (t + 0) * b + e + 1, (t + 1) * b + e + 1);
        return { position: f, normal: c, texcoord: y, indices: m };
      }
      let $ = [
        [3, 7, 5, 1],
        [6, 2, 0, 4],
        [6, 7, 3, 2],
        [0, 1, 5, 4],
        [7, 6, 4, 5],
        [2, 3, 1, 0],
      ];
      function _(e) {
        let t = (e = e || 1) / 2,
          r = [
            [-t, -t, -t],
            [+t, -t, -t],
            [-t, +t, -t],
            [+t, +t, -t],
            [-t, -t, +t],
            [+t, -t, +t],
            [-t, +t, +t],
            [+t, +t, +t],
          ],
          n = [
            [1, 0, 0],
            [-1, 0, 0],
            [0, 1, 0],
            [0, -1, 0],
            [0, 0, 1],
            [0, 0, -1],
          ],
          o = [
            [1, 0],
            [0, 0],
            [0, 1],
            [1, 1],
          ],
          i = U(3, 24),
          l = U(3, 24),
          a = U(2, 24),
          u = U(3, 12, Uint16Array);
        for (let e = 0; e < 6; ++e) {
          let t = $[e];
          for (let u = 0; u < 4; ++u) {
            let s = r[t[u]],
              f = n[e],
              c = o[u];
            i.push(s), l.push(f), a.push(c);
          }
          let s = 4 * e;
          u.push(s + 0, s + 1, s + 2), u.push(s + 0, s + 2, s + 3);
        }
        return { position: i, normal: l, texcoord: a, indices: u };
      }
      function D(e, t, r, n, o, i, l) {
        if (n < 3) throw Error("radialSubdivisions must be 3 or greater");
        if (o < 1) throw Error("verticalSubdivisions must be 1 or greater");
        let a = void 0 === i || i,
          u = void 0 === l || l,
          s = (a ? 2 : 0) + (u ? 2 : 0),
          f = (n + 1) * (o + 1 + s),
          c = U(3, f),
          y = U(3, f),
          b = U(2, f),
          m = U(3, n * (o + s / 2) * 2, Uint16Array),
          p = n + 1,
          d = Math.atan2(e - t, r),
          x = Math.cos(d),
          h = Math.sin(d),
          A = a ? -2 : 0,
          v = o + (u ? 2 : 0);
        for (let i = A; i <= v; ++i) {
          let l,
            a = i / o,
            u = r * a;
          i < 0
            ? ((u = 0), (a = 1), (l = e))
            : i > o
            ? ((u = r), (a = 1), (l = t))
            : (l = e + (i / o) * (t - e)),
            (-2 === i || i === o + 2) && ((l = 0), (a = 0)),
            (u -= r / 2);
          for (let e = 0; e < p; ++e) {
            let t = Math.sin((e * Math.PI * 2) / n),
              r = Math.cos((e * Math.PI * 2) / n);
            c.push(t * l, u, r * l),
              i < 0
                ? y.push(0, -1, 0)
                : i > o
                ? y.push(0, 1, 0)
                : 0 === l
                ? y.push(0, 0, 0)
                : y.push(t * x, h, r * x),
              b.push(e / n, 1 - a);
          }
        }
        for (let e = 0; e < o + s; ++e)
          if ((1 !== e || !a) && (e !== o + s - 2 || !u))
            for (let t = 0; t < n; ++t)
              m.push(
                p * (e + 0) + 0 + t,
                p * (e + 0) + 1 + t,
                p * (e + 1) + 1 + t
              ),
                m.push(
                  p * (e + 0) + 0 + t,
                  p * (e + 1) + 1 + t,
                  p * (e + 1) + 0 + t
                );
        return { position: c, normal: y, texcoord: b, indices: m };
      }
      function L(e, t) {
        t = t || [];
        let r = [];
        for (let n = 0; n < e.length; n += 4) {
          let o = e[n],
            i = e.slice(n + 1, n + 4);
          i.push.apply(i, t);
          for (let e = 0; e < o; ++e) r.push.apply(r, i);
        }
        return r;
      }
      function V() {
        let e = [
            0, 0, 0, 0, 150, 0, 30, 0, 0, 0, 150, 0, 30, 150, 0, 30, 0, 0, 30,
            0, 0, 30, 30, 0, 100, 0, 0, 30, 30, 0, 100, 30, 0, 100, 0, 0, 30,
            60, 0, 30, 90, 0, 67, 60, 0, 30, 90, 0, 67, 90, 0, 67, 60, 0, 0, 0,
            30, 30, 0, 30, 0, 150, 30, 0, 150, 30, 30, 0, 30, 30, 150, 30, 30,
            0, 30, 100, 0, 30, 30, 30, 30, 30, 30, 30, 100, 0, 30, 100, 30, 30,
            30, 60, 30, 67, 60, 30, 30, 90, 30, 30, 90, 30, 67, 60, 30, 67, 90,
            30, 0, 0, 0, 100, 0, 0, 100, 0, 30, 0, 0, 0, 100, 0, 30, 0, 0, 30,
            100, 0, 0, 100, 30, 0, 100, 30, 30, 100, 0, 0, 100, 30, 30, 100, 0,
            30, 30, 30, 0, 30, 30, 30, 100, 30, 30, 30, 30, 0, 100, 30, 30, 100,
            30, 0, 30, 30, 0, 30, 60, 30, 30, 30, 30, 30, 30, 0, 30, 60, 0, 30,
            60, 30, 30, 60, 0, 67, 60, 30, 30, 60, 30, 30, 60, 0, 67, 60, 0, 67,
            60, 30, 67, 60, 0, 67, 90, 30, 67, 60, 30, 67, 60, 0, 67, 90, 0, 67,
            90, 30, 30, 90, 0, 30, 90, 30, 67, 90, 30, 30, 90, 0, 67, 90, 30,
            67, 90, 0, 30, 90, 0, 30, 150, 30, 30, 90, 30, 30, 90, 0, 30, 150,
            0, 30, 150, 30, 0, 150, 0, 0, 150, 30, 30, 150, 30, 0, 150, 0, 30,
            150, 30, 30, 150, 0, 0, 0, 0, 0, 0, 30, 0, 150, 30, 0, 0, 0, 0, 150,
            30, 0, 150, 0,
          ],
          t = L([
            18, 0, 0, 1, 18, 0, 0, -1, 6, 0, 1, 0, 6, 1, 0, 0, 6, 0, -1, 0, 6,
            1, 0, 0, 6, 0, 1, 0, 6, 1, 0, 0, 6, 0, -1, 0, 6, 1, 0, 0, 6, 0, -1,
            0, 6, -1, 0, 0,
          ]),
          r = L(
            [
              18, 200, 70, 120, 18, 80, 70, 200, 6, 70, 200, 210, 6, 200, 200,
              70, 6, 210, 100, 70, 6, 210, 160, 70, 6, 70, 180, 210, 6, 100, 70,
              210, 6, 76, 210, 100, 6, 140, 210, 80, 6, 90, 130, 110, 6, 160,
              160, 220,
            ],
            [255]
          ),
          n = e.length / 3,
          o = {
            position: U(3, n),
            texcoord: U(2, n),
            normal: U(3, n),
            color: U(4, n, Uint8Array),
            indices: U(3, n / 3, Uint16Array),
          };
        o.position.push(e),
          o.texcoord.push([
            0.22, 0.19, 0.22, 0.79, 0.34, 0.19, 0.22, 0.79, 0.34, 0.79, 0.34,
            0.19, 0.34, 0.19, 0.34, 0.31, 0.62, 0.19, 0.34, 0.31, 0.62, 0.31,
            0.62, 0.19, 0.34, 0.43, 0.34, 0.55, 0.49, 0.43, 0.34, 0.55, 0.49,
            0.55, 0.49, 0.43, 0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0,
            1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0,
            1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 0,
            1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0,
            1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0,
            0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1,
            0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1,
            0,
          ]),
          o.normal.push(t),
          o.color.push(r);
        for (let e = 0; e < n; ++e) o.indices.push(e);
        return o;
      }
      function N(e, t, r, n, o, l, a) {
        if (o <= 0) throw Error("subdivisionDown must be > 0");
        let u = (a = a || 1) - (l = l || 0),
          s = (o + 1) * 8,
          f = U(3, s),
          c = U(3, s),
          y = U(2, s);
        function b(t, r, a, s, b, m) {
          for (let A = 0; A <= o; A++) {
            let v = r / 1,
              F = A / o,
              P = (l + F * u) * Math.PI,
              E = Math.sin(P),
              g = Math.cos(P),
              z = e + (t - e) * E,
              T = (v - 0.5) * 2 * n,
              R = g * e,
              w = E * z;
            f.push(T, R, w);
            var p,
              d,
              x = void 0,
              h = void 0;
            let S =
              ((p = [0, E, g]),
              ((x = x || new i(3))[0] = p[0] * a[0]),
              (x[1] = p[1] * a[1]),
              (x[2] = p[2] * a[2]),
              (d = x),
              ((h = h || new i(3))[0] = d[0] + s[0]),
              (h[1] = d[1] + s[1]),
              (h[2] = d[2] + s[2]),
              h);
            c.push(S), y.push(v * b + m, F);
          }
        }
        for (let e = 0; e < 2; e++) {
          let n = (e / 1 - 0.5) * 2;
          b(t, e, [1, 1, 1], [0, 0, 0], 1, 0),
            b(t, e, [0, 0, 0], [n, 0, 0], 0, 0),
            b(r, e, [1, 1, 1], [0, 0, 0], 1, 0),
            b(r, e, [0, 0, 0], [n, 0, 0], 0, 1);
        }
        let m = U(3, 2 * o * 4, Uint16Array);
        function p(e, t) {
          for (let r = 0; r < o; ++r)
            m.push(e + r + 0, e + r + 1, t + r + 0),
              m.push(e + r + 1, t + r + 1, t + r + 0);
        }
        let d = o + 1;
        return (
          p(0 * d, 4 * d),
          p(5 * d, 7 * d),
          p(6 * d, 2 * d),
          p(3 * d, 1 * d),
          { position: f, normal: c, texcoord: y, indices: m }
        );
      }
      function W(e, t, r, n, o, i) {
        return D(e, e, t, r, n, o, i);
      }
      function H(e, t, r, n, o, i) {
        if (r < 3) throw Error("radialSubdivisions must be 3 or greater");
        if (n < 3) throw Error("verticalSubdivisions must be 3 or greater");
        o = o || 0;
        let l = (i = i || 2 * Math.PI) - o,
          a = r + 1,
          u = n + 1,
          s = a * u,
          f = U(3, s),
          c = U(3, s),
          y = U(2, s),
          b = U(3, r * n * 2, Uint16Array);
        for (let i = 0; i < u; ++i) {
          let u = i / n,
            s = u * Math.PI * 2,
            b = Math.sin(s),
            m = e + b * t,
            p = Math.cos(s),
            d = p * t;
          for (let e = 0; e < a; ++e) {
            let t = e / r,
              n = o + t * l,
              i = Math.sin(n),
              a = Math.cos(n),
              s = i * m,
              x = a * m,
              h = i * b,
              A = a * b;
            f.push(s, d, x), c.push(h, p, A), y.push(t, 1 - u);
          }
        }
        for (let e = 0; e < n; ++e)
          for (let t = 0; t < r; ++t) {
            let r = 1 + t,
              n = 1 + e;
            b.push(a * e + t, a * n + t, a * e + r),
              b.push(a * n + t, a * n + r, a * e + r);
          }
        return { position: f, normal: c, texcoord: y, indices: b };
      }
      function G(e, t, r, n, o) {
        if (t < 3) throw Error("divisions must be at least 3");
        (o = o || 1), (n = n || 0);
        let i = (t + 1) * ((r = r || 1) + 1),
          l = U(3, i),
          a = U(3, i),
          u = U(2, i),
          s = U(3, r * t * 2, Uint16Array),
          f = 0,
          c = e - n,
          y = t + 1;
        for (let e = 0; e <= r; ++e) {
          let i = n + c * Math.pow(e / r, o);
          for (let n = 0; n <= t; ++n) {
            let o = (2 * Math.PI * n) / t,
              c = i * Math.cos(o),
              b = i * Math.sin(o);
            if (
              (l.push(c, 0, b),
              a.push(0, 1, 0),
              u.push(1 - n / t, e / r),
              e > 0 && n !== t)
            ) {
              let e = f + (n + 1),
                t = f + n,
                r = f + n - y,
                o = f + (n + 1) - y;
              s.push(e, t, r), s.push(e, r, o);
            }
          }
          f += t + 1;
        }
        return { position: l, normal: a, texcoord: u, indices: s };
      }
      function Y(e) {
        return function (t) {
          let r = e.apply(this, Array.prototype.slice.call(arguments, 1));
          return (function (e, t) {
            let r = {};
            return (
              Object.keys(t).forEach(function (n) {
                r[n] = A(e, z(t[n], n), "indices" === n ? 34963 : 34962);
              }),
              t.indices
                ? ((r.numElements = t.indices.length),
                  (r.elementType = c(z(t.indices))))
                : (r.numElements = (function (e) {
                    let t, r;
                    for (r = 0; r < C.length && !((t = C[r]) in e); ++r);
                    r === C.length && (t = Object.keys(e)[0]);
                    let n = e[t],
                      o = F(n).length;
                    if (void 0 === o) return 1;
                    let i = g(n, t);
                    if (o % i > 0)
                      throw Error(
                        `numComponents ${i} not correct for length ${o}`
                      );
                    return o / i;
                  })(t)),
              r
            );
          })(t, r);
        };
      }
      function K(e) {
        return function (t) {
          let r = e.apply(null, Array.prototype.slice.call(arguments, 1));
          return k(t, r);
        };
      }
      function X(e) {
        return !!e.texStorage2D;
      }
      K(V),
        Y(V),
        K(_),
        Y(_),
        K(B),
        Y(B),
        K(j),
        Y(j),
        K(D),
        Y(D),
        K(O),
        Y(O),
        K(N),
        Y(N),
        K(W),
        Y(W),
        K(H),
        Y(H),
        K(G),
        Y(G);
      let q = (function () {
          let e = {},
            t = {};
          return function (r, n) {
            return (
              !(function (r) {
                let n = r.constructor.name;
                if (!e[n]) {
                  for (let e in r)
                    if ("number" == typeof r[e]) {
                      let n = t[r[e]];
                      t[r[e]] = n ? `${n} | ${e}` : e;
                    }
                  e[n] = !0;
                }
              })(r),
              t[n] || ("number" == typeof n ? `0x${n.toString(16)}` : n)
            );
          };
        })(),
        Z = {
          textureColor: new Uint8Array([128, 192, 255, 255]),
          textureOptions: {},
          crossOrigin: void 0,
        },
        J = {};
      function Q(e) {
        if (!n) {
          let e = {};
          (e[6406] = {
            textureFormat: 6406,
            colorRenderable: !0,
            textureFilterable: !0,
            bytesPerElement: [1, 2, 2, 4],
            type: [5121, 5131, 36193, 5126],
          }),
            (e[6409] = {
              textureFormat: 6409,
              colorRenderable: !0,
              textureFilterable: !0,
              bytesPerElement: [1, 2, 2, 4],
              type: [5121, 5131, 36193, 5126],
            }),
            (e[6410] = {
              textureFormat: 6410,
              colorRenderable: !0,
              textureFilterable: !0,
              bytesPerElement: [2, 4, 4, 8],
              type: [5121, 5131, 36193, 5126],
            }),
            (e[6407] = {
              textureFormat: 6407,
              colorRenderable: !0,
              textureFilterable: !0,
              bytesPerElement: [3, 6, 6, 12, 2],
              type: [5121, 5131, 36193, 5126, 33635],
            }),
            (e[6408] = {
              textureFormat: 6408,
              colorRenderable: !0,
              textureFilterable: !0,
              bytesPerElement: [4, 8, 8, 16, 2, 2],
              type: [5121, 5131, 36193, 5126, 32819, 32820],
            }),
            (e[6402] = {
              textureFormat: 6402,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [2, 4],
              type: [5125, 5123],
            }),
            (e[33321] = {
              textureFormat: 6403,
              colorRenderable: !0,
              textureFilterable: !0,
              bytesPerElement: [1],
              type: [5121],
            }),
            (e[36756] = {
              textureFormat: 6403,
              colorRenderable: !1,
              textureFilterable: !0,
              bytesPerElement: [1],
              type: [5120],
            }),
            (e[33325] = {
              textureFormat: 6403,
              colorRenderable: !1,
              textureFilterable: !0,
              bytesPerElement: [4, 2],
              type: [5126, 5131],
            }),
            (e[33326] = {
              textureFormat: 6403,
              colorRenderable: !1,
              textureFilterable: !1,
              bytesPerElement: [4],
              type: [5126],
            }),
            (e[33330] = {
              textureFormat: 36244,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [1],
              type: [5121],
            }),
            (e[33329] = {
              textureFormat: 36244,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [1],
              type: [5120],
            }),
            (e[33332] = {
              textureFormat: 36244,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [2],
              type: [5123],
            }),
            (e[33331] = {
              textureFormat: 36244,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [2],
              type: [5122],
            }),
            (e[33334] = {
              textureFormat: 36244,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [4],
              type: [5125],
            }),
            (e[33333] = {
              textureFormat: 36244,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [4],
              type: [5124],
            }),
            (e[33323] = {
              textureFormat: 33319,
              colorRenderable: !0,
              textureFilterable: !0,
              bytesPerElement: [2],
              type: [5121],
            }),
            (e[36757] = {
              textureFormat: 33319,
              colorRenderable: !1,
              textureFilterable: !0,
              bytesPerElement: [2],
              type: [5120],
            }),
            (e[33327] = {
              textureFormat: 33319,
              colorRenderable: !1,
              textureFilterable: !0,
              bytesPerElement: [8, 4],
              type: [5126, 5131],
            }),
            (e[33328] = {
              textureFormat: 33319,
              colorRenderable: !1,
              textureFilterable: !1,
              bytesPerElement: [8],
              type: [5126],
            }),
            (e[33336] = {
              textureFormat: 33320,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [2],
              type: [5121],
            }),
            (e[33335] = {
              textureFormat: 33320,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [2],
              type: [5120],
            }),
            (e[33338] = {
              textureFormat: 33320,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [4],
              type: [5123],
            }),
            (e[33337] = {
              textureFormat: 33320,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [4],
              type: [5122],
            }),
            (e[33340] = {
              textureFormat: 33320,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [8],
              type: [5125],
            }),
            (e[33339] = {
              textureFormat: 33320,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [8],
              type: [5124],
            }),
            (e[32849] = {
              textureFormat: 6407,
              colorRenderable: !0,
              textureFilterable: !0,
              bytesPerElement: [3],
              type: [5121],
            }),
            (e[35905] = {
              textureFormat: 6407,
              colorRenderable: !1,
              textureFilterable: !0,
              bytesPerElement: [3],
              type: [5121],
            }),
            (e[36194] = {
              textureFormat: 6407,
              colorRenderable: !0,
              textureFilterable: !0,
              bytesPerElement: [3, 2],
              type: [5121, 33635],
            }),
            (e[36758] = {
              textureFormat: 6407,
              colorRenderable: !1,
              textureFilterable: !0,
              bytesPerElement: [3],
              type: [5120],
            }),
            (e[35898] = {
              textureFormat: 6407,
              colorRenderable: !1,
              textureFilterable: !0,
              bytesPerElement: [12, 6, 4],
              type: [5126, 5131, 35899],
            }),
            (e[35901] = {
              textureFormat: 6407,
              colorRenderable: !1,
              textureFilterable: !0,
              bytesPerElement: [12, 6, 4],
              type: [5126, 5131, 35902],
            }),
            (e[34843] = {
              textureFormat: 6407,
              colorRenderable: !1,
              textureFilterable: !0,
              bytesPerElement: [12, 6],
              type: [5126, 5131],
            }),
            (e[34837] = {
              textureFormat: 6407,
              colorRenderable: !1,
              textureFilterable: !1,
              bytesPerElement: [12],
              type: [5126],
            }),
            (e[36221] = {
              textureFormat: 36248,
              colorRenderable: !1,
              textureFilterable: !1,
              bytesPerElement: [3],
              type: [5121],
            }),
            (e[36239] = {
              textureFormat: 36248,
              colorRenderable: !1,
              textureFilterable: !1,
              bytesPerElement: [3],
              type: [5120],
            }),
            (e[36215] = {
              textureFormat: 36248,
              colorRenderable: !1,
              textureFilterable: !1,
              bytesPerElement: [6],
              type: [5123],
            }),
            (e[36233] = {
              textureFormat: 36248,
              colorRenderable: !1,
              textureFilterable: !1,
              bytesPerElement: [6],
              type: [5122],
            }),
            (e[36209] = {
              textureFormat: 36248,
              colorRenderable: !1,
              textureFilterable: !1,
              bytesPerElement: [12],
              type: [5125],
            }),
            (e[36227] = {
              textureFormat: 36248,
              colorRenderable: !1,
              textureFilterable: !1,
              bytesPerElement: [12],
              type: [5124],
            }),
            (e[32856] = {
              textureFormat: 6408,
              colorRenderable: !0,
              textureFilterable: !0,
              bytesPerElement: [4],
              type: [5121],
            }),
            (e[35907] = {
              textureFormat: 6408,
              colorRenderable: !0,
              textureFilterable: !0,
              bytesPerElement: [4],
              type: [5121],
            }),
            (e[36759] = {
              textureFormat: 6408,
              colorRenderable: !1,
              textureFilterable: !0,
              bytesPerElement: [4],
              type: [5120],
            }),
            (e[32855] = {
              textureFormat: 6408,
              colorRenderable: !0,
              textureFilterable: !0,
              bytesPerElement: [4, 2, 4],
              type: [5121, 32820, 33640],
            }),
            (e[32854] = {
              textureFormat: 6408,
              colorRenderable: !0,
              textureFilterable: !0,
              bytesPerElement: [4, 2],
              type: [5121, 32819],
            }),
            (e[32857] = {
              textureFormat: 6408,
              colorRenderable: !0,
              textureFilterable: !0,
              bytesPerElement: [4],
              type: [33640],
            }),
            (e[34842] = {
              textureFormat: 6408,
              colorRenderable: !1,
              textureFilterable: !0,
              bytesPerElement: [16, 8],
              type: [5126, 5131],
            }),
            (e[34836] = {
              textureFormat: 6408,
              colorRenderable: !1,
              textureFilterable: !1,
              bytesPerElement: [16],
              type: [5126],
            }),
            (e[36220] = {
              textureFormat: 36249,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [4],
              type: [5121],
            }),
            (e[36238] = {
              textureFormat: 36249,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [4],
              type: [5120],
            }),
            (e[36975] = {
              textureFormat: 36249,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [4],
              type: [33640],
            }),
            (e[36214] = {
              textureFormat: 36249,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [8],
              type: [5123],
            }),
            (e[36232] = {
              textureFormat: 36249,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [8],
              type: [5122],
            }),
            (e[36226] = {
              textureFormat: 36249,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [16],
              type: [5124],
            }),
            (e[36208] = {
              textureFormat: 36249,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [16],
              type: [5125],
            }),
            (e[33189] = {
              textureFormat: 6402,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [2, 4],
              type: [5123, 5125],
            }),
            (e[33190] = {
              textureFormat: 6402,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [4],
              type: [5125],
            }),
            (e[36012] = {
              textureFormat: 6402,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [4],
              type: [5126],
            }),
            (e[35056] = {
              textureFormat: 34041,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [4],
              type: [34042],
            }),
            (e[36013] = {
              textureFormat: 34041,
              colorRenderable: !0,
              textureFilterable: !1,
              bytesPerElement: [4],
              type: [36269],
            }),
            Object.keys(e).forEach(function (t) {
              let r = e[t];
              (r.bytesPerElementMap = {}),
                r.bytesPerElement.forEach(function (e, t) {
                  let n = r.type[t];
                  r.bytesPerElementMap[n] = e;
                });
            }),
            (n = e);
        }
        return n[e];
      }
      (J[6406] = { numColorComponents: 1 }),
        (J[6409] = { numColorComponents: 1 }),
        (J[6410] = { numColorComponents: 2 }),
        (J[6407] = { numColorComponents: 3 }),
        (J[6408] = { numColorComponents: 4 }),
        (J[6403] = { numColorComponents: 1 }),
        (J[36244] = { numColorComponents: 1 }),
        (J[33319] = { numColorComponents: 2 }),
        (J[33320] = { numColorComponents: 2 }),
        (J[6407] = { numColorComponents: 3 }),
        (J[36248] = { numColorComponents: 3 }),
        (J[6408] = { numColorComponents: 4 }),
        (J[36249] = { numColorComponents: 4 }),
        (J[6402] = { numColorComponents: 1 }),
        (J[34041] = { numColorComponents: 2 });
      function ee(e, t) {
        void 0 !== t.colorspaceConversion &&
          e.pixelStorei(37443, t.colorspaceConversion),
          void 0 !== t.premultiplyAlpha &&
            e.pixelStorei(37441, t.premultiplyAlpha),
          void 0 !== t.flipY && e.pixelStorei(37440, t.flipY);
      }
      function et(e, t, r, n, o, i) {
        (r = r || Z.textureOptions), (i = i || 6408);
        let l = r.target || 3553;
        if (
          ((n = n || r.width),
          (o = o || r.height),
          e.bindTexture(l, t),
          (function (e, t, r, n) {
            if (!X(e)) return (t & (t - 1)) == 0 && (r & (r - 1)) == 0;
            let o = Q(n);
            if (!o) throw "unknown internal format";
            return o.colorRenderable && o.textureFilterable;
          })(e, n, o, i))
        )
          e.generateMipmap(l);
        else {
          let t = !(function (e) {
            let t = Q(e);
            if (!t) throw "unknown internal format";
            return t.textureFilterable;
          })(i)
            ? 9728
            : 9729;
          e.texParameteri(l, 10241, t),
            e.texParameteri(l, 10240, t),
            e.texParameteri(l, 10242, 33071),
            e.texParameteri(l, 10243, 33071);
        }
      }
      function er(e) {
        return !0 === e.auto || (void 0 === e.auto && void 0 === e.level);
      }
      function en(e, t) {
        var r, n;
        let o = ((r = 0),
        (n = (n = t) || {}).cubeFaceOrder || [
          34069, 34070, 34071, 34072, 34073, 34074,
        ]).map(function (e, t) {
          return { face: e, ndx: t };
        });
        return (
          o.sort(function (e, t) {
            return e.face - t.face;
          }),
          o
        );
      }
      function eo() {}
      function ei(e) {
        return "undefined" != typeof document && document.getElementById
          ? document.getElementById(e)
          : null;
      }
      let el = {};
      function ea(e, t) {
        return el[t].bindPoint;
      }
      function eu(e, t) {
        return function (r) {
          e.uniform1i(t, r);
        };
      }
      function es(e, t) {
        return function (r) {
          e.uniform1iv(t, r);
        };
      }
      function ef(e, t) {
        return function (r) {
          e.uniform2iv(t, r);
        };
      }
      function ec(e, t) {
        return function (r) {
          e.uniform3iv(t, r);
        };
      }
      function ey(e, t) {
        return function (r) {
          e.uniform4iv(t, r);
        };
      }
      function eb(e, t, r, n) {
        let o = ea(e, t);
        return X(e)
          ? function (t) {
              let i, l;
              !t || x(e, t)
                ? ((i = t), (l = null))
                : ((i = t.texture), (l = t.sampler)),
                e.uniform1i(n, r),
                e.activeTexture(33984 + r),
                e.bindTexture(o, i),
                e.bindSampler(r, l);
            }
          : function (t) {
              e.uniform1i(n, r),
                e.activeTexture(33984 + r),
                e.bindTexture(o, t);
            };
      }
      function em(e, t, r, n, o) {
        let i = ea(e, t),
          l = new Int32Array(o);
        for (let e = 0; e < o; ++e) l[e] = r + e;
        return X(e)
          ? function (t) {
              e.uniform1iv(n, l),
                t.forEach(function (t, n) {
                  let o, a;
                  e.activeTexture(33984 + l[n]),
                    !t || x(e, t)
                      ? ((o = t), (a = null))
                      : ((o = t.texture), (a = t.sampler)),
                    e.bindSampler(r, a),
                    e.bindTexture(i, o);
                });
            }
          : function (t) {
              e.uniform1iv(n, l),
                t.forEach(function (t, r) {
                  e.activeTexture(33984 + l[r]), e.bindTexture(i, t);
                });
            };
      }
      function ep(e, t) {
        return function (r) {
          if (r.value)
            switch ((e.disableVertexAttribArray(t), r.value.length)) {
              case 4:
                e.vertexAttrib4fv(t, r.value);
                break;
              case 3:
                e.vertexAttrib3fv(t, r.value);
                break;
              case 2:
                e.vertexAttrib2fv(t, r.value);
                break;
              case 1:
                e.vertexAttrib1fv(t, r.value);
                break;
              default:
                throw Error(
                  "the length of a float constant value must be between 1 and 4!"
                );
            }
          else
            e.bindBuffer(34962, r.buffer),
              e.enableVertexAttribArray(t),
              e.vertexAttribPointer(
                t,
                r.numComponents || r.size,
                r.type || 5126,
                r.normalize || !1,
                r.stride || 0,
                r.offset || 0
              ),
              e.vertexAttribDivisor && e.vertexAttribDivisor(t, r.divisor || 0);
        };
      }
      function ed(e, t) {
        return function (r) {
          if (r.value) {
            if ((e.disableVertexAttribArray(t), 4 === r.value.length))
              e.vertexAttrib4iv(t, r.value);
            else
              throw Error("The length of an integer constant value must be 4!");
          } else
            e.bindBuffer(34962, r.buffer),
              e.enableVertexAttribArray(t),
              e.vertexAttribIPointer(
                t,
                r.numComponents || r.size,
                r.type || 5124,
                r.stride || 0,
                r.offset || 0
              ),
              e.vertexAttribDivisor && e.vertexAttribDivisor(t, r.divisor || 0);
        };
      }
      function ex(e, t) {
        return function (r) {
          if (r.value) {
            if ((e.disableVertexAttribArray(t), 4 === r.value.length))
              e.vertexAttrib4uiv(t, r.value);
            else
              throw Error(
                "The length of an unsigned integer constant value must be 4!"
              );
          } else
            e.bindBuffer(34962, r.buffer),
              e.enableVertexAttribArray(t),
              e.vertexAttribIPointer(
                t,
                r.numComponents || r.size,
                r.type || 5125,
                r.stride || 0,
                r.offset || 0
              ),
              e.vertexAttribDivisor && e.vertexAttribDivisor(t, r.divisor || 0);
        };
      }
      function eh(e, t, r) {
        let n = r.size,
          o = r.count;
        return function (r) {
          e.bindBuffer(34962, r.buffer);
          let i = r.size || r.numComponents || n,
            l = i / o,
            a = r.type || 5126,
            u = el[a].size * i,
            s = r.normalize || !1,
            f = r.offset || 0,
            c = u / o;
          for (let n = 0; n < o; ++n)
            e.enableVertexAttribArray(t + n),
              e.vertexAttribPointer(t + n, l, a, s, u, f + c * n),
              e.vertexAttribDivisor &&
                e.vertexAttribDivisor(t + n, r.divisor || 0);
        };
      }
      (el[5126] = {
        Type: Float32Array,
        size: 4,
        setter: function (e, t) {
          return function (r) {
            e.uniform1f(t, r);
          };
        },
        arraySetter: function (e, t) {
          return function (r) {
            e.uniform1fv(t, r);
          };
        },
      }),
        (el[35664] = {
          Type: Float32Array,
          size: 8,
          setter: function (e, t) {
            return function (r) {
              e.uniform2fv(t, r);
            };
          },
          cols: 2,
        }),
        (el[35665] = {
          Type: Float32Array,
          size: 12,
          setter: function (e, t) {
            return function (r) {
              e.uniform3fv(t, r);
            };
          },
          cols: 3,
        }),
        (el[35666] = {
          Type: Float32Array,
          size: 16,
          setter: function (e, t) {
            return function (r) {
              e.uniform4fv(t, r);
            };
          },
          cols: 4,
        }),
        (el[5124] = { Type: Int32Array, size: 4, setter: eu, arraySetter: es }),
        (el[35667] = { Type: Int32Array, size: 8, setter: ef, cols: 2 }),
        (el[35668] = { Type: Int32Array, size: 12, setter: ec, cols: 3 }),
        (el[35669] = { Type: Int32Array, size: 16, setter: ey, cols: 4 }),
        (el[5125] = {
          Type: Uint32Array,
          size: 4,
          setter: function (e, t) {
            return function (r) {
              e.uniform1ui(t, r);
            };
          },
          arraySetter: function (e, t) {
            return function (r) {
              e.uniform1uiv(t, r);
            };
          },
        }),
        (el[36294] = {
          Type: Uint32Array,
          size: 8,
          setter: function (e, t) {
            return function (r) {
              e.uniform2uiv(t, r);
            };
          },
          cols: 2,
        }),
        (el[36295] = {
          Type: Uint32Array,
          size: 12,
          setter: function (e, t) {
            return function (r) {
              e.uniform3uiv(t, r);
            };
          },
          cols: 3,
        }),
        (el[36296] = {
          Type: Uint32Array,
          size: 16,
          setter: function (e, t) {
            return function (r) {
              e.uniform4uiv(t, r);
            };
          },
          cols: 4,
        }),
        (el[35670] = {
          Type: Uint32Array,
          size: 4,
          setter: eu,
          arraySetter: es,
        }),
        (el[35671] = { Type: Uint32Array, size: 8, setter: ef, cols: 2 }),
        (el[35672] = { Type: Uint32Array, size: 12, setter: ec, cols: 3 }),
        (el[35673] = { Type: Uint32Array, size: 16, setter: ey, cols: 4 }),
        (el[35674] = {
          Type: Float32Array,
          size: 32,
          setter: function (e, t) {
            return function (r) {
              e.uniformMatrix2fv(t, !1, r);
            };
          },
          rows: 2,
          cols: 2,
        }),
        (el[35675] = {
          Type: Float32Array,
          size: 48,
          setter: function (e, t) {
            return function (r) {
              e.uniformMatrix3fv(t, !1, r);
            };
          },
          rows: 3,
          cols: 3,
        }),
        (el[35676] = {
          Type: Float32Array,
          size: 64,
          setter: function (e, t) {
            return function (r) {
              e.uniformMatrix4fv(t, !1, r);
            };
          },
          rows: 4,
          cols: 4,
        }),
        (el[35685] = {
          Type: Float32Array,
          size: 32,
          setter: function (e, t) {
            return function (r) {
              e.uniformMatrix2x3fv(t, !1, r);
            };
          },
          rows: 2,
          cols: 3,
        }),
        (el[35686] = {
          Type: Float32Array,
          size: 32,
          setter: function (e, t) {
            return function (r) {
              e.uniformMatrix2x4fv(t, !1, r);
            };
          },
          rows: 2,
          cols: 4,
        }),
        (el[35687] = {
          Type: Float32Array,
          size: 48,
          setter: function (e, t) {
            return function (r) {
              e.uniformMatrix3x2fv(t, !1, r);
            };
          },
          rows: 3,
          cols: 2,
        }),
        (el[35688] = {
          Type: Float32Array,
          size: 48,
          setter: function (e, t) {
            return function (r) {
              e.uniformMatrix3x4fv(t, !1, r);
            };
          },
          rows: 3,
          cols: 4,
        }),
        (el[35689] = {
          Type: Float32Array,
          size: 64,
          setter: function (e, t) {
            return function (r) {
              e.uniformMatrix4x2fv(t, !1, r);
            };
          },
          rows: 4,
          cols: 2,
        }),
        (el[35690] = {
          Type: Float32Array,
          size: 64,
          setter: function (e, t) {
            return function (r) {
              e.uniformMatrix4x3fv(t, !1, r);
            };
          },
          rows: 4,
          cols: 3,
        }),
        (el[35678] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 3553,
        }),
        (el[35680] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 34067,
        }),
        (el[35679] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 32879,
        }),
        (el[35682] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 3553,
        }),
        (el[36289] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 35866,
        }),
        (el[36292] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 35866,
        }),
        (el[36293] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 34067,
        }),
        (el[36298] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 3553,
        }),
        (el[36299] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 32879,
        }),
        (el[36300] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 34067,
        }),
        (el[36303] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 35866,
        }),
        (el[36306] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 3553,
        }),
        (el[36307] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 32879,
        }),
        (el[36308] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 34067,
        }),
        (el[36311] = {
          Type: null,
          size: 0,
          setter: eb,
          arraySetter: em,
          bindPoint: 35866,
        });
      let eA = {};
      (eA[5126] = { size: 4, setter: ep }),
        (eA[35664] = { size: 8, setter: ep }),
        (eA[35665] = { size: 12, setter: ep }),
        (eA[35666] = { size: 16, setter: ep }),
        (eA[5124] = { size: 4, setter: ed }),
        (eA[35667] = { size: 8, setter: ed }),
        (eA[35668] = { size: 12, setter: ed }),
        (eA[35669] = { size: 16, setter: ed }),
        (eA[5125] = { size: 4, setter: ex }),
        (eA[36294] = { size: 8, setter: ex }),
        (eA[36295] = { size: 12, setter: ex }),
        (eA[36296] = { size: 16, setter: ex }),
        (eA[35670] = { size: 4, setter: ed }),
        (eA[35671] = { size: 8, setter: ed }),
        (eA[35672] = { size: 12, setter: ed }),
        (eA[35673] = { size: 16, setter: ed }),
        (eA[35674] = { size: 4, setter: eh, count: 2 }),
        (eA[35675] = { size: 9, setter: eh, count: 3 }),
        (eA[35676] = { size: 16, setter: eh, count: 4 });
      let ev = /ERROR:\s*\d+:(\d+)/gi,
        eF = /^[ \t]*\n/;
      function eP(e) {
        let t = 0;
        return (
          eF.test(e) && ((t = 1), (e = e.replace(eF, ""))),
          { lineOffset: t, shaderSource: e }
        );
      }
      function eE(e, t, r) {
        let n, o, i;
        if (
          ("function" == typeof t && ((r = t), (t = void 0)),
          "function" == typeof e)
        )
          (r = e), (e = void 0);
        else if (e && !Array.isArray(e)) {
          let t = e;
          (r = t.errorCallback),
            (e = t.attribLocations),
            (n = t.transformFeedbackVaryings),
            (o = t.transformFeedbackMode),
            (i = t.callback);
        }
        let l = r || m,
          a = [],
          u = {
            errorCallback(e, ...t) {
              a.push(e), l(e, ...t);
            },
            transformFeedbackVaryings: n,
            transformFeedbackMode: o,
            callback: i,
            errors: a,
          };
        {
          let r = {};
          Array.isArray(e)
            ? e.forEach(function (e, n) {
                r[e] = t ? t[n] : n;
              })
            : (r = e || {}),
            (u.attribLocations = r);
        }
        return u;
      }
      let eg = ["VERTEX_SHADER", "FRAGMENT_SHADER"],
        ez = (e = 0) => new Promise((t) => setTimeout(t, e));
      function eT(e, t, r) {
        let n = e.createProgram(),
          {
            attribLocations: o,
            transformFeedbackVaryings: i,
            transformFeedbackMode: l,
          } = eE(r);
        for (let r = 0; r < t.length; ++r) {
          let o = t[r];
          if ("string" == typeof o) {
            let t = ei(o),
              i = t ? t.text : o,
              l = e[eg[r]];
            if (t && t.type) {
              var a;
              l =
                ((a = t.type).indexOf("frag") >= 0
                  ? 35632
                  : a.indexOf("vert") >= 0
                  ? 35633
                  : void 0) || l;
            }
            (o = e.createShader(l)),
              e.shaderSource(o, eP(i).shaderSource),
              e.compileShader(o),
              e.attachShader(n, o);
          }
        }
        Object.entries(o).forEach(([t, r]) => e.bindAttribLocation(n, r, t));
        {
          let t = i;
          t &&
            (t.attribs && (t = t.attribs),
            Array.isArray(t) || (t = Object.keys(t)),
            e.transformFeedbackVaryings(n, t, l || 35981));
        }
        return e.linkProgram(n), n;
      }
      function eR(e, t, r, n, o) {
        let i = eE(r, n, o),
          l = new Set(t),
          a = eT(e, t, i);
        function u(e, t) {
          let r = ek(e, t, i.errorCallback);
          return (
            r &&
              (function (e, t, r) {
                for (let n of e.getAttachedShaders(t))
                  r.has(n) && e.deleteShader(n);
                e.deleteProgram(t);
              })(e, t, l),
            r
          );
        }
        if (i.callback) {
          eS(e, a).then(() => {
            let t = u(e, a);
            i.callback(t, t ? void 0 : a);
          });
          return;
        }
        return u(e, a) ? void 0 : a;
      }
      function ew(e) {
        return function (t, r, ...n) {
          return new Promise((o, i) => {
            let l = eE(...n);
            (l.callback = (e, t) => {
              e ? i(e) : o(t);
            }),
              e(t, r, l);
          });
        };
      }
      async function eS(e, t) {
        let r = e.getExtension("KHR_parallel_shader_compile"),
          n = r
            ? (e, t) => e.getProgramParameter(t, r.COMPLETION_STATUS_KHR)
            : () => !0,
          o = 0;
        do await ez(o), (o = 1e3 / 60);
        while (!n(e, t));
      }
      async function eC(e, t) {
        for (let r of Object.values(t)) await eS(e, r);
      }
      function ek(e, t, r) {
        if (((r = r || m), !e.getProgramParameter(t, 35714))) {
          let n = e.getProgramInfoLog(t);
          r(`Error in program linking: ${n}`);
          let o = e.getAttachedShaders(t).map((t) =>
            (function (e, t, r, n) {
              if (((n = n || m), !e.getShaderParameter(r, 35713))) {
                let o = e.getShaderInfoLog(r),
                  { lineOffset: i, shaderSource: l } = eP(e.getShaderSource(r)),
                  a = `${(function (e, t = "", r = 0) {
                    let n = [...t.matchAll(ev)],
                      o = new Map(
                        n.map((e, r) => {
                          let o = parseInt(e[1]),
                            i = n[r + 1],
                            l = i ? i.index : t.length;
                          return [o - 1, t.substring(e.index, l)];
                        })
                      );
                    return e
                      .split("\n")
                      .map((e, t) => {
                        let n = o.get(t);
                        return `${t + 1 + r}: ${e}${
                          n
                            ? `

^^^ ${n}`
                            : ""
                        }`;
                      })
                      .join("\n");
                  })(l, o, i)}
Error compiling ${q(e, t)}: ${o}`;
                return n(a), a;
              }
              return "";
            })(e, e.getShaderParameter(t, e.SHADER_TYPE), t, r)
          );
          return `${n}
${o.filter((e) => e).join("\n")}`;
        }
      }
      function eU(e) {
        let t = e.name;
        return t.startsWith("gl_") || t.startsWith("webgl_");
      }
      ew(eR), ew(e$);
      let eM = /(\.|\[|]|\w+)/g,
        eI = (e) => e >= "0" && e <= "9";
      function eO(e, t, r) {
        r.vertexArrayObject
          ? e.bindVertexArray(r.vertexArrayObject)
          : ((function (e, t) {
              for (let r in t) {
                let n = e[r];
                n && n(t[r]);
              }
            })(t.attribSetters || t, r.attribs),
            r.indices && e.bindBuffer(34963, r.indices));
      }
      function eB(e, t) {
        let r = (function (e, t) {
            let r = 0,
              n = {},
              o = {},
              i = e.getProgramParameter(t, 35718);
            for (let l = 0; l < i; ++l) {
              let i = e.getActiveUniform(t, l);
              if (eU(i)) continue;
              let a = i.name;
              a.endsWith("[0]") && (a = a.substr(0, a.length - 3));
              let u = e.getUniformLocation(t, i.name);
              if (u) {
                let t = (function (t, n, o) {
                  let i;
                  let l = n.name.endsWith("[0]"),
                    a = n.type,
                    u = el[a];
                  if (!u) throw Error(`unknown type: 0x${a.toString(16)}`);
                  if (u.bindPoint) {
                    let t = r;
                    (r += n.size),
                      (i = l
                        ? u.arraySetter(e, a, t, o, n.size)
                        : u.setter(e, a, t, o, n.size));
                  } else
                    i =
                      u.arraySetter && l ? u.arraySetter(e, o) : u.setter(e, o);
                  return (i.location = o), i;
                })(0, i, u);
                (n[a] = t),
                  (function (e, t, r, n) {
                    let o = e.split(eM).filter((e) => "" !== e),
                      i = 0,
                      l = "";
                    for (;;) {
                      let e = o[i++];
                      l += e;
                      let a = eI(e[0]),
                        u = a ? parseInt(e) : e;
                      if ((a && (l += o[i++]), i === o.length)) {
                        r[u] = t;
                        break;
                      }
                      {
                        let e = o[i++],
                          t = "[" === e,
                          a = r[u] || (t ? [] : {});
                        (r[u] = a),
                          (r = a),
                          (n[l] =
                            n[l] ||
                            (function (e) {
                              return function (t) {
                                (function e(t, r) {
                                  for (let n in r) {
                                    let o = t[n];
                                    "function" == typeof o
                                      ? o(r[n])
                                      : e(t[n], r[n]);
                                  }
                                })(e, t);
                              };
                            })(a)),
                          (l += e);
                      }
                    }
                  })(a, t, o, n);
              }
            }
            return n;
          })(e, t),
          n = (function (e, t) {
            let r = {},
              n = e.getProgramParameter(t, 35721);
            for (let o = 0; o < n; ++o) {
              let n = e.getActiveAttrib(t, o);
              if (eU(n)) continue;
              let i = e.getAttribLocation(t, n.name),
                l = eA[n.type],
                a = l.setter(e, i, l);
              (a.location = i), (r[n.name] = a);
            }
            return r;
          })(e, t),
          o = { program: t, uniformSetters: r, attribSetters: n };
        return (
          X(e) &&
            ((o.uniformBlockSpec = (function (e, t) {
              let r = e.getProgramParameter(t, 35718),
                n = [],
                o = [];
              for (let i = 0; i < r; ++i) {
                o.push(i), n.push({});
                let r = e.getActiveUniform(t, i);
                n[i].name = r.name;
              }
              [
                ["UNIFORM_TYPE", "type"],
                ["UNIFORM_SIZE", "size"],
                ["UNIFORM_BLOCK_INDEX", "blockNdx"],
                ["UNIFORM_OFFSET", "offset"],
              ].forEach(function (r) {
                let i = r[0],
                  l = r[1];
                e.getActiveUniforms(t, o, e[i]).forEach(function (e, t) {
                  n[t][l] = e;
                });
              });
              let i = {},
                l = e.getProgramParameter(t, 35382);
              for (let r = 0; r < l; ++r) {
                let n = e.getActiveUniformBlockName(t, r),
                  o = {
                    index: e.getUniformBlockIndex(t, n),
                    usedByVertexShader: e.getActiveUniformBlockParameter(
                      t,
                      r,
                      35396
                    ),
                    usedByFragmentShader: e.getActiveUniformBlockParameter(
                      t,
                      r,
                      35398
                    ),
                    size: e.getActiveUniformBlockParameter(t, r, 35392),
                    uniformIndices: e.getActiveUniformBlockParameter(
                      t,
                      r,
                      35395
                    ),
                  };
                (o.used = o.usedByVertexShader || o.usedByFragmentShader),
                  (i[n] = o);
              }
              return { blockSpecs: i, uniformData: n };
            })(e, t)),
            (o.transformFeedbackInfo = (function (e, t) {
              let r = {},
                n = e.getProgramParameter(t, 35971);
              for (let o = 0; o < n; ++o) {
                let n = e.getTransformFeedbackVarying(t, o);
                r[n.name] = { index: o, type: n.type, size: n.size };
              }
              return r;
            })(e, t))),
          o
        );
      }
      let ej = /\s|{|}|;/;
      function e$(e, t, r, n, o) {
        let i = eE(r, n, o),
          l = [];
        if (
          ((t = t.map(function (e) {
            if (!ej.test(e)) {
              let t = ei(e);
              if (t) e = t.text;
              else {
                let t = `no element with id: ${e}`;
                i.errorCallback(t), l.push(t);
              }
            }
            return e;
          })),
          l.length)
        )
          return (
            i.errorCallback(""),
            i.callback &&
              setTimeout(() => {
                i.callback(`
${i.errors.join("\n")}`);
              }),
            null
          );
        let a = i.callback;
        a &&
          (i.callback = (t, r) => {
            a(t, t ? void 0 : eB(e, r));
          });
        let u = eR(e, t, i, void 0, void 0);
        return u ? eB(e, u) : null;
      }
      function e_(e, t, r, n, o) {
        for (let [i, l] of Object.entries(t)) {
          let a = { ...o },
            u = r[i];
          Array.isArray(u) || Object.assign(a, u);
          let s = ek(e, l, a.errorCallback);
          if (s) {
            for (let r of Object.values(t)) {
              let t = e.getAttachedShaders(r);
              for (let o of (e.deleteProgram(r), t))
                n.has(o) || e.deleteShader(o);
            }
            return s;
          }
        }
      }
      function eD(e, t, r = {}) {
        let n = new Set(),
          o = Object.fromEntries(
            Object.entries(t).map(([t, o]) => {
              let i = { ...r },
                l = Array.isArray(o) ? o : o.shaders;
              return (
                Array.isArray(o) || Object.assign(i, o),
                l.forEach(n.add, n),
                [t, eT(e, l, i)]
              );
            })
          );
        if (r.callback) {
          eC(e, o).then(() => {
            let i = e_(e, o, t, n, r);
            r.callback(i, i ? void 0 : o);
          });
          return;
        }
        return e_(e, o, t, n, r) ? void 0 : o;
      }
      function eL(e, t, r, n, o, i) {
        r = void 0 === r ? 4 : r;
        let l = t.indices,
          a = t.elementType,
          u = void 0 === n ? t.numElements : n;
        (o = void 0 === o ? 0 : o),
          a || l
            ? void 0 !== i
              ? e.drawElementsInstanced(
                  r,
                  u,
                  void 0 === a ? 5123 : t.elementType,
                  o,
                  i
                )
              : e.drawElements(r, u, void 0 === a ? 5123 : t.elementType, o)
            : void 0 !== i
            ? e.drawArraysInstanced(r, o, u, i)
            : e.drawArrays(r, o, u);
      }
      ew(eD),
        ew(function (e, t, r) {
          function n(e, t) {
            return Object.fromEntries(
              Object.entries(t).map(([t, r]) => [t, eB(e, r)])
            );
          }
          let o = (r = eE(r)).callback;
          o &&
            (r.callback = (t, r) => {
              o(t, t ? void 0 : n(e, r));
            });
          let i = eD(e, t, r);
          if (!o && i) return n(e, i);
        });
      let eV = {};
      (eV[34041] = 33306),
        (eV[6401] = 36128),
        (eV[36168] = 36128),
        (eV[6402] = 36096),
        (eV[33189] = 36096),
        (eV[33190] = 36096),
        (eV[36012] = 36096),
        (eV[35056] = 33306),
        (eV[36013] = 33306);
      let eN = {};
      function eW(e, t) {
        t = Math.max(0, (t = t || 1));
        let r = (e.clientWidth * t) | 0,
          n = (e.clientHeight * t) | 0;
        return (
          (e.width !== r || e.height !== n) &&
          ((e.width = r), (e.height = n), !0)
        );
      }
      (eN[32854] = !0),
        (eN[32855] = !0),
        (eN[36194] = !0),
        (eN[34041] = !0),
        (eN[33189] = !0),
        (eN[6401] = !0),
        (eN[36168] = !0);
    },
  },
]);
