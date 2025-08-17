"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [957],
  {
    166: function (e, t, n) {
      n.d(t, {
        default: function () {
          return u.a;
        },
      });
      var r = n(5775),
        u = n.n(r);
    },
    9376: function (e, t, n) {
      var r = n(5475);
      n.o(r, "usePathname") &&
        n.d(t, {
          usePathname: function () {
            return r.usePathname;
          },
        });
    },
    5775: function (e, t, n) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "default", {
          enumerable: !0,
          get: function () {
            return o;
          },
        });
      let r = n(7043);
      n(7437), n(2265);
      let u = r._(n(5602));
      function o(e, t) {
        var n;
        let r = {
          loading: (e) => {
            let { error: t, isLoading: n, pastDelay: r } = e;
            return null;
          },
        };
        "function" == typeof e && (r.loader = e);
        let o = { ...r, ...t };
        return (0, u.default)({
          ...o,
          modules: null == (n = o.loadableGenerated) ? void 0 : n.modules,
        });
      }
      ("function" == typeof t.default ||
        ("object" == typeof t.default && null !== t.default)) &&
        void 0 === t.default.__esModule &&
        (Object.defineProperty(t.default, "__esModule", { value: !0 }),
        Object.assign(t.default, t),
        (e.exports = t.default));
    },
    1523: function (e, t, n) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "BailoutToCSR", {
          enumerable: !0,
          get: function () {
            return u;
          },
        });
      let r = n(8993);
      function u(e) {
        let { reason: t, children: n } = e;
        if ("undefined" == typeof window) throw new r.BailoutToCSRError(t);
        return n;
      }
    },
    5602: function (e, t, n) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "default", {
          enumerable: !0,
          get: function () {
            return l;
          },
        });
      let r = n(7437),
        u = n(2265),
        o = n(1523),
        a = n(49);
      function i(e) {
        return { default: e && "default" in e ? e.default : e };
      }
      let c = {
          loader: () => Promise.resolve(i(() => null)),
          loading: null,
          ssr: !0,
        },
        l = function (e) {
          let t = { ...c, ...e },
            n = (0, u.lazy)(() => t.loader().then(i)),
            l = t.loading;
          function s(e) {
            let i = l
                ? (0, r.jsx)(l, { isLoading: !0, pastDelay: !0, error: null })
                : null,
              c = t.ssr
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      "undefined" == typeof window
                        ? (0, r.jsx)(a.PreloadCss, { moduleIds: t.modules })
                        : null,
                      (0, r.jsx)(n, { ...e }),
                    ],
                  })
                : (0, r.jsx)(o.BailoutToCSR, {
                    reason: "next/dynamic",
                    children: (0, r.jsx)(n, { ...e }),
                  });
            return (0, r.jsx)(u.Suspense, { fallback: i, children: c });
          }
          return (s.displayName = "LoadableComponent"), s;
        };
    },
    49: function (e, t, n) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "PreloadCss", {
          enumerable: !0,
          get: function () {
            return o;
          },
        });
      let r = n(7437),
        u = n(544);
      function o(e) {
        let { moduleIds: t } = e;
        if ("undefined" != typeof window) return null;
        let n = (0, u.getExpectedRequestStore)("next/dynamic css"),
          o = [];
        if (n.reactLoadableManifest && t) {
          let e = n.reactLoadableManifest;
          for (let n of t) {
            if (!e[n]) continue;
            let t = e[n].files.filter((e) => e.endsWith(".css"));
            o.push(...t);
          }
        }
        return 0 === o.length
          ? null
          : (0, r.jsx)(r.Fragment, {
              children: o.map((e) =>
                (0, r.jsx)(
                  "link",
                  {
                    precedence: "dynamic",
                    rel: "stylesheet",
                    href: n.assetPrefix + "/_next/" + encodeURI(e),
                    as: "style",
                  },
                  e
                )
              ),
            });
      }
    },
    5424: function (e, t, n) {
      var r = n(7437),
        u = n(2265),
        o = function () {
          return (o =
            Object.assign ||
            function (e) {
              for (var t, n = 1, r = arguments.length; n < r; n++)
                for (var u in (t = arguments[n]))
                  Object.prototype.hasOwnProperty.call(t, u) && (e[u] = t[u]);
              return e;
            }).apply(this, arguments);
        };
      function a(e, t) {
        var n, r;
        switch (t.type) {
          case "TYPE":
            return o(o({}, e), {
              speed: t.speed,
              text:
                null === (n = t.payload) || void 0 === n
                  ? void 0
                  : n.substring(0, e.text.length + 1),
            });
          case "DELAY":
            return o(o({}, e), { speed: t.payload });
          case "DELETE":
            return o(o({}, e), {
              speed: t.speed,
              text:
                null === (r = t.payload) || void 0 === r
                  ? void 0
                  : r.substring(0, e.text.length - 1),
            });
          case "COUNT":
            return o(o({}, e), { count: e.count + 1 });
          default:
            return e;
        }
      }
      !(function (e, t) {
        void 0 === t && (t = {});
        var n = t.insertAt;
        if (e && "undefined" != typeof document) {
          var r = document.head || document.getElementsByTagName("head")[0],
            u = document.createElement("style");
          (u.type = "text/css"),
            "top" === n && r.firstChild
              ? r.insertBefore(u, r.firstChild)
              : r.appendChild(u),
            u.styleSheet
              ? (u.styleSheet.cssText = e)
              : u.appendChild(document.createTextNode(e));
        }
      })(
        ".styles-module_blinkingCursor__yugAC{color:inherit;font:inherit;left:3px;line-height:inherit;opacity:1;position:relative;top:0}.styles-module_blinking__9VXRT{animation-duration:.8s;animation-iteration-count:infinite;animation-name:styles-module_blink__rqfaf}@keyframes styles-module_blink__rqfaf{0%{opacity:1}to{opacity:0}}"
      );
      var i = u.memo(function (e) {
        var t = e.cursorBlinking,
          n = e.cursorStyle,
          u = e.cursorColor;
        return r.jsx(
          "span",
          o(
            {
              style: { color: void 0 === u ? "inherit" : u },
              className: ""
                .concat("styles-module_blinkingCursor__yugAC", " ")
                .concat(
                  void 0 === t || t ? "styles-module_blinking__9VXRT" : ""
                ),
            },
            { children: void 0 === n ? "|" : n }
          )
        );
      });
      (t.CF = i),
        (t.Ku = function (e) {
          var t = e.words,
            n =
              void 0 === t
                ? ["Hello World!", "This is", "a simple Typewriter"]
                : t,
            r = e.loop,
            o = void 0 === r ? 1 : r,
            i = e.typeSpeed,
            c = void 0 === i ? 80 : i,
            l = e.deleteSpeed,
            s = void 0 === l ? 50 : l,
            f = e.delaySpeed,
            d = void 0 === f ? 1500 : f,
            p = e.onLoopDone,
            y = e.onType,
            h = e.onDelete,
            v = e.onDelay,
            m = u.useReducer(a, { speed: c, text: "", count: 0 }),
            b = m[0],
            O = b.speed,
            g = b.text,
            j = b.count,
            P = m[1],
            M = u.useRef(0),
            w = u.useRef(!1),
            _ = u.useRef(!1),
            x = u.useRef(!1),
            I = u.useRef(!1),
            E = u.useCallback(
              function () {
                var e = j % n.length,
                  t = n[e];
                _.current
                  ? (P({ type: "DELETE", payload: t, speed: s }),
                    "" === g && ((_.current = !1), P({ type: "COUNT" })))
                  : (P({ type: "TYPE", payload: t, speed: c }),
                    (x.current = !0),
                    g === t &&
                      (P({ type: "DELAY", payload: d }),
                      (x.current = !1),
                      (I.current = !0),
                      setTimeout(function () {
                        (I.current = !1), (_.current = !0);
                      }, d),
                      o > 0 &&
                        ((M.current += 1),
                        M.current / n.length === o &&
                          ((I.current = !1), (w.current = !0))))),
                  x.current && y && y(M.current),
                  _.current && h && h(),
                  I.current && v && v();
              },
              [j, d, s, o, c, n, g, y, h, v]
            );
          return (
            u.useEffect(
              function () {
                var e = setTimeout(E, O);
                return (
                  w.current && clearTimeout(e),
                  function () {
                    return clearTimeout(e);
                  }
                );
              },
              [E, O]
            ),
            u.useEffect(
              function () {
                p && w.current && p();
              },
              [p]
            ),
            [
              g,
              {
                isType: x.current,
                isDelay: I.current,
                isDelete: _.current,
                isDone: w.current,
              },
            ]
          );
        });
    },
    6199: function (e) {
      var t = {
        linear: function (e, t, n, r) {
          return ((n - t) * e) / r + t;
        },
        easeInQuad: function (e, t, n, r) {
          return (n - t) * (e /= r) * e + t;
        },
        easeOutQuad: function (e, t, n, r) {
          return -(n - t) * (e /= r) * (e - 2) + t;
        },
        easeInOutQuad: function (e, t, n, r) {
          var u = n - t;
          return (e /= r / 2) < 1
            ? (u / 2) * e * e + t
            : (-u / 2) * (--e * (e - 2) - 1) + t;
        },
        easeInCubic: function (e, t, n, r) {
          return (n - t) * (e /= r) * e * e + t;
        },
        easeOutCubic: function (e, t, n, r) {
          return (n - t) * ((e = e / r - 1) * e * e + 1) + t;
        },
        easeInOutCubic: function (e, t, n, r) {
          var u = n - t;
          return (e /= r / 2) < 1
            ? (u / 2) * e * e * e + t
            : (u / 2) * ((e -= 2) * e * e + 2) + t;
        },
        easeInQuart: function (e, t, n, r) {
          return (n - t) * (e /= r) * e * e * e + t;
        },
        easeOutQuart: function (e, t, n, r) {
          return -(n - t) * ((e = e / r - 1) * e * e * e - 1) + t;
        },
        easeInOutQuart: function (e, t, n, r) {
          var u = n - t;
          return (e /= r / 2) < 1
            ? (u / 2) * e * e * e * e + t
            : (-u / 2) * ((e -= 2) * e * e * e - 2) + t;
        },
        easeInQuint: function (e, t, n, r) {
          return (n - t) * (e /= r) * e * e * e * e + t;
        },
        easeOutQuint: function (e, t, n, r) {
          return (n - t) * ((e = e / r - 1) * e * e * e * e + 1) + t;
        },
        easeInOutQuint: function (e, t, n, r) {
          var u = n - t;
          return (e /= r / 2) < 1
            ? (u / 2) * e * e * e * e * e + t
            : (u / 2) * ((e -= 2) * e * e * e * e + 2) + t;
        },
        easeInSine: function (e, t, n, r) {
          var u = n - t;
          return -u * Math.cos((e / r) * (Math.PI / 2)) + u + t;
        },
        easeOutSine: function (e, t, n, r) {
          return (n - t) * Math.sin((e / r) * (Math.PI / 2)) + t;
        },
        easeInOutSine: function (e, t, n, r) {
          return (-(n - t) / 2) * (Math.cos((Math.PI * e) / r) - 1) + t;
        },
        easeInExpo: function (e, t, n, r) {
          return 0 == e ? t : (n - t) * Math.pow(2, 10 * (e / r - 1)) + t;
        },
        easeOutExpo: function (e, t, n, r) {
          var u = n - t;
          return e == r ? t + u : u * (-Math.pow(2, (-10 * e) / r) + 1) + t;
        },
        easeInOutExpo: function (e, t, n, r) {
          var u = n - t;
          return 0 === e
            ? t
            : e === r
            ? t + u
            : (e /= r / 2) < 1
            ? (u / 2) * Math.pow(2, 10 * (e - 1)) + t
            : (u / 2) * (-Math.pow(2, -10 * --e) + 2) + t;
        },
        easeInCirc: function (e, t, n, r) {
          return -(n - t) * (Math.sqrt(1 - (e /= r) * e) - 1) + t;
        },
        easeOutCirc: function (e, t, n, r) {
          return (n - t) * Math.sqrt(1 - (e = e / r - 1) * e) + t;
        },
        easeInOutCirc: function (e, t, n, r) {
          var u = n - t;
          return (e /= r / 2) < 1
            ? (-u / 2) * (Math.sqrt(1 - e * e) - 1) + t
            : (u / 2) * (Math.sqrt(1 - (e -= 2) * e) + 1) + t;
        },
        easeInElastic: function (e, t, n, r) {
          var u,
            o,
            a,
            i = n - t;
          return ((a = 1.70158), (o = 0), (u = i), 0 === e)
            ? t
            : 1 == (e /= r)
            ? t + i
            : (o || (o = 0.3 * r),
              u < Math.abs(i)
                ? ((u = i), (a = o / 4))
                : (a = (o / (2 * Math.PI)) * Math.asin(i / u)),
              -(
                u *
                Math.pow(2, 10 * (e -= 1)) *
                Math.sin((2 * Math.PI * (e * r - a)) / o)
              ) + t);
        },
        easeOutElastic: function (e, t, n, r) {
          var u,
            o,
            a,
            i = n - t;
          return ((a = 1.70158), (o = 0), (u = i), 0 === e)
            ? t
            : 1 == (e /= r)
            ? t + i
            : (o || (o = 0.3 * r),
              u < Math.abs(i)
                ? ((u = i), (a = o / 4))
                : (a = (o / (2 * Math.PI)) * Math.asin(i / u)),
              u *
                Math.pow(2, -10 * e) *
                Math.sin((2 * Math.PI * (e * r - a)) / o) +
                i +
                t);
        },
        easeInOutElastic: function (e, t, n, r) {
          var u,
            o,
            a,
            i = n - t;
          return ((a = 1.70158), (o = 0), (u = i), 0 === e)
            ? t
            : 2 == (e /= r / 2)
            ? t + i
            : (o || (o = 0.3 * 1.5 * r),
              u < Math.abs(i)
                ? ((u = i), (a = o / 4))
                : (a = (o / (2 * Math.PI)) * Math.asin(i / u)),
              e < 1)
            ? -(
                u *
                Math.pow(2, 10 * (e -= 1)) *
                Math.sin((2 * Math.PI * (e * r - a)) / o) *
                0.5
              ) + t
            : u *
                Math.pow(2, -10 * (e -= 1)) *
                Math.sin((2 * Math.PI * (e * r - a)) / o) *
                0.5 +
              i +
              t;
        },
        easeInBack: function (e, t, n, r, u) {
          return (
            void 0 === u && (u = 1.70158),
            (n - t) * (e /= r) * e * ((u + 1) * e - u) + t
          );
        },
        easeOutBack: function (e, t, n, r, u) {
          return (
            void 0 === u && (u = 1.70158),
            (n - t) * ((e = e / r - 1) * e * ((u + 1) * e + u) + 1) + t
          );
        },
        easeInOutBack: function (e, t, n, r, u) {
          var o = n - t;
          return (void 0 === u && (u = 1.70158), (e /= r / 2) < 1)
            ? (o / 2) * (e * e * (((u *= 1.525) + 1) * e - u)) + t
            : (o / 2) * ((e -= 2) * e * (((u *= 1.525) + 1) * e + u) + 2) + t;
        },
        easeInBounce: function (e, n, r, u) {
          var o,
            a = r - n;
          return (o = t.easeOutBounce(u - e, 0, a, u)), a - o + n;
        },
        easeOutBounce: function (e, t, n, r) {
          var u = n - t;
          return (e /= r) < 1 / 2.75
            ? 7.5625 * e * e * u + t
            : e < 2 / 2.75
            ? u * (7.5625 * (e -= 1.5 / 2.75) * e + 0.75) + t
            : e < 2.5 / 2.75
            ? u * (7.5625 * (e -= 2.25 / 2.75) * e + 0.9375) + t
            : u * (7.5625 * (e -= 2.625 / 2.75) * e + 0.984375) + t;
        },
        easeInOutBounce: function (e, n, r, u) {
          var o = r - n;
          return e < u / 2
            ? 0.5 * t.easeInBounce(2 * e, 0, o, u) + n
            : 0.5 * t.easeOutBounce(2 * e - u, 0, o, u) + 0.5 * o + n;
        },
      };
      e.exports = t;
    },
    6231: function (e, t, n) {
      n.d(t, {
        w_: function () {
          return s;
        },
      });
      var r = n(2265),
        u = {
          color: void 0,
          size: void 0,
          className: void 0,
          style: void 0,
          attr: void 0,
        },
        o = r.createContext && r.createContext(u),
        a = ["attr", "size", "title"];
      function i() {
        return (i = Object.assign
          ? Object.assign.bind()
          : function (e) {
              for (var t = 1; t < arguments.length; t++) {
                var n = arguments[t];
                for (var r in n)
                  Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
              }
              return e;
            }).apply(this, arguments);
      }
      function c(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r);
        }
        return n;
      }
      function l(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? c(Object(n), !0).forEach(function (t) {
                var r, u;
                (r = t),
                  (u = n[t]),
                  (r = (function (e) {
                    var t = (function (e, t) {
                      if ("object" != typeof e || !e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != typeof r) return r;
                        throw TypeError(
                          "@@toPrimitive must return a primitive value."
                        );
                      }
                      return ("string" === t ? String : Number)(e);
                    })(e, "string");
                    return "symbol" == typeof t ? t : t + "";
                  })(r)) in e
                    ? Object.defineProperty(e, r, {
                        value: u,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (e[r] = u);
              })
            : Object.getOwnPropertyDescriptors
            ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
            : c(Object(n)).forEach(function (t) {
                Object.defineProperty(
                  e,
                  t,
                  Object.getOwnPropertyDescriptor(n, t)
                );
              });
        }
        return e;
      }
      function s(e) {
        return (t) =>
          r.createElement(
            f,
            i({ attr: l({}, e.attr) }, t),
            (function e(t) {
              return (
                t &&
                t.map((t, n) =>
                  r.createElement(t.tag, l({ key: n }, t.attr), e(t.child))
                )
              );
            })(e.child)
          );
      }
      function f(e) {
        var t = (t) => {
          var n,
            { attr: u, size: o, title: c } = e,
            s = (function (e, t) {
              if (null == e) return {};
              var n,
                r,
                u = (function (e, t) {
                  if (null == e) return {};
                  var n = {};
                  for (var r in e)
                    if (Object.prototype.hasOwnProperty.call(e, r)) {
                      if (t.indexOf(r) >= 0) continue;
                      n[r] = e[r];
                    }
                  return n;
                })(e, t);
              if (Object.getOwnPropertySymbols) {
                var o = Object.getOwnPropertySymbols(e);
                for (r = 0; r < o.length; r++)
                  (n = o[r]),
                    !(t.indexOf(n) >= 0) &&
                      Object.prototype.propertyIsEnumerable.call(e, n) &&
                      (u[n] = e[n]);
              }
              return u;
            })(e, a),
            f = o || t.size || "1em";
          return (
            t.className && (n = t.className),
            e.className && (n = (n ? n + " " : "") + e.className),
            r.createElement(
              "svg",
              i(
                {
                  stroke: "currentColor",
                  fill: "currentColor",
                  strokeWidth: "0",
                },
                t.attr,
                u,
                s,
                {
                  className: n,
                  style: l(l({ color: e.color || t.color }, t.style), e.style),
                  height: f,
                  width: f,
                  xmlns: "http://www.w3.org/2000/svg",
                }
              ),
              c && r.createElement("title", null, c),
              e.children
            )
          );
        };
        return void 0 !== o
          ? r.createElement(o.Consumer, null, (e) => t(e))
          : t(u);
      }
    },
  },
]);
