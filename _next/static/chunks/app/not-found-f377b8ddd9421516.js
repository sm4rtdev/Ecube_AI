(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [160],
  {
    1423: function (e, t, n) {
      Promise.resolve().then(n.bind(n, 5292));
    },
    5424: function (e, t, n) {
      "use strict";
      var r = n(7437),
        o = n(2265),
        a = function () {
          return (a =
            Object.assign ||
            function (e) {
              for (var t, n = 1, r = arguments.length; n < r; n++)
                for (var o in (t = arguments[n]))
                  Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
              return e;
            }).apply(this, arguments);
        };
      function s(e, t) {
        var n, r;
        switch (t.type) {
          case "TYPE":
            return a(a({}, e), {
              speed: t.speed,
              text:
                null === (n = t.payload) || void 0 === n
                  ? void 0
                  : n.substring(0, e.text.length + 1),
            });
          case "DELAY":
            return a(a({}, e), { speed: t.payload });
          case "DELETE":
            return a(a({}, e), {
              speed: t.speed,
              text:
                null === (r = t.payload) || void 0 === r
                  ? void 0
                  : r.substring(0, e.text.length - 1),
            });
          case "COUNT":
            return a(a({}, e), { count: e.count + 1 });
          default:
            return e;
        }
      }
      !(function (e, t) {
        void 0 === t && (t = {});
        var n = t.insertAt;
        if (e && "undefined" != typeof document) {
          var r = document.head || document.getElementsByTagName("head")[0],
            o = document.createElement("style");
          (o.type = "text/css"),
            "top" === n && r.firstChild
              ? r.insertBefore(o, r.firstChild)
              : r.appendChild(o),
            o.styleSheet
              ? (o.styleSheet.cssText = e)
              : o.appendChild(document.createTextNode(e));
        }
      })(
        ".styles-module_blinkingCursor__yugAC{color:inherit;font:inherit;left:3px;line-height:inherit;opacity:1;position:relative;top:0}.styles-module_blinking__9VXRT{animation-duration:.8s;animation-iteration-count:infinite;animation-name:styles-module_blink__rqfaf}@keyframes styles-module_blink__rqfaf{0%{opacity:1}to{opacity:0}}"
      );
      var i = o.memo(function (e) {
        var t = e.cursorBlinking,
          n = e.cursorStyle,
          o = e.cursorColor;
        return r.jsx(
          "span",
          a(
            {
              style: { color: void 0 === o ? "inherit" : o },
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
            a = void 0 === r ? 1 : r,
            i = e.typeSpeed,
            u = void 0 === i ? 80 : i,
            l = e.deleteSpeed,
            c = void 0 === l ? 50 : l,
            d = e.delaySpeed,
            p = void 0 === d ? 1500 : d,
            f = e.onLoopDone,
            h = e.onType,
            _ = e.onDelete,
            m = e.onDelay,
            y = o.useReducer(s, { speed: u, text: "", count: 0 }),
            v = y[0],
            g = v.speed,
            x = v.text,
            N = v.count,
            T = y[1],
            j = o.useRef(0),
            b = o.useRef(!1),
            k = o.useRef(!1),
            E = o.useRef(!1),
            C = o.useRef(!1),
            R = o.useCallback(
              function () {
                var e = N % n.length,
                  t = n[e];
                k.current
                  ? (T({ type: "DELETE", payload: t, speed: c }),
                    "" === x && ((k.current = !1), T({ type: "COUNT" })))
                  : (T({ type: "TYPE", payload: t, speed: u }),
                    (E.current = !0),
                    x === t &&
                      (T({ type: "DELAY", payload: p }),
                      (E.current = !1),
                      (C.current = !0),
                      setTimeout(function () {
                        (C.current = !1), (k.current = !0);
                      }, p),
                      a > 0 &&
                        ((j.current += 1),
                        j.current / n.length === a &&
                          ((C.current = !1), (b.current = !0))))),
                  E.current && h && h(j.current),
                  k.current && _ && _(),
                  C.current && m && m();
              },
              [N, p, c, a, u, n, x, h, _, m]
            );
          return (
            o.useEffect(
              function () {
                var e = setTimeout(R, g);
                return (
                  b.current && clearTimeout(e),
                  function () {
                    return clearTimeout(e);
                  }
                );
              },
              [R, g]
            ),
            o.useEffect(
              function () {
                f && b.current && f();
              },
              [f]
            ),
            [
              x,
              {
                isType: E.current,
                isDelay: C.current,
                isDelete: k.current,
                isDone: b.current,
              },
            ]
          );
        });
    },
    5292: function (e, t, n) {
      "use strict";
      n.r(t);
      var r = n(7437);
      n(2265);
      var o = n(3145),
        a = n(7648),
        s = n(5424),
        i = n(8526),
        u = n.n(i);
      t.default = () => {
        let [e] = (0, s.Ku)({
          words: [
            "ERROR 404: PATH NOT FOUND",
            "SYSTEM MALFUNCTION",
            "RECALIBRATING...",
            "WHAT IS NEXT?",
          ],
          typeSpeed: 40,
          deleteSpeed: 20,
          loop: 1,
          delaySpeed: 1500,
        });
        return (0, r.jsxs)("section", {
          className: u().notFound,
          children: [
            (0, r.jsxs)("div", {
              className: u().parallaxWrapper,
              children: [
                (0, r.jsx)("div", { className: u().heroOverlay }),
                (0, r.jsx)("div", {
                  className: u().backgroundImageWrapper,
                  children: (0, r.jsx)(o.default, {
                    src: "/images/404.webp",
                    alt: "Digital Void",
                    layout: "fill",
                    objectFit: "cover",
                    quality: 100,
                    className: u().backgroundImage,
                  }),
                }),
                (0, r.jsxs)("div", {
                  className: u().content,
                  children: [
                    (0, r.jsx)("h1", {
                      className: u().title,
                      children: (0, r.jsx)("span", {
                        className: u().glitch,
                        children: "404",
                      }),
                    }),
                    (0, r.jsxs)("div", {
                      className: u().message,
                      children: [
                        (0, r.jsx)("p", {
                          children: "You've wandered into uncharted territory.",
                        }),
                        (0, r.jsx)("p", {
                          children: "This node in the network doesn't exist.",
                        }),
                        (0, r.jsx)("p", {
                          children:
                            "Return to base or explore alternative paths.",
                        }),
                      ],
                    }),
                    (0, r.jsxs)("div", {
                      className: u().navigationGrid,
                      children: [
                        (0, r.jsx)(a.default, {
                          href: "/",
                          className: u().navButton,
                          children: "Return to Base",
                        }),
                        (0, r.jsx)(a.default, {
                          href: "https://www.dextools.io/app/en/token-race",
                          className: u().navButton,
                          children: "Launch App",
                        }),
                        (0, r.jsx)(a.default, {
                          href: "https://mycompnay.gitbook.io/ecube-ai/",
                          className: u().navButton,
                          children: "Read Docs",
                        }),
                        // (0, r.jsx)(a.default, {
                        //   href: "/dalai",
                        //   className: u().navButton,
                        //   children: "Dalai",
                        // }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, r.jsxs)("div", {
              className: u().typingBand,
              children: [
                (0, r.jsx)("span", { children: e }),
                (0, r.jsx)(s.CF, { cursorStyle: "_" }),
              ],
            }),
          ],
        });
      };
    },
    8526: function (e) {
      e.exports = {
        notFound: "not-found_notFound__we8x2",
        parallaxWrapper: "not-found_parallaxWrapper__CzARf",
        heroOverlay: "not-found_heroOverlay__humvt",
        flicker: "not-found_flicker__8fStj",
        backgroundImageWrapper: "not-found_backgroundImageWrapper__kcyT6",
        backgroundImage: "not-found_backgroundImage__HJBrU",
        content: "not-found_content__cklTM",
        title: "not-found_title__bOfUG",
        glitch: "not-found_glitch__4K7d4",
        message: "not-found_message__30RU_",
        navigationGrid: "not-found_navigationGrid__vvG2w",
        navButton: "not-found_navButton__uuZX1",
        typingBand: "not-found_typingBand__Vn5nh",
      };
    },
  },
  function (e) {
    e.O(0, [292, 726, 971, 117, 744], function () {
      return e((e.s = 1423));
    }),
      (_N_E = e.O());
  },
]);
