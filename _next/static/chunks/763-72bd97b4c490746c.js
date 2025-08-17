(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [763],
  {
    2040: function (e, n, a) {
      "use strict";
      var s = a(7437);
      a(2265);
      var t = a(4731),
        o = a.n(t),
        r = a(7648);
      n.Z = (e) => {
        let {
            children: n,
            variant: a = "primary",
            size: t = "medium",
            className: l,
            href: c,
            ...i
          } = e,
          d = ""
            .concat(o().button, " ")
            .concat(o()[a], " ")
            .concat(o()[t], " ")
            .concat(l || "");
        return c
          ? (0, s.jsx)(r.default, { href: c, className: d, children: n })
          : (0, s.jsx)("button", { className: d, ...i, children: n });
      };
    },
    2834: function (e, n, a) {
      "use strict";
      var s = a(7437);
      a(2265);
      var t = a(8440),
        o = a.n(t);
      n.Z = () =>
        (0, s.jsx)("footer", {
          className: o().footer,
          children: (0, s.jsxs)("div", {
            className: o().content,
            children: [
              (0, s.jsxs)("div", {
                className: o().terminalPrompt,
                children: [
                  (0, s.jsx)("span", {
                    className: o().promptSymbol,
                    children: "$",
                  }),
                  (0, s.jsx)("span", {
                    className: o().promptText,
                    children: "ecube_network --status",
                  }),
                ],
              }),
              (0, s.jsx)("div", {
                className: o().terminalOutput,
                children: (0, s.jsxs)("div", {
                  className: o().linksGrid,
                  children: [
                    (0, s.jsxs)("div", {
                      className: o().linkColumn,
                      children: [
                        (0, s.jsxs)("a", {
                          href: "https://telegram.org/",
                          className: o().link,
                          children: [
                            (0, s.jsx)("span", {
                              className: o().promptSymbol,
                              children: ">",
                            }),
                            (0, s.jsx)("span", {
                              className: o().commandText,
                              children: "cd /community",
                            }),
                          ],
                        }),
                        (0, s.jsxs)("a", {
                          href: "https://x.com",
                          className: o().link,
                          children: [
                            (0, s.jsx)("span", {
                              className: o().promptSymbol,
                              children: ">",
                            }),
                            (0, s.jsx)("span", {
                              className: o().commandText,
                              children: "cd /twitter",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, s.jsxs)("div", {
                      className: o().linkColumn,
                      children: [
                        (0, s.jsxs)("a", {
                          href: "https://mycompnay.gitbook.io/ecube-ai/",
                          className: o().link,
                          children: [
                            (0, s.jsx)("span", {
                              className: o().promptSymbol,
                              children: ">",
                            }),
                            (0, s.jsx)("span", {
                              className: o().commandText,
                              children: "cd /docs",
                            }),
                          ],
                        }),
                        (0, s.jsxs)("a", {
                          href: "https://www.dextools.io/app/en/token-race",
                          className: o().link,
                          children: [
                            (0, s.jsx)("span", {
                              className: o().promptSymbol,
                              children: ">",
                            }),
                            (0, s.jsx)("span", {
                              className: o().commandText,
                              children: "cd /app",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, s.jsxs)("div", {
                className: o().copyright,
                children: [
                  (0, s.jsx)("span", {
                    className: o().promptSymbol,
                    children: ">",
                  }),
                  (0, s.jsx)("span", {
                    className: o().commandText,
                    children:
                      'echo "\xa9 2025 ECUBE AI V1.1. All rights reserved."',
                  }),
                ],
              }),
            ],
          }),
        });
    },
    9295: function (e, n, a) {
      "use strict";
      var s = a(7437),
        t = a(2265),
        o = a(7648),
        r = a(9376),
        l = a(3898),
        c = a.n(l),
        i = a(3145),
        d = a(2040),
        m = a(9089);
      n.Z = () => {
        let e = (0, r.usePathname)(),
          [n, a] = (0, t.useState)(!1),
          [l, _] = (0, t.useState)(!1),
          [h, p] = (0, t.useState)(!1),
          [u, x] = (0, t.useState)(null),
          [j, N] = (0, t.useState)(0),
          [k, f] = (0, t.useState)(!1),
          v = "/request" === e;
        (0, t.useEffect)(() => {
          if (v) a(!0);
          else {
            let e = () => {
              a(window.scrollY > 0.5 * window.innerHeight);
            };
            return (
              window.addEventListener("scroll", e),
              () => window.removeEventListener("scroll", e)
            );
          }
        }, [v]);
        let w = (e) => {
          let n = document.getElementById(e);
          null == n || n.scrollIntoView({ behavior: "smooth" }), _(!1);
        };
        return (0, s.jsxs)("header", {
          className: "".concat(c().header, " ").concat(n ? c().scrolled : ""),
          children: [
            (0, s.jsxs)("div", {
              className: c().logoContainer,
              children: [
                (0, s.jsx)(o.default, {
                  href: "/",
                  className: ""
                    .concat(c().logo, " ")
                    .concat(h ? c().animate : ""),
                  onClick: () => {
                    N((e) => e + 1),
                      u && clearTimeout(u),
                      x(
                        setTimeout(() => {
                          0 === j
                            ? ("/" === e
                                ? w("hero")
                                : (window.location.href = "/"),
                              N(0))
                            : (p(!0),
                              setTimeout(() => {
                                window.location.href = "/dalai";
                              }, 2e3));
                        }, 300)
                      );
                  },
                  children: (0, s.jsx)(i.default, {
                    src: "/images/symbol.png",
                    alt: "Eidon AI Logo",
                    width: 100,
                    height: 100,
                    objectFit: "contain",
                    className: c().logoImage,
                  }),
                }),
                (0, s.jsx)(o.default, {
                  href: "/",
                  className: c().headerTitleLink,
                  children: (0, s.jsxs)("div", {
                    className: c().headerTitle,
                    children: [
                      (0, s.jsx)("span", {
                        className: c().titleEidon,
                        children: "ECUBE",
                      }),
                      (0, s.jsxs)("span", {
                        className: c().titleAi,
                        children: ["a", (0, s.jsx)("sub", { children: "i" })],
                      }),
                    ],
                  }),
                }),
              ],
            }),
            (0, s.jsxs)("nav", {
              className: ""
                .concat(c().nav, " ")
                .concat(l ? c().mobileOpen : ""),
              children: [
                (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsxs)("a", {
                      href: "https://mycompnay.gitbook.io/ecube-ai/",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: ""
                        .concat(c().navLink, " ")
                        .concat(c().externalLink),
                      children: [
                        "Docs ",
                        (0, s.jsx)("span", {
                          className: c().externalIcon,
                          children: "↗",
                        }),
                      ],
                    }),
                    (0, s.jsxs)("div", {
                      className: ""
                        .concat(c().dropdownContainer, " ")
                        .concat(k ? c().active : ""),
                      children: [
                        (0, s.jsxs)("button", {
                          className: c().dropdownButton,
                          onClick: () => {
                            f(!k);
                          },
                          children: [
                            "Our Services ",
                            (0, s.jsx)(m.RiI, { className: c().dropdownIcon }),
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          className: c().dropdownMenu,
                          children: [
                            (0, s.jsx)(o.default, {
                              href: "/request",
                              className: c().dropdownItem,
                              onClick: () => _(!1),
                              children: "Custom Data Requests",
                            }),
                            // (0, s.jsxs)("a", {
                            //   href: "https://market.eidon.ai",
                            //   target: "_blank",
                            //   rel: "noopener noreferrer",
                            //   className: c().dropdownItem,
                            //   children: [
                            //     "Browse Datasets ",
                            //     (0, s.jsx)("span", {
                            //       className: c().externalIcon,
                            //       children: "↗",
                            //     }),
                            //   ],
                            // }),
                            (0, s.jsx)(o.default, {
                              href: "/labeling",
                              className: c().dropdownItem,
                              onClick: () => _(!1),
                              children: "Labeling Services",
                            }),
                          ],
                        }),
                      ],
                    }),
                    // (0, s.jsx)("a", {
                    //   href: "/dalai",
                    //   className: c().navLink,
                    //   children: "Dalai",
                    // }),
                  ],
                }),
                (0, s.jsx)(d.Z, {
                  onClick: () =>
                    window.open(
                      "https://www.dextools.io/app/en/token-race",
                      "_blank",
                      "noopener,noreferrer"
                    ),
                  variant: "transparent",
                  size: "medium",
                  className: c().ctaButton,
                  children: "Launch App",
                }),
              ],
            }),
            (0, s.jsxs)("button", {
              className: c().mobileMenuButton,
              onClick: () => _(!l),
              children: [
                (0, s.jsx)("span", {}),
                (0, s.jsx)("span", {}),
                (0, s.jsx)("span", {}),
              ],
            }),
          ],
        });
      };
    },
    4731: function (e) {
      e.exports = {
        button: "Button_button__aJ0V6",
        primary: "Button_primary__NvDjW",
        secondary: "Button_secondary__PNkAv",
        accent: "Button_accent__3sRr1",
        transparent: "Button_transparent__pVFWK",
        small: "Button_small__Dzghh",
        medium: "Button_medium__6mHOF",
        large: "Button_large__P9YO9",
      };
    },
    8440: function (e) {
      e.exports = {
        footer: "Footer_footer__UaG1g",
        content: "Footer_content__Fi1S7",
        terminalPrompt: "Footer_terminalPrompt__1cyNF",
        promptSymbol: "Footer_promptSymbol__WRKzQ",
        commandText: "Footer_commandText__W7j4q",
        terminalOutput: "Footer_terminalOutput__8hn01",
        linksGrid: "Footer_linksGrid__AIy78",
        link: "Footer_link__EWWOW",
        copyright: "Footer_copyright__j5CNb",
      };
    },
    3898: function (e) {
      e.exports = {
        header: "Header_header__MvnS2",
        scrolled: "Header_scrolled__s9Ifj",
        logoContainer: "Header_logoContainer__gxrJO",
        logo: "Header_logo__j7oID",
        logoImage: "Header_logoImage__hE07D",
        headerTitle: "Header_headerTitle__9spW1",
        titleEidon: "Header_titleEidon__LR4ew",
        titleAi: "Header_titleAi__SEcY3",
        nav: "Header_nav__EE71E",
        navLink: "Header_navLink__Q_hTB",
        ctaButton: "Header_ctaButton__0jILQ",
        mobileMenuButton: "Header_mobileMenuButton__mHqbR",
        mobileOpen: "Header_mobileOpen__EYD4J",
        externalLink: "Header_externalLink__Jq_2_",
        externalIcon: "Header_externalIcon__SnNlf",
        animate: "Header_animate__CzvJm",
        oscillate: "Header_oscillate__RaFQh",
        dropdownContainer: "Header_dropdownContainer__MHjvJ",
        dropdownButton: "Header_dropdownButton__yS6zs",
        dropdownIcon: "Header_dropdownIcon__Ebgbr",
        dropdownMenu: "Header_dropdownMenu__6KeWb",
        dropdownItem: "Header_dropdownItem__dN_WM",
        active: "Header_active__t8h51",
        headerTitleLink: "Header_headerTitleLink__Enhsz",
        slideIn: "Header_slideIn__pUvuL",
      };
    },
  },
]);
