(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [968],
  {
    6582: function (e, t, s) {
      Promise.resolve().then(s.bind(s, 6685));
    },
    9376: function (e, t, s) {
      "use strict";
      var a = s(5475);
      s.o(a, "usePathname") &&
        s.d(t, {
          usePathname: function () {
            return a.usePathname;
          },
        });
    },
    6685: function (e, t, s) {
      "use strict";
      s.r(t);
      var a = s(7437),
        n = s(2265),
        r = s(1253),
        i = s.n(r),
        l = s(9295),
        c = s(2834);
      t.default = () => {
        let [e, t] = (0, n.useState)({
            name: "",
            email: "",
            dataTypes: { audio: !1, video: !1, image: !1, fingerDexterity: !1 },
            useCase: "",
            sizeGB: "",
            durationHrs: "",
            deadline: "",
          }),
          [s, r] = (0, n.useState)(!1),
          [o, u] = (0, n.useState)(!1),
          d = (0, n.useRef)(null),
          m = (0, n.useRef)(null),
          p =
            "https://script.google.com/macros/s/AKfycbwCG9NefUAAxUXZIsDuPHN-vxEPc1j5TpGjKwjlLnDceLY0cLIi4Jbw4XuXfLo0m6k1Gg/exec";
        p ||
          console.warn(
            "Warning: RESPONSE_FORM_URL environment variable is not set."
          ),
          (0, n.useEffect)(() => {
            let e = () => {
                s && (r(!1), u(!0));
              },
              t = d.current;
            if (t)
              return (
                t.addEventListener("load", e),
                () => {
                  t.removeEventListener("load", e);
                }
              );
          }, [s]);
        let h = (e) => {
            let { name: s, value: a, type: n } = e.target;
            if ("checkbox" === n) {
              let a = e.target;
              t((e) => ({
                ...e,
                dataTypes: { ...e.dataTypes, [s]: a.checked },
              }));
            } else t((e) => ({ ...e, [s]: a }));
          },
          x = Object.entries(e.dataTypes)
            .filter((e) => {
              let [, t] = e;
              return t;
            })
            .map((e) => {
              let [t] = e;
              return t;
            })
            .join(", "),
          j = new Date(),
          b = String(j.getMonth() + 1).padStart(2, "0"),
          _ = String(j.getDate()).padStart(2, "0"),
          v = j.getFullYear(),
          y = String(j.getHours()).padStart(2, "0"),
          f = String(j.getMinutes()).padStart(2, "0"),
          N = ""
            .concat(b, "/")
            .concat(_, "/")
            .concat(v, " - ")
            .concat(y, ":")
            .concat(f);
        return (0, a.jsxs)("div", {
          className: "terminal-container",
          children: [
            (0, a.jsx)(l.Z, {}),
            (0, a.jsx)("main", {
              className: "terminal-content",
              children: (0, a.jsx)("section", {
                className: i().section,
                children: (0, a.jsxs)("div", {
                  className: i().content,
                  children: [
                    (0, a.jsx)("h2", { children: "Request Custom Data" }),
                    (0, a.jsxs)("div", {
                      className: i().topCommandLine,
                      children: [
                        (0, a.jsx)("span", {
                          className: i().prompt,
                          children: "$",
                        }),
                        (0, a.jsx)("span", {
                          className: i().command,
                          children: "cat custom_data_request.txt",
                        }),
                      ],
                    }),
                    (0, a.jsxs)("div", {
                      className: i().introText,
                      children: [
                        (0, a.jsxs)("p", {
                          children: [
                            "Companies, researchers, and individual developers can create their own ",
                            (0, a.jsx)("span", {
                              className: i().quest,
                              children: "Quests",
                            }),
                            " to request high-quality, real-world robotics and multimodal data. Powered by a network of 12,000+ collectors across 70+ countries, Ecube can gather exactly the multimodal datasets you need, on-demand and at scale.",
                          ],
                        }),
                        (0, a.jsx)("p", {
                          children:
                            "Our quality assurance system ensures data is copyright-compliant, filters out noise, and rewards high-value contributions, so you receive accurate, diverse, and relevant data.",
                        }),
                        (0, a.jsx)("p", {
                          children:
                            "Tell us what you're looking for, and we'll handle the rest.",
                        }),
                      ],
                    }),
                    (0, a.jsx)("iframe", {
                      ref: d,
                      name: "hiddenFrame",
                      title: "hiddenFrame",
                      style: { display: "none" },
                    }),
                    o
                      ? (0, a.jsxs)("div", {
                          className: i().successMessage,
                          children: [
                            (0, a.jsxs)("div", {
                              className: i().commandLine,
                              children: [
                                (0, a.jsx)("span", {
                                  className: i().prompt,
                                  children: "$",
                                }),
                                (0, a.jsx)("span", {
                                  className: i().command,
                                  children: "Request submitted successfully_",
                                }),
                              ],
                            }),
                            (0, a.jsx)("p", {
                              children:
                                "We'll review your request and get back to you soon.",
                            }),
                          ],
                        })
                      : (0, a.jsxs)("div", {
                          className: i().terminalForm,
                          children: [
                            (0, a.jsx)("div", {
                              className: i().terminalHeader,
                              children: (0, a.jsx)("span", {
                                className: i().terminalTitle,
                                children: "request_custom_data.sh",
                              }),
                            }),
                            (0, a.jsxs)("form", {
                              ref: m,
                              onSubmit: (t) => {
                                if (
                                  (t.preventDefault(),
                                  !Object.values(e.dataTypes).some((e) => e))
                                ) {
                                  alert(
                                    "Please select at least one type of data needed."
                                  );
                                  return;
                                }
                                r(!0), m.current && m.current.submit();
                              },
                              action: p,
                              method: "POST",
                              target: "hiddenFrame",
                              children: [
                                (0, a.jsx)("input", {
                                  type: "hidden",
                                  name: "Timestamp",
                                  value: N,
                                }),
                                (0, a.jsx)("input", {
                                  type: "hidden",
                                  name: "dataType",
                                  value: x,
                                }),
                                (0, a.jsx)("input", {
                                  type: "hidden",
                                  name: "organization",
                                  value: "",
                                }),
                                (0, a.jsx)("input", {
                                  type: "hidden",
                                  name: "datasetSizeGB",
                                  value: e.sizeGB || "0",
                                }),
                                (0, a.jsx)("input", {
                                  type: "hidden",
                                  name: "datasetHours",
                                  value: e.durationHrs || "0",
                                }),
                                (0, a.jsxs)("div", {
                                  className: i().inputGroup,
                                  children: [
                                    (0, a.jsxs)("label", {
                                      children: [
                                        (0, a.jsx)("span", {
                                          className: i().prompt,
                                          children: ">",
                                        }),
                                        (0, a.jsxs)("span", {
                                          className: i().inputLabel,
                                          children: [
                                            "NAME: ",
                                            (0, a.jsx)("span", {
                                              className: i().required,
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, a.jsx)("input", {
                                      type: "text",
                                      name: "name",
                                      value: e.name,
                                      onChange: h,
                                      required: !0,
                                    }),
                                  ],
                                }),
                                (0, a.jsxs)("div", {
                                  className: i().inputGroup,
                                  children: [
                                    (0, a.jsxs)("label", {
                                      children: [
                                        (0, a.jsx)("span", {
                                          className: i().prompt,
                                          children: ">",
                                        }),
                                        (0, a.jsxs)("span", {
                                          className: i().inputLabel,
                                          children: [
                                            "EMAIL: ",
                                            (0, a.jsx)("span", {
                                              className: i().required,
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, a.jsx)("input", {
                                      type: "email",
                                      name: "email",
                                      value: e.email,
                                      onChange: h,
                                      required: !0,
                                    }),
                                  ],
                                }),
                                (0, a.jsxs)("div", {
                                  className: i().inputGroup,
                                  children: [
                                    (0, a.jsxs)("label", {
                                      children: [
                                        (0, a.jsx)("span", {
                                          className: i().prompt,
                                          children: ">",
                                        }),
                                        (0, a.jsxs)("span", {
                                          className: i().inputLabel,
                                          children: [
                                            "TYPE OF DATA NEEDED: ",
                                            (0, a.jsx)("span", {
                                              className: i().required,
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, a.jsxs)("div", {
                                      className: i().checkboxGroup,
                                      children: [
                                        (0, a.jsx)("p", {
                                          className: i().helperText,
                                          children: "Select as many as needed",
                                        }),
                                        (0, a.jsxs)("div", {
                                          className: i().checkboxRow,
                                          children: [
                                            (0, a.jsxs)("div", {
                                              className: i().checkboxItem,
                                              children: [
                                                (0, a.jsx)("input", {
                                                  type: "checkbox",
                                                  id: "audio",
                                                  name: "audio",
                                                  checked: e.dataTypes.audio,
                                                  onChange: h,
                                                }),
                                                (0, a.jsx)("label", {
                                                  htmlFor: "audio",
                                                  children: "Audio",
                                                }),
                                              ],
                                            }),
                                            (0, a.jsxs)("div", {
                                              className: i().checkboxItem,
                                              children: [
                                                (0, a.jsx)("input", {
                                                  type: "checkbox",
                                                  id: "video",
                                                  name: "video",
                                                  checked: e.dataTypes.video,
                                                  onChange: h,
                                                }),
                                                (0, a.jsx)("label", {
                                                  htmlFor: "video",
                                                  children: "Video",
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, a.jsxs)("div", {
                                          className: i().checkboxRow,
                                          children: [
                                            (0, a.jsxs)("div", {
                                              className: i().checkboxItem,
                                              children: [
                                                (0, a.jsx)("input", {
                                                  type: "checkbox",
                                                  id: "image",
                                                  name: "image",
                                                  checked: e.dataTypes.image,
                                                  onChange: h,
                                                }),
                                                (0, a.jsx)("label", {
                                                  htmlFor: "image",
                                                  children: "Image",
                                                }),
                                              ],
                                            }),
                                            (0, a.jsxs)("div", {
                                              className: i().checkboxItem,
                                              children: [
                                                (0, a.jsx)("input", {
                                                  type: "checkbox",
                                                  id: "fingerDexterity",
                                                  name: "fingerDexterity",
                                                  checked:
                                                    e.dataTypes.fingerDexterity,
                                                  onChange: h,
                                                }),
                                                (0, a.jsx)("label", {
                                                  htmlFor: "fingerDexterity",
                                                  children:
                                                    "Finger dexterity sensors",
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, a.jsxs)("div", {
                                  className: i().inputGroup,
                                  children: [
                                    (0, a.jsxs)("label", {
                                      children: [
                                        (0, a.jsx)("span", {
                                          className: i().prompt,
                                          children: ">",
                                        }),
                                        (0, a.jsxs)("span", {
                                          className: i().inputLabel,
                                          children: [
                                            "DESCRIBE YOUR USE CASE: ",
                                            (0, a.jsx)("span", {
                                              className: i().required,
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, a.jsx)("textarea", {
                                      name: "useCase",
                                      value: e.useCase,
                                      onChange: h,
                                      required: !0,
                                      placeholder:
                                        "What kind or theme of data are you looking for?",
                                      rows: 5,
                                    }),
                                  ],
                                }),
                                (0, a.jsxs)("div", {
                                  className: i().inputRowGroup,
                                  children: [
                                    (0, a.jsxs)("div", {
                                      className: i().inputHalf,
                                      children: [
                                        (0, a.jsxs)("label", {
                                          children: [
                                            (0, a.jsx)("span", {
                                              className: i().prompt,
                                              children: ">",
                                            }),
                                            (0, a.jsx)("span", {
                                              className: i().inputLabel,
                                              children: "SIZE (GB):",
                                            }),
                                          ],
                                        }),
                                        (0, a.jsxs)("div", {
                                          className: i().inputWithUnit,
                                          children: [
                                            (0, a.jsx)("input", {
                                              type: "number",
                                              name: "sizeGB",
                                              value: e.sizeGB,
                                              onChange: h,
                                              min: "0",
                                              step: "0.1",
                                              className: i().numberInput,
                                            }),
                                            (0, a.jsx)("span", {
                                              className: i().unitLabel,
                                              children: "GB",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, a.jsxs)("div", {
                                      className: i().inputHalf,
                                      children: [
                                        (0, a.jsxs)("label", {
                                          children: [
                                            (0, a.jsx)("span", {
                                              className: i().prompt,
                                              children: ">",
                                            }),
                                            (0, a.jsx)("span", {
                                              className: i().inputLabel,
                                              children: "DURATION (HRS):",
                                            }),
                                          ],
                                        }),
                                        (0, a.jsxs)("div", {
                                          className: i().inputWithUnit,
                                          children: [
                                            (0, a.jsx)("input", {
                                              type: "number",
                                              name: "durationHrs",
                                              value: e.durationHrs,
                                              onChange: h,
                                              min: "0",
                                              step: "0.1",
                                              className: i().numberInput,
                                            }),
                                            (0, a.jsx)("span", {
                                              className: i().unitLabel,
                                              children: "hrs",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, a.jsxs)("div", {
                                  className: i().inputGroup,
                                  children: [
                                    (0, a.jsxs)("label", {
                                      children: [
                                        (0, a.jsx)("span", {
                                          className: i().prompt,
                                          children: ">",
                                        }),
                                        (0, a.jsx)("span", {
                                          className: i().inputLabel,
                                          children: "DEADLINE (OPTIONAL):",
                                        }),
                                      ],
                                    }),
                                    (0, a.jsx)("div", {
                                      className: i().dateHelperText,
                                      children:
                                        "By when would you like to have your data delivered?",
                                    }),
                                    (0, a.jsx)("input", {
                                      type: "date",
                                      name: "deadline",
                                      value: e.deadline,
                                      onChange: h,
                                      className: i().dateInput,
                                    }),
                                  ],
                                }),
                                (0, a.jsx)("button", {
                                  type: "submit",
                                  className: i().submitButton,
                                  disabled: s,
                                  children: s
                                    ? "PROCESSING..."
                                    : "SUBMIT REQUEST",
                                }),
                              ],
                            }),
                          ],
                        }),
                  ],
                }),
              }),
            }),
            (0, a.jsx)(c.Z, {}),
          ],
        });
      };
    },
    1253: function (e) {
      e.exports = {
        section: "request_section__L2_Ar",
        content: "request_content__pUR_k",
        terminalForm: "request_terminalForm__2dkh2",
        terminalHeader: "request_terminalHeader__MlPyf",
        terminalTitle: "request_terminalTitle__eUtlm",
        topCommandLine: "request_topCommandLine__LQO4a",
        commandLine: "request_commandLine__0Bd5_",
        prompt: "request_prompt__xc3GO",
        command: "request_command__dq_Fs",
        inputGroup: "request_inputGroup__obdhk",
        inputLabel: "request_inputLabel__v3AFv",
        required: "request_required__HPprP",
        checkboxGroup: "request_checkboxGroup__BXBMl",
        helperText: "request_helperText__B7lEi",
        checkboxRow: "request_checkboxRow__uZ_st",
        checkboxItem: "request_checkboxItem__eNLsu",
        inputRowGroup: "request_inputRowGroup__1upAl",
        inputHalf: "request_inputHalf__4gyF7",
        inputWithUnit: "request_inputWithUnit__fWDCL",
        unitLabel: "request_unitLabel__eGZy5",
        dateHelperText: "request_dateHelperText__h1nvq",
        dateInput: "request_dateInput__wFDHD",
        numberInput: "request_numberInput__rIu65",
        submitButton: "request_submitButton__5ctax",
        successMessage: "request_successMessage__mkocS",
        introText: "request_introText__y87nC",
        quest: "request_quest__ObPDD",
        highlight: "request_highlight__0RVrw",
      };
    },
    6231: function (e, t, s) {
      "use strict";
      s.d(t, {
        w_: function () {
          return u;
        },
      });
      var a = s(2265),
        n = {
          color: void 0,
          size: void 0,
          className: void 0,
          style: void 0,
          attr: void 0,
        },
        r = a.createContext && a.createContext(n),
        i = ["attr", "size", "title"];
      function l() {
        return (l = Object.assign
          ? Object.assign.bind()
          : function (e) {
              for (var t = 1; t < arguments.length; t++) {
                var s = arguments[t];
                for (var a in s)
                  Object.prototype.hasOwnProperty.call(s, a) && (e[a] = s[a]);
              }
              return e;
            }).apply(this, arguments);
      }
      function c(e, t) {
        var s = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var a = Object.getOwnPropertySymbols(e);
          t &&
            (a = a.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            s.push.apply(s, a);
        }
        return s;
      }
      function o(e) {
        for (var t = 1; t < arguments.length; t++) {
          var s = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? c(Object(s), !0).forEach(function (t) {
                var a, n;
                (a = t),
                  (n = s[t]),
                  (a = (function (e) {
                    var t = (function (e, t) {
                      if ("object" != typeof e || !e) return e;
                      var s = e[Symbol.toPrimitive];
                      if (void 0 !== s) {
                        var a = s.call(e, t || "default");
                        if ("object" != typeof a) return a;
                        throw TypeError(
                          "@@toPrimitive must return a primitive value."
                        );
                      }
                      return ("string" === t ? String : Number)(e);
                    })(e, "string");
                    return "symbol" == typeof t ? t : t + "";
                  })(a)) in e
                    ? Object.defineProperty(e, a, {
                        value: n,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (e[a] = n);
              })
            : Object.getOwnPropertyDescriptors
            ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(s))
            : c(Object(s)).forEach(function (t) {
                Object.defineProperty(
                  e,
                  t,
                  Object.getOwnPropertyDescriptor(s, t)
                );
              });
        }
        return e;
      }
      function u(e) {
        return (t) =>
          a.createElement(
            d,
            l({ attr: o({}, e.attr) }, t),
            (function e(t) {
              return (
                t &&
                t.map((t, s) =>
                  a.createElement(t.tag, o({ key: s }, t.attr), e(t.child))
                )
              );
            })(e.child)
          );
      }
      function d(e) {
        var t = (t) => {
          var s,
            { attr: n, size: r, title: c } = e,
            u = (function (e, t) {
              if (null == e) return {};
              var s,
                a,
                n = (function (e, t) {
                  if (null == e) return {};
                  var s = {};
                  for (var a in e)
                    if (Object.prototype.hasOwnProperty.call(e, a)) {
                      if (t.indexOf(a) >= 0) continue;
                      s[a] = e[a];
                    }
                  return s;
                })(e, t);
              if (Object.getOwnPropertySymbols) {
                var r = Object.getOwnPropertySymbols(e);
                for (a = 0; a < r.length; a++)
                  (s = r[a]),
                    !(t.indexOf(s) >= 0) &&
                      Object.prototype.propertyIsEnumerable.call(e, s) &&
                      (n[s] = e[s]);
              }
              return n;
            })(e, i),
            d = r || t.size || "1em";
          return (
            t.className && (s = t.className),
            e.className && (s = (s ? s + " " : "") + e.className),
            a.createElement(
              "svg",
              l(
                {
                  stroke: "currentColor",
                  fill: "currentColor",
                  strokeWidth: "0",
                },
                t.attr,
                n,
                u,
                {
                  className: s,
                  style: o(o({ color: e.color || t.color }, t.style), e.style),
                  height: d,
                  width: d,
                  xmlns: "http://www.w3.org/2000/svg",
                }
              ),
              c && a.createElement("title", null, c),
              e.children
            )
          );
        };
        return void 0 !== r
          ? a.createElement(r.Consumer, null, (e) => t(e))
          : t(n);
      }
    },
  },
  function (e) {
    e.O(0, [929, 260, 699, 726, 763, 971, 117, 744], function () {
      return e((e.s = 6582));
    }),
      (_N_E = e.O());
  },
]);
