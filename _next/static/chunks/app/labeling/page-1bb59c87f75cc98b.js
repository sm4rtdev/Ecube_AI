(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [207],
  {
    9377: function (e, t, a) {
      Promise.resolve().then(a.bind(a, 7991));
    },
    9376: function (e, t, a) {
      "use strict";
      var n = a(5475);
      a.o(n, "usePathname") &&
        a.d(t, {
          usePathname: function () {
            return n.usePathname;
          },
        });
    },
    7991: function (e, t, a) {
      "use strict";
      a.r(t);
      var n = a(7437),
        s = a(2265),
        i = a(3130),
        l = a.n(i),
        r = a(9295),
        c = a(2834);
      t.default = () => {
        let [e, t] = (0, s.useState)({
            name: "",
            email: "",
            company: "",
            dataTypes: { image: !1, video: !1, audio: !1, text: !1 },
            labelingTypes: {
              classification: !1,
              segmentation: !1,
              detection: !1,
              transcription: !1,
              other: !1,
            },
            otherLabelingType: "",
            dataVolume: "",
            useCase: "",
            timeline: "",
          }),
          [a, i] = (0, s.useState)(!1),
          [o, d] = (0, s.useState)(!1),
          m = (0, s.useRef)(null),
          p =
            "https://script.google.com/macros/s/AKfycbyNdgIvuINfomzSWzaG7KvnzvHzUaAwKTd-lWapZAKenIUE0ynYl9gNNxNDwZOGn5uvnw/exec";
        p ||
          console.warn(
            "Warning: LABELING_FORM_URL is not set in the environment variables."
          );
        let u = (e) => {
          let { name: a, value: n, type: s } = e.target;
          if ("checkbox" === s) {
            let n = e.target,
              s = n.dataset.category;
            t((e) => ({ ...e, [s]: { ...e[s], [a]: n.checked } }));
          } else t((e) => ({ ...e, [a]: n }));
        };
        return (0, n.jsxs)("div", {
          className: "terminal-container",
          children: [
            (0, n.jsx)(r.Z, {}),
            (0, n.jsx)("main", {
              className: "terminal-content",
              children: (0, n.jsx)("section", {
                className: l().section,
                children: (0, n.jsxs)("div", {
                  className: l().content,
                  children: [
                    (0, n.jsx)("h2", { children: "Labeling Solutions" }),
                    (0, n.jsxs)("div", {
                      className: l().topCommandLine,
                      children: [
                        (0, n.jsx)("span", {
                          className: l().prompt,
                          children: "$",
                        }),
                        (0, n.jsx)("span", {
                          className: l().command,
                          children: "cat labeling_solutions.txt",
                        }),
                      ],
                    }),
                    (0, n.jsxs)("div", {
                      className: l().introText,
                      children: [
                        (0, n.jsx)("p", {
                          children:
                            "Ecube offers powerful data labeling solutions that combine human expertise with our cutting-edge multimodal alignment system to produce high-quality labeled datasets for training machine learning models.",
                        }),
                        (0, n.jsx)("p", {
                          children:
                            "Our global network of annotators supports a wide range of tasks across different data types, ensuring accurate and consistent annotations that meet your specific requirements.",
                        }),
                        (0, n.jsx)("p", {
                          children:
                            "Tell us about your labeling needs, and we'll create a customized solution that fits your requirements and timeline.",
                        }),
                      ],
                    }),
                    o
                      ? (0, n.jsxs)("div", {
                          className: l().successMessage,
                          children: [
                            (0, n.jsxs)("div", {
                              className: l().commandLine,
                              children: [
                                (0, n.jsx)("span", {
                                  className: l().prompt,
                                  children: "$",
                                }),
                                (0, n.jsx)("span", {
                                  className: l().command,
                                  children: "Request submitted successfully_",
                                }),
                              ],
                            }),
                            (0, n.jsx)("p", {
                              children:
                                "Thank you for your interest in our labeling solutions! Our team will review your request and contact you shortly to discuss how we can help with your project.",
                            }),
                          ],
                        })
                      : (0, n.jsxs)("div", {
                          className: l().terminalForm,
                          children: [
                            (0, n.jsx)("div", {
                              className: l().terminalHeader,
                              children: (0, n.jsx)("span", {
                                className: l().terminalTitle,
                                children: "labeling_request.sh",
                              }),
                            }),
                            (0, n.jsxs)("form", {
                              ref: m,
                              onSubmit: (t) => {
                                t.preventDefault();
                                let a = Object.values(e.dataTypes).some(
                                    (e) => e
                                  ),
                                  n = Object.values(e.labelingTypes).some(
                                    (e) => e
                                  );
                                if (!a) {
                                  alert(
                                    "Please select at least one type of data to be labeled."
                                  );
                                  return;
                                }
                                if (!n) {
                                  alert(
                                    "Please select at least one type of labeling needed."
                                  );
                                  return;
                                }
                                i(!0);
                                let s = new Date(),
                                  l = String(s.getMonth() + 1).padStart(2, "0"),
                                  r = String(s.getDate()).padStart(2, "0"),
                                  c = s.getFullYear(),
                                  o = String(s.getHours()).padStart(2, "0"),
                                  m = String(s.getMinutes()).padStart(2, "0"),
                                  u = ""
                                    .concat(l, "/")
                                    .concat(r, "/")
                                    .concat(c, " - ")
                                    .concat(o, ":")
                                    .concat(m),
                                  h = Object.entries(e.dataTypes)
                                    .filter((e) => {
                                      let [, t] = e;
                                      return t;
                                    })
                                    .map((e) => {
                                      let [t] = e;
                                      return t;
                                    })
                                    .join(", "),
                                  x = Object.entries(e.labelingTypes)
                                    .filter((e) => {
                                      let [t, a] = e;
                                      return a && "other" !== t;
                                    })
                                    .map((e) => {
                                      let [t] = e;
                                      return t;
                                    });
                                e.labelingTypes.other &&
                                  x.push(
                                    "other - ".concat(e.otherLabelingType)
                                  );
                                let b = x.join(", "),
                                  g = Object.entries({
                                    name: e.name,
                                    email: e.email,
                                    company: e.company,
                                    dataTypes: h,
                                    labelingTypes: b,
                                    dataVolume:
                                      {
                                        small: "Small (less than 1,000 items)",
                                        medium: "Medium (1,000 - 10,000 items)",
                                        large: "Large (10,000 - 100,000 items)",
                                        xlarge:
                                          "Extra Large (more than 100,000 items)",
                                      }[e.dataVolume] || e.dataVolume,
                                    useCase: e.useCase,
                                    timeline:
                                      {
                                        urgent: "Urgent (less than 1 week)",
                                        short: "Short-term (1-4 weeks)",
                                        medium: "Medium-term (1-3 months)",
                                        long: "Long-term (3+ months)",
                                        ongoing: "Ongoing project",
                                      }[e.timeline] || e.timeline,
                                    timestamp: u,
                                  })
                                    .map((e) => {
                                      let [t, a] = e;
                                      return ""
                                        .concat(encodeURIComponent(t), "=")
                                        .concat(encodeURIComponent(String(a)));
                                    })
                                    .join("&"),
                                  j = new XMLHttpRequest();
                                j.open("POST", p, !0),
                                  j.setRequestHeader(
                                    "Content-Type",
                                    "application/x-www-form-urlencoded"
                                  ),
                                  (j.onload = function () {
                                    i(!1), d(!0);
                                  }),
                                  (j.onerror = function () {
                                    console.error(
                                      "XHR error:",
                                      this.statusText
                                    ),
                                      alert(
                                        "There was an error submitting the form. Please try again."
                                      ),
                                      i(!1);
                                  }),
                                  j.send(g);
                              },
                              action: p,
                              method: "POST",
                              children: [
                                (0, n.jsxs)("div", {
                                  className: l().inputGroup,
                                  children: [
                                    (0, n.jsxs)("label", {
                                      children: [
                                        (0, n.jsx)("span", {
                                          className: l().prompt,
                                          children: ">",
                                        }),
                                        (0, n.jsxs)("span", {
                                          className: l().inputLabel,
                                          children: [
                                            "NAME: ",
                                            (0, n.jsx)("span", {
                                              className: l().required,
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, n.jsx)("input", {
                                      type: "text",
                                      name: "name",
                                      value: e.name,
                                      onChange: u,
                                      required: !0,
                                    }),
                                  ],
                                }),
                                (0, n.jsxs)("div", {
                                  className: l().inputGroup,
                                  children: [
                                    (0, n.jsxs)("label", {
                                      children: [
                                        (0, n.jsx)("span", {
                                          className: l().prompt,
                                          children: ">",
                                        }),
                                        (0, n.jsxs)("span", {
                                          className: l().inputLabel,
                                          children: [
                                            "EMAIL: ",
                                            (0, n.jsx)("span", {
                                              className: l().required,
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, n.jsx)("input", {
                                      type: "email",
                                      name: "email",
                                      value: e.email,
                                      onChange: u,
                                      required: !0,
                                    }),
                                  ],
                                }),
                                (0, n.jsxs)("div", {
                                  className: l().inputGroup,
                                  children: [
                                    (0, n.jsxs)("label", {
                                      children: [
                                        (0, n.jsx)("span", {
                                          className: l().prompt,
                                          children: ">",
                                        }),
                                        (0, n.jsx)("span", {
                                          className: l().inputLabel,
                                          children: "COMPANY/ORGANIZATION:",
                                        }),
                                      ],
                                    }),
                                    (0, n.jsx)("input", {
                                      type: "text",
                                      name: "company",
                                      value: e.company,
                                      onChange: u,
                                    }),
                                  ],
                                }),
                                (0, n.jsxs)("div", {
                                  className: l().inputGroup,
                                  children: [
                                    (0, n.jsxs)("label", {
                                      children: [
                                        (0, n.jsx)("span", {
                                          className: l().prompt,
                                          children: ">",
                                        }),
                                        (0, n.jsxs)("span", {
                                          className: l().inputLabel,
                                          children: [
                                            "DATA TYPE TO BE LABELED: ",
                                            (0, n.jsx)("span", {
                                              className: l().required,
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, n.jsxs)("div", {
                                      className: l().checkboxGroup,
                                      children: [
                                        (0, n.jsx)("p", {
                                          className: l().helperText,
                                          children: "Select as many as needed",
                                        }),
                                        (0, n.jsxs)("div", {
                                          className: l().checkboxRow,
                                          children: [
                                            (0, n.jsxs)("div", {
                                              className: l().checkboxItem,
                                              children: [
                                                (0, n.jsx)("input", {
                                                  type: "checkbox",
                                                  id: "image",
                                                  name: "image",
                                                  "data-category": "dataTypes",
                                                  checked: e.dataTypes.image,
                                                  onChange: u,
                                                }),
                                                (0, n.jsx)("label", {
                                                  htmlFor: "image",
                                                  children: "Images",
                                                }),
                                              ],
                                            }),
                                            (0, n.jsxs)("div", {
                                              className: l().checkboxItem,
                                              children: [
                                                (0, n.jsx)("input", {
                                                  type: "checkbox",
                                                  id: "video",
                                                  name: "video",
                                                  "data-category": "dataTypes",
                                                  checked: e.dataTypes.video,
                                                  onChange: u,
                                                }),
                                                (0, n.jsx)("label", {
                                                  htmlFor: "video",
                                                  children: "Videos",
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, n.jsxs)("div", {
                                          className: l().checkboxRow,
                                          children: [
                                            (0, n.jsxs)("div", {
                                              className: l().checkboxItem,
                                              children: [
                                                (0, n.jsx)("input", {
                                                  type: "checkbox",
                                                  id: "audio",
                                                  name: "audio",
                                                  "data-category": "dataTypes",
                                                  checked: e.dataTypes.audio,
                                                  onChange: u,
                                                }),
                                                (0, n.jsx)("label", {
                                                  htmlFor: "audio",
                                                  children: "Audio",
                                                }),
                                              ],
                                            }),
                                            (0, n.jsxs)("div", {
                                              className: l().checkboxItem,
                                              children: [
                                                (0, n.jsx)("input", {
                                                  type: "checkbox",
                                                  id: "text",
                                                  name: "text",
                                                  "data-category": "dataTypes",
                                                  checked: e.dataTypes.text,
                                                  onChange: u,
                                                }),
                                                (0, n.jsx)("label", {
                                                  htmlFor: "text",
                                                  children: "Text",
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, n.jsxs)("div", {
                                  className: l().inputGroup,
                                  children: [
                                    (0, n.jsxs)("label", {
                                      children: [
                                        (0, n.jsx)("span", {
                                          className: l().prompt,
                                          children: ">",
                                        }),
                                        (0, n.jsxs)("span", {
                                          className: l().inputLabel,
                                          children: [
                                            "LABELING TYPE NEEDED: ",
                                            (0, n.jsx)("span", {
                                              className: l().required,
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, n.jsxs)("div", {
                                      className: l().checkboxGroup,
                                      children: [
                                        (0, n.jsx)("p", {
                                          className: l().helperText,
                                          children: "Select as many as needed",
                                        }),
                                        (0, n.jsxs)("div", {
                                          className: l().checkboxRow,
                                          children: [
                                            (0, n.jsxs)("div", {
                                              className: l().checkboxItem,
                                              children: [
                                                (0, n.jsx)("input", {
                                                  type: "checkbox",
                                                  id: "classification",
                                                  name: "classification",
                                                  "data-category":
                                                    "labelingTypes",
                                                  checked:
                                                    e.labelingTypes
                                                      .classification,
                                                  onChange: u,
                                                }),
                                                (0, n.jsx)("label", {
                                                  htmlFor: "classification",
                                                  children: "Classification",
                                                }),
                                              ],
                                            }),
                                            (0, n.jsxs)("div", {
                                              className: l().checkboxItem,
                                              children: [
                                                (0, n.jsx)("input", {
                                                  type: "checkbox",
                                                  id: "segmentation",
                                                  name: "segmentation",
                                                  "data-category":
                                                    "labelingTypes",
                                                  checked:
                                                    e.labelingTypes
                                                      .segmentation,
                                                  onChange: u,
                                                }),
                                                (0, n.jsx)("label", {
                                                  htmlFor: "segmentation",
                                                  children: "Segmentation",
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, n.jsxs)("div", {
                                          className: l().checkboxRow,
                                          children: [
                                            (0, n.jsxs)("div", {
                                              className: l().checkboxItem,
                                              children: [
                                                (0, n.jsx)("input", {
                                                  type: "checkbox",
                                                  id: "detection",
                                                  name: "detection",
                                                  "data-category":
                                                    "labelingTypes",
                                                  checked:
                                                    e.labelingTypes.detection,
                                                  onChange: u,
                                                }),
                                                (0, n.jsx)("label", {
                                                  htmlFor: "detection",
                                                  children: "Object Detection",
                                                }),
                                              ],
                                            }),
                                            (0, n.jsxs)("div", {
                                              className: l().checkboxItem,
                                              children: [
                                                (0, n.jsx)("input", {
                                                  type: "checkbox",
                                                  id: "transcription",
                                                  name: "transcription",
                                                  "data-category":
                                                    "labelingTypes",
                                                  checked:
                                                    e.labelingTypes
                                                      .transcription,
                                                  onChange: u,
                                                }),
                                                (0, n.jsx)("label", {
                                                  htmlFor: "transcription",
                                                  children: "Transcription",
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, n.jsx)("div", {
                                          className: l().checkboxRow,
                                          children: (0, n.jsxs)("div", {
                                            className: l().checkboxItem,
                                            children: [
                                              (0, n.jsx)("input", {
                                                type: "checkbox",
                                                id: "other",
                                                name: "other",
                                                "data-category":
                                                  "labelingTypes",
                                                checked: e.labelingTypes.other,
                                                onChange: u,
                                              }),
                                              (0, n.jsx)("label", {
                                                htmlFor: "other",
                                                children: "Other",
                                              }),
                                            ],
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.labelingTypes.other &&
                                  (0, n.jsxs)("div", {
                                    className: l().inputGroup,
                                    children: [
                                      (0, n.jsxs)("label", {
                                        children: [
                                          (0, n.jsx)("span", {
                                            className: l().prompt,
                                            children: ">",
                                          }),
                                          (0, n.jsxs)("span", {
                                            className: l().inputLabel,
                                            children: [
                                              "PLEASE SPECIFY OTHER LABELING TYPE: ",
                                              (0, n.jsx)("span", {
                                                className: l().required,
                                                children: "*",
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      (0, n.jsx)("input", {
                                        type: "text",
                                        name: "otherLabelingType",
                                        value: e.otherLabelingType,
                                        onChange: u,
                                        required: !0,
                                        placeholder:
                                          "Describe the type of labeling you need",
                                      }),
                                    ],
                                  }),
                                (0, n.jsxs)("div", {
                                  className: l().inputGroup,
                                  children: [
                                    (0, n.jsxs)("label", {
                                      children: [
                                        (0, n.jsx)("span", {
                                          className: l().prompt,
                                          children: ">",
                                        }),
                                        (0, n.jsxs)("span", {
                                          className: l().inputLabel,
                                          children: [
                                            "APPROXIMATE DATA VOLUME: ",
                                            (0, n.jsx)("span", {
                                              className: l().required,
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, n.jsx)("p", {
                                      className: l().helperText,
                                      children:
                                        "How many items do you need labeled?",
                                    }),
                                    (0, n.jsxs)("select", {
                                      name: "dataVolume",
                                      value: e.dataVolume,
                                      onChange: u,
                                      required: !0,
                                      children: [
                                        (0, n.jsx)("option", {
                                          value: "",
                                          children: "Select volume range",
                                        }),
                                        (0, n.jsx)("option", {
                                          value: "small",
                                          children:
                                            "Small (less than 1,000 items)",
                                        }),
                                        (0, n.jsx)("option", {
                                          value: "medium",
                                          children:
                                            "Medium (1,000 - 10,000 items)",
                                        }),
                                        (0, n.jsx)("option", {
                                          value: "large",
                                          children:
                                            "Large (10,000 - 100,000 items)",
                                        }),
                                        (0, n.jsx)("option", {
                                          value: "xlarge",
                                          children:
                                            "Extra Large (more than 100,000 items)",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, n.jsxs)("div", {
                                  className: l().inputGroup,
                                  children: [
                                    (0, n.jsxs)("label", {
                                      children: [
                                        (0, n.jsx)("span", {
                                          className: l().prompt,
                                          children: ">",
                                        }),
                                        (0, n.jsxs)("span", {
                                          className: l().inputLabel,
                                          children: [
                                            "PROJECT DESCRIPTION: ",
                                            (0, n.jsx)("span", {
                                              className: l().required,
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, n.jsx)("textarea", {
                                      name: "useCase",
                                      value: e.useCase,
                                      onChange: u,
                                      required: !0,
                                      placeholder:
                                        "Please describe your project, what you're trying to achieve with the labeled data, and any specific requirements for the labeling process.",
                                      rows: 5,
                                    }),
                                  ],
                                }),
                                (0, n.jsxs)("div", {
                                  className: l().inputGroup,
                                  children: [
                                    (0, n.jsxs)("label", {
                                      children: [
                                        (0, n.jsx)("span", {
                                          className: l().prompt,
                                          children: ">",
                                        }),
                                        (0, n.jsxs)("span", {
                                          className: l().inputLabel,
                                          children: [
                                            "PROJECT TIMELINE: ",
                                            (0, n.jsx)("span", {
                                              className: l().required,
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, n.jsx)("p", {
                                      className: l().helperText,
                                      children:
                                        "When do you need the labeled data delivered?",
                                    }),
                                    (0, n.jsxs)("select", {
                                      name: "timeline",
                                      value: e.timeline,
                                      onChange: u,
                                      required: !0,
                                      children: [
                                        (0, n.jsx)("option", {
                                          value: "",
                                          children: "Select timeline",
                                        }),
                                        (0, n.jsx)("option", {
                                          value: "urgent",
                                          children: "Urgent (less than 1 week)",
                                        }),
                                        (0, n.jsx)("option", {
                                          value: "short",
                                          children: "Short-term (1-4 weeks)",
                                        }),
                                        (0, n.jsx)("option", {
                                          value: "medium",
                                          children: "Medium-term (1-3 months)",
                                        }),
                                        (0, n.jsx)("option", {
                                          value: "long",
                                          children: "Long-term (3+ months)",
                                        }),
                                        (0, n.jsx)("option", {
                                          value: "ongoing",
                                          children: "Ongoing project",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, n.jsx)("button", {
                                  type: "submit",
                                  className: l().submitButton,
                                  disabled: a,
                                  children: a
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
            (0, n.jsx)(c.Z, {}),
          ],
        });
      };
    },
    3130: function (e) {
      e.exports = {
        section: "labeling_section__qf94D",
        content: "labeling_content__Qa7KF",
        terminalForm: "labeling_terminalForm__gnMKt",
        terminalHeader: "labeling_terminalHeader___tryI",
        terminalTitle: "labeling_terminalTitle__8fDxr",
        topCommandLine: "labeling_topCommandLine__iRDnb",
        commandLine: "labeling_commandLine__AqY78",
        prompt: "labeling_prompt__VpBYo",
        command: "labeling_command__HK73H",
        inputGroup: "labeling_inputGroup__KgfOC",
        inputLabel: "labeling_inputLabel__yZb5x",
        required: "labeling_required__E3YZ_",
        checkboxGroup: "labeling_checkboxGroup__FRM_8",
        helperText: "labeling_helperText__TH9Uy",
        checkboxRow: "labeling_checkboxRow__i7oWr",
        checkboxItem: "labeling_checkboxItem__xQy8s",
        inputRowGroup: "labeling_inputRowGroup__St129",
        inputHalf: "labeling_inputHalf__cMNZN",
        inputWithUnit: "labeling_inputWithUnit__mBFfq",
        unitLabel: "labeling_unitLabel__OANib",
        submitButton: "labeling_submitButton__lvnVx",
        successMessage: "labeling_successMessage__pr0Xn",
        introText: "labeling_introText__E_VvP",
        highlight: "labeling_highlight__b7W_2",
        dateHelperText: "labeling_dateHelperText__00WaI",
      };
    },
    6231: function (e, t, a) {
      "use strict";
      a.d(t, {
        w_: function () {
          return d;
        },
      });
      var n = a(2265),
        s = {
          color: void 0,
          size: void 0,
          className: void 0,
          style: void 0,
          attr: void 0,
        },
        i = n.createContext && n.createContext(s),
        l = ["attr", "size", "title"];
      function r() {
        return (r = Object.assign
          ? Object.assign.bind()
          : function (e) {
              for (var t = 1; t < arguments.length; t++) {
                var a = arguments[t];
                for (var n in a)
                  Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n]);
              }
              return e;
            }).apply(this, arguments);
      }
      function c(e, t) {
        var a = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var n = Object.getOwnPropertySymbols(e);
          t &&
            (n = n.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            a.push.apply(a, n);
        }
        return a;
      }
      function o(e) {
        for (var t = 1; t < arguments.length; t++) {
          var a = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? c(Object(a), !0).forEach(function (t) {
                var n, s;
                (n = t),
                  (s = a[t]),
                  (n = (function (e) {
                    var t = (function (e, t) {
                      if ("object" != typeof e || !e) return e;
                      var a = e[Symbol.toPrimitive];
                      if (void 0 !== a) {
                        var n = a.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError(
                          "@@toPrimitive must return a primitive value."
                        );
                      }
                      return ("string" === t ? String : Number)(e);
                    })(e, "string");
                    return "symbol" == typeof t ? t : t + "";
                  })(n)) in e
                    ? Object.defineProperty(e, n, {
                        value: s,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (e[n] = s);
              })
            : Object.getOwnPropertyDescriptors
            ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a))
            : c(Object(a)).forEach(function (t) {
                Object.defineProperty(
                  e,
                  t,
                  Object.getOwnPropertyDescriptor(a, t)
                );
              });
        }
        return e;
      }
      function d(e) {
        return (t) =>
          n.createElement(
            m,
            r({ attr: o({}, e.attr) }, t),
            (function e(t) {
              return (
                t &&
                t.map((t, a) =>
                  n.createElement(t.tag, o({ key: a }, t.attr), e(t.child))
                )
              );
            })(e.child)
          );
      }
      function m(e) {
        var t = (t) => {
          var a,
            { attr: s, size: i, title: c } = e,
            d = (function (e, t) {
              if (null == e) return {};
              var a,
                n,
                s = (function (e, t) {
                  if (null == e) return {};
                  var a = {};
                  for (var n in e)
                    if (Object.prototype.hasOwnProperty.call(e, n)) {
                      if (t.indexOf(n) >= 0) continue;
                      a[n] = e[n];
                    }
                  return a;
                })(e, t);
              if (Object.getOwnPropertySymbols) {
                var i = Object.getOwnPropertySymbols(e);
                for (n = 0; n < i.length; n++)
                  (a = i[n]),
                    !(t.indexOf(a) >= 0) &&
                      Object.prototype.propertyIsEnumerable.call(e, a) &&
                      (s[a] = e[a]);
              }
              return s;
            })(e, l),
            m = i || t.size || "1em";
          return (
            t.className && (a = t.className),
            e.className && (a = (a ? a + " " : "") + e.className),
            n.createElement(
              "svg",
              r(
                {
                  stroke: "currentColor",
                  fill: "currentColor",
                  strokeWidth: "0",
                },
                t.attr,
                s,
                d,
                {
                  className: a,
                  style: o(o({ color: e.color || t.color }, t.style), e.style),
                  height: m,
                  width: m,
                  xmlns: "http://www.w3.org/2000/svg",
                }
              ),
              c && n.createElement("title", null, c),
              e.children
            )
          );
        };
        return void 0 !== i
          ? n.createElement(i.Consumer, null, (e) => t(e))
          : t(s);
      }
    },
  },
  function (e) {
    e.O(0, [260, 699, 726, 763, 971, 117, 744], function () {
      return e((e.s = 9377));
    }),
      (_N_E = e.O());
  },
]);
